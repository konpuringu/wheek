// The standalone edition opens directly onto the orchard.
const winterSign=`<svg viewBox="0 0 620 126" id="winterSign" aria-hidden="true">
 <defs>
  <linearGradient id="signPaint" x2="0" y2="1"><stop stop-color="#37c6cc"/><stop offset="1" stop-color="#136398"/></linearGradient>
  <path id="letterArc" d="M20 106Q310 52 600 106"/>
  <g id="endBow" stroke-linecap="round" stroke-linejoin="round">
   <path d="M0 0L-65 -15L-45 18L-58 45L24 38Z" fill="#c93347" stroke="#57273a" stroke-width="7"/>
   <path d="M-46 15L-21 13" stroke="#ff8164" stroke-width="6"/>
   <path d="M0 0L14 41L36 18Z" fill="#892941" stroke="#672c3c" stroke-width="5"/>
  </g>
  <g id="crystal" fill="none" stroke="#fffcdd" stroke-width="5" stroke-linecap="round">
   ${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -18V18M-5 -13L0 -9L5 -13M-5 13L0 9L5 13"/>`).join('')}
  </g>
 </defs>
 <use href="#endBow" transform="translate(72 67)"/><use href="#endBow" transform="translate(548 67) scale(-1 1)"/>
 <path d="M50 41Q310 -10 570 41L552 115Q310 69 68 115Z" fill="#184c72" stroke="#502536" stroke-width="8" stroke-linejoin="round"/>
 <path d="M50 37Q310 -14 570 37L553 105Q310 60 67 105Z" fill="url(#signPaint)" stroke="#502536" stroke-width="7" stroke-linejoin="round"/>
 <path d="M55 41Q310 -9 565 41" stroke="#abfbff" stroke-width="6" fill="none"/>
 <path d="M47 36Q46 19 62 21Q77 3 97 18Q120 10 147 20L131 25Q124 37 106 30Q102 45 90 34L65 39Q58 48 47 36Z" fill="#fff" stroke="#7fb5d6" stroke-width="2"/>
 <path d="M424 18Q443 6 481 15Q488 1 509 12Q548 6 555 24Q578 22 574 40L550 37Q542 50 533 36L513 32Q500 40 492 29Z" fill="white" stroke="#7fb5d6" stroke-width="2"/>
 <text font-family="Lilita,sans-serif" font-size="48" stroke="#16436b" stroke-width="7" stroke-linejoin="round" fill="#fffde4" paint-order="stroke fill"><textPath href="#letterArc" startOffset="50%" text-anchor="middle">The Frosty Orchard</textPath></text>
 <use href="#crystal" transform="translate(92 68) rotate(12) scale(.74)"/>
 <use href="#crystal" transform="translate(528 68) rotate(-12) scale(.74)"/>
 </svg>`;
bindWorld(adventures[0]);
new ResizeObserver(redrawScenery).observe(landscape);
$('actors').innerHTML=castArt();
for(const [i,id] of ['biscuit','pepper'].entries()){
 $(id).querySelector('.bob').insertAdjacentHTML('beforeend',scarf(i));
}
$('wordmark').innerHTML=titleArt()+winterSign;
function showTitle(){
 if(!veil.hidden)dismiss(true);
 clearTimeout(noticeTimer);resetMotion();
 const count=cleared(world),resume=save.stage||save.moves.length||count;
 $('play').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4Q4 -1 9 2L21 10Q24 12 21 14L9 22Q4 25 4 20Z" fill="currentColor"/></svg>'+(resume?'Continue':'Play');
 $('summary').innerHTML=resume?'<svg viewBox="-48 -54 96 100"><use href="#palCarrot" transform="translate(-3 6) rotate(40)"/></svg>'+count+' / '+levels.length+meritStar()+totalStars()+' / '+starMax:'Eat the hay and rings, then grab the carrot!';
 setCover('title');audioIcon()
}
function playGame(){
 if(mode!=='title')return;
 setCover('game');loadStage(save.stage,save.moves);
 unlock();soundFX('ui');audioIcon();resize();board.focus({preventScroll:true});
 const ending=nextEnding();
 if(ending)startFilm(ending,'resume');
 else intro();
}
function titleKey(e){
 if(['Enter','Space'].includes(e.code)&&document.activeElement!==$('frontSound')){
  e.preventDefault();if(!e.repeat)playGame()
 }
}
$('play').onclick=playGame;
$('frontSound').onclick=e=>{if(e.detail)e.currentTarget.blur();toggleMute()};
