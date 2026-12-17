const codes=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','KeyW','KeyD','KeyS','KeyA'];
const actions={map:stageMenu,pause:pauseMenu,hint:getHint,undo,restart,sound:toggleMute,swap:()=>enqueue(4)};
function action(k){
 if(mode!=='game')return;
 flash(k);if(k==='map'||k==='pause')soundFX('ui');actions[k]()
}
for(let k of Object.keys(actions))$(k).onclick=e=>{e.currentTarget.blur();action(k)};
$('close').innerHTML=icon('close');$('close').onclick=closeMenu;
veil.onclick=e=>{if(e.target===veil)closeMenu()};
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(mode==='title'){titleKey(e);return}
 unlock();
 if(mode==='win')return;
 if(mode==='movie'){
  if(['Space','Escape','Enter'].includes(e.code)){
   e.preventDefault();if(!e.repeat)finishFilm();
  }
  return;
 }
 if(mode!=='game'){
  if(e.code==='Escape'&&!e.repeat){e.preventDefault();closeMenu()}
  if(e.code==='Tab'){
   let el=[...$('window').querySelectorAll('button:not(:disabled):not([hidden]),input,a')];
   let edge=e.shiftKey?el[0]:el.at(-1);
   if(edge===document.activeElement){e.preventDefault();(e.shiftKey?el.at(-1):el[0]).focus()}
  }
  if(e.repeat&&['Space','Enter'].includes(e.code))e.preventDefault();
  return;
 }
 const d=codes.indexOf(e.code);
 if(d>=0){e.preventDefault();if(!e.repeat)press(d%4,e.code);return}
 if(document.activeElement.tagName==='BUTTON'&&e.code==='Space')return;
 let k={KeyM:'map',KeyH:'hint',KeyZ:'undo',Backspace:'undo',KeyR:'restart',Escape:'pause',KeyP:'pause',Space:'swap'}[e.code];
 if(k){e.preventDefault();if(!e.repeat)action(k)}
});
window.addEventListener('keyup',e=>release(e.code));
window.addEventListener('blur',clearInput);
// Suppress native touch menus without swallowing taps, swipes or held directions.
document.addEventListener('selectstart',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>{
 if(e.pointerType==='touch'||matchMedia('(pointer:coarse)').matches)e.preventDefault();
});
window.addEventListener('pointerdown',()=>{if(mode!=='title')unlock()},true);
let drag=null;
board.addEventListener('pointerdown',e=>{
 if(mode!=='game'||e.button!==0)return;
 e.preventDefault();board.setPointerCapture(e.pointerId);
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false};
});
board.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId||mode!=='game'||(drag.moved&&world.singleSwipe))return;
 let a=e.clientX-drag.x,b=e.clientY-drag.y;
 const threshold=Math.max(16,board.getBoundingClientRect().width*.051);
 if(Math.max(Math.abs(a),Math.abs(b))>threshold){
  let d=Math.abs(a)>Math.abs(b)?a>0?1:3:b>0?2:0;
  drag.moved=true;drag.x=e.clientX;drag.y=e.clientY;enqueue(d);
 }
});
board.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(!drag.moved){
  let r=board.getBoundingClientRect(),x=floor(((e.clientX-r.left)/r.width*CW-margin)/40),y=floor(((e.clientY-r.top)/r.height*CH-margin)/40);
  if(x>=0&&x<W&&y>=0&&y<H)walk(x+y*W)
 }
 drag=null
});
board.addEventListener('pointercancel',()=>drag=null);
for(let b of document.querySelectorAll('#pad button')){
 let d=+b.dataset.dir;
 b.innerHTML=icon('next');b.firstChild.style.transform='rotate('+(90*(d-1))+'deg)';
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(d,'p'+e.pointerId)};
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>release('p'+e.pointerId);
 b.onclick=e=>{if(e.detail===0)enqueue(d)}
}
showTitle();requestAnimationFrame(frame);
