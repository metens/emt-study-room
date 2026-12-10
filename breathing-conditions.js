const BREATHING_CONDITIONS = [
  ['COPD', 'Persistent airflow limitation',
    'Chronic airway and lung damage limits airflow, especially during exhalation. Chronic bronchitis and emphysema can overlap.',
    'Progressive exertional breathlessness, chronic cough, prolonged exhalation, and sometimes wheezing.',
    'Ask what breathing, cough, and sputum are normally like. An exacerbation is a change from baseline.'],
  ['COPD: Chronic bronchitis', 'Inflamed airways and excess mucus',
    'Long-term airway inflammation increases mucus production and narrows the airways.',
    'Long-standing productive cough, wheezes or rhonchi, and breathlessness.',
    'A chronic productive cough points toward chronic bronchitis. New fever or a change in sputum warrants considering infection.'],
  ['COPD: Emphysema', 'Loss of alveolar walls and elastic recoil',
    'Damaged alveolar walls reduce gas-exchange surface and allow air trapping during exhalation.',
    'Progressive breathlessness, prolonged exhalation, quieter breath sounds, and sometimes pursed-lip breathing.',
    'Think air trapping and increasing exertional breathlessness. Emphysema and chronic bronchitis can coexist.'],
  ['Asthma', 'Episodic narrowing of the lower airways',
    'Bronchospasm, swelling, and mucus cause variable airflow obstruction.',
    'Episodic chest tightness, cough, prolonged exhalation, and often expiratory wheezing. Exercise, infection, or allergens can trigger symptoms.',
    'A very quiet chest with obvious breathing effort can indicate severely reduced airflow.'],
  ['Pulmonary edema', 'Fluid in the lung tissue and alveoli',
    'Fluid impairs gas exchange. Acute heart failure is a common cause.',
    'Breathlessness worse when lying flat, often with bilateral crackles. Pink frothy sputum can occur.',
    'Orthopnea and a history of heart failure help distinguish it from other causes of crackles.'],
  ['Pneumonia', 'Infection in the lung',
    'Inflammation and fluid can fill alveoli and interfere with gas exchange.',
    'Cough, fever, breathlessness, and sometimes focal crackles or pain with a deep breath.',
    'Fever and a cough developing over days support infection. Older adults may have few typical symptoms.'],
  ['Spontaneous pneumothorax', 'Air in the pleural space',
    'Air collects between the lung and chest wall without trauma and the lung can partially or completely collapse.',
    'Sudden one-sided sharp chest pain and breathlessness. Breath sounds may be reduced on one side.',
    'Compare both sides. A small pneumothorax can have near-normal breath sounds.'],
  ['Pulmonary embolism', 'Blocked pulmonary blood flow',
    'A clot, often from a deep vein in the leg, blocks blood flow through part of the lung.',
    'Sudden breathlessness, rapid breathing, rapid pulse, or sharp pain with inspiration. Lung sounds can be clear.',
    'Look for recent surgery, immobility, prior clots, or unilateral leg swelling.'],
  ['Hyperventilation syndrome', 'Overbreathing lowers carbon dioxide',
    'Ventilation exceeds the body’s needs, lowering carbon dioxide. Anxiety can be a trigger.',
    'Rapid breathing, dizziness, tingling around the mouth or fingers, and sometimes hand spasms.',
    'Consider medical causes of fast breathing before attributing symptoms to anxiety.'],
  ['Epiglottitis', 'Swelling above the vocal cords',
    'Inflammation of the epiglottis and nearby tissues can rapidly threaten the upper airway.',
    'Severe sore throat, painful swallowing, drooling, muffled voice, tripod positioning, or stridor.',
    'Drooling and difficulty swallowing with a very ill appearance are key clues.'],
  ['Croup', 'Usually viral swelling below the vocal cords',
    'Upper-airway swelling in young children causes turbulent airflow during inspiration.',
    'Barking cough, hoarse voice, and inspiratory stridor, often after cold symptoms.',
    'Listen for a barking cough. Stridor at rest suggests more significant obstruction.'],
  ['Bronchiolitis', 'Viral inflammation in small airways',
    'Swelling and mucus narrow the bronchioles, most often in infants and young children.',
    'Runny nose followed by cough, rapid breathing, wheezing or crackles, retractions, and difficulty feeding.',
    'An infant with cold symptoms and lower-airway findings fits this pattern.'],
  ['Cystic fibrosis', 'Inherited disorder that causes thick secretions',
    'Sticky mucus can clog airways and contribute to repeated respiratory infections.',
    'Chronic productive cough, recurrent lung infections, and sometimes wheezing.',
    'Ask what has changed from the patient’s usual cough, secretions, and breathing.'],
  ['Viral respiratory infections', 'Viral illness affecting the respiratory tract',
    'A respiratory virus can affect the upper or lower airways and can worsen underlying asthma or COPD.',
    'Cough, sore throat, runny nose, fatigue, and sometimes fever, chills, or body aches.',
    'Ask about symptom onset and exposures. Increased work of breathing can signal a complication.']
];

function breathingConditionsStudy() {
  app.innerHTML = `<section class="breath-study conditions-study">
    <header class="breath-heading">
      <h1>Breathing Conditions</h1>
      <a href="#breathing-sounds">Breathing Sounds →</a>
    </header>
    <section class="contentcard conditions-panel">
      <div class="conditions-controls">
        <label for="condition-picker">Choose a condition</label>
        <select id="condition-picker" aria-label="Choose a condition">${BREATHING_CONDITIONS.map(([name], index) => `<option value="${index}">${name}</option>`).join('')}</select>
      </div>
      <article class="condition-card" aria-live="polite"></article>
      <div class="conditions-actions">
        <button type="button" id="condition-prev">← Previous</button>
        <span id="condition-position"></span>
        <button type="button" id="condition-next">Next →</button>
      </div>
    </section>
  </section>`;
  const picker = app.querySelector('#condition-picker');
  const card = app.querySelector('.condition-card');
  const position = app.querySelector('#condition-position');

  function showCondition() {
    const index = Number(picker.value);
    const [name, cue, mechanism, findings, distinction] = BREATHING_CONDITIONS[index];
    card.innerHTML = `<header><h2>${name}</h2><p>${cue}</p></header>
      <dl><div><dt>What happens</dt><dd>${mechanism}</dd></div>
      <div><dt>What you may find</dt><dd>${findings}</dd></div>
      <div><dt>Clue to remember</dt><dd>${distinction}</dd></div></dl>`;
    position.textContent = `${index + 1} of ${BREATHING_CONDITIONS.length}`;
  }

  function stepCondition(step) {
    picker.selectedIndex = (picker.selectedIndex + step + BREATHING_CONDITIONS.length) % BREATHING_CONDITIONS.length;
    showCondition();
  }

  picker.addEventListener('change', showCondition);
  app.querySelector('#condition-prev').addEventListener('click', () => stepCondition(-1));
  app.querySelector('#condition-next').addEventListener('click', () => stepCondition(1));
  showCondition();
}
