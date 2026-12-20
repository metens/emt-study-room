'use strict';

(() => {
  const stage = document.getElementById('app');
  const controls = document.querySelector('.study-screen-controls');
  const previous = controls.querySelector('[data-screen-previous]');
  const next = controls.querySelector('[data-screen-next]');
  const position = controls.querySelector('[role="status"]');
  let path = location.hash;
  let frame = 0;

  function updateControls() {
    frame = 0;
    const top = Math.max(0, stage.scrollTop);
    const end = Math.max(0, stage.scrollHeight - stage.clientHeight);
    previous.disabled = top <= 2;
    next.disabled = top >= end - 2;
    const label = end > 2 ? Math.min(100, Math.round(top / end * 100)) + '%' : '';
    if (position.textContent !== label) position.textContent = label;
  }

  function measure() {
    frame = 0;
    // Reclaim the control row before deciding whether the current content fits.
    const available = stage.clientHeight + controls.offsetHeight;
    controls.hidden = stage.scrollHeight - available <= 2;
    updateControls();
  }

  function scheduleMeasure() {
    if (!frame) frame = requestAnimationFrame(measure);
  }

  function move(direction) {
    const step = Math.max(1, stage.clientHeight - 28);
    stage.scrollTop += direction * step;
    updateControls();
    if (direction > 0 && next.disabled) previous.focus({preventScroll:true});
    if (direction < 0 && previous.disabled) next.focus({preventScroll:true});
  }

  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  stage.addEventListener('scroll', updateControls, {passive:true});
  stage.addEventListener('load', scheduleMeasure, true);
  stage.addEventListener('toggle', scheduleMeasure, true);
  window.addEventListener('resize', scheduleMeasure);
  window.visualViewport?.addEventListener('resize', scheduleMeasure);

  const resize = new ResizeObserver(scheduleMeasure);
  resize.observe(stage);
  resize.observe(document.querySelector('.site-topbar'));
  const refreshChildren = () => {
    resize.disconnect();
    resize.observe(stage);
    resize.observe(document.querySelector('.site-topbar'));
    for (const child of stage.children) resize.observe(child);
  };
  new MutationObserver(records => {
    if (path !== location.hash) {
      path = location.hash;
      stage.scrollTop = 0;
    }
    if (records.some(record => record.target === stage)) refreshChildren();
    scheduleMeasure();
  }).observe(stage, {childList:true, subtree:true, attributes:true, characterData:true});

  document.body.classList.add('study-viewport');
  refreshChildren();
  scheduleMeasure();
})();
