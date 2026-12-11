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
      <div class="med-workbench med-pack-workbench">
        <section class="med-pack-shelf" aria-labelledby="pharm-shelf-heading">
          <h3 id="pharm-shelf-heading">Medication shelf</h3>
          <div class="med-grid" id="pharm-shelf"></div>
        </section>
        <div class="med-bag" id="pharm-bag" aria-label="EMT bag">
          <span class="med-bag-art" aria-hidden="true">✚</span><h3>EMT Bag</h3>
          <p>${packed.size ? 'Tap an item to unpack it.' : 'Drop meds here'}</p>
          <div class="med-grid" id="pharm-packed"></div>
        </div>
      </div>
      <div class="med-pack-footer">
        <div class="actions"><button class="primary" id="pharm-check">Check bag</button><button id="pharm-reset">Reset</button></div>
        <p role="status" id="pharm-score"></p>
      </div>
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
      <p class="med-picture-prompt">Tap a medication to reveal its details.</p>
      <div class="med-grid med-card-grid${openCard ? ' med-card-open' : ''}">${drugs.map(drug => `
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
      const sections = profile.body.split('\n\n');
      const controls = document.createElement('div');
      controls.className = 'actions med-card-actions';
      controls.innerHTML = '<button type="button" data-close-card>All medications</button>';
      for (const section of sections) {
        const [label, ...lines] = section.split('\n');
        if (label === 'MEMORY HOOK' || label === 'CHART CHECK') continue;
        const field = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        const value = lines.join(' ');
        const chartHasNone = /^The chart lists none[.;]/.test(value);
        term.textContent = chartHasNone ? `${label} (course chart)` : label;
        description.textContent = chartHasNone ? 'None' : value;
        field.append(term, description);
        fields.append(field);
      }
      back.append(title, fields, controls);
      controls.querySelector('[data-close-card]').onclick = () => {
        openCard = null;
        renderCards(drug.id);
      };
    }
    if (focusId) {
      document.getElementById('picture-' + focusId)?.focus({preventScroll: true});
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
  },
  {
    title: 'Trouble on the loading dock',
    patient: 'A 61-year-old develops heavy chest pressure and sweating while moving boxes. The discomfort radiates to the jaw and persists at rest. BP 124/80, SpO₂ 98%. They can chew and swallow and deny medication allergies, recent GI bleeding, and treatment for this episode.',
    drug: 'aspirin', amount: 324, unit: 'mg', ballpark: '300–350',
    debrief: 'The drill uses 324 mg chewed by mouth as the initial antiplatelet dose for suspected acute coronary syndrome.'
  },
  {
    title: 'At the kitchen table',
    patient: 'A 68-year-old reports new upper abdominal pressure, nausea and sweating that started on a walk. The discomfort now extends into the chest. BP 130/78, SpO₂ 97%. They are alert, can chew and swallow, and deny medication allergies, recent GI bleeding, and treatment for this episode.',
    drug: 'aspirin', amount: 324, unit: 'mg', ballpark: '300–350',
    debrief: 'Give the drill’s initial 324 mg chewable dose. Exertional pressure with sweating and nausea can signal acute coronary syndrome.'
  },
  {
    title: 'Shaky at the checkout',
    patient: 'A 46-year-old who uses insulin becomes sweaty and shaky in a checkout line. Blood glucose is 54 mg/dL. They are alert, answer appropriately, and can swallow safely.',
    drug: 'glucose', amount: 15, unit: 'g', ballpark: '10–20',
    debrief: 'Give the course dose of 15 g by mouth and reassess symptoms and blood glucose.'
  },
  {
    title: 'After the evening walk',
    patient: 'A 71-year-old with diabetes took their usual insulin and went for a longer walk than normal. They are weak and clammy with a blood glucose of 59 mg/dL. They follow commands and handle their secretions normally.',
    drug: 'glucose', amount: 15, unit: 'g', ballpark: '10–20',
    debrief: 'The course dose is 15 g by mouth. Verify safe swallowing before giving it.'
  },
  {
    title: 'Unresponsive after a procedure',
    patient: 'An adult recently prescribed an opioid for postoperative pain is difficult to wake. Breathing is shallow at six per minute with a pulse present. Your partner is supporting ventilation while you prepare the bag’s single-use nasal device.',
    drug: 'naloxone', amount: 4, unit: 'mg', ballpark: '3–5',
    debrief: 'The bag’s Narcan device delivers 4 mg in one intranasal spray. Continue supporting ventilation.'
  },
  {
    title: 'Found in a parked car',
    patient: 'An adult has a pulse but is barely breathing. Your partner starts bag-mask ventilation. The passenger reports the patient took a pill sold as fentanyl minutes earlier. The bag contains a single-use nasal device for this presentation.',
    drug: 'naloxone', amount: 4, unit: 'mg', ballpark: '3–5',
    debrief: 'Give 4 mg intranasally with the drill’s single-use Narcan device while continuing ventilation.'
  },
  {
    title: 'Cold air at the rink',
    patient: 'An adult with asthma develops wheezing and prolonged exhalation after skating. They are alert, can use their prescribed metered-dose device, and have taken none of their rescue medication today.',
    nearby: ['albuterol'], drug: 'albuterol', amount: 180, unit: 'mcg', puffs: 2, ballpark: '150–200',
    debrief: 'Assist with the two-puff prescribed dose in this drill, totaling 180 mcg with the pictured device.'
  },
  {
    title: 'Wheezing while unpacking',
    patient: 'A 35-year-old with asthma starts coughing and wheezing while opening dusty boxes. They can speak and follow instructions. There are no hives, facial swelling, or faintness. Their own rescue device is available and they have used none of it during this episode.',
    nearby: ['albuterol'], drug: 'albuterol', amount: 180, unit: 'mcg', puffs: 2, ballpark: '150–200',
    debrief: 'Assist with the two-puff prescribed dose in this drill, totaling 180 mcg, then reassess.'
  },
  {
    title: 'Reaction at school',
    patient: 'A 23 kg child with a food allergy has widespread hives, hoarseness, and noisy breathing shortly after lunch. The teacher brings the child’s prescribed junior emergency device.',
    nearby: ['epinephrine'], drug: 'epinephrine', amount: 0.15, unit: 'mg', ballpark: '0.1–0.2',
    debrief: 'The prescribed EpiPen Jr delivers 0.15 mg. The child’s weight fits this device’s labeled weight band.'
  },
  {
    title: 'Dizziness after dinner',
    patient: 'A 64 kg adult with a shellfish allergy develops hives, lip swelling, and faintness minutes after dinner. BP is 82/48. Their companion hands you their prescribed emergency device.',
    nearby: ['epinephrine'], drug: 'epinephrine', amount: 0.3, unit: 'mg', ballpark: '0.2–0.4',
    debrief: 'The adult EpiPen delivers 0.3 mg. Hypotension and skin and airway findings point to anaphylaxis.'
  },
  {
    title: 'Chest tightness on the bridge',
    patient: 'A 70-year-old with known angina develops chest tightness on a walk. It persists after resting. BP is 142/84. The initial antiplatelet dose is already on board. There is no recent use of interacting medication. Medical direction authorizes one dose of their own prescribed sublingual tablet.',
    nearby: ['nitroglycerin'], drug: 'nitroglycerin', amount: 0.4, unit: 'mg', ballpark: '0.3–0.5',
    debrief: 'Assist with one 0.4 mg sublingual tablet of the product in this drill and reassess blood pressure and symptoms.'
  },
  {
    title: 'Pressure after shoveling',
    patient: 'A 59-year-old with a history of angina reports chest pressure after shoveling. They received the initial antiplatelet dose. BP is 148/88 and screening found no medication interactions. They have their own prescribed sublingual tablets. Medical direction approves assistance with one dose.',
    nearby: ['nitroglycerin'], drug: 'nitroglycerin', amount: 0.4, unit: 'mg', ballpark: '0.3–0.5',
    debrief: 'Assist with one 0.4 mg sublingual tablet of the product in this drill. Recheck blood pressure and symptoms.'
  },
  {
    title: 'Headaches by the generator',
    patient: 'Two adults develop headaches and nausea near a running generator in a garage. Fire crews moved them outdoors. Your patient is alert, breathing adequately and has a pulse oximeter reading of 99%. A nonrebreather is ready. Enter the high-flow setting for the drill.',
    drug: 'oxygen', amount: 15, unit: 'L/min', ballpark: '12–16',
    debrief: 'Start high-flow oxygen at 15 L/min by nonrebreather in this drill. A conventional pulse oximeter can look normal in carbon monoxide poisoning.'
  },
  {
    title: 'Breathing after the pool rescue',
    patient: 'An adult pulled from a pool is awake and breathing spontaneously with adequate chest rise. SpO₂ is 84% on room air. A nonrebreather is ready. Enter the initial high-flow setting for the drill.',
    drug: 'oxygen', amount: 15, unit: 'L/min', ballpark: '12–16',
    debrief: 'Start oxygen at 15 L/min by nonrebreather in this drill. Reassess breathing and be ready to assist ventilation if it becomes inadequate.'
  },
  {
    title: 'Ventilation at the track',
    patient: 'An adult has a pulse but is breathing inadequately after a head injury. Your partner is ventilating with a bag-mask device and reservoir and asks you to connect the gas supply. Enter the course flow setting for this setup.',
    drug: 'oxygen', amount: 15, unit: 'L/min', ballpark: '12–16',
    debrief: 'Connect oxygen at 15 L/min for the bag-mask reservoir setup in this drill and continue assisted ventilation.'
  },
  {
    title: 'An open bottle on the counter',
    patient: 'A 68 kg adult reports taking a large amount of acetaminophen 45 minutes ago. They are alert, can swallow safely, and report no other ingestion. Medical direction confirms prehospital oral adsorbent treatment for this case. Enter the total amount.',
    drug: 'charcoal', amount: 50, unit: 'g', ballpark: '40–60',
    debrief: 'Activated charcoal is dosed at 1 g/kg up to 50 g for this drill. The 68 kg patient reaches the 50 g cap.'
  },
  {
    title: 'Missing tablets after school',
    patient: 'A 35 kg adolescent reports taking a large amount of aspirin 30 minutes ago. They are fully alert, can swallow safely, and have no vomiting or reported co-ingestion. Medical direction authorizes the oral adsorbent. Enter the total amount.',
    drug: 'charcoal', amount: 35, unit: 'g', ballpark: '30–40',
    debrief: 'Give 35 g of activated charcoal for this authorized case. At 1 g/kg, this patient is below the 50 g cap.'
  },
  {
    title: 'A call from the dorm',
    patient: 'A 46 kg patient reports a large acetaminophen ingestion one hour ago. No other substances are reported. They are alert, cooperative, and protecting their airway. Medical direction authorizes oral adsorbent treatment. Enter the total amount.',
    drug: 'charcoal', amount: 46, unit: 'g', ballpark: '40–50',
    debrief: 'Give 46 g of activated charcoal for this authorized case. The 1 g/kg calculation stays below the 50 g cap.'
  },
  {
    title: 'Persistent wheezing on the porch',
    patient: 'An adult with COPD has diffuse wheezing and increased work of breathing. Your team has already selected the short-acting beta agonist. The protocol calls for the nebulized anticholinergic component as an adjunct. Enter the dose of that component.',
    drug: 'ipratropium', amount: 0.5, unit: 'mg', ballpark: '0.4–0.6',
    debrief: 'The ipratropium component is 0.5 mg by nebulizer. In this case it supplements the beta agonist.'
  },
  {
    title: 'A hard time finishing sentences',
    patient: 'An adult with known asthma speaks in short phrases with diffuse expiratory wheezing. Your team is preparing a combined nebulized bronchodilator treatment. The beta agonist dose is already accounted for. Choose the other component and enter its dose.',
    drug: 'ipratropium', amount: 0.5, unit: 'mg', ballpark: '0.4–0.6',
    debrief: 'The ipratropium component of the combination treatment is 0.5 mg by nebulizer.'
  },
  {
    title: 'Tight breathing at the repair shop',
    patient: 'An adult with known COPD reports worsening shortness of breath and has diffuse wheezing. They carry their own rescue inhaler. The clinician has ordered a combination nebulizer treatment and asks you to identify the anticholinergic component and its dose.',
    nearby: ['albuterol'], drug: 'ipratropium', amount: 0.5, unit: 'mg', ballpark: '0.4–0.6',
    debrief: 'Select 0.5 mg of nebulized ipratropium, the anticholinergic component of the combined treatment.'
  }
];

function medicationDoseMatches(input, call) {
  const answer = input.trim().toLowerCase();
  if (call.unit === 'L/min') {
    const flow = answer.match(/^(\d+(?:\.\d+)?)\s*(?:lpm|(?:l|liters?|litres?)\s*(?:\/|per)\s*(?:min|minutes?))$/);
    return Boolean(flow && Number(flow[1]) === call.amount);
  }
  const match = answer.match(/^(\d+(?:\.\d+)?|\.\d+)\s*(mg|g|mcg|[µμ]g|milligrams?|grams?|micrograms?|puffs?|actuations?)$/);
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
  let current = picker.value;
  picker.onchange = () => {
    if (session && !session.done && !confirm('Leave this quiz? Unfinished answers will not be saved.')) {
      picker.value = current;
      return;
    }
    session = null;
    current = picker.value;
    if (current.startsWith('pharm-')) medicationQuiz(panel, studyItems, current === 'pharm-dose-quiz');
    else if (current === 'call') medicationDispatch(panel);
    else if (current === 'cards') medicationPictureCards(panel, studyItems);
    else medicationBag(panel);
  };
  picker.onchange();
}

function medicationQuiz(panel, studyItems, doseOnly) {
  const bank = studyItems.filter(item => item.type === 'question' && item.set === 'pharmacology' &&
    (!doseOnly || item.field === 'Dose / chart recall'));
  const counts = [5, 10, 20].filter(count => count < bank.length).concat(bank.length);
  panel.innerHTML = `<section class="med-quiz" id="listing">
    <h2>${doseOnly ? 'Dose Quiz' : 'Medication Quiz'}</h2>
    <form>
      <label for="pharm-quiz-count">Number of questions</label>
      <select id="pharm-quiz-count">${counts.map(count =>
        `<option value="${count}" ${count === bank.length ? 'selected' : ''}>${count}</option>`).join('')}</select>
      <button type="submit" class="primary">Start quiz</button>
    </form>
  </section>`;
  panel.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const count = Number(panel.querySelector('#pharm-quiz-count').value);
    startSession(shuffle(bank).slice(0, count).map(item => item.id));
  };
}

function restartMedicationQuiz() {
  session = null;
  const picker = document.querySelector('#pharm-game-picker');
  picker.onchange();
}

// Fit the current question or explanation again when Safari changes the available height.
function fitMedicationQuiz(listing) {
  listing.style.removeProperty('--quiz-size');
  if (!listing.querySelector('.med-quiz-heading') || !matchMedia('(max-width: 650px), (max-height: 500px) and (max-width: 950px)').matches) return;
  for (let size = 18; size >= 12; size--) {
    listing.style.setProperty('--quiz-size', size + 'px');
    if (listing.scrollHeight <= listing.clientHeight + 1) break;
  }
}

const medicationQuizResize = new ResizeObserver(entries => {
  for (const {target} of entries) {
    if (target.isConnected) fitMedicationQuiz(target);
    else medicationQuizResize.unobserve(target);
  }
});

function showMedicationQuestion(round, question, answered) {
  const listing = document.querySelector('#listing');
  const correctAnswer = question.options[question.correct];
  const explanation = question.body.startsWith(correctAnswer)
    ? question.body.slice(correctAnswer.length).trim()
    : question.body;
  listing.innerHTML = `<div class="med-quiz-heading">
    <h2 tabindex="-1">${document.querySelector('#pharm-game-picker').value === 'pharm-dose-quiz' ? 'Dose Quiz' : 'Medication Quiz'}</h2>
    <span class="tag">${round.i + 1} / ${round.questions.length}</span>
  </div>
  ${answered ? `<div class="med-quiz-feedback ${round.answers[round.i] === question.correct ? 'med-right' : 'med-wrong'}" role="status">
    <h3>${round.answers[round.i] === question.correct ? 'Correct' : 'Correct answer'}</h3>
    <p><strong>${esc(correctAnswer)}</strong></p>
    ${explanation.split('\n\n').map(part => `<p>${esc(part)}</p>`).join('')}
  </div>
  <button type="button" class="primary" data-quiz-next onclick="nextQuestion()">${round.i + 1 === round.questions.length ? 'Finish' : 'Next question'}</button>` :
  `<div class="med-quiz-question"><p>${esc(question.title)}</p>
    <div class="med-quiz-options">${question.choices.map(choice =>
      `<button type="button" onclick="answer(${choice.index})">${esc(choice.text)}</button>`).join('')}</div>
  </div>`}`;
  medicationQuizResize.observe(listing);
  fitMedicationQuiz(listing);
  listing.querySelector(answered ? '[data-quiz-next]' : 'h2').focus({preventScroll: true});
}


const lastMedicationCallKey = 'emt-last-medication-call-title';
let lastMedicationCall;

function shuffledMedicationCalls() {
  const rounds = shuffle(medicationCalls);
  let previous = lastMedicationCall;
  try { previous ||= window.sessionStorage.getItem(lastMedicationCallKey); } catch {}
  if (rounds[0].title === previous) [rounds[0], rounds[1]] = [rounds[1], rounds[0]];
  return rounds;
}

function medicationDispatch(panel) {
  const drugs = window.PHARMACOLOGY;
  const bag = drugs.filter(drug => !personalPrescriptions.has(drug.id));
  let rounds = shuffledMedicationCalls();
  let index = 0;

  function renderCall() {
    const call = rounds[index];
    lastMedicationCall = call.title;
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
      <details class="med-call-patient" open><summary>Patient condition · Call ${index + 1} of ${rounds.length}</summary>
        <h3>${call.title}</h3><p>${call.patient}</p>
        <button type="button" class="med-choose-treatment">Choose treatment</button>
      </details>
      <div class="med-workbench med-call-workbench">
        <div class="med-call-cabinet">
          <h3>EMT bag</h3><div class="med-grid">${shelf.map(tile).join('')}</div>
          ${nearby.length ? `<h3>Patient’s own medication</h3><div class="med-grid">${nearby.map(tile).join('')}</div>` : ''}
        </div>
        <form id="med-call-form">
          <div class="med-bag med-hand" id="med-call-hand" aria-label="EMT’s hand">
            <span class="med-hand-art" aria-hidden="true">🖐</span><h3>EMT’s hand</h3>
            <p id="med-held" role="status">Drop a medication here</p>
          </div>
          <div class="med-dose-entry">
          <label for="med-call-dose">${call.unit === 'L/min' ? 'Flow rate and units' : 'Dose and units'}</label>
          <input id="med-call-dose" name="dose" type="text" autocomplete="off" spellcheck="false" maxlength="36" placeholder="Enter dose + unit">
          <div class="actions">
            <button type="submit" class="primary">Check treatment</button>
            <button type="button" class="med-change-drug">Change medication</button>
            <button type="button" id="med-call-next">${index === rounds.length - 1 ? 'Replay calls' : 'Next call'}</button>
          </div>
          <p id="med-call-feedback" role="status"></p>
          </div>
        </form>
      </div>
      <p class="storage-note">Course practice with specified orders and products. Use your service’s <a href="https://www.washingtoncountyor.gov/ems/responder-resources">current protocols</a> for patient care.</p>`;

    const patient = panel.querySelector('.med-call-patient');
    panel.querySelector('.med-choose-treatment').onclick = () => {
      patient.open = false;
      panel.querySelector('[data-medication]').focus({preventScroll: true});
    };
    const workbench = panel.querySelector('.med-call-workbench');
    const form = panel.querySelector('#med-call-form');
    const hand = panel.querySelector('#med-call-hand');
    const input = panel.querySelector('#med-call-dose');
    const held = panel.querySelector('#med-held');
    const feedback = panel.querySelector('#med-call-feedback');
    const buttons = panel.querySelectorAll('[data-medication]');
    const next = panel.querySelector('#med-call-next');
    const changeDrug = panel.querySelector('.med-change-drug');
    changeDrug.onclick = () => {
      selected = null;
      workbench.classList.remove('med-has-drug');
      input.value = '';
      clearFeedback();
      held.textContent = 'Drop a medication here';
      for (const button of buttons) button.setAttribute('aria-pressed', 'false');
      buttons[0].focus({preventScroll: true});
    };

    function clearFeedback() {
      feedback.textContent = '';
      hand.classList.remove('med-right', 'med-wrong');
      input.classList.remove('med-right', 'med-wrong');
      input.removeAttribute('aria-invalid');
    }

    function select(id) {
      const drug = available.find(drug => drug.id === id);
      if (cleared || !drug) return;
      if (selected && selected !== drug) input.value = '';
      selected = drug;
      workbench.classList.add('med-has-drug');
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
      input.blur();
      patient.open = false;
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
        return;
      }
      cleared = true;
      input.classList.add('med-right');
      input.readOnly = true;
      changeDrug.hidden = true;
      form.querySelector('[type="submit"]').disabled = true;
      for (const button of buttons) button.disabled = true;
      feedback.textContent = call.debrief;
      next.focus({preventScroll: true});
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
