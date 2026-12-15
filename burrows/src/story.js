function playGame(){
 if(mode!=='title')return;
 unlock();soundFX('ui');
 const ending=nextEnding();
 if(ending){startFilm(ending,'resume');return}
 entered=time();setCover('game');resize();board.focus({preventScroll:true});
 intro();
}
$('actors').innerHTML=castArt();
document.querySelector('#biscuit .bob').insertAdjacentHTML('beforeend',helmet);
$('wordmark').innerHTML=titleArt()+plaque;
$('play').onclick=playGame;
$('frontSound').onclick=e=>{if(e.detail)e.currentTarget.blur();toggleMute()};
