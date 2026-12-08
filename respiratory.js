'use strict';

const RESPIRATORY_PANELS = [
  {
    title: 'Lungs overview',
    viewBox: [-65, 0, 810, 477],
    instruction: 'Label the structures on the lung illustration. Follow each leader line to the structure it marks.',
    drawing: `<svg width="709" height="477" viewBox="0 0 709 477"><image href="/resources/respiratory-practice.jpeg" x="0" y="-200" width="709" height="1536"/></svg>
      <g fill="#fff"><rect x="135" y="23" width="127" height="32"/><rect x="342" y="48" width="68" height="29"/>
      <rect x="515" y="109" width="150" height="36"/><rect x="8" y="234" width="86" height="35"/>
      <rect x="609" y="316" width="68" height="36"/><rect x="260" y="430" width="106" height="38"/></g>
      <path d="M87 390 124 345 M548 392 455 337" fill="none" stroke="#264342" stroke-width="2"/>
      <circle cx="124" cy="345" r="3" fill="#264342"/><circle cx="455" cy="337" r="3" fill="#264342"/>`,
    targets: [
      ['Right main bronchus', [130, 15, 144, 43], 'The main airway entering the patient’s right lung, on the viewer’s left.', ["Right bronchus","Right primary bronchus","Right mainstem bronchus"]],
      ['Trachea', [341, 42, 106, 41], 'The windpipe. C-shaped cartilage rings support the airway.'],
      ['Intercostal muscles', [509, 104, 160, 44], 'Muscles between the ribs. External intercostals help lift the rib cage during inhalation.'],
      ['Bronchiole', [-58, 229, 153, 44], 'A smaller airway branch leading toward the gas-exchange region.', ["Bronchioles"]],
      ['Alveoli', [602, 311, 122, 44], 'Clusters of tiny air sacs. Their thin walls allow gas exchange with surrounding capillaries.', ["Alveolus"]],
      ['Diaphragm', [250, 427, 126, 44], 'The main muscle of quiet inhalation. Contraction flattens and lowers it.'],
      ['Rib cage', [-51, 371, 136, 42], 'The bony framework protects the lungs and moves with breathing.', ["Ribs","Thoracic cage"]],
      ['Lung', [547, 372, 139, 42], 'The lung contains branching airways and alveoli.']
    ]
  },
  {
    title: 'Upper airway',
    viewBox: [-105, 0, 825, 350],
    instruction: 'Trace inhaled air from the nostril toward the trachea.',
    drawing: `<path d="M330 42 C229 24 160 70 157 121 L123 160 Q116 171 137 177 L149 183 L153 213 Q157 241 200 239 L225 241 Q232 276 201 331 L386 331 Q345 281 354 231 Q401 186 404 126 Q404 67 330 42Z" fill="#f7decb" stroke="#76534a" stroke-width="3"/>
      <path d="M141 172 Q145 132 197 124 Q248 119 281 145 L291 177 Q249 151 198 161 L146 179Z" fill="#f38699" stroke="#963f57" stroke-width="3"/>
      <path d="M155 191 Q208 177 261 192 Q226 224 161 207Z" fill="#dc7b7c" stroke="#963f57" stroke-width="2"/>
      <path d="M274 140 Q300 150 302 180 L302 230 Q295 244 280 237 L279 188 Q276 169 263 157Z" fill="#af85bf" stroke="#694671" stroke-width="2"/>
      <path d="M278 229 Q294 220 310 232 L307 259 Q293 268 278 258Z" fill="#76b1da" stroke="#31546a" stroke-width="2"/>
      <path d="M285 259 H308 L319 338 H294Z" fill="#a6ccdf" stroke="#31546a" stroke-width="2"/>
      <path d="M287 272h23 m-21 14h23 m-21 14h23 m-21 14h23 m-21 14h23" stroke="#47768e" stroke-width="3"/>
      <g fill="none" stroke="#264342" stroke-width="2"><path d="M142 177H63 M194 142L229 89H358 M292 191H488 M307 243L346 280H481"/></g>`,
    targets: [
      ['Nostril', [-99, 156, 163, 42], 'Air enters through the nostril during nasal breathing.', ["Naris","Nares","Nose"]],
      ['Nasal cavity', [356, 68, 167, 42], 'Helps warm, moisten and filter inhaled air.'],
      ['Pharynx', [485, 170, 169, 42], 'A shared passage for air and food behind the nose and mouth.'],
      ['Larynx', [479, 259, 164, 42], 'The voice box connects the pharynx to the trachea.', ["Voice box","Voicebox"]]
    ]
  },
  {
    title: 'Alveolar gas exchange',
    viewBox: [-70, 0, 900, 310],
    instruction: 'Label the two structures and the direction of each gas. The upper chamber contains alveolar air and the lower channel contains blood.',
    drawing: `<defs><marker id="resp-gas-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill="context-stroke"/></marker>
      <linearGradient id="resp-blood"><stop stop-color="#638ad0"/><stop offset="1" stop-color="#df6973"/></linearGradient></defs>
      <path d="M113 204 Q101 139 157 120 Q166 60 235 77 Q269 33 322 67 Q374 34 412 78 Q478 61 496 118 Q548 134 541 204Z" fill="#fbe1e5" stroke="#a0475d" stroke-width="5"/>
      <path d="M76 223H574V280H76Z" fill="url(#resp-blood)" stroke="#4b6076" stroke-width="3"/>
      <g fill="#ab3a51" opacity=".75"><ellipse cx="112" cy="252" rx="18" ry="8"/><ellipse cx="195" cy="247" rx="18" ry="8"/><ellipse cx="427" cy="252" rx="18" ry="8"/><ellipse cx="520" cy="247" rx="18" ry="8"/></g>
      <path d="M255 148V255" stroke="#1b7758" stroke-width="7" marker-end="url(#resp-gas-arrow)"/>
      <path d="M385 252V147" stroke="#285998" stroke-width="7" marker-end="url(#resp-gas-arrow)"/>
      <path d="M534 204L580 173H630 M569 256H629" fill="none" stroke="#264342" stroke-width="2"/>
      <path d="M239 184H171 M401 184H466" fill="none" stroke="#264342" stroke-width="2"/>`,
    targets: [
      ['Thin alveolar wall', [627, 151, 194, 44], 'A short diffusion distance helps gases cross between alveolar air and capillary blood.', ["Alveolar wall","Alveolar membrane","Alveolar-capillary membrane"]],
      ['Capillary network', [627, 234, 194, 44], 'Small blood vessels lie next to the air sacs and carry blood through the gas-exchange region.', ["Capillary","Capillaries","Pulmonary capillaries","Pulmonary capillary network"]],
      ['O₂ into blood', [-3, 163, 175, 42], 'Oxygen diffuses from alveolar air into pulmonary capillary blood.', ["Oxygen","Oxygen into blood","O2 into the blood"]],
      ['CO₂ into alveoli', [465, 163, 156, 42], 'Carbon dioxide diffuses from pulmonary capillary blood into the alveoli and is exhaled.', ["Carbon dioxide","Carbon dioxide into alveoli","CO2 into the alveoli"]]
    ]
  },
  {
    title: 'Breathing mechanics',
    viewBox: [0, 0, 709, 340],
    instruction: 'Compare the two phases of quiet breathing. Label the movement of the ribs, diaphragm, and air.',
    drawing: `<defs><marker id="resp-breath-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill="#315e63"/></marker></defs>
      <rect x="19" y="20" width="324" height="300" rx="18" fill="#eef7f1"/><rect x="366" y="20" width="324" height="300" rx="18" fill="#eef5fc"/>
      <g fill="#203d3b" font-size="20" font-weight="700" text-anchor="middle"><text x="181" y="53">Inhale</text><text x="528" y="53">Exhale</text></g>
      <g fill="#f9cbd5" stroke="#984e62" stroke-width="2"><path d="M182 95Q86 113 88 222L272 222Q269 113 182 95Z"/><path d="M528 111Q440 131 445 218Q528 156 611 218Q616 131 528 111Z"/></g>
      <g fill="none" stroke="#b86b43" stroke-width="10" stroke-linecap="round"><path d="M88 225Q183 211 273 225"/><path d="M445 220Q528 146 611 220"/></g>
      <g stroke="#315e63" stroke-width="4" marker-end="url(#resp-breath-arrow)"><path d="M105 141L72 112"/><path d="M252 141L285 112"/><path d="M181 211V251"/><path d="M451 116L473 145"/><path d="M608 116L586 145"/><path d="M528 192V151"/><path d="M181 65V111"/><path d="M528 114V67"/></g>
      <path d="M181 88H195 M514 88H528 M72 111V115 M636 111L608 116 M181 251V263 M611 220V263" fill="none" stroke="#264342" stroke-width="2"/>`,
    targets: [
      ['Ribs move up and out', [23, 68, 140, 43], 'External intercostals contract to help lift and expand the rib cage.', ["Up and out","Up and outward"]],
      ['Contracts and flattens', [55, 263, 252, 46], 'The diaphragm moves down, increasing the volume of the chest.', ["Diaphragm contracts and flattens","Contracts","Flattens","Moves down"]],
      ['Air enters', [195, 67, 142, 43], 'Expansion lowers pressure in the alveoli below atmospheric pressure, so air flows in.', ["Volume rises, pressure falls, air enters","Air in","Inward","In","Inhalation"]],
      ['Ribs move down and in', [546, 68, 140, 43], 'During quiet exhalation, the rib cage returns toward its resting position.', ["Down and in","Down and inward"]],
      ['Relaxes and domes', [402, 263, 252, 46], 'During quiet exhalation, relaxation and elastic recoil reduce chest volume.', ["Diaphragm relaxes and domes","Relaxes","Domes","Moves up"]],
      ['Air leaves', [372, 67, 142, 43], 'As the lungs recoil, alveolar pressure rises above atmospheric pressure and air flows out.', ["Volume falls, pressure rises, air leaves","Air out","Outward","Out","Exhalation"]]
    ]
  }
];

