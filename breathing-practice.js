const BREATHING_CASES = [
  {
    story: 'A 22-year-old develops chest tightness and a dry cough after running in cold air. Similar episodes have happened before. No fever.',
    vitals: ['118/74', 116, 30, 93, '36.8'],
    sound: 'Diffuse expiratory wheezes with prolonged exhalation.',
    clip: [2, 0],
    choices: ['Asthma', 'COPD exacerbation', 'Pulmonary edema', 'Pneumonia'],
    why: 'Cold air and exercise triggered another episode of chest tightness. Diffuse expiratory wheezing and prolonged exhalation point to lower-airway narrowing.'
  },
  {
    story: 'A 67-year-old with years of daily productive cough has three days of more sputum and more breathlessness than usual.',
    vitals: ['142/82', 104, 28, 89, '37.2'],
    sound: 'Diffuse rhonchi that shift after coughing, with scattered wheezes.',
    clip: [3, 0],
    choices: ['COPD exacerbation (chronic bronchitis)', 'Asthma', 'Pulmonary embolism', 'Pulmonary edema'],
    why: 'The daily productive cough, increased sputum, and change from baseline favor a chronic bronchitis exacerbation. Rhonchi that shift with coughing suggest airway secretions.'
  },
  {
    story: 'A 70-year-old former smoker has years of worsening breathlessness on stairs and little daily sputum. You notice pursed-lip breathing.',
    vitals: ['128/76', 94, 24, 92, '36.7'],
    sound: 'Quiet breath sounds on both sides with a prolonged expiratory phase.',
    choices: ['COPD with emphysema', 'COPD with chronic bronchitis', 'Asthma', 'Spontaneous pneumothorax'],
    why: 'Progressive exertional dyspnea, little sputum, and bilateral quiet sounds with prolonged exhalation favor emphysema and air trapping.'
  },
  {
    story: 'A 76-year-old with heart failure wakes up gasping, feels worse lying flat, and has swollen ankles.',
    vitals: ['176/96', 112, 34, 86, '36.9'],
    sound: 'Fine crackles at both lung bases.',
    clip: [1, 0],
    choices: ['Pulmonary edema', 'Pneumonia', 'Asthma', 'Pulmonary embolism'],
    why: 'Crackles on both sides, trouble breathing when flat, and ankle swelling in a patient with heart failure favor fluid buildup in the lungs.'
  },
  {
    story: 'A 60-year-old has fever, chills, and four days of worsening productive cough. The right chest hurts with deep breaths.',
    vitals: ['112/70', 110, 29, 91, '39.0'],
    sound: 'Localized coarse crackles at the right base.',
    clip: [1, 1],
    choices: ['Pneumonia', 'Pulmonary edema', 'Acute asthma', 'Pulmonary embolism'],
    why: 'Fever, several days of productive cough, and crackles concentrated in one area support a lung infection.'
  },
  {
    story: 'A 24-year-old develops sudden sharp left chest pain and shortness of breath while sitting. No injury or fever.',
    vitals: ['118/74', 108, 28, 92, '36.8'],
    sound: 'Breath sounds markedly quieter on the left.',
    choices: ['Spontaneous pneumothorax', 'Pulmonary embolism', 'Asthma', 'Pulmonary edema'],
    why: 'Sudden one-sided pain with markedly reduced sounds on that same side suggests air in the pleural space and partial lung collapse.'
  },
  {
    story: 'A 51-year-old develops sudden shortness of breath and pain with inspiration one week after knee surgery. One calf is swollen.',
    vitals: ['110/72', 124, 32, 89, '37.0'],
    sound: 'Clear and equal bilaterally.',
    clip: [0, 0],
    choices: ['Pulmonary embolism', 'Spontaneous pneumothorax', 'Pneumonia', 'Hyperventilation syndrome'],
    why: 'Recent surgery and one swollen calf suggest a possible clot. Sudden dyspnea, tachycardia, and low oxygen saturation can occur with clear lung sounds.'
  },
  {
    story: 'A 2-year-old wakes with a hoarse voice and a barking cough after two days of runny nose. The child swallows normally.',
    vitals: ['96/60', 126, 32, 96, '37.9'],
    sound: 'Inspiratory stridor, louder when upset.',
    clip: [4, 0],
    choices: ['Croup', 'Epiglottitis', 'Bronchiolitis', 'Asthma'],
    why: 'A barking cough and hoarseness after cold symptoms, with normal swallowing, favor croup. Stridor localizes the sound to the upper airway.'
  },
  {
    story: 'A 7-year-old with a high fever sits leaning forward, drooling and refusing to swallow. Their voice is muffled.',
    vitals: ['102/66', 138, 32, 94, '39.6'],
    sound: 'Harsh inspiratory stridor at rest.',
    clip: [4, 0],
    choices: ['Epiglottitis', 'Croup', 'Asthma', 'Bronchiolitis'],
    why: 'Drooling, difficulty swallowing, high fever, and tripod positioning favor epiglottitis over croup, even though both can cause stridor.'
  },
  {
    story: 'A 7-month-old with three days of runny nose now has retractions and tires during feeds. No sudden choking episode.',
    vitals: ['88/54', 156, 58, 91, '38.0'],
    sound: 'Diffuse wheezes and fine crackles.',
    clip: [2, 0],
    choices: ['Bronchiolitis', 'Croup', 'Epiglottitis', 'Pulmonary embolism'],
    why: 'An infant with a cold followed by feeding difficulty, fast breathing, and diffuse lower-airway sounds fits bronchiolitis.'
  },
  {
    story: 'A 20-year-old breathes rapidly after a fright. Both hands and the area around their mouth tingle. They report no chest pain or clot risk factors.',
    vitals: ['124/76', 102, 34, 99, '36.9'],
    sound: 'Clear and equal bilaterally.',
    clip: [0, 0],
    choices: ['Hyperventilation syndrome', 'Pulmonary embolism', 'Asthma', 'Pneumonia'],
    why: 'Tingling with overbreathing and preserved oxygen saturation fits this scenario. In real assessment, consider medical causes before attributing rapid breathing to anxiety.'
  },
  {
    story: 'A 19-year-old has had a daily thick cough since childhood, frequent lung infections, and trouble gaining weight despite a good appetite.',
    vitals: ['108/68', 98, 24, 94, '37.1'],
    sound: 'Scattered rhonchi and coarse crackles.',
    clip: [3, 0],
    choices: ['Cystic fibrosis', 'Asthma', 'Viral respiratory infection', 'Pulmonary edema'],
    why: 'Thick mucus, recurrent infections since childhood, and poor weight gain favor cystic fibrosis. The breath sounds support secretions but are shared by other conditions.'
  },
  {
    story: 'A 30-year-old has two days of sore throat, runny nose, dry cough, chills, and body aches. No chest pain or trouble breathing.',
    vitals: ['116/74', 92, 16, 98, '38.2'],
    sound: 'Clear and equal bilaterally.',
    clip: [0, 0],
    choices: ['Viral respiratory infection', 'Bacterial pneumonia', 'Asthma', 'Pulmonary edema'],
    why: 'The upper-airway symptoms and body aches fit a viral illness. Clear lungs, a normal breathing rate, and preserved oxygen saturation support this case pattern.'
  }
];

