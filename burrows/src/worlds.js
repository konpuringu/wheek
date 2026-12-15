// Side illustrations use the same framing as the grotto. The tiny visitors
// sit at the edge of the screen so a narrower board never covers the pigs.
const visitors=`<defs>
 <linearGradient id="nectarSky" x2="0" y2="1">
  <stop stop-color="#943347"/><stop offset=".42" stop-color="#ff9961"/>
  <stop offset=".65" stop-color="#ffdf7b"/><stop offset="1" stop-color="#bf5b53"/>
 </linearGradient>
 <linearGradient id="syrup" x2="0" y2="1"><stop stop-color="#ec701c"/><stop offset="1" stop-color="#ffda36"/></linearGradient>
 <linearGradient id="glade" x2="0" y2="1"><stop stop-color="#bedd57"/><stop offset=".7" stop-color="#43ac73"/><stop offset="1" stop-color="#207875"/></linearGradient>
 <linearGradient id="night" x2="0" y2="1"><stop stop-color="#17174c"/><stop offset=".42" stop-color="#564396"/><stop offset=".74" stop-color="#d08be9"/><stop offset="1" stop-color="#ffb0b0"/></linearGradient>
 <linearGradient id="spring" x2="0" y2="1"><stop stop-color="#57e7f2"/><stop offset=".28" stop-color="#308ecd"/><stop offset=".67" stop-color="#4550aa"/><stop offset="1" stop-color="#312967"/></linearGradient>
 <linearGradient id="falls" x2="0" y2="1"><stop stop-color="#4852bd"/><stop offset=".6" stop-color="#6cbdf8"/><stop offset="1" stop-color="#bcfff9"/></linearGradient>
 <linearGradient id="opal" x2="0" y2="1"><stop stop-color="#8fffe4"/><stop offset="1" stop-color="#4373cd"/></linearGradient>
 <g id="sunflower">
  ${Array.from({length:11},(_,i)=>`<ellipse cy="-51" rx="21" ry="38" transform="rotate(${i*360/11})" fill="${i%2?'#ffe74c':'#ffbf17'}" stroke="#bb5321" stroke-width="4"/>`).join('')}
  <circle r="49" fill="#633040" stroke="#ffad16" stroke-width="9"/>
  <circle cy="-4" r="38" fill="#a44a2c"/>
  ${Array.from({length:8},(_,i)=>`<ellipse cy="-25" rx="5" ry="8" transform="rotate(${i*45})" fill="#df7629"/>`).join('')}
  <circle r="10" fill="#cd6428"/>
 </g>
 <g id="bee" stroke="#582336" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
  <g class="wings">
   <ellipse cx="-19" cy="-37" rx="18" ry="30" transform="rotate(-32 -19 -37)" fill="#98e7ff"/>
   <ellipse cx="6" cy="-36" rx="19" ry="31" transform="rotate(22 6 -36)" fill="#ddfffe"/>
   <path d="M3 -48L8 -54" stroke="white" stroke-width="7"/>
  </g>
  <path d="M-43 -3L-67 4L-39 16" fill="#532340"/>
  <ellipse rx="51" ry="39" fill="#ffb120"/>
  <ellipse cx="4" cy="-6" rx="44" ry="30" stroke="none" fill="#ffe04a"/>
  <path d="M-29 -31Q-47 2 -24 34L-10 37Q-29 2 -11 -38M-5 -37Q-23 0 -1 39L14 37Q-4 3 10 -38" fill="#652d39" stroke="none"/>
  <path d="M23 -36L29 -49M37 -27L49 -39" fill="none"/>
  <circle cx="30" cy="-50" r="3"/><circle cx="50" cy="-40" r="3"/>
  <ellipse cx="20" cy="-6" rx="4" ry="7" fill="#532338" stroke="none"/>
  <ellipse cx="43" cy="-4" rx="3.5" ry="6" fill="#532338" stroke="none"/>
  <path d="M26 3Q31 11 37 4" stroke-width="4" fill="none"/>
  <ellipse cx="16" cy="6" rx="7" ry="5" fill="#ff8878" stroke="none"/>
 </g>
 <g id="cell" stroke-linejoin="round">
  <path d="M0 -50L43 -25V25L0 50L-43 25V-25Z" stroke="#ffab31" stroke-width="11"/>
  <path d="M-40 20V-22L0 -44L36 -23" stroke="#ffdf52" stroke-width="7" fill="none"/>
  <path d="M-34 -18L-5 -35" stroke="#fff494" stroke-width="5" stroke-linecap="round"/>
 </g>
 <g id="wax"><path d="M-15 1V-17H395Q391 28 342 30C304 28 321 131 290 130C250 129 292 55 251 57C222 57 259 102 228 107C187 110 232 195 186 196C152 192 187 94 141 109C111 121 127 178 99 186C66 197 81 257 50 259C13 253 51 182 -15 189Z" fill="url(#syrup)" stroke="#bd4a21" stroke-width="7"/>
  <path d="M47 226V241M183 163V176M288 91V108" stroke="#fffaab" stroke-width="10" stroke-linecap="round"/></g>
 <g id="lotus" stroke="#552b74" stroke-linejoin="round" stroke-width="4">
  <path d="M0 -8Q-47 -21 -85 1Q-74 30 0 29Q71 29 84 -4Q49 -22 0 -8" fill="#2aa7a5"/>
  <path d="M-65 -2Q-11 22 59 -1" fill="none" stroke="#68efce" stroke-width="7"/>
  <path d="M0 1Q-49 -11 0 -85Q52 -19 0 1" fill="#ffceef"/>
  <path d="M0 3Q-55 0 -61 -58Q-22 -55 0 -14Q23 -56 64 -57Q49 2 0 3" fill="#ff89d5"/>
  <path d="M0 8Q-47 11 -75 -24Q-22 -28 0 -1Q32 -28 75 -22Q39 15 0 8" fill="#d657ba"/>
  <path d="M-26 -6Q0 -28 24 -6Z" fill="#ffce39" stroke="#ffed7f"/>
 </g>
 <g id="newt" stroke="#502859" stroke-width="6" stroke-linecap="round">
  <path d="M-42 19C-25 -4 -102 20 -86 -47Q-60 -11 -55 -37Q-42 -26 -43 -53Q-18 -25 -42 19M42 19C25 -4 102 20 86 -47Q60 -11 55 -37Q42 -26 43 -53Q18 -25 42 19" fill="#ff5499" stroke-linejoin="round"/>
  <path d="M-60 33Q-75 -31 0 -36Q72 -34 60 32" fill="#ffa8c5"/>
  <ellipse cx="-1" cy="7" rx="54" ry="33" fill="#ffd9dc" stroke="none"/>
  <path d="M-28 1V6M25 1V6" stroke-width="10"/>
  <path d="M-11 9Q0 21 11 9" stroke-width="5" fill="none"/>
  <path d="M-44 12L-35 13M35 12L44 11" stroke="#ff8298" stroke-width="9"/>
  <path d="M-63 32H63" stroke="#a7fff8" stroke-width="7"/>
  <path d="M-50 32Q-54 22 -40 23Q-27 23 -30 34M30 34Q26 21 40 23Q55 23 50 32" stroke-width="4" fill="#ffafcc"/>
 </g>
 <g id="starDrop">
  <circle r="66" fill="url(#halo)" opacity=".57"/>
  <path d="M0 -33L9 -13L31 -9L15 8L19 29L0 19L-19 29L-15 8L-31 -9L-9 -13Z" fill="#ffe667" stroke="#f49537" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-17 -6L-6 -8L-2 -19" stroke="#fffed1" stroke-width="5" stroke-linecap="round" fill="none"/>
 </g>
</defs>`;

