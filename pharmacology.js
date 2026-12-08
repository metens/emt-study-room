window.PHARMACOLOGY = [
  {
    "name": "Oxygen",
    "hook": "O₂ → oxygenation. Flow belongs to the device.",
    "id": "oxygen",
    "note": "The chart’s “respiratory depression (rare)” is oversimplified. Titrate oxygen and monitor ventilation rather than relying on the old hypoxic-drive explanation. Flow depends on device instructions and patient needs."
  },
  {
    "name": "Epinephrine (Adrenaline)",
    "hook": "Epi opens airways and tightens vessels.",
    "id": "epinephrine",
    "note": "Do not treat “NREMT: only assist with own EpiPen” as a national standing order. Local scope and medical direction govern practice. Auto-injectors use weight bands; “pediatric” alone is not a dose rule."
  },
  {
    "name": "Nitroglycerin (Nitro)",
    "hook": "Nitro widens vessels → less preload / less workload. Check BP and interactions.",
    "id": "nitroglycerin",
    "note": "Correction: the chart says “increased cardiac workload”; nitroglycerin reduces workload / oxygen demand. Its “ED meds in past 24–72 hours” line is too broad: identify the exact drug and required interval."
  },
  {
    "name": "Naloxone (Narcan)",
    "hook": "Naloxone → opioid reversal; breathing support comes first.",
    "id": "naloxone",
    "note": "The chart’s 0.4–2 mg is not a universal nasal-spray dose. Check the device. Do not treat unexplained coma alone as proof of opioid overdose or delay ventilation while giving naloxone."
  },
  {
    "name": "Activated charcoal",
    "hook": "Charcoal captures some toxins in the gut—call before giving.",
    "id": "charcoal",
    "note": "“Poisoning by mouth” is too broad. Charcoal is selective, has aspiration risk, and is not routine home treatment. This chart dose is a course convention, not authorization to administer."
  },
  {
    "name": "Aspirin (ASA)",
    "hook": "ASA slows platelet aggregation. Four × 81 = 324.",
    "id": "aspirin",
    "note": "Correction: the chart’s “1 tablet – 84 mg” is a typo. A low-dose chewable tablet shown here is 81 mg. The 81–324 mg range is not a complete acute chest-pain dosing instruction."
  },
  {
    "name": "Oral glucose",
    "hook": "Glucose gives sugar. Think grams, and safe swallowing.",
    "id": "glucose",
    "note": "Correction: 15 mg is 1,000 times smaller than 15 g. Do not memorize the chart’s mg unit or assume a larger dose without checking your course protocol."
  },
  {
    "name": "Albuterol",
    "hook": "Albuterol opens the bronchi; watch the pulse and tremor.",
    "id": "albuterol",
    "note": "The chart labels inhaler use “NREMT” and nebulizer use “OR”; these are not current national authorization rules. Dose and device depend on product, local scope, and medical direction."
  },
  {
    "name": "Ipratropium bromide",
    "hook": "Ipratropium is the inhaled partner; keep the mist out of eyes.",
    "id": "ipratropium",
    "note": "Clarification: “severe glaucoma” should not be memorized as the sole universal contraindication. Labeling warns about narrow-angle glaucoma and eye exposure. Verify combination-product contents."
  }
];

const medicationCaptions = {
  oxygen: 'O₂',
  epinephrine: 'EPI',
  nitroglycerin: 'NTG',
  naloxone: 'NARCAN',
  charcoal: 'CHARCOAL',
  aspirin: 'ASA',
  glucose: 'GLUCOSE',
  albuterol: 'MDI',
  ipratropium: 'IPRA'
};
const medicationImage = drug => `<span class="medicture ${drug.id}" aria-hidden="true"><span>${medicationCaptions[drug.id]}</span></span>`;
const medicationName = drug => ({
  epinephrine: 'EpiPen (epinephrine)',
  albuterol: 'Albuterol inhaler',
  nitroglycerin: 'Nitroglycerin'
})[drug.id] || drug.name;

const personalPrescriptions = new Set(['epinephrine', 'nitroglycerin', 'albuterol']);

