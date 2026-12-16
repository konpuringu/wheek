'use strict';
// Each pig and the ball start on firm snow. Snacks lie on ice.
// A gust bends a glide, or stops you one tile short if you're facing into it.
// Star snow grips once and leaves ice. Its bit is shared by both pigs and the ball.
const arrows='^>v<';
function parseLevel([title,tip,...rows]){
 const raw=rows.join('');
 if(rows.length!==H||rows.some(r=>r.length!==W)||/[^.#~*pqoChs^>v<]/.test(raw))throw Error('Bad map: '+title);
 const cells=Array.from({length:N},(_,i)=>i);
 const snacks=cells.filter(i=>'ho'.includes(raw[i])),stars=cells.filter(i=>raw[i]==='s');
 const food=new Int32Array(N),snow=new Int32Array(N);
 snacks.forEach((i,n)=>food[i]=1<<n);
 stars.forEach((i,n)=>snow[i]=1<<n);
 const wind=cells.map(i=>arrows.indexOf(raw[i]));
 const ice=cells.map(i=>'~ohs'.includes(raw[i])||wind[i]>=0);
 const step=cells.map(i=>DX.map((x,d)=>{
  const u=i%W+x,v=Math.floor(i/W)+DY[d],j=u+v*W;
  return u<0||u>=W||v<0||v>=H||raw[j]==='#'?-1:j;
 }));
 // Check the longest possible glide with every star already spent.
 for(const i of cells)if(wind[i]>=0){
  const seen=new Set();
  for(let j=i,d=wind[i];j>=0&&ice[j];j=step[j][d]){
   if(wind[j]===(d+2)%4)break;
   if(wind[j]>=0)d=wind[j];
   if(seen.has(j*4+d))throw Error('Wind loop: '+title);
   seen.add(j*4+d);
  }
 }
 const p=raw.indexOf('p'),q=raw.indexOf('q'),goal=raw.indexOf('C'),ball=raw.indexOf('*');
 if(p<0||goal<0||snacks.length+stars.length>20||'pqC*'.split('').some(c=>raw.indexOf(c)!==raw.lastIndexOf(c)))throw Error('Bad pieces: '+title);
 return {title,tip,raw,step,ice,food,snacks,stars,snow,wind,goal,total:(1<<snacks.length)-1,start:{p,q,ball,turn:0,ate:0,spent:0}};
}
function buddy(s){return s.turn?s.p:s.q}
function direction(a,b){return b===a-W?0:b===a+1?1:b===a+W?2:3}
function glide(l,s,d,trail,rolling){
 const other=buddy(s),from=active(s);
 let at=from,ball=s.ball,ate=s.ate,spent=s.spent,pushing=false;
 for(;;){
  const to=l.step[at][d];
  if(to<0||to===other||l.wind[to]===(d+2)%4)break;
  if(!pushing&&to===ball){
   // An approaching pig stops at the ball. A fresh nudge rolls it.
   if(at!==from)break;
   if(trail)trail.push(to);
   pushing=true;at=to;continue;
  }
  if(pushing){
   if(to===l.goal||to===from||(l.food[to]&~ate))break;
   if(rolling)rolling.push(to);
  }else{
   ate|=l.food[to];
   if(trail)trail.push(to);
  }
  at=to;
  if(!l.ice[at])break;
  if(l.snow[at]&~spent){spent|=l.snow[at];break}
  if(l.wind[at]>=0)d=l.wind[at];
 }
 if(pushing){
  if(ball===at)return null;
  ball=at;at=s.ball;
 }
 if(at===from)return null;
 return {p:s.turn?s.p:at,q:s.turn?at:s.q,turn:s.turn,ball,ate,spent};
}
function transition(l,s,d){
 if(d===4)return s.q<0?null:{...s,turn:1-s.turn};
 return glide(l,s,d);
}
function keyOf(l,s,turn=s.turn){
 const positions=(s.p*(N+1)+s.q+1)*(N+1)+s.ball+1;
 return ((positions*(1<<l.stars.length)+s.spent)*(l.total+1)+s.ate)*2+turn;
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
 const location=u=>u.spent*N+active(u);
 const seen=new Set([location(s)]),queue=[[s,[]]];
 for(let j=0;j<queue.length;j++){
  const [state,path]=queue[j];
  for(let d=0;d<4;d++){
   const trail=[],next=glide(l,state,d,trail);
   if(!next||state.ball!==next.ball)continue;
   const at=active(next);
   if(stop?at===target:trail.includes(target))return [...path,d];
   const pos=location(next);
   if(!seen.has(pos)&&!finished(l,next)){seen.add(pos);queue.push([next,[...path,d]])}
  }
 }
 return null;
}
