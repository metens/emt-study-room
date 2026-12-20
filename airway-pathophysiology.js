'use strict';

const AIRWAY_PATHOPHYSIOLOGY_QUESTIONS = [
  ['A drowsy patient makes a low-pitched snoring sound with each breath. What is most likely narrowing the airway?', ['Relaxed tongue or pharyngeal tissue','Fluid in the mouth','Lower-airway bronchospasm'], 'Reduced muscle tone lets the tongue and other soft tissue fall back.'],
  ['You hear wet gurgling and see vomit in the mouth. What should you use to clear the fluid?', ['Suction','An oral airway alone','Abdominal thrusts'], 'Suction clears liquid and allows oxygenation or ventilation to resume promptly.'],
  ['A patient makes a high-pitched sound mainly during inspiration. Which finding does this describe?', ['Stridor','Snoring','Crackles'], 'Stridor suggests narrowing in the upper airway.'],
  ['An unresponsive patient fell from a ladder. Which maneuver should you try first to open the airway?', ['Jaw thrust without head extension','Head tilt–chin lift','Blind finger sweep'], 'Start with jaw thrust when cervical injury is suspected. If that fails to open the airway, use head tilt–chin lift.'],
  ['An unresponsive patient has no gag reflex and needs an adjunct to keep the tongue off the back of the throat. Which device fits this scenario?', ['Oropharyngeal airway','Rigid suction tip','Nasal cannula'], 'An oropharyngeal airway helps hold soft tissue away from the posterior pharynx in a patient without a gag reflex.'],
  ['A patient with reduced responsiveness still has a gag reflex and has no evidence of facial or skull-base trauma. Which adjunct may be better tolerated?', ['Nasopharyngeal airway','Oropharyngeal airway','Rigid suction tip'], 'A nasopharyngeal airway is usually better tolerated with an intact gag reflex.'],
  ['During oral suctioning, when should you apply suction?', ['While withdrawing the tip','While inserting the tip','Continuously between attempts'], 'Position the tip first, then apply suction on withdrawal and keep the pass brief.'],
  ['An adult who choked on food can still speak and cough forcefully. What is the appropriate first response?', ['Encourage coughing and monitor closely','Start abdominal thrusts immediately','Sweep the mouth with a finger'], 'An effective cough may clear a partial obstruction. Watch for worsening.'],
  ['Which finding most strongly suggests a choking patient has progressed to severe obstruction?', ['Cannot speak and has a weak or absent cough','Speaks clearly between forceful coughs','Has a strong cough and normal color'], 'Loss of speech and an ineffective cough suggest little air is moving.'],
  ['A patient with a facial injury is speaking now, but swelling and bleeding are increasing. What should you do next?', ['Reassess patency frequently and prepare to manage deterioration','Assume the airway will stay open','Wait until the patient stops breathing to reassess'], 'A patent airway can deteriorate as bleeding, swelling or level of consciousness changes.']
];

function airwayPathophysiologyStudy(practice) {
  if (!practice) {
    app.innerHTML = `<section class="anatomy-study-hub path-hub">
      <h1>Airway Pathophysiology</h1>
      <div class="path-row">
        <a class="button primary" href="#airway-pathophysiology-practice">Start practice</a>
        <a class="button" href="#course-airway-pathophysiology-deck">Review slides</a>
      </div>
      <section class="chapter-summary">
        <h2>Chapter summary</h2>
        <p><strong>Recognize obstruction.</strong> Foreign material, fluid, swelling and loss of muscle tone can obstruct the upper airway. Snoring suggests relaxed soft tissue, gurgling suggests fluid, and stridor suggests upper-airway narrowing. Wheezing usually reflects narrowing lower in the airways.</p>
        <p><strong>Assess and reassess.</strong> Listen for speech and airway sounds, observe chest movement and check for airflow. Bleeding, swelling and declining responsiveness can compromise an airway that is currently open.</p>
        <p><strong>Open and maintain the airway.</strong> Use head tilt–chin lift when cervical injury is not suspected. With suspected cervical injury, start with jaw thrust. If that fails, open the airway with head tilt–chin lift. An OPA is for a patient without a gag reflex. An NPA may be tolerated with an intact gag reflex, subject to contraindications and local protocol.</p>
        <p><strong>Clear fluid or solid material.</strong> Use brief suction passes on withdrawal to clear fluid, then resume oxygenation or ventilation promptly. An effective cough should be encouraged and monitored. For severe choking, use current age-specific BLS guidance. Remove only visible foreign objects during airway checks.</p>
        <p><a href="https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support/" target="_blank" rel="noopener">Current AHA adult BLS guidance</a></p>
      </section>
    </section>`;
    return;
  }

  let index = 0;
  let correct = 0;
  const deck = AIRWAY_PATHOPHYSIOLOGY_QUESTIONS.map(([prompt, answers, explanation]) => ({
    prompt, answer: answers[0], options: shuffle(answers.slice()), explanation
  }));

  function showQuestion() {
    const question = deck[index];
    app.innerHTML = `<section class="path-study">
      <header><h1>Airway Pathophysiology Practice</h1><a href="#airway-pathophysiology">← Chapter summary</a></header>
      <section class="contentcard path-panel">
        ${question ? `<div class="path-question">
          <strong>Question ${index + 1} of ${deck.length}</strong>
          <h2 tabindex="-1">${esc(question.prompt)}</h2>
          <div class="path-row">${question.options.map((option, i) => `<button type="button" data-option="${i}">${esc(option)}</button>`).join('')}</div>
          <p role="status"></p>
          <button class="primary" type="button" data-next hidden>${index + 1 === deck.length ? 'See results' : 'Next question →'}</button>
        </div>` : `<h2 tabindex="-1">${correct} of ${deck.length} correct</h2><button type="button" class="primary" data-restart>Try again</button>`}
      </section>
    </section>`;
    if (index) app.querySelector('h2').focus({preventScroll:true});
    if (!question) {
      app.querySelector('[data-restart]').onclick = () => airwayPathophysiologyStudy(true);
      return;
    }

    const choices = [...app.querySelectorAll('[data-option]')];
    const next = app.querySelector('[data-next]');
    for (const button of choices) {
      button.onclick = () => {
        const selected = question.options[Number(button.dataset.option)];
        const isCorrect = selected === question.answer;
        if (isCorrect) {
          correct++;
          button.dataset.result = 'correct';
        }
        for (const choice of choices) choice.disabled = true;
        app.querySelector('[role="status"]').textContent = isCorrect
          ? 'Correct. ' + question.explanation
          : 'Correct answer: ' + question.answer + '. ' + question.explanation;
        next.hidden = false;
        next.focus({preventScroll:true});
      };
    }
    next.onclick = () => { index++; showQuestion(); };
  }

  showQuestion();
}
