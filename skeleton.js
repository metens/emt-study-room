'use strict';
const SKELETON_SETS={overlay:{
 "title": "Skeleton overlay",
 "image": "skeleton-overlay.svg",
 "practice": "/diagrams/skeleton-overlay-practice.svg",
 "crop": 0,
 "height": 706,
 "note": "Use the callout lines to identify bones in the anterior view.",
 "masks": [],
 "labels": [
  [
   "Parietal bone",
   [
    8,
    18,
    151,
    26
   ],
   [
    "parietal"
   ],
   ""
  ],
  [
   "Skull",
   [
    8,
    50,
    151,
    26
   ],
   [
    "cranium"
   ],
   ""
  ],
  [
   "Temporal bone",
   [
    8,
    82,
    151,
    26
   ],
   [
    "temporal"
   ],
   ""
  ],
  [
   "Mandible",
   [
    8,
    114,
    151,
    26
   ],
   [
    "lower jaw"
   ],
   ""
  ],
  [
   "Clavicle",
   [
    8,
    146,
    151,
    26
   ],
   [
    "collarbone"
   ],
   ""
  ],
  [
   "Humerus",
   [
    8,
    185,
    151,
    26
   ],
   [
    "upper arm bone"
   ],
   ""
  ],
  [
   "Vertebral column",
   [
    8,
    234,
    151,
    26
   ],
   [
    "spine",
    "spinal column"
   ],
   ""
  ],
  [
   "Ilium",
   [
    8,
    274,
    151,
    26
   ],
   [],
   ""
  ],
  [
   "Radius",
   [
    8,
    306,
    151,
    26
   ],
   [],
   ""
  ],
  [
   "Coccyx",
   [
    8,
    338,
    151,
    26
   ],
   [
    "tailbone"
   ],
   ""
  ],
  [
   "Ischium",
   [
    8,
    370,
    151,
    26
   ],
   [],
   ""
  ],
  [
   "Carpals",
   [
    8,
    402,
    151,
    26
   ],
   [
    "wrist bones"
   ],
   ""
  ],
  [
   "Metacarpals",
   [
    8,
    434,
    151,
    26
   ],
   [
    "palm bones"
   ],
   ""
  ],
  [
   "Hand phalanges",
   [
    8,
    466,
    151,
    26
   ],
   [
    "phalanges",
    "finger bones"
   ],
   ""
  ],
  [
   "Femur",
   [
    8,
    498,
    151,
    26
   ],
   [
    "thigh bone"
   ],
   ""
  ],
  [
   "Patella",
   [
    8,
    530,
    151,
    26
   ],
   [
    "kneecap"
   ],
   ""
  ],
  [
   "Tibia",
   [
    8,
    562,
    151,
    26
   ],
   [
    "shinbone"
   ],
   ""
  ],
  [
   "Cranial portion",
   [
    550,
    18,
    151,
    26
   ],
   [
    "cranial",
    "braincase"
   ],
   ""
  ],
  [
   "Frontal bone",
   [
    550,
    50,
    151,
    26
   ],
   [
    "frontal"
   ],
   ""
  ],
  [
   "Facial portion",
   [
    550,
    82,
    151,
    26
   ],
   [
    "facial",
    "facial bones"
   ],
   ""
  ],
  [
   "Maxilla",
   [
    550,
    114,
    151,
    26
   ],
   [
    "upper jaw",
    "maxillae"
   ],
   ""
  ],
  [
   "Cervical vertebrae",
   [
    550,
    146,
    151,
    26
   ],
   [
    "cervical spine"
   ],
   ""
  ],
  [
   "Scapula",
   [
    550,
    178,
    151,
    26
   ],
   [
    "shoulder blade"
   ],
   ""
  ],
  [
   "Sternum",
   [
    550,
    210,
    151,
    26
   ],
   [
    "breastbone"
   ],
   ""
  ],
  [
   "Thoracic vertebrae",
   [
    550,
    242,
    151,
    26
   ],
   [
    "thoracic spine",
    "thoracic"
   ],
   ""
  ],
  [
   "Ribs",
   [
    550,
    274,
    151,
    26
   ],
   [
    "rib cage"
   ],
   ""
  ],
  [
   "Lumbar vertebrae",
   [
    550,
    306,
    151,
    26
   ],
   [
    "lumbar spine"
   ],
   ""
  ],
  [
   "Ulna",
   [
    550,
    338,
    151,
    26
   ],
   [],
   ""
  ],
  [
   "Pelvic girdle",
   [
    550,
    370,
    151,
    26
   ],
   [
    "pelvis",
    "hip bones",
    "hip bone",
    "coxal bones"
   ],
   ""
  ],
  [
   "Sacrum",
   [
    550,
    402,
    151,
    26
   ],
   [],
   ""
  ],
  [
   "Pubis",
   [
    550,
    434,
    151,
    26
   ],
   [
    "pubic bone"
   ],
   ""
  ],
  [
   "Fibula",
   [
    550,
    568,
    151,
    26
   ],
   [],
   ""
  ],
  [
   "Tarsals",
   [
    550,
    610,
    151,
    26
   ],
   [
    "ankle bones"
   ],
   ""
  ],
  [
   "Metatarsals",
   [
    550,
    642,
    151,
    26
   ],
   [
    "foot metatarsals"
   ],
   ""
  ],
  [
   "Foot phalanges",
   [
    550,
    674,
    151,
    26
   ],
   [
    "toe bones",
    "phalanges"
   ],
   ""
  ]
 ]
}};
for(const set of Object.values(SKELETON_SETS))set.labels=set.labels.map(([answer,box,aliases,hint],id)=>({id,answer,box,aliases,hint}));
let skeletonSet='overlay';const skeletonRounds={overlay:{}};let skeletonRevealed=false;
function skeletonNormalize(v){return String(v??'').toLowerCase().trim().replace(/[()]/g,'').replace(/[-–]/g,' ').replace(/\s+/g,' ')}
function skeletonCorrect(x,v){return [x.answer,...x.aliases].some(a=>skeletonNormalize(a)===skeletonNormalize(v))}
function switchSkeleton(key){if(!SKELETON_SETS[key])return;skeletonSet=key;skeletonRevealed=false;skeletonPractice()}
function skeletonPractice(){
  const set=SKELETON_SETS[skeletonSet], answers=skeletonRounds[skeletonSet];
  app.innerHTML=`<section class="anatomy-compact skeleton-study">
    <div class="anatomy-toolbar">
      <h1>Skeletal system: name each bone</h1>
      <div class="anatomy-actions">
        <button class="primary" onclick="checkSkeleton()">Check answers</button>
        <button onclick="revealSkeleton()">Reveal answers</button>
        <button onclick="resetSkeleton()">Try again</button>
      </div>
    </div>
    <p id="skeleton-status" role="status" aria-live="polite">${set.labels.length} blanks · Press Enter to check the current blank.</p>
    <div class="anatomy-fit"><div class="anatomy-vector-canvas" style="--diagram-ratio: ${709/set.height}; aspect-ratio: 709 / ${set.height}">
      <img src="${set.practice}" width="709" height="${set.height}" alt="Anterior skeleton with bone callouts">
      ${set.labels.map(x=>{
        const [left,top,width,height]=x.box;
        return `<label class="anatomy-blank skeleton-blank" style="left:${left/709*100}%;top:${top/set.height*100}%;width:${width/709*100}%;height:${height/set.height*100}%">
          <input id="skeleton-${x.id}" aria-label="Skeleton blank ${x.id+1}" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(answers[x.id]||'')}" oninput="editSkeleton(${x.id},this.value)" onkeydown="handleSkeletonKey(event,${x.id})">
        </label>`;
      }).join('')}
    </div></div>
  </section>`;
}
function editSkeleton(id,value){
  if(!SKELETON_SETS[skeletonSet].labels[id])return;
  skeletonRounds[skeletonSet][id]=value;
  skeletonRevealed=false;
  const input=document.getElementById('skeleton-'+id);
  if(input.value!==value)input.value=value;
  input.removeAttribute('aria-invalid');
  input.removeAttribute('title');
  input.parentElement.classList.remove('anatomy-right','anatomy-wrong');
  document.getElementById('skeleton-status').textContent='Answer changed. Press Enter to check it.';
}
function gradeSkeletonBlank(id) {
  const label = SKELETON_SETS[skeletonSet].labels[id];
  const answer = skeletonRounds[skeletonSet][id] || '';
  const ok = skeletonCorrect(label, answer);
  const input = document.getElementById('skeleton-' + id);
  input.parentElement.classList.toggle('anatomy-right', ok);
  input.parentElement.classList.toggle('anatomy-wrong', !ok);
  input.setAttribute('aria-invalid', String(!ok));
  input.title = ok ? 'Correct' : answer ? 'Try again' : 'Unanswered';
  return ok;
}
function handleSkeletonKey(event, id) {
  if (event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  document.getElementById('skeleton-status').textContent =
    `Blank ${id + 1} · ${anatomyGuessFeedback(skeletonRounds[skeletonSet], id, event.target.value, gradeSkeletonBlank(id), SKELETON_SETS[skeletonSet].labels[id].answer)}`;
}
function checkSkeleton(){
  const labels = SKELETON_SETS[skeletonSet].labels;
  const correct = labels.filter(label => gradeSkeletonBlank(label.id)).length;
  document.getElementById('skeleton-status').textContent=skeletonRevealed
    ?'Answers revealed. Study the diagram, then choose Try again.'
    :`${correct} of ${labels.length} correct. Review the marked boxes on the diagram.`;
}
function revealSkeleton(){for(const x of SKELETON_SETS[skeletonSet].labels)skeletonRounds[skeletonSet][x.id]=x.answer;skeletonRevealed=true;skeletonPractice();checkSkeleton()}
function resetSkeleton(){skeletonRounds[skeletonSet]={};skeletonRevealed=false;skeletonPractice()}
