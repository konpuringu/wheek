// Bright afternoon on the village green and a moonlit frozen lake.
// Near objects frame the board. The horizon rises above it on a tall phone.
function panorama(area,w,tall,movie,near,ground,use,repeat){
 const dusk=area===1,span=w/900,small=tall&&!movie;
 const horizon=small?214:movie?445:480;
 const scale=Math.min(1,w/1150);
 const base=movie?595:690;
 const distant=repeat(ceil(w/38)+3,i=>{
  const x=i*38-23,y=horizon+18*sin(i*.62),h=35+(i*41)%57;
  return `<path d="M${x-42} ${y+20}l42 -${h} 42 ${h}v24h-84Z" fill="${dusk?'#b47085':'#6565b7'}"/>`;
 });
 const peaks=repeat(ceil(w/240)+3,i=>{
  const x=(i-1)*240+92,y=horizon-(85+63*cos(i*5+2))*(small?.35:1),r=small?.58:1;
  return `<g transform="translate(${x} ${y}) scale(1 ${r})">
   <path fill="${dusk?'#c48096':'#494d9c'}" d="M-315 213L-16 -44Q2 -66 19 -42L300 213Z"/>
   <path fill="${dusk?'#de96a0':'#6b74c5'}" d="M-300 213L-10 -46L5 -47L-67 93L-100 80L-195 213Z"/>
   <path fill="${dusk?'#ffe4cc':'#9ac8f0'}" d="M-113 39L-16 -44Q0 -65 19 -42L111 42L66 24L51 32L20 4L-2 17L-26 -4L-66 32L-74 18Z"/>
   <path fill="${dusk?'#fff1d9':'#c3f6fa'}" d="M-110 37L-16 -44Q-5 -58 5 -54L-12 -13L-26 -4L-67 31L-74 18Z"/>
  </g>`
 });
 const stars=repeat(Math.min(140,ceil(w/12)),i=>{
  const x=(i*127.35+9)%w,y=12+((i*17.12+i*i*3.11)%332),k=.12+(i%7)*.045;
  return i%6===1?`<g transform="translate(${x} ${y}) scale(${k})"><use href="#iceStar" class="winking" style="animation-delay:-${i*.37}s"/></g>`:
   `<circle cx="${x}" cy="${y}" r="${i%3===0?2:1.25}" fill="#e6faff" opacity="${.42+(i%5)*.11}"/>`
 });
 const garland=repeat(ceil(w/350)+1,i=>{
  const bulbs=repeat(9,k=>{
   const t=(k+.5)/9,r=k%3===1?10:7;
   return `<g transform="translate(${t*350} ${74*4*t*(1-t)})">
    <rect x="-4" width="8" height="9" fill="#8e4354"/>
    <circle cy="16" r="25" fill="url(#goldGlow)" opacity=".77"/>
    <ellipse cy="14" rx="${r}" ry="${r+2}" fill="${['#fff8b9','#ffda58','#fff8cd'][k%3]}"/>
   </g>`
  });
  return `<g transform="translate(${i*350-38} -8)"><path d="M0 0Q175 148 350 0" fill="none" stroke="#7c465b" stroke-width="5"/>${bulbs}</g>`;
 });
 const village=repeat(ceil(w/(140*scale))+2,i=>{
  const k=(.54+.16*(i%3))*scale;
  return use('ciderHut',i*140*scale-30,horizon+38+sin(i*4)*24,k,i%2)
 });
 const rim=repeat(ceil(w/(77*scale))+1,i=>use('violetFir',i*77*scale-4,horizon+43+round(23*sin(i)),(.52+i%5*.12)*scale,i%2));
 const shine=repeat(35,i=>`<rect x="${(i*193.32)%w}" y="${horizon+90+(i*43.37)%307}" width="${30+i%5*28}" height="${3+i%3}" rx="3" opacity=".36" fill="#adfafa"/>`);
 const light=`<g transform="scale(${span} ${small?.5:1})">
   <path class="ribbonWind" fill="url(#northern)" d="M-80 50C233 426 380 120 536 148C737 191 730 15 976 88V-214H-80Z"/>
   <path class="ribbonWind far" fill="url(#polar)" d="M-70 142C152 -27 192 299 426 191S699 312 967 102V-95H-70Z"/>
   <path fill="url(#northern)" opacity=".56" d="M-50 300C231 332 320 69 541 189C666 258 718 170 946 159V-50H-50Z"/>
  </g>`;
 const moon=`<g transform="translate(${w*(tall?.74:.84)} ${small?121:155}) scale(${small?.48:.98})">
   <circle r="113" fill="url(#moonGlow)"/><path d="M23 -56A60 60 0 1 0 53 29A59 59 0 0 1 23 -56" fill="#fff7c6" transform="rotate(-16)"/>
   <use href="#iceStar" transform="translate(44 -29) scale(.56)"/><use href="#iceStar" transform="translate(76 14) scale(.32)"/>
  </g>`;
 return `<defs>
  <linearGradient id="evening" x2="0" y2="1">
   <stop stop-color="${dusk?'#c47294':'#1b235e'}"/><stop offset=".43" stop-color="${dusk?'#ffa481':'#274c91'}"/>
   <stop offset=".78" stop-color="${dusk?'#ffd675':'#5978ce'}"/><stop offset="1" stop-color="${dusk?'#ffecb6':'#edb1f7'}"/>
  </linearGradient>
  <linearGradient id="northern" x2=".18" y2="1">
   <stop stop-color="#59d9fc" stop-opacity="0"/><stop offset=".46" stop-color="#22c7bb" stop-opacity=".05"/>
   <stop offset=".87" stop-color="#27e0cc" stop-opacity=".64"/><stop offset="1" stop-color="#80ffcf" stop-opacity=".96"/>
  </linearGradient>
  <linearGradient id="polar" x2="0" y2="1">
   <stop stop-color="#a384ed" stop-opacity="0"/><stop offset=".69" stop-color="#8076eb" stop-opacity=".22"/>
   <stop offset="1" stop-color="#e49dff" stop-opacity=".58"/>
  </linearGradient>
  <linearGradient id="banks" x2=".05" y2="1"><stop stop-color="${dusk?'#fff3d8':'#ddf6ff'}"/><stop offset=".42" stop-color="${dusk?'#ffdddc':'#a2ccf7'}"/><stop offset="1" stop-color="${dusk?'#e994a6':'#687ccc'}"/></linearGradient>
  <linearGradient id="pond" x2="0" y2="1"><stop stop-color="${dusk?'#ffc296':'#adccff'}"/><stop offset="1" stop-color="${dusk?'#de7085':'#4f67c3'}"/></linearGradient>
  <radialGradient id="goldGlow"><stop stop-color="#fff994"/><stop offset="1" stop-color="#ffda6a" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonGlow"><stop stop-color="#8ffffc" stop-opacity=".54"/><stop offset="1" stop-color="#5fe5ed" stop-opacity="0"/></radialGradient>
  <path id="iceStar" fill="#fff6c8" d="M0 -23Q2 -4 17 0Q3 3 0 23Q-5 4 -17 0Q-4 -4 0 -23Z"/>
  <g id="villageLamp">
   <ellipse rx="53" ry="10" opacity=".26" fill="#8a475e"/>
   <rect x="-9" y="-205" width="18" height="209" rx="8" fill="#6e354b"/>
   <rect x="-6" y="-190" width="6" height="188" rx="3" fill="#bd6256"/>
   <path d="M-29 -3L-15 -44H15L29 -3" fill="#782e50"/>
   <circle cy="-212" r="102" fill="url(#goldGlow)" class="candle"/>
   <path d="M-38 -244H38L26 -176H-26Z" fill="#ffab35" stroke="#843f4b" stroke-width="9"/>
   <path d="M-30 -238H30L20 -187H-20Z" fill="#fff49d"/>
   <path d="M0 -241V-182M-31 -203H31" stroke="#cf6750" stroke-width="6"/>
   <path d="M-50 -239L-23 -269L0 -274L23 -269L50 -239Z" fill="#963e51"/>
   <path d="M-48 -251Q-33 -280 0 -280Q32 -280 48 -251Q49 -237 26 -248Q14 -232 -1 -249Q-31 -246 -48 -251" fill="#fff7e5"/>
   <path d="M-29 5Q-29 -19 -9 -11Q1 -21 14 -14Q37 -15 39 5Z" fill="#fff4eb"/>
   <path d="M0 -145Q-67 -190 -50 -138Q-52 -109 1 -138Q51 -114 48 -144Q54 -187 0 -145" fill="#c23044" stroke="#8c3541" stroke-width="4"/>
   <circle cy="-144" r="12" fill="#ff6352"/>
  </g>
  <g id="bakeShop">
   <ellipse rx="151" ry="27" fill="#ac5973" opacity=".35"/>
   <rect x="-118" y="-152" width="236" height="155" rx="8" fill="#ae4850"/>
   <rect x="-103" y="-117" width="206" height="118" rx="8" fill="#f39251"/>
   <rect x="-88" y="-87" width="176" height="78" rx="7" fill="#9f3e49"/>
   <rect x="-81" y="-82" width="162" height="62" rx="5" fill="#ffda66"/>
   <path d="M-43 -83V-20M43 -83V-20M0 -83V-20M-85 -49H86" stroke="#de6540" stroke-width="9"/>
   <path d="M-137 -131L-84 -222H84L137 -131Z" fill="#ae334c"/>
   ${repeat(9,i=>`<path d="M${-135+i*30} -126l${(4-i)*8} -35h22l${(i-3)*8} 35v10a15 15 0 0 1 -30 0Z" fill="${i%2?'#fff2cb':'#f25547'}"/>`)}
   <path d="M-122 -157Q-136 -173 -101 -194Q-105 -228 -67 -230H72Q111 -229 108 -194Q137 -176 119 -155Q96 -136 72 -155Q56 -135 22 -149Q-18 -131 -49 -157Q-95 -142 -122 -157" fill="#ffe9cd"/>
   <path d="M-111 -170Q-99 -195 -90 -191Q-91 -222 -69 -222H77Q92 -222 100 -192Q125 -180 113 -166Q78 -182 52 -163Q-3 -175 -48 -166Q-100 -158 -111 -170" fill="white"/>
   <circle cy="-200" r="46" fill="#923947"/><circle cy="-200" r="38" fill="#ffe289"/>
   ${use('pippin',0,-198,1.08)}
   <path d="M-135 5Q-134 -21 -108 -17Q-98 -33 -66 -11Q-6 -14 27 -6Q56 -19 71 -13Q94 -36 121 -16Q145 -19 149 5Z" fill="#fff3e6"/>
  </g>
  <g id="violetFir">
   <ellipse rx="93" ry="13" fill="#342d8f" opacity=".3"/>
   <rect x="-14" y="-74" width="28" height="77" fill="#443271"/>
   ${repeat(3,j=>`<g transform="translate(0 ${-44-65*j}) scale(${1-.13*j})">
    <path d="M-92 -14Q-34 -77 -8 -162Q0 -178 8 -162Q36 -74 92 -14Q109 10 54 2Q8 32 -29 7Q-110 19 -92 -14" fill="#282969"/>
    <path d="M-89 -17L0 -160L89 -17Q68 5 37 -13Q1 10 -24 -15Q-63 6 -89 -17" fill="#3e4294"/>
    <path d="M-87 -27Q-49 -79 -9 -152Q0 -179 9 -152Q47 -72 83 -27Q84 -5 54 -14Q19 -2 1 -17Q-27 -2 -51 -14Q-94 -2 -87 -27" fill="#7a97dc"/>
    <path d="M-86 -34Q-35 -97 -9 -161Q0 -188 9 -161Q51 -70 86 -34Q71 -18 48 -26Q20 -21 2 -31Q-17 -19 -66 -30Z" fill="#d6f2ff"/>
    <path d="M-80 -38L0 -167L-13 -85L-36 -72L-45 -50Z" fill="#a1e5ff"/>
    ${use('iceStar',-43+j*45,-10,.49)}
   </g>`)}
   <path d="M-47 3Q-44 -20 -19 -14Q-11 -29 13 -16Q50 -19 58 3Z" fill="#cff2ff"/>
  </g>
  <g id="prism">
   <path d="M-32 -10L-37 -109L-4 -162L28 -110L24 -8L-4 5Z" fill="#424490"/>
   <path d="M-27 -14L-31 -107L-4 -154L21 -108L18 -12L-4 -2Z" fill="#8574d9"/>
   <path d="M-31 -107L-4 -88V-3L-27 -14Z" fill="#5bd8ee"/>
   <path d="M-31 -107L-4 -154L21 -108L-4 -88Z" fill="#cafaff"/>
   <path d="M-31 -107L-4 -154L-4 -88Z" fill="#87fff4"/>
   ${use('iceStar',11,-105,.66)}
  </g>
  <g id="rime">
   <use href="#prism" transform="translate(-27) rotate(-19) scale(.87)"/>
   <use href="#prism" transform="translate(25) rotate(12) scale(1.23)"/>
   <use href="#prism" transform="translate(62) rotate(31) scale(.73)"/>
   <path d="M-128 13Q-102 -29 -53 -22Q-23 -54 11 -28Q41 -36 79 -17Q121 -18 137 13Z" fill="#dcf4ff"/>
  </g>
 </defs>
 <rect width="100%" height="${horizon+90}" fill="url(#evening)"/>
 ${dusk?`<circle cx="${w*.87}" cy="${small?131:202}" r="${scale*64}" fill="#fff2b0"/>
 <g opacity=".42">${use('cloudPuff',w*.09,small?136:178,scale)}${use('cloudPuff',w*.94,small?152:251,scale*1.3)}</g>`:light+stars+moon}
 ${peaks}
 <g opacity=".61">${distant}</g>
 <rect y="${horizon}" width="100%" height="900" fill="url(#pond)"/>
 ${dusk?village:rim+shine}
 <path d="M0 ${ground-84}Q${w*.51} ${ground+100} ${w} ${ground-105}V900H0Z" fill="url(#banks)"/>
 ${dusk?`
  ${use('ciderHut',w*.91,base-96,near*1.52,true)}
  ${use('bakeShop',w*.061,base-26,near*1.05)}
  ${use('villageLamp',w*.009,base+31,near*1.18)}
  ${use('villageLamp',w*.906,base+15,near*1.14)}
  <g transform="scale(1 ${tall?.6:1})">${garland}</g>
  ${use('hollyBush',0,906,near*1.3)}${use('hollyBush',w,906,near*1.3,true)}`:`
  ${use('violetFir',w*.087,base-62,near*1.22)}${use('violetFir',w*.022,base+21,near*1.62,true)}
  ${use('violetFir',w*.903,base-66,near*1.03,true)}${use('violetFir',w*.968,base+6,near*1.56)}
  ${use('rime',w*.062,base+125,near)}${use('rime',w*.94,base+88,near*1.08,true)}
  ${use('rime',0,931,near*1.18,true)}${use('rime',w,935,near*1.28)}`}
 `;
}
