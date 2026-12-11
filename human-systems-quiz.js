const SYSTEM_ANSWER_ALIASES = {
  musculoskeletal: ['musculo skeletal', 'muscular skeletal', 'muscular and skeletal', 'skeletal and muscular'],
  respiratory: ['pulmonary'],
  cardiovascular: ['circulatory', 'cardio vascular'],
  blood: ['hematologic', 'hematological', 'hematic'],
  lymphatic: ['lymph', 'lymphatic immune', 'lymphatic and immune'],
  nervous: ['neural'],
  digestive: ['gastrointestinal', 'gi', 'alimentary'],
  integumentary: ['skin'],
  endocrine: ['hormonal'],
  urinary: ['renal', 'urinary', 'renal urinary', 'urinary renal', 'renal and urinary', 'genitourinary'],
  'male-reproductive': ['male reproductive', 'reproductive male'],
  'female-reproductive': ['female reproductive', 'reproductive female']
};

function normalizeSystemAnswer(answer) {
  return answer.toLowerCase().replace(/[^a-z]+/g, ' ').trim().replace(/^(the|a|an) /, '')
    .replace(/\bsystems?\b/g, '').trim().replace(/\s+/g, ' ');
}

function humanSystemsQuiz() {
  let questions = [];
  let index = 0;
  let score = 0;
  const missed = [];
  app.innerHTML = `<section class="breath-study body-systems-study human-systems-quiz">
    <header class="breath-heading"><h1>Human Systems Quiz</h1><a href="#body-systems">Review Body Systems</a></header>
    <section class="contentcard body-systems-panel"></section>
  </section>`;
  const panel = app.querySelector('.body-systems-panel');

  function startRound() {
    questions = BODY_SYSTEMS.slice();
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    index = 0;
    score = 0;
    missed.length = 0;
    showQuestion();
  }

  function showResults() {
    panel.innerHTML = `<div class="systems-quiz-done">
      <h2 tabindex="-1">You got ${score} of ${questions.length} correct</h2>
      ${missed.length ? `<section class="systems-quiz-missed" aria-label="Missed questions">
        ${missed.length > 1 ? `<label>Missed questions <select aria-label="Choose a missed question">
          ${missed.map(({number}) => `<option>Question ${number}</option>`).join('')}
        </select></label>` : ''}
        <div class="systems-quiz-miss" aria-live="polite">
          <img alt="">
          <div><strong></strong><p class="systems-quiz-guess"></p></div>
        </div>
      </section>` : ''}
      <button type="button" class="primary">Play again</button>
    </div>`;
    if (missed.length) {
      const detail = panel.querySelector('.systems-quiz-miss');
      const picker = panel.querySelector('select');
      function showMiss(index) {
        const {number, id, name, guess} = missed[index];
        detail.querySelector('img').src = `/resources/body-systems/${id}.webp`;
        detail.querySelector('strong').textContent = `Question ${number} · ${name}`;
        detail.querySelector('.systems-quiz-guess').textContent = `You answered ${guess}.`;
      }
      showMiss(0);
      if (picker) picker.onchange = () => showMiss(picker.selectedIndex);
    }
    panel.querySelector('h2').focus({preventScroll: true});
    panel.querySelector('button').addEventListener('click', startRound);
  }

  function showQuestion() {
    const [id, name, structures] = questions[index];
    const accepted = [name, ...SYSTEM_ANSWER_ALIASES[id]].map(normalizeSystemAnswer);
    panel.innerHTML = `<p class="systems-quiz-progress">Question ${index + 1} of ${questions.length} · ${score} correct</p>
      <div class="body-system-card">
        <div class="systems-quiz-figure"><img src="/resources/body-systems/${id}.webp" alt="Anatomy illustration to identify"></div>
        <form class="systems-quiz-form">
          <h2 tabindex="-1">What system is this?</h2>
          <input type="text" aria-label="System name" placeholder="Type the system name" autocomplete="off" autocapitalize="none" spellcheck="false" required>
          <button class="primary" type="submit">Check answer</button>
          <button type="button" class="systems-quiz-hint" aria-expanded="false" aria-controls="systems-quiz-clue">Show structure hint</button>
          <p id="systems-quiz-clue" hidden>${structures}</p>
        </form>
      </div>`;
    const form = panel.querySelector('form');
    const hint = form.querySelector('.systems-quiz-hint');
    const input = form.querySelector('input');
    hint.addEventListener('click', () => {
      input.blur();
      const clue = form.querySelector('#systems-quiz-clue');
      clue.hidden = !clue.hidden;
      hint.setAttribute('aria-expanded', String(!clue.hidden));
      hint.textContent = clue.hidden ? 'Show structure hint' : 'Hide structure hint';
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!input.value.trim()) {
        input.focus();
        return;
      }
      const correct = accepted.includes(normalizeSystemAnswer(input.value));
      if (correct) score++;
      else missed.push({number: index + 1, id, name, guess: input.value.trim()});
      panel.querySelector('.systems-quiz-progress').textContent = `Question ${index + 1} of ${questions.length} · ${score} correct`;
      const result = document.createElement('div');
      result.className = `systems-quiz-feedback ${correct ? 'is-correct' : 'is-incorrect'}`;
      result.innerHTML = `<h2 tabindex="-1">${correct ? 'Correct' : 'Answer'} · ${name}</h2>
        <p>${structures}</p><button type="button" class="primary">${index + 1 === questions.length ? 'See results' : 'Next question →'}</button>`;
      form.replaceWith(result);
      result.querySelector('h2').focus({preventScroll: true});
      result.querySelector('button').addEventListener('click', () => {
        index++;
        if (index === questions.length) {
          showResults();
        } else {
          showQuestion();
          panel.querySelector('h2').focus({preventScroll: true});
        }
      });
    });
  }

  startRound();
}
