'use strict';

// Compose the Home Screen portrait from the same character art as the cutscenes.
// iOS applies its own corner mask. Keep the edges opaque at every resolution.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { src, root } = require('./game.cjs');
const { drawFriend, cartoonIcons } = vm.runInNewContext(src('cast.js') + '\n({ drawFriend, cartoonIcons })');

const { src: orchard } = require('../orchard/tools/game.cjs');
const scarf = vm.runInNewContext(orchard('scarf.js') + '\nscarf(false)');
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
  <style>#biscuit>g:not(.bob),.flatEye,.happyEye,.ooh{display:none}</style>
  ${cartoonIcons}
  <defs>
    <linearGradient id="aqua" x1=".1" y1="0" x2=".45" y2="1">
      <stop stop-color="#bbf8ff"/><stop offset=".57" stop-color="#5fbdf3"/><stop offset="1" stop-color="#346ac0"/>
    </linearGradient>
    <g id="toes" stroke="#622b21" stroke-linecap="round">
      <path d="M-40 7C-41 -17 -23 -35 1 -35C25 -35 41 -20 41 5Q39 25 2 25Q-37 26 -40 7Z" fill="#ffa991" stroke-width="12"/>
      <path d="M-14 21L-13 7M13 21L12 7" stroke-width="7"/>
      <path d="M-19 -16L-9 -21" stroke="#ffd4b3" stroke-width="7"/>
    </g>
  </defs>
  <rect width="512" height="512" fill="url(#aqua)"/>
  <circle cx="249" cy="348" r="293" fill="#e8fcff" opacity=".42"/>
  <g stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round" transform="translate(98 75) rotate(-17)">
    ${[0,60,120].map(a => `<path transform="rotate(${a})" d="M0 -43V43M-11 -31L0 -23L11 -31M-11 31L0 23L11 31"/>`).join('')}
  </g>
  <circle cx="175" cy="39" r="7" fill="white"/><circle cx="433" cy="44" r="10" fill="white"/>
  <use href="#glint" transform="translate(61 115) scale(.8)"/>
  <g transform="translate(-149 47) scale(2.10) rotate(-4 200 105)">${drawFriend(false)}</g>
  <use href="#toes" transform="translate(149 467) rotate(-5)"/>
  <use href="#toes" transform="translate(348 441) rotate(-9)"/>
</svg>`;

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH});
  try {
    const page = await browser.newPage();
    const dir = path.join(root, 'icons');
    fs.mkdirSync(dir, {recursive:true});
    await page.setContent('<style>body{margin:0}svg{display:block}</style>' + icon);
    await page.locator('#biscuit .bob').evaluate((el,svg)=>el.insertAdjacentHTML('beforeend',svg),scarf);
    for (const size of [512, 192, 180, 32]) {
      await page.setViewportSize({width:size, height:size});
      const file = size === 180 ? 'apple-touch-icon.png' : 'wheek-' + size + '.png';
      await page.screenshot({ path:path.join(dir, file) });
    }
  } finally {
    await browser.close();
  }
})();
