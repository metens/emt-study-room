// Each entry supplies both lesson text and the matching recall prompt.
const BODY_SYSTEM_DETAILS = {
  musculoskeletal: [
    ['The bands connecting bone to bone are ', 'ligaments', '.'],
    ['The structures attaching muscle to bone are ', 'tendons', '.'],
    ['The spinal column is built from 33 ', 'vertebrae', ', including the segments that fuse in the sacrum and coccyx. It supports the body and protects the spinal cord.'],
    ['The hip is a ', 'ball-and-socket', ' joint. The elbow mainly works as a hinge joint.'],
    ['Blood cells are formed in red ', 'bone marrow', '. Bones also store minerals such as calcium.'],
    ['The three muscle tissue types are skeletal, smooth, and ', 'cardiac', '. Skeletal muscle moves bones, smooth muscle lines structures such as blood vessels, and cardiac muscle contracts in the heart.']
  ],
  respiratory: [
    ['The passage behind the nose is the ', 'nasopharynx', '. The oropharynx lies behind the mouth.'],
    ['During swallowing, the ', 'epiglottis', ' folds over the laryngeal inlet and helps keep material out of the airway.'],
    ['The vocal cords are housed in the ', 'larynx', '. The cricoid cartilage forms a ring at its lower end.'],
    ['Air moves between the atmosphere and the lungs during ', 'ventilation', '. The trachea branches into the main bronchi.'],
    ['Oxygen and carbon dioxide diffuse between pulmonary capillaries and the ', 'alveoli', '.'],
    ['During inhalation the ', 'diaphragm', ' contracts and descends as the rib cage expands. Quiet exhalation is generally passive.'],
    ['A local balance between airflow and pulmonary blood flow is called ', 'ventilation–perfusion matching', ' (V/Q matching).']
  ],
  cardiovascular: [
    ['Blood from the superior and inferior venae cavae enters the ', 'right atrium', ' and then flows into the right ventricle.'],
    ['The right ventricle pumps oxygen-poor blood to the lungs through the ', 'pulmonary arteries', '. Pulmonary veins return oxygen-rich blood to the left atrium.'],
    ['The left ventricle pumps blood out through the ', 'aorta', ', the largest artery in the body.'],
    ['The ', 'coronary arteries', ' supply the myocardium. The heart’s conduction system initiates and carries the electrical signals that coordinate contraction.'],
    ['Blood travels from arteries through arterioles to ', 'capillaries', ', where exchange occurs, then returns through venules and veins.'],
    ['The pulse at the thumb side of the wrist is the ', 'radial pulse', '. The carotid and femoral pulses are central, while the brachial, posterior tibial, and dorsalis pedis pulses are peripheral.'],
    ['Arterial pressure peaks during ventricular contraction at the ', 'systolic pressure', '. Diastolic pressure is the lower pressure during relaxation.'],
    ['Delivery of blood to tissues is called ', 'perfusion', '. Matching airflow to blood flow in the lungs supports oxygen delivery to tissues.']
  ],
  blood: [
    ['The liquid portion of blood that carries cells and dissolved substances is ', 'plasma', '.'],
    ['Red blood cells, also called ', 'erythrocytes', ', carry most of the oxygen in blood.'],
    ['Oxygen binds to ', 'hemoglobin', ' inside red blood cells.'],
    ['White blood cells, or ', 'leukocytes', ', help defend the body against infection.'],
    ['The cell fragments that aggregate to help stop bleeding are ', 'platelets', '.']
  ],
  lymphatic: [
    ['Excess tissue fluid is called ', 'lymph', ' once it enters the lymphatic vessels, which return it to the bloodstream.'],
    ['The structures that filter lymph and support immune responses are ', 'lymph nodes', '.'],
    ['The ', 'spleen', ' is a lymphoid organ that filters blood and removes aging red cells.'],
    ['T lymphocytes mature in the ', 'thymus', '. The tonsils and adenoids are also lymphoid tissues.']
  ],
  nervous: [
    ['The brain and spinal cord form the ', 'central nervous system', '.'],
    ['Nerves outside the brain and spinal cord belong to the ', 'peripheral nervous system', '.'],
    ['Signals from receptors toward the brain or spinal cord travel along ', 'sensory nerves', '. Motor nerves carry commands to muscles or other target tissues.'],
    ['Involuntary functions such as heart rate and digestion are regulated in part by the ', 'autonomic nervous system', '.'],
    ['The ', 'sympathetic', ' division supports fight-or-flight responses. The parasympathetic division supports rest and digestion.']
  ],
  digestive: [
    ['Acidic gastric secretions help break down food in the ', 'stomach', '.'],
    ['Most nutrient absorption occurs in the ', 'small intestine', ', which contains the duodenum, jejunum, and ileum.'],
    ['The ', 'large intestine', ' absorbs remaining water and helps form stool.'],
    ['The ', 'liver', ' produces bile, processes nutrients, and stores glucose as glycogen.'],
    ['Bile is stored and concentrated in the ', 'gallbladder', '.'],
    ['The ', 'pancreas', ' releases digestive enzymes into the small intestine and also makes hormones such as insulin.'],
    ['The ', 'appendix', ' is attached to the cecum near the junction of the small and large intestines and contains lymphoid tissue.']
  ],
  integumentary: [
    ['The outer, avascular layer of the skin is the ', 'epidermis', '. It acts as a barrier and helps limit water loss.'],
    ['Blood vessels, nerves, hair follicles, and sweat and oil glands are found in the ', 'dermis', '.'],
    ['Below the dermis, the ', 'subcutaneous tissue', ' contains fat that cushions and insulates the body.'],
    ['Sweat cools the body as it undergoes ', 'evaporation', '. Dilation of skin blood vessels can also increase heat loss.']
  ],
  endocrine: [
    ['Endocrine glands release chemical messengers called ', 'hormones', ' into the bloodstream.'],
    ['Pancreatic beta cells release ', 'insulin', ', which helps regulate blood glucose.'],
    ['The ', 'adrenal glands', ' sit above the kidneys. Their medulla releases epinephrine and norepinephrine during the stress response.'],
    ['Beta-1 receptor stimulation increases heart rate and contraction strength. Stimulation of ', 'beta-2 receptors', ' relaxes bronchial smooth muscle.']
  ],
  urinary: [
    ['The ', 'kidneys', ' filter blood, excrete wastes such as urea in urine, and regulate water, electrolytes, and acid–base balance.'],
    ['The kidneys help maintain blood pH by reclaiming and generating ', 'bicarbonate', '.'],
    ['Urine travels from the kidneys to the bladder through the ', 'ureters', '.'],
    ['The ', 'urinary bladder', ' stores urine until it is expelled.'],
    ['Urine leaves the bladder and exits the body through the ', 'urethra', '.']
  ],
  'male-reproductive': [
    ['Sperm and testosterone are produced in the ', 'testes', '.'],
    ['Sperm mature and are stored in the ', 'epididymis', '.'],
    ['The ', 'vas deferens', ' carries sperm from the epididymis toward the ejaculatory ducts.'],
    ['The seminal vesicles and the ', 'prostate', ' contribute fluid to semen.']
  ],
  'female-reproductive': [
    ['The ', 'ovaries', ' produce egg cells and hormones such as estrogen and progesterone.'],
    ['The ', 'fallopian tubes', ' carry an egg toward the uterus and are the usual site of fertilization.'],
    ['An embryo normally implants in the lining of the ', 'uterus', ', which supports pregnancy.'],
    ['The external genital structures are collectively called the ', 'vulva', '. The vagina is the internal canal leading to the cervix.'],
    ['Milk is produced by the ', 'mammary glands', ' in the breasts after childbirth.']
  ]
};