function otherCave(world,w,unit,cinema,tall,use,blooms,sparkles,lawn){
 const honey=world===1;
 const horizon=cinema&&tall?442:502,ratio=unit*(cinema?1:.86);
 const corner=(right,at,art)=>`<g transform="translate(${right?w:0} ${at}) scale(${right?-ratio:ratio} ${ratio})">${art}</g>`;
 function honeySide(right){
  const flight=right?147:96;
  const cells=Array.from({length:11},(_,i)=>{
   const row=Math.floor(i/4),col=i%4;
   return use('cell',col*93+(row%2?16:62)-row*47,40+row*81-col*24,1,0,['#dd5d20','#fe811d','#e68123'][i%3]);
  }).join('');
  return corner(right,0,`
    <path d="M-4 -8H540Q460 45 383 47Q363 132 244 117Q185 246 143 209Q91 366 -9 403Z" fill="#892f3e"/>
    <path d="M-5 -5H524Q399 89 345 58Q268 153 186 132Q102 266 -20 324Z" fill="#b44730"/>
    ${cells}${use('wax',-19,-11,right?.95:1.06)}
    ${use('vine',20,137,.93,-5)}${use('vine',317,-61,.8,8)}
    ${use('mound',76,-12,.78,180,'#247568')}${use('mound',215,-41,.67,180,'#4ca044')}
    ${use('mound',28,-51,1,180,'#6baa45')}${blooms(108,54,1.1)}
    <g transform="translate(${flight} ${right?291:328})"><g class="visitor">
     <path d="M-169 17C-105 85 -75 -29 -123 -3Q-150 29 -65 4" stroke="#fff5be" stroke-width="5" stroke-dasharray="9 10" fill="none" opacity=".83"/>
     ${use('bee',0,0,right?.95:1.16,right?14:-8)}
    </g></g>`)+corner(right,horizon,`
    ${use('mound',192,32,.63,0,'#659748')}${use('mound',0,56,1.16,0,'#37774f')}
    ${use('bud',72,32,1.42,21,'#94c63e')}${use('bud',207,31,1.03,-31,'#84bf43')}
    ${blooms(177,20,1.04)}${blooms(49,16,.87)}`);
 }
 function forest(right){
  return corner(right,900,`
   ${use('mound',63,6,1.8,0,'#1c635d')}${use('mound',216,40,1.23,0,'#2c875d')}
   <path d="M79 -2Q64 -132 130 -200M202 0Q195 -74 176 -80" fill="none" stroke="#50942c" stroke-width="18"/>
   ${use('bud',65,-118,1.1,-36,'#7aca33')}${use('bud',118,-62,1.28,15,'#91df43')}
   ${use('sunflower',99,-171,right?1.1:1.32,-12)}${use('sunflower',193,-69,.74,20)}
   ${use('mound',65,20,.81,0,'#439f4a')}${blooms(70,-39,1.3)}${blooms(252,-5,1.22)}
   ${use('bud',14,-65,1.21,22,'#72cd48')}`);
 }
 function nightSide(right){
  const x=right?129:95;
  return corner(right,0,`
   <path d="M-13 -10H491Q424 42 388 125Q274 119 240 191Q144 163 128 321L-14 428Z" fill="#3e3c86"/>
   <g transform="scale(1 ${horizon/(ratio*538)})"><path d="M-17 17H116L145 538H-22Z" fill="url(#falls)"/>
   <path d="M23 131L28 518M62 201L72 522M93 88L123 525" stroke="#c8fff8" stroke-width="7" stroke-linecap="round" opacity=".55" stroke-dasharray="130 61 120 70" class="drizzle"/></g>
   <path d="M-4 -10H498L390 68L326 54L253 118L147 99L99 187L32 202L-4 286Z" fill="#212253"/>
   <path d="M-10 -7H433L328 35L257 81L168 52L61 118L-13 126Z" fill="#433677"/>
   ${[0,1,2,3,4].map(j=>use('spire',j*65+21,90-j*20,1.12-j*.108,180+(j%2?6:-12))).join('')}
   <path d="M${x} 46V302M${x+112} 16V192" stroke="#e8adfb" stroke-width="4" stroke-dasharray="5 6"/>
   ${use('starDrop',x,302,1,-14)}${use('starDrop',x+112,195,.7,8)}
  `)+corner(right,horizon,`
    ${use('mound',151,26,1.05,0,'#28428c')}${use('mound',23,56,.98,0,'#3a63ad')}
    ${use('spire',140,15,.74,12)}${use('spire',75,22,1.14,-14)}
    <ellipse cx="125" cy="25" rx="184" ry="15" fill="#65ddec"/>
    <ellipse cx="125" cy="25" rx="170" ry="9" fill="#455eb7"/>
    ${use('lotus',167,23,.74,-3)}${use('lotus',57,31,.43,4)}
  `);
 }
 function lagoon(right){
  return corner(right,900,`
   <path d="M-30 -236Q154 -173 330 0H-30" fill="#354694"/>
   <g transform="translate(${right?139:97} ${right?-233:-186})"><g class="bobbing">
    <ellipse cx="0" cy="31" rx="104" ry="10" fill="none" stroke="#9dfbff" stroke-width="5"/>
    ${use('newt',0,0,right?.92:1)}
   </g></g>
   ${use('bud',37,-58,1.18,-24,'#188ab1')}${use('bud',121,-48,1.13,19,'#2cbac0')}
   ${use('lotus',68,-38,1.28,-6)}${use('lotus',196,-39,.72,6)}
   ${use('spire',1,40,1.23,14)}${use('spire',140,38,.68,-8)}${use('spire',228,51,.78,15)}
  `);
 }
 const distant=Array.from({length:15},(_,i)=>use(honey?'cell':'spire',w*i/14,530+cos(i*13)*56,(honey?1.5:1.08)+sin(i*4)*.37,honey?0:sin(i*2)*15,honey?'#db5636':'#615ec5')).join('');
 const banks=cinema?lawn.replace('url(#grassy)',honey?'url(#grassy)':'url(#opal)').replace('#e8ff94',honey?'#fff38f':'#c2ffff'):'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 900" width="100%" height="100%" preserveAspectRatio="none">
  ${caveDefs}${visitors}
  <rect width="${w}" height="900" fill="url(#${honey?'nectarSky':'night'})"/>
  <ellipse cx="${w/2}" cy="481" rx="${w*.49}" ry="435" fill="url(#${honey?'dawn':'glowcap'})" opacity="${honey?.81:.51}"/>
  <g opacity=".33">${distant}</g>
  <path d="M0 308Q${w*.14} 282 ${w*.27} 404Q${w*.42} 402 ${w*.53} 488Q${w*.67} 404 ${w*.72} 411Q${w*.89} 280 ${w} 308V620H0Z" fill="${honey?'#bf5732':'#3d3d8f'}" opacity=".74"/>
  <path d="M0 387Q${w*.3} 392 ${w*.5} 516Q${w*.77} 372 ${w} 419V570H0Z" fill="${honey?'#934344':'#302d6c'}"/>
  <rect y="${horizon}" width="${w}" height="500" fill="url(#${honey?'glade':'spring'})"/>
  ${Array.from({length:31},(_,j)=>honey?use('bud',j*143%w,horizon+47+j*71%433,unit*(.27+j%3*.09),j%3*24-16,'#76b83a'):`<path d="M${j*269%w-20} ${horizon+12+j*37%391}h${unit*(22+j%6*18)}" stroke="#affcff" stroke-width="5" stroke-linecap="round" opacity=".48"/>`).join('')}
  ${[false,true].map(honey?honeySide:nightSide).join('')}
  ${banks}${[false,true].map(honey?forest:lagoon).join('')}${sparkles}
 </svg>`;
}
