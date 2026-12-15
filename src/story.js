// Layered lettering gives the wordmark its cream highlights and toasted edges.
function titleArt(){
 const bits=['W','h','e','e','k'];
 const letters=bits.map((c,i)=>`<text x="0" y="0" transform="translate(${[115,283,389,484,580][i]} ${[196,178,166,167,174][i]}) rotate(${[-9,-6,-4,4,7][i]})" fill="${i?'url(#vanilla)':'url(#honey)'}">${c}</text>`).join('');
 return `<svg viewBox="0 0 880 254" aria-hidden="true">
 <defs>
  <linearGradient id="vanilla" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".65" stop-color="#fffad8"/><stop offset="1" stop-color="#ffe29b"/></linearGradient>
  <linearGradient id="honey" x2="0" y2="1"><stop stop-color="#ffed78"/><stop offset=".65" stop-color="#ffdd49"/><stop offset="1" stop-color="#ffb132"/></linearGradient>
  <g id="word" font-family="Lilita" font-size="188" stroke-linejoin="round" paint-order="stroke">${letters}</g>
 </defs>
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <use href="#word" stroke="#492222" stroke-width="27" transform="translate(0 12)"/>
  <use href="#word" stroke="#602c1c" stroke-width="27"/>
  <use href="#word" stroke="#ee9d46" stroke-width="6" transform="translate(0 6)"/>
  <use href="#word" stroke="#fff4bf" stroke-width="2"/>
  <use href="#word" stroke="#632916" stroke-width="4.6"/>
  <g fill="#62291c"><path d="M424 107q-1 -13 10 -13q7 0 6 12Z"/><path d="M528 113q-1 -13 9 -13q7 0 7 14Z"/></g>
 </g>
 <g transform="translate(733 133) rotate(16)">
  <circle cx="0" cy="63" r="26" fill="#492222"/>
  <circle cy="58" r="20" fill="#f48721"/><ellipse cy="52" rx="19" ry="14" fill="#ffb237"/>
  <ellipse cx="-7" cy="49" rx="7" ry="4" fill="#ffea94" transform="rotate(-20 -7 49)"/>
  <use href="#palCarrot" transform="translate(1 -22) scale(1.46)"/>
 </g>
 <g class="logoSpark"><use href="#glint" transform="translate(68 123) rotate(-12) scale(1.46)"/><path d="M79 79l-11 -11M46 96l-14 -4" stroke="#fffcee" stroke-width="9" stroke-linecap="round"/><use href="#glint" transform="translate(790 176) rotate(8) scale(1.5)"/><use href="#glint" transform="translate(811 132) scale(.8)"/></g>
 </svg>`;
}
function castArt(){
 return cartoonIcons+`
 <g id="farProps"></g>
 <g id="friends">
  <ellipse cx="290" cy="259" rx="147" ry="23" fill="#246035" opacity=".22"/>
  <ellipse cx="595" cy="259" rx="136" ry="21" fill="#246035" opacity=".22"/>
  <g transform="translate(112 24) scale(1.1)">${drawFriend(false)}</g>
  <g transform="translate(750 43) scale(-1 1)">${drawFriend(true)}</g>
 </g>
 <g id="valentine"><use href="#palHeart"/><ellipse cx="-18" cy="-13" rx="7.5" ry="4.7" transform="rotate(-30 -18 -13)" fill="#ffccbc"/></g>
 <g id="nearProps"></g>`
}
function setCover(which){
 const covered=which!=='game',title=which==='title';
 clearInput();drag=null;mode=which;
 if(covered)document.body.dataset.story=which;else delete document.body.dataset.story;
 for(const k of ['screen','pad'])$(k).inert=covered;
 $('story').hidden=!covered;$('front').hidden=!title;$('theater').hidden=which!=='movie';
 redrawScenery();levelsAudio();
}
function showTitle(){
 if(!veil.hidden)dismiss(true);
 clearHint();tip();
 setCover('title');audioIcon();
 const resume=level>0||past.length||save.best.some(Boolean);
 $('playText').textContent=resume?'Continue':'Play';
 $('play').setAttribute('aria-label',resume?'Continue stage '+(level+1):'Play');
 $('play').title=resume?'Stage '+(level+1)+' · '+l.title:'Play';
}
function playGame(){
 if(mode!=='title')return;
 unlock();soundFX('ui');
 const end=nextEnding();
 if(end){startFilm(end,'resume');return}
 enterPuzzle();
}
function enterPuzzle(){
 if(save.intro===level&&(level===6||level===12)){
  save.intro=0;persist();startFilm(level/6);return;
 }
 entered=time();setCover('game');resize();board.focus({preventScroll:true});
}
$('actors').innerHTML=castArt();
$('wordmark').innerHTML=titleArt();
$('play').onclick=playGame;
$('frontSound').onclick=e=>{if(e.detail)e.currentTarget.blur();toggleMute()};