function shuffleBreathingPractice(values) {
  const shuffled = values.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const other = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[other]] = [shuffled[other], shuffled[i]];
  }
  return shuffled;
}

function breathingPractice() {
  let deck = shuffleBreathingPractice(BREATHING_CASES);
  let index = 0;
  app.innerHTML = `<section class="breath-study breath-game">
    <header class="breath-heading"><h1>Breathing Practice</h1><a href="#breathing-sounds">Sounds</a><a href="#breathing-conditions">Conditions</a></header>
    <div class="contentcard breath-game-panel"></div>
  </section>`;
  const panel = app.querySelector('.breath-game-panel');

  function showCase(focusHeading = false) {
    panel.classList.remove('has-breath-result');
    const current = deck[index];
    const [bp, pulse, rr, oxygen, temp] = current.vitals;
    const sample = current.clip && BREATHING_SOUNDS[current.clip[0]].clips[current.clip[1]];
    panel.innerHTML = `<section class="breath-game-patient">
      <h2 tabindex="-1">Patient ${index + 1} of ${deck.length}</h2>
      <p>${current.story}</p>
      <dl class="breath-vitals">${[['BP', bp], ['Pulse', pulse], ['RR', rr], ['SpO₂', oxygen + '%'], ['Temp', temp + ' °C']].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <p><strong>Lung sounds</strong> ${current.sound} ${sample ? `<a href="https://www.youtube.com/watch?v=${sample[1]}" target="_blank" rel="noopener" aria-label="Listen to an example lung sound on YouTube">Hear example ↗</a>` : ''}</p>
    </section>
    <section class="breath-game-answer">
      <h2>Which condition fits best?</h2>
      <div class="breath-game-options">${shuffleBreathingPractice(current.choices).map(choice => `<button type="button">${choice}</button>`).join('')}</div>
    </section>`;
    const answer = panel.querySelector('.breath-game-answer');

    function grade(choice) {
      panel.classList.add('has-breath-result');
      const correct = current.choices[0];
      answer.innerHTML = `<div class="breath-game-result ${choice === correct ? 'is-correct' : 'is-incorrect'}">
        <h2 tabindex="-1">${choice === correct ? 'Correct' : 'Best fit'} · ${correct}</h2>
        ${choice === correct ? '' : `<p>Your answer was ${choice}.</p>`}
        <p>${current.why}</p>
      </div>
      <button type="button" class="primary breath-game-next">${index + 1 === deck.length ? 'Shuffle and replay' : 'Next patient →'}</button>`;
      answer.querySelector('h2').focus({preventScroll: true});
      answer.querySelector('button').addEventListener('click', () => {
        index++;
        if (index === deck.length) {
          const last = deck.at(-1);
          deck = shuffleBreathingPractice(BREATHING_CASES);
          if (deck[0] === last) deck.push(deck.shift());
          index = 0;
        }
        showCase(true);
      });
    }

    answer.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', () => grade(button.textContent));
    });
    if (focusHeading) panel.querySelector('.breath-game-patient h2').focus({preventScroll: true});
  }

  showCase();
}
