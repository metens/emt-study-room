'use strict';
(async () => {
  const frame = document.getElementById('audit-frame');
  const report = document.getElementById('layout-report');
  const routes = ["home","airway-pathophysiology","airway-pathophysiology-practice","course-airway-pathophysiology-deck","course-anatomy-deck","course-pathophysiology-deck","course-resuscitation-deck","course-breathing-deck","course-pharmacology-deck","course-cardiac-deck","airway-deck-view","medical-deck-view","respiratory-deck-view","secondary-deck-view","communication-documentation","cardiac-emergencies","secondary-assessment","reassessment","respiratory-emergencies","scenarios","hear","ichart","useful-files","summaries","primary-assessment-review","vitals","vital-signs-review","mental-status","mental-review","airway-slides","medical","pharm","diagrams","anatomy-study","body-systems","human-systems-quiz","pathophysiology","patho-lessons","patho-blanks","patho-diagrams","patho-quiz","anatomy-physiology","skeleton","organs","respiratory","assessment","mnemonics","ecg","breathing-sounds","breathing-conditions","breathing-practice","shock","cards","pharm-picture-cards","communication-cards","quiz","exam","progress","airway-test","airway-quiz","airway-review","resp-emergencies-quiz","pharm-dose-quiz","pharm-quiz","pharm-cards","shock-identify","shock-signs","medical-quiz","medical-exam","vital-signs-exam","airway-deck-quiz","airway-deck-exam","airway-deck-cards"];
  const variants = new Set(['anatomy-physiology','patho-diagrams','summaries']);
  const checks = /^(check answers|reveal answers|show answers|show answer key|check placement|check my answer)$/i;
  const issues = [];
  const paged = [];
  let count = 0;
  await new Promise(resolve=>{frame.onload=resolve;frame.src='/?study-layout-audit=frame#home'});
  for (const [width,height] of [[390,844],[375,667],[1363,936]]) {
    frame.width=width;
    frame.height=height;
    for (const route of routes) {
      try {
        const changed = frame.contentWindow.location.hash !== '#'+route;
        if(changed) await new Promise(resolve=>{
          frame.contentWindow.addEventListener('hashchange',resolve,{once:true});
          frame.contentWindow.location.hash=route;
        });
        const win=frame.contentWindow,doc=frame.contentDocument,stage=doc.getElementById('app');
        if (!stage?.children.length) throw Error('No rendered study content');
        const tick=()=>new Promise(resolve=>win.requestAnimationFrame(()=>win.requestAnimationFrame(resolve)));
        const measure=async(state)=>{
          await tick();
          count++;
          const root=doc.scrollingElement;
          const pager=!doc.querySelector('.study-screen-controls')?.hidden;
          if(pager)paged.push([width,route,state]);
          const problems={x:root.scrollWidth-win.innerWidth,y:root.scrollHeight-win.innerHeight,
            stageX:stage.scrollWidth-stage.clientWidth, stageY:pager?0:stage.scrollHeight-stage.clientHeight};
          if(Object.values(problems).some(v=>v>2)){
            const bound=stage.getBoundingClientRect();
            const outside=[...stage.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>bound.right+3)
              .map(e=>[e.tagName,e.getAttribute('class'),Math.round(e.getBoundingClientRect().right-bound.right)]).slice(0,12);
            issues.push([width,route,state,problems,outside]);
          }
        };
        await measure('open');
        if(route==='cards'){stage.querySelector('.flash')?.click();await measure('answer');}
        if(route==='airway-pathophysiology-practice'){stage.querySelector('[data-option]')?.click();await measure('answer');}
        if(route==='ecg'){
          const key=[...stage.querySelectorAll('button')].find(b=>b.textContent.trim()==='Show answer key');
          key?.click();await measure('answer key');
        }
        const selector=variants.has(route)?stage.querySelector('select'):null;
        const optionCount=selector?.options.length||1;
        for(let i=0;i<optionCount;i++){
          if(selector){const select=stage.querySelector('select');select.selectedIndex=i;select.dispatchEvent(new win.Event('change',{bubbles:true}));}
          if(selector)await measure(i+' selected');
          if(route==='assessment') {
            const lower=[...stage.querySelectorAll('.flow-part-switch button')].at(-1);
            if(lower?.getClientRects().length){lower.click(); await measure('lower half');}
          }
          const labels=[...new Set([...stage.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(x=>checks.test(x)))];
          for(const label of labels){
            const button=[...stage.querySelectorAll('button')].find(b=>b.textContent.trim()===label&&b.getClientRects().length&&!b.disabled);
            if(!button)continue;
            button.click();
            await measure(i+' '+label);
          }
        }
      } catch(error){issues.push([width,route,String(error)]);}
      report.textContent='Running '+width+' '+route+' · '+count+' states';
    }
  }
  report.textContent=JSON.stringify({routes:routes.length,states:count,issues,paged:[...new Set(paged.map(p=>p.slice(0,2).join(' ')))]});
})();