let respiratoryPanel = 0;
const respiratoryRounds = RESPIRATORY_PANELS.map(() => ({answers: {}, revealed: false, graded: {}}));

function respiratoryNormalize(value) {
  return value.toLowerCase().replaceAll('₂', '2').replace(/[^a-z0-9 ]/g, ' ').trim().replace(/\s+/g, ' ');
}

function respiratoryPractice() {
  const panel = RESPIRATORY_PANELS[respiratoryPanel];
  const round = respiratoryRounds[respiratoryPanel];
  const [left, top, width, height] = panel.viewBox;
  const position = ([x, y, w, h]) =>
    `left:${(x-left)/width*100}%;top:${(y-top)/height*100}%;width:${w/width*100}%;height:${h/height*100}%`;

  app.innerHTML = `<section class="anatomy-compact skeleton-study">
    <div class="anatomy-toolbar">
      <h1>Respiratory diagrams</h1>
      <div class="anatomy-actions">
        <button class="primary" onclick="respiratoryCheck()">Check answers</button>
        <button onclick="respiratoryReveal()">Reveal answers</button>
        <button onclick="respiratoryReset()">Try again</button>
      </div>
    </div>
    <div class="anatomy-actions" style="justify-content:center" aria-label="Diagram panels">
      ${RESPIRATORY_PANELS.map((item, index) =>
        `<button id="resp-tab-${index}" aria-pressed="${index===respiratoryPanel}" class="${index===respiratoryPanel?'primary':''}" onclick="respiratorySwitch(${index})">${esc(item.title)} · ${item.targets.length}</button>`).join('')}
    </div>
    <p id="resp-status" role="status" aria-live="polite" style="margin:0;font-size:13px">${panel.targets.length} blanks · Type in a box and press Enter to check it.</p>
    <div class="anatomy-fit"><div class="anatomy-vector-canvas" style="--diagram-ratio:${width/height};aspect-ratio:${width}/${height};overflow:hidden;background:white">
      <svg viewBox="${panel.viewBox.join(' ')}" role="img" aria-label="${esc(panel.title)} diagram" style="display:block;width:100%;height:100%">${panel.drawing}</svg>
      ${panel.targets.map(([, box], index) => `<label class="anatomy-blank skeleton-blank" style="${position(box)}">
        <input id="resp-blank-${index}" aria-label="${esc(panel.title)} blank ${index+1}" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(round.answers[index]||'')}" oninput="respiratoryEdit(${index},this.value)" onkeydown="respiratoryKey(event,${index})">
      </label>`).join('')}
    </div></div>
    <details><summary>Diagram notes and references</summary>
      <p>${esc(panel.instruction)}</p><ul id="resp-feedback" hidden></ul>
      <p class="source">Lung illustration from the supplied Science Sauce reference. Insets adapted from the supplied respiratory-system and gas-exchange references. <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange" target="_blank" rel="noopener">Gas exchange reference</a> · <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing" target="_blank" rel="noopener">Breathing mechanics reference</a></p>
    </details>
  </section>`;
  Object.entries(round.graded).forEach(([index, correct]) => respiratoryMark(index, correct));
  respiratoryFeedback();
}

