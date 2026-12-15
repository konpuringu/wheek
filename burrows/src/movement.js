const routes=@@ROUTES;
const names=['Biscuit','Pepper'],worlds=['Glowcap Grotto','Honeybell Hollow','Starfall Springs'];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const saveKey='wheek-burrows-v1';
const save={best:[],music:.65,fx:.72,muted:false,stage:0,moves:[]};
try{
 const stored=JSON.parse(localStorage.getItem(saveKey));
 if(stored&&Array.isArray(stored.best)&&Number.isInteger(stored.stage))Object.assign(save,stored);
}catch{}
// Continue a completed prototype at the first new puzzle. In-progress
// positions in the original five keep their exact move history.
if(!save.edition&&save.stage===4&&save.best[4]&&!save.moves?.length)save.stage=5;
save.edition=1;
let encore=false;
let mode='game',past=[],motion=null,queue=[],held=[],repeatAt=0,auto=false;
let bumped=0,entered=0,lastStep=0,winning=0,pose=[1,-1],munch=[0,0],particles=[],barks=[];
let bites=[null,null],popcorn=[0,0],hintPath=[],hintID=0,rescue=-1,noticeTimer=0;
const cache=new Map(),time=()=>performance.now();
function writeSave(){try{localStorage.setItem(saveKey,JSON.stringify(save))}catch{}}
function persist(){
 save.stage=level;save.moves=past.map(h=>h.d);writeSave();
}
function tip(message,duration=0){
 clearTimeout(noticeTimer);
 let text=l.tip;
 if(!s.up&&active(s)>=W&&s.rocks.includes(active(s)-W))text='Step aside to let the rock drop.';
 if(l.need&&s.filled===l.need)text='Gate open! You can walk across a full pot.';
 if(l.stars.length&&s.up)text='Gravity is up! Step on a star to bring rocks back down.';
 if(l.need&&s.filled!==l.need&&s.ate===l.total)text='Snacks packed! Fill the honey pots to open the gate.';
 else if(s.ate===l.total)text=buddy(s)===l.goal?'Switch to '+names[1-s.turn]+' for the carrot!':'Carrot time! Follow that lovely crunch.';
 $('tip').textContent=message||text;
 if(duration)noticeTimer=setTimeout(()=>tip(),duration);
}
function counters(){
 for(const [c,id] of [['o','ring'],['h','hay']]){
  const group=l.snacks.filter(i=>l.raw[i]===c);
  $(id+'Count').textContent=group.filter(i=>s.ate&l.food[i]).length+'/'+group.length;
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
 encore=false;level=n;theme=Math.floor(n/6);document.body.dataset.world=theme;l=parseLevel(levels[n]);s=l.start;
 mode='game';past=[];pose=[s.p%W>W/2?-1:1,-1];cache.clear();resetMotion();
 cacheRoute(s,Array.from(routes[n],Number));
 if(Array.isArray(resume))for(const d of resume){
  if(!Number.isInteger(d)||d<0||d>4)break;
  const next=transition(l,s,d);
  if(!next||finished(l,next))break;
  remember(d,next);
 }
 entered=time();redrawScenery();
 $('title').textContent=l.title;$('number').textContent='STAGE '+String(level+1).padStart(2,'0');
 island=makeIsland(l,theme,level);counters();tip();persist();changeTrack();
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
function munchFX(k,pos,finish){
 bites[k]={kind:finish?'C':l.raw[pos],start:time()};
 munch[k]=time()+(finish?1250:540);
 scatter(pos,finish?'win':'snack');
 const words=finish?['WHEEK!','Root loot!','Carrot!!!']:l.raw[pos]==='h'?
  ['Hay below!','Cronch!','Hay there!','Mulch obliged!']:['Hole food!','Oooo!','My precious!','Donut mind me!'];
 bark(pos,choose(words),finish?1150:760);
}
function blocked(d){
 const cell=l.step[active(s)][d];
 if(cell>=0&&cell===buddy(s))tip('Tap your friend or press Space to switch pigs.',2200);
 else if(closed(l,s,cell))tip('Fill every honey pot with a rock to open this gate.',2400);
 else if(cell>=0&&s.rocks.includes(cell)){
  tip(!DX[d]?'Push sideways, or dig away the support.':'A rock needs an empty space. Try another side or undo.',2400);
 }else if(l.raw[cell]==='T')tip('Someone’s sitting in the other tunnel!',2200);
 if(time()-bumped>420){
  soundFX('bump');
  if(rand(3)===0)bark(active(s),choose(['Oof!','Too crunchy.','Bonk!']),500);
 }
 bumped=time();motion={from:s,d,start:time(),duration:112,travel:112,bump:true,events:[]};
}
function move(d){
 if(mode!=='game'||motion)return;
 if(d===4&&s.q<0){walk(active(s));return}
 const events=[],next=transition(l,s,d,false,events);
 if(!next){
  if(DX[d])pose[s.turn]=DX[d];
  blocked(d);queue=[];auto=false;return;
 }
 const from=s,swap=d===4,push=events[0]?.kind==='push',dig=next.dug!==s.dug,ate=next.ate!==s.ate;
 const via=swap?-1:l.step[active(s)][d],warp=!swap&&via!==active(next);
 const travel=reduce.matches?65:swap?112:warp?266:push?175:dig?178:122;
 let duration=travel;
 for(const e of events){
  e.start=e.kind==='push'?0:duration;
  e.cells=Math.abs(Math.floor(e.to/W)-Math.floor(e.from/W));
  e.length=e.kind==='push'?travel:reduce.matches?0:e.kind==='sink'?230:e.kind==='roll'?200:128*Math.sqrt(e.cells);
  duration=e.start+e.length;
 }
 if(!reduce.matches&&events.some(e=>e.kind!=='push'))duration+=92;
 const start=lastStep=time();
 motion={from,d,start,duration,travel,push,dig,via,warp,ate,swap,events};
 remember(d,next);
 if(from.up!==s.up)burrowSound(s.up?'rise':'lower');
 else if(dig)burrowSound('dig');
 else if(!push)soundFX(swap?'swap':warp?'warp':'step',past.length);
 if(ate)soundFX(l.raw[active(s)]==='h'?'hay':'ring');
 if(hintPath.length&&hintPath[0]===d){
  hintPath.shift();if(hintPath.length)showHint();else{clearHint();tip()}
 }else{clearHint();tip()}
 if(!hintPath.length&&from.filled!==s.filled)
  tip(s.filled===l.need?'Honey gate open!':'One down! A rock for the other pot, please.',1900);
 if(!swap&&active(s)===l.goal&&s.ate!==l.total)tip('So close! Eat all the hay and rings first.',2400);
 counters();persist();
 if(finished(l,s)){
  clearInput();clearHint();mode='win';winning=start+duration;
  recordClear(+$('moves').textContent);tip('That was one very good carrot.');soundFX('finish');
 }
}
function stepGame(t){
 if(motion){
  const a=motion,elapsed=t-a.start;
  if(a.dig&&!a.dug&&elapsed>=a.travel*.25){a.dug=true;crumbs(a.via,a.d)}
  for(const [i,e] of a.events.entries()){
   if(!e.started&&elapsed>=e.start){e.started=true;burrowSound(e.kind==='fall'&&e.to<e.from?'lift':e.kind,e.cells)}
   const continued=a.events[i+1]?.which===e.which;
   if(!e.done&&elapsed>=e.start+e.length){
    e.done=true;
    if(!continued){
     if(e.kind==='sink'){
      scatter(e.from,'snack');
      if(e.open){burrowSound('gate');for(const i of l.gates)scatter(i,'swap')}
     }else{
      if(e.kind!=='push')burrowSound('land');
      scatter(e.to,'dust');
     }
    }
   }
  }
  if(elapsed>=a.duration){
   motion=null;
   if(!a.bump){
    if(a.ate||winning)munchFX(s.turn,active(s),!!winning);
    else if(a.swap){scatter(active(s),'swap');bark(active(s),names[s.turn]+'!',600)}
    else if(a.warp){scatter(active(s),'swap');bark(active(s),'Pop!',510)}
    else if(a.from.up!==s.up){scatter(active(s),'swap');bark(active(s),s.up?'Wheee!':'Plop!',580)}
    else if(!s.up&&a.dig&&active(s)>=W&&s.rocks.includes(active(s)-W))bark(active(s)-W,'Nice hat!',640);
    else if(a.dig&&rand(4)===0)bark(active(s),choose(['Dig dig!','Ptooey!','Sniff…']),510);
   }
  }
 }
 if(mode==='win'&&t>winning+1370){
  const ending=nextEnding();
  if(ending)startFilm(ending,'victory');
  else completion();
 }
 if(mode!=='game'||motion)return;
 if(queue.length){
  move(queue.shift());if(!queue.length)auto=false;
 }else if(held.length&&t>repeatAt){
  move(held.at(-1).d);repeatAt=t+(motion?.bump?235:105);
 }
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
function walk(target){
 if(mode!=='game'||target<0||target>=N)return;
 clearInput();
 if(target===active(s)){
  soundFX('pet');bites[s.turn]=null;popcorn[s.turn]=time()+700;munch[s.turn]=time()+700;
  scatter(target,'swap');bark(target,choose(['Popcorn!','Prrrp!','I dig you!','More hay?','Boop!']));return;
 }
 if(target===buddy(s)){enqueue(4);return}
 const adj=l.step[active(s)].indexOf(target);
 if(adj>=0){enqueue(adj);return}
 let path;
 if(s.rocks.includes(target)){
  // Only walk up to a rock when it will still be there for the push.
  for(const d of [1,3]){
   const near=l.step[target][4-d];
   if(near<0)continue;
   const way=pathTo(l,s,near);
   if(!way)continue;
   const end=way.reduce((a,m)=>transition(l,a,m),s);
   if(end.rocks.includes(target)&&transition(l,end,d)&&(!path||way.length+1<path.length))path=[...way,d];
  }
 }else if(!l.walls[target]){
  const exit=l.raw[target]==='T'?l.tunnels[1-l.tunnels.indexOf(target)]:target;
  path=pathTo(l,s,exit);
 }
 if(path?.length){queue=path;auto=true}
 else{
  soundFX('bump');
  if(closed(l,s,target))tip('Fill every honey pot with a rock to open this gate.',2400);
  else if(l.walls[target])bark(target,'Too tough!',590);
  else tip(s.q>=0?'Try switching pigs, or ask for a hint.':'No clear path yet. Try digging or pushing a rock.',2050);
 }
}
