// Props share the 880 × 310 coordinate system used by the two actors.
const parcel=`<g id="postRing" stroke-linejoin="round" stroke-linecap="round">
 <g id="wings" fill="#fffff7" stroke="#804c53" stroke-width="5">
  ${[1,-1].map(k=>`<g transform="scale(${k} 1)">
   <path d="M23 -9Q85 -78 91 -53Q94 -43 71 -26Q96 -34 85 -17Q80 -9 61 -3Q81 -2 70 9Q48 20 24 13Z"/>
   <path d="M33 2Q44 -4 59 -18" stroke="#bbdae6" fill="none"/>
  </g>`).join('')}
 </g>
 <circle r="29" fill="none" stroke="#843822" stroke-width="25"/>
 <circle r="29" fill="none" stroke="#e58120" stroke-width="18"/>
 <circle cy="-3" r="29" fill="none" stroke="#ffbc2b" stroke-width="13"/>
 <path d="M-26 -15Q-18 -33 5 -33" stroke-width="7" stroke="#fff388" fill="none"/>
 <use href="#palHeart" transform="translate(25 23) scale(.43)"/>
</g>`;
const wish=`<g id="thought" fill="#fff9de" stroke="#635280" stroke-width="6" stroke-linecap="round">
 <circle cx="-91" cy="82" r="8"/><circle cx="-63" cy="65" r="14"/>
 <path d="M-104 -5C-117 -33 -90 -68 -54 -61C-43 -93 20 -94 42 -62C84 -72 116 -45 102 -10C137 20 99 69 61 56Q14 86 -12 59Q-60 76 -76 49C-123 53 -141 13 -104 -5Z"/>
 <use href="#palCarrot" transform="translate(-9 9) rotate(55) scale(1.45)"/>
 <use href="#glint" transform="translate(-74 -12)"/><use href="#glint" transform="translate(73 12)"/>
</g>`;
const starsInSky=[[104,42],[70,61],[-66,61],[-113,32],[-104,-11],[-69,-32],[-26,-46],[-1,-62],[27,-55],[51,-49],[85,-22],[104,11],[104,42]];
const greatPig=`<g id="skyPig" stroke-linejoin="round" stroke-linecap="round">
 <path d="M${starsInSky.join(' ')}Z" fill="#404ca7" fill-opacity=".92" stroke="#bafffb" stroke-width="4"/>
 <g stroke="#bafffb" stroke-width="4" fill="#504ea7">
  <path d="M-28 -41Q-42 -75 -8 -68Q21 -52 0 -34Q-20 -17 -28 -41"/>
  <path d="M-77 54L-75 71L-42 71L-37 58M32 57L34 71L62 71L63 60"/>
  <path d="M38 21Q51 33 61 21Q72 31 82 20M98 12L122 6M98 22L124 26M32 11L6 5M32 20L9 24" fill="none"/>
 </g>
 <path d="M-34 -28Q-36 53 101 36L95 51Q-38 77 -53 -20Z" fill="#52e7d6" stroke="#d6ffff" stroke-width="3"/>
 ${starsInSky.slice(0,-1).map(([x,y])=>`<use href="#iceStar" transform="translate(${x} ${y}) scale(.33)"/>`).join('')}
 <g id="starEyes" fill="#fff6b2"><circle cx="30" cy="-3" r="8"/><circle cx="84" cy="-3" r="8"/></g>
 <use href="#palHeart" transform="translate(59 10) scale(.26)"/>
 <g id="skyVoice" stroke="#fdf8c9" stroke-width="6">
  <path d="M140 4l27 -6M142 20l20 3M141 33l24 14"/>
 </g>
</g>`;
const basket=`<g id="hamper">
 <ellipse cy="6" rx="89" ry="16" fill="#364187" opacity=".26"/>
 <path d="M-53 -55C-52 -159 51 -159 53 -55" stroke="#8a452c" stroke-width="14" fill="none"/>
 <path d="M-53 -55C-52 -159 51 -159 53 -55" stroke="#dc8d39" stroke-width="6" fill="none"/>
 <g id="seconds">
  ${[[-37,-26],[-14,-14],[18,21],[41,32],[11,4]].map(([x,r],j)=>`<use href="#palCarrot" transform="translate(${x} ${-84-j%2*19}) rotate(${r}) scale(1.07)"/>`).join('')}
 </g>
 <path d="M-74 -72L-61 -6Q-12 6 61 -5L74 -72Z" fill="#dd8b36" stroke="#783627" stroke-width="6"/>
 <path d="M-65 -41H66M-62 -20H63M-41 -66L-36 -4M40 -66L36 -4M0 -65V-3" stroke="#a55b28" stroke-width="6"/>
 <path d="M-79 -70Q-48 -92 8 -73Q53 -59 78 -77L75 -59Q60 -42 6 -54Q-53 -70 -76 -53Z" fill="#ffd573" stroke="#884326" stroke-width="5"/>
 <path d="M-46 -85Q-16 -86 19 -75L-12 -33Z" fill="#ed3d53" stroke="#7f2f3f" stroke-width="5"/>
 <path d="M-30 -78L-13 -47M-3 -76L-24 -62" fill="none" stroke="#fffbd5" stroke-width="6"/>
</g>`;
function props(which){
 switch(which){
  case 2:
   $('nearProps').innerHTML=parcel+'<use id="reply" href="#palHeart"/>';
   break;
  case 3:
   $('farProps').innerHTML=wish+`<g id="shooting"><path d="M-165 -39L-1 0L-161 -24Z" fill="#fffce0" opacity=".6"/><use href="#glint" transform="scale(1.7)"/></g>`;
   break;
  case 4:
   $('farProps').innerHTML=greatPig;
   break;
  case 5:
   $('farProps').innerHTML=basket;
   $('nearProps').innerHTML=`<defs>
    <clipPath id="rootHalf"><rect x="-60" y="0" width="120" height="65"/></clipPath>
    <clipPath id="leafHalf"><rect x="-60" y="-70" width="120" height="71"/></clipPath>
   </defs>
   <g id="tipHalf"><use href="#palCarrot" clip-path="url(#rootHalf)"/></g>
   <g id="topHalf"><use href="#palCarrot" clip-path="url(#leafHalf)"/></g>
   <use id="sharing" href="#palHeart"/>`;
   break;
 }
}
function poseProp(id,x,y,scale=1,r=0){
 $(id).setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${scale})`)
}
function animateProps(which,e,p,hop){
 const wave=reduce.matches?0:sin(e*.005);
 if(which===2){
  const toss=p(1770,1850),up=hop(1770,1850),eat=p(3510,320);
  poseProp('postRing',652-toss*338+12*eat,-45+213*toss-162*up+18*eat+wave*6,(.87+.35*up)*(1-eat),-16*wave);
  $('wings').setAttribute('transform',`scale(1 ${reduce.matches?1:.88+sin(e*.024)*.28})`);
  const mail=p(9360,1000);
  poseProp('reply',334+255*mail,163-191*hop(9360,1000)-164*mail,p(9260,220)*.79*(1-p(11040,310)),wave*13);
 }else if(which===3){
  const shoot=p(0,1380);
  poseProp('shooting',65+733*shoot,-198+167*shoot,(1-p(990,390))*p(0,140));
  poseProp('thought',421,-80+wave*5,p(4240,490)*(1-p(6010,370)),wave*3);
 }else if(which===4){
  poseProp('skyPig',453,-102+wave*9,(1.34+.08*hop(8400,640))*p(7900,710),wave*2);
  $('skyVoice').setAttribute('opacity',e>=8890&&e<9930?1:0);
  $('starEyes').setAttribute('transform',`scale(1 ${1-.95*hop(9200,230)})`);
 }else if(which===5){
  const split=p(4550,400),chew=p(5040,650),pop=p(6790,1040);
  const shrink=1.66*(1-chew),width=52*split+82*chew;
  poseProp('tipHalf',428-width,191-33*hop(4500,810),shrink,90-21*split);
  poseProp('topHalf',428+width,191-42*hop(4500,810),shrink,90+17*split);
  poseProp('hamper',440,254-28*hop(6750,990),pop);
  $('seconds').setAttribute('transform',`scale(1 ${p(9460,520)+.12*hop(9780,510)})`);
  poseProp('sharing',440,56-88*p(12420,1650)+wave*7,1.16*p(12420,480),wave*8);
 }
}
