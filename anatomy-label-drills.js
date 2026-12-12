// Bounds use the original screenshot coordinates. One blank per diagram label.
const ANATOMY_LABEL_DRILLS = [
  ['Skeleton', 942, 1460, 60, [
    [401,115,447,142,'Skull'],[677,194,744,219,'Maxilla'],[677,225,765,251,'Mandible'],
    [299,264,448,289,'Cervical vertebrae'],[253,318,324,345,'Clavicle'],[835,341,921,368,'Scapula'],
    [249,378,324,405,'Sternum'],[835,399,931,426,'Humerus'],[280,415,321,442,'Ribs'],
    [239,466,323,508,'Thoracic vertebrae'],[835,554,895,580,'Ulna'],[835,584,909,610,'Radius'],
    [238,570,325,613,'Lumbar vertebrae'],[277,654,325,681,'Ilium'],[835,657,914,683,'Sacrum'],
    [835,686,912,713,'Coccyx'],[271,711,325,736,'Pubis'],[835,725,919,751,'Carpals'],
    [835,755,939,782,'Metacarpals'],[835,785,929,813,'Phalanges|finger phalanges'],
    [835,874,911,902,'Ischium'],[835,933,910,961,'Femur'],[835,1028,912,1055,'Patella'],
    [277,1114,324,1140,'Tibia'],[267,1144,325,1170,'Fibula'],[261,1336,324,1363,'Tarsals'],
    [225,1362,325,1389,'Metatarsals'],[234,1387,325,1414,'Phalanges|toe phalanges']
  ]],
  ['Skull and facial bones', 1280, 1012, 89, [
    [1020,201,1188,238,'Frontal bone|frontal'],[87,258,256,295,'Parietal bone|parietal'],
    [1020,294,1113,330,'Suture|coronal suture'],[1019,481,1225,519,'Sphenoid bone|sphenoid'],
    [19,514,207,552,'Temporal bone|temporal'],[1089,536,1237,573,'Nasal bone|nasal'],
    [1089,572,1270,612,'Lacrimal bone|lacrimal'],[1088,611,1166,650,'Orbit|eye socket'],
    [19,643,206,682,'Occipital bone|occipital'],[1088,713,1187,752,'Maxilla'],
    [414,804,616,845,'Zygomatic bone|zygomatic'],[492,870,614,909,'Mandible']
  ]],
  ['Divisions of the spine', 1122, 1162, 64, [
    [612,284,796,333,'Atlas (C1)|atlas|C1'],[612,334,793,379,'Axis (C2)|axis|C2'],
    [817,308,1082,361,'Cervical 1–7|cervical|cervical vertebrae|C1-C7'],
    [816,566,1113,619,'Thoracic 1–12|thoracic|thoracic vertebrae|T1-T12'],
    [816,824,1071,877,'Lumbar 1–5|lumbar|lumbar vertebrae|L1-L5'],
    [631,965,797,1019,'Sacrum'],[633,1048,797,1103,'Coccyx']
  ]],
  ['Muscle types', 1082, 1162, 42, [
    [808,200,938,272,'Skeletal muscle|skeletal'],[956,510,1078,580,'Cardiac muscle|cardiac'],
    [940,868,1066,941,'Smooth muscle|smooth']
  ]],
  ['Respiratory system', 1012, 1398, 62, [
    [754,91,892,120,'Nasal cavity'],[57,260,241,291,'Pharynx and larynx|pharynx larynx'],
    [787,525,960,552,'Bronchial tubes|bronchi'],[56,671,155,699,'Trachea'],[752,948,831,978,'Lungs|lung']
  ]],
  ['Heart chambers, valves and layers', 976, 944, 84, [
    [1,296,205,331,'Superior vena cava|SVC'],[141,352,205,385,'Aorta'],[27,435,205,469,'Pulmonary trunk'],
    [735,449,861,480,'Left atrium|LA'],[751,489,887,523,'Aortic valve'],[70,521,207,554,'Right atrium|RA'],
    [767,533,897,566,'Mitral valve|bicuspid valve'],[79,575,257,607,'Pulmonary valve|pulmonic valve'],
    [833,592,973,624,'Left ventricle|LV'],[102,632,262,666,'Tricuspid valve'],
    [96,691,254,725,'Right ventricle|RV'],[832,692,975,725,'Endocardium'],
    [832,743,969,777,'Myocardium'],[832,788,969,822,'Pericardium'],
    [61,831,254,866,'Inferior vena cava|IVC']
  ]],
  ['Blood flow through the heart', 1252, 1242, 75, [
    [377,90,562,129,'From body|from the body'],[91,305,329,341,'Superior vena cava|SVC'],
    [800,287,876,321,'Aorta'],[984,279,1115,319,'To lung|to the lung|to lungs'],
    [984,317,1250,381,'Left pulmonary artery branches|left pulmonary artery'],
    [115,396,243,435,'To lung|to the lung|to lungs'],
    [35,434,243,499,'Right pulmonary artery branches|right pulmonary artery'],
    [1002,439,1179,478,'From lung|from the lung|from lungs'],
    [1003,477,1248,540,'Left pulmonary vein branches|left pulmonary vein'],
    [87,563,297,599,'Pulmonary valve|pulmonic valve'],[918,561,1059,597,'Left atrium|LA'],
    [41,605,213,644,'From lung|from the lung|from lungs'],
    [7,644,211,706,'Right pulmonary vein branches|right pulmonary vein'],
    [918,619,1066,654,'Aortic valve'],[918,675,1187,714,'Mitral valve|bicuspid valve|mitral bicuspid valve'],
    [168,741,322,777,'Right atrium|RA'],[989,752,1157,789,'Left ventricle|LV'],
    [137,801,323,839,'Tricuspid valve'],[988,811,1182,871,'Interventricular septum|ventricular septum'],
    [141,859,322,896,'Right ventricle|RV'],[988,895,1205,956,'Myocardium|heart muscle'],
    [103,1000,323,1036,'Inferior vena cava|IVC'],[989,1037,1061,1071,'Apex'],
    [392,1148,576,1187,'From body|from the body'],[870,1158,1094,1193,'Descending aorta'],
    [614,1186,750,1226,'To body|to the body']
  ]],
  ['Cardiac conduction', 1256, 862, 72, [
    [1059,141,1141,178,'Aorta'],[46,176,282,214,'Superior vena cava|SVC'],[974,254,1112,288,'Left atrium|LA'],
    [17,285,234,345,'Sinoatrial node|SA node|pacemaker|sinoatrial node pacemaker'],
    [47,363,285,401,'Internodal pathway|internodal pathways'],
    [17,412,313,449,'Atrioventricular node|AV node'],[1060,414,1241,451,'Purkinje fibers|Purkinje fibres'],
    [17,480,339,549,'Atrioventricular bundle|bundle of His|AV bundle|atrioventricular bundle bundle of His'],
    [1060,561,1254,626,'Interventricular septum|ventricular septum'],
    [17,578,259,615,'Bundle branches|right and left bundle branches'],[17,645,229,681,'Purkinje fibers|Purkinje fibres']
  ]],
  ['Coronary arteries', 1256, 862, 72, [
    [234,263,430,299,'Base (superior)|base'],[818,395,1070,435,'Left coronary artery|LCA'],
    [43,440,309,480,'Right coronary artery|RCA'],[902,585,1254,623,'Anterior descending branch|left anterior descending artery|LAD'],
    [840,800,1031,835,'Apex (inferior)|apex']
  ]],
  ['Arteries, capillaries and veins', 1040, 770, 68, [
    [381,84,468,124,'Vein'],[612,85,729,124,'Artery'],[112,271,209,314,'Valve|venous valve'],
    [865,480,1038,521,'Arterioles|arteriole'],[112,540,254,582,'Venules|venule'],[453,679,694,730,'Capillary bed|capillaries']
  ]],
  ['Blood components', 1322, 1106, 89, [
    [581,108,706,166,'Blood separated|separated blood'],[890,245,1221,278,'Five types of white blood cells|white blood cells|leukocytes'],
    [1060,359,1184,393,'Eosinophil'],[7,503,92,537,'Plasma'],[1225,630,1321,665,'Basophil'],
    [1017,713,1135,747,'Monocyte'],[186,920,363,952,'Red blood cells|erythrocytes|RBCs'],
    [1176,942,1317,975,'Lymphocyte'],[637,965,739,999,'Platelets|thrombocytes'],[898,1042,1025,1078,'Neutrophil']
  ]],
  ['Major arteries', 834, 1192, 55, [
    [88,205,264,228,'Right common carotid artery|right common carotid'],[662,205,831,227,'Left common carotid artery|left common carotid'],
    [124,256,264,279,'Right subclavian artery|right subclavian'],[662,262,796,287,'Left subclavian artery|left subclavian'],
    [662,291,744,313,'Aortic arch'],[161,297,265,320,'Ascending aorta'],[174,343,264,367,'Brachial artery'],
    [662,448,743,471,'Renal artery'],[662,467,774,491,'Abdominal aorta'],[138,483,264,505,'Common iliac artery'],
    [662,522,748,546,'Radial artery'],[148,547,264,570,'Internal iliac artery'],[662,555,748,578,'Ulnar artery'],
    [146,589,264,613,'External iliac artery'],[173,629,264,653,'Femoral artery'],[628,860,729,883,'Popliteal artery'],
    [628,908,728,932,'Peroneal artery|fibular artery'],[189,925,318,948,'Anterior tibial artery'],
    [185,958,318,982,'Posterior tibial artery']
  ]],
  ['Major veins', 824, 1180, 53, [
    [100,199,222,222,'External jugular vein'],[103,222,222,245,'Internal jugular vein'],
    [606,255,710,275,'Subclavian vein'],[606,272,820,293,'Right and left brachiocephalic veins|brachiocephalic veins'],
    [107,280,222,304,'Superior vena cava|SVC'],[606,319,694,343,'Cephalic vein'],
    [606,350,689,374,'Brachial vein'],[105,384,222,407,'Hepatic portal vein|portal vein'],
    [606,386,688,409,'Basilic vein'],[606,420,728,444,'Median cubital vein'],
    [70,428,222,451,'Superior mesenteric vein'],[112,450,222,474,'Inferior vena cava|IVC'],
    [606,462,680,486,'Renal vein'],[156,473,222,494,'Ulnar vein'],[152,490,222,511,'Radial vein'],
    [107,509,222,529,'Common iliac vein'],[115,530,222,550,'External iliac vein'],[118,546,222,567,'Internal iliac vein'],
    [144,638,222,661,'Digital veins|digital vein'],[141,708,222,732,'Femoral vein'],
    [89,736,222,760,'Great saphenous vein|long saphenous vein'],[137,774,222,798,'Popliteal vein'],
    [104,821,222,845,'Posterior tibial vein'],[109,869,222,893,'Anterior tibial vein'],[148,916,222,941,'Fibular vein|peroneal vein']
  ]],
  ['Lymphatic system', 782, 1056, 54, [
    [587,107,652,131,'Tonsil|tonsils'],[48,186,119,209,'Thymus|thymus gland'],[608,404,670,428,'Spleen'],
    [52,511,151,535,'Lymph node|lymph nodes'],[587,721,723,744,'Lymphatic vessel|lymph vessel']
  ]],
  ['Nervous system', 716, 968, 49, [
    [28,79,76,101,'Brain'],[548,250,642,272,'Spinal cord'],[27,421,89,443,'Nerves|peripheral nerves']
  ]],
  ['Layers of the skin', 700, 512, 52, [
    [37,179,111,202,'Epidermis'],[561,198,689,221,'Sensory receptors|sensory receptor'],
    [560,246,686,271,'Sebaceous gland|oil gland'],[561,269,698,294,'Arrector pili muscle|arrector pili'],
    [56,286,111,310,'Dermis'],[561,298,661,321,'Hair follicle'],[602,359,649,382,'Nerve'],
    [8,377,111,412,'Subcutaneous layer|subcutaneous tissue|hypodermis'],[602,378,639,398,'Vein'],
    [602,397,650,419,'Artery'],[175,475,268,498,'Sweat gland|sudoriferous gland']
  ]],
  ['Endocrine system', 582, 794, 42, [
    [62,55,140,74,'Pineal gland|pineal'],[423,55,509,74,'Pituitary gland|pituitary'],
    [45,245,140,267,'Thyroid and parathyroid glands|thyroid parathyroid glands|thyroid and parathyroid'],
    [452,249,542,267,'Thymus gland|thymus'],[45,438,138,457,'Adrenal glands|adrenals'],
    [452,444,507,462,'Ovaries|ovary'],[62,632,122,650,'Pancreas'],[428,632,475,650,'Testis|testes']
  ]],
  ['Renal and urinary system', 742, 1002, 48, [
    [46,172,109,193,'Kidney|kidneys'],[575,299,638,323,'Ureter'],[669,412,702,425,'Ureter'],
    [46,490,171,512,'Urinary bladder|bladder'],[111,585,152,612,'Urinary bladder|bladder'],
    [546,630,659,652,'Male urethra|urethra'],[661,678,698,692,'Urethra|male urethra'],
    [92,759,204,782,'Female urethra|urethra'],[157,793,195,815,'Urinary bladder|bladder'],
    [89,883,130,901,'Rectum'],[124,895,162,920,'Vaginal canal|vagina'],
    [163,896,202,914,'Urethra|female urethra'],[213,893,247,910,'Clitoris']
  ]]
];

