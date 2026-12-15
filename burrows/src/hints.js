// Cache suffixes, including switches. Walk, hint and par all replay the same
// settled states. The id invalidates a pending search on input or restart.
function cacheRoute(state,path){
 cache.set(keyOf(state),path);
 if(path)for(let i=0;i<path.length;i++){
  state=transition(l,state,path[i]);
  cache.set(keyOf(state),path.slice(i+1));
 }
}
async function findSolution(state,id){
 if(cache.has(keyOf(state)))return cache.get(keyOf(state));
 const solver=search(l,state);
 while(id===hintID){
  const start=time();let step;
  do{step=solver.next()}while(!step.done&&time()-start<7);
  if(step.done){cacheRoute(state,step.value);return step.value}
  await new Promise(requestAnimationFrame);
 }
}
function showHint(){
 const d=hintPath[0],next=transition(l,s,d),dir=dirs[d];
 if(d===4){
  $('swap').classList.add('calling');tip('Switch to '+names[next.turn]+' with Space or the swap button.');return;
 }
 const roll=next.rocks!==s.rocks;
 tip(next.up!==s.up?'Step '+dir+' to turn gravity '+(next.up?'up.':'down.'):
     next.filled!==s.filled?'Go '+dir+' to fill a honey pot.':
     s.rocks.includes(active(next))?'Push the rock '+dir+'.':
     roll?'Move '+dir+' and let gravity do the work.':
     next.ate!==s.ate?'Go '+dir+' for the '+(l.raw[active(next)]==='o'?'ring treat!':'hay!'):
     finished(l,next)?'Go '+dir+' for the carrot!':
     next.dug!==s.dug?'Dig '+dir+' through the soil.':
     l.raw[active(next)]==='T'?'Go '+dir+' through the tunnel.':
     names[s.turn]+', go '+dir+(hintPath.length>1?' along the dotted path.':'.'));
}
async function getHint(){
 if(mode!=='game')return;
 if(rescue>=0){restore(rescue);tip('Back on track! Tap Hint for your next move.',2300);return}
 clearInput();
 if(hintPath.length){clearHint();tip();return}
 const id=++hintID;
 $('hint').classList.add('calling');tip('Sniffing out a path…');soundFX('hint');
 const path=await findSolution(s,id);
 if(id!==hintID)return;
 if(!path){
  // Once a position is unsolvable, all its descendants are too.
  let lo=0,hi=past.length;
  while(lo+1<hi){
   const mid=floor((lo+hi)/2);
   const valid=await findSolution(past[mid].s,id);if(id!==hintID)return;
   if(valid)lo=mid;else hi=mid;
  }
  rescue=lo;$('hint').textContent='Rewind';tip('Dead end! Rewind to the last solvable move.');return;
 }
 let it=s;
 for(const d of path){
  if(d===4&&hintPath.length)break;
  const next=transition(l,it,d);hintPath.push(d);
  if(d===4||next.rocks!==it.rocks||next.ate!==it.ate||next.dug!==it.dug||
     l.raw[active(next)]==='T'||hintPath.length>=6)break;
  it=next;
 }
 showHint();
}
