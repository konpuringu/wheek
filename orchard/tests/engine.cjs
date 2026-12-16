'use strict';
const assert = require('node:assert/strict');
const {parseLevel, levels, glide, transition, active, buddy, keyOf, finished, solve, pathTo} =
  require('../tools/game.cjs');

const lane = row => parseLevel(['Practice','',row,'#########','C########', ...Array(3).fill('#########')]);
const race = lane('p~h~o.~#~'), trail = [];
const stop = glide(race,race.start,1,trail);
assert.deepEqual(trail,[1,2,3,4,5]);
assert.equal(stop.ate,3);
assert.equal(stop.p,5);
assert.equal(race.start.ate,0);
assert.equal(pathTo(race,race.start,4).join(''),'1');
assert.equal(pathTo(race,race.start,4,true),null);
assert.equal(transition(race,race.start,4),null);

const roll = lane('p~*~~h.~q');
const approach = transition(roll,roll.start,1);
assert.equal(approach.p,1);
assert.equal(approach.ball,2);
const push = transition(roll,approach,1);
assert.equal(push.p,2);
assert.equal(push.ball,4); // A ball cannot cover a snack.
assert.equal(transition(roll,{...push,p:3},1),null);
assert.equal(transition(roll,{...push,p:3,ate:1},1).ball,6);
assert.equal(pathTo(roll,approach,5),null);
assert.equal(transition(roll,transition(roll,push,4),3).q,6);
assert.equal(transition(roll,{...push,q:6,turn:1},3).q,5);
const line = lane('p~~q~~~~#');
assert.equal(transition(line,line.start,1).p,2);
assert.equal(transition(line,{...line.start,p:2},1),null);
assert.equal(transition(line,{...line.start,turn:1},1).q,7);

// After every possible finish the other pig must be able to skate over
// to the carrot. Keep both the winner and the snowball in place.
function canShare(l, winner) {
  if (winner.q<0) return true;
  const other = transition(l,winner,4);
  const queue = [other], seen = new Set([active(other)]);
  for (const s of queue) {
    if (l.step[active(s)].includes(l.goal)) return true;
    for (let d=0; d<4; d++) {
      const t = transition(l,s,d);
      if (!t || t.ball!==s.ball || seen.has(active(t))) continue;
      queue.push(t);
      seen.add(active(t));
    }
  }
  return false;
}

// Enumerate the entire graph independently of the hint search. Each node
// records the actions shared by ALL shortest routes to that position.
const BALL=1, BRAKE=2, BISCUIT=4, PEPPER=8;
function verify(data, target) {
  const l=parseLevel(data);
  const route=Array.from(solve(data),Number);
  assert.equal(route.filter(d=>d!==4).length,target,l.title);
  const end=route.reduce((s,d)=>transition(l,s,d),l.start);
  assert(finished(l,end));
  const states=[l.start], edges=[[]], dist=[0], required=[0];
  // A winning glide ends immediately. If a friend is waiting on the
  // carrot, we can keep skating, or switch to that friend for free.
  const key=s=>keyOf(l,s,0)+Number(finished(l,s));
  const ids=new Map([[key(l.start),0]]);
  const goals=[], positions=new Set();
  let fewest=Infinity, used=15;
  for (let j=0; j<states.length; j++) {
    const s=states[j];
    const waiting=buddy(s)===l.goal && s.ate===l.total;
    if (finished(l,s) || waiting) {
      const winner=waiting?transition(l,s,4):s;
      goals.push(j);
      positions.add(key(winner));
      assert(canShare(l,winner),l.title+' left a pig behind');
      fewest=Math.min(fewest,dist[j]);
      if (dist[j]===fewest) used&=required[j];
      if (!waiting) continue;
    }
    for (const piece of (s.q<0||waiting ? [s] : [s,transition(l,s,4)])) {
      for (let d=0; d<4; d++) {
        const t=transition(l,piece,d);
        if (!t) continue;
        const at=active(t);
        let flags=required[j] | (t.turn?PEPPER:BISCUIT);
        if (piece.ball!==t.ball) flags|=BALL;
        else if (t.q>=0 && l.ice[at] && l.step[at][d]===buddy(t)) flags|=BRAKE;
        const k=key(t);
        let dest=ids.get(k);
        if (dest===undefined) {
          dest=states.length;
          ids.set(k,dest);
          states.push(t);
          edges.push([]);
          required.push(flags);
          dist.push(dist[j]+1);
        } else if (dist[dest]===dist[j]+1) required[dest]&=flags;
        edges[dest].push(j);
      }
    }
  }
  assert.equal(fewest,target);
  assert.equal(used,BISCUIT | (l.start.ball<0?0:BALL) | (l.start.q<0?0:PEPPER|BRAKE));
  const solvable=new Set(goals);
  for (const i of solvable) for (const j of edges[i]) solvable.add(j);
  assert.equal(solvable.size,states.length,l.title+' has a dead end');
  console.log(l.title, fewest+' moves,', states.length+' solvable positions,', positions.size+' finishes');
}
const targets=[5,8,9,12,13,17];
assert.equal(levels.length,targets.length);
levels.forEach((data,n)=>verify(data,targets[n]));
