'use strict';
const ASSESSMENT_STEPS=[
 ['pre','Pre-arrival',[83,109,276,34]],
 ['scene','PPE / BSI · scene safety · resources · equipment',[86,168,269,160]],
 ['avpu','Responsiveness: AVPU',[505,192,241,111]],
 ['abc','ABCs',[441,382,148,35]],
 ['pulse','Pulse?',[640,348,60,28]],
 ['cpr','CPR · AED · BVM',[677,459,61,81]],
 ['return','If signs of life return',[623,599,180,35]],
 ['bleeding','X · Major bleeding? → Yes',[22,459,204,29]],
 ['control','Bleeding control: pressure · tourniquet · wound packing',[389,434,138,79]],
 ['airway','Airway open and protected? → No',[22,546,302,29]],
 ['open','Maneuver · suction · adjunct',[388,529,140,62]],
 ['breathing','Breathing / ventilation effective? → No',[22,630,302,29]],
 ['bvm','BVM',[387,616,140,43]],
 ['oxygenation','Oxygenation ≤ 94%? → Yes',[72,713,215,31]],
 ['oxygen','NRB · NC',[400,693,115,55]],
 ['circulation','Circulation: pink, warm, dry skin? → No',[22,799,302,30]],
 ['shock','Shock treatment: blanket · supine · oxygen',[386,776,143,79]],
 ['quality','Pulse: rate and quality check',[54,882,245,31]],
 ['transport','Transport decision',[95,1009,153,35]],
 ['priority','Orange intervention used → chart says Code 3',[299,1004,153,43]]
].map(([id,label,box],i)=>({id,label,box,number:i+1}));
let assessmentState=null;
let flowPart = 'upper';

