'use strict';
// Snow (.) grips the paws. Ice (~) carries them to the next foothold.
// A snack lies on ice. The carrot and everyone's starting spots are snow.
function parseLevel([title,tip,...rows]){
 const raw=rows.join('');
 if(rows.length!==H||rows.some(r=>r.length!==W)||/[^.#~*pqoCh]/.test(raw))throw Error('Bad map: '+title);
 const cells=Array.from({length:N},(_,i)=>i);
 const snacks=cells.filter(i=>'ho'.includes(raw[i]));
 const food=new Int32Array(N);
 snacks.forEach((i,n)=>food[i]=1<<n);
 const ice=cells.map(i=>'~oh'.includes(raw[i]));
 const step=cells.map(i=>DX.map((x,d)=>{
  const u=i%W+x,v=Math.floor(i/W)+DY[d],j=u+v*W;
  return u<0||u>=W||v<0||v>=H||raw[j]==='#'?-1:j;
 }));
 const p=raw.indexOf('p'),q=raw.indexOf('q'),goal=raw.indexOf('C'),ball=raw.indexOf('*');
 if(p<0||goal<0||snacks.length>20||'pqC*'.split('').some(c=>raw.indexOf(c)!==raw.lastIndexOf(c)))throw Error('Bad pieces: '+title);
 return {title,tip,raw,step,ice,food,snacks,goal,total:(1<<snacks.length)-1,start:{p,q,ball,turn:0,ate:0}};
}
function buddy(s){return s.turn?s.p:s.q}
function glide(l,s,d,trail){
 const other=buddy(s),from=active(s);
 let at=from,ball=s.ball,ate=s.ate;
 for(;;){
  const to=l.step[at][d];
  if(to<0||to===other)break;
  if(to===ball){
   // Bumping into a ball ends a glide. Only a fresh nudge sends it off.
   if(at!==from)break;
   for(;;){
    const end=l.step[ball][d];
    if(end<0||end===other||end===l.goal||(l.food[end]&~ate))break;
    ball=end;if(!l.ice[end])break;
   }
   if(ball===to)return null;
  }
  at=to;ate|=l.food[to];
  if(trail)trail.push(to);
  if(!l.ice[at]||at===s.ball)break;
 }
 if(at===from)return null;
 return {p:s.turn?s.p:at,q:s.turn?at:s.q,turn:s.turn,ball,ate};
}
function transition(l,s,d){
 if(d===4)return s.q<0?null:{...s,turn:1-s.turn};
 return glide(l,s,d);
}
function keyOf(l,s,turn=s.turn){
 return (((s.p*(N+1)+s.q+1)*(N+1)+s.ball+1)*(l.total+1)+s.ate)*2+turn;
}
// One edge per paid move. Either pig can take that move at no extra cost.
// Break ties locally by trying the active pig first.
function* search(l,start){
 const visited=new Set([keyOf(l,start,0)]),states=[start],prev=[-1],action=[-1];
 for(let j=0;j<states.length;j++){
  if(j&&j%1800===0)yield j;
  const s=states[j];states[j]=null;
  const waiting=buddy(s)===l.goal&&s.ate===l.total;
  if(finished(l,s)||waiting){
   const path=waiting?[4]:[];
   for(let k=j;k;k=prev[k]){
    path.push(action[k]%4);
    if(action[k]>=4)path.push(4);
   }
   return path.reverse();
  }
  for(let swap=0;swap<=(s.q<0?0:1);swap++){
   const turn=swap?transition(l,s,4):s;
   for(let d=0;d<4;d++){
    const next=transition(l,turn,d);
    if(!next)continue;
    const key=keyOf(l,next,0);
    if(visited.has(key))continue;
    visited.add(key);states.push(next);prev.push(j);action.push(d+swap*4);
   }
  }
 }
 return null;
}
// Tapping an ice square includes gliding across it. Never push a snowball
// or switch pigs as a side effect of auto-walking.
function pathTo(l,s,target,stop=false){
 const seen=new Set([active(s)]),queue=[[s,[]]];
 for(let j=0;j<queue.length;j++){
  const [state,path]=queue[j];
  for(let d=0;d<4;d++){
   const trail=[],next=glide(l,state,d,trail);
   if(!next||state.ball!==next.ball)continue;
   const at=active(next);
   if(stop?at===target:trail.includes(target))return [...path,d];
   if(!seen.has(at)&&!finished(l,next)){seen.add(at);queue.push([next,[...path,d]])}
  }
 }
 return null;
}
