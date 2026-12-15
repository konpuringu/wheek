const svgStar='M0 -16Q2 -2 12 0Q2 2 0 16Q-2 2 -12 0Q-2 -2 0 -16';
// Vector portraits for the title and story interludes, with independently
// posed eyes, mouth, ears, whiskers and paws. Feet touch y=215.
function drawFriend(black){
 const id=black?'pepper':'biscuit';
 const edge=black?'#291e31':'#58291d';
 const fur=black?'#4a4254':'#e58338',lit=black?'#655d73':'#ffac53',shadow=black?'#312a3c':'#b84c28',
 cheek=black?'#e39899':'#ff9385',gleam=black?'#847f8e':'#ffd288',cream=black?'#e7deeb':'#fff8df',low=black?'#b3a4bd':'#f1ba85';
 const outline='M9 157C7 107 37 74 82 62Q91 59 101 59C119 36 143 27 170 25Q165 17 163 14Q180 10 195 23Q198 13 211 12L208 26C241 32 262 55 272 88C279 109 291 119 290 145C290 195 237 211 177 211H87C40 211 10 196 9 157Z';
 const eye=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">
    <g class="eye">
     <ellipse cy="1" rx="17" ry="19" fill="${black?'#776677':'#bc5727'}"/>
     <ellipse rx="16.4" ry="18.6" fill="#291824"/>
     <ellipse cx="1" cy="9.8" rx="10.7" ry="5.1" fill="#653645"/>
     <circle cx="-5.2" cy="-7.3" r="6.3" fill="white"/>
     <circle cx="6.2" cy="4.2" r="3.2" fill="#fff9e9"/>
    </g>
    <path class="happyEye" d="M-14 3Q-2 -14 13 1" stroke="#291824" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path class="flatEye" d="M-12 1L12 1" stroke="#271924" stroke-width="6.5" stroke-linecap="round"/>
   </g>`;
 const paw=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})" stroke="${edge}" stroke-width="5.5">
    <path d="M-19 3C-20 -6 -12 -16 1 -16C13 -16 21 -8 20 2Q19 13 -3 12Q-20 12 -19 3Z" fill="#ffae9d"/>
    <path d="M-7 10L-6 3M6 10L6 4" fill="none" stroke-width="3.4"/>
   </g>`;
 return `<g id="${id}" stroke-linecap="round" stroke-linejoin="round">
   <defs>
    <clipPath id="body-${id}"><path d="${outline}"/></clipPath>
    <linearGradient id="coat-${id}" x2="0" y2="1"><stop stop-color="${lit}"/><stop offset=".8" stop-color="${fur}"/></linearGradient>
   </defs>
   <g class="bob">
    <path d="M210 50C219 -1 280 13 270 58Q266 79 244 85Z" stroke="${edge}" stroke-width="7" fill="${fur}"/>
    <path d="M223 51C228 23 265 24 258 53Q252 69 234 71Z" fill="#eb8583"/>
    <g clip-path="url(#body-${id})">
     <path d="${outline}" fill="url(#coat-${id})"/>
     <path d="M0 46L116 13C91 48 71 78 74 111Q56 143 84 187L28 199L-13 144Z" fill="${black?'#40374e':'#c35c2b'}"/>
     <path d="M11 141Q24 59 91 61L70 90Q37 86 11 141" fill="${lit}"/>
     ${black?'':`<path d="M98 43L129 45Q85 91 95 119Q87 116 83 113Q72 161 122 205L85 224Q36 205 43 144L37 151Q35 87 98 43" fill="${cream}"/>`}
     <path d="M18 118C24 177 57 175 66 174Q64 170 60 166Q91 184 119 177C107 168 101 149 105 132Q121 169 163 163L280 132L310 138L281 204L169 240L16 208L-3 159Z" fill="${shadow}" opacity=".74"/>
     ${black?'':`<path d="M186 17Q208 29 204 64C201 86 225 87 231 120L189 132C172 110 188 91 184 68Q174 40 186 17Z" fill="${cream}"/>`}
     <path d="M100 213Q123 189 151 178C163 173 164 119 198 113C222 107 228 124 245 135C268 147 282 147 292 147L271 205L199 223Z" fill="${low}"/>
     <path d="M108 196Q127 171 150 165C167 158 168 119 197 113C228 103 238 129 246 139Q255 153 275 151C260 183 217 195 178 195L182 189Q146 202 108 196" fill="${cream}"/>
     <path d="M165 149C156 134 174 125 191 122L224 122C240 122 253 137 244 148Q235 160 209 152Q178 165 165 149" fill="#fffae9"/>
     <path d="M136 49Q148 40 159 40" fill="none" stroke="${gleam}" stroke-width="8"/>
     <ellipse cx="122" cy="65" rx="6" ry="4" transform="rotate(-22 122 65)" fill="${gleam}"/>
     <path d="M222 51Q239 55 243 64" fill="none" stroke="${gleam}" stroke-width="7"/>
    </g>
    <path d="${outline}" stroke="${edge}" stroke-width="7.8" fill="none"/>
    <g class="flop">
     <path d="M127 64C121 27 73 25 68 58Q62 87 94 99Q110 105 119 87" fill="${black?'#342c42':'#aa4e2d'}" stroke="${edge}" stroke-width="7"/>
     <path d="M78 64C78 37 110 42 116 68Q112 88 100 90C88 88 78 76 78 64" fill="#fa9a94"/>
     <path d="M82 73Q88 52 112 70Q108 87 97 87Q88 83 82 73Z" fill="#de6c75"/>
     <path d="M79 56Q85 42 99 47" stroke="#ffb7a2" stroke-width="6" fill="none"/>
     ${black?`<g transform="translate(83 31) rotate(-17) scale(.84)" fill="#fffdee"><use href="#palBloom" stroke="#342339" stroke-width="9"/><use href="#palBloom"/><circle r="11" fill="#ffb322"/><circle cx="-2" cy="-3" r="7" fill="#ffdd4d"/></g>`:''}
    </g>
    <g class="expression">
     <ellipse cx="132" cy="137" rx="23" ry="12" fill="${cheek}"/>
     <ellipse cx="266" cy="135" rx="16" ry="10" fill="${cheek}"/>
     <path stroke="#ffc6a8" stroke-width="4" d="M120 139l4 -5m6 6l4 -5m125 3l3 -5m4 5l3 -5"/>
     ${eye(151,108,1.03)}${eye(250,106,.94)}
     <g class="snout">
      <g class="grin"><path d="M192 142Q195 162 207 162Q218 161 220 141Z" fill="#7e3642" stroke="#54232c" stroke-width="4"/>
       <path d="M198 154Q207 148 215 154Q207 166 198 154" fill="#ff9595"/></g>
      <path class="ooh" d="M197 151a9 10 0 1 1 18 0a9 10 0 1 1 -18 0" fill="#552538"/>
      <g class="smile" fill="none" stroke="#4a2425" stroke-width="4.7">
       <path d="M206 131L206 138C202 147 190 147 185 139M206 138C210 146 220 147 226 138"/>
      </g>
      <path d="M194 121Q205 116 218 121C225 124 214 134 206 134C198 134 187 125 194 121Z" fill="#ff8d86" stroke="#5c2727" stroke-width="4.1"/>
      <path d="M199 124l5 -1" stroke="#ffded1" stroke-width="3"/>
     </g>
     <g class="whiskers" fill="none" stroke="${edge}" stroke-width="3.3">
      <path d="M115 139Q98 135 85 139M119 149Q103 150 93 158M279 135Q295 130 306 133M277 146Q292 146 302 151"/>
     </g>
    </g>
   </g>
   ${paw(67,202,6)}${paw(225,202,-12)}${paw(168,205,-4)}
 </g>`
}
// A shared set of small props sized for mouths, paws, and the title.
const cartoonIcons=`<defs>
 <g id="palBloom">${Array.from({length:5},(_,i)=>`<ellipse cy="-15" rx="12" ry="15" transform="rotate(${72*i})"/>`).join('')}</g>
 <g id="palCarrot" stroke-linejoin="round" stroke-linecap="round">
  <path d="M-9 -27C-20 -33 -32 -46 -22 -54Q-14 -59 -7 -42Q-9 -67 3 -66Q16 -66 9 -41Q22 -57 28 -47C34 -37 16 -29 8 -26Z" fill="#81ca35" stroke="#523022" stroke-width="5"/>
  <path d="M2 -35L4 -53M9 -33L20 -41" fill="none" stroke="#4ea437" stroke-width="4"/>
  <path d="M-22 -20Q-19 -35 0 -35Q22 -35 22 -20C22 -1 9 38 1 38C-7 38 -25 -5 -22 -20Z" fill="#ff8b1d" stroke="#572818" stroke-width="5"/>
  <path d="M8 -31C16 -22 11 7 -2 33Q1 41 8 24Q21 -7 19 -20Q18 -28 8 -31Z" fill="#f45a19"/>
  <path d="M-12 -17Q-12 -24 -7 -24" stroke="#ffdd77" stroke-width="6" fill="none"/>
  <path d="M19 -16L8 -14M-18 -3L-10 -4M10 12L3 13" stroke="#cf4715" stroke-width="4"/>
 </g>
 <path id="palHeart" d="M0 30C-6 26 -36 8 -35 -11C-34 -33 -11 -32 0 -16C13 -34 36 -31 36 -10C36 10 6 26 0 30Z" fill="#ff6473" stroke="#883032" stroke-width="5"/>
 <path id="glint" d="${svgStar}" fill="#ffe351" stroke="#ab551e" stroke-width="2.1" stroke-linejoin="round"/>
</defs>`;
