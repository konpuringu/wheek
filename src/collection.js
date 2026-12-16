// Each adventure owns a rule book, a scorecard and a soundtrack. The canvas,
// controls, actors and audio graph live for the lifetime of the page.
const adventures=[],allowance=4;
let world,save,saveKey,levels,worlds,routes,goals,starMax,tunes,sources,shorts;
let parseLevel,transition,keyOf,move,walk,tip,currentSong,guide,credits;
function score(steps,goal){
 if(!Number.isInteger(steps)||steps<1)return 0;
 return steps<=goal?3:steps<=goal+allowance?2:1;
}
function cleared(w){
 return w.goals.reduce((n,g,i)=>n+(score(w.save.best[i],g)>0),0);
}
// The title shortcut only affects world entry. Keep stage and film progress earned.
let openWorlds=false;
try{openWorlds=localStorage.getItem('wheek-open-worlds')==='1'}catch{}
function available(w){
 if(openWorlds||!w.requires)return true;
 const prior=adventures.find(p=>p.id===w.requires);
 return !!prior&&cleared(prior)===prior.levels.length;
}
function registerWorld(w){
 w.goals=w.routes.map(path=>path.replaceAll('4','').length);
 w.starMax=w.levels.length*3;
 w.ending=w.shorts.length-2;
 w.save={best:[],music:.65,fx:.72,muted:false,stage:0,moves:[]};
 try{
  const stored=JSON.parse(localStorage.getItem(w.saveKey));
  if(stored&&Array.isArray(stored.best))Object.assign(w.save,stored);
  const muted=localStorage.getItem('wheek-muted');
  if(muted!=null)w.save.muted=muted==='1';
 }catch{}
 const data=w.save;
 if(!Number.isInteger(data.stage)||data.stage<0||data.stage>=w.levels.length)data.stage=0;
 if(!Array.isArray(data.moves))data.moves=[];
 w.upgrade(data);
 // Older releases saved the checkpoint, but did not always record the
 // screening itself. A completed scene stage also proves it was reached.
 if(!Number.isInteger(data.reached)){
  data.reached=0;
  for(const [stage,index] of Object.entries(w.intros)){
   if(data.best[stage-1]||data.stage>stage-1)data.reached|=1<<index;
  }
  if(data.best[w.levels.length-1]&&!data[w.pending])data.reached|=1<<w.ending;
  if(data.celebrated)data.reached|=1<<(w.ending+1);
  data.reached|=data.shortsSeen||0;
 }
 adventures.push(w);
}
function writeSave(){
 try{localStorage.setItem(saveKey,JSON.stringify(save))}catch{}
}
function bindWorld(w){
 world=w;
 ({save,saveKey,levels,worlds,routes,goals,starMax,tunes,sources,shorts,
   parseLevel,transition,keyOf,move,walk,tip,currentSong,guide,credits}=w);
 document.body.dataset.adventure=w.id;
 for(const css of document.querySelectorAll('style[data-adventure]')){
  css.media=css.dataset.adventure===w.id?'all':'not all';
 }
 sceneryKey='';
}
function getHint(){return world.getHint()}
function redrawScenery(){
 (mode==='title'?adventures[0]:world).redrawScenery();
}
window.addEventListener('resize',redrawScenery);
function frame(t){
 requestAnimationFrame(frame);
 if(mode==='movie')world.runFilm(t);
 if(mode==='title'||mode==='movie')return;
 if(mode!=='game'&&mode!=='win'&&!motion&&t-frameTime<85)return;
 frameTime=t;
 world.stepGame(t);
 world.renderBoard(t);
}
