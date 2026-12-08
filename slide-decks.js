'use strict';

const SECONDARY_EMBED = 'https://docs.google.com/presentation/d/e/2PACX-1vSnLYk9RG-VfW7VEC8zApk_f_VOQUi62G0TtTUJoRFq17qm4-HSYxRKXUqTnHJjwA/embed?start=false&loop=false&delayms=3000';

const SLIDE_DECKS = {
  'airway-deck-view': {
    title: 'Airway, Respiration & Ventilation',
    study: 'airway-slides',
    original: '/resources/airway-management-respiration-ventilation.pptx',
    originalLabel: 'Download PowerPoint',
    slides: AIRWAY_DECK_SLIDES.map(([title, note], i) =>
      ({title, note, image: '/diagrams/airway-slide-' + (i+1) + '.jpg'}))
  },
  'medical-deck-view': {
    title: 'Medical Assessment',
    study: 'medical',
    original: 'https://chatgpt.com/api/library/files/libfile_fa04b2f03c2481919883f911443fdb45/download',
    originalLabel: 'Original PDF',
    slides: MEDICAL_SLIDES.map(([title, note]) => ({title, note}))
  },
  'respiratory-deck-view': {
    title: 'Respiratory Emergencies',
    study: 'respiratory-emergencies',
    original: '/resources/respiratory-emergencies.pptx',
    originalViewer: 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(location.origin + '/resources/respiratory-emergencies.pptx'),
    originalLabel: 'Download PowerPoint',
    slides: RESP_EMERGENCY_SLIDES.map(({title, note}) => ({title, note}))
  },
  'secondary-deck-view': {
    title: 'Secondary Assessment',
    study: 'secondary-assessment',
    original: SECONDARY_EMBED,
    originalLabel: 'Open original slides',
    embed: SECONDARY_EMBED
  }
};

const slidePositions = new Map();

function slideDeckView(key) {
  const deck = SLIDE_DECKS[key];
  const slides = deck.slides;
  app.innerHTML = `<section class="anatomy-compact slide-deck-view" data-deck="${key}">
    <header class="anatomy-toolbar">
      <h1>${esc(deck.title)}</h1>
      <div class="anatomy-actions">
        <button type="button" onclick="navigate('${deck.study}')">Study materials</button>
        ${deck.originalViewer?'<button type="button" id="deck-original-toggle" aria-pressed="false" onclick="toggleOriginalSlideDeck()">Original slides</button>':''}
        <a class="button" href="${esc(deck.original)}" ${deck.original.endsWith('.pptx')?'download':'target="_blank" rel="noopener"'}>${esc(deck.originalLabel)}</a>
      </div>
    </header>
    <div class="slide-deck-stage">${deck.embed?`<iframe src="${esc(deck.embed)}" title="${esc(deck.title)} slides" allowfullscreen></iframe>`:''}</div>
    ${slides?`<div class="slide-deck-controls">
      <button type="button" id="deck-prev" onclick="moveStudySlide(-1)">← Previous</button>
      <select id="deck-jump" aria-label="Choose slide" onchange="showStudySlide(Number(this.value))">
        ${slides.map(({title}, i)=>`<option value="${i}">${i+1}. ${esc(title)}</option>`).join('')}
      </select>
      <span id="deck-counter" aria-live="polite"></span>
      <button type="button" id="deck-next" onclick="moveStudySlide(1)">Next →</button>
    </div>`:''}
  </section>`;
  if (slides) showStudySlide(slidePositions.get(key) ?? 0);
}

function showStudySlide(index) {
  const viewer = app.querySelector('.slide-deck-view');
  if (!viewer) return;
  const key = viewer.dataset.deck;
  const slides = SLIDE_DECKS[key].slides;
  if (!Number.isInteger(index) || !slides?.[index]) return;
  slidePositions.set(key, index);
  const {title, note, image} = slides[index];
  viewer.querySelector('.slide-deck-stage').innerHTML = image
    ? `<img src="${image}" alt="${esc(title)}. ${esc(note)}">`
    : `<article class="slide-deck-text"><h2>${esc(title)}</h2><p>${esc(note)}</p></article>`;
  viewer.querySelector('#deck-jump').value = String(index);
  viewer.querySelector('#deck-counter').textContent = (index+1) + ' / ' + slides.length;
  for (const [id, disabled] of [['#deck-prev', index===0], ['#deck-next', index===slides.length-1]]) {
    const button = viewer.querySelector(id);
    if (disabled && document.activeElement===button) viewer.querySelector('#deck-jump').focus();
    button.disabled = disabled;
  }
}

function toggleOriginalSlideDeck() {
  const viewer = app.querySelector('.slide-deck-view');
  const key = viewer.dataset.deck;
  const deck = SLIDE_DECKS[key];
  const toggle = viewer.querySelector('#deck-original-toggle');
  const showOriginal = toggle.getAttribute('aria-pressed') === 'false';
  toggle.setAttribute('aria-pressed', String(showOriginal));
  viewer.querySelector('.slide-deck-controls').hidden = showOriginal;
  if (showOriginal) {
    viewer.querySelector('.slide-deck-stage').innerHTML =
      `<iframe src="${esc(deck.originalViewer)}" title="${esc(deck.title)} original slides" allowfullscreen></iframe>`;
  } else {
    showStudySlide(slidePositions.get(key) ?? 0);
  }
}

function moveStudySlide(direction) {
  const viewer = app.querySelector('.slide-deck-view');
  if (viewer) showStudySlide((slidePositions.get(viewer.dataset.deck) ?? 0)+direction);
}

document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest('input, textarea, select, [contenteditable], nav') ||
      !app.querySelector('.slide-deck-view .slide-deck-controls:not([hidden]) #deck-jump')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  moveStudySlide(event.key === 'ArrowRight' ? 1 : -1);
});
