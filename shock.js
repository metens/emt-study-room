'use strict';
const SHOCK_PROFILES = [
  {
    "id": "hypovolemic",
    "name": "Hypovolemic shock",
    "hook": "Low volume",
    "mechanism": "Too little circulating fluid reduces filling of the heart and forward blood flow.",
    "causes": "External or internal bleeding; severe fluid loss from vomiting, diarrhea, or burns.",
    "signs": "A fast, weak pulse; cool, pale, sweaty skin; rapid breathing; thirst, dizziness, or confusion. Blood pressure may fall later.",
    "distinction": "Look for a source of blood or fluid loss. Bleeding can be hidden; a normal early blood pressure does not exclude shock.",
    "url": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  },
  {
    "id": "cardiogenic",
    "name": "Cardiogenic shock",
    "hook": "Pump failure",
    "mechanism": "The heart cannot pump enough blood because of a primary cardiac problem.",
    "causes": "A major myocardial infarction, severe pump dysfunction, or a serious rhythm disturbance.",
    "signs": "Poor perfusion with cool, sweaty skin and weakness or confusion. Chest discomfort, dyspnea, lung crackles, or neck-vein distention may occur.",
    "distinction": "Pump failure can cause pulmonary congestion. Crackles or chest pain are clues, not required findings. A low blood pressure alone does not prove the heart is weak.",
    "url": "https://www.nhlbi.nih.gov/health/cardiogenic-shock"
  },
  {
    "id": "obstructive",
    "name": "Obstructive shock",
    "hook": "Blocked flow",
    "mechanism": "A mechanical barrier prevents effective cardiac filling or blood outflow.",
    "causes": "Tension pneumothorax, cardiac tamponade, or a major pulmonary embolism.",
    "signs": "Poor perfusion and breathing difficulty. Tension pneumothorax may produce markedly reduced breath sounds on one side; tamponade may cause neck-vein distention with hypotension.",
    "distinction": "Identify the obstructing process. Classic findings are not always present; do not wait for tracheal deviation or a complete tamponade triad.",
    "url": "https://www.heart.org/-/media/EA6947053C3740EA85A471E4668F35CB.pdf"
  },
  {
    "id": "distributive",
    "name": "Distributive shock",
    "hook": "Widespread dilation",
    "mechanism": "Loss of vascular tone and sometimes capillary leakage create maldistribution of blood and inadequate tissue perfusion.",
    "causes": "Septic, anaphylactic, and neurogenic shock are important subtypes.",
    "signs": "Findings vary: early sepsis may cause warm, flushed skin; anaphylaxis may cause hives, swelling, or wheezing; neurogenic shock may cause warm skin and an inappropriately slow pulse.",
    "distinction": "Distributive shock is not always warm or fast-pulsed. Later sepsis may be cold or mottled. Do not assume shock after trauma is neurogenic without considering bleeding and obstruction.",
    "url": "https://nj.gov/health/ems/documents/NEWJERSEYEMSCLINICALPRACTICEPROTOCOLS_GUIDELINES_FINAL8.21.2025v1.pdf"
  }
];
window.STUDY_ITEMS.push(...[
  {
    "id": "shock-hypovolemic-note",
    "type": "note",
    "title": "Hypovolemic shock",
    "body": "Too little circulating fluid reduces filling of the heart and forward blood flow.\n\nCauses: External or internal bleeding; severe fluid loss from vomiting, diarrhea, or burns.\n\nSigns and symptoms: A fast, weak pulse; cool, pale, sweaty skin; rapid breathing; thirst, dizziness, or confusion. Blood pressure may fall later.\n\nRemember: Look for a source of blood or fluid loss. Bleeding can be hidden; a normal early blood pressure does not exclude shock.",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  },
  {
    "id": "shock-cardiogenic-note",
    "type": "note",
    "title": "Cardiogenic shock",
    "body": "The heart cannot pump enough blood because of a primary cardiac problem.\n\nCauses: A major myocardial infarction, severe pump dysfunction, or a serious rhythm disturbance.\n\nSigns and symptoms: Poor perfusion with cool, sweaty skin and weakness or confusion. Chest discomfort, dyspnea, lung crackles, or neck-vein distention may occur.\n\nRemember: Pump failure can cause pulmonary congestion. Crackles or chest pain are clues, not required findings. A low blood pressure alone does not prove the heart is weak.",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.nhlbi.nih.gov/health/cardiogenic-shock"
  },
  {
    "id": "shock-obstructive-note",
    "type": "note",
    "title": "Obstructive shock",
    "body": "A mechanical barrier prevents effective cardiac filling or blood outflow.\n\nCauses: Tension pneumothorax, cardiac tamponade, or a major pulmonary embolism.\n\nSigns and symptoms: Poor perfusion and breathing difficulty. Tension pneumothorax may produce markedly reduced breath sounds on one side; tamponade may cause neck-vein distention with hypotension.\n\nRemember: Identify the obstructing process. Classic findings are not always present; do not wait for tracheal deviation or a complete tamponade triad.",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.heart.org/-/media/EA6947053C3740EA85A471E4668F35CB.pdf"
  },
  {
    "id": "shock-distributive-note",
    "type": "note",
    "title": "Distributive shock",
    "body": "Loss of vascular tone and sometimes capillary leakage create maldistribution of blood and inadequate tissue perfusion.\n\nCauses: Septic, anaphylactic, and neurogenic shock are important subtypes.\n\nSigns and symptoms: Findings vary: early sepsis may cause warm, flushed skin; anaphylaxis may cause hives, swelling, or wheezing; neurogenic shock may cause warm skin and an inappropriately slow pulse.\n\nRemember: Distributive shock is not always warm or fast-pulsed. Later sepsis may be cold or mottled. Do not assume shock after trauma is neurogenic without considering bleeding and obstruction.",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://nj.gov/health/ems/documents/NEWJERSEYEMSCLINICALPRACTICEPROTOCOLS_GUIDELINES_FINAL8.21.2025v1.pdf"
  },
  {
    "id": "shock-identify-1",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "A critical loss of circulating blood or fluid reduces venous return and tissue perfusion. Which shock mechanism is described?",
    "options": [
      "Cardiogenic shock",
      "Obstructive shock",
      "Distributive shock",
      "Hypovolemic shock"
    ],
    "correct": 3,
    "body": "The key problem is inadequate circulating volume. Blood loss and non-blood fluid loss can both produce hypovolemic shock.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  },
  {
    "id": "shock-identify-2",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "A primary failure of the heart’s pumping function prevents adequate tissue perfusion. Which type of shock is this?",
    "options": [
      "Obstructive shock",
      "Distributive shock",
      "Cardiogenic shock",
      "Hypovolemic shock"
    ],
    "correct": 2,
    "body": "Cardiogenic shock begins with a cardiac pumping problem. It does not mean that the heart has necessarily stopped.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.nhlbi.nih.gov/health/cardiogenic-shock"
  },
  {
    "id": "shock-identify-3",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "An external mechanical process prevents the heart from filling or ejecting blood effectively. Which shock category fits?",
    "options": [
      "Distributive shock",
      "Obstructive shock",
      "Hypovolemic shock",
      "Cardiogenic shock"
    ],
    "correct": 1,
    "body": "Mechanical interference with circulation defines obstructive shock. Examples include tamponade, tension pneumothorax, and a major pulmonary embolism.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.heart.org/-/media/EA6947053C3740EA85A471E4668F35CB.pdf"
  },
  {
    "id": "shock-identify-4",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Widespread vasodilation causes blood to be poorly distributed despite no initial major external fluid loss. Which category fits?",
    "options": [
      "Distributive shock",
      "Hypovolemic shock",
      "Cardiogenic shock",
      "Obstructive shock"
    ],
    "correct": 0,
    "body": "Distributive shock involves loss of vascular tone and maldistribution of flow. Capillary leakage and fluid loss may also contribute.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://nj.gov/health/ems/documents/NEWJERSEYEMSCLINICALPRACTICEPROTOCOLS_GUIDELINES_FINAL8.21.2025v1.pdf"
  },
  {
    "id": "shock-identify-5",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "After major abdominal trauma, a patient has suspected internal bleeding, a weak rapid pulse, and cool clammy skin. Which shock type is most consistent?",
    "options": [
      "Cardiogenic shock",
      "Obstructive shock",
      "Distributive shock",
      "Hypovolemic shock"
    ],
    "correct": 3,
    "body": "The suspected hemorrhage is the strongest clue to hypovolemia. Other causes or mixed shock remain possible in trauma.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  },
  {
    "id": "shock-identify-6",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "After a large myocardial infarction, a patient has poor perfusion, severe dyspnea, and crackles from pulmonary congestion. Which shock type best fits?",
    "options": [
      "Obstructive shock",
      "Distributive shock",
      "Cardiogenic shock",
      "Hypovolemic shock"
    ],
    "correct": 2,
    "body": "Myocardial injury can impair pumping and cause pulmonary congestion. Interpret the findings together rather than relying on one sign.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.nhlbi.nih.gov/health/cardiogenic-shock"
  },
  {
    "id": "shock-identify-7",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Following chest trauma, a patient deteriorates with severe dyspnea, very unequal breath sounds, and poor perfusion from suspected tension pneumothorax. Which category fits?",
    "options": [
      "Distributive shock",
      "Obstructive shock",
      "Hypovolemic shock",
      "Cardiogenic shock"
    ],
    "correct": 1,
    "body": "Pressure from a tension pneumothorax can impede venous return. That mechanical impairment produces obstructive shock.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.heart.org/-/media/EA6947053C3740EA85A471E4668F35CB.pdf"
  },
  {
    "id": "shock-identify-8",
    "set": "shock-identify",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "After an allergen exposure, a patient develops wheezing, hives, swelling, and hypotension from anaphylaxis. Which broad shock category is this?",
    "options": [
      "Distributive shock",
      "Hypovolemic shock",
      "Cardiogenic shock",
      "Obstructive shock"
    ],
    "correct": 0,
    "body": "Anaphylactic shock belongs to the distributive category. Vasodilation and capillary leakage can reduce effective circulation.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://nj.gov/health/ems/documents/NEWJERSEYEMSCLINICALPRACTICEPROTOCOLS_GUIDELINES_FINAL8.21.2025v1.pdf"
  },
  {
    "id": "shock-signs-1",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which pattern best supports hemorrhagic hypovolemic shock?",
    "options": [
      "Allergen exposure with hives and wheezing",
      "A high spinal injury with warm dry skin and a slow pulse",
      "A primary pump failure with pulmonary congestion",
      "Suspected blood loss, a weak rapid pulse, and cool pale sweaty skin"
    ],
    "correct": 3,
    "body": "Volume loss plus poor perfusion supports hypovolemic shock. Skin and pulse findings alone are not specific.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  },
  {
    "id": "shock-signs-2",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which history and findings most support nonhemorrhagic hypovolemic shock?",
    "options": [
      "Myocardial damage with lung crackles and no fluid-loss history",
      "Allergen exposure with facial swelling and hives",
      "Profuse vomiting and diarrhea followed by dehydration, weakness, and poor perfusion",
      "A sudden mechanical blockage of pulmonary circulation"
    ],
    "correct": 2,
    "body": "Severe gastrointestinal fluid loss can reduce circulating volume even without hemorrhage.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.merckmanuals.com/professional/critical-care-medicine/shock-and-fluid-resuscitation/shock"
  },
  {
    "id": "shock-signs-3",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which cluster is most consistent with cardiogenic shock after a myocardial infarction?",
    "options": [
      "Warm dry skin and bradycardia after a high spinal injury",
      "Cool sweaty skin, poor perfusion, dyspnea, and crackles from pulmonary congestion",
      "Large blood loss with an otherwise intact cardiac pump",
      "Hives and wheezing after a bee sting"
    ],
    "correct": 1,
    "body": "Poor perfusion with evidence of cardiac injury and congestion supports pump failure. Not every patient has all of these findings.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.nhlbi.nih.gov/health/cardiogenic-shock"
  },
  {
    "id": "shock-signs-4",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which pattern should make you consider cardiogenic shock?",
    "options": [
      "A serious cardiac problem with signs of low output and possible pulmonary edema",
      "Severe diarrhea with marked fluid depletion",
      "Tension pneumothorax mechanically restricting cardiac filling",
      "Widespread vasodilation following anaphylaxis"
    ],
    "correct": 0,
    "body": "The defining clue is a primary cardiac pumping disorder; pulmonary congestion may be present.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.nhlbi.nih.gov/health/cardiogenic-shock"
  },
  {
    "id": "shock-signs-5",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which pattern best fits obstructive shock caused by tension pneumothorax?",
    "options": [
      "Gastrointestinal fluid loss with dehydration",
      "Diffuse hives and swelling after food exposure",
      "A slow pulse and warm skin from loss of sympathetic tone",
      "Chest trauma, worsening respiratory distress, very unequal breath sounds, and poor perfusion"
    ],
    "correct": 3,
    "body": "Tension pneumothorax can impair circulation and ventilation. Tracheal deviation is not required and may be a late finding.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.heart.org/-/media/EA6947053C3740EA85A471E4668F35CB.pdf"
  },
  {
    "id": "shock-signs-6",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which combination can support cardiac tamponade as a cause of obstructive shock?",
    "options": [
      "Loss of blood volume through gastrointestinal bleeding",
      "Allergic vasodilation with widespread urticaria",
      "Impaired filling from fluid around the heart, hypotension, and possible distended neck veins",
      "Primary myocardial pump failure without an external filling barrier"
    ],
    "correct": 2,
    "body": "Tamponade compresses the heart and restricts filling. The classic collection of signs is not always complete.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://www.heart.org/-/media/EA6947053C3740EA85A471E4668F35CB.pdf"
  },
  {
    "id": "shock-signs-7",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which findings can occur in the septic subtype of distributive shock?",
    "options": [
      "A myocardial infarction causing isolated pump failure",
      "Suspected infection with poor perfusion; fever or low temperature, confusion, and sometimes warm flushed skin early",
      "Isolated blood loss as the sole mechanism",
      "A mechanical obstruction from a tension pneumothorax"
    ],
    "correct": 1,
    "body": "Sepsis is an infection-related emergency. Skin can be warm early or cool/mottled later; fever is not universal.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://nj.gov/health/ems/documents/NEWJERSEYEMSCLINICALPRACTICEPROTOCOLS_GUIDELINES_FINAL8.21.2025v1.pdf"
  },
  {
    "id": "shock-signs-8",
    "set": "shock-signs",
    "type": "question",
    "topic": "Shock & resuscitation",
    "domain": "Primary Assessment",
    "title": "Which pattern is associated with neurogenic distributive shock?",
    "options": [
      "A high spinal cord injury with hypotension, warm dry skin, and a relatively slow pulse",
      "External hemorrhage with marked tachycardia as the volume-loss pattern",
      "An isolated coronary event with pulmonary congestion",
      "Pleural pressure causing one-sided loss of breath sounds"
    ],
    "correct": 0,
    "body": "Loss of sympathetic tone may cause vasodilation and bradycardia. In trauma, still assess for bleeding and other causes of shock.",
    "source": "Shock review · clinical references",
    "sourceUrl": "https://nj.gov/health/ems/documents/NEWJERSEYEMSCLINICALPRACTICEPROTOCOLS_GUIDELINES_FINAL8.21.2025v1.pdf"
  }
]);

const shockCases = [
  ['Loading dock fall', 'A worker fell 15 feet. They are confused with pale, moist skin and a tender, distended abdomen. BP 88/68, pulse 116, respirations 24. Breath sounds are clear and equal.', 'hypovolemic', 'Abdominal trauma with a distended abdomen suggests hidden blood loss. The rapid pulse and clammy skin fit poor perfusion.'],
  ['Three days of vomiting', 'A patient reports three days of vomiting and diarrhea with almost no fluid intake. They have dry mucous membranes, a weak pulse of 126, and BP 82/54. Lungs are clear.', 'hypovolemic', 'Prolonged gastrointestinal fluid loss reduces circulating volume even without bleeding.'],
  ['Weakness at home', 'A patient reports black, tarry stools and nearly faints when standing. They are pale and sweaty. Supine BP is 86/58 and pulse is 124.', 'hypovolemic', 'Black, tarry stools suggest gastrointestinal bleeding. Blood loss explains the rapid pulse and poor perfusion.'],
  ['Chest pressure and crackles', 'A patient has persistent crushing chest pressure, cool clammy skin, and worsening shortness of breath. BP 78/54. There are bilateral crackles and new ST elevation on the 12-lead.', 'cardiogenic', 'Evidence of myocardial infarction plus pulmonary congestion points toward acute pump failure.'],
  ['Slow pulse at breakfast', 'A patient becomes confused and clammy. BP 76/42 and pulse 30. The monitor shows complete heart block. There is no reported injury or fluid loss.', 'cardiogenic', 'The very slow ventricular rate reduces cardiac output. The primary problem is cardiac.'],
  ['Breathless lying flat', 'A patient with severe heart failure has worsening breathlessness when lying flat. Their skin is cool and mottled, BP is 80/52, and breath sounds have crackles on both sides.', 'cardiogenic', 'Pulmonary congestion with poor perfusion in a patient with severe heart failure points toward poor pump function.'],
  ['One quiet lung', 'After blunt chest trauma, a patient becomes increasingly short of breath and confused. BP drops to 80/50. Breath sounds are almost absent on one side.', 'obstructive', 'Unilateral loss of breath sounds with respiratory distress and hypotension suggests tension pneumothorax, which can restrict venous return.'],
  ['Sudden collapse after surgery', 'A patient recovering from hip surgery has sudden shortness of breath and pleuritic chest pain. One calf is swollen, lungs sound clear, pulse is 132, and BP is 78/48.', 'obstructive', 'Recent surgery, unilateral leg swelling, and sudden respiratory symptoms point toward a large pulmonary embolism obstructing blood flow.'],
  ['Outside the gym', 'A patient with a penetrating injury near the sternum has equal breath sounds, distended neck veins, and falling blood pressure. Their pulse is rapid and weak.', 'obstructive', 'The injury and distended neck veins suggest tamponade. Fluid under pressure around the heart can prevent normal filling.'],
  ['Fever and confusion', 'An older adult with several days of painful urination develops fever and confusion. Their skin is warm and flushed, pulse is 124, and BP is 82/48.', 'distributive', 'Infection with hypotension and signs of poor perfusion suggests septic shock, a distributive mechanism.'],
  ['Reaction after lunch', 'Minutes after eating, a patient develops widespread hives, hoarseness, wheezing, and dizziness. BP is 76/46.', 'distributive', 'The rapid multisystem reaction suggests anaphylaxis. Loss of vascular tone and capillary leakage contribute to distributive shock.'],
  ['Weakness after a neck injury', 'After a high cervical injury, a patient has new weakness in all four limbs, warm dry skin, BP 78/46, and pulse 48. Breath sounds are equal, and the initial evaluation finds no evidence of major bleeding.', 'distributive', 'A high cord injury with hypotension and a slow pulse suggests neurogenic shock from loss of sympathetic tone. Continue considering occult bleeding in trauma.'],
  ['A normal-looking pressure', 'After a handlebar strike to the abdomen, BP is 108/88, pulse 132, RR 26. The patient is pale and clammy, with a rigid abdomen and equal breath sounds.', 'hypovolemic', 'The narrow pulse pressure, tachycardia, and abdominal injury suggest compensated blood loss despite the preserved systolic pressure.'],
  ['Dizzy after a shower', 'An older adult nearly faints. BP 84/60, pulse 112, RR 24. Lungs are clear. They take an anticoagulant and report dark, tarry stools since yesterday.', 'hypovolemic', 'Tarry stools and anticoagulant use point toward GI bleeding. The tachycardia and hypotension fit loss of circulating volume.'],
  ['Heat at the trailhead', 'A hiker has repeated vomiting and little fluid intake. BP 86/62, pulse 128, T 37.1°C. The mouth is dry, skin is cool, and lungs are clear.', 'hypovolemic', 'The fluid-loss history and dry mucous membranes favor volume depletion. Cool skin and low BP alone do not identify the shock type.'],
  ['A fast pulse at work', 'A patient is confused and clammy. BP 76/50, pulse 188, RR 28. The monitor shows sustained wide-complex tachycardia. Lungs are clear, with no reported fluid loss.', 'cardiogenic', 'The sustained arrhythmia impairs cardiac output. Clear lungs can still accompany shock from a primary rhythm problem.'],
  ['Chest pressure with low oxygen', 'An adult has chest pressure and sudden dyspnea. BP 82/56, pulse 122, SpO₂ 86%. Bilateral crackles are new, and the ECG shows new anterior ST elevation.', 'cardiogenic', 'New ischemic ECG changes plus bilateral congestion favor acute pump failure over a mechanical block in the pulmonary circulation.'],
  ['Breathless after a recent admission', 'Five days after an MI, a patient has abrupt breathlessness and cool skin. BP 78/52, pulse 124, SpO₂ 84%. There are diffuse crackles and a new loud murmur.', 'cardiogenic', 'A new murmur and pulmonary edema after MI suggest a mechanical complication of the heart itself, such as acute mitral regurgitation.'],
  ['Pressure drops during ventilation', 'During assisted ventilation after chest trauma, BP drops from 112/72 to 76/48 and pulse rises to 136. The bag is harder to squeeze, and left breath sounds disappear.', 'obstructive', 'Sudden ventilation resistance and unilateral breath-sound loss with falling BP suggest tension pneumothorax restricting venous return.'],
  ['Chest pain on the way home', 'A patient recently discharged after surgery has abrupt pleuritic chest pain. BP 80/52, pulse 134, SpO₂ 83%. Lungs are clear, and one calf is swollen.', 'obstructive', 'Sudden hypoxemia with clear lungs and unilateral calf swelling favors a large pulmonary embolism.'],
  ['A shallow wound', 'After a stab wound near the sternum, BP falls to 82/64, pulse is 132, and neck veins appear distended. Breath sounds are equal and external bleeding is scant.', 'obstructive', 'The wound location, high neck-vein pressure, and narrow pulse pressure favor tamponade. Equal breath sounds make a unilateral tension process less likely.'],
  ['Cold skin with a fever', 'An older adult with a draining wound becomes confused. BP 78/44, pulse 122, RR 30, T 39.4°C. Their legs are cool and mottled. There is no reported fluid loss.', 'distributive', 'The infection, fever, and new confusion favor septic shock. Cool, mottled skin can occur in sepsis.'],
  ['Lightheaded during an infusion', 'Minutes after an antibiotic infusion starts, a patient has wheezing, hoarseness, and cramping. BP 74/40, pulse 126. No rash is visible.', 'distributive', 'The rapid airway, breathing, and circulatory changes after exposure suggest anaphylaxis even without a rash.'],
  ['Hypotension after a dive', 'After a shallow-water dive, a patient cannot move their legs. BP 78/42, pulse 46, RR 20. Skin is warm and dry and breath sounds are equal.', 'distributive', 'Neurologic deficits with hypotension and a relatively slow pulse favor neurogenic shock. Continue evaluating for hidden bleeding.']
].map(([title, prompt, answer, explanation]) => ({title, prompt, answer, explanation}));

const shockMechanismQuestions = [
  ['Venous return falls because blood has left the circulation. The heart muscle can still contract. Which mechanism fits?', 'hypovolemic', 'Blood loss reduces the volume available to fill the heart.'],
  ['Severe diarrhea removes enough fluid that the ventricles have too little blood to eject. Which shock type fits?', 'hypovolemic', 'Loss of water and electrolytes can reduce circulating volume enough to cause shock.'],
  ['Blood collects in the abdomen after a solid-organ injury. Which shock mechanism does that blood loss cause?', 'hypovolemic', 'Blood in the abdomen is outside the circulation, leaving less volume to perfuse tissues.'],
  ['After a large myocardial infarction, weakened ventricular contraction reduces forward flow. Which type fits?', 'cardiogenic', 'Damaged heart muscle cannot generate adequate cardiac output.'],
  ['Complete heart block leaves the ventricular rate too slow to maintain perfusion. Which shock mechanism fits?', 'cardiogenic', 'A primary rhythm disturbance can reduce cardiac output enough to cause cardiogenic shock.'],
  ['The left ventricle ejects too little blood and pressure backs up into the lungs. Which shock type fits?', 'cardiogenic', 'The ventricle’s poor forward output causes hypoperfusion, while elevated filling pressure can cause pulmonary congestion.'],
  ['Fluid under pressure around the heart prevents the chambers from filling. Which type of shock fits?', 'obstructive', 'Cardiac tamponade restricts filling by compressing the heart from outside.'],
  ['Rising pressure in one side of the chest compresses major veins and limits blood returning to the heart. Which mechanism fits?', 'obstructive', 'A tension pneumothorax can create a mechanical barrier to venous return.'],
  ['A large clot blocks blood flow through the pulmonary arteries and reduces blood reaching the left heart. Which type fits?', 'obstructive', 'A large pulmonary embolism creates a mechanical obstruction between the right and left sides of the heart.'],
  ['An overwhelming response to infection makes blood vessels lose tone and dilate. Which shock mechanism does this describe?', 'distributive', 'In sepsis, widespread vasodilation can contribute to inadequate tissue perfusion.'],
  ['An immediate allergic reaction causes widespread vasodilation and capillary leakage. Which type fits?', 'distributive', 'Anaphylaxis can impair perfusion through both loss of vascular tone and fluid leakage.'],
  ['A high spinal cord injury interrupts sympathetic signals that normally maintain blood vessel tone. Which type fits?', 'distributive', 'Loss of sympathetic tone can dilate blood vessels and cause neurogenic shock.']
].map(([prompt, answer, explanation]) => ({prompt, answer, explanation}));

function shockStudy() {
  app.innerHTML = `
    <section class="shock-study">
      <div class="shock-toolbar">
        <h1>Types of shock</h1>
        <div class="shock-picker">
        <label for="shock-mode">Choose a brain game</label>
        <select id="shock-mode">
          <option value="pictures">Shock Picture Cards</option>
          <option value="identify">Identify the Shock</option>
          <option value="cases">Patient Scenarios</option>
        </select>
        </div>
      </div>
      <div id="shock-game" class="contentcard"></div>
    </section>`;
  const panel = app.querySelector('#shock-game');
  const picker = app.querySelector('#shock-mode');
  picker.onchange = () => {
    if (picker.value === 'pictures') shockPictures(panel);
    else if (picker.value === 'cases') shockRounds(panel, shockCases, 'Patient Scenarios');
    else shockRounds(panel, [...items.filter(item => /^shock-identify-[1-4]$/.test(item.id)).map(item => ({
      prompt: item.title,
      answer: SHOCK_PROFILES.find(profile => profile.name === item.options[item.correct]).id,
      explanation: item.body
    })), ...shockMechanismQuestions], 'Identify the Shock');
  };
  shockPictures(panel);
}

function shockPictures(panel) {
  const illustrations = [
    ['hypovolemic', 'Blood bag with a low fluid level'],
    ['cardiogenic', 'Heart with a small pulse trace'],
    ['distributive', 'Person surrounded by outward arrows'],
    ['obstructive', 'Lungs beside a vessel blocked by a clot']
  ];
  panel.innerHTML = `<h2>Shock Picture Cards</h2>
    <p>Name the shock type, then tap the picture to check your recall.</p>
    <div class="shock-picture-grid">${illustrations.map(([id, description]) =>
      `<button type="button" class="shock-picture-card" data-shock="${id}" aria-expanded="false" aria-controls="shock-card-detail">
        <img src="/diagrams/shock-${id}.webp" alt="${description}" width="420" height="548">
      </button>`
    ).join('')}</div><div id="shock-card-detail" role="region" aria-live="polite"></div>`;
  const detail = panel.querySelector('#shock-card-detail');
  const buttons = panel.querySelectorAll('[data-shock]');
  for (const button of buttons) {
    button.onclick = () => {
      const opening = button.getAttribute('aria-expanded') === 'false';
      for (const option of buttons) option.setAttribute('aria-expanded', String(opening && option === button));
      const profile = SHOCK_PROFILES.find(item => item.id === button.dataset.shock);
      detail.innerHTML = opening ? `<h3>${esc(profile.name)} · ${esc(profile.hook)}</h3>
        <div class="shock-card-sections">
          <section class="shock-card-section" data-current>
            <p>${esc(profile.mechanism)}</p><p><strong>Common causes</strong> ${esc(profile.causes)}</p>
          </section>
          <section class="shock-card-section"><p><strong>Findings</strong> ${esc(profile.signs)}</p></section>
          <section class="shock-card-section"><p>${esc(profile.distinction)}</p>
            <a href="${esc(profile.url)}" target="_blank" rel="noopener">Clinical reference ↗</a>
          </section>
        </div>
        <div class="shock-card-controls">
          <button type="button" data-card-section="0" aria-pressed="true">Overview</button>
          <button type="button" data-card-section="1" aria-pressed="false">Findings</button>
          <button type="button" data-card-section="2" aria-pressed="false">Study tip</button>
          <button type="button" class="shock-card-back">All cards</button>
        </div>` : '';
      if (!opening) return;
      const sections = detail.querySelectorAll('.shock-card-section');
      const tabs = detail.querySelectorAll('[data-card-section]');
      for (const tab of tabs) {
        tab.onclick = () => {
          for (const [index, section] of sections.entries()) {
            section.toggleAttribute('data-current', index === Number(tab.dataset.cardSection));
          }
          for (const option of tabs) option.setAttribute('aria-pressed', String(option === tab));
        };
      }
      detail.querySelector('.shock-card-back').onclick = () => {
        button.click();
        button.focus({preventScroll: true});
      };
    };
  }
}

function shockRounds(panel, questions, title) {
  let rounds = shuffle(questions);
  let index = 0;
  function renderRound() {
    const question = rounds[index];
    panel.innerHTML = `<div class="shock-round-heading"><h2 tabindex="-1">${esc(title)}</h2>
      <span class="tag">${index + 1} of ${rounds.length}</span></div>
      <div class="shock-round"><div class="shock-prompt">
        ${question.title ? `<h3>${esc(question.title)}</h3>` : ''}
        <p>${esc(question.prompt)}</p>
      </div><div class="shock-response">
      <div class="shock-answer-grid" aria-label="Which type of shock best fits?">${shuffle(SHOCK_PROFILES).map(profile =>
        `<button type="button" data-answer="${profile.id}">${esc(profile.name)}</button>`).join('')}</div>
      <p id="shock-feedback" role="status"></p>
      <button type="button" class="primary" id="shock-next" hidden>${index === rounds.length - 1 ? 'Replay' : 'Next'}</button></div></div>`;
    const answers = panel.querySelectorAll('[data-answer]');
    const next = panel.querySelector('#shock-next');
    for (const button of answers) {
      button.onclick = () => {
        const correct = button.dataset.answer === question.answer;
        for (const answer of answers) {
          answer.disabled = true;
          if (answer.dataset.answer === question.answer) answer.classList.add('med-right');
        }
        if (!correct) button.classList.add('med-wrong');
        const profile = SHOCK_PROFILES.find(item => item.id === question.answer);
        panel.querySelector('#shock-feedback').textContent =
          `${correct ? 'Correct.' : 'Best answer: ' + profile.name + '.'} ${question.explanation}`;
        next.hidden = false;
        next.focus({preventScroll: true});
      };
    }
    next.onclick = () => {
      index += 1;
      if (index === rounds.length) {
        const previous = rounds.at(-1);
        rounds = shuffle(questions);
        if (rounds[0] === previous) [rounds[0], rounds[1]] = [rounds[1], rounds[0]];
        index = 0;
      }
      renderRound();
      panel.querySelector('h2').focus({preventScroll: true});
    };
  }
  renderRound();
}
