'use strict';
const HISTORY_PRACTICE={
 sample:{name:'SAMPLE',title:'Gather a patient’s medical history',sub:'Match the history questions to their SAMPLE categories during the secondary assessment.',steps:[
 ['s','S','Signs & symptoms','Do you have any other signs or symptoms?','Ask about the chief complaint and associated symptoms. Signs are observed; symptoms are reported by the patient.'],
 ['a','A','Allergies','What allergies do you have—to medications, foods, or things in your environment?','Include prescription and over-the-counter medicines, food, and environmental allergies. Ask what reaction occurs.'],
 ['m','M','Medications','Do you take any medications, including prescriptions, over-the-counter medicines, or supplements?','Ask about prescribed medicines, OTC products, and supplements; clarify recent doses when relevant.'],
 ['p','P','Pertinent past medical history','Do you have any major medical history that I should know about?','Identify relevant illnesses, surgeries, and prior episodes that may help explain the present problem.'],
 ['l','L','Last oral intake / ins & outs','What did you last eat or drink, and when? When did you last go to the bathroom?','The standard L is last oral intake. Your course also includes last ins and outs; ask relevant intake and elimination questions.'],
 ['e','E','Events leading up to the problem','What were you doing when this started?','Explore the circumstances and events preceding the complaint.']
 ]},
 opqrst:{name:'OPQRST',title:'Explore the pain or symptom',sub:'Match each question to the OPQRST category. Use the patient’s own words to describe the complaint.',steps:[
 ['o','O','Onset','When did this start? Did it begin suddenly or gradually?','Onset focuses on when and how the symptom began.'],
 ['p','P','Provocation / palliation','Does anything make this better or worse?','Provocation means what worsens it; palliation means what relieves it.'],
 ['q','Q','Quality','What does the pain feel like? Can you describe it?','Quality is the character of the sensation, such as pressure, sharpness, burning, or aching—not its numerical severity.'],
 ['r','R','Region / radiation','Where is the pain? Does it move or spread anywhere?','Locate the symptom and ask whether it radiates or spreads to another area.'],
 ['s','S','Severity','On a scale from 0 to 10, how severe is your pain or symptom right now?','Use an appropriate severity scale: for pain, 0 means no pain and 10 the worst imaginable. Your notes use 1–10; define the scale clearly and adapt it for symptoms such as shortness of breath.'],
 ['t','T','Time / timing','How long has it lasted? Is it constant or does it come and go? Has it changed? Have you ever had this before?','Timing includes duration, pattern, and changes over time. Your question about prior episodes adds useful context but does not replace those timing questions.']
 ]}
};
let historyMode='sample',historyRounds={};
let historyRecall = true;
function historyRound(){if(!historyRounds[historyMode])resetHistory(false);return historyRounds[historyMode]}
function resetHistory(draw=true){historyRounds[historyMode]={placed:{},selected:null,checked:false,revealed:false,order:shuffle(HISTORY_PRACTICE[historyMode].steps.map(x=>x[0])),message:'Drag a question into a letter section, or tap a question and then a section.'};if(draw)historyPractice()}
function openHistoryPractice() {
  historyRecall = true;
  historyPractice();
}

function changeHistoryMode(mode) {
  if (mode !== 'recall' && !Object.hasOwn(HISTORY_PRACTICE, mode)) return;
  historyRecall = mode === 'recall';
  if (!historyRecall) historyMode = mode;
  historyPractice();
  app.querySelector('#history-mode')?.focus({preventScroll: true});
}

function historyPracticePicker() {
  return `<label for="history-mode">Choose a practice
    <select id="history-mode" onchange="changeHistoryMode(this.value)">
      <option value="recall" ${historyRecall ? 'selected' : ''}>Type both acronyms</option>
      ${Object.entries(HISTORY_PRACTICE).map(([mode, activity]) =>
        `<option value="${mode}" ${!historyRecall && historyMode === mode ? 'selected' : ''}>${activity.name} matching</option>`).join('')}
    </select>
  </label>`;
}

