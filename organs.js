'use strict';
const ORGAN_SETS={
 heart:{title:'Heart',image:'heart-study.webp',reference:'heart-reference.jpeg',width:900,height:600,note:'Right and left refer to the patient, so the right side of the heart appears on your left. Both pulmonary-vein callouts use the same answer. The arrows show blood flow.',labels:[
 ['Superior vena cava',[5,19,190,46],['svc'],'Large vein returning blood from the upper body to the right atrium.',[346,131]],
 ['Aorta',[705,19,190,46],[],'Main artery carrying blood from the left ventricle to the body.',[491,118]],
 ['Pulmonary artery',[705,105,190,46],['pulmonary arteries','pulmonary trunk'],'Carries blood from the right ventricle toward the lungs.',[593,172]],
 ['Pulmonary vein',[5,105,190,46],['pulmonary veins'],'Returns oxygenated blood from the lungs to the left atrium.',[275,217]],
 ['Pulmonary vein',[705,191,190,46],['pulmonary veins'],'Another callout to the vessels returning blood from the lungs.',[606,227]],
 ['Right atrium',[5,191,190,46],['ra'],'Upper chamber receiving blood returning from the body.',[324,282]],
 ['Left atrium',[705,277,190,46],['la'],'Upper chamber receiving blood from the lungs.',[563,270]],
 ['Pulmonary valve',[5,277,190,46],['pulmonic valve','pulmonary semilunar valve'],'Outflow valve from the right ventricle.',[413,358]],
 ['Mitral valve',[705,363,190,46],['bicuspid valve','left atrioventricular valve','left av valve'],'Valve between the left atrium and left ventricle.',[553,354]],
 ['Tricuspid valve',[5,363,190,46],['right atrioventricular valve','right av valve'],'Valve between the right atrium and right ventricle.',[347,365]],
 ['Aortic valve',[705,449,190,46],['aortic semilunar valve'],'Outflow valve from the left ventricle.',[508,361]],
 ['Inferior vena cava',[5,449,190,46],['ivc'],'Large vein returning blood from the lower body.',[296,488]],
 ['Right ventricle',[5,535,190,46],['rv'],'Lower chamber pumping blood toward the lungs.',[396,479]],
 ['Left ventricle',[705,535,190,46],['lv'],'Lower chamber pumping blood into systemic circulation.',[549,469]]
 ]},
 throat:{title:'Throat & pharynx',image:'throat-refined.webp',reference:'throat-reference.jpeg',width:1216,imageHeight:1293,crop:140,height:1153,note:'Use the colored key as three additional blanks: yellow, green, and purple. Hypopharynx and laryngopharynx are accepted as synonyms.',labels:[
 ['Nasal cavity',[18,284,336,62],['nasal cavities'],'Space inside the nose.'],
 ['Nasopharynx',[776,255,329,64],[],'Yellow region: part of the pharynx behind the nasal cavity.'],
 ['Oropharynx',[776,323,329,64],[],'Green region: part of the pharynx behind the oral cavity.'],
 ['Hypopharynx',[776,391,329,64],['laryngopharynx'],'Purple region: lowest part of the pharynx.'],
 ['Tongue',[14,608,195,64],[],'Muscular structure occupying much of the oral cavity.'],
 ['Pharynx',[969,738,243,68],['throat'],'Shared passage behind the nose and mouth, outlined by the bracket.'],
 ['Larynx',[12,900,280,105],['voicebox','voice box'],'Voice box, superior to the trachea.'],
 ['Esophagus',[917,1026,289,66],['oesophagus'],'Posterior passage carrying food toward the stomach.'],
 ['Trachea',[894,1101,312,68],['windpipe'],'Air passage leading toward the bronchi.']
 ]},
 lungs:{title:'Lungs & bronchial tree',image:'lungs-study.webp',reference:'lungs-reference.jpeg',width:1199,imageHeight:1312,crop:94,height:1218,note:'Right and left refer to the patient. Primary bronchi are also called main bronchi; secondary bronchi are lobar bronchi. The carina marks the division of the trachea.',labels:[
 ['Larynx',[75,190,253,65],['voice box','voicebox'],'Voice box at the top of the pictured airway.'],
 ['Cricoid cartilage',[773,282,400,70],['cricoid'],'Ring-shaped cartilage just inferior to the thyroid cartilage.'],
 ['Trachea',[70,430,262,65],['windpipe'],'Main airway tube before it branches.'],
 ['Tracheal cartilages',[775,461,410,69],['tracheal cartilage','cartilage rings','tracheal rings','c shaped cartilage rings'],'Supportive rings that help keep the trachea open.'],
 ['Carina',[647,594,142,55],[],'Ridge at the division into the two main bronchi.'],
 ['Primary bronchi',[502,870,188,70],['main bronchi','mainstem bronchi','main stem bronchi','primary bronchus'],'First two branches entering the lungs.'],
 ['Secondary bronchi',[504,976,184,80],['lobar bronchi','secondary bronchus'],'Branches supplying individual lung lobes.'],
 ['Bronchioles',[485,1163,211,57],['bronchiole'],'Smaller branches of the conducting airway.'],
 ['Right lung',[150,1251,305,60],[],'Lung on the patient’s right; appears on the viewer’s left.'],
 ['Left lung',[748,1251,324,60],[],'Lung on the patient’s left; appears on the viewer’s right.']
 ]}
};
for(const set of Object.values(ORGAN_SETS))set.labels=set.labels.map(([answer,box,aliases,hint,point],id)=>({id,answer,box,aliases,hint,point}));
let organSet='heart';const organRounds={heart:{},throat:{},lungs:{}};let organRevealed=false;
function organNormalize(v){return String(v??'').toLowerCase().trim().replace(/[()]/g,'').replace(/[-–]/g,' ').replace(/\s+/g,' ')}
function organCorrect(x,v){return [x.answer,...x.aliases].some(a=>organNormalize(a)===organNormalize(v))}
function switchOrgan(key){if(!ORGAN_SETS[key])return;organSet=key;organRevealed=false;organPractice()}
function organPractice(){
  const set=ORGAN_SETS[organSet], answers=organRounds[organSet];
  const width=set.width||709, crop=set.crop||0;
  const heart=organSet==='heart';
  const imageStyle=heart
    ? 'position:absolute;left:20.56%;top:2%;width:58.89%;height:auto'
    : `position:absolute;top:-${crop/set.height*100}%;height:${(set.imageHeight||1536)/set.height*100}%`;
  const position=([x,y,w,h])=>`left:${x/width*100}%;top:${(y-crop)/set.height*100}%;width:${w/width*100}%;height:${h/set.height*100}%`;
  app.innerHTML=`<section class="anatomy-compact skeleton-study">
    <div class="anatomy-toolbar">
      <h1>Heart, throat &amp; lung anatomy</h1>
      <div class="anatomy-actions">
        <button class="primary" onclick="checkOrgan()">Check answers</button>
        <button onclick="revealOrgan()">Reveal answers</button>
        <button onclick="resetOrgan()">Try again</button>
      </div>
    </div>
    <div class="anatomy-actions" style="justify-content:center">
      ${Object.entries(ORGAN_SETS).map(([key,diagram])=>`<button aria-pressed="${key===organSet}" class="${key===organSet?'primary':''}" onclick="switchOrgan('${key}')">${diagram.title} · ${diagram.labels.length}</button>`).join('')}
    </div>
    <p id="organ-status" role="status" aria-live="polite" style="margin:0;font-size:13px">${set.labels.length} blanks · Type in a box and press Enter to check it.</p>
    <div class="anatomy-fit"><div class="anatomy-vector-canvas" style="--diagram-ratio:${width/set.height};aspect-ratio:${width}/${set.height};overflow:hidden;background:white">
      <img src="/resources/${set.image}" alt="${set.title} diagram with answer blanks" style="${imageStyle}">
      ${heart?`<svg aria-hidden="true" viewBox="0 0 ${width} ${set.height}" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">
        ${set.labels.map(({box:[x,y,w,h],point:[px,py]})=>`<line x1="${x<width/2?x+w:x}" y1="${y+h/2}" x2="${px}" y2="${py}" stroke="#38272b" stroke-width="1.5"/>
          <circle cx="${px}" cy="${py}" r="3.4" fill="#38272b" stroke="#fff" stroke-width="1"/>`).join('')}
      </svg>`:''}
      ${(set.masks||[]).map(box=>`<span class="anatomy-mask" aria-hidden="true" style="${position(box)}"></span>`).join('')}
      ${set.labels.map(label=>`<label class="anatomy-blank skeleton-blank" style="${position(label.box)}">
        <input id="organ-${label.id}" aria-label="Organ blank ${label.id+1}" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(answers[label.id]||'')}" oninput="editOrgan(${label.id},this.value)" onkeydown="handleOrganKey(event,${label.id})">
      </label>`).join('')}
    </div></div>
    <details><summary>Diagram notes and references</summary>
      <p>${esc(set.note)}</p><a href="/resources/${set.reference||set.image}" target="_blank" rel="noopener">Original reference ↗</a>
      <p class="source">User-supplied references: heart — Cardiology Associates of Michigan; pharynx — Cleveland Clinic; lungs — WisTech Open / OpenStax-derived illustration. Practice overlays added. <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy" target="_blank" rel="noopener">Heart reference ↗</a> · <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system" target="_blank" rel="noopener">Airway reference ↗</a></p>
    </details>
  </section>`;
}
function editOrgan(id,value){
  if(!ORGAN_SETS[organSet].labels[id])return;
  organRounds[organSet][id]=value;
  organRevealed=false;
  const input=document.getElementById('organ-'+id);
  if(input.value!==value)input.value=value;
  input.removeAttribute('aria-invalid');
  input.removeAttribute('title');
  input.parentElement.classList.remove('anatomy-right','anatomy-wrong');
  document.getElementById('organ-status').textContent='Answers changed. Check again when ready.';
}
function markOrganBlank(label){
  const answer=organRounds[organSet][label.id]||'';
  const correct=organCorrect(label,answer);
  const input=document.getElementById('organ-'+label.id);
  input.parentElement.classList.toggle('anatomy-right',correct);
  input.parentElement.classList.toggle('anatomy-wrong',!correct);
  input.setAttribute('aria-invalid',String(!correct));
  input.title=correct?'Correct':answer.trim()?'Try again':'Unanswered';
  return correct;
}
function handleOrganKey(event,id){
  if(event.key!=='Enter'||event.isComposing)return;
  event.preventDefault();
  const label = ORGAN_SETS[organSet].labels[id];
  const message = anatomyGuessFeedback(organRounds[organSet], id, event.target.value, markOrganBlank(label), label.answer);
  document.getElementById('organ-status').textContent = `Blank ${id + 1} · ${message}`;
}
function checkOrgan(){
  const labels=ORGAN_SETS[organSet].labels;
  const correct=labels.filter(markOrganBlank).length;
  document.getElementById('organ-status').textContent=organRevealed
    ?'Answers revealed. Study the diagram, then choose Try again.'
    :`${correct} of ${labels.length} correct. Review the marked boxes on the diagram.`;
}
function revealOrgan(){for(const x of ORGAN_SETS[organSet].labels)organRounds[organSet][x.id]=x.answer;organRevealed=true;organPractice();checkOrgan()}
function resetOrgan(){organRounds[organSet]={};organRevealed=false;organPractice()}
