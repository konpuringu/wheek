'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const picnic = require('./game.cjs');
const burrows = require('../burrows/tools/game.cjs');
const orchard = require('../orchard/tools/game.cjs');
const { read, src, root } = picnic;

// Add a world here with its own level solver, props, scenery, rules and music.
// Reuse the same menu, animation clock and session for every world.
const packs = [
  { game: picnic, modules: ['island','guide'], tracks: [0,1,2,3,4].map(n=>'tune'+n+'.mp3') },
  { game: burrows, modules: ['props','grotto','devices','hints','worlds'], style: 'burrows',
    tracks: ['grotto','honeybell','starfall','duet','parade'].map(n=>'burrows/'+n+'.mp3') },
  { game: orchard, modules: ['island','winter','panorama','scarf'], style: 'orchard', filmProps: 'props',
    tracks: ['mittens','bell','sky','lap','half','crunch'].map(n=>'orchard/'+n+'.mp3') }
];
const songs = [];
const scripts = (names, source = src) => names.map(name => source(name+'.js')).join('\n');
function bundle({game,modules,tracks,filmProps='finale'}) {
  const paths = game.levels.map(game.solve);
  const sources = tracks.map(name=>'@@SONG'+(songs.push(name)-1));
  const code = scripts(['engine','levels',...modules,'sticker','audio','movement',
    'render','landscape','ui',filmProps,'film','world'],game.src);
  return `(function(){
${code}
registerWorld({
 ...info,levels,shorts,sticker,winLines,tunes,
 sources:${JSON.stringify(sources)},routes:${JSON.stringify(paths)},
 parseLevel,transition,keyOf,move,walk,stepGame,tip,cacheRoute,getHint,
 makeIsland,renderBoard,redrawScenery,guide,credits,stageScene,runFilm,currentSong
});
})();`;
}
const encode = file => fs.readFileSync(path.join(root, file)).toString('base64');
const assets = {
  STYLE: ['style','story','film','prizes','selector'].map(name=>src(name+'.css')).join('\n'),
  WORLD_STYLES: packs.filter(p=>p.style).map(p=>
    `<style media="not all" data-adventure="${p.style}">\n${p.game.src('style.css')}</style>`).join('\n'),
  SPLASH: src('splash.html'),
  MODAL: src('modal.html'),
  GAME: [
    scripts(['grid','art','display','actors','cast','title','session','collection','mixer',
      'scoring','ratings','medals','panels','stages','story']),
    ...packs.map(bundle),
    scripts(['selector','main'])
  ].join('\n'),
  LILITA: encode('assets/fonts/lilita.ttf'),
  FREDOKA: encode('assets/fonts/fredoka.ttf')
};
let template = src('shell.html');
for (const [key,value] of Object.entries(assets)) {
  template = template.replaceAll('@@' + key, () => value);
}
const licenses = read('assets/fonts/fredoka.LICENSE') + read('assets/fonts/lilita.LICENSE');
template = template.replace('</html>', () => '<!--\n' + licenses + '-->\n</html>');
function build(offline) {
  const result = template
    .replace('@@INSTALLATION', () => offline ? '<link rel="icon" href="data:,">' : src('installation.html').trimEnd())
    .replace('@@WEBSTART', () => offline ? '' : '\n<script>\n' + src('installation.js') + '</script>')
    .replace(/@@SONG(\d+)/g, (_, i) => offline ? 'data:audio/mpeg;base64,' + encode(songs[i]) : songs[i]);
  if (result.includes('@@')) throw new Error('Unresolved template placeholder');
  return result;
}
const check = process.argv.includes('--check');
const outputs = { 'index.html': build(false), 'Wheek.html': build(true) };
const files = {};
const digest = content => createHash('sha256').update(content);
for (const name of [
  ...Object.keys(outputs), 'manifest.webmanifest', 'icons/apple-touch-icon.png',
  'icons/wheek-32.png', 'icons/wheek-192.png', 'icons/wheek-512.png', ...songs
]) {
  const bytes = outputs[name] ?? fs.readFileSync(path.join(root, name));
  files[name] = 'sha256-' + digest(bytes).digest('base64');
}
const worker = src('sw.js').replace('@@FILES', () => JSON.stringify(files, null, 2));
outputs['sw.js'] = worker.replace('@@VERSION', digest(worker).digest('hex').slice(0, 20));

for (const [name, output] of Object.entries(outputs)) {
  if (check) {
    if (output !== read(name)) throw new Error(name + ' needs a rebuild');
    console.log('Verified', name);
  } else {
    fs.writeFileSync(path.join(root, name), output);
    console.log('Built', name);
  }
}