function historyPractice() {
  if (historyRecall) {
    renderHistoryRecall();
    return;
  }
  const activity = HISTORY_PRACTICE[historyMode];
  const s = historyRound();
  const used = Object.values(s.placed);
  const correct = activity.steps.filter(step => s.placed[step[0]] === step[0]).length;
  const ordered = s.order.map(id => activity.steps.find(step => step[0] === id));
  const selected = ordered.find(step => step[0] === s.selected);
  const detail = activity.steps.find(step => step[0] === s.detail);
  app.innerHTML = `<section class="history-study history-matching${detail ? ' history-explaining' : ''}">
    <div class="history-heading">
      <h1>${activity.name} practice</h1>
      ${historyPracticePicker()}
    </div>
    <div class="history-controls">
      <button type="button" class="primary" onclick="checkHistory()">Check answers</button>
      <button type="button" onclick="revealHistory()">Show answers</button>
      <button type="button" onclick="resetHistory()">Reset &amp; shuffle</button>
    </div>
    <div class="mnemonic-status" role="status">
      <span>${esc(s.message)}</span><b>${used.length}/6 placed${s.checked ? ' · '+correct+'/6 correct' : ''}</b>
    </div>
    <div class="history-workspace">
      <section class="mnemonic-bank" aria-label="Question bank">
        <h2>Question bank</h2>
        ${ordered.map(([id,,, prompt]) => `<button type="button" class="mnemonic-card ${s.selected === id ? 'picked' : ''}"
          draggable="${!used.includes(id)}" ${used.includes(id) ? 'disabled' : ''} aria-pressed="${s.selected === id}"
          onclick="selectHistory('${id}')" ondragstart="dragHistory(event,'${id}')" ondragend="endHistoryDrag()">${esc(prompt)}</button>`).join('')}
      </section>
      <div class="history-phone-bank">
        <label for="history-question">Question bank</label>
        <select id="history-question" onchange="selectHistory(this.value)" ${used.length === 6 ? 'disabled' : ''}>
          <option value="">${used.length === 6 ? 'All questions placed' : 'Choose a question'}</option>
          ${ordered.filter(step => !used.includes(step[0])).map(([id,,,prompt]) =>
            `<option value="${id}" ${s.selected === id ? 'selected' : ''}>${esc(prompt)}</option>`).join('')}
        </select>
        ${selected ? `<p class="history-selected-question">${esc(selected[3])}</p>` : ''}
      </div>
      <section class="mnemonic-sections" aria-label="${activity.name} answer sections">
        ${activity.steps.map(([id, letter, category]) => {
          const placed = activity.steps.find(step => step[0] === s.placed[id]);
          const right = placed?.[0] === id;
          return `<article class="mnemonic-section ${s.checked ? (right ? 'is-correct' : 'is-wrong') : ''}">
            <button type="button" class="mnemonic-target" onclick="placeHistory('${id}')" ondragover="event.preventDefault();event.dataTransfer.dropEffect='move'" ondrop="dropHistory(event,'${id}')"
              aria-label="${letter} — ${esc(category)}, ${placed ? esc(placed[3]) : 'empty'}${s.checked ? (right ? ', correct' : ', incorrect') : ''}">
              <span class="mnemonic-letter">${letter}</span><span><b>${esc(category)}</b>
              <span class="mnemonic-answer">${placed ? esc(placed[3]) : 'Place a question here'}</span></span>
            </button>
            ${s.checked && right ? `<button type="button" class="history-why" id="history-why-${id}" onclick="showHistoryDetail('${id}')">Why?</button>` : ''}
          </article>`;
        }).join('')}
      </section>
    </div>
    ${detail ? `<section class="history-detail" aria-labelledby="history-detail-heading">
      <h2 id="history-detail-heading" tabindex="-1">${esc(detail[2])}</h2>
      <p class="history-detail-question">${esc(detail[3])}</p>
      <p>${esc(detail[4])}</p>
      <button type="button" onclick="showHistoryDetail('')">Back to matches</button>
    </section>` : ''}
  </section>`;
}

function showHistoryDetail(id) {
  const round = historyRound();
  const previous = round.detail;
  round.detail = id;
  historyPractice();
  document.getElementById(id ? 'history-detail-heading' : 'history-why-' + previous)?.focus({preventScroll: true});
}

function selectHistory(id){const s=historyRound();if(id&&(!HISTORY_PRACTICE[historyMode].steps.some(x=>x[0]===id)||Object.values(s.placed).includes(id)))return;s.selected=!id||s.selected===id?null:id;s.message=s.selected?'Question selected. Choose its letter section.':'Selection cleared.';historyPractice()}
function placeHistory(slot,id=historyRound().selected){const s=historyRound(),valid=HISTORY_PRACTICE[historyMode].steps.map(x=>x[0]);if(!valid.includes(slot))return;if(id&&valid.includes(id)){for(const k of Object.keys(s.placed))if(s.placed[k]===id)delete s.placed[k];s.placed[slot]=id;s.message='Question placed. Choose another card or check your answers.'}else if(s.placed[slot]){delete s.placed[slot];s.message='Question returned to the bank.'}else{s.message='Select a question card first.'}s.selected=null;s.checked=false;s.revealed=false;s.detail=null;historyPractice()}
function dragHistory(event,id){event.dataTransfer.setData('text/plain',historyMode+':'+id);event.dataTransfer.effectAllowed='move';const el=document.querySelector('.mnemonic-status span');if(el)el.textContent='Dragging a question. Drop it into its letter section.'}
function endHistoryDrag(){historyRound().selected=null}
function dropHistory(event,slot){event.preventDefault();const [mode,id]=event.dataTransfer.getData('text/plain').split(':');if(mode===historyMode&&HISTORY_PRACTICE[mode]?.steps.some(x=>x[0]===id))placeHistory(slot,id)}
function checkHistory(){const s=historyRound();s.selected=null;s.checked=true;s.message=HISTORY_PRACTICE[historyMode].steps.every(x=>s.placed[x[0]]===x[0])?'All six correct. Say the questions aloud, then reset for another round.':'Green matches are correct. Review the red sections.';historyPractice()}
function revealHistory(){const s=historyRound();for(const x of HISTORY_PRACTICE[historyMode].steps)s.placed[x[0]]=x[0];s.selected=null;s.checked=true;s.revealed=true;s.message='Answer key shown. Reset to test yourself again.';historyPractice()}