function switchFlowPart(part) {
  flowPart = part;
  assessmentPractice();
  document.querySelector(`[data-flow-part="${part}"]`)?.focus({preventScroll: true});
}
function initAssessment(){if(!assessmentState)resetAssessment(false)}
function resetAssessment(draw=true){assessmentState={placements:{},selected:null,checked:false,revealed:false,order:shuffle(ASSESSMENT_STEPS.map(s=>s.id)),message:'Select a label, then tap a blank, or drag it into place.'};if(draw)assessmentPractice()}
function assessmentPractice() {
  initAssessment();
  const s = assessmentState;
  const used = Object.values(s.placements);
  const correct = ASSESSMENT_STEPS.filter(step => s.placements[step.id] === step.id).length;
  const ordered = s.order.map(id => ASSESSMENT_STEPS.find(step => step.id === id));
  app.innerHTML = `<section class="flow-practice" data-flow-view="${flowPart}">
    <div class="flow-toolbar">
      <h1>Primary assessment flowchart</h1>
      <div class="flow-actions">
        <button type="button" onclick="checkAssessment()" class="primary">Check answers</button>
        <button type="button" onclick="revealAssessment()">Show answers</button>
        <button type="button" onclick="resetAssessment()">Reset &amp; shuffle</button>
        <a href="/resources/primary-assessment-original.png" target="_blank" rel="noopener">Original chart ↗</a>
        <a href="#primary-assessment-review">Primary Assessment Summary</a>
      </div>
    </div>
    <div class="assessment-status" role="status">${esc(s.message)} <b>${used.length}/${ASSESSMENT_STEPS.length} placed${s.checked ? ' · '+correct+'/'+ASSESSMENT_STEPS.length+' correct' : ''}</b></div>
    <div class="flow-board">
      <div class="flow-mobile-controls">
        <div class="flow-part-switch" role="group" aria-label="Chart view">
          <button type="button" data-flow-part="upper" aria-pressed="${flowPart === 'upper'}" onclick="switchFlowPart('upper')">Top of chart</button>
          <button type="button" data-flow-part="lower" aria-pressed="${flowPart === 'lower'}" onclick="switchFlowPart('lower')">Bottom of chart</button>
        </div>
        <div class="flow-label-picker">
        <label for="flow-label">Choose a label</label>
        <select id="flow-label" onchange="selectAssessment(this.value)">
          <option value="">Select an answer</option>
          ${ordered.filter(step => !used.includes(step.id)).map(step => `<option value="${step.id}" ${s.selected === step.id ? 'selected' : ''}>${esc(step.label)}</option>`).join('')}
        </select>
        </div>
      </div>
      <div class="flow-diagram" aria-label="Primary assessment flowchart">
        <div class="assessment-canvas">
          <div class="flow-art">
          <img src="/resources/primary-assessment-original.png" alt="Course flowchart with 20 answer blanks">
          ${ASSESSMENT_STEPS.map(step => {
            const placed = ASSESSMENT_STEPS.find(item => item.id === s.placements[step.id]);
            const [left, top, width, height] = step.box;
            return `<button type="button" id="assessment-slot-${step.id}" data-chart-part="${top + height / 2 < 620 ? 'upper' : 'lower'}" class="assessment-slot ${placed ? 'filled' : ''} ${s.checked ? (placed?.id === step.id ? 'is-correct' : 'is-wrong') : ''}"
              style="left:${left/890*100}%;top:${top/1076*100}%;width:${width/890*100}%;height:${height/1076*100}%"
              onclick="placeAssessment('${step.id}')" ondragover="event.preventDefault();event.dataTransfer.dropEffect='move'" ondrop="dropAssessment(event,'${step.id}')"
              aria-label="Blank ${step.number}${placed ? ', '+esc(placed.label) : ', empty'}${s.checked ? (placed?.id === step.id ? ', correct' : ', incorrect') : ''}">
              <span>${placed ? esc(placed.label) : step.number}</span>
            </button>`;
          }).join('')}
          </div>
        </div>
      </div>
      <section class="flow-bank" aria-label="Draggable answer bank">
        <h2>Answer bank</h2>
        <div class="assessment-labels">${ordered.map(step => `<button type="button" draggable="${!used.includes(step.id)}"
          class="assessment-label ${s.selected === step.id ? 'picked' : ''}" ${used.includes(step.id) ? 'disabled' : ''}
          aria-pressed="${s.selected === step.id}" onclick="selectAssessment('${step.id}')"
          ondragstart="dragAssessment(event,'${step.id}')" ondragend="endAssessmentDrag()">${esc(step.label)}</button>`).join('')}</div>
      </section>
    </div>
  </section>`;
}

function selectAssessment(id){initAssessment();if(Object.values(assessmentState.placements).includes(id))return;assessmentState.selected=!id||assessmentState.selected===id?null:id;assessmentState.message=assessmentState.selected?'Selected: '+ASSESSMENT_STEPS.find(x=>x.id===id).label+'. Choose a numbered blank.':'Selection cleared.';assessmentPractice()}
function placeAssessment(slot,id=assessmentState?.selected){initAssessment();if(!ASSESSMENT_STEPS.some(x=>x.id===slot))return;const s=assessmentState;if(s.revealed&&!id){s.message=ASSESSMENT_STEPS.find(step=>step.id===slot).label;assessmentPractice();document.getElementById('assessment-slot-'+slot)?.focus({preventScroll:true});return}if(id&&ASSESSMENT_STEPS.some(x=>x.id===id)){for(const k of Object.keys(s.placements))if(s.placements[k]===id)delete s.placements[k];s.placements[slot]=id;s.message='Placed: '+ASSESSMENT_STEPS.find(step=>step.id===id).label+'.'}else if(s.placements[slot]){delete s.placements[slot];s.message='Label returned to the answer bank.'}else{s.message='Choose a label from the answer bank first.'}s.selected=null;s.checked=false;s.revealed=false;assessmentPractice();document.getElementById('assessment-slot-'+slot)?.focus({preventScroll:true})}
function dragAssessment(event,id){event.dataTransfer.setData('text/plain',id);event.dataTransfer.effectAllowed='move';assessmentState.selected=id;const el=document.querySelector('.assessment-status');if(el)el.innerHTML='Dragging a label. Drop it into a numbered blank. <b>'+Object.keys(assessmentState.placements).length+'/20 placed</b>'}
function dropAssessment(event,slot){event.preventDefault();const id=event.dataTransfer.getData('text/plain');if(ASSESSMENT_STEPS.some(x=>x.id===id))placeAssessment(slot,id)}
function endAssessmentDrag(){if(assessmentState)assessmentState.selected=null}
function checkAssessment(){initAssessment();const s=assessmentState;s.checked=true;s.selected=null;const n=ASSESSMENT_STEPS.filter(x=>s.placements[x.id]===x.id).length;s.message=n===ASSESSMENT_STEPS.length?'All 20 correct. Reset and try recalling the sequence again.':'Green is correct. Review the red or empty blanks.';assessmentPractice()}
function revealAssessment(){initAssessment();const s=assessmentState;for(const x of ASSESSMENT_STEPS)s.placements[x.id]=x.id;s.checked=true;s.revealed=true;s.selected=null;s.message='Answer key shown. Reset to begin a fresh practice round.';assessmentPractice()}

