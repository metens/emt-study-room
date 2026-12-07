'use strict';
const ECG_LIMB_IMAGE = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"34 0 432 720\" role=\"img\" aria-labelledby=\"title desc\">\n  <title id=\"title\">Anatomical position</title>\n  <desc id=\"desc\">A light-skinned adult figure facing forward with arms angled outward, palms forward, thumbs away from the body, and feet slightly apart.</desc>\n  <rect width=\"500\" height=\"720\" fill=\"#fff\"/>\n  <defs>\n    <path id=\"half\" d=\"M250 37\n      C230 37 219 51 219 72 L219 80\n      C213 77 213 85 217 96 Q219 101 223 101\n      Q225 110 229 116 L229 133\n      C229 146 215 151 202 157\n      C183 160 171 169 166 189\n      C162 204 165 216 163 228\n      L151 264 C148 274 141 282 136 294\n      C126 316 125 333 110 354\n      Q107 359 103 360 Q93 361 86 367\n      L74 376 Q70 380 75 382 Q79 384 91 377\n      Q94 375 92 382 L81 408 Q78 415 82 417 Q86 419 89 413\n      L101 390 L92 418 Q90 424 95 425 Q99 426 101 419\n      L111 394 L105 417 Q104 423 109 423 Q112 422 114 416\n      L121 394 L119 409 Q118 415 123 415 Q126 414 128 408\n      L135 383 Q137 375 137 368\n      C151 346 172 318 178 296\n      Q182 279 190 259\n      C197 282 198 298 195 313 Q193 325 195 333\n      C188 352 185 375 183 400\n      C181 443 186 477 191 509\n      Q193 531 189 551 C180 581 184 604 192 645\n      Q195 658 194 670 Q192 677 192 682\n      C189 690 180 695 177 701 Q175 706 184 707\n      Q191 710 198 708 Q209 710 211 699\n      Q213 694 219 693 Q224 691 221 682\n      Q219 676 221 668 C224 652 229 627 232 608\n      Q236 585 232 566 C230 554 239 537 240 519\n      C240 486 248 459 248 426 L250 426\"/>\n  </defs>\n  <g fill=\"#ecd0ad\" stroke=\"#9a846c\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <use href=\"#half\"/>\n    <use href=\"#half\" transform=\"translate(500 0) scale(-1 1)\"/>\n  </g>\n<g fill=\"#486550\" font-family=\"sans-serif\" font-size=\"19\"><text x=\"64\" y=\"32\">Patient RIGHT</text><text x=\"436\" y=\"32\" text-anchor=\"end\">Patient LEFT</text></g></svg>\n");
const ECG_COLORS = {Red:'#c62232', Yellow:'#f2d43f', Green:'#22763c', Brown:'#80502d', Black:'#252a28', Violet:'#8645a2', White:'#fff'};
const ECG_ELECTRODES = [
  ['RA','limbs',78,302,'White','the patient’s right arm near the wrist'], ['LA','limbs',282,302,'Black','the patient’s left arm near the wrist'],
  ['RL','limbs',146,556,'Green','the patient’s right leg just above the ankle'], ['LL','limbs',214,556,'Red','the patient’s left leg just above the ankle'],
  ['V1','chest',245,244,'Red','the 4th intercostal space at the right sternal border'], ['V2','chest',295,244,'Yellow','the 4th intercostal space at the left sternal border'],
  ['V3','chest',331,277,'Green','halfway between V2 and V4'], ['V4','chest',367,310,'Brown','the 5th intercostal space at the left midclavicular line'],
  ['V5','chest',421,310,'Black','the left anterior axillary line, level with V4'], ['V6','chest',475,310,'Violet','the left midaxillary line, level with V4 and V5']
].map(([id,view,x,y,color,landmark]) => ({id,view,x,y,color,landmark}));

const ECG_LIMBS = ECG_ELECTRODES.filter(e=>e.view==='limbs');