const historyRecallAnswers = {
  sample: {
    s: ['Signs and symptoms', 'Symptoms and signs'],
    a: ['Allergies', 'Allergy'],
    m: ['Medications', 'Medication', 'Meds'],
    p: ['Pertinent past medical history', 'Past medical history', 'Pertinent medical history', 'Past history', 'Pertinent history'],
    l: ['Last oral intake', 'Last oral intake and output', 'Last oral intake ins and outs', 'Last oral intake and ins and outs', 'Last ins and outs', 'Last intake and output', 'Last intake'],
    e: ['Events leading up to the problem', 'Events leading up to the illness or injury', 'Events leading up to the illness', 'Events leading up to the injury', 'Events leading to the problem', 'Events']
  },
  opqrst: {
    o: ['Onset'],
    p: ['Provocation and palliation', 'Provocation palliation', 'Palliation and provocation', 'Palliation provocation', 'Provocation or palliation'],
    q: ['Quality'],
    r: ['Region and radiation', 'Region radiation', 'Radiation and region', 'Radiation region', 'Region or radiation'],
    s: ['Severity'],
    t: ['Time or timing', 'Time', 'Timing', 'Time timing', 'Time and timing']
  }
};

function normalizeHistoryRecall(text) {
  return text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}

function renderHistoryRecall() {
  app.innerHTML = `<section class="history-study">
    <div class="history-heading"><h1>SAMPLE &amp; OPQRST</h1>${historyPracticePicker()}</div>
    <form class="contentcard history-recall-form">
      <div class="history-recall-groups">${Object.entries(HISTORY_PRACTICE).map(([mode, activity]) => `
        <fieldset class="history-recall-group">
          <legend>${activity.name}</legend>
          <div class="history-recall-grid">${activity.steps.map(([id, letter]) => `
            <div class="history-recall-item">
              <label for="recall-${mode}-${id}">${letter}</label>
              <input id="recall-${mode}-${id}" name="${mode}-${id}" type="text" autocomplete="off"
                autocorrect="off" spellcheck="false" aria-describedby="recall-result-${mode}-${id}">
              <p id="recall-result-${mode}-${id}"></p>
            </div>`).join('')}</div>
        </fieldset>`).join('')}</div>
      <div class="history-controls">
        <button type="submit" class="primary">Check answers</button>
        <button type="reset">Reset</button>
        <span id="recall-score" role="status"></span>
      </div>
    </form>
  </section>`;
  const form = app.querySelector('.history-recall-form');
  const score = form.querySelector('#recall-score');

  function clearField(field) {
    field.classList.remove('med-right', 'med-wrong');
    field.removeAttribute('aria-invalid');
    form.querySelector('#recall-result-' + field.name).textContent = '';
  }

  form.oninput = event => {
    clearField(event.target);
    score.textContent = '';
  };
  form.onreset = () => {
    for (const field of form.querySelectorAll('input')) clearField(field);
    score.textContent = '';
  };
  form.onsubmit = event => {
    event.preventDefault();
    let correct = 0;
    for (const field of form.querySelectorAll('input')) {
      const [mode, id] = field.name.split('-');
      const accepted = historyRecallAnswers[mode][id];
      const isCorrect = accepted.some(answer => normalizeHistoryRecall(answer) === normalizeHistoryRecall(field.value));
      correct += Number(isCorrect);
      field.classList.toggle('med-right', isCorrect);
      field.classList.toggle('med-wrong', !isCorrect);
      field.setAttribute('aria-invalid', String(!isCorrect));
      form.querySelector('#recall-result-' + field.name).textContent = isCorrect ? 'Correct' : accepted[0];
    }
    form.querySelector('[type="submit"]').focus({preventScroll: true});
    score.textContent = `${correct}/12 correct`;
  };
}
