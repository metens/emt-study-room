'use strict';

const RESPIRATORY_PANELS = [
  {
    title: 'Lungs overview',
    viewBox: [-130, 0, 1680, 1040],
    image: ['lungs-overview.webp', 1536, 1024],
    instruction: 'Label the structures on the lung illustration. Follow each leader line to the structure it marks.',
    callouts: ['M359 184 H487 L625 516', 'M810 165 H757 L700 218', 'M1160 270 H1108 L1044 360', 'M175 492 H226 L440 557', 'M1330 705 V669 L1385 591', 'M750 942 V915 L696 876', 'M170 743 H214 L264 729', 'M1150 910 H1070 L985 805'],
    targets: [
      ['Right main bronchus', [4, 141, 355, 86], 'The main airway entering the patient’s right lung, on the viewer’s left.', ["Right bronchus","Right primary bronchus","Right mainstem bronchus"]],
      ['Trachea', [810, 123, 255, 85], 'The windpipe. C-shaped cartilage rings support the airway.'],
      ['Intercostal muscles', [1160, 226, 354, 88], 'Muscles between the ribs. External intercostals help lift the rib cage during inhalation.'],
      ['Bronchiole', [-108, 448, 283, 88], 'A smaller airway branch leading toward the gas-exchange region.', ["Bronchioles"]],
      ['Alveoli', [1180, 705, 300, 88], 'Clusters of tiny air sacs. Their thin walls allow gas exchange with surrounding capillaries.', ["Alveolus"]],
      ['Diaphragm', [588, 942, 325, 85], 'The main muscle of quiet inhalation. Contraction flattens and lowers it.'],
      ['Rib cage', [-110, 699, 280, 88], 'The bony framework protects the lungs and moves with breathing.', ["Ribs","Thoracic cage"]],
      ['Lung', [1150, 866, 300, 88], 'The lung contains branching airways and alveoli.']
    ]
  },
  {
    title: 'Alveolar gas exchange',
    viewBox: [0, 0, 1672, 941],
    image: ['alveolar-cutaway.webp', 1672, 941],
    instruction: 'Name the thin barrier and the blood vessel, then identify the gas moving along each colored arrow.',
    targets: [
      ['Thin air–blood barrier', [1398, 672, 268, 98], 'The thin barrier between alveolar air and capillary blood allows gases to diffuse.', ['Air-blood barrier', 'Thin alveolar wall', 'Alveolar wall', 'Alveolar membrane', 'Alveolar-capillary membrane', 'Alveolar-capillary barrier', 'Respiratory membrane']],
      ['Pulmonary capillary', [510, 827, 271, 100], 'The capillary carries blood past the alveolus, where oxygen enters the blood and carbon dioxide leaves it.', ['Capillary network', 'Capillary', 'Capillaries', 'Pulmonary capillaries', 'Pulmonary capillary network']],
      ['O₂ into blood', [740, 449, 248, 122], 'Oxygen diffuses from alveolar air into pulmonary capillary blood.', ['Oxygen', 'Oxygen into blood', 'O2 into the blood', 'O2']],
      ['CO₂ into alveolus', [1012, 449, 284, 122], 'Carbon dioxide diffuses from pulmonary capillary blood into the alveolus and is exhaled.', ['Carbon dioxide', 'Carbon dioxide into alveolus', 'Carbon dioxide into alveoli', 'CO2 into the alveoli', 'CO2 into alveoli', 'CO2']]
    ]
  },
  {
    title: 'Breathing mechanics',
    viewBox: [0, 0, 1811, 868],
    image: ['breathing-mechanics.webp', 1811, 868],
    instruction: 'Compare the two phases of quiet breathing. Label the movement of the ribs, diaphragm, and air.',
    callouts: ['M220 352 L236 398', 'M519 771 H481 V747', 'M554 291 H525 L487 302', 'M1584 352 L1520 420', 'M1352 727 V679 L1417 574', 'M1271 291 H1302 L1324 321'],
    targets: [
      ['Ribs move up and out', [81, 266, 279, 86], 'External intercostals contract to help lift and expand the rib cage.', ["Up and out","Up and outward"]],
      ['Contracts and flattens', [519, 727, 326, 87], 'The diaphragm moves down, increasing the volume of the chest.', ["Diaphragm contracts and flattens","Contracts","Flattens","Moves down"]],
      ['Air enters', [554, 248, 296, 86], 'Expansion lowers pressure in the alveoli below atmospheric pressure, so air flows in.', ["Volume rises, pressure falls, air enters","Air in","Inward","In","Inhalation"]],
      ['Ribs move down and in', [1445, 266, 279, 86], 'During quiet exhalation, the rib cage returns toward its resting position.', ["Down and in","Down and inward"]],
      ['Relaxes and domes', [1186, 727, 332, 87], 'During quiet exhalation, relaxation and elastic recoil reduce chest volume.', ["Diaphragm relaxes and domes","Relaxes","Domes","Moves up"]],
      ['Air leaves', [977, 248, 294, 86], 'As the lungs recoil, alveolar pressure rises above atmospheric pressure and air flows out.', ["Volume falls, pressure rises, air leaves","Air out","Outward","Out","Exhalation"]]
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
  const [image, imageWidth, imageHeight] = panel.image;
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
      <svg viewBox="${panel.viewBox.join(' ')}" role="img" aria-label="${esc(panel.title)} diagram" style="display:block;width:100%;height:100%">
        <image href="/resources/${image}" width="${imageWidth}" height="${imageHeight}"/>
        <g fill="none" stroke="#23444a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          ${(panel.callouts||[]).map(path => `<path d="${path}"/>`).join('')}
        </g>
      </svg>
      ${panel.targets.map(([, box], index) => `<label class="anatomy-blank skeleton-blank" style="${position(box)}">
        <input id="resp-blank-${index}" aria-label="${esc(panel.title)} blank ${index+1}" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(round.answers[index]||'')}" oninput="respiratoryEdit(${index},this.value)" onkeydown="respiratoryKey(event,${index})">
      </label>`).join('')}
    </div></div>
    <details><summary>Diagram notes and references</summary>
      <p>${esc(panel.instruction)}</p><ul id="resp-feedback" hidden></ul>
      <p class="source">Lungs overview adapted from the supplied Science Sauce illustration. Gas exchange combined from the supplied alveoli diagrams. Breathing mechanics redrawn from the supplied study diagrams. <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange" target="_blank" rel="noopener">Gas exchange reference</a> · <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing" target="_blank" rel="noopener">Breathing mechanics reference</a></p>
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
  const [answer, , hint] = RESPIRATORY_PANELS[respiratoryPanel].targets[index];
  const round = respiratoryRounds[respiratoryPanel];
  const message = anatomyGuessFeedback(round.answers, index, event.target.value, respiratoryGrade(index), answer, hint);
  respiratoryFeedback();
  document.getElementById('resp-status').textContent = `Blank ${index + 1} · ${message}`;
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
