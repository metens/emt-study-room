const BREATHING_SOUNDS = [
  {
    name: 'Normal breathing',
    cue: 'Soft, low-pitched rustling',
    detail: 'Normal vesicular breath sounds are heard over most lung fields. Inspiration is louder and lasts longer than expiration. Compare matching points on the upper and lower chest and back, and along the midaxillary line.',
    imageLabel: 'Front, back, and side views showing where to listen with a stethoscope.',
    crop: [405, 130, 625, 267],
    clips: [['Vesicular breath sounds', 'VtnMRG0ORLs']]
  },
  {
    name: 'Crackles',
    cue: 'Brief pops, clicks, or bubbling · usually on inspiration',
    detail: 'Fine crackles are higher-pitched and brief. Coarse crackles are lower-pitched and last longer. Crackles can occur with pneumonia, pulmonary edema, or interstitial lung disease.',
    imageLabel: 'Fluid between an alveolus and a nearby capillary.',
    crop: [29, 538, 246, 263],
    clips: [['Fine crackles', 'LHqqvrm2j6g'], ['Coarse crackles', 'aSor2XBc9K8']]
  },
  {
    name: 'Wheezing',
    cue: 'High-pitched musical whistle · usually on expiration',
    detail: 'A continuous whistle or hiss comes from narrowed airways, as can occur with asthma or COPD.',
    imageLabel: 'Smooth muscle constricting an airway leading to the alveoli.',
    crop: [754, 486, 233, 305],
    clips: [['Expiratory wheezing', 'T4qNgi4Vrvo']]
  },
  {
    name: 'Rhonchi',
    cue: 'Low-pitched snoring or gurgling · often on expiration',
    detail: 'These continuous rumbling sounds often come from mucus or secretions in larger airways. They may change or clear after coughing.',
    imageLabel: 'Inflamed airway with excess mucus narrowing the passage.',
    crop: [684, 856, 347, 252],
    clips: [['Rhonchi', 'YgDiMpCZo0w']]
  },
  {
    name: 'Stridor',
    cue: 'Harsh, high-pitched crowing · usually on inspiration',
    detail: 'Stridor can signal narrowing or obstruction of the upper airway and requires prompt medical evaluation.',
    imageLabel: 'Side view of the throat showing the upper airway.',
    clips: [['Stridor', 'JSdEK79J4dw']]
  }
];

function breathingSoundsStudy() {
  app.innerHTML = `<section class="breath-study">
    <header class="breath-heading">
      <h1>Breathing Sounds</h1><a href="#breathing-conditions">Breathing Conditions →</a>
      <label for="breath-sound"><span>Choose a sound</span> <select id="breath-sound" aria-label="Choose a sound">${BREATHING_SOUNDS.map((sound, index) => `<option value="${index}">${sound.name}</option>`).join('')}</select></label>
    </header>
    <div class="contentcard breath-panel" id="breath-panel"></div>
  </section>`;
  const picker = app.querySelector('#breath-sound');
  const panel = app.querySelector('#breath-panel');

  function showSound() {
    const sound = BREATHING_SOUNDS[Number(picker.value)];
    let picture = `<img class="breath-throat" src="/resources/throat-refined.webp" alt="${sound.imageLabel}">`;
    if (sound.crop) {
      const [x, y, width, height] = sound.crop;
      const cropStyle = `--crop-ratio:${width / height};aspect-ratio:${width}/${height};background-size:${1050 / width * 100}% ${1122 / height * 100}%;background-position:${x / (1050 - width) * 100}% ${y / (1122 - height) * 100}%`;
      picture = `<div class="breath-crop" role="img" aria-label="${sound.imageLabel}" style="${cropStyle}"></div>`;
    }
    panel.innerHTML = `
      <div class="breath-listen">
        <iframe referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        <div class="breath-video-tools">
          ${sound.clips.length > 1 ? `<label for="breath-clip"><span>Recording</span> <select id="breath-clip" aria-label="Recording">${sound.clips.map(([label], index) => `<option value="${index}">${label}</option>`).join('')}</select></label>` : ''}
          <a class="breath-youtube" target="_blank" rel="noopener" aria-label="Watch on YouTube">YouTube ↗</a>
        </div>
      </div>
      <article class="breath-detail">
        <h2>${sound.name}</h2>
        ${picture}
        <p class="breath-cue">${sound.cue}</p>
        <p>${sound.detail}</p>
      </article>`;
    const recording = panel.querySelector('#breath-clip');
    const player = panel.querySelector('iframe');
    const youtube = panel.querySelector('.breath-youtube');

    function showClip() {
      const [title, id] = sound.clips[recording ? Number(recording.value) : 0];
      player.title = title;
      player.src = `https://www.youtube-nocookie.com/embed/${id}`;
      youtube.href = `https://www.youtube.com/watch?v=${id}`;
    }

    recording?.addEventListener('change', showClip);
    showClip();
  }

  picker.addEventListener('change', showSound);
  showSound();
}