function medicationBag(panel) {
  const drugs = window.PHARMACOLOGY;
  const packed = new Set();
  let bagOrder = shuffle(drugs);
  let checked = false;

  function renderBag(focusId) {
    panel.innerHTML = `<h2>Pack the EMT Bag</h2>
      <p>Drag or tap each medication you’d stock for this classroom drill. Leave the patient’s own prescriptions on the shelf.</p>
      <div class="med-workbench">
        <div class="med-grid" id="pharm-shelf" aria-label="Medication shelf"></div>
        <div class="med-bag" id="pharm-bag" aria-label="EMT bag">
          <span class="med-bag-art" aria-hidden="true">✚</span><h3>EMT Bag</h3>
          <p>${packed.size ? 'Tap an item to unpack it.' : 'Drop meds here'}</p>
          <div class="med-grid" id="pharm-packed"></div>
        </div>
      </div>
      <div class="actions"><button class="primary" id="pharm-check">Check bag</button><button id="pharm-reset">Reset</button></div>
      <p role="status" id="pharm-score"></p>
      <p class="storage-note">Classroom sorting rule. Actual stocking and administration depend on your service and medical direction. See the <a href="https://www.washingtoncountyor.gov/ems/responder-resources">Washington County EMS protocols</a>.</p>`;
    let score = 0;
    for (const drug of bagOrder) {
      const inBag = packed.has(drug.id);
      const correct = inBag !== personalPrescriptions.has(drug.id);
      score += Number(correct);
      const button = document.createElement('button');
      button.id = 'pack-' + drug.id;
      button.className = 'med-tile' + (checked ? (correct ? ' med-right' : ' med-wrong') : '');
      button.type = 'button';
      button.draggable = true;
      button.innerHTML = medicationImage(drug) + `<strong>${medicationName(drug)}</strong>` +
        (checked ? `<small>${personalPrescriptions.has(drug.id) ? 'Patient’s own' : 'Stock in bag'}</small>` : '');
      button.setAttribute('aria-label', `${medicationName(drug)}, ${inBag ? 'unpack' : 'pack'}${checked ? (correct ? ', correctly placed' : ', move to the other area') : ''}`);
      button.addEventListener('click', () => move(drug.id, !inBag));
      button.addEventListener('dragstart', event => {
        event.dataTransfer.setData('text/plain', drug.id);
        event.dataTransfer.effectAllowed = 'move';
      });
      panel.querySelector(inBag ? '#pharm-packed' : '#pharm-shelf').append(button);
    }
    for (const [selector, toBag] of [['#pharm-bag', true], ['#pharm-shelf', false]]) {
      const zone = panel.querySelector(selector);
      zone.addEventListener('dragover', event => event.preventDefault());
      zone.addEventListener('drop', event => {
        event.preventDefault();
        const id = event.dataTransfer.getData('text/plain');
        if (drugs.some(drug => drug.id === id)) move(id, toBag);
      });
    }
    panel.querySelector('#pharm-check').onclick = () => {
      checked = true;
      renderBag('pharm-check');
    };
    panel.querySelector('#pharm-reset').onclick = () => {
      const nextOrder = shuffle(drugs);
      if (nextOrder.every((drug, index) => drug === bagOrder[index])) {
        [nextOrder[0], nextOrder[1]] = [nextOrder[1], nextOrder[0]];
      }
      bagOrder = nextOrder;
      packed.clear();
      checked = false;
      renderBag('pharm-reset');
    };
    if (checked) panel.querySelector('#pharm-score').textContent = score === drugs.length
      ? '9 of 9 placed correctly. Ready for dispatch!'
      : `${score} of 9 placed correctly. Move the red cards to the other area.`;
    if (focusId) document.getElementById(focusId)?.focus({preventScroll: true});
  }

  function move(id, toBag) {
    if (toBag) packed.add(id);
    else packed.delete(id);
    renderBag('pack-' + id);
  }

  renderBag();
}

