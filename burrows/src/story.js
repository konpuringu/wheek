function playGame(){
 if(mode!=='title')return;
 unlock();soundFX('ui');entered=time();setCover('game');resize();board.focus({preventScroll:true});
 if(level===levels.length-1&&!save.metPepper)startFilm(0);
}
$('actors').innerHTML=castArt();
document.querySelector('#biscuit .bob').insertAdjacentHTML('beforeend',helmet);
$('wordmark').innerHTML=titleArt()+plaque;
$('play').onclick=playGame;
$('frontSound').onclick=e=>{if(e.detail)e.currentTarget.blur();toggleMute()};