const BODY_SYSTEM_SUMMARIES = BODY_SYSTEMS.map(([id, name]) => ({
  id: 'summary-body-' + id,
  title: name,
  words: BODY_SYSTEM_DETAILS[id].map(([, answer]) => answer),
  lines: BODY_SYSTEM_DETAILS[id].map(([before, , after], index) => [before, index, after])
}));

// Images extracted from Anatomy and Physiology.pdf, in document order.
const BODY_SYSTEM_FIGURES = {
  musculoskeletal: [[0, 'The skeleton'], [1, 'Skull and face bones'], [2, 'Divisions of the spine'], [3, 'Spine divisions table'], [4, 'Three types of muscle']],
  respiratory: [[5, 'The respiratory system'], [6, 'Child and adult respiratory anatomy']],
  cardiovascular: [[7, 'Heart chambers and valves'], [8, 'Blood flow through the heart'], [9, 'Cardiac conduction'], [10, 'Coronary arteries'], [11, 'Arteries, capillaries, and veins'], [13, 'Major arteries'], [14, 'Major veins']],
  blood: [[12, 'Components of blood']],
  lymphatic: [[15, 'The lymphatic system']],
  nervous: [[16, 'The nervous system']],
  integumentary: [[17, 'Layers of the skin']],
  endocrine: [[18, 'The endocrine system']],
  urinary: [[19, 'The renal system']]
};

function attachBodySystemFigures(review, summary) {
  const systemId = summary.id.replace(/^summary-body-/, '');
  const figures = BODY_SYSTEM_FIGURES[systemId];
  if (!figures?.length) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `View figures (${figures.length})`;
  review.querySelector('.summary-review-picker').append(button);

  const dialog = document.createElement('dialog');
  dialog.className = 'body-figure-dialog';
  dialog.setAttribute('aria-label', `${summary.title} reference figures`);
  dialog.innerHTML = `<div class="body-figure-content">
    <div class="body-figure-bar"><strong aria-live="polite"></strong><button type="button" data-figure-close>Close</button></div>
    <img alt="">
    <div class="body-figure-bar">
      <button type="button" data-figure-step="-1">Previous</button>
      <span></span><a target="_blank" rel="noopener">Full size ↗</a>
      <button type="button" data-figure-step="1">Next</button>
    </div>
  </div>`;
  review.append(dialog);

  let index = 0;
  const image = dialog.querySelector('img');
  const previous = dialog.querySelector('[data-figure-step="-1"]');
  const next = dialog.querySelector('[data-figure-step="1"]');

  function showFigure() {
    const [number, title] = figures[index];
    const path = `/resources/anatomy-figures/figure-${String(number).padStart(3, '0')}.webp`;
    dialog.querySelector('strong').textContent = title;
    dialog.querySelector('span').textContent = `${index + 1} of ${figures.length}`;
    dialog.querySelector('a').href = path;
    image.alt = title;
    image.src = path;
    previous.disabled = index === 0;
    next.disabled = index === figures.length - 1;
  }

  button.onclick = () => {
    showFigure();
    dialog.showModal();
  };
  previous.onclick = () => { index--; showFigure(); };
  next.onclick = () => { index++; showFigure(); };
  dialog.querySelector('[data-figure-close]').onclick = () => dialog.close();
}