function respiratorySwitch(index) {
  if (!RESPIRATORY_PANELS[index]) return;
  respiratoryPanel = index;
  respiratoryPractice();
  document.getElementById('resp-tab-'+index).focus({preventScroll:true});
}

function respiratoryEdit(index, value) {
  const round = respiratoryRounds[respiratoryPanel];
  round.answers[index] = value;
  round.revealed = false;
  delete round.graded[index];
  respiratoryMark(index);
  respiratoryFeedback();
  document.getElementById('resp-status').textContent = 'Answer changed. Press Enter to check it.';
}

function respiratoryMark(index, correct) {
  const input = document.getElementById('resp-blank-'+index);
  input.parentElement.classList.toggle('anatomy-right', correct===true);
  input.parentElement.classList.toggle('anatomy-wrong', correct===false);
  if (correct === undefined) {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('title');
    return;
  }
  input.setAttribute('aria-invalid', String(!correct));
  input.title = correct ? 'Correct' : input.value.trim() ? 'Try again' : 'Unanswered';
}

function respiratoryGrade(index) {
  const [answer, , , aliases=[]] = RESPIRATORY_PANELS[respiratoryPanel].targets[index];
  const round = respiratoryRounds[respiratoryPanel];
  const value = respiratoryNormalize(round.answers[index]||'');
  const correct = [answer, ...aliases].some(item => respiratoryNormalize(item) === value);
  round.graded[index] = correct;
  respiratoryMark(index, correct);
  return correct;
}

