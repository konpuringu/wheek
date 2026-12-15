'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const src = file => read('src/' + file);

// Load the browser's puzzle rules and maps together. The solver and the player
// use the same transition function, including the cost-free change of pig.
const rules = vm.runInNewContext([
  src('grid.js'), src('engine.js'), src('levels.js'),
  '({ levels, parseLevel, transition, finished, search })'
].join('\n'));

function solve(data) {
  const level = rules.parseLevel(data);
  const solver = rules.search(level, level.start);
  let step;
  do { step = solver.next(); } while (!step.done);
  if (!step.value) throw new Error('Unsolved puzzle: ' + level.title);
  const end = step.value.reduce((s, d) => rules.transition(level, s, d), level.start);
  if (!rules.finished(level, end)) throw new Error('Invalid solution: ' + level.title);
  return step.value.join('');
}

module.exports = { ...rules, solve, read, src, root };