const PRIMARY_SUMMARY_WORDS = ["primary assessment","threats to life","general impression","urgency of a patient’s condition","AVPU approach","airway, breathing, and circulation","traditional A-B-C approach","A-B-C","immediate needs","needs","transported"];
const PRIMARY_SUMMARY_LINES = [
  [
    "The ",
    0,
    " is a systematic approach to quickly finding and treating immediate ",
    1,
    "."
  ],
  [
    "The ",
    2,
    " gives you an initial sense of the ",
    3,
    "."
  ],
  [
    "A quick check of responsiveness uses the ",
    4,
    "."
  ],
  [
    "Quickly evaluating ",
    5,
    " helps identify life threats to treat before continuing the assessment."
  ],
  [
    "For a breathing patient with signs of life, the chapter describes the ",
    6,
    "."
  ],
  [
    "The mnemonic ",
    7,
    " guides the choice of interventions. Choose interventions based on the patient’s ",
    8,
    ". Adjust their order to fit the patient’s ",
    9,
    "."
  ],
  [
    "Patient priority indicates how urgently they need to be ",
    10,
    " and helps guide the rest of the assessment."
  ]
];
const PRIMARY_SUMMARY = { id: 'primary-summary', title: 'Primary Assessment Summary', words: PRIMARY_SUMMARY_WORDS, lines: PRIMARY_SUMMARY_LINES };
const VITALS_SUMMARY = {
  id: 'vitals-summary',
  title: 'Vital Signs Summary',
  words: ['condition', 'baseline vital signs', 'pulse', 'respirations', 'skin, pupils', 'blood pressure',
    'adults and children', 'repeated', 'continuing assessment', '15 minutes', '5 minutes'],
  lines: [
    ['To establish a starting point for assessing a patient’s ', 0, ', take a complete set of ', 1,
      ' that includes ', 2, ', ', 3, ', ', 4, ', and ', 5, '.'],
    ['Know the normal ranges for pulse, respirations, and blood pressure in ', 6, '.'],
    ['Trends become clearer when vital signs are ', 7, ' as part of the ', 8, '.'],
    ['Recheck vital signs at least every ', 9, ' for a stable patient and at least every ', 10, ' for an unstable patient.']
  ]
};

const summaryRounds = new Map();
const compactSummaryViewport = window.matchMedia('(max-width: 900px), (max-height: 720px)');
compactSummaryViewport.addEventListener('change', () => {
  const review = document.querySelector('.summary-review');
  const panel = review?.querySelector('.summary-review-panel');
  const summary = FILL_IN_SUMMARIES.find(item => item.id === panel?.id);
  if (summary) renderChapterSummary(summary);
});

