'use strict';

(() => {
  const stage = document.getElementById('app');
  const readingRoutes = new Set([
    'airway-pathophysiology', 'airway-slides', 'anatomy-study',
    'communication-documentation', 'diagrams', 'medical', 'mental-review',
    'pathophysiology', 'patho-lessons', 'progress', 'reassessment',
    'respiratory-emergencies', 'secondary-assessment', 'useful-files'
  ]);
  let currentRoute;

  function updateLayout() {
    const route = location.hash.slice(1);
    if (route === currentRoute) return;
    const wasReading = document.body.classList.contains('study-reading');
    currentRoute = route;
    document.body.classList.toggle('study-reading', readingRoutes.has(route));
    stage.scrollTop = 0;
    if (wasReading) window.scrollTo(0, 0);
  }

  document.body.classList.add('study-viewport');
  new MutationObserver(updateLayout).observe(stage, {childList: true});
  window.addEventListener('hashchange', updateLayout);
  updateLayout();
})();
