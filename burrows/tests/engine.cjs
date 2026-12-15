'use strict';
const assert = require('node:assert/strict');
const {levels,parseLevel,transition,active,settle,finished,solve,keyOf,pathTo}=require('../tools/game.cjs');

// Independent move counts, no cached paths or turn folding. Keep both pigs
// in the queue. A switch stays in the same layer, a step costs one move.
// Disabling a lesson must remove every solution, including longer detours.
function minimum(l,exclude=''){
 const seen=new Set();
 let layer=[l.start];
 for(let cost=0;layer.length;cost++){
  const next=[];
  while(layer.length){
   const s=layer.pop();
   const key=[s.p,s.q,s.turn,s.dug,s.ate,s.filled,s.up,...s.rocks].join(',');
   if(seen.has(key))continue;
   seen.add(key);
   if(finished(l,s))return cost;
   for(let d=0;d<=4;d++){
    const events=[],n=transition(l,s,d,false,events);
    if(!n)continue;
    if(exclude==='star'&&s.up!==n.up||exclude==='gate'&&l.raw[active(n)]==='G'||
       exclude==='dig'&&s.dug!==n.dug||exclude==='tunnel'&&l.raw[active(n)]==='T'||
       exclude==='Biscuit'&&n.p!==s.p||exclude==='Pepper'&&n.q!==s.q||
       exclude&&events.some(e=>e.kind===exclude))continue;
    (d===4?layer:next).push(n);
   }
  }
  layer=next;
 }
 return Infinity;
}
const required=[['dig','push','fall'],['dig','fall'],['roll'],['push','roll','tunnel'],['roll','Biscuit','Pepper'],
 ['tunnel','push','fall'],['push','gate'],['gate','roll'],['gate','fall','push'],
 ['gate','push','Biscuit','Pepper'],['gate','roll','tunnel'],['gate','tunnel','Biscuit','Pepper'],
 ['star','fall'],['star','roll'],['star','roll','gate'],['star','gate','Biscuit','Pepper'],
 ['star','gate','roll'],['star','gate','tunnel','Biscuit','Pepper']];
for(const [index,data] of levels.entries()){
 const l=parseLevel(data),route=solve(data),steps=route.replaceAll('4','').length;
 assert.equal(steps,minimum(l),l.title);
 if(l.start.q>=0){
  const handoffs={4:2,9:1,11:1,15:9,17:4};
  assert.equal(route.length-steps,handoffs[index],'unnecessary handoff in '+l.title);
 }
 let s=l.start;
 for(const d of Array.from(route,Number)){
  Object.freeze(s);Object.freeze(s.rocks);
  const events=[],n=transition(l,s,d,false,events);
  assert.deepEqual(n,transition(l,s,d),'optional animation trace must not affect the board');
  assert.equal(settle(l,n),n,'stable state');
  const visible=n.rocks.filter(i=>i>=0);
  assert.equal(new Set(visible).size,visible.length);
  assert.equal(visible.length+l.pots.filter(i=>l.cup[i]&n.filled).length,s.rocks.length);
  const replay=Array.from(s.rocks);
  for(const {which,from,to} of events){assert.equal(replay[which],from);replay[which]=to}
  assert.deepEqual(replay,Array.from(n.rocks));
  assert(!finished(l,s));s=n;
 }
 assert(finished(l,s));assert.equal(s.filled,l.need);
 for(const rule of required[index])assert.equal(minimum(l,rule),Infinity,l.title+' can bypass '+rule);
 console.log(l.title,steps,'moves, requires',required[index].join(', '));
}