function renderChapterSummary(summary, focusId) {
  const {id, title, words, lines} = summary;
  const panel = document.getElementById(id);
  const compact = Boolean(panel.closest('.summary-review'));
  if (!summaryRounds.has(id)) {
    summaryRounds.set(id, {order: shuffle(words.map((_, i) => i)), placed: {}, selected: null, checked: new Set()});
  }
  const round = summaryRounds.get(id);
  const {order, placed, selected, checked} = round;
  const assigned = Object.values(placed);
  const score = words.filter((_, i) => checked.has(i) && placed[i] === i).length;

  const pages = compact && compactSummaryViewport.matches ? lines : null;
  const page = round.page || 0;
  const visibleLines = pages ? [pages[page]] : lines;
  const actions = `<div class="${compact?'anatomy-actions':'assessment-actions'}">
    <button type="button" class="primary" data-check>${compact?'Check answers':'Check summary'}</button>
    <button type="button" data-reset>Reset &amp; shuffle</button>
  </div>`;

  panel.innerHTML = `
    ${compact ? `<header class="anatomy-toolbar"><h1>${title}</h1>${actions}</header>` : `<h2>${title}</h2>`}
    <p class="summary-desktop-instructions">Drag each phrase into its blank, or select a phrase and then a blank. Select a filled blank to return its phrase to the bank. Press Enter on a blank to check it.</p>
    <p class="summary-mobile-instructions">Tap a blank to choose a phrase. Choose the blank option to clear it.</p>
    <div class="summary-placement-layout">${pages?'':`<section class="assessment-bank" aria-label="Summary answer bank">
      <h3>Answer bank</h3>
      <div class="assessment-labels">${order.map(i => `
        <button type="button" data-word="${i}" class="assessment-label ${selected === i ? 'picked' : ''}"
          draggable="${!assigned.includes(i)}" aria-pressed="${selected === i}"
          ${assigned.includes(i) ? 'disabled' : ''}>${esc(words[i])}</button>`).join('')}</div>
    </section>`}
    <div class="summary-answer-text"${compact?' tabindex="-1"':' style="margin:1rem 0"'}>${visibleLines.map(parts => `<p${compact?'':' style="line-height:2"'}>${parts.map(part => {
      if (typeof part === 'string') return esc(part);
      const phrase = words[placed[part]];
      const result = checked.has(part) && phrase ? (placed[part] === part ? 'correct' : 'incorrect') : '';
      const state = result ? ` data-result="${result}"` : '';
      const choices = order.filter(word => !assigned.includes(word) || word === placed[part]);
      return `<select class="summary-mobile-blank" data-mobile-blank="${part}"${state}
        aria-label="Blank ${part + 1}${result ? ', ' + result : ''}">
        <option value="">Blank ${part + 1}</option>
        ${choices.map(word => `<option value="${word}" ${placed[part] === word ? 'selected' : ''}>${esc(words[word])}</option>`).join('')}
      </select>
      <button type="button" data-blank="${part}"${state} style="vertical-align:baseline;white-space:normal;text-align:left"
        aria-label="Blank ${part + 1}${phrase ? ', ' + esc(phrase) : ''}${result ? ', ' + result : ''}">${phrase ? esc(phrase) : 'Blank ' + (part + 1)}</button>`;
    }).join('')}</p>`).join('')}</div></div>
    ${pages ? `<div class="anatomy-actions summary-review-pager" aria-label="Review prompts">
      <button type="button" data-review-page="${page-1}" ${page===0?'disabled':''}>Previous</button>
      <span>Prompt ${page+1} of ${pages.length}</span>
      <button type="button" data-review-page="${page+1}" ${page===pages.length-1?'disabled':''}>Next</button>
    </div>` : ''}
    ${compact?'':actions}
    <p class="assessment-status" role="status">${assigned.length}/${words.length} placed${checked.size ? ' · ' + score + '/' + checked.size + ' checked correct' : ''}${selected !== null ? ' · Selected: ' + esc(words[selected]) : ''}</p>`;

  const place = (blank, word, control = "data-blank", grade = false) => {
    if (word === null) delete placed[blank];
    else if (Number.isInteger(word) && words[word] && !assigned.includes(word)) placed[blank] = word;
    else return;
    round.selected = null;
    checked.delete(blank);
    if (grade) checked.add(blank);
    renderChapterSummary(summary, `[${control}="${blank}"]`);
  };
  for (const button of panel.querySelectorAll('[data-review-page]')) {
    button.onclick = () => {
      round.page = Number(button.dataset.reviewPage);
      round.selected = null;
      renderChapterSummary(summary, '.summary-answer-text');
    };
  }
  const checkBlank = (event, blank, control, pending = null) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    if (pending === null && placed[blank] === undefined && control === 'data-mobile-blank') return;
    event.preventDefault();
    if (pending !== null) {
      place(blank, pending, control, true);
      return;
    }
    if (placed[blank] === undefined) {
      panel.querySelector('.assessment-status').textContent = `Choose an answer for blank ${blank + 1} first.`;
      return;
    }
    checked.add(blank);
    round.selected = null;
    renderChapterSummary(summary, `[${control}="${blank}"]`);
  };

  const dragType = 'application/x-emt-' + id;
  for (const button of panel.querySelectorAll('[data-word]')) {
    const word = Number(button.dataset.word);
    button.onclick = () => {
      round.selected = selected === word ? null : word;
      renderChapterSummary(summary, `[data-word="${word}"]`);
    };
    button.ondragstart = event => {
      event.dataTransfer.setData(dragType, String(word));
      event.dataTransfer.effectAllowed = 'move';
    };
  }
  for (const button of panel.querySelectorAll('[data-blank]')) {
    const blank = Number(button.dataset.blank);
    button.onclick = () => place(blank, selected);
    button.onkeydown = event => checkBlank(event, blank, "data-blank", selected);
    button.ondragover = event => event.preventDefault();
    button.ondrop = event => {
      event.preventDefault();
      const word = event.dataTransfer.getData(dragType);
      if (word !== '') place(blank, Number(word));
    };
  }
  for (const select of panel.querySelectorAll('[data-mobile-blank]')) {
    select.onkeydown = event => checkBlank(event, Number(select.dataset.mobileBlank), 'data-mobile-blank');
    select.onchange = () => place(Number(select.dataset.mobileBlank),
      select.value === '' ? null : Number(select.value), 'data-mobile-blank');
  }
  panel.querySelector('[data-check]').onclick = () => {
    words.forEach((_, i) => checked.add(i));
    round.selected = null;
    renderChapterSummary(summary, '[data-check]');
  };
  panel.querySelector('[data-reset]').onclick = () => {
    summaryRounds.delete(id);
    renderChapterSummary(summary, '[data-reset]');
  };
  if (focusId) panel.querySelector(focusId)?.focus({preventScroll:true});
}

