// Attach the lamp to the animated coat, so it follows Biscuit's breathing,
// head tilts and hops. The same prop appears in the home screen portrait.
const helmet=`<g transform="translate(192 28) rotate(-6)" stroke="#612d22" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round">
 <path d="M-74 12Q-66 -49 0 -48Q61 -45 74 10Z" fill="#ffad1d"/>
 <path d="M-65 -1Q-43 -49 7 -42Q38 -40 54 -13Q-4 -24 -65 -1Z" fill="#ffdf36" stroke="none"/>
 <path d="M-13 -6Q-9 -44 10 -49L-11 -51Q-34 -44 -38 -3Z" fill="#ffd043" stroke-width="4.5"/>
 <path d="M-54 -19L-44 -28M-22 -32L-16 -40" stroke="#fff881" stroke-width="7"/>
 <path d="M-81 5Q-9 -12 82 5Q92 8 87 19Q84 22 72 20C6 10 -41 12 -78 23Q-90 24 -88 12Z" fill="#efa12a"/>
 <path d="M-80 11Q-9 -4 78 10" fill="none" stroke="#ffe653" stroke-width="6"/>
 <g transform="translate(23 -6)">
  <ellipse rx="29" ry="28" fill="#55425d"/>
  <circle cx="4" r="22" fill="#ffd95a" stroke-width="4"/>
  <circle cx="5" r="16" fill="#fffab1" stroke="none"/>
  <circle cx="2" cy="-4" r="10" fill="#fff" stroke="none"/>
  <circle cx="4" r="44" fill="url(#halo)" opacity=".35" stroke="none"/>
 </g>
</g>`;
const plaque=`<svg class="subtitle" viewBox="0 0 520 110" aria-hidden="true">
 <defs>
  <g id="sprig" stroke="#4d281f" stroke-width="5" stroke-linejoin="round">
   <path d="M39 67Q11 74 1 39Q17 36 30 44Q22 25 31 8Q55 23 51 56L54 68Z" fill="#74ca35"/>
   <path d="M34 18L42 43M10 45L26 54" stroke="#d7f35a" stroke-width="6" stroke-linecap="round"/>
  </g>
 </defs>
 <use href="#sprig" transform="translate(2 4)"/><use href="#sprig" transform="translate(518 4) scale(-1 1)"/>
 <g stroke="#492330" stroke-width="8" stroke-linejoin="round">
  <path d="M48 24Q260 -2 472 24L478 48L471 54L476 60L471 95Q260 76 48 95L42 77L49 70L42 67Z" fill="#ac4b2a"/>
  <path d="M48 16Q260 -10 472 16L478 40L471 46L476 52L471 87Q260 68 48 87L42 69L49 62L42 59Z" fill="#a3512b"/>
 </g>
 <path d="M52 20Q260 -4 469 20L470 27Q260 6 51 26Z" fill="#f8a447"/>
 <path d="M51 67Q250 43 469 63L470 78Q250 59 55 79Z" fill="#823a28"/>
 <g stroke="#612d22" stroke-width="4" fill="#f8c151"><circle cx="70" cy="50" r="7"/><circle cx="449" cy="50" r="7"/></g>
 <g font-family="Lilita" font-size="48" letter-spacing="2" text-anchor="middle" stroke="#612722" stroke-width="6" paint-order="stroke">
  <text x="260" y="64" fill="#e2803d">THE BURROWS</text><text x="260" y="60" fill="#fff0a4">THE BURROWS</text>
 </g>
</svg>`;
