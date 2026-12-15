'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { levels, solve, read, src, root } = require('./game.cjs');

// Keep the whitespace of the original release when joining shared modules.
const modules = [
  ['engine'], ['levels'], ['art', 'island'], ['display'], ['audio', 'mixer'],
  ['movement'], ['actors', 'render'], ['landscape'], ['cast'],
  ['scoring', 'ratings', 'medals', 'stages'], ['ui', 'panels', 'guide'],
  ['title', 'story'], ['finale'], ['film'], ['main']
];
const styles = ['style', 'story', 'film', 'prizes'];
const encode = file => fs.readFileSync(path.join(root, file)).toString('base64');

const assets = {
  STYLE: styles.map(name => src(name + '.css')).join(''),
  SPLASH: src('splash.html'),
  MODAL: src('modal.html'),
  GAME: modules.map(group => group.map(name => src(name + '.js')).join('')).join('\n'),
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
  const page = template
    .replace('@@INSTALLATION', () => offline ? '<link rel="icon" href="data:,">' : src('installation.html').trimEnd())
    .replace('@@WEBSTART', () => offline ? '' : '\n<script>\n' + src('installation.js') + '</script>');
  const result = page.replace(/@@SONG(\d+)/g, (_, i) => {
    const name = 'tune' + i + '.mp3';
    return offline ? 'data:audio/mpeg;base64,' + encode(name) : name;
  });
  if (result.includes('@@')) throw new Error('Unresolved template placeholder');
  return result;
}

const check = process.argv.includes('--check');
const outputs = { 'index.html': build(false), 'Wheek.html': build(true) };
const files = {};
const digest = content => createHash('sha256').update(content);
const songs = Array.from(template.matchAll(/@@SONG(\d+)/g), match => 'tune' + match[1] + '.mp3');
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
