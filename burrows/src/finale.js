// Coordinates here are in the 880 × 310 viewBox shared with the two pigs.
// All props use the film clock, including the last carrot to hit the ground.
const picnicRoot=`<g stroke="#542237" stroke-linejoin="round" stroke-linecap="round" stroke-width="6">
 <g id="tipHalf">
  <path d="M0 -30L12 -10L-5 5L9 28Q-56 22 -106 5Q-125 -2 -104 -10Q-57 -27 0 -30Z" fill="#ff8c16"/>
  <path d="M-101 -2Q-50 12 -4 10L4 24Q-43 20 -101 -2" fill="#ef5117" stroke="none"/>
  <path d="M-67 -15L-62 -4M-38 17L-33 6" stroke="#b94418"/>
  <path d="M-43 -15L-18 -19" stroke="#ffdb60" stroke-width="8"/>
 </g>
 <g id="leafHalf">
  <path d="M60 -12Q89 -57 108 -44Q113 -37 94 -18Q136 -32 136 -12Q136 1 99 7Q126 28 111 37Q92 43 63 13Z" fill="#89cc31"/>
  <path d="M73 0L103 -8" stroke="#468d33"/>
  <path d="M0 -30Q70 -46 74 -9Q81 36 9 28L-5 5L12 -10Z" fill="#ff9216"/>
  <path d="M6 7Q55 17 69 -6Q68 27 12 25Z" fill="#ed521a" stroke="none"/>
  <path d="M22 -21L39 -22" stroke="#ffda67" stroke-width="9"/>
  <path d="M40 27L36 12M51 -29L48 -16" stroke="#cb4a17"/>
 </g>
</g>`;
function dressStage(which){
 const front=$('nearProps'),back=$('farProps');
 if(which===2){
  front.innerHTML=`<g id="crumb" stroke="#753225" stroke-width="4">
    <path d="M-12 0L-5 -13L9 -8L13 6L0 11Z" fill="#ffbe4e"/>
    <circle cy="-2" r="3" fill="#974420"/><circle cx="-14" cy="15" r="3" fill="#ffdb58"/>
   </g><use id="thief" href="#bee"/>`;
 }else if(which===3){
  front.innerHTML='<use href="#palCarrot" id="lunch"/><use href="#palCarrot" id="seconds"/>';
  back.innerHTML='<use href="#starDrop" id="flipStar"/>';
 }else if(which===4){
  $('theater').dataset.ending='3';front.innerHTML=picnicRoot+'<use id="share" href="#palHeart"/>';
  back.innerHTML=Array.from({length:11},(_,i)=>`<use id="spark${i}" href="#glint"/>`).join('');
 }else{
  $('theater').dataset.ending='4';
  back.innerHTML=Array.from({length:54},(_,i)=>`<use id="wish${i}" href="#starDrop"/>`).join('');
  // One wish each. Lay the carrots out in three staggered rows per wish.
  front.innerHTML=Array.from({length:108},(_,i)=>`<use href="#palCarrot" id="rain${i}" visibility="hidden"/>`).join('');
  film.rain=Array.from(front.children);
 }
}
function cartoonSound(which,t,who,words){
 if(t===9650){
  for(let j=0;j<6;j++){
   tone(123-j*6,60+j*4,.13,.28,j*.13,'triangle');
   shush(215,.16,.34,j*.13);
  }
 }else if(words){
  if(who!==1)wheek(0,false);
  if(who!==0)wheek(who===2?.12:0,true);
 }
 if(which===2&&[0,3750,6220].includes(t)){
  tone(306,425,.023,.6,0,'triangle',.092);tone(310,414,.018,.59,.04,'triangle',.1);
 }
 if(which===3&&t===2420)burrowSound('rise');
 if(which===3&&t===12900){burrowSound('lower');tone(141,65,.09,.32)}
 if(t===15820){shush(1560,.19,.24);tone(303,130,.09,.16)}
 if([7800,12900,16900].includes(t)){
  for(let j=0;j<6;j++)shush(2100-j*120,.15,.12,j*.09);
 }
 if(t===17700)chime(88,.2,.13);
 if(which===5&&[7940,16020].includes(t)){
  for(let j=0;j<7;j++)chime([79,81,84,86,88,91,96][j],.084*j,.073);
 }
}
function animateStory(which,t,f,hop){
 const poseProp=(id,x,y,k=1,turn=0)=>$(id).setAttribute('transform',`translate(${x} ${y}) rotate(${turn}) scale(${k})`);
 const bend=(i,dx=0,dy=0,angle=0,squash=0)=>{
  const jump=(film.who===i||film.who===2&&film.beat!==9650)?hop(film.beat,380):0;
  $(i?'pepper':'biscuit').setAttribute('transform',`translate(${dx} ${dy-16*jump}) rotate(${angle-3*jump} 160 210) translate(160 210) scale(${1-squash*.6} ${1+squash}) translate(-160 -210)`);
 };
 const still=reduce.matches;
 const wave=still?0:sin(t*.005);
 if(which===2){
  const visit=f(0,3500),dip=f(3600,1800),away=f(5400,2500);
  const x=846-408*visit-56*dip-509*away;
  const y=-105+74*visit+214*dip-251*away+wave*5;
  poseProp('thief',x,y,.57,13*wave+14*dip-54*away);
  $('thief').setAttribute('transform',$('thief').getAttribute('transform')+' scale(-1 1)');
  poseProp('crumb',away?x-20:363,away?y+12:197,1,-10+160*away);
  bend(0,18*hop(6140,760),-82*hop(6140,760),7*away,-.04*hop(6750,170));
  bend(1,0,-16*hop(11000,590),-8*hop(2250,3000));
 }else if(which===3){
  const up=f(2350,1320),jump=f(6330,1280),drop=f(11430,1630);
  const ground=drop*drop;
  const rise=1-(1-jump)**2-ground;
  poseProp('flipStar',446,48,.8+.59*hop(2160,1280),80*up);
  poseProp('lunch',426-31*jump,215-244*(1-(1-up)**2)+wave*6,1.14*(1-f(7510,550)),33+417*up);
  poseProp('seconds',493-88*drop,193+12*drop,1.02*f(11000,370)*(1-f(12850,560)),52+36*drop);
  const boing=hop(13060,400);
  bend(0,31*rise,-179*rise-17*boing,7*rise+.5*wave,.09*hop(6370,370)-.14*hop(13000,240));
  bend(1,-13*drop,0,5*rise);
 }else if(which===4){
  const offer=f(2400,1670),split=f(15580,960),eat=f(16760,890);
  const chew=still?0:sin(.042*t)*hop(16500,1500);
  for(let j=0;j<2;j++){
   const dir=j?1:-1;
   poseProp(j?'leafHalf':'tipHalf',436+39*offer*(1-split)+dir*102*eat,
     224-44*split-35*hop(15580,960)+6*chew,(.83-.18*split)*(1-eat),-5*offer+dir*13*split);
   const rumble=!j&&!still?6*hop(9570,1330)*sin(t*.062):0;
   bend(j,rumble+12*split,chew*5-43*hop(17680+110*j,670),2*split-3*hop(2170,2150),.04*chew);
  }
  const love=f(17640,640);
  poseProp('share',447,48-85*love+wave*5,1.18*love+.26*hop(17640,640));
  for(let j=0;j<11;j++){
   const a=pi*(1+j/10);
   poseProp('spark'+j,444+360*cos(a),119+230*sin(a),f(17680+j*35,440)*(.79+.18*wave),12);
  }
  if(t>=18200)endCaption(false);
 }else{
  const shock=hop(7690,810)+hop(15780,830),cheer=hop(18270,710);
  const peek=46*f(18550,720);
  bend(0,0,-peek-67*shock-63*cheer,-4*shock,-.04*shock);
  bend(1,0,-peek-35*shock-69*cheer,-5*shock,-.07*shock);
  if(!film.lit||t<2500){
   for(let j=0;j<54;j++){
    const ring=Math.floor(j/18),a=pi*(1+(j%18)/17);
    poseProp('wish'+j,441+(345+47*ring)*cos(a),169+(246+43*ring)*sin(a),
      f(28*j,420)*.48,(j%5-2)*8);
   }
   film.lit=t>=2200;
  }
  for(let j=0;j<108;j++){
   const el=film.rain[j],n=j%54,layer=Math.floor(j/54);
   const at=(layer?15910:7810)+n*34;
   if(t<at||el.landed)continue;
   const k=f(at,690),u=n%18,r=Math.floor(n/18);
   const x=32+((u*7)%18)*48+(r%2?15:0)+16*layer;
   const end=293-13*r-41*layer-(n*13%19)+24*sin(x*.01)**2;
   const y=-352+(end+352)*k*k-26*hop(at+690,243);
   el.setAttribute('visibility','visible');
   el.setAttribute('transform',`translate(${x} ${y}) rotate(${(j*53%130)-65+230*(1-k)}) scale(.82)`);
   if(t>=at+933||still)el.landed=true;
  }
  if(t>=19400)endCaption(true);
 }
}
function endCaption(gold){
 if(!$('endCard').hidden)return;
 const title=gold?'54 stars!':'The End';
 $('endCard').innerHTML='<div class="salute">'+meritStar()+title+meritStar()+'</div>'+
  '<div class="signoff">'+(gold?'108 carrots. Two very happy pigs.':'For my best digging buddy.')+'</div>';
 $('endCard').hidden=false;
}
