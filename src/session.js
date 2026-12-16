const names=['Biscuit','Pepper'];
// One game-wide preference drives both the canvas and the CSS animations.
const deviceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const reduce={matches:deviceMotion.matches};
let motionChoice='system';
try{
 const stored=localStorage.getItem('wheek-motion');
 if(stored==='full'||stored==='reduced')motionChoice=stored;
}catch{}
function syncMotion(){
 reduce.matches=motionChoice==='system'?deviceMotion.matches:motionChoice==='reduced';
 document.documentElement.classList.toggle('reduced-motion',reduce.matches);
}
function chooseMotion(choice){
 motionChoice=choice;
 syncMotion();
 try{
  if(choice==='system')localStorage.removeItem('wheek-motion');
  else localStorage.setItem('wheek-motion',choice);
 }catch{}
}
deviceMotion.addEventListener('change',syncMotion);
syncMotion();
const content=$('content'),veil=$('veil'),landscape=$('scene');
let film=null,sceneryKey='';
function float01(n){return Math.min(1,Math.max(0,n))}
function flash(id){
 const b=$(id);b.classList.add('press');setTimeout(()=>b.classList.remove('press'),140)
}
let encore=false;
let mode='title',past=[],motion=null,queue=[],held=[],repeatAt=0,auto=false;
let bumped=0,entered=0,lastStep=0,winning=0,pose=[1,-1],munch=[0,0],particles=[],barks=[];
let bites=[null,null],popcorn=[0,0],hintPath=[],hintID=0,rescue=-1,noticeTimer=0;
const cache=new Map(),time=()=>performance.now();
function persist(){
 save.stage=level;save.moves=past.map(h=>h.d);writeSave();
}
function counters(ate=s.ate){
 for(const [c,id] of [['o','ring'],['h','hay']]){
  const group=l.snacks.filter(i=>l.raw[i]===c);
  $(id+'Count').textContent=group.filter(i=>ate&l.food[i]).length+'/'+group.length;
 }
 $('moves').textContent=past.filter(h=>h.d!==4).length;
 $('undo').disabled=!past.length;
 $('swap').hidden=s.q<0;
 $('hud').classList.toggle('team',s.q>=0);
}
function clearInput(){held=[];queue=[];auto=false;repeatAt=0}
function clearHint(){
 hintID++;hintPath=[];rescue=-1;
 $('hint').classList.remove('calling');$('hint').innerHTML=icon('hint')+'Hint';
 $('swap').classList.remove('calling');
}
function resetMotion(){
 clearInput();clearHint();motion=null;particles=[];barks=[];munch=[0,0];
 bites=[null,null];popcorn=[0,0];lastStep=time();bumped=0;winning=0;
}
function remember(d,next){
 past.push({s,d,pose:[...pose]});
 if(DX[d])pose[s.turn]=DX[d];
 s=next;
}
function loadStage(n,resume=null){
 unlocked=null;encore=false;level=n;theme=Math.floor(n/6);document.body.dataset.world=theme;l=parseLevel(levels[n]);s=l.start;
 mode='game';past=[];pose=[world.faceStart(s),-1];cache.clear();resetMotion();
 world.cacheRoute(s,Array.from(routes[n],Number));
 if(Array.isArray(resume))for(const d of resume){
  if(!Number.isInteger(d)||d<0||d>4)break;
  const next=transition(l,s,d);
  if(!next||finished(l,next))break;
  remember(d,next);
 }
 entered=time();redrawScenery();
 $('title').textContent=l.title;$('number').textContent='STAGE '+String(level+1).padStart(2,'0');
 island=world.makeIsland(l,theme,level);counters();tip();persist();changeTrack();
}
function restore(to){
 if(to<0||to>=past.length)return;
 resetMotion();s=past[to].s;pose=past[to].pose;past.length=to;
 counters();tip();persist();soundFX('undo');
}
function undo(){if(mode==='game')restore(past.length-1)}
function restart(){if(mode==='game'){soundFX('restart');loadStage(level)}}
function bark(i,str,duration=780){
 barks.push({i,str,duration,born:time()});
 if(barks.length>2)barks.shift();
}
function enqueue(d){
 if(mode!=='game')return;
 if(auto){auto=false;queue=[]}
 if(!motion&&!queue.length)move(d);
 else if(queue.length<3)queue.push(d);
}
function press(d,id){
 if(mode!=='game'||held.some(h=>h.id===id))return;
 held.push({d,id});repeatAt=time()+203;enqueue(d);
}
function release(id){held=held.filter(h=>h.id!==id)}