const flat=parseLevel(['Gravity','', 'p..h..o.C','.........','.........','.........','.........','.........']);
const setup=(rocks,more={})=>({...flat.start,rocks,...more});
const stack=setup([40,49]);
assert.equal(settle(flat,stack).rocks[0],48,'roll left first');
assert.equal(settle(flat,setup([40,49],{p:39})).rocks[0],50,'pig blocks the side');
assert.equal(settle(flat,setup([40,49],{q:48})).rocks[0],50,'buddy blocks diagonal');
assert.equal(settle(flat,setup([40,49],{q:48,p:41})).rocks[0],40,'both paths obstructed');
assert.equal(settle(flat,setup([4],{p:40})).rocks[0],31,'pigs are safe');
assert.equal(transition(flat,setup([40],{p:49}),0),null,'no lifting rocks');
assert.equal(transition(flat,setup([49,50],{p:48}),1),null,'no chain push');
assert.equal(transition(flat,setup([2],{p:1}),1),null,'no covering food');
assert.equal(transition(flat,setup([7],{p:6}),1),null,'no covering carrot');
assert(!finished(flat,setup([],{p:flat.goal})),'no early carrot');
assert(finished(flat,setup([],{q:flat.goal,turn:1,ate:flat.total})),'Pepper can finish');
assert.equal(keyOf(setup([48,50])),keyOf(setup([50,48])));
assert.throws(()=>parseLevel(['Bad opening','','p..h..o.C','...O.....','.........','.........','.........','.........']),/Unstable/);
const first=parseLevel(levels[0]);
assert.equal(pathTo(first,first.start,first.goal),null,'no automatic push on tap-to-walk');
const third=parseLevel(levels[2]);
const stuck=[3,3,0].reduce((s,d)=>transition(third,s,d),third.start);
assert.equal(pathTo(third,stuck,-1),null,'leaving hay under the rock is a dead end');
console.log('Gravity, collisions, safety, animation traces, early carrot and dead ends pass.');

// Both introductory maps should reward exploring in any order. Enumerate
// every reachable position, then walk the edges backwards from carrots.
for(const data of levels.slice(0,2)){
 const l=parseLevel(data);
 const states=[l.start],ids=new Map([[keyOf(l.start),0]]),incoming=[[]],good=new Set();
 for(const [i,s] of states.entries()){
  if(finished(l,s)){good.add(i);continue}
  for(let d=0;d<4;d++){
   const n=transition(l,s,d);
   if(!n)continue;
   const id=keyOf(n);
   if(!ids.has(id)){ids.set(id,states.length);states.push(n);incoming.push([])}
   incoming[ids.get(id)].push(i);
  }
 }
 for(const i of good)for(const prev of incoming[i])good.add(prev);
 assert.equal(good.size,states.length,l.title+' has a dead end');
 console.log(l.title,'can be finished from all',states.length,'positions');
}

// In Double Dig the passage above the ring corridor lets Pepper return.
// The ledge under the rolling rock keeps the second rock out of that passage.
// Check every winning board, including detours where Pepper gets the carrot.
for(const data of levels.filter(data=>data.slice(2).join('').includes('q'))){
 const team=parseLevel(data),pending=[team.start],visited=new Set([keyOf(team.start)]);
 let finishes=0;
 while(pending.length){
  const s=pending.pop();
  if(finished(team,s)){
   finishes++;
   const friend=transition(team,s,4);
   assert(team.step[team.goal].some(i=>i>=0&&pathTo(team,friend,i)!==null),
    'The other pig cannot walk back to the carrot in '+team.title+' '+keyOf(s));
   continue;
  }
  for(let d=0;d<=4;d++){
   const next=transition(team,s,d);
   if(!next)continue;
   const id=keyOf(next);
   if(!visited.has(id)){visited.add(id);pending.push(next)}
  }
 }
 assert(finishes>0);
 console.log(team.title,'lets the pigs reunite in all',finishes,'finishing positions');
}

assert.equal(settle(flat,setup([4,13],{up:true})).rocks[1],5,'hay blocks the left roll');
const inverted=settle(flat,setup([4,13],{up:true,ate:flat.total}));
assert.equal(inverted.rocks[1],3,'roll up and left on a ceiling');
const vault=parseLevel(['Vault','','pOAG.ho.C','##..#....','.........','.........','.........','.........']);
const trace=[];
const opened=transition(vault,vault.start,1,false,trace);
assert.deepEqual(trace.map(e=>e.kind),['push','sink']);
assert.equal(opened.rocks[0],-1);
assert.equal(opened.filled,1);
assert.equal(transition(vault,{...vault.start,p:2},1),null);
assert.equal(transition(vault,transition(vault,opened,1),1).p,3,'a filled pot and open gate are walkable');
const sky=parseLevel(levels[12]);
const flip=transition(sky,transition(sky,sky.start,1),1);
assert(flip.up&&flip.rocks[0]<sky.start.rocks[0]);
assert(!transition(sky,transition(sky,flip,3),1).up,'returning to a star toggles gravity again');
