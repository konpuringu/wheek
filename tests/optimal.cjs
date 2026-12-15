'use strict';

// Verify the baked goals without using the game's compressed board keys.
// Keep both turns. A swap goes into this layer, a step goes into the next.
const assert = require('node:assert/strict');
const { levels, parseLevel, transition, finished, solve } = require('../tools/game.cjs');

function minimum(level) {
  const seen = new Set();
  let layer = [level.start];
  for (let distance = 0; layer.length; distance++) {
    const next = [];
    while (layer.length) {
      const s = layer.pop();
      const key = [s.p, s.q, s.turn, s.ate, s.bridges, ...s.boxes.slice().sort((a, b) => a - b)].join('/');
      if (seen.has(key)) continue;
      seen.add(key);
      if (finished(level, s)) return distance;
      for (let d = 0; d < 5; d++) {
        const child = transition(level, s, d);
        if (child) (d === 4 ? layer : next).push(child);
      }
    }
    layer = next;
  }
  throw new Error('No solution for ' + level.title);
}

for (const data of levels) {
  const level = parseLevel(data);
  const steps = solve(data).replace(/4/g, '').length;
  assert.equal(steps, minimum(level), level.title);
  console.log(level.title, steps, 'moves');
}