const REASSESSMENT_SUMMARY = {
  id: 'reassessment-summary',
  title: 'Reassessment Summary',
  words: ['last step', '15 minutes', '5 minutes', 'primary assessment', 'vital signs',
    'history and physical exam', 'treatments or interventions', 'oxygen', 'bleeding',
    'spinal motion restriction', 'splints', 'Reassessment', 'Trending', 'frequently', 'record'],
  lines: [
    ['Reassessment is the ', 0, ' in your patient assessment.'],
    ['You should generally reassess a stable patient at least every ', 1,
      ' and an unstable patient at least every ', 2, '.'],
    ['Elements of reassessment include repeating the ', 3, ', repeating and recording ', 4,
      ', repeating pertinent parts of the ', 5, ', and checking any ', 6, ' you performed for the patient.'],
    ['Treatments you need to check include ', 7, ', ', 8, ', ', 9, ', and ', 10, '.'],
    [11, ' is vital for noticing changes in the patient’s condition.'],
    [12, ' can help determine if a patient is improving or deteriorating. Reassess ', 13,
      ' and ', 14, ' new assessment data.']
  ]
};

const REASSESSMENT_NOTES = [
  [
    "Reassessment defined",
    [
      "Repeat key elements of the assessment to identify subtle or obvious changes, trends, deterioration, and improvement. Continue reassessing throughout care. Immediate lifesaving treatment may take priority, with reassessment resumed as soon as possible.",
      "Explain what you are doing and communicate with the patient. Consider anxiety, embarrassment, and concerns."
    ]
  ],
  [
    "Repeat the primary assessment",
    [
      "Recheck for life-threatening problems. Reassess mental status and airway patency. Monitor breathing rate and quality, pulse rate and quality, and skin color and temperature.",
      "Reestablish patient priorities as the condition changes."
    ]
  ],
  [
    "Reassess and record vital signs",
    [
      "Compare new measurements with the baseline. Reevaluate oxygen saturation and document the time and findings so trends are visible."
    ]
  ],
  [
    "Repeat pertinent history and physical examination",
    [
      "Ask whether the chief complaint or its severity has changed, whether new symptoms have appeared, and how the patient feels after treatment. Repeat the relevant physical examination."
    ]
  ],
  [
    "Check treatments and interventions",
    [
      "Verify oxygen delivery and the effectiveness of assisted ventilation. Recheck bleeding control and other interventions, including spinal motion restriction and splints when used.",
      "Check whether each treatment is effective and whether care needs adjustment."
    ]
  ],
  [
    "Pediatric reassessment",
    [
      "Assess age-appropriate responsiveness, breathing, circulation, and changes from the child’s baseline. Interpret crying together with breathing effort, tone, and interaction. Crying alone does not establish normal mental status.",
      "The original notes describe flicking an infant’s feet. Use your current pediatric assessment training and local protocol for assessing an unresponsive child."
    ]
  ],
  [
    "Observe and document trends",
    [
      "Compare findings over time to determine whether the patient is improving or deteriorating. Repeat checks to confirm the direction of change and document it.",
      "Trends may indicate a need for new treatments or adjustments to ongoing care."
    ]
  ],
  [
    "Stable and unstable patients",
    [
      "Generally reassess stable patients at least every 15 minutes and unstable or potentially unstable patients at least every 5 minutes. Reassess sooner when indicated by the condition or treatment.",
      "If you suspect a change, repeat at least the primary assessment promptly."
    ]
  ],
  [
    "Four review questions",
    [
      "How is my patient doing?",
      "Have I documented the encounter?",
      "Do we have a plan for appropriate disposition?",
      "Have I addressed all of their concerns?",
      "The PDF also discusses reassessment during emergency department care. For this ambulance study section, keep focusing on changes during the encounter and communicate them at handoff."
    ]
  ]
];

