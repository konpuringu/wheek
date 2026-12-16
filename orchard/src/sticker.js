// A Pippin Pond apple with a little cap of fresh snow.
const sticker=`<defs>
 <linearGradient id="appleSky" x2="0" y2="1"><stop stop-color="#4b71ca"/><stop offset=".68" stop-color="#8aeaf4"/><stop offset="1" stop-color="#fbffff"/></linearGradient>
 <linearGradient id="winterApple" x2=".3" y2="1"><stop stop-color="#ff8e55"/><stop offset=".49" stop-color="#f94843"/><stop offset="1" stop-color="#c72950"/></linearGradient>
</defs>
<circle cx="60" cy="59" r="48" fill="url(#appleSky)" stroke="#483052" stroke-width="4"/>
<path d="M15 76Q44 55 75 74Q92 84 104 77Q90 109 56 106Q26 102 15 76" fill="#faffff"/>
<g stroke-linejoin="round" stroke-linecap="round" stroke-width="4" stroke="#552836">
 <path d="M51 40Q64 19 93 15Q89 36 67 40Z" fill="#70bc45"/>
 <path d="M60 35Q70 23 85 20" stroke="#bff45a" stroke-width="5" fill="none"/>
 <path d="M49 44Q51 28 38 16L46 11Q60 21 57 44Z" fill="#b46c38"/>
 <path d="M52 42C38 31 12 38 14 62C16 87 37 105 52 96C71 106 89 78 89 56Q87 26 52 42Z" fill="url(#winterApple)"/>
 <path d="M24 69Q26 80 35 85" stroke="#ffac69" fill="none" stroke-width="6"/>
 <path d="M15 59Q6 55 15 43Q19 34 31 34Q38 24 53 34Q67 21 79 33Q93 33 96 49Q97 61 85 59L76 55Q66 52 64 62Q58 71 50 62Q46 52 38 56L29 53Q20 61 15 59Z" fill="#beebff" stroke="#3b3966"/>
 <path d="M16 53Q15 39 33 37Q38 30 53 37Q66 25 78 36Q89 36 92 49Q82 53 74 47Q66 44 59 53Q53 57 48 51Q42 45 36 50Q27 45 16 53" stroke="none" fill="#fffefa"/>
 <path d="M70 62L85 56L102 63L108 82L96 99L77 99L63 84Z" fill="#42c4e6" stroke="#403662"/>
 <g transform="translate(86 79)" stroke="#fffef2">
  ${[0,60,120,180,240,300].map(a=>`<path transform="rotate(${a})" d="M0 0V-15M-4 -11L0 -7L4 -11" fill="none" stroke-width="3"/>`).join('')}
 </g>
</g>
<use class="twinkle" href="#glint" transform="translate(18 26) scale(.6)"/>
<use href="#glint" transform="translate(104 45) scale(.49)"/>`;
