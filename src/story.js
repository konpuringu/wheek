function reached(which){return !!(save.reached&(1<<which))}
function intro(){
 const which=world.intros[level+1];
 if(which!=null&&!reached(which)&&!past.length&&!save.best[level])startFilm(which);
}
function visitStage(n){
 dismiss();loadStage(n);intro();
}
function showShorts(){
 const seen=shorts.flatMap((f,i)=>f&&reached(i)?[i]:[]);
 const first=Object.keys(world.intros)[0];
 const rows=seen.map(i=>button('story'+i,'<span class="sceneName">'+shorts[i].name+
   '</span>',i===world.ending+1?'filmBtn trophy':'filmBtn')).join('');
 const note=seen.length?'<div class="tag">'+world.name+' · '+seen.length+' / '+shorts.filter(Boolean).length+'</div>':
  '<p>Reach stage '+first+' to see your first cartoon!</p>';
 modal('shorts','Cutscenes',note+rows+button('return','Back','gold'));
 portrait(true);
 for(const i of seen)$('story'+i).onclick=()=>startFilm(i,'shorts');
 $('return').onclick=pauseMenu;
}
function startFilm(which,after='game'){
 if(after==='shorts'){
  if(!reached(which))return;
  dismiss(true);
 }else{
  // Reaching the first frame counts, even if the player skips the cartoon.
  save.reached|=1<<which;
  if(after==='game'){save.intro=0;save.shortsSeen=(save.shortsSeen||0)|(1<<which)}
  writeSave();
 }
 const story=shorts[which];
 film={which,story,after,last:time(),elapsed:0,next:0,beat:0};
 $('dialogue').hidden=true;
 $('theater').setAttribute('aria-label',story.name);
 world.stageScene(which);
 setCover('movie');changeTrack();world.runFilm(time());
 $('skip').focus({preventScroll:true});
}
function finishFilm(){
 if(!film)return;
 for(const shadow of film.shadows||[])shadow.removeAttribute('transform');
 for(const prop of film.attachments||[])prop.remove();
 const {which,after}=film;film=null;
 $('endCard').hidden=true;$('endCard').replaceChildren();
 delete $('theater').dataset.ending;delete $('story').dataset.finale;
 $('dialogue').hidden=true;
 $('farProps').replaceChildren();$('nearProps').replaceChildren();
 for(const id of ['biscuit','pepper']){
  $(id).removeAttribute('transform');$(id).removeAttribute('class');
 }
 if(after==='victory'||after==='resume'){
  if(which===world.ending)save[world.pending]=false;
  if(which===world.ending+1){save.celebrated=true;save.bonusPending=false}
  writeSave();
  const following=nextEnding();
  if(following){startFilm(following,after);return}
 }
 theme=floor(level/6);document.body.dataset.world=theme;
 setCover('game');changeTrack();entered=time();resize();
 if(after==='shorts')showShorts();
 else if(after==='victory')completion();
 else board.focus({preventScroll:true});
}
$('skip').onclick=finishFilm;
