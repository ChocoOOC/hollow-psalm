import{RAW,WITNESSES,portrait}from'./data.js?v=1361';
import{progress,ledgerHTML,bindLedger}from'./experience.js?v=1361';
export const INTRO_SHOTS=[
{id:'candle',ms:3000},
{id:'aqueduct',ms:7000,path:'backgrounds/BG_S05_Mourning_Aqueduct.png',caption:'1387 A.C. · The Ashen Calendar',cue:'rain'},
{id:'gate',ms:8000,path:'backgrounds/BG_S03_Ashen_Gate.png',caption:'The Principality of Veyr — Under Quarantine',cue:'chain'},
{id:'market',ms:7000,path:'backgrounds/BG_M01_Empty_Square.png',caption:'The bread is counted. The doors are counted. The dead are not.',cue:'murmur'},
{id:'cemetery',ms:7000,path:'backgrounds/BG_S01_Cemetery_of_Unspoken_Names.png',caption:'Here lie the ones whose names were never spoken.',cue:'wind'},
{id:'bells',ms:7000,path:'backgrounds/BG_T05_Grand_Bell_Tower.png',caption:'In 1387, the bells rang for ten.',cue:'bell'},
{id:'ten',ms:8000},
{id:'cover',ms:12000,path:'assets/cover.jpg',caption:'THE HOLLOW PSALM'},
{id:'notice',ms:6000}
];
export const INTRO_DURATION=INTRO_SHOTS.reduce((s,x)=>s+x.ms,0)/1000;
export function createArrival(host){
 const root=document.querySelector('#intro'),vista=root.querySelector('.intro-vista'),captions=root.querySelector('.intro-captions'),notice=root.querySelector('.arrival'),loader=root.querySelector('.loading-stage');
 const originalNotice=notice.innerHTML;let token=0,controller=null,from=null,started=0,phase='closed';
 root.classList.add('story-intro');root.insertAdjacentHTML('beforeend','<div class="witness-flash" hidden><div class="flash-oval"><img alt=""></div><p></p></div><div class="returning-caption" hidden></div><div class="bell-flash" aria-hidden="true"></div><div class="story-motes" aria-hidden="true">'+Array.from({length:25},(_,i)=>'<i style="left:'+((i*37)%100)+'%;animation-delay:-'+((i*7)%13)+'s;animation-duration:'+(9+i%9)+'s"></i>').join('')+'</div>');
 const flash=root.querySelector('.witness-flash'),returning=root.querySelector('.returning-caption');
 function wait(ms,signal){return new Promise(resolve=>{if(signal.aborted){resolve(false);return}let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(t);signal.removeEventListener('abort',cancel);resolve(ok)},cancel=()=>finish(false),t=setTimeout(()=>finish(true),ms);signal.addEventListener('abort',cancel,{once:true})})}
 function type(el,text,total,signal,onDone){el.textContent='';const began=performance.now();(async()=>{while(!signal.aborted){const f=Math.min(1,(performance.now()-began)/Math.max(1,total));el.textContent=text.slice(0,Math.ceil(text.length*f));if(f===1){onDone?.();return}if(!await wait(32,signal))return}})()}
 function resetShot(){root.classList.remove('show-arrival','figure-passed','shot-flash');root.dataset.shot='';notice.hidden=true;flash.hidden=true;returning.hidden=true;captions.hidden=false;captions.innerHTML='<span class="shot-place"></span><h1 class="shot-title"></h1><p class="shot-caption"></p>';vista.style.opacity='';}
 function enter(){controller?.abort();phase='closed';root.hidden=true;root.dataset.stage='closed';document.body.classList.remove('intro-open');document.querySelectorAll('body > header,body > main,body > footer,body > .mobile-nav').forEach(e=>e.inert=false);host.onClose?.(from)}
 function ledger(){controller?.abort();phase='ledger';root.dataset.stage='ledger';root.dataset.storyElapsed=((performance.now()-started)/1000).toFixed(2);resetShot();root.classList.add('active','show-arrival','ledger-open');loader.style.display='none';captions.hidden=true;notice.hidden=false;notice.setAttribute('aria-labelledby','ledger-title');
  if(progress.name){notice.innerHTML='<section class="ledger-entry"><span class="eyebrow">WITNESS ARCHIVISTS · THE SEAL HOLDS</span><h2 id="ledger-title"></h2><p>The bells have not forgotten you.</p><button class="wax-seal" id="return-to-veyr">Enter<br>Veyr</button></section>';notice.querySelector('h2').textContent=progress.name;notice.querySelector('#return-to-veyr').onclick=enter;notice.querySelector('button').focus()}
  else{notice.innerHTML=ledgerHTML();bindLedger(notice,()=>{host.cue?.('stamp');location.hash='/home';enter()});notice.querySelector('input').focus({preventScroll:true})}
 }
 function skip(){if(phase==='closed')return;controller?.abort();if(progress.name)enter();else ledger()}
 async function show(source,options={}){
  controller?.abort();controller=new AbortController();const signal=controller.signal;const run=++token;from=source;started=performance.now();phase='story';root.hidden=false;root.dataset.stage='story';root.dataset.duration=String(INTRO_DURATION);root.dataset.shot='candle';root.classList.remove('active','show-arrival','figure-passed','ledger-open');notice.innerHTML=originalNotice;notice.setAttribute('aria-labelledby','arrival-title');notice.hidden=true;loader.style.display='';flash.hidden=true;captions.hidden=true;document.body.classList.add('intro-open');document.querySelectorAll('body > header,body > main,body > footer,body > .mobile-nav').forEach(e=>e.inert=true);document.querySelector('#skip-intro').focus();
  if(options.short&&progress.name){loader.style.display='none';root.classList.add('active','returning');returning.hidden=false;returning.textContent='The bells remember you, '+progress.name+'.';vista.src=RAW+'backgrounds/BG_S03_Ashen_Gate.png';if(await wait(3000,signal))enter();return}
  root.classList.remove('returning');
  // Prefetch only the approved surface views and the ten E01s while the candle burns.
  [...INTRO_SHOTS.filter(s=>s.path).map(s=>s.path.startsWith('assets/')?s.path:RAW+s.path),...WITNESSES.map(w=>portrait(w.id))].forEach(url=>{const im=new Image();im.src=url});
  let wake;const woke=new Promise(r=>wake=r);loader.onclick=()=>wake(true);const candleStart=performance.now();await Promise.race([wait(3000,signal),woke]);loader.onclick=null;if(signal.aborted)return;const candleElapsed=performance.now()-candleStart;loader.style.display='none';root.classList.add('active');host.cue?.('bell');
  for(let n=1;n<INTRO_SHOTS.length;n++){
   if(signal.aborted||run!==token)return;const shot=INTRO_SHOTS[n];const shotStart=performance.now();resetShot();phase=shot.id;root.dataset.shot=shot.id;root.dataset.shotStarted=String(shotStart);window.dispatchEvent(new CustomEvent('hollow-story-shot',{detail:{id:shot.id,duration:shot.ms,index:n}}));
   if(shot.path){vista.src=shot.path.startsWith('assets/')?shot.path:RAW+shot.path;vista.classList.remove('shot-moving');void vista.offsetWidth;vista.classList.add('shot-moving')}
   if(shot.id==='ten'){
    captions.hidden=true;flash.hidden=false;
    for(let i=0;i<WITNESSES.length;i++){if(signal.aborted)return;const w=WITNESSES[i],img=flash.querySelector('img');img.src=portrait(w.id);img.alt=w.name;flash.dataset.witness=w.id;type(flash.querySelector('p'),w.name+' — '+w.role.toLowerCase(),140,signal);host.cue?.('heartbeat');if(!await wait(800,signal))return}
   }else if(shot.id==='cover'){
    root.classList.add('cover-shot');type(captions.querySelector('h1'),shot.caption,1400,signal);host.cue?.('swell');
    setTimeout(()=>{if(!signal.aborted&&root.dataset.shot==='cover')type(captions.querySelector('p'),'Seven Days. Ten Souls. One Unborn God.',1900,signal)},2900);
    setTimeout(()=>{if(!signal.aborted&&root.dataset.shot==='cover')host.cue?.('silence')},10500);
   }else if(shot.id==='notice'){
    root.classList.remove('cover-shot');captions.hidden=true;notice.hidden=false;root.classList.add('show-arrival','story-notice');notice.querySelector('#enter-intro')?.remove();host.cue?.('stamp');
   }else{
    root.classList.remove('cover-shot','story-notice');type(captions.querySelector('.shot-place'),shot.caption,Math.min(1800,shot.ms*.25),signal,()=>{if(shot.id==='bells'){host.cue?.('bell');root.classList.add('shot-flash')}});if(shot.id!=='bells')host.cue?.(shot.cue);
    if(shot.id==='gate')setTimeout(()=>{if(!signal.aborted&&root.dataset.shot==='gate')root.classList.add('figure-passed')},3200);

   }
   const left=shot.ms-(performance.now()-shotStart);if(left>0&&!await wait(left,signal))return;
  }
  root.dataset.candleHold=String(Math.round(candleElapsed));if(!signal.aborted)ledger();
 }
 document.querySelector('#skip-intro').onclick=skip;
 root.addEventListener('keydown',e=>{if(root.hidden)return;if(e.key==='Escape'){e.preventDefault();skip()}if(e.key==='Tab'){const controls=[...root.querySelectorAll('button,input,select,a')].filter(e=>!e.disabled&&e.getClientRects().length),f=controls[0],l=controls.at(-1);if(e.shiftKey&&document.activeElement===f){e.preventDefault();l?.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f?.focus()}}});
 return{show,skip,close:enter,ledger,get phase(){return phase}};
}
