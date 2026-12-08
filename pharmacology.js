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

function medicationGames(root, studyItems) {
  const drugs = window.PHARMACOLOGY;
  const personalPrescriptions = new Set(['epinephrine', 'nitroglycerin', 'albuterol']);
  const captions = {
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
  const packed = new Set();
  let bagOrder = shuffle(drugs);
  let openCard = null;
  let checked = false;
  const panel = root.querySelector('#pharm-game-panel');
  const picker = root.querySelector('#pharm-game-picker');
  const image = drug => `<span class="medicture ${drug.id}" aria-hidden="true"><span>${captions[drug.id]}</span></span>`;
  const name = drug => ({
    epinephrine: 'EpiPen (epinephrine)',
    albuterol: 'Albuterol inhaler',
    nitroglycerin: 'Nitroglycerin'
  })[drug.id] || drug.name;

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
      button.innerHTML = image(drug) + `<strong>${name(drug)}</strong>` +
        (checked ? `<small>${personalPrescriptions.has(drug.id) ? 'Patient’s own' : 'Stock in bag'}</small>` : '');
      button.setAttribute('aria-label', `${name(drug)}, ${inBag ? 'unpack' : 'pack'}${checked ? (correct ? ', correctly placed' : ', move to the other area') : ''}`);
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

  function renderCards(focusId) {
    panel.innerHTML = `<h2>Medication Picture Cards</h2>
      <p>Pick a picture to flip it. See how many details you can recall first.</p>
      <div class="med-grid med-card-grid">${drugs.map(drug => `
        <button type="button" id="picture-${drug.id}" class="med-tile" aria-expanded="${openCard === drug.id}" aria-controls="pharm-card-back">
          ${image(drug)}<strong>${name(drug)}</strong>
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
      title.textContent = name(drug);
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

  picker.onchange = () => {
    if (picker.value === 'cards') renderCards();
    else renderBag();
  };
  renderBag();
}
