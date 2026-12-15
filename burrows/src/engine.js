'use strict';
// Each turn produces a new, fully settled board. Only the animator asks for
// the intermediate rock positions. Undo and the solver never depend on time.
const W=9,H=6,N=W*H,DX=[0,1,0,-1],DY=[-1,0,1,0];
const dirs=['up','right','down','left'];
function parseLevel([title,tip,...rows]){
 const raw=rows.join('');
 if(rows.length!==H||rows.some(row=>row.length!==W)||/[^.#:OhoCpqTAGS]/.test(raw))throw Error('Bad map '+title);
 const find=c=>Array.from(raw,(_,i)=>i).filter(i=>raw[i]===c);
 const [p]=find('p'),[q=-1]=find('q'),[goal]=find('C'),rocks=find('O');
 const soil=find(':'),snacks=[...find('h'),...find('o')],tunnels=find('T'),pots=find('A'),gates=find('G'),stars=find('S');
 if(find('p').length!==1||find('q').length>1||find('C').length!==1||
    !snacks.length||snacks.length>30||soil.length>30||pots.length>8||!!pots.length!==!!gates.length||![0,2].includes(tunnels.length))throw Error(title);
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
 const start={p,q,turn:0,rocks,dug:0,ate:0,filled:0,up:false};
 const l={title,tip,raw,step,walls,goal,tunnels,snacks,pots,gates,stars,cup:masks(pots),need:(1<<pots.length)-1,dirt:masks(soil),food:masks(snacks),total:(1<<snacks.length)-1,start};
 if(settle(l,start)!==start)throw Error('Unstable opening in '+title);
 return l;
}
function active(s){return s.turn?s.q:s.p}
function buddy(s){return s.turn?s.p:s.q}
function finished(l,s){return active(s)===l.goal&&s.ate===l.total}
function closed(l,s,i){return l.raw[i]==='G'&&s.filled!==l.need}
function clearForRock(l,s,i){
 return i>=0&&i!==s.p&&i!==s.q&&i!==l.goal&&l.raw[i]!=='T'&&l.raw[i]!=='S'&&!closed(l,s,i)&&!(l.cup[i]&s.filled)&&
  !(l.dirt[i]&~s.dug)&&!(l.food[i]&~s.ate)&&!s.rocks.includes(i);
}
// A full pot is a footbridge. Keep the original rock index for the
// animation, even after the rock has disappeared under the honey.
function land(l,s,which,to,events){
 s.rocks[which]=to;
 if(l.cup[to]){
  s.filled|=l.cup[to];s.rocks[which]=-1;
  if(events)events.push({kind:'sink',which,from:to,to:-1,roll:0,open:s.filled===l.need});
 }
}
function settle(l,state,events){
 // Resolve the rock furthest along gravity first, left to right on ties.
 // Each fall or roll makes progress in one direction until the next turn.
 let s=state;
 const gravity=s.up?0:2;
 for(;;){
  let which=-1,from=-1,to,roll;
  for(let k=0;k<s.rocks.length;k++){
   const i=s.rocks[k];
   if(i<0)continue;
   const down=l.step[i][gravity];
   const rows=Math.floor(i/W)-Math.floor(from/W);
   if(down<0||from>=0&&(rows===0?i>from:s.up?rows>0:rows<0))continue;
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
  if(events){
   const last=events.at(-1);
   if(!roll&&last?.kind==='fall'&&last.which===which)last.to=to;
   else events.push({kind:roll?'roll':'fall',which,from,to,roll});
  }
  land(l,s,which,to,events);
 }
}
function transition(l,s,d,walkOnly=false,events=null){
 if(d===4)return s.q<0?null:{...s,turn:1-s.turn};
 const from=active(s),entry=l.step[from][d];
 if(entry<0||entry===buddy(s)||closed(l,s,entry))return null;
 let to=entry,dest;
 const which=s.rocks.indexOf(entry);
 if(which>=0){
  if(walkOnly||!DX[d])return null;
  dest=l.step[entry][d];
  if(!clearForRock(l,s,dest))return null;
  if(events)events.push({kind:'push',which,from:entry,to:dest,roll:DX[d]});
 }
 if(l.raw[entry]==='T'){
  to=l.tunnels[1-l.tunnels.indexOf(entry)];
  if(to===buddy(s)||to===from)return null;
 }
 const next={...s,[s.turn?'q':'p']:to,dug:s.dug|l.dirt[to],ate:s.ate|l.food[to]};
 if(which>=0){
  next.rocks=s.rocks.slice();
  land(l,next,which,dest,events);
 }
 if(l.raw[to]==='S')next.up=!s.up;
 return settle(l,next,events);
}
function keyOf(s,turn=s.turn){
 // Pig identity matters, rock identity does not. Keep the turn for the
 // hint cache, even though either pig can take the next counted move.
 return [s.p,s.q,turn,s.dug,s.ate,s.filled,+s.up,...s.rocks.slice().sort((a,b)=>a-b)].join('/');
}
function* search(l,start,target=-1){
 const walk=target>=0,team=!walk&&start.q>=0;
 const queue=[start],parents=[-1],moves=[-1],swaps=[0],seen=new Map([[keyOf(start,0),0]]);
 // One breadth layer per counted step. On ties, prefer fewer handoffs.
 // The cheaper arrival always suffices for either pig's next step: if it
 // ends on the other pig, the extra switch can at worst tie the cost.
 for(let begin=0;begin<queue.length;){
  const end=queue.length;
  let best=-1,cost=Infinity,tag=false;
  for(let i=begin;i<end;i++){
   if(i&&i%400===0)yield i;
   const s=queue[i];queue[i]=null;
   const pass=team&&buddy(s)===l.goal&&s.ate===l.total;
   if(walk?active(s)===target:finished(l,s)||pass){
    if(swaps[i]+pass<cost){best=i;cost=swaps[i]+pass;tag=pass}
    if(!cost)break;
   }
   if(best>=0||finished(l,s))continue;
   for(let swap=0;swap<=(team?1:0);swap++){
    const who=swap?transition(l,s,4):s;
    for(let d=0;d<4;d++){
     const next=transition(l,who,d,walk);
     if(!next)continue;
     const key=keyOf(next,0),count=swaps[i]+swap;
     let id=seen.get(key);
     if(id===undefined){id=queue.length;seen.set(key,id)}
     else if(id<end||swaps[id]<=count)continue;
     queue[id]=next;parents[id]=i;moves[id]=d+4*swap;swaps[id]=count;
    }
   }
  }
  if(best>=0){
   const path=tag?[4]:[];
   for(let k=best;k;k=parents[k]){
    path.push(moves[k]%4);
    if(moves[k]>=4)path.push(4);
   }
   return path.reverse();
  }
  begin=end;
 }
 return null;
}
function pathTo(l,s,target){
 const gen=search(l,s,target);
 let step;do{step=gen.next()}while(!step.done);
 return step.value;
}