function reassessmentStudy() {
  app.innerHTML = heading('Reassessment', 'Review your notes and rebuild the chapter summary from memory.') + `
    <div class="actions">
      <a class="button" href="#reassessment-summary" onclick="event.preventDefault();document.getElementById('reassessment-summary').scrollIntoView()">Skip to drag-and-drop exercise ↓</a>
      <a class="button" href="/resources/reassessment-notes.pdf" target="_blank" rel="noopener">Open original notes PDF ↗</a>
    </div>
    <section id="reassessment-summary" class="contentcard" style="margin-top:1.5rem"></section>
    <section class="contentcard">
      <h2>Reassessment notes</h2>
      <p>The summary calls reassessment the last step in the assessment sequence. In practice it is repeated throughout care and whenever the patient’s condition changes.</p>
      ${REASSESSMENT_NOTES.map(([title,paragraphs]) => `<details open><summary>${esc(title)}</summary>${paragraphs.map(text=>`<p>${esc(text)}</p>`).join('')}</details>`).join('')}
      <p class="source">Based on your three-page Reassessment notes.
        <a href="https://www.ems.gov/assets/EMT_Instructional_Guidelines.pdf#page=79" target="_blank" rel="noopener">EMT reassessment reference ↗</a>
      </p>
    </section>`;
  renderChapterSummary(REASSESSMENT_SUMMARY);
}

