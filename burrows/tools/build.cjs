'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { levels, solve, read, src, root } = require('./game.cjs');
const shared = file => read('../src/'+file);
const encode = file => fs.readFileSync(path.join(root,file)).toString('base64');
const tracks = ['grotto','honeybell','starfall','duet','parade'].map(n=>n+'.mp3');
const modules = [
 src('engine.js'),src('levels.js'),shared('art.js'),src('grotto.js'),src('devices.js'),shared('display.js'),
 src('audio.js'),shared('mixer.js'),src('movement.js'),src('hints.js'),shared('actors.js'),src('render.js'),
 src('landscape.js'),src('worlds.js'),shared('cast.js'),src('props.js'),shared('scoring.js'),shared('medals.js'),
 shared('panels.js').replaceAll('Wheek.html','Burrows.html'),src('ui.js'),src('stages.js'),
 shared('title.js'),src('story.js'),src('film.js'),src('finale.js'),shared('main.js')
];
const fonts = '../assets/fonts/';
const title = 'Wheek! — The Burrows';
const assets = {
 STYLE:['style','story','film','prizes'].map(n=>shared(n+'.css')).join('')+src('style.css'),
 SPLASH:shared('splash.html').replaceAll('aria-label="Wheek!"','aria-label="'+title+'"')
   .replace('Eat the hay and ring treats first,','Dig for hay and ring treats,'),
 MODAL:shared('modal.html'),
 GAME:modules.join('\n'),
 LILITA:encode(fonts+'lilita.ttf'),FREDOKA:encode(fonts+'fredoka.ttf'),
 ROUTES:JSON.stringify(levels.map(solve))
};
let template = shared('shell.html')
 .replace(/Wheek! (?:• )?A Guinea Pig Puzzle Adventure/g,title)
 .replace('#13695d','#392647').replace('First Nibbles',levels[0][0]).replace('Mute sound (S)','Mute sound');
for(const [k,v] of Object.entries(assets))template=template.replaceAll('@@'+k,()=>v);
const licenses=['fredoka','lilita'].map(face=>read(fonts+face+'.LICENSE').replace(/[ \t]+$/gm,'')).join('\n');
template=template.replace('</html>',()=> '<!--\n'+licenses+'-->\n</html>');
function build(offline){
 const result=template
  .replace('@@INSTALLATION',()=>offline?'<link rel="icon" href="data:,">':shared('installation.html').replaceAll('content="Wheek!"','content="Burrows"'))
  .replace('@@WEBSTART',()=>offline?'':'<script>\n'+shared('installation.js')+'</script>')
  .replace(/@@SONG([0-4])/g,(_,i)=>offline?'data:audio/mpeg;base64,'+encode(tracks[i]):tracks[i]);
 if(result.includes('@@'))throw Error('Unresolved template placeholder');
 return result;
}
const outputs={'index.html':build(false),'Burrows.html':build(true)};
const files={};
const digest=content=>createHash('sha256').update(content);
for(const name of [...Object.keys(outputs),...tracks,'manifest.webmanifest','icons/apple-touch-icon.png',
 'icons/wheek-32.png','icons/wheek-192.png','icons/wheek-512.png']){
 files[name]='sha256-'+digest(outputs[name]??fs.readFileSync(path.join(root,name))).digest('base64');
}
const worker=shared('sw.js').replace("'wheek:'","'wheek-burrows:'").replace('@@FILES',()=>JSON.stringify(files,null,2));
outputs['sw.js']=worker.replace('@@VERSION',digest(worker).digest('hex').slice(0,20));
for(const [name,output] of Object.entries(outputs)){
 if(process.argv.includes('--check')){
  if(output!==read(name))throw Error(name+' needs a rebuild');
  console.log('Verified',name);
 }else{
  fs.writeFileSync(path.join(root,name),output);
  console.log('Built',name);
 }
}
