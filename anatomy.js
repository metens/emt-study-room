'use strict';
// Coordinates refer to the supplied 709 × 1536 screenshot, cropped at y=200.
const ANATOMY_LABELS=[
 ['Superior',[318,224,110,32],['cranial'],'Toward the head.'],
 ['Sagittal plane',[514,263,180,34],['sagittal','median plane','midsagittal plane','midsagittal'],'Divides left and right; the midline version is midsagittal.'],
 ['Frontal plane',[565,374,140,34],['frontal','coronal','coronal plane'],'Divides anterior and posterior portions.'],
 ['Superior',[281,487,88,31],['cranial'],'Upward arrow on the trunk.'],
 ['Medial',[371,486,80,32],[],'Toward the midline.'],
 ['Lateral',[450,486,83,32],[],'Away from the midline.'],
 ['Posterior',[124,563,91,31],['dorsal'],'Toward the back of the trunk.'],
 ['Anterior',[55,628,88,32],['ventral'],'Toward the front of the trunk.'],
 ['Inferior',[289,588,88,32],['caudal'],'Downward arrow on the trunk.'],
 ['Proximal',[441,588,93,31],[],'Along the arm toward its attachment to the trunk.'],
 ['Transverse plane',[575,570,130,65],['transverse','horizontal','horizontal plane','axial','axial plane'],'Horizontal plane dividing upper and lower portions.'],
 ['Distal',[472,685,84,32],[],'Along the arm away from its attachment.'],
 ['Palmar',[68,716,77,32],['volar'],'Palm surface of the hand.'],
 ['Dorsal',[573,716,105,32],['dorsum','dorsal hand'],'Back surface of the hand (surface term).'],
 ['Proximal',[373,753,92,32],[],'Along the leg toward its attachment to the trunk.'],
 ['Distal',[382,882,81,32],[],'Along the leg away from its attachment.'],
 ['Posterior',[90,991,107,32],['dorsal'],'Toward the back of the body.'],
 ['Anterior',[40,1069,108,32],['ventral'],'Toward the front of the body.'],
 ['Dorsal',[563,991,112,32],['dorsum','dorsal foot'],'Top surface of the foot (surface term).'],
 ['Plantar',[606,1056,99,32],[],'Sole surface of the foot.'],
 ['Inferior',[321,1144,106,34],['caudal'],'Whole-body arrow pointing toward the feet.']
].map(([answer,box,aliases,hint],i)=>({id:i,answer,box,aliases,hint}));
let anatomyAnswers={},anatomyRevealed=false;
function normalizeAnatomy(value){return String(value).toLowerCase().trim().replace(/[-–]/g,' ').replace(/\s+/g,' ')}
function anatomyCorrect(label,value){return [label.answer,...label.aliases].some(a=>normalizeAnatomy(a)===normalizeAnatomy(value))}
let anatomyActive=0;
const anatomyBoxStyle=([left,top,width,height])=>`left:${left/709*100}%;top:${top/1000*100}%;width:${width/709*100}%;height:${height/1000*100}%`;

function anatomyPractice(){
  const masks=[[0,0,230,55],[530,293,179,35],[567,473,100,35]];
  app.innerHTML=`<section class="anatomy-compact">
    <div class="anatomy-toolbar">
      <h1>Original anatomy exercise</h1>
      <div class="anatomy-actions">
        <button type="button" onclick="anatomyDirectionsPractice()">New directions diagram</button><button class="primary" onclick="checkAnatomy()">Check answers</button>
        <button onclick="revealAnatomy()">Reveal answers</button>
        <button onclick="resetAnatomy()">Try again</button>
        <details class="anatomy-reference"><summary>Reference</summary><div>
          <p>The original illustration contains labeling errors. The bottom whole-body arrow means <b>inferior</b>. Plantar means the sole of the foot. The three planes are sagittal, frontal (coronal), and transverse. Dorsal describes the back of the hand or the top of the foot.</p>
          <a href="/resources/anatomy-reference.jpeg" target="_blank" rel="noopener">Original reference ↗</a>
          <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/1-6-anatomical-terminology" target="_blank" rel="noopener">OpenStax terminology ↗</a>
        </div></details>
      </div>
    </div>
    <p id="anatomy-status" role="status" aria-live="polite">21 blanks · Choose a box on the diagram. Synonyms are accepted.</p>
    <div class="anatomy-phone-editor">
      <button type="button" aria-label="Previous blank" onclick="pickAnatomyBlank(anatomyActive-1)">‹</button>
      <label><span id="anatomy-active-label">Blank ${anatomyActive+1}</span>
        <input id="anatomy-active-answer" autocomplete="off" autocapitalize="none" spellcheck="false"
          value="${esc(anatomyAnswers[anatomyActive]||'')}" oninput="editAnatomy(anatomyActive,this.value)" onkeydown="handleAnatomyKey(event,anatomyActive)">
      </label>
      <button type="button" aria-label="Next blank" onclick="pickAnatomyBlank(anatomyActive+1)">›</button>
    </div>
    <div class="anatomy-fit">
      <div class="anatomy-canvas"><img src="/resources/anatomy-reference.jpeg" alt="Front-facing anatomical figure with numbered blanks for directional arrows, body surfaces and three body planes.">
      ${masks.map(box=>`<span class="anatomy-mask" style="${anatomyBoxStyle(box)}"></span>`).join('')}
      ${ANATOMY_LABELS.map(x=>{
        const [left,top,width,height]=x.box;
        return `<div class="anatomy-blank" style="${anatomyBoxStyle([left,top-200,width,height])}">
          <span aria-hidden="true">${x.id+1}</span>
          <input id="anatomy-${x.id}" aria-label="Blank ${x.id+1}" autocomplete="off" autocapitalize="none"
            spellcheck="false" value="${esc(anatomyAnswers[x.id]||'')}" oninput="editAnatomy(${x.id},this.value)" onkeydown="handleAnatomyKey(event,${x.id})">
          <button type="button" class="anatomy-phone-blank" aria-label="Select blank ${x.id+1}"
            aria-pressed="${x.id===anatomyActive}" onclick="pickAnatomyBlank(${x.id},true)">${x.id+1}<small>${esc(anatomyAnswers[x.id]||'')}</small></button>
        </div>`;
      }).join('')}</div>
    </div>
  </section>`;
}