const CARDIAC_SUMMARY = {
  id: 'cardiac-summary',
  title: 'Cardiac Emergency Review',
  words: ['different', 'pressure or pain', 'difficulty breathing', 'heart problems',
    'mild discomfort', 'goes away and returns', 'no chest discomfort', 'secondary assessment',
    'many', 'high index of suspicion', 'aggressively', 'oxygen', 'transportation',
    'nitroglycerin', 'pain and anxiety', 'Aspirin and nitroglycerin', 'Heart failure'],
  lines: [
    ['Patients with acute coronary syndrome (ACS) can have many ', 0,
      ' presentations. Some complain of ', 1, ' in the chest with ', 2, ' and a history of ',
      3, '.'],
    ['Others may have just ', 4, ' that they ignore for several hours or that ',
      5, '. Some patients having heart attacks have ', 6, ' at all.'],
    ['After addressing immediate life threats, use a thorough ', 7, ' to identify the signs and symptoms associated with the pattern of acute coronary syndrome.'],
    ['Because of the ', 8, ' possible presentations and the potentially severe complications of acute coronary syndrome, it is important to have a ',
      9, ' and to treat patients with these symptoms ', 10,
      ' according to your local protocol.'],
    ['Patients with suspected ACS and hypoxemia may need supplemental ', 11,
      ' and prompt, safe ', 12, ' to definitive care. You may be able to assist patients who have their own ',
      13, ' according to your local protocol, when indicated and safe, to relieve ', 14, '.'],
    [15, ' may be used in the treatment of acute coronary syndrome when indicated and within local protocol.'],
    [16, ' is a chronic condition that can have life-threatening acute presentations. Recognize the signs and symptoms of acute pulmonary edema and treat aggressively.']
  ]
};

function cardiacEmergencyStudy() {
  app.innerHTML = '<section class="anatomy-compact summary-review"><section id="cardiac-summary" class="summary-review-panel"></section></section>';
  renderChapterSummary(CARDIAC_SUMMARY);
}

const GENERAL_SUMMARIES = [PRIMARY_SUMMARY, REASSESSMENT_SUMMARY, CARDIAC_SUMMARY, VITALS_SUMMARY];
const FILL_IN_SUMMARIES = [...GENERAL_SUMMARIES, ...BODY_SYSTEM_SUMMARIES];
let activeFillInSummary = 0;

function selectBodySystemSummary(index) {
  activeFillInSummary = GENERAL_SUMMARIES.length + index;
}

function fillInSummaryStudy(index = activeFillInSummary, focusPicker = false) {
  const summary = FILL_IN_SUMMARIES[index];
  if (!summary) return;
  activeFillInSummary = index;

  function options(summaries, start) {
    return summaries.map((item, i) => `<option value="${start + i}" ${start + i === index ? 'selected' : ''}>${esc(item.title)}</option>`).join('');
  }

  app.innerHTML = `<section class="anatomy-compact summary-review${index >= GENERAL_SUMMARIES.length ? ' breath-study body-system-summary' : ''}">
    <div class="anatomy-actions summary-review-picker">
      <label for="summary-choice">Choose a summary</label>
      <select id="summary-choice" aria-label="Choose a summary">
        <optgroup label="EMT review">${options(GENERAL_SUMMARIES, 0)}</optgroup>
        <optgroup label="Anatomy &amp; Physiology">${options(BODY_SYSTEM_SUMMARIES, GENERAL_SUMMARIES.length)}</optgroup>
      </select>
    </div>
    <section id="${summary.id}" class="summary-review-panel"></section>
  </section>`;
  const picker = document.getElementById('summary-choice');
  attachBodySystemFigures(picker.closest('.summary-review'), summary);
  picker.onchange = () => fillInSummaryStudy(Number(picker.value), true);
  renderChapterSummary(summary);
  if (focusPicker) picker.focus({preventScroll: true});
}