function medicationPictureCards(panel, studyItems) {
  const drugs = window.PHARMACOLOGY;
  let openCard = null;

  function renderCards(focusId) {
    panel.innerHTML = `
      <p>Pick a picture to flip it. See how many details you can recall first.</p>
      <div class="med-grid med-card-grid">${drugs.map(drug => `
        <button type="button" id="picture-${drug.id}" class="med-tile" aria-expanded="${openCard === drug.id}" aria-controls="pharm-card-back">
          ${medicationImage(drug)}<strong>${medicationName(drug)}</strong>
        </button>`).join('')}</div>
      <div id="pharm-card-back"></div>`;
    for (const drug of drugs) {
      panel.querySelector('#picture-' + drug.id).onclick = () => {
        openCard = openCard === drug.id ? null : drug.id;
        renderCards(drug.id);
      };
    }
    if (openCard) {
      const drug = drugs.find(item => item.id === openCard);
      const profile = studyItems.find(item => item.id === `pharm-${openCard}-note`);
      const back = panel.querySelector('#pharm-card-back');
      const title = document.createElement('h3');
      title.textContent = medicationName(drug);
      const fields = document.createElement('dl');
      for (const section of profile.body.split('\n\n')) {
        const [label, ...lines] = section.split('\n');
        const term = document.createElement('dt');
        term.textContent = {'MEMORY HOOK': 'Study pearl', 'CHART CHECK': 'Chart check'}[label] || label;
        const description = document.createElement('dd');
        description.textContent = lines.join(' ');
        fields.append(term, description);
      }
      back.append(title, fields);
    }
    if (focusId) {
      document.getElementById('picture-' + focusId)?.focus({preventScroll: true});
      if (openCard) panel.querySelector('#pharm-card-back').scrollIntoView({block: 'nearest'});
    }
  }

  renderCards();
}

const medicationCalls = [
  {
    title: 'Pressure at the bus stop',
    patient: 'A 57-year-old has new central chest pressure with sweating and nausea. BP 118/76, SpO₂ 97%. They can chew and swallow and report no medication allergies, recent GI bleeding, or treatment for this episode.',
    drug: 'aspirin', amount: 324, unit: 'mg', ballpark: '300–350',
    debrief: 'Give 324 mg chewed by mouth. The four 81 mg tablets make up one total dose.'
  },
  {
    title: 'The missed lunch',
    patient: 'A 38-year-old with diabetes took insulin and missed lunch. They are sweaty and shaky. Blood glucose is 48 mg/dL. They are alert, follow commands, and can swallow safely.',
    drug: 'glucose', amount: 15, unit: 'g', ballpark: '10–20',
    debrief: 'Give 15 g by mouth in this drill. Safe swallowing matters, and the dose is measured in grams.'
  },
  {
    title: 'Slow breathing in the lobby',
    patient: 'An adult is difficult to wake, has pinpoint pupils, and is breathing four times per minute. A pulse is present and your partner has started bag-mask ventilation. A friend reports recent opioid use.',
    drug: 'naloxone', amount: 4, unit: 'mg', ballpark: '3–5',
    debrief: 'Give 4 mg intranasally as one spray in one nostril with this product. Continue supporting ventilation.'
  },
  {
    title: 'Wheezing after practice',
    patient: 'A 21-year-old with asthma has expiratory wheezing and difficulty breathing. They are alert and able to speak. Their prescribed respiratory medication is in their gym bag, and they haven’t taken it during this episode.',
    nearby: ['albuterol'], drug: 'albuterol', amount: 180, unit: 'mcg', ballpark: '150–200', puffs: 2,
    debrief: 'Assist with two inhaled puffs, totaling 180 mcg with this inhaler. Reassess breathing and response.'
  },
  {
    title: 'A sting at the picnic',
    patient: 'A 72 kg adult develops widespread hives, wheezing, and dizziness after a bee sting. BP is 86/54. A friend has their prescribed emergency medication.',
    nearby: ['epinephrine'], drug: 'epinephrine', amount: 0.3, unit: 'mg', ballpark: '0.2–0.4',
    debrief: 'The adult EpiPen delivers 0.3 mg into the outer thigh in this drill. Breathing symptoms and hypotension after the sting point to anaphylaxis.'
  },
  {
    title: 'Chest pressure on the stairs',
    patient: 'A 64-year-old with known angina has persistent chest pressure. They already received the initial antiplatelet dose. BP is 136/82. They report no recent erectile-dysfunction medication or other medication interactions and have their own prescribed medication for angina. Medical direction authorizes assisting with one dose if indicated.',
    nearby: ['nitroglycerin'], drug: 'nitroglycerin', amount: 0.4, unit: 'mg', ballpark: '0.3–0.5',
    debrief: 'Assist with one 0.4 mg tablet under the tongue as ordered in this case. Recheck blood pressure and symptoms.'
  }
];

