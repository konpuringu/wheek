'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const src=file=>read('orchard/src/'+file);
const rules=vm.runInNewContext([
 read('src/grid.js'),src('engine.js'),src('levels.js'),
 '({levels,parseLevel,transition,direction,glide,active,buddy,keyOf,finished,search,tapDirection})'
].join('\n'));
function solve(data){
 const l=rules.parseLevel(data),iter=rules.search(l,l.start);
 let step;
 do{step=iter.next()}while(!step.done);
 if(!step.value)throw Error('Unsolved puzzle: '+l.title);
 const end=step.value.reduce((s,d)=>rules.transition(l,s,d),l.start);
 if(!rules.finished(l,end))throw Error('Invalid solution: '+l.title);
 return step.value.join('');
}
module.exports={...rules,solve,root,read,src};