const ECG_CHEST_GUIDES = `<svg class="ecg-guides" viewBox="0 0 600 480" role="img"
  aria-label="Midsternal line, left midclavicular line, left anterior axillary line, left midaxillary line, V4–V6 level and intercostal spaces two through six">
  <g fill="none" stroke="#70505a" stroke-width="1.5" stroke-dasharray="5 4">
    <path d="M270 94v257 M367 113v274 M421 176v211 M475 225v162 M330 310h154"/>
  </g>
  <g fill="#41282f" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="sans-serif" font-size="13" font-weight="600">
    <text x="270" y="88" text-anchor="middle">Midsternal line</text>
    <text x="367" y="108" text-anchor="middle">Left midclavicular line</text>
    <text x="421" y="170" text-anchor="middle">Left anterior axillary line</text>
    <text x="475" y="219" text-anchor="middle">Left midaxillary line</text>
    <text x="307" y="325">V4–V6 level</text>
    <text x="215" y="167" text-anchor="end">2nd ICS</text>
    <text x="215" y="209" text-anchor="end">3rd ICS</text>
    <text x="215" y="252" text-anchor="end">4th ICS</text>
    <text x="215" y="299" text-anchor="end">5th ICS</text>
    <text x="215" y="339" text-anchor="end">6th ICS</text>
    <text x="270" y="380" text-anchor="middle">Sternum</text>
    <text x="270" y="420" text-anchor="middle">Front view · count the spaces between ribs.</text>
    <text x="270" y="442" text-anchor="middle">Intercostal muscle spans the space between adjacent ribs.</text>
  </g>
</svg>`;

