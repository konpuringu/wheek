'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8').replace(/\r\n/g,'\n');
const src = file => read('src/'+file);
const rules = vm.runInNewContext([
 read('../src/grid.js'),src('engine.js'),src('levels.js'),
 '({levels,parseLevel,transition,finished,keyOf,settle,active,search,pathTo})'
].join('\n'));
function solve(data){
 const l=rules.parseLevel(data);
 const path=rules.pathTo(l,l.start,-1);
 if(!path||!rules.finished(l,path.reduce((s,d)=>rules.transition(l,s,d),l.start)))throw Error('Unsolved puzzle '+l.title);
 return path.join('');
}
module.exports={...rules,solve,read,src,root};
