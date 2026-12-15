function defaultTip(){
 if(s.ate===l.total&&s.q>=0&&(s.turn?s.p:s.q)===l.goal)return 'Switch to '+names[1-s.turn]+' to grab the carrot!';

 return s.ate===l.total?'Carrot time! Follow that lovely crunch.':l.tip;
}
function tip(message,duration=0){
 clearTimeout(noticeTimer);
 $('tip').textContent=message||defaultTip();
 if(duration)noticeTimer=setTimeout(()=>tip(),duration);
}
function munchFX(k,pos,finish){
 bites[k]={kind:finish?'C':l.raw[pos],start:time()};
 munch[k]=time()+(finish?1250:550);
 scatter(pos,finish?'win':'snack');
 const choice=finish?['WHEEK!','Carrot!!!','Yippee!']:l.raw[pos]==='h'?['Hay there!','Nom nom','Fluff!','Cronch!']:['Chomp!','Oooo!','Wheek!','Donut mind me!'];
 bark(pos,choose(choice),finish?1150:760);
}
function blocked(d){
 const cell=l.step[active(s)][d];
 if(cell>=0&&(cell===s.q||cell===s.p)){tip('Tap your friend or press Space to switch pigs.',2200)}
 else if(l.gate[cell])tip('Keep the matching switch pressed to open this gate.',2400);
 else if(l.lake[cell]&&!(s.bridges&l.lake[cell]))tip('Push a crate into the water to build a bridge.',2300);
 else if(s.boxes.includes(cell))tip('Try pushing from another side, or undo with Z.',2100);
 else if(cell>=0&&l.switches[active(s)])tip('The gate is occupied. Clear it before stepping off.',2500);
 if(time()-bumped>430){soundFX('bump');if(rand(4)===0)bark(active(s),choose(['Oof!','Boop!','Bonk!']),500)}
 bumped=time();motion={from:s,d,start:time(),duration:112,bump:true};
}
function move(d){
 if(mode!=='game'||motion)return;
 if(d===4&&s.q<0){walk(active(s));return}
 const n=transition(l,s,d);
 if(!n){
  if(DX[d])pose[s.turn]=DX[d];
  if(d!==4)blocked(d);
  queue=[];auto=false;return;
 }
 const prev=s,swap=d===4,push=n.boxes!==s.boxes,bridge=!!(n.bridges^s.bridges),ate=n.ate!==s.ate,gate=plates(l,s)!==plates(l,n);
 const via=swap?0:l.step[active(s)][d],warp=!swap&&via!==active(n);
 const duration=reduce.matches?64:swap?112:warp?260:push?154:122;
 past.push({s,d,pose:[...pose]});
 if(DX[d])pose[s.turn]=DX[d];
 const start=time();
 lastStep=start;
 motion={from:s,d,start,duration,push,bridge,via,warp,ate,gate,swap};
 s=n;
 if(swap)soundFX('swap');
 else if(warp)soundFX('warp');
 else soundFX(push?'push':'step',past.length);
 if(bridge)soundFX('splash');
 if(gate)soundFX('switch');
 if(ate)soundFX(l.raw[active(n)]==='h'?'hay':'ring');
 if(hintPath.length&&hintPath[0]===d){hintPath.shift();if(hintPath.length)showHint();else{clearHint();tip()}}
 else{if(hintPath.length||rescue!==-1||$('hint').classList.contains('calling'))clearHint();tip()}
 if(!swap&&active(s)===l.goal&&s.ate!==l.total)tip('So close! Eat all the hay and rings first.',2400);
 counters();persist();
 if(finished(l,s)){
  clearInput();clearHint();mode='win';winning=start+duration;let steps=+($('moves').textContent);
  recordClear(steps);
  tip('That was one very good carrot.');soundFX('finish');
 }
}
function endMotion(){
 const a=motion;motion=null;
 if(a.bump)return;
 if(a.ate||winning)munchFX(s.turn,active(s),!!winning);
 else if(a.swap){scatter(active(s),'swap');bark(active(s),s.turn?'Pepper!':'Biscuit!',600)}
 else if(a.bridge)scatter(l.step[a.via][a.d],'splash');
 else if(a.warp){scatter(active(s),'swap');bark(active(s),'Pop!',510)}
 else if(a.push)scatter(active(s),'dust');
 else if(!a.gate&&past.length%29===0)bark(active(s),choose(['Sniff sniff','Wheek?','Tummy...']),540);
}
function stepGame(t){
 if(motion&&t-motion.start>=motion.duration)endMotion();
 if(mode==='win'&&t>winning+1370){
  const end=nextEnding();if(end)startFilm(end,'victory');else completion();
 }
 if(mode!=='game'||motion)return;
 if(queue.length){
  const d=queue.shift();move(d);if(!queue.length)auto=false;
 }else if(held.length&&t>repeatAt){
  move(held.at(-1).d);repeatAt=t+(motion?.bump?235:105);
 }
}
function walk(target){
 if(mode!=='game'||target<0||target>=N)return;
 clearInput();
 if(target===active(s)){
  soundFX('pet');bites[s.turn]=null;popcorn[s.turn]=time()+700;munch[s.turn]=time()+700;scatter(target,'swap');bark(target,choose(['Wheek!','Popcorn!','Prrrp!','More hay?','Boop!']));return;
 }
 if(target===(s.turn?s.p:s.q)){enqueue(4);return}
 let path;
 if(s.boxes.includes(target)){
  const d=l.step[active(s)].indexOf(target);
  if(d>=0){enqueue(d);return}
  const options=[];
  for(let d=0;d<4;d++){
   const near=l.step[target][(d+2)%4];if(near<0)continue;
   const way=pathTo(l,s,near);
   if(way&&transition(l,way.reduce((a,m)=>transition(l,a,m),s),d))options.push([...way,d])
  }
  path=options.sort((a,b)=>a.length-b.length)[0];
 }else if(l.tunnels.includes(target)){
  path=pathTo(l,s,l.tunnels[1-l.tunnels.indexOf(target)]);
 }else if(!l.walls[target])path=pathTo(l,s,target);
 if(path&&path.length){
  queue=path;auto=true;
 }else{
  let d=l.step[active(s)].indexOf(target);
  if(d>=0)enqueue(d);else{
   soundFX('bump');
   if(l.gate[target])tip('Hold down the matching switch to open this gate.',2200);
   else if(l.lake[target])tip('Push a crate into water to build a bridge.',2200);
   else if(l.walls[target])bark(active(s),l.raw[target]==='#'?'Too leafy!':'Too crunchy!',700);
   else if(s.q>=0)tip('No clear path yet. Try switching pigs.',2100);
   else tip('No clear path yet. Try pushing a crate.',2100);
  }
 }
}
function cacheRoute(state,path){
 cache.set(keyOf(l,state),path);
 if(path)for(let i=0;i<path.length;i++){
  state=transition(l,state,path[i]);cache.set(keyOf(l,state),path.slice(i+1));
 }
}
async function findSolution(state,id){
 const k=keyOf(l,state);
 if(cache.has(k))return cache.get(k);
 const f=search(l,state);
 for(;;){
  const t=time();let next;
  do{next=f.next()}while(!next.done&&time()-t<8)
  if(next.done){
   cacheRoute(state,next.value);
   return next.value;
  }
  await new Promise(requestAnimationFrame);if(id!==hintID)return;
 }
}
function showHint(){
 let d=hintPath[0];if(d==null)return;
 const next=transition(l,s,d);
 if(d===4){tip('Switch to '+names[next.turn]+' with Space or the swap button.');$('swap').classList.add('calling');return}
 const who=names[s.turn],dir=dirs[d];
 const how=next.bridges!==s.bridges?'Push the crate '+dir+' to make a bridge.':
 next.boxes!==s.boxes?'Push the crate '+dir+'.':
 next.ate!==s.ate?'Move '+dir+' for the '+(l.raw[active(next)]==='o'?'ring treat!':'hay!'):
 l.raw[active(next)]==='T'?'Hop '+dir+' into the log.':
 finished(l,next)?'Move '+dir+' for the carrot!':
 l.switches[active(next)]?'Move '+dir+' onto the switch.':who+', go '+dir+(hintPath.length===1?'.':' along the dotted path.');
 tip(how);
}
async function getHint(){
 if(mode!=='game')return;
 if(rescue>=0){
  const at=rescue;restore(at);tip('Back on track! Tap Hint for your next move.',2600);return;
 }
 clearInput();
 if(hintPath.length){clearHint();tip();return}
 const id=++hintID;
 $('hint').classList.add('calling');tip('Sniffing out a path…');soundFX('hint');
 let path=await findSolution(s,id);
 if(id!==hintID)return;
 if(!path){
  let lo=0,hi=past.length;
  while(lo+1<hi){
   const mid=floor((lo+hi)/2);
   const valid=await findSolution(past[mid].s,id);if(id!==hintID)return;
   if(valid)lo=mid;else hi=mid;
  }
  rescue=lo;$('hint').innerHTML='Rewind';tip('Dead end! Rewind to the last solvable move.');return;
 }
 let it=s;
 for(let d of path){
  if(d===4&&hintPath.length)break;
  let next=transition(l,it,d);hintPath.push(d);
  if(d===4||next.boxes!==it.boxes||next.ate!==it.ate||l.raw[active(next)]==='T'||l.switches[active(next)]||hintPath.length>=6)break;
  it=next;
 }
 showHint()
}
