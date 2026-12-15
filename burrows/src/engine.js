'use strict';
// Each turn produces a new, fully settled board. Only the animator asks for
// the intermediate rock positions. Undo and the solver never depend on time.
const W=9,H=6,N=W*H,DX=[0,1,0,-1],DY=[-1,0,1,0];
const dirs=['up','right','down','left'];
function parseLevel([title,tip,...rows]){
 const raw=rows.join('');
 if(rows.length!==H||rows.some(row=>row.length!==W)||/[^.#:OhoCpqT]/.test(raw))throw Error('Bad map '+title);
 const find=c=>Array.from(raw,(_,i)=>i).filter(i=>raw[i]===c);
 const [p]=find('p'),[q=-1]=find('q'),[goal]=find('C'),rocks=find('O');
 const soil=find(':'),snacks=[...find('h'),...find('o')],tunnels=find('T');
 if(find('p').length!==1||find('q').length>1||find('C').length!==1||
    !snacks.length||snacks.length>30||soil.length>30||![0,2].includes(tunnels.length))throw Error(title);
 const walls=Array.from(raw,c=>c==='#');
 const masks=ids=>{
  const bits=Array(N).fill(0);
  ids.forEach((cell,n)=>bits[cell]=1<<n);
  return bits;
 };
 const step=walls.map((_,i)=>DX.map((dx,d)=>{
  const x=i%W+dx,y=Math.floor(i/W)+DY[d],to=x+y*W;
  return x<0||x>=W||y<0||y>=H||walls[to]?-1:to;
 }));
 const start={p,q,turn:0,rocks,dug:0,ate:0};
 const l={title,tip,raw,step,walls,goal,tunnels,snacks,dirt:masks(soil),food:masks(snacks),total:(1<<snacks.length)-1,start};
 if(settle(l,start)!==start)throw Error('Unstable opening in '+title);
 return l;
}
function active(s){return s.turn?s.q:s.p}
function buddy(s){return s.turn?s.p:s.q}
function finished(l,s){return active(s)===l.goal&&s.ate===l.total}
function clearForRock(l,s,i){
 return i>=0&&i!==s.p&&i!==s.q&&i!==l.goal&&l.raw[i]!=='T'&&
  !(l.dirt[i]&~s.dug)&&!(l.food[i]&~s.ate)&&!s.rocks.includes(i);
}
function settle(l,state,events){
 // Every fall/roll increases y. Settle the lowest movable rock first,
 // breaking ties left-to-right. A rock can only roll off another rock.
 let s=state;
 for(;;){
  let which=-1,from=-1,to,roll;
  for(let k=0;k<s.rocks.length;k++){
   const i=s.rocks[k],down=l.step[i][2];
   if(down<0||from>=0&&(Math.floor(i/W)<Math.floor(from/W)||
     Math.floor(i/W)===Math.floor(from/W)&&i>from))continue;
   let target=-1,side=0;
   if(clearForRock(l,s,down))target=down;
   else if(s.rocks.includes(down)){
    for(const d of [3,1]){
     const across=l.step[i][d],diagonal=l.step[down][d];
     if(clearForRock(l,s,across)&&clearForRock(l,s,diagonal)){
      target=diagonal;side=DX[d];break;
     }
    }
   }
   if(target>=0){which=k;from=i;to=target;roll=side}
  }
  if(which<0)return s;
  if(s===state)s={...s,rocks:s.rocks.slice()};
  s.rocks[which]=to;
  if(events){
   const last=events.at(-1);
   if(!roll&&last?.kind==='fall'&&last.which===which)last.to=to;
   else events.push({kind:roll?'roll':'fall',which,from,to,roll});
  }
 }
}
function transition(l,s,d,walkOnly=false,events=null){
 if(d===4)return s.q<0?null:{...s,turn:1-s.turn};
 const from=active(s),entry=l.step[from][d];
 if(entry<0||entry===buddy(s))return null;
 let to=entry,rocks=s.rocks;
 const which=rocks.indexOf(entry);
 if(which>=0){
  if(walkOnly||!DX[d])return null;
  const dest=l.step[entry][d];
  if(!clearForRock(l,s,dest))return null;
  rocks=rocks.slice();rocks[which]=dest;
  if(events)events.push({kind:'push',which,from:entry,to:dest,roll:DX[d]});
 }
 if(l.raw[entry]==='T'){
  to=l.tunnels[1-l.tunnels.indexOf(entry)];
  if(to===buddy(s)||to===from)return null;
 }
 return settle(l,{...s,[s.turn?'q':'p']:to,rocks,dug:s.dug|l.dirt[to],ate:s.ate|l.food[to]},events);
}
function keyOf(s,turn=s.turn){
 // Pig identity matters, rock identity does not. Keep the turn for the
 // hint cache, even though either pig can take the next counted move.
 return [s.p,s.q,turn,s.dug,s.ate,...s.rocks.slice().sort((a,b)=>a-b)].join('/');
}
function* search(l,start,target=-1){
 const walk=target>=0,team=!walk&&start.q>=0;
 const queue=[start],parents=[-1],moves=[-1],seen=new Set([keyOf(start,0)]);
 for(let i=0;i<queue.length;i++){
  if(i&&i%400===0)yield i;
  const s=queue[i];queue[i]=null;
  const tag=team&&buddy(s)===l.goal&&s.ate===l.total;
  if(walk?active(s)===target:finished(l,s)||tag){
   const path=tag?[4]:[];
   for(let k=i;k;k=parents[k]){
    path.push(moves[k]%4);
    if(moves[k]>=4)path.push(4);
   }
   return path.reverse();
  }
  if(finished(l,s))continue;
  for(let swap=0;swap<=(team?1:0);swap++){
   const who=swap?transition(l,s,4):s;
   for(let d=0;d<4;d++){
    const next=transition(l,who,d,walk);
    if(!next)continue;
    const key=keyOf(next,0);
    if(seen.has(key))continue;
    seen.add(key);queue.push(next);parents.push(i);moves.push(d+4*swap);
   }
  }
 }
 return null;
}
function pathTo(l,s,target){
 const gen=search(l,s,target);
 let step;do{step=gen.next()}while(!step.done);
 return step.value;
}