const anatomyLabelSessions = new Map();
const anatomyLabelResize = new ResizeObserver(entries => {
  for (const {target} of entries) {
    if (target.isConnected) spaceAnatomyLabelFields(target);
    else anatomyLabelResize.unobserve(target);
  }
});

function spaceAnatomyLabelFields(canvas) {
  const fields = [...canvas.querySelectorAll('.figure-drill-inline-box')];
  fields.forEach(field => field.parentElement.style.removeProperty('--label-offset'));
  if (!fields[0]?.offsetWidth) return;

  const rows = fields.map(field => {
    const rect = field.getBoundingClientRect();
    return {field, rect, top: rect.top};
  }).sort((a, b) => a.top - b.top);
  const overlaps = (a, b) => a.rect.left < b.rect.right && a.rect.right > b.rect.left;
  rows.forEach((row, index) => {
    for (const before of rows.slice(0, index)) {
      if (overlaps(row, before)) row.top = Math.max(row.top, before.top + before.rect.height + 1);
    }
  });
  const bottom = Math.min(canvas.getBoundingClientRect().bottom, document.documentElement.clientHeight) - 1;
  for (let index = rows.length - 1; index >= 0; index--) {
    const row = rows[index];
    row.top = Math.min(row.top, bottom - row.rect.height);
    for (const after of rows.slice(index + 1)) {
      if (overlaps(row, after)) row.top = Math.min(row.top, after.top - row.rect.height - 1);
    }
    row.field.parentElement.style.setProperty('--label-offset', `${row.top - row.rect.top}px`);
  }
}


