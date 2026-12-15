// Paint the grotto around the actual viewport, so the two edges frame the
// board at any aspect ratio. One scene unit equals 1/900th of the height.
const svgStar='M0 -16Q2 -2 12 0Q2 2 0 16Q-2 2 -12 0Q-2 -2 0 -16';
const landscape=$('scene');
let sceneryKey='';
const caveDefs=`<defs>
 <linearGradient id="deep" x2="0" y2="1"><stop stop-color="#352457"/><stop offset=".42" stop-color="#8964b0"/><stop offset=".63" stop-color="#f3ab9b"/><stop offset="1" stop-color="#ffdda1"/></linearGradient>
 <radialGradient id="dawn"><stop stop-color="#fffdd4"/><stop offset=".42" stop-color="#ffcc8a"/><stop offset="1" stop-color="#fe91a0" stop-opacity="0"/></radialGradient>
 <linearGradient id="pool" x2="0" y2="1"><stop stop-color="#73e6d8"/><stop offset=".6" stop-color="#2996ae"/><stop offset="1" stop-color="#265276"/></linearGradient>
 <linearGradient id="grassy" x2="0" y2="1"><stop stop-color="#cdf47e"/><stop offset=".57" stop-color="#87df85"/><stop offset="1" stop-color="#4cbda0"/></linearGradient>
 <linearGradient id="coolCap" x2="0" y2="1"><stop stop-color="#eaffbc"/><stop offset=".28" stop-color="#64ffe2"/><stop offset="1" stop-color="#00a2b4"/></linearGradient>
 <linearGradient id="redCap" x2="0" y2="1"><stop stop-color="#ffbe4b"/><stop offset=".53" stop-color="#ff6c40"/><stop offset="1" stop-color="#e53455"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#ffffbe" stop-opacity=".99"/><stop offset=".28" stop-color="#ffdd68" stop-opacity=".66"/><stop offset="1" stop-color="#ff9938" stop-opacity="0"/></radialGradient>
 <radialGradient id="glowcap"><stop stop-color="#86ffef"/><stop offset="1" stop-color="#4bd9d8" stop-opacity="0"/></radialGradient>
 <path id="mote" d="${svgStar}"/>
 <g id="bud"><path d="M2 0Q-45 -9 -54 -34Q-28 -40 -9 -13Q-29 -68 -5 -75Q13 -63 3 -18Q30 -66 53 -49Q50 -19 2 0Z"/></g>
 <g id="blossom">${Array.from({length:5},(_,i)=>`<ellipse cy="-12" rx="10" ry="13" transform="rotate(${72*i})"/>`).join('')}<circle r="9" fill="#ffa725"/><circle cx="-2" cy="-2" r="5" fill="#ffdc54"/></g>
 <g id="mound">
  <path d="M-137 3Q-151 -39 -112 -54Q-114 -110 -53 -105C-28 -160 51 -143 53 -85Q114 -90 117 -35Q143 -26 141 3Z"/>
  <path d="M-112 -54Q-114 -110 -53 -105C-28 -160 51 -143 53 -85Q93 -87 107 -61Q90 -37 51 -54Q29 -24 -10 -44Q-51 -22 -76 -49Q-93 -42 -112 -54" fill="#c6ff90" opacity=".17"/>
 </g>
 <g id="spire" stroke-linejoin="round">
  <path d="M-34 0L-39 -104L-11 -150L24 -112L38 0" fill="#56dfd8" stroke="#324770" stroke-width="7"/>
  <path d="M-34 -103L-11 -146L-4 -97L-14 0H-32Z" fill="#98ffde"/>
  <path d="M-5 -97L20 -109L34 0H11Z" fill="#278aba"/>
  <path d="M-34 -104L-11 -146L20 -111L-5 -97Z" fill="#d3ffe5"/>
  <path d="M-31 -101L-7 -94L17 -105M-7 -94L-12 -46" stroke="#f1ffd6" stroke-width="5" fill="none" stroke-linecap="round"/>
 </g>
 <g id="cap">
  <path d="M-20 -82Q-15 -39 -26 -12Q-34 8 2 7Q32 8 24 -12Q14 -50 20 -82" fill="#ffe6a5" stroke="#613343" stroke-width="6"/>
  <path d="M-16 -79L17 -79L16 -45Q-6 -53 -17 -40Z" fill="#f8a26f"/>
  <path d="M-10 -28L-12 -11" stroke="#fffbda" stroke-width="8" stroke-linecap="round"/>
  <path d="M-76 -75C-77 -116 -39 -162 1 -162C43 -162 81 -114 76 -74C72 -43 -76 -44 -76 -75Z" stroke="#542542" stroke-width="7"/>
  <path d="M-71 -73Q-57 -57 0 -57Q63 -56 72 -74Q60 -86 0 -84Q-57 -85 -71 -73" fill="#ffbf68"/>
  <ellipse cx="-37" cy="-118" rx="16" ry="19" transform="rotate(32 -37 -118)" fill="#fffad5"/>
  <ellipse cx="11" cy="-142" rx="17" ry="11" transform="rotate(13 11 -142)" fill="#fffacf"/>
  <ellipse cx="43" cy="-105" rx="12" ry="14" transform="rotate(-23 43 -105)" fill="#fff2b6"/>
  <ellipse cx="-4" cy="-103" rx="9" ry="8" fill="#fff4b7"/><circle cx="-58" cy="-93" r="6" fill="#fff0ba"/>
 </g>
 <g id="vine">
  <path d="M0 -22Q-17 43 2 107T-4 211" fill="none" stroke="#21485c" stroke-width="8" stroke-linecap="round"/>
  ${Array.from({length:7},(_,i)=>`<path transform="translate(${i>3?6:-5} ${26*i+15}) scale(${i%2?1:-1} 1)" d="M0 0Q-37 -8 -34 39Q1 29 0 0" fill="${i%3===0?'#55c97e':i%3===1?'#209e75':'#178177'}"/>`).join('')}
  <path d="M-4 200Q-31 217 -9 249Q15 223 -4 200" fill="#91df6a"/>
 </g>
 <g id="pendant" stroke-linejoin="round">
  <circle cy="-44" r="132" fill="url(#halo)" opacity=".64"/>
  <g stroke="#542943" stroke-width="7">
   <circle cy="-92" r="17" fill="none"/>
   <path d="M-31 -81L-35 -15L-15 -4H15L35 -15L31 -81Z" fill="#ff992e"/>
   <path d="M-42 -73L-17 -98H17L42 -73L34 -66H-34Z" fill="#d76234"/>
   <rect x="-39" y="-19" width="78" height="16" rx="8" fill="#ed7e30"/>
  </g>
  <path d="M-27 -63L-29 -24H27L26 -62Z" fill="#ffdb55"/>
  <path d="M-18 -62L-16 -25H15L18 -62Z" fill="#fff9ae"/>
  <path d="M-24 -81L-14 -91H12M-23 -13H4" stroke="#ffd956" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cy="-42" r="70" fill="url(#halo)" opacity=".57"/>
 </g>
</defs>`;

