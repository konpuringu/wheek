'use strict';
// The same transition function handles play, click-to-walk, and the hint solver.
const W=9,H=6,N=W*H,DELTA=[-W,1,W,-1],DX=[0,1,0,-1],DY=[-1,0,1,0];
const dirs=['up','right','down','left'];
function parseLevel(data){
 const [title,tip,...rows]=data,raw=rows.join('');
 if(rows.length!==H||rows.some(s=>s.length!==W)||/[^.O#~$ohCpqabABT]/.test(raw))throw Error('Bad map '+title);
 const indices=c=>[...raw].map((s,i)=>s===c?i:-1).filter(i=>i>=0);
 const boxes=indices('$'),snacks=[...indices('h'),...indices('o')],water=indices('~'),tunnels=indices('T'),goal=raw.indexOf('C');
 const masks=arr=>Array.from({length:N},(_,i)=>arr.includes(i)?1<<arr.indexOf(i):0);
 const walls=[...raw].map(s=>s==='O'||s==='#');
 const step=Array.from({length:N},(_,i)=>DELTA.map((d,j)=> i+d<0||i+d>=N||j===3&&i%W===0||j===1&&i%W===W-1||walls[i+d]?-1:i+d));
 const gate=[...raw].map(c=>c==='A'?1:c==='B'?2:0),switches=[...raw].map(c=>c==='a'?1:c==='b'?2:0);
 const p=raw.indexOf('p'),q=raw.indexOf('q');
 if(p<0||goal<0||!snacks.length||water.length>29||snacks.length>10||tunnels.length===1||boxes.length>3)throw Error(title);
 return {title,tip,raw,step,snacks,water,walls,tunnels,goal,gate,switches,food:masks(snacks),lake:masks(water),total:(1<<snacks.length)-1,
  start:{p,q,boxes,ate:0,bridges:0,turn:0}};
}
function active(s){return s.turn?s.q:s.p}
function plates(l,s){
 let t=l.switches[s.p]|l.switches[s.q];
 for(let i of s.boxes)t|=l.switches[i];
 return t;
}
function transition(l,s,d,walkOnly=false){
 if(d===4)return s.q<0?null:{...s,turn:1-s.turn};
 const from=active(s),buddy=s.turn?s.p:s.q,box=s.boxes;
 let to=l.step[from][d],i=box.indexOf(to),boxes=box,bridges=s.bridges;
 if(to<0||to===buddy||l.lake[to]&&!(bridges&l.lake[to]))return null;
 if(l.gate[to]&&!(plates(l,s)&l.gate[to]))return null;
 if(i>=0){
  if(walkOnly)return null;
  let dest=l.step[to][d];
  if(dest<0||dest===buddy||box.includes(dest)||l.raw[dest]==='T'||l.goal===dest||(l.food[dest]&~s.ate))return null;
  if(l.gate[dest]&&!(plates(l,s)&l.gate[dest]))return null;
  boxes=box.slice();
  if(l.lake[dest]&&!(bridges&l.lake[dest])){bridges|=l.lake[dest];boxes.splice(i,1)}
  else boxes[i]=dest;
 }
 if(l.raw[to]==='T'){
  to=l.tunnels[1-l.tunnels.indexOf(to)];
  if(to===buddy||to===from)return null;
 }
 const n={p:s.turn?s.p:to,q:s.turn?to:s.q,boxes,bridges,ate:s.ate|l.food[to],turn:s.turn};
 // Stepping off a flower cannot drop the gate on a guinea pig or crate.
 if(l.gate[s.p]||l.gate[s.q]||l.switches[from]||boxes!==box){
  const open=plates(l,n);
  if(((l.gate[n.p]|l.gate[n.q])&~open)||boxes.some(b=>l.gate[b]&~open))return null;
 }
 return n;
}
function finished(l,s){return s.ate===l.total&&active(s)===l.goal}
function keyOf(l,s,turn=s.turn){
 let k=(s.p*55+s.q+1)*2+turn;
 if(l.start.boxes.length) {
  let a=s.boxes[0]??54,b=s.boxes[1]??54,c=s.boxes[2]??54,tmp;
  if(a>b){tmp=a;a=b;b=tmp}if(b>c){tmp=b;b=c;c=tmp}if(a>b){tmp=a;a=b;b=tmp}
  k=k*55+a;
  if(l.start.boxes.length>=2)k=k*55+b;
  if(l.start.boxes.length>=3)k=k*55+c;
 }
 return (k*(l.total+1)+s.ate)*2**l.water.length+s.bridges;
}
// Expand each board by a single counted move. Switching pigs is free, so both
// choices of pig share a node. Keep the switch in the returned control sequence.
// Tap-to-walk stays with the current pig.
function* search(l,start,target=-1){
 const walk=target>=0,team=!walk&&start.q>=0,seen=new Set([keyOf(l,start,0)]);
 const queue=[start],parents=[-1],actions=[-1];
 for(let j=0;j<queue.length;j++){
  if(j&&j%3500===0)yield j;
  const s=queue[j];
  queue[j]=null;
  const tagToFinish=team&&s.ate===l.total&&(s.turn?s.p:s.q)===l.goal;
  if(walk?active(s)===target:finished(l,s)||tagToFinish){
   let path=tagToFinish?[4]:[];
   for(let k=j;k>0;k=parents[k]){
    path.push(actions[k]%4);
    if(actions[k]>=4)path.push(4);
   }
   return path.reverse();
  }
  if(finished(l,s))continue;
  for(let swap=0;swap<=(team?1:0);swap++){
   const who=swap?transition(l,s,4):s;
   for(let d=0;d<4;d++){
    const n=transition(l,who,d,walk);
    if(!n)continue;
    const k=keyOf(l,n,0);
    if(seen.has(k))continue;
    seen.add(k);queue.push(n);parents.push(j);actions.push(d+4*swap);
   }
  }
 }
 return null;
}
function pathTo(l,s,target){
 const finder=search(l,s,target);
 let step;do{step=finder.next()}while(!step.done);
 return step.value;
}
