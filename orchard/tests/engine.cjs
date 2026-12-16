'use strict';
const assert = require('node:assert/strict');
const {parseLevel, levels, direction, glide, transition, active, buddy, keyOf, finished, solve, tapDirection} =
  require('../tools/game.cjs');

const lane = row => parseLevel(['Practice','',row,'#########','C########', ...Array(3).fill('#########')]);
const race = lane('p~h~o.~#~'), trail = [];
const stop = glide(race,race.start,1,trail);
assert.deepEqual(trail,[1,2,3,4,5]);
assert.equal(stop.ate,3);
assert.equal(stop.p,5);
assert.equal(race.start.ate,0);
assert.equal(tapDirection(race,race.start,4),1); // Tap a snack en route.
assert.equal(tapDirection(race,race.start,5),1); // Or the landing.
assert.equal(tapDirection(race,race.start,6),-1); // Beyond the first stop.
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
assert.equal(tapDirection(roll,roll.start,2),-1); // No automatic approach.
assert.equal(tapDirection(roll,approach,2),1);
assert.equal(tapDirection(roll,approach,4),-1); // Only the ball reaches here.
assert.equal(tapDirection(roll,approach,5),-1);
assert.equal(transition(roll,transition(roll,push,4),3).q,6);
assert.equal(transition(roll,{...push,q:6,turn:1},3).q,5);
const line = lane('p~~q~~~~#');
assert.equal(transition(line,line.start,1).p,2);
assert.equal(tapDirection(line,line.start,4),-1);
assert.equal(transition(line,{...line.start,p:2},1),null);
assert.equal(transition(line,{...line.start,turn:1},1).q,7);

// Follow a bend in the same move, even when the rider is a snowball.
const bend=parseLevel(['Bend','','p~>~~v~~~','~~~~~h~~~','~~~~~.~~~','~~~~~C~~~','~~~s~~~~~','~~~o~~~~~']);
const curve=[];
assert.equal(glide(bend,bend.start,1,curve).p,23);
assert.deepEqual(curve,[1,2,3,4,5,14,23]);
assert.equal(tapDirection(bend,bend.start,14),1);
assert.equal(tapDirection(bend,bend.start,23),1);
assert.equal(tapDirection(bend,bend.start,32),-1);
assert.equal(transition(bend,{...bend.start,p:23},0).p,14);
assert.equal(transition(bend,{...bend.start,p:14},0),null);
assert.equal(tapDirection(bend,{...bend.start,p:23},5),-1); // Headwind.
// Both right and down cross H2 in The Twirly Whirl. Tapping H2 picks
// the direct glide, while H1 selects the glide around both bends.
const twirl=parseLevel(levels[7]),crossing={...twirl.start,p:13};
assert.equal(tapDirection(twirl,crossing,16),1);
assert.equal(tapDirection(twirl,crossing,7),2);
const rollPath=[];
const rolled=glide(bend,{...bend.start,p:2,ball:3,ate:1},1,[],rollPath);
assert.deepEqual(rollPath,[4,5,14,23]);
assert.equal(rolled.ball,23);
const crystal=transition(bend,{...bend.start,p:30},2);
assert.equal(crystal.p,39);
assert.equal(crystal.spent,1);
assert.equal(tapDirection(bend,{...bend.start,p:30},48),-1);
assert.equal(tapDirection(bend,{...crystal,p:30},48),2);
assert.equal(transition(bend,{...crystal,p:30},2).p,48);
assert.equal(bend.start.spent,0);
const opened=transition(bend,{...bend.start,p:21,ball:30},2);
assert.equal(opened.spent,1);
assert.equal(opened.ball,39);
assert.throws(()=>parseLevel(['Loop','','p~~~>~v~~','~~~~~~h~~','~~~~^~<~~','~~~~~C~~~','~~~~~~~~~','~~~~~~~~~']),/Wind loop/);

// After every possible finish the other pig must be able to skate over
// to the carrot. Keep both the winner and the snowball in place.
function canShare(l, winner) {
  if (winner.q<0) return true;
  const other = transition(l,winner,4);
  const queue = [other], seen = new Set([keyOf(l,other)]);
  for (const s of queue) {
    if (l.step[active(s)].includes(l.goal)) return true;
    for (let d=0; d<4; d++) {
      const t = transition(l,s,d);
      if (!t || t.ball!==s.ball || seen.has(keyOf(l,t))) continue;
      queue.push(t);
      seen.add(keyOf(l,t));
    }
  }
  return false;
}

// Enumerate the entire graph independently of the hint search. Each node
// records the actions shared by ALL shortest routes to that position.
const BALL=1, BRAKE=2, BISCUIT=4, PEPPER=8, TURN=16, REUSE=32, ROLL_TURN=64, HEADWIND=128;
function verify(data, target) {
  const l=parseLevel(data);
  const route=Array.from(solve(data),Number);
  assert.equal(route.filter(d=>d!==4).length,target,l.title);
  // Every move in a three-star run can be made with one tap.
  const end=route.reduce((s,d)=>{
    if (d!==4) assert.equal(tapDirection(l,s,l.step[active(s)][d]),d,l.title);
    return transition(l,s,d);
  },l.start);
  assert(finished(l,end));
  const states=[l.start], edges=[[]], dist=[0], required=[0];
  // A winning glide ends immediately. If a friend is waiting on the
  // carrot, we can keep skating, or switch to that friend for free.
  const key=s=>keyOf(l,s,0)+Number(finished(l,s));
  const ids=new Map([[key(l.start),0]]);
  const goals=[], positions=new Set();
  let fewest=Infinity, used=255;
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
        const path=[], ball=[];
        const t=glide(l,piece,d,path,ball);
        if (!t) continue;
        const at=active(t);
        let flags=required[j] | (t.turn?PEPPER:BISCUIT);
        if (piece.ball!==t.ball) flags|=BALL;
        let dir=d, from=active(piece);
        for(const i of (ball.length?path.concat(ball):path)) {
          const heading=direction(from,i);
          if (heading!==dir) flags|=TURN|(ball.length?ROLL_TURN:0);
          if (from!==active(piece) && l.snow[from]&piece.spent) flags|=REUSE;
          dir=heading;
          from=i;
        }
        if (!ball.length && l.ice[at] && t.spent===piece.spent) {
          const ahead=l.step[at][dir];
          if(t.q>=0 && ahead===buddy(t)) flags|=BRAKE;
          if(l.wind[ahead]===(dir+2)%4) flags|=HEADWIND;
        }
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
  const expected=BISCUIT | (l.start.ball<0?0:BALL) | (l.start.q<0?0:PEPPER|BRAKE)
    | (l.wind.some(d=>d>=0)?TURN:0) | (l.stars.length?REUSE:0)
    | (l.title==='Snowball Post'?ROLL_TURN:0) | (l.title==='Headwinds'?HEADWIND:0);
  assert.equal(used&expected,expected,l.title+' has a shortcut');
  const solvable=new Set(goals);
  for (const i of solvable) for (const j of edges[i]) solvable.add(j);
  assert.equal(solvable.size,states.length,l.title+' has a dead end');
  console.log(l.title, fewest+' moves,', states.length+' solvable positions,', positions.size+' finishes');
}
const targets=[5,8,9,12,13,17, 10,13,15,16,17,20, 14,17,18,19,22,25];
assert.equal(levels.length,targets.length);
levels.forEach((data,n)=>verify(data,targets[n]));