function pickAnatomyBlank(id,focus=false){
  anatomyActive=(id+ANATOMY_LABELS.length)%ANATOMY_LABELS.length;
  document.getElementById('anatomy-active-label').textContent='Blank '+(anatomyActive+1);
  const editor=document.getElementById('anatomy-active-answer');
  const diagramInput=document.getElementById('anatomy-'+anatomyActive);
  editor.value=diagramInput.value;
  editor.removeAttribute('aria-invalid');
  if(diagramInput.hasAttribute('aria-invalid'))editor.setAttribute('aria-invalid',diagramInput.getAttribute('aria-invalid'));
  document.querySelector('.anatomy-phone-blank[aria-pressed="true"]')?.setAttribute('aria-pressed','false');
  diagramInput.nextElementSibling.setAttribute('aria-pressed','true');
  if(focus)editor.focus({preventScroll:true});
}
function editAnatomy(id,value){
  if(!ANATOMY_LABELS[id])return;
  anatomyAnswers[id]=value;
  anatomyRevealed=false;
  const input=document.getElementById('anatomy-'+id);
  if(input.value!==value)input.value=value;
  input.nextElementSibling.querySelector('small').textContent=value;
  if(id===anatomyActive){
    const editor=document.getElementById('anatomy-active-answer');
    if(editor.value!==value)editor.value=value;
    editor.removeAttribute('aria-invalid');
  }
  input.removeAttribute('aria-invalid');
  input.removeAttribute('title');
  input.parentElement.classList.remove('anatomy-right','anatomy-wrong');
  document.getElementById('anatomy-status').textContent='Answers changed. Check again when ready.';
}
function gradeAnatomyBlank(id) {
  const answer = anatomyAnswers[id] || '';
  const ok = anatomyCorrect(ANATOMY_LABELS[id], answer);
  const input = document.getElementById('anatomy-' + id);
  input.parentElement.classList.toggle('anatomy-right', ok);
  input.parentElement.classList.toggle('anatomy-wrong', !ok);
  input.setAttribute('aria-invalid', String(!ok));
  input.title = ok ? 'Correct' : answer ? 'Try again' : 'Unanswered';
  return ok;
}
function handleAnatomyKey(event, id) {
  if (event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  const message = anatomyGuessFeedback(anatomyAnswers, id, event.target.value,
    gradeAnatomyBlank(id), ANATOMY_LABELS[id].answer);
  if (id === anatomyActive) pickAnatomyBlank(id);
  document.getElementById('anatomy-status').textContent = `Blank ${id + 1} · ${message}`;
}
function checkAnatomy(){
  const labels = ANATOMY_LABELS;
  const correct = labels.filter(label => gradeAnatomyBlank(label.id)).length;
  pickAnatomyBlank(anatomyActive);
  document.getElementById('anatomy-status').textContent=anatomyRevealed
    ?'Answers revealed. Study the diagram, then choose Try again.'
    :`${correct} of ${labels.length} correct. Review the marked boxes on the diagram.`;
}
function revealAnatomy(){for(const x of ANATOMY_LABELS)anatomyAnswers[x.id]=x.answer;anatomyRevealed=true;anatomyPractice();checkAnatomy()}
function resetAnatomy(){anatomyActive=0;anatomyAnswers={};anatomyRevealed=false;anatomyPractice()}
