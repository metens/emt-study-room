const BODY_SYSTEMS = [
  ['musculoskeletal', 'Musculoskeletal', 'Bones, joints, skeletal muscles', 'Bones support and protect the body, store minerals, and house marrow that forms blood cells. Muscles pull on bones across joints to produce movement.', 'skeleton', 'Skeletal labeling practice'],
  ['respiratory', 'Respiratory', 'Nasal cavity, pharynx, larynx, trachea, bronchi, lungs', 'Moves air to the alveoli, where oxygen enters the blood and carbon dioxide leaves it.', 'respiratory', 'Respiratory labeling practice'],
  ['cardiovascular', 'Cardiovascular', 'Heart, arteries, veins, capillaries', 'The heart pumps blood through vessels to deliver oxygen and nutrients and carry away carbon dioxide and other wastes.', 'organs', 'Heart labeling practice'],
  ['blood', 'Blood', 'Plasma, red blood cells, white blood cells, platelets', 'Plasma carries dissolved materials, red cells carry oxygen, white cells defend against infection, and platelets help form clots.'],
  ['lymphatic', 'Lymphatic', 'Tonsils and adenoids, thymus, spleen, lymph nodes, lymphatic vessels', 'Returns excess tissue fluid to the bloodstream and helps the immune system detect and respond to pathogens.'],
  ['nervous', 'Nervous', 'Brain, spinal cord, peripheral nerves', 'Receives sensory input, processes information, and coordinates voluntary and involuntary responses.'],
  ['digestive', 'Digestive', 'Oral cavity, pharynx, esophagus, stomach, small intestine, large intestine (including the colon), liver, gallbladder, pancreas', 'Breaks down food, absorbs nutrients and water, and eliminates undigested material.', 'anatomy-physiology', 'Body diagram practice'],
  ['integumentary', 'Integumentary', 'Skin, hair, nails, sweat glands', 'Forms a protective barrier. Sweating and changes in skin blood flow help regulate body temperature.'],
  ['endocrine', 'Endocrine', 'Pituitary, pineal, thyroid, parathyroids, thymus, adrenals, pancreas, testes, ovaries', 'Hormones help regulate metabolism, growth, blood glucose, stress responses, and reproduction.'],
  ['urinary', 'Renal / Urinary', 'Kidneys, ureters, urinary bladder, urethra', 'The kidneys filter blood and form urine while regulating water and electrolytes. The urinary tract carries, stores, and releases urine.'],
  ['male-reproductive', 'Male reproductive', 'Testes, epididymis, vas deferens, penis, seminal vesicles, prostate', 'Produces sperm and reproductive hormones. The ducts and accessory glands help mature, transport, and deliver sperm in semen.'],
  ['female-reproductive', 'Female reproductive', 'Ovaries, fallopian tubes (oviducts), uterus, vagina, vulva, breasts', 'Produces eggs and reproductive hormones. The uterus supports pregnancy, and the breasts can produce milk after birth.']
];

function anatomyStudyOverview() {
  app.innerHTML = `<section class="anatomy-study-hub path-hub">
    <h1>Anatomy &amp; Physiology</h1>
    <div class="chapter-tabs">
      <button aria-pressed="true" onclick="chooseChapterTab(this)">Summary</button>
      <button aria-pressed="false" onclick="chooseChapterTab(this)">Lessons &amp; practice</button>
    </div>
    <section class="chapter-summary">
      <header><h2>Chapter 6 summary</h2><a href="#course-anatomy-deck">Review 25 slides →</a></header>
      <p>Anatomy describes body structure. Physiology explains how those structures work together.</p>
      <p><strong>Air and blood.</strong> The diaphragm draws air into the lungs. Oxygen crosses from alveoli into blood and binds to hemoglobin. The heart pumps oxygenated blood to tissues. Blood carries carbon dioxide back to the lungs.</p>
      <p><strong>Support and protection.</strong> Bones protect organs and give muscles leverage. Skin limits fluid loss and helps control temperature. The lymphatic system returns excess tissue fluid to the blood and supports immunity.</p>
      <p><strong>Control and balance.</strong> Nerves and hormones coordinate organ activity. The digestive system supplies nutrients, and the kidneys remove waste while regulating water and electrolytes.</p>
    </section>
    <div class="anatomy-study-groups">
      <section class="contentcard">
        <h2>Fill-in-the-blank diagrams</h2>
        <ul>
          <li><a href="#anatomy-physiology">Body diagrams</a><p>Body positions, directional terms and landmarks, planes, regions, midline and laterality, and abdominal organs and quadrants. The diagram picker also has 18 body system label drills.</p></li>
          <li><a href="#skeleton">Skeletal system</a></li>
          <li><a href="#organs">Heart &amp; airway anatomy</a></li>
          <li><a href="#respiratory">Respiratory diagrams</a></li>
          <li><a href="#summaries" onclick="selectBodySystemSummary(0)">Body Systems fill-in-the-blank practice</a></li>
        </ul>
      </section>
      <section class="contentcard">
        <h2>Learning modules</h2>
        <ul><li><a href="#body-systems">Body Systems</a><p>Study the structures and functions of each system with illustrated cards.</p></li><li><a href="#human-systems-quiz">Human Systems Quiz</a><p>Identify each system from its illustration.</p></li></ul>
      </section>
    </div>
  </section>`;
}