function anatomyLabelDrill(index, root, custom) {
  const [title, width, fullHeight, cropTop, labels] = custom?.round || ANATOMY_LABEL_DRILLS[index];
  const height = fullHeight - cropTop;
  const path = custom?.src || `/resources/anatomy-label-drills/${String(index + 1).padStart(2, '0')}.webp`;
  if (!anatomyLabelSessions.has(index)) {
    anatomyLabelSessions.set(index, {current: 0, answers: [], results: []});
  }
  const round = anatomyLabelSessions.get(index);
  root.innerHTML = `<section class="figure-drill">
    <h1>${esc(title)}</h1>
    <div class="figure-drill-stage">
      <div class="figure-drill-canvas" style="--figure-ratio:${width / height}">
        <img src="${path}" ${custom ? 'style="object-fit:cover;object-position:bottom"' : ''} alt="${esc(title)} with answer blanks">
        ${labels.map(([left, top, right, bottom], i) => `<div class="figure-drill-blank ${left + right < width ? 'opens-left' : ''}"
          style="left:${left / width * 100}%;top:${(top - cropTop) / height * 100}%;width:${(right - left) / width * 100}%;height:${(bottom - top) / height * 100}%">
          <button type="button" data-figure-blank="${i}" aria-label="Blank ${i + 1}">${i + 1}</button>
          <div class="figure-drill-inline-box anatomy-label-field">
            <span aria-hidden="true"></span>
            <input class="figure-drill-inline" aria-label="Blank ${i + 1}" autocomplete="off" autocapitalize="none" spellcheck="false">
          </div>
        </div>`).join('')}
      </div>
    </div>
    <p role="status" class="figure-drill-desktop-status">Type in a blank and press Enter to check it.</p>
    <div class="anatomy-actions figure-drill-all">
      <button type="button" class="primary" data-check-figure>Check answers</button>
      <button type="button" data-reveal-figure>Reveal answers</button>
      <button type="button" data-reset-figure>Try again</button>
    </div>
    <form class="figure-drill-form">
      <label for="figure-drill-answer"></label>
      <input id="figure-drill-answer" placeholder="Type the label" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done">
      <button type="submit" class="primary">Check</button>
      <p role="status" class="figure-drill-status"></p>
      <div class="figure-drill-actions">
        <button type="button" data-blank-step="-1">← Previous</button>
        <button type="button" data-reveal-figure-label>Reveal</button>
        <button type="button" data-blank-step="1">Next →</button>
      </div>
    </form>
  </section>`;

  const form = root.querySelector('form');
  const messages = [];
  const input = form.querySelector('input');
  const feedback = form.querySelector('.figure-drill-status');
  const desktopStatus = root.querySelector('.figure-drill-desktop-status');
  const inlineInputs = [...root.querySelectorAll('.figure-drill-inline')];
  const markers = [...root.querySelectorAll('[data-figure-blank]')];
  const canvas = root.querySelector('.figure-drill-canvas');
  anatomyLabelResize.disconnect();
  anatomyLabelResize.observe(canvas);
  const previous = form.querySelector('[data-blank-step="-1"]');
  const next = form.querySelector('[data-blank-step="1"]');
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');

  function showBlank() {
    const {current, answers, results} = round;
    const result = results[current];
    form.querySelector('label').textContent = `Blank ${current + 1} of ${labels.length}`;
    input.value = answers[current] || '';
    previous.disabled = current === 0;
    next.disabled = current === labels.length - 1;
    markers.forEach((marker, i) => {
      marker.setAttribute('aria-pressed', String(i === current));
      marker.dataset.result = results[i] || '';
      marker.title = results[i] === 'revealed' ? answers[i] : '';
      const inline = inlineInputs[i];
      const answer = answers[i] || '';
      if (inline.value !== answer) inline.value = answer;
      inline.previousElementSibling.textContent = answer;
      inline.dataset.result = results[i] || '';
      inline.setAttribute('aria-invalid', String(results[i] === 'incorrect'));
      inline.title = answer;
    });
    spaceAnatomyLabelFields(canvas);
    input.dataset.result = result || '';
    input.setAttribute('aria-invalid', String(result === 'incorrect'));
    feedback.textContent = messages[current] || (result === 'correct' ? 'Correct' :
      result === 'incorrect' ? 'Try again' : result === 'revealed' ? 'Answer revealed' : '');
  }

  markers.forEach((marker, i) => {
    marker.onclick = () => { round.current = i; showBlank(); };
  });
  previous.onclick = () => { round.current--; showBlank(); };
  next.onclick = () => { round.current++; showBlank(); };
  input.oninput = () => {
    round.answers[round.current] = input.value;
    round.results[round.current] = '';
    messages[round.current] = '';
    showBlank();
  };
  function gradeBlank(index, status) {
    const value = normalize(round.answers[index] || '');
    if (!value) {
      status.textContent = 'Enter a label first.';
      return false;
    }
    const accepted = labels[index][4].split('|');
    const correct = accepted.some(answer => normalize(answer) === value);
    round.results[index] = correct ? 'correct' : 'incorrect';
    showBlank();
    const message = anatomyGuessFeedback(round.answers, index, round.answers[index], correct, accepted[0]);
    messages[index] = message;
    status.textContent = status === desktopStatus ? `Blank ${index + 1} · ${message}` : message;
    return true;
  }

  inlineInputs.forEach((field, i) => {
    field.onfocus = () => { round.current = i; };
    field.oninput = () => {
      round.answers[i] = field.value;
      round.results[i] = '';
      messages[i] = '';
      showBlank();
      desktopStatus.textContent = 'Press Enter to check this blank.';
    };
    field.onkeydown = event => {
      if (event.key !== 'Enter' || event.isComposing) return;
      event.preventDefault();
      gradeBlank(i, desktopStatus);
    };
  });

  form.onsubmit = event => {
    event.preventDefault();
    if (gradeBlank(round.current, feedback)) input.blur();
  };
  form.querySelector('[data-reveal-figure-label]').onclick = () => {
    round.answers[round.current] = labels[round.current][4].split('|')[0];
    round.results[round.current] = 'revealed';
    messages[round.current] = '';
    showBlank();
  };
  root.querySelector('[data-check-figure]').onclick = () => {
    let correct = 0;
    labels.forEach((label, i) => {
      const value = normalize(round.answers[i] || '');
      const ok = label[4].split('|').some(answer => normalize(answer) === value);
      round.results[i] = ok ? 'correct' : value ? 'incorrect' : '';
      correct += Number(ok);
      messages[i] = '';
    });
    showBlank();
    desktopStatus.textContent = feedback.textContent = `${correct} of ${labels.length} correct.`;
  };
  root.querySelector('[data-reveal-figure]').onclick = () => {
    labels.forEach((label, i) => {
      round.answers[i] = label[4].split('|')[0];
      round.results[i] = 'revealed';
      messages[i] = '';
    });
    showBlank();
    desktopStatus.textContent = feedback.textContent = 'All answers revealed.';
  };
  root.querySelector('[data-reset-figure]').onclick = () => {
    anatomyMisses.delete(round.answers);
    round.answers.length = 0;
    round.results.length = 0;
    messages.length = 0;
    round.current = 0;
    showBlank();
    desktopStatus.textContent = 'Type in a blank and press Enter to check it.';
  };
  showBlank();
}

const anatomyMisses = new WeakMap();

function anatomyGuessFeedback(answers, index, guess, correct, answer, firstHint) {
  if (!guess.trim()) return 'Enter a label first.';
  let misses = anatomyMisses.get(answers);
  if (!misses) anatomyMisses.set(answers, misses = []);
  if (correct) {
    misses[index] = 0;
    return 'Correct.';
  }
  const attempt = misses[index] = (misses[index] || 0) + 1;
  const words = answer.match(/[\p{L}\p{N}]+/gu) || [];
  if (attempt === 1) return 'Try again.';
  if (attempt === 2) return firstHint
    ? `Hint: ${firstHint}`
    : `Hint: starts with “${answer[0]}” · ${words.length} ${words.length === 1 ? 'word' : 'words'}.`;
  if (attempt === 3) {
    const pattern = words.map(word => {
      const visible = Math.max(1, Math.min(word.length - 1, Math.ceil(word.length / 2)));
      return word.slice(0, visible) + '•'.repeat(Math.max(0, word.length - visible));
    }).join(' ');
    return `Closer hint: ${pattern}`;
  }
  return `Answer: ${answer}`;
}