function respiratoryFeedback() {
  const round = respiratoryRounds[respiratoryPanel];
  const list = document.getElementById('resp-feedback');
  list.innerHTML = RESPIRATORY_PANELS[respiratoryPanel].targets.map(([answer, , hint], index) =>
    round.graded[index] ? `<li><strong>${esc(answer)}</strong> · ${esc(hint)}</li>` : '').join('');
  list.hidden = !list.innerHTML;
}

function respiratoryKey(event, index) {
  if (event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  respiratoryGrade(index);
  respiratoryFeedback();
  const {title} = document.getElementById('resp-blank-'+index);
  document.getElementById('resp-status').textContent = `Blank ${index+1} · ${title}.`;
}

function respiratoryCheck() {
  const round = respiratoryRounds[respiratoryPanel];
  const targets = RESPIRATORY_PANELS[respiratoryPanel].targets;
  const correct = targets.map((_, index) => respiratoryGrade(index)).filter(Boolean).length;
  respiratoryFeedback();
  document.getElementById('resp-status').textContent = round.revealed
    ? 'Answers revealed. Study the diagram, then choose Try again.'
    : `${correct} of ${targets.length} correct.`;
}

function respiratoryReveal() {
  const round = respiratoryRounds[respiratoryPanel];
  RESPIRATORY_PANELS[respiratoryPanel].targets.forEach(([answer], index) => {
    round.answers[index] = answer;
    document.getElementById('resp-blank-'+index).value = answer;
  });
  round.revealed = true;
  respiratoryCheck();
}

function respiratoryReset() {
  respiratoryRounds[respiratoryPanel] = {answers: {}, revealed: false, graded: {}};
  respiratoryPractice();
  document.getElementById('resp-blank-0').focus({preventScroll:true});
}
