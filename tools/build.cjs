'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { levels, solve, read, src, root } = require('./game.cjs');

const modules = [
  'engine', 'levels', 'art', 'display', 'audio', 'movement', 'render',
  'landscape', 'cast', 'ratings', 'ui', 'story', 'finale', 'film', 'main'
];
const styles = ['style', 'story', 'film', 'prizes'];
const encode = file => fs.readFileSync(path.join(root, file)).toString('base64');

const assets = {
  STYLE: styles.map(name => src(name + '.css')).join(''),
  SPLASH: src('splash.html'),
  MODAL: src('modal.html'),
  GAME: modules.map(name => src(name + '.js')).join('\n'),
  LILITA: encode('assets/fonts/lilita.ttf'),
  FREDOKA: encode('assets/fonts/fredoka.ttf'),
  ROUTES: JSON.stringify(levels.map(solve))
};
let template = src('shell.html');
for (const [key, value] of Object.entries(assets)) {
  template = template.replaceAll('@@' + key, () => value);
}

const licenses = read('assets/fonts/fredoka.LICENSE') + read('assets/fonts/lilita.LICENSE');
template = template.replace('</html>', () => '<!--\n' + licenses + '-->\n</html>');

function build(offline) {
  const result = template.replace(/@@SONG(\d+)/g, (_, i) => {
    const name = 'tune' + i + '.mp3';
    return offline ? 'data:audio/mpeg;base64,' + encode(name) : name;
  });
  if (result.includes('@@')) throw new Error('Unresolved template placeholder');
  return result;
}

const check = process.argv.includes('--check');
for (const [name, offline] of [['index.html', false], ['Wheek.html', true]]) {
  const output = build(offline);
  if (check) {
    if (output !== read(name)) throw new Error(name + ' needs a rebuild');
    console.log('Verified', name);
  } else {
    fs.writeFileSync(path.join(root, name), output);
    console.log('Built', name);
  }
}