function medicationDoseMatches(input, call) {
  const match = input.trim().toLowerCase().match(/^(\d+(?:\.\d+)?|\.\d+)\s*(mg|g|mcg|[µμ]g|milligrams?|grams?|micrograms?|puffs?|actuations?)$/);
  if (!match) return false;
  const amount = Number(match[1]);
  const unit = match[2];
  if (/^(puff|actuation)/.test(unit)) return call.puffs === amount;
  const micrograms = {g: 1000000, mg: 1000, mcg: 1};
  const normalized = unit.replace(/^milligrams?$/, 'mg').replace(/^grams?$/, 'g')
    .replace(/^(micrograms?|[µμ]g)$/, 'mcg');
  return Math.abs(amount * micrograms[normalized] - call.amount * micrograms[call.unit]) < 0.000001;
}

function medicationPractice(root, studyItems) {
  const picker = root.querySelector('#pharm-game-picker');
  const panel = root.querySelector('#pharm-game-panel');
  picker.onchange = () => {
    if (picker.value === 'call') medicationDispatch(panel);
    else if (picker.value === 'cards') medicationPictureCards(panel, studyItems);
    else medicationBag(panel);
  };
  medicationBag(panel);
}

const lastMedicationCallKey = 'emt-last-medication-call';
let lastMedicationCall;

function shuffledMedicationCalls() {
  const rounds = shuffle(medicationCalls);
  let previous = lastMedicationCall;
  try { previous ||= window.sessionStorage.getItem(lastMedicationCallKey); } catch {}
  if (rounds[0].drug === previous) [rounds[0], rounds[1]] = [rounds[1], rounds[0]];
  return rounds;
}

