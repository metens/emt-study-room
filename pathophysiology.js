// Chapter 7. Each bracketed term doubles as a recall prompt. Alternatives follow |.
const pathoStudy = (() => {
const topics = [
  ['Cell structure', 0, 'A cell needs a working boundary, a set of instructions and a source of energy.', [
    'The [cell membrane|plasma membrane] controls what enters and leaves the cell.',
    'The nucleus contains [DNA|deoxyribonucleic acid], the genetic instructions for the cell.',
    'Most aerobic ATP production takes place in the [mitochondria|mitochondrion].',
    'The cell uses [ATP|adenosine triphosphate] to power processes such as active transport.'
  ]],
  ['Water and electrolytes', 0, 'Energy failure disrupts ion balance. Sodium can build up inside the cell, drawing in water and causing swelling.', [
    'Dissolved substances that carry an electrical charge are called [electrolytes|ions].',
    'The sodium–potassium pump uses ATP to move [sodium|Na] out of the cell.',
    'The pump moves [potassium|K] into the cell.',
    'Water movement across a selectively permeable membrane toward a higher solute concentration is [osmosis].'
  ]],
  ['Cellular metabolism', 1, 'Compare the two cells. With oxygen, each glucose molecule yields much more ATP. Without enough oxygen, energy production falls.', [
    'The simple sugar used as fuel in both pathways is [glucose].',
    'Metabolism that uses oxygen to produce ATP is [aerobic|aerobic metabolism].',
    'Without enough oxygen, cells rely more on [anaerobic] metabolism.',
    'Anaerobic glycolysis yields a net [2|two] ATP per glucose molecule.'
  ]],
  ['Homeostasis and stress', 2, 'A change in blood pressure triggers a response that helps bring pressure back toward its usual range. This is negative feedback.', [
    'Maintaining a stable internal environment is called [homeostasis].',
    'The [sympathetic] division drives the fight-or-flight response and accelerates the heart.',
    'The [parasympathetic] division slows the heart during rest.',
    'Epinephrine and norepinephrine belong to a group of chemicals called [catecholamines].'
  ]],
  ['Oxygen delivery', 3, 'Follow oxygen from an inhaled breath to a tissue cell. Air movement, gas exchange and blood flow must all work together.', [
    'Moving air into and out of the lungs is [ventilation].',
    'The exchange of gases between alveolar air and blood is external [respiration].',
    'Blood flow through tissue capillaries is called [perfusion].',
    'The waste gas carried back to the lungs for exhalation is [carbon dioxide|CO2].'
  ]],
  ['Airway and breathing', 4, 'Air passes through progressively smaller branches. Narrowing or blockage can limit how much air reaches the alveoli.', [
    'Below the larynx, the [trachea|windpipe] divides into the two main bronchi.',
    'The small airway branches leading toward the alveoli are [bronchioles].',
    'During inhalation, the [diaphragm] contracts and moves down, lowering pressure in the chest.',
    'The amount of air moved in a single breath is the [tidal volume|VT].'
  ]],
  ['Minute ventilation', 4, 'At 12 breaths per minute and 500 mL per breath, minute ventilation is 6,000 mL/min. Only part of that air reaches gas-exchanging surfaces.', [
    'Tidal volume multiplied by respiratory rate gives [minute ventilation|minute volume].',
    'Air in conducting passages that do not exchange gases occupies anatomical [dead space].',
    'With a 500 mL breath and 150 mL of dead space, [350] mL reaches the alveoli.',
    'If breaths become shallower at the same rate, alveolar ventilation [decreases|falls|drops].'
  ]],
  ['Alveolar gas exchange', 5, 'Oxygen crosses into pulmonary capillaries while carbon dioxide moves into the air sacs. Fluid between air and blood can slow that exchange.', [
    'The small air sacs where gas exchange occurs are called [alveoli].',
    'Gases moving down their partial pressure gradients cross the membrane by [diffusion].',
    'In V/Q matching, V stands for ventilation and Q stands for [perfusion|blood flow].',
    'A ventilated alveolus with too little blood flow is an example of a V/Q [mismatch].'
  ]],
  ['Respiratory compensation', 5, 'When carbon dioxide builds up, acidity increases. Faster or deeper breathing can remove more carbon dioxide if air reaches the alveoli.', [
    'Sensors that detect chemical changes in the blood are called [chemoreceptors].',
    'Retaining carbon dioxide makes the blood more acidic, so pH [falls|decreases|drops].',
    'Increasing effective ventilation removes more [carbon dioxide|CO2].',
    'A faster respiratory rate can compensate for a smaller [tidal volume] if breaths still reach the alveoli.'
  ]],
  ['Blood components', 6, 'Loss of blood reduces both circulating volume and the ability to transport oxygen. The liquid and cellular components have different jobs.', [
    'The liquid portion of blood is [plasma].',
    'The oxygen-binding protein in red blood cells is [hemoglobin|haemoglobin].',
    'The blood cells that help defend against infection are [white blood cells|leukocytes|WBCs].',
    'Cell fragments that help form a plug at a vessel injury are [platelets|thrombocytes].'
  ]],
  ['Vessels and pressure', 7, 'Arterioles regulate flow into capillary beds. Changing vessel diameter changes resistance and helps redirect blood during stress.', [
    'Vessels that carry blood away from the heart are [arteries].',
    'The small vessels that feed capillary beds are [arterioles].',
    'The thin vessels where nutrients and wastes are exchanged are [capillaries].',
    'Narrowing of blood vessels by smooth muscle contraction is [vasoconstriction].'
  ]],
  ['Loss of vascular tone', 8, 'The same blood volume can underfill a larger vascular space. When vessels widen throughout the body, pressure may fall even without bleeding.', [
    'Widening of the blood vessels is called [vasodilation|vasodilatation].',
    'Vascular stretch receptors that detect pressure changes are called [baroreceptors|stretch receptors].',
    'Widespread loss of vascular tone can cause [distributive] shock.',
    'A severe allergic reaction that can cause widespread vessel dilation is [anaphylaxis].'
  ]],
  ['The heart as a pump', 3, 'Cardiac output equals heart rate multiplied by stroke volume. At 70 beats/min and 70 mL/beat, the heart pumps 4.9 L/min.', [
    'The amount of blood ejected by a ventricle per beat is [stroke volume|SV].',
    'The filling of the ventricle before contraction determines [preload].',
    'The strength of the heart muscle’s contraction is its [contractility].',
    'The pressure the ventricle must overcome to eject blood contributes to [afterload].'
  ]],
  ['Pump failure and shock', 3, 'A weak contraction, a disorganized rhythm or a physical blockage can reduce forward blood flow. Identify which part of circulation has failed.', [
    'A failure to perfuse tissues adequately is called [shock|hypoperfusion].',
    'Shock from failure of the heart muscle to pump effectively is [cardiogenic] shock.',
    'A physical barrier to filling or forward blood flow causes [obstructive] shock.',
    'Severe blood or fluid loss can cause [hypovolemic|hypovolaemic] shock.'
  ]],
  ['Stages of shock', 8, 'A faster pulse, rapid breathing, sweating and delayed capillary refill may appear before blood pressure falls. Look at how these findings change together.', [
    'When the body maintains blood pressure despite poor perfusion, shock may still be [compensated].',
    'Constriction of skin vessels can prolong [capillary refill|capillary refill time].',
    'When compensation fails and blood pressure falls, shock is [decompensated].',
    'Prolonged hypoperfusion can cause permanent organ damage in [irreversible] shock.'
  ]],
  ['Fluid balance and edema', 9, 'Fluid can leave the bloodstream and collect in tissue. A patient can have visible swelling and too little circulating volume at the same time.', [
    'Fluid between the cells is called [interstitial] fluid.',
    'The pressure that pushes fluid out of capillaries is [hydrostatic] pressure.',
    'Plasma proteins draw water into vessels through [oncotic|colloid osmotic] pressure.',
    'Excess fluid in the tissue spaces causes swelling called [edema|oedema].'
  ]]
];
const src = i => '/resources/pathophysiology/' + i + '.webp';
const figures = ['The cell','Aerobic and anaerobic metabolism','Autonomic nervous system','Oxygen delivery and circulation','Bronchial tree','Alveoli and capillaries','Blood components','Blood vessels','Vessel dilation','Capillary permeability'];
const diagrams = [
  [0,1616,1288,83,[
    [230,201,311,247,'Cilia'],[1093,208,1250,255,'Microvilli'],[15,367,183,452,'Secretory vesicles'],
    [1255,425,1390,477,'Cytosol'],[16,514,266,560,'Mitochondrion|mitochondria'],
    [1256,496,1610,584,'Smooth endoplasmic reticulum|smooth ER|SER'],[24,576,198,629,'Lysosome'],
    [1254,615,1481,668,'Cytoskeleton'],[24,654,295,706,'Golgi apparatus|golgi body'],
    [1254,720,1515,766,'Cell membrane|plasma membrane'],[16,757,350,846,'Rough endoplasmic reticulum|rough ER|RER'],
    [1256,800,1447,847,'Ribosomes|ribosome'],[17,894,192,941,'Nucleolus'],[1255,902,1554,955,'Nuclear envelope|nuclear membrane'],
    [14,1004,195,1050,'Chromatin'],[1256,1015,1496,1068,'Nuclear pores'],[14,1090,176,1135,'Centriole']
  ]],
  [1,1062,1364,156,[
    [523,166,626,207,'Capillary'],[469,410,618,446,'Mitochondria|mitochondrion'],
    [282,451,379,486,'Oxygen|O2'],[282,501,379,534,'Glucose'],[742,453,806,495,'CO2|carbon dioxide'],
    [785,518,951,607,'Abundant ATP|32 ATP|abundant 32 ATP|ATP'],[529,671,584,705,'Cell'],[708,746,772,785,'Water|H2O'],
    [532,825,635,866,'Capillary'],[478,1074,627,1110,'Mitochondria|mitochondrion'],
    [680,1046,783,1136,'Minimal ATP|2 ATP|ATP'],[244,1161,344,1198,'Glucose'],
    [750,1191,837,1273,'Pyruvic acid|pyruvate'],[890,1191,966,1273,'Lactic acid|lactate'],[539,1328,592,1361,'Cell']
  ]],
  [4,1286,1066,124,[
    [888,216,990,262,'Larynx'],[886,268,1009,308,'Trachea'],
    [210,339,446,420,'Right primary bronchus|right main bronchus|right mainstem bronchus|right bronchus'],
    [1051,339,1284,420,'Left primary bronchus|left main bronchus|left mainstem bronchus|left bronchus'],
    [5,570,298,617,'Secondary bronchus|lobar bronchus'],[789,802,931,878,'Tertiary bronchus|segmental bronchus'],[770,912,930,954,'Bronchiole']
  ]],
  [5,1286,934,152,[
    [487,301,634,341,'Bronchiole'],[508,372,661,441,'Respiratory bronchiole'],
    [1082,415,1284,454,'Smooth muscle'],[1082,480,1253,518,'Elastin fibers|elastic fibers'],
    [1082,579,1225,625,'Capillaries|capillary'],[822,746,922,785,'Alveoli|air sacs'],[387,848,507,923,'Alveoli|air sacs']
  ]],
  [6,1286,938,70,[
    [215,90,424,127,'White blood cells|WBCs|leukocytes'],[1038,90,1224,127,'Red blood cells|RBCs|erythrocytes'],
    [411,370,541,412,'Eosinophil'],[80,400,205,442,'Monocyte'],[94,634,203,675,'Basophil'],
    [431,663,563,706,'Neutrophil'],[69,859,218,901,'Lymphocyte'],[480,893,587,931,'Platelets|thrombocytes']
  ]],
  [7,1286,1136,72,[
    [66,162,150,202,'Artery'],[831,162,892,197,'Vein'],[727,416,861,460,'Capillaries|capillary bed'],
    [5,505,120,541,'Arteriole'],[1193,538,1284,575,'Venule'],[45,736,314,779,'Precapillary sphincters'],[998,737,1154,773,'Small venule|venule']
  ]]
];
const $ = selector => app.querySelector(selector);
let lesson = 0, practice = 0, diagram = 0;
const collection = {
  id:'patho',
  options: selected => diagrams.map(([id],i)=>`<option value="${i}" ${i===selected?'selected':''}>${figures[id]}</option>`).join(''),
  draw(i,root) {
    diagram = i;
    const [id,...geometry] = diagrams[i];
    anatomyLabelDrill('patho-'+id,root,{round:[figures[id],...geometry],src:src(id)});
  }
};
const questions = topics.map(t=>t[3].map(line=>{
  const [before,key,after] = line.split(/[\[\]]/);
  return {before,after,answer:key.split('|')[0],accepted:key.split('|')};
}));
const clean = s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const matches = (q,value)=>q.accepted.some(s=>clean(s)===clean(value));
const link = (route,name)=>`<a href="#${route}">${name}</a>`;
function hub(){
  app.innerHTML=`<section class="anatomy-study-hub path-hub">
    <h1>Principles of Pathophysiology</h1>
    <div class="chapter-tabs">
      <button aria-pressed="true" onclick="chooseChapterTab(this)">Summary</button>
      <button aria-pressed="false" onclick="chooseChapterTab(this)">Lessons &amp; practice</button>
    </div>
    <section class="chapter-summary">
      <header><h2>Chapter 7 summary</h2><a href="#course-pathophysiology-deck">Review 24 slides →</a></header>
      <p>Pathophysiology explains how illness or injury disrupts normal body functions.</p>
      <p><strong>Oxygen delivery.</strong> Cells need ventilation, gas exchange and blood flow to supply oxygen. Without enough oxygen, ATP production falls and cells struggle to regulate water and electrolytes.</p>
      <p><strong>Shock.</strong> Poor tissue perfusion can result from volume loss (hypovolemic), widespread vessel dilation (distributive), pump failure (cardiogenic) or blocked flow (obstructive).</p>
      <p><strong>Compensation.</strong> After blood loss, a faster pulse and narrower vessels can maintain blood pressure despite poor perfusion. If compensation fails, pressure drops and organs may suffer damage.</p>
    </section>
    <div class="anatomy-study-groups">
      <section class="contentcard"><h2>Learning modules</h2><ul>
        <li>${link('patho-lessons','Illustrated lessons')}<p>Follow oxygen from the airway to the cell. Explore how the body responds when delivery falls short.</p></li>
        <li>${link('patho-quiz','Pathophysiology quiz')}<p>Type one answer per topic and review missed questions.</p></li>
      </ul></section>
      <section class="contentcard"><h2>Fill-in-the-blank practice</h2><ul>
        <li>${link('patho-blanks','Practice by topic')}<p>16 sets covering metabolism, breathing, circulation, shock and fluid balance.</p></li>
        <li>${link('patho-diagrams','Label the diagrams')}<p>Cells, metabolism, airways, alveoli, blood and vessels.</p></li>
      </ul></section>
    </div></section>`;
}
function frame(title,content,back='pathophysiology'){
  app.innerHTML=`<section class="path-study">
    <header><h1>${title}</h1>${link(back,back==='pathophysiology'?'← Overview':'← Lessons')}</header>
    <section class="contentcard path-panel">${content}</section></section>`;
}
function study(drill){
  const n = drill ? practice : lesson;
  const [,id,summary] = topics[n];
  const prompts = questions[n];
  const d = diagrams.findIndex(row=>row[0]===id);
  const notes = prompts.map(({before,after,answer},i)=>`<li>${before}${drill?`<input aria-label="Blank ${i+1}" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done">`:`<strong>${answer}</strong>`}${after}</li>`).join('');
  const steps = `<div class="path-steps"><b>${drill?'Blank':'Detail'}</b>${prompts.map((_,i)=>`<button aria-pressed="${i===0}">${i+1}</button>`).join('')}</div>`;
  frame(drill?'Fill in the blanks':'Pathophysiology',`
    <div class="path-row"><select aria-label="Choose a topic">${topics.map(([name],i)=>`<option value="${i}" ${n===i?'selected':''}>${i+1}. ${name}</option>`).join('')}</select>
    ${drill?'':link('patho-quiz','Quiz →')}</div>
    <div class="path-body">
      <button class="path-figure" aria-label="Enlarge ${figures[id]}"><img src="${src(id)}" alt="${figures[id]}"></button>
      <div class="path-copy">
        ${drill?`${steps}<ol>${notes}</ol><div role="status">Press Enter to check one blank.</div>
          <div class="path-row"><button class="primary" id="grade">Check answers</button><button id="reveal">Reveal</button><button id="clear">Try again</button></div>`:
          `<p>${summary}</p><details><summary>Study details</summary>${steps}<ul>${notes}</ul></details>
          <div class="path-row">${link('patho-blanks','Fill in the blanks')}
          ${d<0?'':link('patho-diagrams','Label diagram')}</div>`}
      </div>
    </div>
    <div class="path-row"><button id="prev" ${n===0?'disabled':''}>← Previous</button><span>${n+1} / ${topics.length}</span><button id="next" ${n===topics.length-1?'disabled':''}>Next →</button></div>
    <dialog><button>Close ×</button><img src="${src(id)}" alt="${figures[id]}"></dialog>`,drill?'patho-lessons':'pathophysiology');
  $('.path-figure').onclick=()=>$('dialog').showModal();
  $('dialog button').onclick=()=>$('dialog').close();
  function move(i){
    if(drill) practice=i;
    else lesson=i;
    study(drill);
  }
  $('select').onchange=e=>move(Number(e.target.value));
  $('#prev').onclick=()=>move(n-1);
  $('#next').onclick=()=>move(n+1);
  const stepsList=[...app.querySelectorAll('.path-steps button')];
  const lines=[...app.querySelectorAll('.path-copy li')];
  stepsList.forEach((button,i)=>{
    button.onclick=()=>{
      stepsList.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
      lines.forEach((line,j)=>line.classList.toggle('shown',i===j));
      if(drill) $('.path-copy [role=status]').textContent='';
    };
  });
  lines[0].classList.add('shown');
  if(!drill){
    $('a[href="#patho-blanks"]').onclick=()=>{practice=n};
    if(d>=0) $('a[href="#patho-diagrams"]').onclick=()=>{diagram=d};
    return;
  }
  const inputs=[...app.querySelectorAll('input')], attempts=[];
  const status=$('.path-copy [role=status]');
  function grade(input,i){
    const ok=matches(prompts[i],input.value);
    stepsList[i].dataset.result=input.dataset.result=ok?'correct':input.value.trim()?'incorrect':'';
    return ok;
  }
  inputs.forEach((input,i)=>{
    input.oninput=()=>{stepsList[i].dataset.result=input.dataset.result='';status.textContent=''};
    input.onkeydown=e=>{
      if(e.key!=='Enter'||e.isComposing)return;
      e.preventDefault();
      const ok=grade(input,i);
      status.textContent=anatomyGuessFeedback(attempts,i,input.value,ok,prompts[i].answer);
      input.blur();
    };
  });
  $('#grade').onclick=()=>{status.textContent=inputs.filter(grade).length+' of '+inputs.length+' correct.'};
  $('#reveal').onclick=()=>{
    inputs.forEach((input,i)=>{input.value=prompts[i].answer;stepsList[i].dataset.result=input.dataset.result='revealed'});
    status.textContent='Answers revealed.';
  };
  $('#clear').onclick=()=>study(true);
}
function quiz(){
  const deck=shuffle(questions.map(set=>shuffle(set)[0]));
  const missed=[];
  let i=0;
  function ask(){
    const q=deck[i];
    if(!q){
      frame('Quiz results',`<div class="path-question">
        <h2>${deck.length-missed.length} of ${deck.length} correct</h2>
        ${missed.length?'<h3>Review missed questions</h3><div id="miss"></div><button id="review">Next missed question →</button>':''}
        <button class="primary" id="again">Play again</button></div>`);
      $('#again').onclick=quiz;
      if(missed.length){
        let j=0;
        const review=()=>{
          const {q,value,number}=missed[j];
          $('#miss').innerHTML=`<strong>Question ${number} · ${j+1} of ${missed.length} missed</strong><p>${q.before}<strong>${q.answer}</strong>${q.after}</p><p>Your answer was “${esc(value)}”</p>`;
        };
        review();
        $('#review').hidden=missed.length===1;
        $('#review').onclick=()=>{j=(j+1)%missed.length;review()};
      }
      return;
    }
    frame('Pathophysiology quiz',`<form class="path-question"><strong>Question ${i+1} of ${deck.length} · ${i-missed.length} correct</strong>
      <h2><label for="guess">${q.before}____${q.after}</label></h2>
      <input id="guess" required maxlength="60" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type your answer">
      <div role="status"></div><div class="path-row"><button class="primary">Check answer</button><button type="button" id="hint">Show hint</button></div></form>`);
    const input=$('#guess'), status=$('.path-question [role=status]');
    $('#hint').onclick=()=>{status.textContent='Starts with “'+q.answer[0]+'” · '+q.answer.length+' characters'};
    $('form').onsubmit=e=>{
      e.preventDefault();
      if(input.readOnly){i++;ask();return}
      const value=input.value.trim();
      if(!value)return;
      const ok=matches(q,value);
      if(!ok)missed.push({q,value,number:i+1});
      input.readOnly=true;
      input.dataset.result=ok?'correct':'incorrect';
      input.blur();
      status.textContent=ok?'Correct.':'Correct answer: '+q.answer;
      $('#hint').hidden=true;
      $('.path-question .primary').textContent=i===deck.length-1?'See results':'Next question →';
      $('.path-question .primary').focus({preventScroll:true});
    };
  }
  ask();
}
return route=>{
  if(route==='patho-diagrams') anatomyPdfPractice(diagram,collection);
  else if(route==='patho-quiz') quiz();
  else if(route==='pathophysiology') hub();
  else study(route==='patho-blanks');
};
})();
