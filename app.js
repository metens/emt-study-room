'use strict';
const VITAL_SIGNS_EXAM = [
  ['What does a full set of baseline vital signs help an EMT assess?', ['Dispatch priority', 'Past medical history', 'Mechanism of injury'], 'Baseline findings help describe the patient’s current clinical condition.'],
  ['You have just recorded your first complete set of vital signs. What is this set called?', ['Trending vital signs', 'Discharge vital signs', 'Post-intervention vital signs'], 'The baseline is the starting point for comparison with later readings.'],
  ['Which assessment records heart rate and the strength and regularity of the beat felt at the wrist?', ['Respirations', 'Blood pressure', 'Skin assessment'], 'When palpating a pulse, assess its rate, rhythm, and quality.'],
  ['Which assessment includes counting breaths and observing their depth and effort?', ['Pulse', 'Blood pressure', 'Pupil response'], 'Respiratory assessment includes rate, depth, and effort.'],
  ['Which pair of findings comes from checking color and moisture, then looking at size and reaction to light?', ['Pulse, respirations', 'Blood pressure, pulse', 'Respirations, blood pressure'], 'Color and moisture describe the skin. Size and reaction to light describe the pupils.'],
  ['Which measurement is recorded as systolic over diastolic in mmHg?', ['Pulse', 'Respirations', 'Oxygen saturation'], 'Blood pressure records systolic and diastolic arterial pressures in mmHg.'],
  ['Which age groups should an EMT study when learning normal ranges for pulse, respirations, and blood pressure?', ['Adults only', 'Children only', 'Patients over age 65 only'], 'Expected vital-sign ranges vary with age. Learn the appropriate ranges for adults and children.'],
  ['To determine whether vital signs are trending up or down, the measurements should be…', ['Rounded', 'Averaged across patients', 'Taken once'], 'Compare serial readings with the baseline to see what changes.'],
  ['After treatment begins, which phase includes checking the patient again and comparing new vital signs with the baseline?', ['Scene size-up', 'Dispatch', 'Initial history taking'], 'Continuing assessment includes reassessing the patient and checking the effects of interventions.'],
  ['A patient remains stable during transport. What is the longest routine interval between vital sign checks in the chapter guidance?', ['5 minutes', '20 minutes', '30 minutes'], 'For a stable patient, the chapter gives 15 minutes as the routine maximum interval. Reassess sooner if the condition warrants it.'],
  ['A patient is unstable during transport. What is the longest routine interval between vital sign checks in the chapter guidance?', ['10 minutes', '15 minutes', '20 minutes'], 'For an unstable patient, the chapter gives 5 minutes. Reassess sooner as indicated by changes in condition.']
].map(([title, distractors, body], index) => ({
  id: 'vitals-summary-' + (index + 1),
  type: 'question',
  set: 'vitals-summary',
  topic: 'Vital Signs',
  domain: 'Secondary Assessment',
  title,
  body,
  options: [VITALS_SUMMARY.words[index], ...distractors],
  correct: 0,
  source: 'Vital Signs chapter summary' + (index >= 9 ? ' · EMT Instructional Guidelines' : ''),
  ...(index >= 9 ? {sourceUrl: 'https://www.ems.gov/assets/EMT_Instructional_Guidelines.pdf#page=78'} : {})
}));
const items = [...(window.STUDY_ITEMS || []), ...VITAL_SIGNS_EXAM];
const sections=[['home','⌂','Overview'],['airway-pathophysiology','◇','Airway Pathophysiology'],['airway-pathophysiology-practice','✓','Airway Pathophysiology Practice'],['course-airway-pathophysiology-deck','▤','Airway Pathophysiology'],['course-anatomy-deck','▤','Anatomy & Physiology'],['course-pathophysiology-deck','▤','Principles of Pathophysiology'],['course-resuscitation-deck','▤','Resuscitation'],['course-breathing-deck','▤','Breathing Emergencies'],['course-pharmacology-deck','▤','General Pharmacology'],['course-cardiac-deck','▤','Cardiac Emergencies'],['airway-deck-view','▤','Airway, Respiration & Ventilation'],['medical-deck-view','▤','Medical Assessment'],['respiratory-deck-view','▤','Respiratory Emergencies'],['secondary-deck-view','▤','Secondary Assessment'],['communication-documentation','▤','Communication & Documentation'],['cardiac-emergencies','♡','Cardiac emergencies'],['secondary-assessment','▤','Secondary assessment'],['reassessment','↻','Reassessment'],['respiratory-emergencies','✚','Respiratory emergencies'],['scenarios','⚑','Dispatch scenarios'],['hear','◉','HEAR reports'],['ichart','▤','ICHART practice'],['useful-files','▤','Useful Files'],['summaries','▤','Fill-in-the-Blank Summaries'],['primary-assessment-review','▤','Primary Assessment Summary'],['vitals','✚','Vitals'],['vital-signs-review','✚','Vital Signs Review'],['mental-status','◇','Mental status'],['mental-review','◇','Mental status review'],['airway-slides','▤','Airway slide deck'],['medical','▤','Medical Assessment slides'],['pharm','✚','Pharmacology'],['diagrams','◇','Diagrams'],['anatomy-study','◇','Anatomy & Physiology overview'],['body-systems','◇','Body Systems'],['human-systems-quiz','◇','Human Systems Quiz'],['pathophysiology','◇','Principles of Pathophysiology'],['patho-lessons','◇','Pathophysiology lessons'],['patho-blanks','◇','Fill in the blanks'],['patho-diagrams','◇','Pathophysiology diagrams'],['patho-quiz','◇','Pathophysiology quiz'],['anatomy-physiology','◇','Anatomy & physiology'],['skeleton','♧','Skeletal system'],['organs','♡','Heart & airway anatomy'],['respiratory','↔','Respiratory diagram'],['assessment','↔','Flowchart practice'],['mnemonics','?','SAMPLE & OPQRST'],['ecg','♡','ECG placement'],['breathing-sounds','◉','Breathing Sounds'],['breathing-conditions','◉','Breathing Conditions'],['breathing-practice','◉','Breathing Practice'],['shock','⚡','Types of shock'],['cards','▣','Flashcards'],['pharm-picture-cards','▣','Medication Picture Cards'],['communication-cards','▣','Communication & Documentation Flashcards'],['quiz','✓','Quizzes'],['exam','◷','Practice exams'],['progress','↗','My progress']];
const domains=['Scene Size-Up and Safety','Primary Assessment','Secondary Assessment','Patient Treatment and Transport','Operations'];
const app=document.querySelector('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={attempts:[],known:[]},view='home',search='',topic='',selectedSet='',drugFilter='',fieldFilter='',deck=[],cardIndex=0,flipped=false,session=null,storageAvailable=true;
try{const saved=JSON.parse(localStorage.getItem('emt-public-study-v1'));if(saved&&Array.isArray(saved.attempts)&&Array.isArray(saved.known)){state.attempts=saved.attempts.filter(x=>Number.isFinite(x.score)&&typeof x.date==='string'&&Array.isArray(x.answers)).slice(-100);state.known=saved.known.filter(x=>typeof x==='string')}}catch{storageAvailable=false}
function save(){try{localStorage.setItem('emt-public-study-v1',JSON.stringify(state))}catch{storageAvailable=false;document.querySelector('#message').textContent='This browser could not save progress. You can still study and review this session.';document.querySelector('#message').className='toast'}}
function heading(title,sub){return `<div class="intro"><div class="eyebrow">EMT STUDY ROOM</div><h1>${title}</h1><p class="muted">${sub}</p></div>`}
function source(x){return `<div class="source">${esc(x.source)}${x.sourceUrl?.startsWith('https://')?` · <a href="${esc(x.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open reference ↗</a>`:''}</div>`}
function filtered(type){return items.filter(x=>x.type===type&&(!(['question','card'].includes(type)&&selectedSet)||(selectedSet==='starter'?!x.set:x.set===selectedSet))&&(!drugFilter||x.drug===drugFilter)&&(!fieldFilter||x.field===fieldFilter)&&(!topic||x.topic===topic)&&[x.title,x.body,x.topic,x.source].join(' ').toLowerCase().includes(search.toLowerCase()))}
function controls(type){const available=[...new Set(items.filter(x=>x.type===type).map(x=>x.topic))];return `<div class="toolbar"><label class="search-label">Search ${type==='question'?'questions':type==='card'?'flashcards':'diagrams'}<input id="search" type="search" placeholder="Find a concept…" value="${esc(search)}" oninput="search=this.value;updateList()"></label><label class="filter-label">Topic<select id="topic-filter" onchange="topic=this.value;updateList()"><option value="">All topics</option>${available.map(t=>`<option value="${esc(t)}" ${topic===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label>${type==='question'?`<label class="filter-label">Study set<select id="set-filter" onchange="selectedSet=this.value;drugFilter='';fieldFilter='';render()"><option value="" ${!selectedSet?'selected':''}>All questions</option><option value="airway-images" ${selectedSet==='airway-images'?'selected':''}>Airway & Respiration · 70</option><option value="airway-review" ${selectedSet==='airway-review'?'selected':''}>Airway Basics & Suction · 28</option><option value="pharmacology" ${selectedSet==='pharmacology'?'selected':''}>Pharmacology · 63</option><option value="shock-identify" ${selectedSet==='shock-identify'?'selected':''}>Identify the shock · 8</option><option value="shock-signs" ${selectedSet==='shock-signs'?'selected':''}>Shock signs & symptoms · 8</option><option value="airway-deck" ${selectedSet==='airway-deck'?'selected':''}>Airway slide deck · 34</option><option value="medical-assessment" ${selectedSet==='medical-assessment'?'selected':''}>Medical Assessment slides · 21</option><option value="resp-emergencies" ${selectedSet==='resp-emergencies'?'selected':''}>Respiratory Emergencies · 30</option><option value="vitals-summary" ${selectedSet==='vitals-summary'?'selected':''}>Vital Signs · 11</option><option value="starter" ${selectedSet==='starter'?'selected':''}>Introductory questions · 15</option></select></label>`:''}${selectedSet==='pharmacology'?pharmFilters():''}</div>`}
function noMatch(){return '<div class="no-match"><h2>No matches yet.</h2><p class="muted">Try a different topic or search term. More course material can be added to the site over time.</p></div>'}
function navigate(next){const pharmRoute={'resp-emergencies-quiz':'quiz','pharm-dose-quiz':'quiz','pharm-quiz':'quiz','pharm-cards':'cards','shock-identify':'quiz','shock-signs':'quiz','medical-quiz':'quiz','medical-exam':'exam','vital-signs-exam':'exam','airway-deck-quiz':'quiz','airway-deck-exam':'exam','airway-deck-cards':'cards'}[next];const requested=next;if(next==='anatomy')next='anatomy-physiology';if(pharmRoute)next=pharmRoute;const review=next==='airway-review';const airway=next==='airway-test'||next==='airway-quiz';if(review)next='quiz';if(airway)next=next==='airway-test'?'exam':'quiz';if(!sections.some(x=>x[0]===next))next='home';if(session&&!session.done&&!confirm('Leave this practice session? Your unfinished answers will not be saved.'))return;session=null;if(requested==='anatomy')anatomyPdfIndex=ANATOMY_PDF_ROUNDS.findIndex(round=>round.diagram==='/diagrams/anatomy-directions.svg');view=next;search='';topic='';drugFilter='';fieldFilter='';selectedSet=pharmRoute?(requested==='resp-emergencies-quiz'?'resp-emergencies':requested==='vital-signs-exam'?'vitals-summary':requested.startsWith('airway-deck-')?'airway-deck':requested.startsWith('medical-')?'medical-assessment':requested.startsWith('shock-')?requested:'pharmacology'):review?'airway-review':airway?'airway-images':'';if(requested==='pharm-dose-quiz')fieldFilter='Dose / chart recall';cardIndex=0;flipped=false;const hash='#'+(pharmRoute?requested:review?'airway-review':airway?(view==='exam'?'airway-test':'airway-quiz'):view);if(hash!==location.hash && !(hash==='#body-systems' && location.hash.startsWith('#body-systems/')))history.replaceState(null,'',hash);render();window.scrollTo({top:0,behavior:'instant'});app.focus({preventScroll:true})}
const studyNavGroups = [
  ['Assessment',['vitals','mental-status','assessment','mnemonics','scenarios']],
  ['Emergencies',['ecg','cardiac-emergencies','breathing-sounds','breathing-conditions','breathing-practice','shock','pharm']],
  ['Anatomy & Physiology',['anatomy-study','body-systems','human-systems-quiz','anatomy-physiology','skeleton','organs','respiratory']],
  ['Pathophysiology',['pathophysiology','patho-lessons','patho-blanks','patho-diagrams','patho-quiz','airway-pathophysiology','airway-pathophysiology-practice']],
  ['Slide Decks',['course-anatomy-deck','course-pathophysiology-deck','course-airway-pathophysiology-deck','airway-deck-view','medical-deck-view','respiratory-deck-view','secondary-deck-view','course-resuscitation-deck','course-breathing-deck','course-pharmacology-deck','course-cardiac-deck']],
  ['Flashcards',['cards','airway-deck-cards','pharm-cards','pharm-picture-cards','communication-cards']],
  ['Study tools',['communication-documentation','hear','ichart','useful-files','summaries','secondary-assessment','reassessment','diagrams','quiz','exam','progress']]
];
const flashcardNavLabels = {
  cards: 'All text flashcards',
  'airway-deck-cards': 'Airway, Respiration & Ventilation',
  'pharm-cards': 'Pharmacology',
  'pharm-picture-cards': 'Medication Picture Cards',
  'communication-cards': 'Communication & Documentation'
};
function renderStudyNav(){
  const nav=document.querySelector('#nav');
  const activeKey = view === 'cards'
    ? ({pharmacology:'pharm-cards','airway-deck':'airway-deck-cards'}[selectedSet] || 'cards')
    : view === 'mental-review' ? 'mental-status' : view;
  nav.innerHTML=studyNavGroups.map(([name,keys])=>`<details class="study-nav-group" name="study-nav">
    <summary class="${keys.includes(activeKey)?'active':''}">${name==='Anatomy & Physiology'?'<span class="anatomy-nav-full">Anatomy &amp; Physiology</span><abbr class="anatomy-nav-short" title="Anatomy &amp; Physiology">A&amp;P</abbr>':name==='Pathophysiology'?'<span class="path-long">Pathophysiology</span><abbr class="path-short" title="Pathophysiology">Patho</abbr>':name}<span aria-hidden="true">⌄</span></summary>
    <div class="study-nav-options">${keys.map(key=>{
      const label=(key==='anatomy-physiology'?'Body diagrams':flashcardNavLabels[key]) || sections.find(section=>section[0]===key)[2];
      return `<button ${activeKey===key?'aria-current="page"':''} onclick="navigate('${key}')">${label}</button>`;
    }).join('')}</div>
  </details>`).join('');
}
document.addEventListener('click',event=>{
  const group=document.querySelector('.study-nav-group[open]');
  if(group&&!group.contains(event.target))group.open=false;
});
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  const group=document.querySelector('.study-nav-group[open]');
  if(group){group.open=false;group.querySelector('summary').focus();}
});
function render(){renderStudyNav();document.body.classList.toggle('ecg-page',view==='ecg');document.querySelector('#breadcrumb').textContent='Study room / '+sections.find(x=>x[0]===view)[2];if(SLIDE_DECKS[view]){slideDeckView(view);return}if(view==='home'){home();return}if(view==='cardiac-emergencies'){cardiacEmergencyStudy();return}if(view==='secondary-assessment'){secondaryAssessmentStudy();return}if(view==='communication-cards'){communicationFlashcards();return}if(view==='pharm-picture-cards'){app.innerHTML=heading('Medication Picture Cards','Choose a medication to see its course chart details.')+'<section class="contentcard pharm-games" id="pharm-picture-panel"></section>';medicationPictureCards(app.querySelector('#pharm-picture-panel'),items);return}if(view==='communication-documentation'){communicationStudy();return}if(view==='reassessment'){reassessmentStudy();return}if(view==='respiratory-emergencies'){respiratoryEmergencyStudy();return}if(view==='airway-slides'){airwayDeckStudy();return}if(view==='medical'){medicalStudy();return}if(view==='pharm'){pharmacology();return}if(view==='mental-status'){mentalStatusPractice();return}if(view==='mental-review'){mentalStatusReview();return}if(view==='vitals'){vitalsPractice();return}if(view==='vital-signs-review'){fillInSummaryStudy(FILL_IN_SUMMARIES.indexOf(VITALS_SUMMARY));return}if(view==='useful-files'){usefulFiles();return}if(view==='summaries'){fillInSummaryStudy();return}if(view==='primary-assessment-review'){fillInSummaryStudy(FILL_IN_SUMMARIES.indexOf(PRIMARY_SUMMARY));return}if(view==='ichart'){ichartPractice();return}if(view==='hear'){hearPractice();return}if(view==='scenarios'){dispatchPractice();return}if(view==='respiratory'){respiratoryPractice();return}if(view==='organs'){organPractice();return}if(view==='skeleton'){skeletonPractice();return}if(view==='airway-pathophysiology'||view==='airway-pathophysiology-practice'){airwayPathophysiologyStudy(view.endsWith('-practice'));return}if(view.startsWith('patho')){pathoStudy(view);return}if(view==='anatomy-study'){anatomyStudyOverview();return}if(view==='human-systems-quiz'){humanSystemsQuiz();return}if(view==='body-systems'){bodySystemsStudy();return}if(view==='anatomy-physiology'){anatomyPdfPractice();return}if(view==='assessment'){assessmentPractice();return}if(view==='mnemonics'){openHistoryPractice();return}if(view==='ecg'){ecgPractice();return}if(view==='breathing-practice'){breathingPractice();return}if(view==='breathing-conditions'){breathingConditionsStudy();return}if(view==='breathing-sounds'){breathingSoundsStudy();return}if(view==='shock'){shockStudy();return}if(view==='progress'){progress();return}const titles={diagrams:['See how it fits together.','Simple visual maps to connect the concepts.'],cards:['Give your memory a workout.','Think of your answer, then flip the card to check.'],quiz:['Practice with purpose.','Answer a question, read the explanation, and learn from the result.'],exam:['Put it all together.','A timed practice session with feedback after you finish.']};const type={diagrams:'diagram',cards:'card',quiz:'question',exam:'question'}[view];app.innerHTML=heading(...titles[view])+controls(type)+'<div id="listing"></div>';updateList()}
const HOME_CHAPTERS = [
  'anatomy-study', 'pathophysiology', 'airway-pathophysiology', 'airway-slides', 'medical',
  'secondary-assessment', 'reassessment', 'vitals', 'respiratory-emergencies',
  'cardiac-emergencies', 'pharm', 'shock', 'communication-documentation'
];

const HOME_TESTS = {
  exam: 'Timed practice exams', 'airway-test': 'Airway & Respiration test',
  'medical-exam': 'Medical Assessment test', 'vital-signs-exam': 'Vital Signs test',
  'airway-deck-exam': 'Airway Management test', quiz: 'Practice questions',
  'airway-pathophysiology-practice': 'Airway Pathophysiology Practice',
  'airway-review': 'Airway Basics & Suction quiz', 'patho-quiz': 'Pathophysiology quiz',
  'human-systems-quiz': 'Human Systems quiz', 'pharm-quiz': 'Pharmacology quiz',
  scenarios: 'Dispatch scenarios', 'breathing-practice': 'Breathing scenarios',
  'resp-emergencies-quiz': 'Respiratory Emergencies quiz'
};

const HOME_SEARCH_TOPICS = {
  ecg: 'EKG 12 lead electrode placement heart rhythm',
  vitals: 'blood pressure manual BP pulse respiration oxygen saturation spo2',
  'mental-status': 'consciousness AVPU alert oriented GCS Glasgow coma scale',
  'cardiac-emergencies': 'heart attack ACS myocardial infarction chest pain angina',
  'course-resuscitation-deck': 'CPR AED cardiac arrest chest compressions BLS',
  'airway-pathophysiology': 'choking foreign body obstruction gurgling stridor snoring suction positioning jaw thrust head tilt adjunct OPA NPA',
  'airway-pathophysiology-practice': 'choking gurgling stridor snoring suction positioning adjunct OPA NPA',
  'airway-slides': 'BVM bag valve mask oxygen ventilation aspiration airway management',
  'breathing-sounds': 'wheezing crackles rales rhonchi stridor auscultation lung sounds',
  'breathing-conditions': 'COPD asthma emphysema pulmonary edema bronchitis',
  'respiratory-emergencies': 'shortness of breath dyspnea respiratory distress difficulty breathing',
  respiratory: 'lungs alveoli gas exchange bronchial tree diffusion inhalation exhalation',
  organs: 'heart blood flow valves pharynx throat lungs',
  'anatomy-physiology': 'body planes regions abdominal quadrants directional terms midline laterality',
  skeleton: 'bones axial appendicular skull spine ribs vertebrae',
  'body-systems': 'integumentary skeletal muscular nervous endocrine cardiovascular lymphatic immune respiratory digestive urinary reproductive',
  pathophysiology: 'perfusion hypoxia oxygen delivery metabolism fluid balance',
  shock: 'hypovolemia blood loss cardiogenic distributive septic anaphylactic obstructive poor perfusion',
  pharm: 'medication drugs dose aspirin nitroglycerin naloxone epinephrine albuterol oral glucose',
  assessment: 'XABC ABC primary assessment flowchart patient assessment',
  mnemonics: 'SAMPLE OPQRST history symptoms allergies medications onset',
  hear: 'radio handoff hospital report communication',
  ichart: 'patient care report documentation charting',
  scenarios: 'dispatch scene size up PPE XABC transport scenarios'
};

function normalizeStudySearch(value) {
  return value.toLowerCase().match(/[a-z0-9]+/g)?.join(' ') || '';
}

function home() {
  const titles = new Map(sections.map(([route, , title]) => [route, title]));
  const categoryRoutes = {
    Chapters: HOME_CHAPTERS,
    'Slide decks': Object.keys(SLIDE_DECKS),
    'Practice tests': Object.keys(HOME_TESTS)
  };
  const indexedRoutes = new Set([...titles.keys(), ...Object.keys(HOME_TESTS)]);
  indexedRoutes.delete('home');
  const resources = [...indexedRoutes].map(route => {
    const deck = SLIDE_DECKS[route];
    const title = HOME_TESTS[route] || deck?.title || titles.get(route);
    const kind = deck ? 'Slide deck' : HOME_TESTS[route] ? 'Practice' : HOME_CHAPTERS.includes(route) ? 'Chapter' : 'Study tool';
    const terms = normalizeStudySearch([
      route, kind, HOME_SEARCH_TOPICS[route], HOME_SEARCH_TOPICS[deck?.study],
      ...deck?.slides?.map(slide => slide.title) || []
    ].join(' '));
    return {route, title, kind, terms, name: normalizeStudySearch(title)};
  });
  const byRoute = new Map(resources.map(resource => [resource.route, resource]));
  let pageSize = 6;
  let category = 'Chapters';
  let page = 0;

  app.innerHTML = `<section class="study-home">
    <h1>EMT Study Room</h1>
    <form class="study-home-search" role="search">
      <label for="study-home-query">Search study materials</label>
      <input id="study-home-query" type="search" autocomplete="off" placeholder="Try choking, EKG, or blood pressure">
      <button type="button" hidden data-home-clear>Clear</button>
    </form>
    <div class="study-home-tabs" role="group" aria-label="Browse study materials">
      ${Object.keys(categoryRoutes).map(name => `<button type="button" aria-pressed="${name === category}">${name}</button>`).join('')}
    </div>
    <section class="study-home-results" aria-label="Study materials">
      <p role="status"></p>
      <ul></ul>
      <div class="study-home-pages" aria-label="Browse pages">
        <button type="button" data-home-prev>← Previous</button>
        <span></span>
        <button type="button" data-home-next>Next →</button>
      </div>
    </section>
    <div class="study-home-shortcuts" aria-label="Quick links">
      <a href="#scenarios">Dispatch scenarios</a><a href="#cards">Flashcards</a>
      <a href="#diagrams">Diagrams</a><a href="#summaries">Summaries</a><a href="#progress">My progress</a>
    </div>
  </section>`;

  const input = app.querySelector('#study-home-query');
  const form = input.form;
  const clear = form.querySelector('[data-home-clear]');
  const tabs = [...app.querySelectorAll('.study-home-tabs button')];
  const results = app.querySelector('.study-home-results');
  const list = results.querySelector('ul');
  const status = results.querySelector('[role="status"]');
  const controls = results.querySelector('.study-home-pages');
  const prev = controls.querySelector('[data-home-prev]');
  const next = controls.querySelector('[data-home-next]');

  function showResources() {
    const query = normalizeStudySearch(input.value);
    const words = query.split(' ');
    const matches = query ? resources.map(resource => {
      const score = words.reduce((total, word) => {
        if (total < 0) return total;
        if (resource.name.split(' ').includes(word)) return total + 6;
        if (resource.name.includes(word)) return total + 3;
        if (resource.terms.includes(word)) return total + 1;
        return -1;
      }, 0);
      return {resource, score: score < 0 ? score : score + (resource.name.includes(query) ? 8 : 0)};
    }).filter(match => match.score > 0).sort((a, b) => b.score - a.score)
      .map(match => match.resource) : categoryRoutes[category].map(route => byRoute.get(route));

    const pages = Math.ceil(matches.length / pageSize);
    page = Math.min(page, Math.max(0, pages - 1));
    clear.hidden = !input.value;
    list.innerHTML = matches.slice(page * pageSize, (page + 1) * pageSize).map(({route, title, kind}) =>
      `<li><a href="#${esc(route)}"><span>${esc(title)}</span>${query ? `<small>${esc(kind)}</small>` : ''}<span class="study-home-arrow" aria-hidden="true">→</span></a></li>`
    ).join('');
    status.textContent = query ? (matches.length ? `${matches.length} ${matches.length === 1 ? 'match' : 'matches'}` : 'No matches. Try a shorter phrase or a related term.') : '';
    controls.hidden = pages <= 1;
    controls.querySelector('span').textContent = `${page + 1} / ${pages}`;
    prev.disabled = page === 0;
    next.disabled = page + 1 >= pages;
  }

  input.addEventListener('input', () => { page = 0; showResources(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    list.querySelector('a')?.click();
  });
  clear.onclick = () => { input.value = ''; page = 0; showResources(); input.focus(); };
  for (const tab of tabs) {
    tab.onclick = () => {
      category = tab.textContent;
      input.value = '';
      page = 0;
      for (const button of tabs) button.setAttribute('aria-pressed', String(button === tab));
      showResources();
    };
  }
  prev.onclick = () => { page--; showResources(); if (prev.disabled) next.focus(); };
  next.onclick = () => { page++; showResources(); if (next.disabled) prev.focus(); };
  const homePanel = input.closest('.study-home');
  function updatePageSize() {
    const size = Number(getComputedStyle(homePanel).getPropertyValue('--home-page-size')) || 6;
    if (size === pageSize) return;
    page = Math.floor(page * pageSize / size);
    pageSize = size;
    showResources();
  }
  updatePageSize();
  showResources();
  const layout = new ResizeObserver(() => {
    if (homePanel.isConnected) updatePageSize();
    else layout.disconnect();
  });
  layout.observe(homePanel);
}

function updateList(){if(session&&!session.done)session=null;const el=document.querySelector('#listing');if(!el)return;if(view==='diagrams'){const a=filtered('diagram');el.innerHTML=a.length?a.map(x=>`<article class="contentcard"><span class="tag">${esc(x.topic)}</span><h2>${esc(x.title)}</h2>${view==='diagrams'?`<a href="${esc(x.image)}" target="_blank" rel="noopener"><img class="diagram" src="${esc(x.image)}" alt="${esc(x.title)}" loading="lazy"></a>${x.practice?'<button class="primary" onclick="navigate(\'assessment\')">Practice: fill in the blanks →</button>':''}`:''}<div class="note">${esc(x.body)}</div>${source(x)}</article>`).join(''):noMatch();return}if(view==='cards'){deck=filtered('card');cardIndex=0;flipped=false;showCard();return}const bank=filtered('question');el.innerHTML=bank.length?`<div class="contentcard"><span class="tag">${bank.length} questions available</span><h2>${selectedSet==='resp-emergencies'?'Respiratory Emergencies · Slide Quiz':selectedSet==='vitals-summary'?'Vital Signs Exam':selectedSet==='airway-deck'?'Airway, Respiration & Ventilation · Slide practice':selectedSet==='medical-assessment'?'Medical Assessment · Slide practice':selectedSet==='shock-identify'?'Identify the type of shock':selectedSet==='shock-signs'?'Match the shock to its signs':selectedSet==='pharmacology'?(fieldFilter==='Dose / chart recall'?'Medication Dose Quiz · All 9 Drugs':'EMT Pharmacology · Chart review'):selectedSet==='airway-review'?'Airway Basics & Suction · Review quiz':selectedSet==='airway-images'?'Airway & Respiration · Course review':view==='exam'?'Ready for a practice exam?':'A focused round of practice.'}</h2>${selectedSet==='pharmacology'?'<p class="muted">Study the reviewed chart, with unit corrections and product-specific cautions. Filter by medication or recall category. Doses here support course recall; use current local protocols and product instructions for clinical care.</p>':''}${selectedSet==='airway-review'?'<p class="muted">Based on your 28 supplied questions, answers, and explanations. Questions 17, 19, 22, and 25 are clarified for trauma positioning, drainage, gag-reflex assessment, and exposure-based PPE.</p>':''}${selectedSet==='airway-images'?'<p class="muted">Adapted from course questions 1–70. Older or ambiguous items have been clarified; equipment-specific values are identified in the explanations. Use your current course and local protocols for skills practice.</p>':''}<p class="muted">${view==='exam'?'Allow one minute per question. You can move between questions and submit early. Explanations appear after submission.':'Questions and answer choices are shuffled. See an explanation after each answer.'}</p><label>Number of questions<select id="qcount">${[5,10,20,35,50].filter(n=>n<bank.length).concat(bank.length).map(n=>`<option value="${n}" ${['airway-images','airway-review','pharmacology','shock-identify','shock-signs','medical-assessment','airway-deck','vitals-summary','resp-emergencies'].includes(selectedSet)&&n===bank.length?'selected':''}>${n}${n===bank.length?' · full set':''}</option>`).join('')}</select></label><button class="primary" onclick="startSession()">Begin ${view==='exam'?'practice exam':'quiz'} →</button><p class="storage-note">Results save only in this browser. This is fixed multiple-choice practice, not the official adaptive NREMT exam.</p></div>`:noMatch()}
function showCard(){const el=document.querySelector('#listing');if(!deck.length){el.innerHTML=noMatch();return}const x=deck[cardIndex],known=state.known.includes(x.id);el.innerHTML=`<div class="sectiontitle"><p class="muted">Card ${cardIndex+1} of ${deck.length} · ${esc(x.topic)}</p><span class="pill">${known?'Marked familiar':'Practice recall'}</span></div><button class="flash" onclick="flipped=!flipped;showCard()" aria-label="${flipped?'Answer. '+esc(x.body)+'. Flip to prompt':'Prompt. '+esc(x.title)+'. Flip to reveal answer'}"><small>${flipped?'ANSWER':'PROMPT'}</small>${esc(flipped?x.body:x.title)}<span class="hint">Tap or press Enter to flip</span></button><div class="actions"><button onclick="moveCard(-1)" aria-label="Previous flashcard">← Previous</button><button class="primary" onclick="markCard('${x.id}')">${known?'Practice again':'I know this'}</button><button onclick="moveCard(1)" aria-label="Next flashcard">Next →</button></div><div class="bookmark-line"><span class="muted">${deck.filter(c=>state.known.includes(c.id)).length} of ${deck.length} marked familiar</span><button class="textbutton" onclick="shuffleDeck()">Shuffle cards</button></div>${source(x)}`}
function moveCard(d){cardIndex=(cardIndex+d+deck.length)%deck.length;flipped=false;showCard()}
function markCard(id){state.known=state.known.includes(id)?state.known.filter(x=>x!==id):[...state.known,id];save();showCard()}
function shuffle(a){const result=[...a];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
function shuffleDeck(){deck=shuffle(deck);cardIndex=0;flipped=false;showCard()}
function startSession(ids){const bank=ids?items.filter(x=>x.type==='question'&&ids.includes(x.id)):filtered('question');const count=ids?bank.length:Number(document.querySelector('#qcount').value);if(!bank.length)return;session={mode:view==='pharm'?'quiz':view,questions:shuffle(bank).slice(0,count).map(q=>({...q,choices:shuffle(q.options.map((text,index)=>({text,index})))})),answers:[],i:0,done:false,end:Date.now()+count*60000};document.querySelectorAll('.toolbar').forEach(x=>x.hidden=true);showQuestion()}
function showQuestion(){const s=session;if(!s||s.done)return;const q=s.questions[s.i],answered=s.answers[s.i]!==undefined;if(view==='pharm'){showMedicationQuestion(s,q,answered);return}document.querySelector('#listing').innerHTML=`<div class="contentcard"><div class="sectiontitle"><span class="tag">Question ${s.i+1} / ${s.questions.length} · ${esc(q.topic)}${q.sourceQuestion?' · Course Q'+q.sourceQuestion:''}</span>${s.mode==='exam'?'<span class="clock" id="clock" role="timer" aria-label="Time remaining"></span>':''}</div><div class="progress" aria-hidden="true"><div style="width:${(s.i+1)/s.questions.length*100}%"></div></div><h2>${esc(q.title)}</h2>${q.choices.map((choice,i)=>`<button class="answer ${answered?(s.mode==='quiz'?(choice.index===q.correct?'correct':s.answers[s.i]===choice.index?'wrong':''):s.answers[s.i]===choice.index?'selected':''):''}" onclick="answer(${choice.index})" ${answered&&s.mode==='quiz'?'disabled':''} ${s.mode==='exam'?`aria-pressed="${s.answers[s.i]===choice.index}"`:''}>${String.fromCharCode(65+i)}. ${esc(choice.text)}</button>`).join('')}${answered&&s.mode==='quiz'?`<div class="feedback" role="status"><b>${s.answers[s.i]===q.correct?'Correct.':'Keep this one in mind.'}</b><p>Correct answer: ${esc(q.options[q.correct])}</p><p>${esc(q.body)}</p>${source(q)}</div>`:''}<div class="question-actions">${s.mode==='exam'?`<button onclick="previousQuestion()" ${s.i===0?'disabled':''}>← Previous</button>`:'<span></span>'}<button class="primary" onclick="nextQuestion()" ${s.mode==='quiz'&&!answered?'disabled':''}>${s.i===s.questions.length-1?'Finish & review':'Next question →'}</button></div>${s.mode==='exam'?`<div class="quiz-jump" aria-label="Jump to a question">${s.questions.map((_,i)=>`<button class="${s.answers[i]!==undefined?'answered':''} ${s.i===i?'current':''}" onclick="jumpQuestion(${i})" aria-label="Question ${i+1}${s.answers[i]!==undefined?', answered':', unanswered'}" ${s.i===i?'aria-current="step"':''}>${i+1}</button>`).join('')}</div><div class="sectiontitle"><span class="muted">${s.answers.filter(x=>x!==undefined).length}/${s.questions.length} answered</span><button class="textbutton" onclick="submitExam()">Submit exam early</button></div>`:''}</div>`;tick()}
function answer(index){const s=session;if(!s||s.done||(s.mode==='quiz'&&s.answers[s.i]!==undefined))return;s.answers[s.i]=index;showQuestion()}
function nextQuestion(){if(!session||session.done)return;if(session.mode==='quiz'&&session.answers[session.i]===undefined)return;if(session.i<session.questions.length-1){session.i++;showQuestion()}else if(session.mode==='exam'){submitExam()}else finish()}
function previousQuestion(){if(session&&session.i>0){session.i--;showQuestion()}}
function jumpQuestion(i){if(session&&!session.done&&i>=0&&i<session.questions.length){session.i=i;showQuestion()}}
function submitExam(){if(!session||session.done)return;const missing=session.questions.length-session.answers.filter(x=>x!==undefined).length;if(missing&&!confirm(`Submit with ${missing} unanswered question${missing===1?'':'s'}? Unanswered questions count as incorrect.`))return;finish()}
function tick(){const s=session;if(!s||s.done||s.mode!=='exam')return;const left=Math.max(0,Math.ceil((s.end-Date.now())/1000)),el=document.querySelector('#clock');if(el){el.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');el.classList.toggle('urgent',left<=30)}if(left===0)finish(true)}
function finish(timedOut=false){const s=session;if(!s||s.done)return;s.done=true;const answers=s.questions.map((q,i)=>({id:q.id,correct:q.correct===s.answers[i],answer:s.answers[i]??null,domain:q.domain})),correct=answers.filter(x=>x.correct).length,score=Math.round(correct/answers.length*100);state.attempts.push({date:new Date().toISOString(),mode:s.mode,score,answers});state.attempts=state.attempts.slice(-100);save();const missed=answers.filter(x=>!x.correct).map(x=>x.id);if(view==='pharm'){document.querySelector('#listing').innerHTML=`<h2>Session complete</h2><p><strong>${correct} of ${answers.length} correct (${score}%).</strong></p><div class="actions"><button type="button" onclick="restartMedicationQuiz()">Practice again</button>${missed.length?`<button type="button" onclick="reviewMissed()">Retry missed (${missed.length})</button>`:''}</div>`;return}document.querySelector('#listing').innerHTML=`<section class="contentcard"><span class="tag">${timedOut?'Time is up':'Session complete'}</span><div class="result-score">${score}%</div><h2>${correct} of ${answers.length} correct.</h2><p class="muted">${score===100?'A strong round. Keep expanding the topics you practice.':'Every correction is a useful next step. Review the explanations below.'}</p><div class="toolbar"><button class="primary" onclick="restartPractice()">Practice again</button>${missed.length?`<button onclick="reviewMissed()">Retry missed questions (${missed.length})</button>`:''}<button onclick="navigate('progress')">My progress →</button></div><p class="storage-note">${storageAvailable?'Saved in this browser.':'Progress could not be saved in this browser.'} Practice accuracy is not an NREMT pass prediction.</p></section>`+s.questions.map((q,i)=>`<article class="contentcard"><span class="tag">${answers[i].correct?'Correct':'Review next'} · ${esc(q.topic)}</span><h3>${esc(q.title)}</h3><p>Your answer: ${esc(q.options[s.answers[i]]??'Not answered')}</p><p><b>Correct answer: ${esc(q.options[q.correct])}</b></p><div class="note">${esc(q.body)}</div>${source(q)}</article>`).join('');document.querySelector('#listing').scrollIntoView({behavior:'instant',block:'start'})}
function restartPractice(){session=null;render()}
function reviewMissed(){if(!session)return;const missed=session.questions.filter((q,i)=>q.correct!==session.answers[i]).map(q=>q.id);session=null;if(view!=='pharm'){view='quiz';render()}startSession(missed)}
function progress(){const latest=new Map();for(const a of state.attempts)for(const q of a.answers)if(items.some(x=>x.id===q.id))latest.set(q.id,q);const rows=domains.map(domain=>{const all=[...latest.values()].filter(q=>q.domain===domain);return {domain,count:all.length,score:all.length?Math.round(all.filter(x=>x.correct).length/all.length*100):null}});app.innerHTML=heading('Keep moving forward.','Your practice history and review topics, saved in this browser.')+`<div class="notice">No account or shared tracking. Clearing this browser’s site data removes this history, and it does not sync between devices.</div><section class="contentcard"><span class="tag">Your study snapshot</span><h2>${latest.size} unique questions practiced</h2><p class="muted">This uses your latest answer to each question. Repeating a question does not increase the number of unique questions.</p><div class="domainlist">${rows.map(r=>`<div class="domainrow"><div><b>${esc(r.domain)}</b><small>${r.count} unique questions · ${r.count===0?'Try this domain':r.score<80?'Review these concepts':'Keep building your coverage'}</small></div><strong>${r.score===null?'—':r.score+'%'}</strong><div class="domainbar"><i style="width:${r.score||0}%"></i></div></div>`).join('')}</div><p class="storage-note">These are practice results, not a validated readiness measure or passing standard. The ${items.filter(x=>x.type==='question').length}-question bank covers selected study topics.</p></section><div class="sectiontitle"><h2>Recent sessions</h2><span>${state.attempts.length} completed</span></div>`+(state.attempts.length?state.attempts.slice(-10).reverse().map(a=>`<div class="attempt"><b>${a.score}%</b><span>${a.mode==='exam'?'Timed practice':'Quiz'} · ${a.answers.length} questions</span><small>${esc(new Date(a.date).toLocaleDateString())}</small></div>`).join(''):'<div class="empty"><h2>Your first session starts here.</h2><p>Complete a quiz or practice exam to see your results.</p><button class="primary" onclick="navigate(\'quiz\')">Start a quiz →</button></div>')}
function currentStudyRoute(){return location.hash.startsWith('#body-systems/')?'body-systems':location.hash.slice(1)}
window.addEventListener('hashchange',()=>{const next=currentStudyRoute();if((next==='anatomy'||sections.some(x=>x[0]===next)||['airway-test','airway-quiz','airway-review','resp-emergencies-quiz','pharm-dose-quiz','pharm-quiz','pharm-cards','shock-identify','shock-signs','medical-quiz','medical-exam','vital-signs-exam','airway-deck-quiz','airway-deck-exam','airway-deck-cards'].includes(next))&&next!==view)navigate(next)});
window.addEventListener('beforeunload',e=>{if(session&&!session.done){e.preventDefault();e.returnValue=''}});
setInterval(tick,1000);

const BP_PRACTICES = [
  {number: 1, video: 'MMtXcCjFG-c', answer: '98/68', distractors: ['94/68', '98/64', '102/72']},
  {number: 4, video: 'MdmAjQF4Qy4', answer: '92/68', distractors: ['92/60', '96/68', '96/72']},
  {number: 5, video: 'RWg2704SABo', answer: '108/68', distractors: ['104/68', '108/64', '112/72']},
  {number: 6, video: '97sHyni7g0I', answer: '96/68', distractors: ['96/70', '98/66', '100/68']},
  ...['KnYfreaRQe4', 'HStWzOWZpB8', 'fDTbEffbyEc', 'iJjWt_OFRSg', 'CmYyj0WVs7M',
    'J7F7VKMe9yQ', 'kSpl8sJVN3k', '_TD--mTgdU8', '_M1AfeMXTCI', 'MCtoqxRfBi4']
    .map((video, index) => ({number: index + 7, video}))
];
let bpOrder = shuffle(BP_PRACTICES.map((_, index) => index));
let bpPracticeIndex = bpOrder[0];
const bpVisited = new Set();

function nextBpPractice() {
  let next = bpOrder.find(index => !bpVisited.has(index));
  if (next === undefined) {
    bpVisited.clear();
    bpOrder = shuffle(bpOrder);
    if (bpOrder[0] === bpPracticeIndex) [bpOrder[0], bpOrder[1]] = [bpOrder[1], bpOrder[0]];
    next = bpOrder[0];
  }
  switchBpPractice(next);
}

function vitalsPractice(index = bpPracticeIndex) {
  bpPracticeIndex = index;
  bpVisited.add(index);
  const practice = BP_PRACTICES[index];
  const choices = practice.answer ? shuffle([practice.answer, ...practice.distractors]) : [];
  const label = 'Video practice ' + practice.number;
  app.innerHTML = `<section class="bp-study">
    <div class="bp-toolbar">
      <h1>Vitals: Manual blood pressure</h1>
      <div class="bp-links">
        <a href="#vital-signs-review">Vital Signs Review</a>
        <a href="#vital-signs-exam">Vital Signs Exam</a>
      </div>
    </div>
    <section class="contentcard bp-panel">
      <div class="bp-practices">
        <label for="bp-practice-picker">Choose a practice</label>
        <select id="bp-practice-picker" onchange="switchBpPractice(Number(this.value))">
          ${bpOrder.map(i => `<option value="${i}" ${i === index ? 'selected' : ''}>Video practice ${BP_PRACTICES[i].number}</option>`).join('')}
        </select>
        <a href="https://www.youtube.com/watch?v=howTpdkHbyQ" target="_blank" rel="noopener">More sounds with answers ↗</a>
        <a href="https://www.youtube.com/watch?v=lKtfwiwHjLI" target="_blank" rel="noopener">Manual BP demo ↗</a>
      </div>
      <div class="bp-workspace">
        <div class="bp-video">
          <iframe title="Manual blood pressure video, practice ${practice.number}"
            src="https://www.youtube-nocookie.com/embed/${practice.video}?autoplay=1&amp;playsinline=1"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        </div>
        <div class="bp-question">
          <h2 id="bp-practice-heading" tabindex="-1">${label}</h2>
          ${practice.answer ? `<p>Watch the gauge, listen to the sounds, and choose a reading.</p>
            <div class="bp-choices" role="group" aria-label="Blood pressure readings">
              ${choices.map(choice => `<button type="button" data-bp-choice="${choice}">${choice} mmHg</button>`).join('')}
            </div>` : `<p>Listen for the first clear taps and when the sounds disappear. Record your reading for practice.</p>
            <div class="bp-choices">
              <label>Systolic <input type="text" inputmode="numeric" maxlength="3" size="4" autocomplete="off"> mmHg</label>
              <label>Diastolic <input type="text" inputmode="numeric" maxlength="3" size="4" autocomplete="off"> mmHg</label>
            </div>
            <p class="storage-note">Self-practice · Answer key unavailable</p>`}
          <div id="bp-feedback" role="status"></div>
          <div class="bp-actions">
            <button type="button" onclick="switchBpPractice(${index})">Replay &amp; retry</button>
            ${practice.answer ? '<button type="button" onclick="nextBpPractice()" id="bp-skip">Skip video</button>' : ''}
            <button type="button" id="bp-next" class="primary" ${practice.answer ? 'hidden' : ''} onclick="nextBpPractice()">Next →</button>
            <a class="bp-video-link" href="https://www.youtube.com/watch?v=${practice.video}" target="_blank" rel="noopener">Watch on YouTube ↗</a>
          </div>
        </div>
      </div>
    </section>
  </section>`;

  const buttons = app.querySelectorAll('[data-bp-choice]');
  const next = app.querySelector('#bp-next');
  const feedback = app.querySelector('#bp-feedback');
  for (const button of buttons) {
    button.onclick = () => {
      const correct = button.dataset.bpChoice === practice.answer;
      for (const option of buttons) {
        option.disabled = true;
        if (option.dataset.bpChoice === practice.answer) {
          option.classList.add(correct ? 'bp-correct' : 'bp-key');
          option.setAttribute('aria-label', `${practice.answer} mmHg, correct answer`);
        }
      }
      if (!correct) button.classList.add('bp-wrong');
      if (correct) feedback.textContent = 'Correct.';
      else {
        const [systolic, diastolic] = practice.answer.split('/');
        feedback.innerHTML = `<div class="bp-reading-guide">
          <strong>Correct reading: ${practice.answer} mmHg</strong>
          <ol>
            <li><b>First clear taps → ${systolic}.</b> This is systolic pressure.</li>
            <li><b>Final disappearance → ${diastolic}.</b> This is diastolic pressure.</li>
          </ol>
          <p>Watch the gauge while deflating the cuff about 2 mmHg per second.</p>
          <a href="https://www.ahajournals.org/doi/full/10.1161/CIR.0000000000000596" target="_blank" rel="noopener">AHA measurement guide ↗</a>
        </div>`;
        app.querySelector('.bp-study').classList.add('bp-missed');
      }
      app.querySelector('#bp-skip').hidden = true;
      next.hidden = false;
      next.focus({preventScroll: true});
    };
  }
}

function switchBpPractice(index) {
  vitalsPractice(index);
  document.querySelector('#bp-practice-heading').focus({preventScroll: true});
}


const MENTAL_CASES = [
  ['Waiting at the trailhead','The patient looks at you before you speak. They correctly give their name, the trailhead, the day and approximate time, and explain they called after twisting an ankle. They follow a two-part command.','A','4',4,5,6,'The day and clock time both check time. The reason EMS was called checks situation.'],
  ['After a fall','The patient tracks you with eyes already open and follows a two-part command. They give their name and recognize the parking lot and the fall, but insist it is Monday morning when it is Friday evening. They speak in full sentences.','A','3',4,4,6,'They are alert and oriented to person, place, and situation. Time is incorrect. Coherent but disoriented speech scores V4.'],
  ['In the ambulance','The patient’s eyes are open before you speak. They give their correct name, location, and date, but cannot explain why EMS was called. They follow a two-part command.','A','3',4,5,6,'Situation is missing for A&O ×4. The official GCS verbal criteria use name, place, and date, so the verbal score here is V5.'],
  ['On the couch','The patient’s eyes are closed until you call their name. They answer in sentences, correctly name themselves and their apartment, but give the wrong date and cannot explain why EMS is there. They follow a two-part command.','V','2',3,4,6,'They respond to voice. Two orientation domains are demonstrated, but spontaneous alertness is absent.'],
  ['On the floor','The patient does not respond to voice. With a pressure stimulus, they open their eyes, groan, and reach toward the source to stop it. They do not follow commands.','P','unknown',2,2,5,'Purposeful movement toward the stimulus is localization. Groaning provides no orientation answers.'],
  ['Beside a bicycle','The patient responds only to pressure. Their eyes stay closed. They say isolated, unrelated words and quickly pull their arm away without reaching toward the source.','P','unknown',1,3,4,'Pulling away is withdrawal. Recognizable isolated words score V3, but they do not establish orientation.'],
  ['On the gym floor','The patient’s eyes remain closed, and they make no sound. With pressure, their elbows bend slowly and both arms draw inward across the chest.','P','unknown',1,1,3,'Stereotyped inward arm flexion is abnormal flexion, also called decorticate posturing.'],
  ['At the base of the stairs','The patient’s eyes remain closed, and they make no sound. With pressure, both elbows straighten and the arms extend stiffly.','P','unknown',1,1,2,'Elbow extension in response to pressure is abnormal extension, also called decerebrate posturing.'],
  ['Found lying still','The patient does not open their eyes, make a sound, or move in response to voice or pressure. There is no factor preventing assessment of any component.','U','unknown',1,1,1,'There is no response across all three GCS components. Orientation cannot be assessed.']
];
const MENTAL_OPTIONS = {
  alertness: [['A','Alert'],['V','Responds to voice'],['P','Responds to pressure'],['U','Unresponsive']],
  orientation: [['4','4 domains'],['3','3 domains'],['2','2 domains'],['1','1 domain'],['0','0 domains'],['unknown','Cannot assess']],
  eye: [[4,'Spontaneous'],[3,'To sound'],[2,'To pressure'],[1,'None']],
  verbal: [[5,'Oriented'],[4,'Confused conversation'],[3,'Isolated words'],[2,'Sounds only'],[1,'None']],
  motor: [[6,'Follows commands'],[5,'Localizes'],[4,'Withdraws / normal flexion'],[3,'Abnormal flexion'],[2,'Extension'],[1,'None']]
};
let mentalCaseIndex = 0;

function mentalStatusPractice(move = 0) {
  mentalCaseIndex = (mentalCaseIndex + move + MENTAL_CASES.length) % MENTAL_CASES.length;
  const [title, observations, alertness, orientation, eye, verbal, motor, reason] = MENTAL_CASES[mentalCaseIndex];
  const fields = [
    ['alertness','Responsiveness (AVPU)',alertness],
    ['orientation','Orientation domains',orientation],
    ['eye','GCS eye opening',eye],
    ['verbal','GCS verbal response',verbal],
    ['motor','GCS motor response',motor]
  ];
  app.innerHTML = `<section class="mental-study">
    <div class="mental-toolbar">
      <h1>Mental status practice</h1>
      ${mentalModePicker('mental-status')}
    </div>
    <section class="contentcard mental-panel">
      <div class="mental-case">
        <label class="mental-picker" for="mental-case-picker">Choose a case
          <select id="mental-case-picker" onchange="switchMentalCase(Number(this.value) - mentalCaseIndex)">
            ${MENTAL_CASES.map(([name], index) => `<option value="${index}" ${index === mentalCaseIndex ? 'selected' : ''}>${esc(name)}</option>`).join('')}
          </select>
        </label>
        <h2 id="mental-case-heading" tabindex="-1">${esc(title)}</h2>
        <div class="mental-scene">
          <img src="/diagrams/mental-status-scenes.jpg" alt="" style="left:-${(mentalCaseIndex % 3) * 100}%;top:-${Math.floor(mentalCaseIndex / 3) * 100}%">
        </div>
        <p>${esc(observations)}</p>
      </div>
      <form id="mental-form">
        <div class="mental-fields">
          ${fields.map(([key,label]) => `<label>${label}
            <select name="${key}" required><option value="">Choose…</option>
              ${MENTAL_OPTIONS[key].map(([value,name]) => `<option value="${value}">${['eye','verbal','motor'].includes(key) ? value + ' · ' : ''}${name}</option>`).join('')}
            </select></label>`).join('')}
        </div>
        <div id="mental-feedback" role="status"></div>
        <div class="mental-actions">
          <button type="submit" class="primary">Check assessment</button>
          <button type="button" id="mental-revise" hidden>Edit answers</button>
          <button type="button" onclick="switchMentalCase(-1)">Previous case</button>
          <button type="button" onclick="switchMentalCase(1)">Next case →</button>
        </div>
      </form>
    </section>
  </section>`;
  const form = document.querySelector('#mental-form');
  const feedback = document.querySelector('#mental-feedback');
  const revise = document.querySelector('#mental-revise');
  revise.onclick = () => {
    form.classList.remove('mental-checked');
    feedback.innerHTML = '';
    revise.hidden = true;
    form.querySelector('select').focus({preventScroll: true});
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    const correct = fields.filter(([key,,value]) => answers.get(key) === String(value)).length;
    let orientationResult = 'Orientation cannot be assessed';
    if (orientation !== 'unknown') {
      orientationResult = alertness === 'A'
        ? 'A&O ×' + orientation
        : 'Oriented to ' + orientation + ' domains after a voice stimulus';
    }
    const response = MENTAL_OPTIONS.alertness.find(([value]) => value === alertness)[1];
    form.classList.add('mental-checked');
    revise.hidden = false;
    feedback.innerHTML =
      `<p><b>${correct}/5 correct</b> · ${response} · ${orientationResult}</p>
       <p><b>GCS ${eye + verbal + motor}</b> (E${eye} V${verbal} M${motor}). ${esc(reason)}</p>`;
  });
}

function mentalModePicker(current) {
  return `<label class="mental-picker" for="mental-mode">Mental status
    <select id="mental-mode" onchange="navigate(this.value)">
      <option value="mental-status" ${current === 'mental-status' ? 'selected' : ''}>Practice cases</option>
      <option value="mental-review" ${current === 'mental-review' ? 'selected' : ''}>Review AVPU, orientation, and GCS</option>
    </select>
  </label>`;
}

function mentalStatusReview() {
  app.innerHTML = `<section class="mental-study mental-review">
    <div class="mental-toolbar">
      <h1>Mental status review</h1>
      ${mentalModePicker('mental-review')}
    </div>
    <section class="contentcard mental-review-panel">
      <label class="mental-picker" for="mental-topic">Choose a review topic
        <select id="mental-topic">
          <option value="avpu">AVPU</option>
          <option value="orientation">Orientation</option>
          <option value="gcs">Glasgow Coma Scale</option>
          <option value="example">Worked example</option>
        </select>
      </label>
      <section data-mental-topic="avpu">
        <h2>Level of responsiveness (AVPU)</h2>
        <dl>
          <dt><strong>A · Alert</strong></dt><dd>Awake and engages spontaneously. An alert patient can still be confused.</dd>
          <dt><strong>V · Responds to voice</strong></dt><dd>First opens their eyes, speaks, or moves when spoken to.</dd>
          <dt><strong>P · Responds to pressure</strong></dt><dd>Voice gets no response, but pressure produces eye opening, a sound, or movement.</dd>
          <dt><strong>U · Unresponsive</strong></dt><dd>No response to voice or pressure.</dd>
        </dl>
      </section>
      <section data-mental-topic="orientation" hidden>
        <h2>Orientation domains</h2>
        <ul>
          <li><strong>Person</strong> — “What’s your name?”</li>
          <li><strong>Place</strong> — “Where are you right now?”</li>
          <li><strong>Time</strong> — “What day is it?” or “About what time is it?” Both prompts test one domain.</li>
          <li><strong>Situation</strong> — “What happened?” or “Why are we here?”</li>
        </ul>
        <p>Count the domains the patient answers correctly. Choose <strong>0 domains</strong> if they give usable answers and miss all four. Choose <strong>Cannot assess</strong> if they cannot give usable answers, such as when they only groan. A patient who wakes to voice can answer orientation questions after waking and still score V on AVPU.</p>
      </section>
      <section data-mental-topic="gcs" hidden>
        <h2>Glasgow Coma Scale (GCS)</h2>
        <p>Score the best observed response in each category, then add E + V + M.</p>
        <div class="mental-score-table">
          <table>
            <thead><tr><th scope="col">Score</th><th scope="col">Eye (E)</th><th scope="col">Verbal (V)</th><th scope="col">Motor (M)</th></tr></thead>
            <tbody>
              <tr><th scope="row">6</th><td>—</td><td>—</td><td>Follows commands</td></tr>
              <tr><th scope="row">5</th><td>—</td><td>Correctly gives name, place, and date</td><td>Localizes by reaching toward the stimulus to stop it</td></tr>
              <tr><th scope="row">4</th><td>Opens spontaneously</td><td>Coherent conversation with disorientation</td><td>Withdraws by quickly pulling away</td></tr>
              <tr><th scope="row">3</th><td>Opens to sound</td><td>Recognizable, isolated words</td><td>Abnormal flexion with arms drawing inward</td></tr>
              <tr><th scope="row">2</th><td>Opens to pressure</td><td>Sounds only, such as groans</td><td>Abnormal extension with elbows straightening</td></tr>
              <tr><th scope="row">1</th><td>No eye opening</td><td>No verbal response</td><td>No motor response</td></tr>
            </tbody>
          </table>
        </div>
        <p>A patient who gives their correct name, place, and date can score <strong>V5</strong> even if they miss situation and demonstrate three of the four orientation domains.</p>
      </section>
      <section data-mental-topic="example" hidden>
        <h2>Worked example</h2>
        <p>A patient opens their eyes when you call their name, speaks in sentences, gives their correct name and location, gets the date wrong, cannot explain why EMS is there, and follows commands.</p>
        <ul>
          <li><strong>AVPU V</strong> — First responds to voice.</li>
          <li><strong>2 orientation domains</strong> — Demonstrates person and place.</li>
          <li><strong>GCS 13 (E3 V4 M6)</strong> — Eyes open to sound, conversation shows disorientation, and the patient follows commands.</li>
        </ul>
      </section>
      <p class="source"><a href="https://www.glasgowcomascale.org/downloads/GCS-Assessment-Aid-English.pdf" target="_blank" rel="noopener">Official GCS assessment aid</a> · <a href="https://www.ncbi.nlm.nih.gov/books/NBK615348/table/ch7.tab1/" target="_blank" rel="noopener">Mental status assessment reference</a></p>
    </section>
  </section>`;
  const topic = app.querySelector('#mental-topic');
  topic.onchange = () => {
    for (const section of app.querySelectorAll('[data-mental-topic]')) {
      section.hidden = section.dataset.mentalTopic !== topic.value;
    }
  };
}

function switchMentalCase(move) {
  mentalStatusPractice(move);
  document.querySelector('#mental-case-heading').focus({preventScroll: true});
}


const HEAR_CASES = [
  [
    "Shortness of breath",
    "River Hospital",
    "12",
    3,
    "68-year-old woman",
    "Sudden shortness of breath. Suspected COPD exacerbation with increased work of breathing.",
    "Positioned upright and administered oxygen. Work of breathing improved.",
    "BP 146/84, HR 112, RR 26, SpO₂ 94% on oxygen.",
    "7 minutes",
    "BP 154/90, HR 120, RR 32, SpO₂ 87% on room air."
  ],
  [
    "Fall with leg injury",
    "Valley Hospital",
    "8",
    2,
    "34-year-old man",
    "Left lower leg pain and deformity after a fall. Suspected fracture. No major external bleeding observed.",
    "Splinted the left leg. Distal pulse and sensation remained intact.",
    "BP 128/76, HR 96, RR 18, SpO₂ 98% on room air.",
    "12 minutes",
    "BP 136/82, HR 104, RR 20, SpO₂ 98% on room air."
  ],
  [
    "Abdominal pain",
    "River Hospital",
    "21",
    1,
    "42-year-old woman",
    "Right lower quadrant abdominal pain with nausea. Cause undetermined. No immediate life threats identified on reassessment.",
    "Positioned for comfort and reassessed during transport. No medications given.",
    "BP 118/74, HR 88, RR 16, SpO₂ 99% on room air.",
    "15 minutes",
    "BP 124/78, HR 94, RR 18, SpO₂ 99% on room air."
  ]
];
let hearIndex = 0;
function hearPractice() {
  const [title,hospital,medic,code,patient,problem,care,vitals,eta,initial] = HEAR_CASES[hearIndex];
  const report = hospital + ', this is Medic ' + medic + ' with a Code ' + code +
    ' report. We’re inbound with a ' + patient + '. ' + problem + ' ' + care +
    ' Latest vitals: ' + vitals + ' ETA ' + eta + '. Any questions?';
  const checklist = [
    'Address the receiving hospital, identify your unit, and state the assigned report code.',
    'Give the patient’s age and sex.',
    'Summarize the chief complaint, suspected cause, and immediate life threats.',
    'Describe interventions and the patient’s response.',
    'Give the last set of vitals and relevant oxygen support.',
    'State your ETA.',
    'Ask the hospital if they have any questions.'
  ];
  app.innerHTML = heading('Practice HEAR reports', 'Hospital Emergency Ambulance Radio · Give a brief report from the ambulance while en route.') + `
    <section class="contentcard">
      <h2>Hey you, it’s me.</h2>
      <p>“[Hospital], this is Medic [number] with a Code [1–3] report.”</p>
      <p>Age and sex → chief complaint, differential and life threats → interventions → last vitals → ETA → questions.</p>
      <details>
        <summary>HEAR report guidance script</summary>
        <blockquote>
          <p>“Hospital <strong>[hospital name]</strong>, this is <strong>[certification level, unit number]</strong>. We are transporting <strong>[transport code]</strong> with a <strong>[patient’s age, reported gender]</strong>.</p>
          <p>They are complaining of <strong>[chief complaint / differential diagnosis]</strong>. I have administered/assisted <strong>[interventions, e.g., EPI, Nitro, ASA, Glucose]</strong> with or without change <strong>[patient response, e.g., chest pain relieved, mentation improved]</strong>.</p>
          <p>Their vital signs are currently <strong>[BP, HR, RR, SpO₂, CBG, etc.]</strong>. We are about <strong>[ETA]</strong>. Do you have any questions?”</p>
        </blockquote>
        <p class="source"><a href="https://openoregon.pressbooks.pub/emslabmanual/chapter/calling-in-hear-reports/" target="_blank" rel="noopener noreferrer">Calling in HEAR Reports · Oregon EMS Psychomotor Skills Lab Manual</a></p>
      </details>
    </section>
    <section class="contentcard">
      <label>Practice case <select id="hear-case">${HEAR_CASES.map(([name],i)=>`<option value="${i}" ${i===hearIndex?'selected':''}>${esc(name)}</option>`).join('')}</select></label>
      <h2>${esc(title)}</h2>
      <p>You’re en route to ${esc(hospital)} in Medic ${medic}. Your assigned report code is ${code}. ETA ${esc(eta)}.</p>
      <ul>
        <li><strong>Patient</strong> · ${esc(patient)}</li>
        <li><strong>Findings</strong> · ${esc(problem)}</li>
        <li><strong>Care and response</strong> · ${esc(care)}</li>
        <li><strong>Initial vitals</strong> · ${esc(initial)}</li>
        <li><strong>Last set of vitals</strong> · ${esc(vitals)}</li>
      </ul>
      <p>Say your report out loud or write it below. Then compare it with the checklist and sample report.</p>
      <label for="hear-draft">Your report</label>
      <textarea id="hear-draft" rows="5" style="display:block;width:100%" placeholder="Receiving hospital, this is Medic…"></textarea>
      <details><summary>Review checklist and sample report</summary>
        <ul>${checklist.map(item=>`<li><label><input type="checkbox"> ${esc(item)}</label></li>`).join('')}</ul>
        <p><strong>Sample transmission</strong></p>
        <blockquote>${esc(report)}</blockquote>
      </details>
    </section>
    <section class="contentcard">
      <h2>Live Listening</h2>
      <p>Listen for the unit ID, patient summary, latest vitals, and ETA when a hospital report comes through.</p>
      <a href="https://openmhz.com/system/pdx2?filter-type=talkgroup&amp;filter-code=" target="_blank" rel="noopener noreferrer">Open Portland radio on OpenMHz ↗</a>
    </section>`;
  const picker = app.querySelector('#hear-case');
  picker.addEventListener('change', () => {
    hearIndex = Number(picker.value);
    hearPractice();
    app.querySelector('#hear-case').focus();
  });
}


const ICHART_CASES = [
  {
    "title": "Chest discomfort at home",
    "scene": "Medic 12 was dispatched for chest discomfort and found a 58-year-old man seated at his kitchen table. At 14:10, while carrying groceries, he developed substernal pressure that worsens with exertion, eases with rest, and radiates to his left arm. He rates it 7/10 and reports nausea. No known allergies. Takes lisinopril and atorvastatin. History of hypertension and high cholesterol. Last ate at noon. He is alert, pale, and diaphoretic. At 14:24, BP 148/86, HR 104, RR 20, SpO₂ 97% on room air. The crew obtained an ECG and reassessed him. At 14:31, pain was 5/10. He was transported to River Hospital and care was transferred to the ED nurse.",
    "focus": "SAMPLE and OPQRST",
    "answers": [
      "Medic 12 dispatched for chest discomfort. Found a 58-year-old man seated at home.",
      "Substernal pressure radiating to the left arm with nausea.",
      "No known allergies. Takes lisinopril and atorvastatin. History of hypertension and high cholesterol. Last ate at noon. Pressure began at 14:10 while carrying groceries. Exertion worsens it and rest eases it. Initial severity 7/10.",
      "Alert, pale, and diaphoretic. At 14:24, BP 148/86, HR 104, RR 20, SpO₂ 97% on room air.",
      "ECG obtained and patient reassessed. Reported pain 5/10 at 14:31.",
      "Transported to River Hospital. Care transferred to ED nurse."
    ]
  },
  {
    "title": "Sudden weakness at a café",
    "scene": "Medic 8 responded to a café for sudden weakness in a 71-year-old woman. A witness reports she was last known well at 09:05 and first noticed symptoms at 09:20. She is alert and reports no pain. Exam shows new trouble maintaining balance, no reported vision change, right facial droop, right arm drift, and slurred speech. BP 172/94, HR 88, RR 18, SpO₂ 97% on room air, CBG 104 mg/dL. No known allergies. Takes apixaban for atrial fibrillation. Last ate breakfast at 08:00. The crew checked glucose, reassessed speech and arm drift with no change, and notified the receiving stroke center. Care was transferred to the stroke team.",
    "focus": "SAMPLE and BE FAST",
    "answers": [
      "Medic 8 responded to a café for sudden weakness in a 71-year-old woman.",
      "Sudden weakness with speech difficulty. Patient reports no pain.",
      "Witness reports last known well 09:05 and symptoms first noticed 09:20. No known allergies. Takes apixaban for atrial fibrillation. Last ate at 08:00.",
      "Alert. New balance difficulty, no reported vision change, right facial droop, right arm drift, and slurred speech. BP 172/94, HR 88, RR 18, SpO₂ 97% on room air, CBG 104 mg/dL.",
      "Glucose checked. Speech and arm drift unchanged on reassessment. Receiving stroke center notified.",
      "Transported to the receiving stroke center. Care transferred to the stroke team."
    ]
  }
];
const ICHART_FIELDS = [
  ['I · Incident','Dispatch reason, unit, scene, and how you found the patient.'],
  ['C · Chief complaint','The patient’s main concern in their own words when available.'],
  ['H · History','Relevant SAMPLE findings and symptom details from OPQRST.'],
  ['A · Assessment','Objective findings, vitals, and relevant focused exam findings such as BE FAST.'],
  ['R · Rx / Treatment','What you did, when it happened if known, and the patient’s response.'],
  ['T · Transport','Destination, status during transport, and transfer of care.']
];
let ichartIndex = 0;
const ichartDrafts = ICHART_CASES.map(() => ICHART_FIELDS.map(() => ''));

function ichartPractice() {
  const scenario = ICHART_CASES[ichartIndex];
  app.innerHTML = heading('ICHART documentation practice','Read the call and write a patient care narrative in six parts.') + `
    <section class="contentcard">
      <label>Practice case <select id="ichart-case">${ICHART_CASES.map(({title},i)=>`<option value="${i}" ${i===ichartIndex?'selected':''}>${esc(title)}</option>`).join('')}</select></label>
      <h2>${esc(scenario.title)}</h2>
      <p>${esc(scenario.scene)}</p>
      <p><strong>Practice focus</strong> · ${esc(scenario.focus)}</p>
      <details><summary>Review SAMPLE, OPQRST, and BE FAST</summary>
        <p><strong>SAMPLE</strong> · Signs and symptoms, Allergies, Medications, Pertinent past history, Last oral intake, Events leading up to the call.</p>
        <p><strong>OPQRST</strong> · Onset, Provocation or palliation, Quality, Region or radiation, Severity, Time course.</p>
        <p><strong>BE FAST</strong> · Balance, Eyes (vision), Face, Arm, Speech, Time. In the stroke case, document last known well and when symptoms were first noticed as separate times.</p>
      </details>
    </section>
    <section class="contentcard">
      <h2>Write your narrative</h2>
      <p>Use the facts provided. Attribute information from witnesses and document any gaps as unknown.</p>
      ${ICHART_FIELDS.map(([label,hint],i)=>`<div style="margin-bottom:1rem">
        <label for="ichart-${i}"><strong>${esc(label)}</strong></label>
        <p class="muted" id="ichart-hint-${i}">${esc(hint)}</p>
        <textarea id="ichart-${i}" aria-describedby="ichart-hint-${i}" data-ichart-field="${i}" rows="3" style="display:block;width:100%">${esc(ichartDrafts[ichartIndex][i])}</textarea>
      </div>`).join('')}
      <details><summary>Compare with a sample ICHART narrative</summary>
        ${ICHART_FIELDS.map(([label],i)=>`<p><strong>${esc(label)}</strong> · ${esc(scenario.answers[i])}</p>`).join('')}
      </details>
      <p class="source"><a href="https://emtresource.com/resources/documentation/ichart/" target="_blank" rel="noopener noreferrer">ICHART documentation reference · EMT Resource</a></p>
    </section>`;
  const picker = app.querySelector('#ichart-case');
  picker.addEventListener('change', () => {
    ichartIndex = Number(picker.value);
    ichartPractice();
    app.querySelector('#ichart-case').focus();
  });
  app.querySelectorAll('[data-ichart-field]').forEach(field => {
    field.addEventListener('input', () => {
      ichartDrafts[ichartIndex][Number(field.dataset.ichartField)] = field.value;
    });
  });
}

function usefulFiles() {
  app.innerHTML = heading('Useful Files', 'Forms and reference materials for EMT practice.') + `
    <section class="contentcard">
      <h2>EMS Patient Care Report (PCR)</h2>
      <p>U.S. Forest Service · FS-6900 · PDF</p>
      <a class="button" href="https://www.fs.usda.gov/sites/default/files/FS-6900-EMS-PCR-Form.pdf" target="_blank" rel="noopener noreferrer">Open PCR form (PDF) ↗</a>
    </section>`;
}

const initialHash=currentStudyRoute();if(initialHash==='resp-emergencies-quiz'){view='quiz';selectedSet='resp-emergencies'}else if(initialHash==='vital-signs-exam'){view='exam';selectedSet='vitals-summary'}else if(['airway-deck-quiz','airway-deck-exam','airway-deck-cards'].includes(initialHash)){view={'airway-deck-quiz':'quiz','airway-deck-exam':'exam','airway-deck-cards':'cards'}[initialHash];selectedSet='airway-deck'}else if(['medical-quiz','medical-exam'].includes(initialHash)){view=initialHash==='medical-exam'?'exam':'quiz';selectedSet='medical-assessment'}else if(['shock-identify','shock-signs'].includes(initialHash)){view='quiz';selectedSet=initialHash}else if(initialHash==='pharm-dose-quiz'){view='quiz';selectedSet='pharmacology';fieldFilter='Dose / chart recall'}else if(['pharm-quiz','pharm-cards'].includes(initialHash)){view={'pharm-quiz':'quiz','pharm-cards':'cards'}[initialHash];selectedSet='pharmacology'}else if(initialHash==='airway-review'){view='quiz';selectedSet='airway-review'}else if(['airway-test','airway-quiz'].includes(initialHash)){view=initialHash==='airway-test'?'exam':'quiz';selectedSet='airway-images'}else{view=sections.some(x=>x[0]===initialHash)?initialHash:'home'}render();

function pharmFilters(){return `<label class="filter-label">Medication<select onchange="drugFilter=this.value;updateList()"><option value="">All nine medications</option>${(window.PHARMACOLOGY||[]).map(d=>`<option value="${esc(d.name)}" ${drugFilter===d.name?'selected':''}>${esc(d.name)}</option>`).join('')}</select></label><label class="filter-label">Recall category<select onchange="fieldFilter=this.value;updateList()"><option value="">All seven categories</option>${[...new Set(items.filter(x=>x.set==='pharmacology'&&x.field).map(x=>x.field))].map(f=>`<option value="${esc(f)}" ${fieldFilter===f?'selected':''}>${esc(f)}</option>`).join('')}</select></label>` }
function pharmacology() {
  app.innerHTML = `<section class="pharm-study">
    <div class="shock-toolbar">
      <h1>Pharmacology</h1>
      <div class="shock-picker">
        <label for="pharm-game-picker">Choose a brain game</label>
        <select id="pharm-game-picker">
          <option value="cards">Medication Picture Cards</option>
          <option value="bag">Pack the EMT Bag</option>
          <option value="call">Medication Dispatch</option>
          <option value="pharm-quiz">Medication Quiz</option>
          <option value="pharm-dose-quiz">Dose Quiz</option>
        </select>
      </div>
    </div>
    <div id="pharm-game-panel" class="contentcard pharm-games"></div>
  </section>`;
  medicationPractice(app, items);
}
