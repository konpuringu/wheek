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