let ecgState;
function ecgInit(){if(!ecgState)resetEcg(false)}
function resetEcg(draw=true){
  ecgState={selected:null, colorTarget:null, colors:{}, placed:{}, checked:false, order:shuffle(ECG_ELECTRODES.map(e=>e.id)),
    message:'Choose colors for the four limb leads. Drag or tap to place all ten electrodes.'};
  if(draw)ecgPractice();
}
function ecgTint(id){
  const electrode=ECG_ELECTRODES.find(e=>e.id===id);
  const chest=electrode.view==='chest';
  const color=chest?electrode.color:ecgState.colors[id];
  const ring=color&&chest?'box-shadow:inset 0 0 0 2px white;':'';
  return `background:${ECG_COLORS[color]||'#fff'};color:${!color||color==='Yellow'||color==='White'?'#241719':'#fff'};${ring}`;
}
function changeEcgColor(id,color){
  if(!ECG_LIMBS.some(e=>e.id===id)||(color!==''&&!ECG_LIMBS.some(e=>e.color===color)))return;
  ecgState.colors[id]=color;
  ecgState.checked=false;
  ecgState.message=color?id+' color saved.':'Choose a color for '+id+'.';
  ecgPractice();
}
function ecgDiagram(view){
  const chest=view==='chest', width=chest?600:360, height=chest?480:600;
  const title=chest?'Chest electrodes':'Limb electrodes';
  return `<section class="ecg-figure ${view}"><h2>${title}</h2>
    <div class="ecg-canvas ${view}" data-ecg-canvas="${view}" tabindex="0" role="group"
      aria-label="${title}. Select an electrode and use the arrow keys to position it."
      onclick="ecgCanvasClick(event)" onkeydown="ecgCanvasKey(event)">
      <img src="${chest?'/diagrams/ecg-chest.svg':ECG_LIMB_IMAGE}" width="${width}" height="${height}"
        alt="${chest?'Chest schematic with ribs and sternum':'Full-body anatomical position with patient right and left labeled'}">
      ${chest&&ecgState.checked?ECG_CHEST_GUIDES:''}
      ${ECG_ELECTRODES.filter(e=>ecgState.placed[e.id]?.view===view).map(e=>{
        const pos=ecgState.placed[e.id], selected=ecgState.selected===e.id;
        const result=ecgState.checked?(ecgPositionCorrect(e)&&(chest||ecgState.colors[e.id]===e.color)?'correct':chest?'position needs adjustment':'position or color needs adjustment'):'';
        return `<button class="ecg-placed ${selected?'picked':''} ${result==='correct'?'is-correct':result?'is-wrong':''}"
          style="left:${pos.x/width*100}%;top:${pos.y/height*100}%;${ecgTint(e.id)}"
          data-ecg-focus="placed-${e.id}" aria-pressed="${selected}" aria-label="Move ${e.id}${result?', '+result:''}"
          onclick="event.stopPropagation();ecgClick('${e.id}')" onpointerdown="startEcgPointer(event,'${e.id}')">${e.id}</button>`;
      }).join('')}
    </div></section>`;
}
function ecgPractice(){
  ecgInit();
  const focus=document.activeElement?.dataset.ecgFocus, s=ecgState;
  const placed=Object.keys(s.placed).length;
  const wrongPositions=s.checked?ECG_ELECTRODES.filter(e=>!ecgPositionCorrect(e)):[];
  const wrongColors=s.checked?ECG_LIMBS.filter(e=>s.colors[e.id]!==e.color):[];
  app.innerHTML=`<section class="ecg-compact">
    <div class="ecg-toolbar"><h1>12-lead ECG placement</h1><div class="ecg-actions">
      <button class="primary" data-ecg-focus="check" onclick="checkEcg()">Check answers</button>
      <button data-ecg-focus="show" onclick="revealEcg()">Show answer key</button>
      <button data-ecg-focus="reset" onclick="resetEcg()">Reset & shuffle</button>
    </div></div>
    <div class="ecg-feedback" role="status" aria-live="polite"><span>${esc(s.message)}</span>
      <strong>${placed}/10 placed${s.checked?' · '+ECG_ELECTRODES.filter(ecgPositionCorrect).length+'/10 positions correct · '+(ECG_LIMBS.length-wrongColors.length)+'/4 limb colors correct':''}</strong></div>
    <div class="ecg-workspace">
      ${ecgDiagram('chest')}${ecgDiagram('limbs')}
      <div class="ecg-side"><section class="ecg-palette"><h2>Electrode bank</h2><p>AHA limb colors · clouds over grass, smoke over fire.</p>
        <div class="ecg-chips">${s.order.map(id=>{
          const selected=s.selected===id;
          return `<button class="ecg-chip ${selected?'picked':''}" style="${ecgTint(id)}"
            data-ecg-focus="bank-${id}" aria-pressed="${selected}" aria-label="Select ${id} electrode"
            onclick="ecgClick('${id}')" onpointerdown="startEcgPointer(event,'${id}')">${id}</button>`;
        }).join('')}</div>
        ${s.colorTarget?`<label class="ecg-color-choice">${s.colorTarget} color
          <select data-ecg-focus="color" onchange="changeEcgColor('${s.colorTarget}',this.value)">
            <option value="">Choose color</option>
            ${ECG_LIMBS.map(({color})=>color).sort().map(color=>`<option ${s.colors[s.colorTarget]===color?'selected':''}>${color}</option>`).join('')}
          </select></label>`:''}
      </section>
      ${s.checked?`<section class="ecg-review-panel" aria-label="Answer feedback">
        <h2>Answer feedback</h2>
        ${wrongColors.length?`<p>Review colors for ${wrongColors.map(e=>e.id).join(', ')}.</p><p>AHA limb key: ${wrongColors.map(e=>e.id+' '+e.color.toLowerCase()).join(' · ')}</p>`:''}
        ${wrongPositions.length?`<ul>${wrongPositions.map(e=>`<li><strong>${e.id}</strong> ${s.placed[e.id]?'needs adjustment':'is unplaced'}. Correct placement: ${e.landmark}.</li>`).join('')}</ul>`:''}
        ${!wrongColors.length&&!wrongPositions.length?'<p>All positions and colors are correct.</p>':''}
      </section>`:''}</div>
    </div>
    <div class="ecg-links">
      <a href="https://www.cablesandsensors.com/pages/12-lead-ecg-placement-guide-with-illustrations" target="_blank" rel="noopener">Your placement guide ↗</a>
      <a href="https://www.purposegames.com/game/12-lead-ecg-placement-quiz" target="_blank" rel="noopener">Reference game ↗</a>
    </div>
  </section>`;
  if(focus)app.querySelector(`[data-ecg-focus="${focus}"]`)?.focus({preventScroll:true});
}
function ecgSegmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)}
function ecgPositionCorrect(e){const p=ecgState?.placed[e.id];if(!p)return false;if(p.view!==e.view)return false;if(e.view==='chest')return Math.hypot(p.x-e.x,p.y-e.y)<=20;const regions={RA:[[116,160],[78,302],24],LA:[[244,160],[282,302],24],RL:[[149,350],[146,560],23],LL:[[211,350],[214,560],23]},r=regions[e.id];return ecgSegmentDistance(p,{x:r[0][0],y:r[0][1]},{x:r[1][0],y:r[1][1]})<=r[2]}
function selectEcg(id){ecgInit();if(!ECG_ELECTRODES.some(e=>e.id===id))return;ecgState.colorTarget=ECG_LIMBS.some(e=>e.id===id)?id:null;ecgState.selected=ecgState.selected===id?null:id;ecgState.message=ecgState.selected?'Selected '+id+'. Tap anywhere on the diagram, or drag the label.':'Selection cleared.';ecgPractice()}
function placeEcgAt(id,board,x,y){ecgInit();if(!ECG_ELECTRODES.some(e=>e.id===id)||!['chest','limbs'].includes(board)||!Number.isFinite(x)||!Number.isFinite(y))return;const width=board==='chest'?600:360,height=board==='chest'?480:600;ecgState.colorTarget=ECG_LIMBS.some(e=>e.id===id)?id:null;ecgState.placed[id]={view:board,x:Math.max(0,Math.min(width,x)),y:Math.max(0,Math.min(height,y))};ecgState.selected=null;ecgState.checked=false;ecgState.message=id+' placed. Drag its label to adjust, or check your positions when ready.';ecgPractice()}
function ecgCanvasPoint(canvas,x,y){const r=canvas.getBoundingClientRect(),board=canvas.getAttribute('data-ecg-canvas');return {board,x:(x-r.left)/r.width*(board==='chest'?600:360),y:(y-r.top)/r.height*(board==='chest'?480:600)}}
function ecgCanvasClick(event){if(Date.now()-ecgLastDrag<350||!ecgState.selected||event.target.closest('.ecg-placed'))return;const p=ecgCanvasPoint(event.currentTarget,event.clientX,event.clientY);placeEcgAt(ecgState.selected,p.board,p.x,p.y)}
function ecgCanvasKey(event){if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)||!ecgState.selected)return;event.preventDefault();const id=ecgState.selected,board=event.currentTarget.dataset.ecgCanvas,current=ecgState.placed[id],p=current?.view===board?current:{x:board==='chest'?300:180,y:board==='chest'?240:300},step=event.shiftKey?15:5;placeEcgAt(id,board,p.x+(event.key==='ArrowLeft'?-step:event.key==='ArrowRight'?step:0),p.y+(event.key==='ArrowUp'?-step:event.key==='ArrowDown'?step:0));ecgState.selected=id;ecgPractice();document.querySelector(`[data-ecg-canvas="${board}"]`)?.focus()}
function checkEcg(){
  ecgInit();
  const missingColor=ECG_LIMBS.find(e=>!ecgState.colors[e.id]);
  if(missingColor){
    ecgState.colorTarget=missingColor.id;
    ecgState.message='Choose a color for each of the four limb electrodes before checking.';
    ecgPractice();
    app.querySelector('[data-ecg-focus="color"]')?.focus({preventScroll:true});
    return;
  }
  ecgState.checked=true;
  ecgState.selected=null;
  ecgState.message='Review the placement and color scores, then adjust any highlighted electrodes.';
  ecgPractice();
}
function revealEcg(){ecgInit();for(const e of ECG_LIMBS)ecgState.colors[e.id]=e.color;for(const e of ECG_ELECTRODES){ecgState.placed[e.id]={view:e.view,x:e.x,y:e.y};}ecgState.checked=true;ecgState.selected=null;ecgState.message='Answer key shown. Reset for a fresh round.';ecgPractice()}