function redrawScenery(){
 const story=document.body.dataset.story,cinema=!!story,w=round(innerWidth*900/innerHeight);
 const world=film?.story.world??theme;
 const key=[world,story,w].join('/');
 if(key===sceneryKey)return;
 sceneryKey=key;
 const unit=Math.min(w/1040,1.15),tall=w<820;
 const use=(id,x,y,k=1,a=0,fill='')=>`<use href="#${id}" transform="translate(${x} ${y}) rotate(${a}) scale(${k})" fill="${fill||'inherit'}"/>`;
 const blooms=(x,y,k)=>use('bud',x,y,k*.67,0,'#238b61')+use('blossom',x-9*k,y-19*k,k*.76,-11,'#fffadc')+use('blossom',x+14*k,y-9*k,k*.48,12,'#ff9486');
 const side=right=>{
  const size=unit*(cinema?1:.84),sx=right?-size:size;
  const group=(y,art)=>`<g transform="translate(${right?w:0} ${y}) scale(${sx} ${size})">${art}</g>`;
  const lampX=right?159:112,lampY=right?281:248;
  return group(0,`
    <path d="M-5 -4H495Q462 48 440 49Q423 48 417 100Q406 186 394 191Q381 193 377 136Q375 97 345 84Q317 78 311 126Q304 179 286 184Q276 184 270 227Q263 264 254 264Q245 263 238 232Q232 206 213 211Q194 220 188 178Q180 151 161 152Q42 267 -5 376Z" fill="#553565"/>
    <path d="M445 0Q393 30 405 116Q389 102 384 80Q372 41 326 55L302 125Q296 138 288 109L257 219Q238 216 236 178L145 82L84 0Z" fill="#472d5c"/>
    <path d="M-20 -10H476Q461 33 394 41Q347 115 279 88Q253 142 177 139Q164 214 94 222Q92 302 -15 331Z" fill="#392646"/>
    <path d="M-20 -10H460Q438 17 369 23Q318 102 259 71Q220 123 145 112Q133 202 54 203Q38 246 -20 240Z" fill="#5b3653"/>
    <path d="M-20 -10H336Q271 6 230 39Q195 71 104 59Q53 131 -20 113Z" fill="#86505b"/>
    ${use('vine',right?31:44,115,right?.79:1.09,-3)}
    ${use('vine',right?236:216,15,right?.59:.69,11)}
    ${use('vine',322,-83,.78,-9)}
    <path d="M${lampX} 40v${lampY-137}" stroke="#472743" stroke-width="9"/>
    <path d="M${lampX-2} 40v${lampY-137}" stroke="#e99348" stroke-dasharray="9 4" stroke-width="4"/>
    ${use('pendant',lampX,lampY,.9)}
    <path d="M-16 -6H354Q305 50 199 63L85 90L-16 133Z" fill="#1c515e"/>
    ${[0,1,2,3].map((v)=>use('mound',v*105,65-v*27,.69,175,v%2?'#166569':'#195165')).join('')}
    ${use('mound',58,-3,.85,180,'#238072')}${use('mound',175,-9,.64,180,'#35a272')}
   `)+group(cinema&&tall?460:520,`
    <ellipse cx="126" cy="21" rx="203" ry="13" fill="#295879" opacity=".33"/>
    <path d="M-40 -112Q86 -87 183 -48Q285 -18 315 10Q122 36 -40 22Z" fill="#345778"/>
    ${use('spire',95,-20,1.18,-9)}${use('spire',111,-16,.86,25)}
    ${use('mound',41,-19,.86,0,'#18617a')}${use('mound',183,-11,.47,0,'#25777a')}
    <ellipse cx="97" cy="0" rx="212" ry="18" fill="#349e89"/>
    ${use('bud',209,-12,.7,15,'#71d784')}
    ${use('cap',64,-9,right?.82:1.06,-10,'url(#coolCap)')}
    ${use('cap',139,-3,right?.53:.68,12,'url(#coolCap)')}
    <circle cx="65" cy="-112" r="134" fill="url(#glowcap)" opacity=".24"/>
    ${blooms(56,1,1.12)}${blooms(176,0,.87)}
   `);
 };
 const rim=right=>{
  const size=unit*(cinema?1:.81);
  return `<g transform="translate(${right?w:0} 900) scale(${right?-size:size} ${size})">
    ${use('mound',70,-6,1.7,0,'#1a6475')}${use('mound',157,3,1.1,0,'#218672')}
    ${use('bud',59,-102,1.37,-15,'#218577')}${use('bud',187,-56,1.1,20,'#64ce71')}
    ${use('cap',96,-54,right?1.1:1.24,-14,'url(#redCap)')}
    ${use('cap',175,-32,right?.72:.58,16,'url(#redCap)')}
    ${use('mound',30,30,.97,0,'#218478')}${use('mound',160,38,.63,0,'#23936d')}
    ${blooms(48,-44,1.4)}${blooms(202,-12,1.04)}${use('bud',132,2,.94,-10,'#76db6e')}
   </g>`;
 };
 const sparkles=Array.from({length:32},(_,j)=>{
  const x=(.032+(j*29%37)*.026)*w,y=64+((j+6)*(j+87)*71)%556,k=(.21+j%5*.068)*unit;
  return `<g class="spore" style="animation-delay:-${(j*1.31)%6}s"><circle cx="${x}" cy="${y}" r="${25*k}" fill="url(#halo)"/>${use('mote',x,y,k,12,'#fff9ae')}</g>`;
 }).join('');
 const bank=tall?480:560;
 const lawn=cinema?`<path d="M-5 910V${bank+120}Q${w*.5} ${bank-162} ${w+5} ${bank+120}V910Z" fill="url(#grassy)" stroke="#e8ff94" stroke-width="7"/>
  ${blooms(w*.17,bank+141,unit)}${blooms(w*.84,bank+120,unit)}
  ${use('bud',w*.16,bank+227,.56*unit,22,'#43b871')}${use('bud',w*.84,bank+246,.43*unit,-10,'#43b871')}`:
  `<path d="M0 900V715Q${w*.14} 673 ${w*.31} 900ZM${w} 900V730Q${w*.84} 674 ${w*.71} 900Z" fill="#208175"/>`;
 if(world){landscape.innerHTML=otherCave(world,w,unit,cinema,tall,use,blooms,sparkles,lawn);return}
 landscape.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 900" width="100%" height="100%" preserveAspectRatio="none">
 ${caveDefs}
 <rect width="${w}" height="900" fill="url(#deep)"/>
 <ellipse cx="${w/2}" cy="475" rx="${w*.53}" ry="425" fill="url(#dawn)"/>
 <path d="M0 0H${w}V380Q${w*.85} 350 ${w*.84} 259Q${w*.69} 221 ${w*.72} 134Q${w*.58} 150 ${w*.52} 103Q${w*.42} 78 ${w*.34} 143Q${w*.19} 146 ${w*.18} 274Q${w*.16} 359 0 421Z" fill="#603d78" opacity=".44"/>
 <path d="M0 0H${w}V250Q${w*.82} 124 ${w*.78} 87Q${w*.64} 92 ${w*.58} 45Q${w*.51} 70 ${w*.35} 43Q${w*.26} 113 ${w*.14} 117Q${w*.11} 211 0 267Z" fill="#422d63" opacity=".74"/>
 <path d="M0 490V270Q${w*.19} 277 ${w*.25} 400Q${w*.37} 332 ${w*.51} 476Q${w*.67} 338 ${w*.74} 422Q${w*.85} 302 ${w} 257V490Z" fill="#966799"/>
 <path d="M0 500V320Q${w*.13} 339 ${w*.19} 423Q${w*.33} 415 ${w*.44} 489Q${w*.61} 461 ${w*.69} 465Q${w*.83} 405 ${w} 359V499Z" fill="#655387"/>
 <path d="M0 511V408Q${w*.09} 381 ${w*.25} 473Q${w*.36} 450 ${w*.45} 510Q${w*.67} 467 ${w*.78} 480Q${w*.93} 364 ${w} 427V520Z" fill="#43517b"/>
 <path d="M0 495H${w}V900H0Z" fill="url(#pool)"/><path d="M0 495H${w}" stroke="#a7ffe0" stroke-width="6"/>
 <g stroke="#bcffe6" stroke-linecap="round" stroke-width="5" opacity=".5">${Array.from({length:29},(_,j)=>`<path d="M${(j*277)%w-21} ${510+(j*37)%299}h${(22+j*43%108)*unit}"/>`).join('')}</g>
 ${side(false)}${side(true)}${lawn}${rim(false)}${rim(true)}${sparkles}
 </svg>`;
}
window.addEventListener('resize',redrawScenery);