function bodySystemsStudy() {
  app.innerHTML = `<section class="breath-study body-systems-study body-systems-lessons">
    <header class="breath-heading"><h1>Body Systems</h1><a href="#human-systems-quiz">Take the quiz →</a><a href="#anatomy-study">Anatomy &amp; Physiology</a></header>
    <section class="contentcard body-systems-panel">
      <label for="body-system-picker"><span>Choose a system</span> <select id="body-system-picker" aria-label="Choose a system">${BODY_SYSTEMS.map(([id, name]) => `<option value="${id}">${name}</option>`).join('')}</select></label>
      <article class="body-system-card" aria-live="polite"></article>
      <div class="body-system-actions"><button type="button" id="body-system-prev">← Previous</button><span></span><button type="button" id="body-system-next">Next →</button></div>
    </section>
  </section>`;

  const picker = app.querySelector('#body-system-picker');
  const card = app.querySelector('.body-system-card');
  const position = app.querySelector('.body-system-actions span');

  function showSystem(saved = {}) {
    const [id, name, structures, functions, route, practice] = BODY_SYSTEMS[picker.selectedIndex];
    card.innerHTML = `<div class="body-lesson-figure"><img src="/resources/body-systems/${id}.webp" alt="${name} anatomy illustration"></div>
      <div><h2>${name}</h2><dl class="body-lesson-overview"><dt>Structures</dt><dd>${structures}</dd><dt>Functions</dt><dd>${functions}</dd></dl>
      <details class="body-system-notes"><summary>Study details</summary><ul>
        ${BODY_SYSTEM_DETAILS[id].map(([before, answer, after]) => `<li>${esc(before)}<strong>${esc(answer)}</strong>${esc(after)}</li>`).join('')}
      </ul><div class="body-note-pager">
        <p aria-live="polite"></p>
        <div class="body-system-actions"><button type="button" data-note-step="-1">← Prev</button><span></span><button type="button" data-note-step="1">Next →</button></div>
      </div></details>
      <div class="body-lesson-links"><p><a href="#summaries" onclick="selectBodySystemSummary(${picker.selectedIndex})">Fill-in-the-blank practice →</a></p>
      ${route ? `<a href="#${route}">${practice} →</a>` : ''}</div></div>`;
    const notes = BODY_SYSTEM_DETAILS[id];
    const pager = card.querySelector('.body-note-pager');
    const details = card.querySelector('.body-system-notes');
    details.open = saved.detailsOpen === true;
    let noteIndex = Number.isInteger(saved.noteIndex) && notes[saved.noteIndex] ? saved.noteIndex : 0;

    function showNote() {
      const [before, answer, after] = notes[noteIndex];
      pager.querySelector('p').innerHTML = `${esc(before)}<strong>${esc(answer)}</strong>${esc(after)}`;
      pager.querySelector('span').textContent = `${noteIndex + 1}/${notes.length}`;
      pager.querySelector('[data-note-step="-1"]').disabled = noteIndex === 0;
      pager.querySelector('[data-note-step="1"]').disabled = noteIndex === notes.length - 1;
    }

    pager.querySelectorAll('[data-note-step]').forEach(button => {
      button.onclick = () => {
        noteIndex += Number(button.dataset.noteStep);
        showNote();
      };
    });
    for (const link of card.querySelectorAll('.body-lesson-links a')) {
      link.addEventListener('click', () => {
        history.replaceState({
          ...history.state,
          bodySystemLesson: {id, detailsOpen: details.open, noteIndex}
        }, '', `#body-systems/${id}`);
      });
    }
    showNote();
    position.textContent = `${picker.selectedIndex + 1} of ${BODY_SYSTEMS.length}`;
  }

  function stepSystem(step) {
    picker.selectedIndex = (picker.selectedIndex + step + BODY_SYSTEMS.length) % BODY_SYSTEMS.length;
    showSystem();
  }

  picker.addEventListener('change', () => showSystem());
  app.querySelector('#body-system-prev').addEventListener('click', () => stepSystem(-1));
  app.querySelector('#body-system-next').addEventListener('click', () => stepSystem(1));
  const linkedSystem = location.hash.slice('#body-systems/'.length);
  const saved = history.state?.bodySystemLesson;
  if (BODY_SYSTEMS.some(([id]) => id === linkedSystem)) picker.value = linkedSystem;
  showSystem(saved?.id === linkedSystem ? saved : undefined);
}