function medicationDispatch(panel) {
  const drugs = window.PHARMACOLOGY;
  const bag = drugs.filter(drug => !personalPrescriptions.has(drug.id));
  let rounds = shuffledMedicationCalls();
  let index = 0;

  function renderCall() {
    const call = rounds[index];
    lastMedicationCall = call.drug;
    try { window.sessionStorage.setItem(lastMedicationCallKey, lastMedicationCall); } catch {}
    const shelf = shuffle(bag);
    const nearby = drugs.filter(drug => call.nearby?.includes(drug.id));
    const available = [...shelf, ...nearby];
    let selected;
    let cleared = false;
    let doseMisses = 0;
    const tile = drug => `<button type="button" class="med-tile"
      data-medication="${drug.id}" draggable="true" aria-pressed="false">
      ${medicationImage(drug)}<strong>${medicationName(drug)}</strong>
    </button>`;
    panel.innerHTML = `
      <h2>Medication Dispatch</h2>
      <section class="med-call-patient" aria-label="Patient condition">
        <span class="tag">Call ${index + 1} of ${rounds.length}</span>
        <h3>${call.title}</h3><p>${call.patient}</p>
      </section>
      <p>Drag or tap a medication to place it in the EMT’s hand. Then enter the dose and units.</p>
      <div class="med-workbench med-call-workbench">
        <div>
          <h3>EMT bag</h3><div class="med-grid">${shelf.map(tile).join('')}</div>
          <h3>Patient’s own medication</h3>
          ${nearby.length ? `<div class="med-grid">${nearby.map(tile).join('')}</div>` : '<p class="muted">No personal medication nearby.</p>'}
        </div>
        <form id="med-call-form">
          <div class="med-bag med-hand" id="med-call-hand" aria-label="EMT’s hand">
            <span class="med-hand-art" aria-hidden="true">🖐</span><h3>EMT’s hand</h3>
            <p id="med-held" role="status">Drop a medication here</p>
          </div>
          <label for="med-call-dose">Dose and units</label>
          <input id="med-call-dose" name="dose" type="text" autocomplete="off" spellcheck="false" maxlength="36" placeholder="Enter dose + unit">
          <div class="actions">
            <button type="submit" class="primary">Check treatment</button>
            <button type="button" id="med-call-next">${index === rounds.length - 1 ? 'Replay calls' : 'Next call'}</button>
          </div>
          <p id="med-call-feedback" role="status"></p>
        </form>
      </div>
      <p class="storage-note">Course practice with specified orders and products. Use your service’s <a href="https://www.washingtoncountyor.gov/ems/responder-resources">current protocols</a> for patient care.</p>`;

    const form = panel.querySelector('#med-call-form');
    const hand = panel.querySelector('#med-call-hand');
    const input = panel.querySelector('#med-call-dose');
    const held = panel.querySelector('#med-held');
    const feedback = panel.querySelector('#med-call-feedback');
    const buttons = panel.querySelectorAll('[data-medication]');
    const next = panel.querySelector('#med-call-next');

    function clearFeedback() {
      feedback.textContent = '';
      hand.classList.remove('med-right', 'med-wrong');
      input.classList.remove('med-right', 'med-wrong');
      input.removeAttribute('aria-invalid');
    }

    function select(id) {
      const drug = available.find(drug => drug.id === id);
      if (cleared || !drug) return;
      selected = drug;
      clearFeedback();
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.medication === id));
      held.innerHTML = `${medicationImage(drug)}<strong>${medicationName(drug)}</strong><small>${personalPrescriptions.has(id) ? 'Patient’s own medication' : 'From the EMT bag'}</small>`;
    }

    for (const button of buttons) {
      const id = button.dataset.medication;
      button.onclick = () => select(id);
      button.addEventListener('dragstart', event => {
        event.dataTransfer.setData('application/x-emt-medication', id);
        event.dataTransfer.effectAllowed = 'copy';
      });
    }
    hand.addEventListener('dragover', event => event.preventDefault());
    hand.addEventListener('drop', event => {
      event.preventDefault();
      select(event.dataTransfer.getData('application/x-emt-medication'));
    });
    input.oninput = () => {
      input.classList.remove('med-wrong');
      input.removeAttribute('aria-invalid');
    };
    form.onsubmit = event => {
      event.preventDefault();
      if (cleared) return;
      clearFeedback();
      if (!selected) {
        feedback.textContent = 'Place a medication in the EMT’s hand first.';
        return;
      }
      if (selected.id !== call.drug) {
        hand.classList.add('med-wrong');
        feedback.textContent = 'Recheck the patient’s symptoms, history, and vitals.';
        return;
      }
      hand.classList.add('med-right');
      if (!medicationDoseMatches(input.value, call)) {
        input.classList.add('med-wrong');
        input.setAttribute('aria-invalid', 'true');
        if (input.value.trim()) doseMisses += 1;
        const hints = [
          'Enter the dose with its unit.',
          `Hint 1 of 3 · The number is roughly ${call.ballpark}.`,
          `Hint 2 of 3 · Use ${call.unit}${call.puffs ? ' or enter the number of puffs' : ''}.`,
          `Hint 3 of 3 · ${call.debrief}`
        ];
        feedback.textContent = `Correct medication. ${hints[Math.min(doseMisses, 3)]}`;
        input.focus();
        return;
      }
      cleared = true;
      input.classList.add('med-right');
      input.readOnly = true;
      form.querySelector('[type="submit"]').disabled = true;
      for (const button of buttons) button.disabled = true;
      feedback.textContent = call.debrief;
      next.focus();
    };
    next.onclick = () => {
      if (index + 1 === rounds.length) {
        rounds = shuffledMedicationCalls();
        index = 0;
      } else {
        index += 1;
      }
      renderCall();
      panel.querySelector('h2').focus({preventScroll: true});
    };
    panel.querySelector('h2').tabIndex = -1;
  }

  renderCall();
}