let ecgPointer=null,ecgLastDrag=0;
function ecgClick(id){if(Date.now()-ecgLastDrag<350)return;selectEcg(id)}
function startEcgPointer(event,id){if(event.button!==undefined&&event.button!==0)return;ecgPointer={id,pointer:event.pointerId,x:event.clientX,y:event.clientY,moved:false,ghost:null};event.currentTarget.setPointerCapture?.(event.pointerId)}
window.addEventListener('pointermove',event=>{const p=ecgPointer;if(!p||event.pointerId!==p.pointer)return;if(!p.moved&&Math.hypot(event.clientX-p.x,event.clientY-p.y)<7)return;p.moved=true;event.preventDefault();if(!p.ghost){p.ghost=document.createElement('div');p.ghost.className='ecg-drag-ghost';p.ghost.textContent=p.id;p.ghost.style.cssText=ecgTint(p.id);document.body.appendChild(p.ghost)}p.ghost.style.left=event.clientX+'px';p.ghost.style.top=event.clientY+'px';},{passive:false});
window.addEventListener('pointerup',event=>{const p=ecgPointer;if(!p||event.pointerId!==p.pointer)return;ecgPointer=null;p.ghost?.remove();if(!p.moved)return;ecgLastDrag=Date.now();const canvas=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-ecg-canvas]');if(canvas){const point=ecgCanvasPoint(canvas,event.clientX,event.clientY);placeEcgAt(p.id,point.board,point.x,point.y)}else{ecgState.message='Drop anywhere inside the body diagram, or select a label and tap the diagram.';ecgPractice()}});
window.addEventListener('pointercancel',()=>{ecgPointer?.ghost?.remove();ecgPointer=null});
