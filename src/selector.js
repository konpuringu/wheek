const choices=$('choices');
function worldButton(w){
 const open=available(w),count=cleared(w);
 const stars=w.goals.reduce((total,g,i)=>total+score(w.save.best[i],g),0);
 const prior=adventures.find(p=>p.id===w.requires);
 const playing=w.save.stage||w.save.moves.length||count;
 const action=playing?'Continue':'Play';
 const label=open?action+' '+w.name+' · Stage '+(w.save.stage+1)+' · '+count+' of '+w.levels.length+' carrots · '+stars+' of '+w.starMax+' stars':
  w.name+' locked. Finish all '+prior.levels.length+' stages of '+prior.name+'.';
 const progress=open?`<span class="tally"><svg viewBox="-48 -56 96 100" aria-hidden="true"><use href="#palCarrot" transform="translate(-5 9) rotate(40)"/></svg>${count}/${w.levels.length}${meritStar()}${stars}/${w.starMax}</span>`:
  `<span class="condition">Clear all ${prior.levels.length} ${prior.name.replace(/^The /,'')} stages</span>`;
 const go=open?'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4Q5 -.3 9 2L21 10Q24 12 21 14L9 22Q5 24 5 20Z"/></svg>':icon('lock');
 const b=document.createElement('button');
 b.id=w===adventures[0]?'play':'play-'+w.id;b.className='worldChoice';b.dataset.destination=w.id;
 b.disabled=!open;b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML=`<svg class="sticker" viewBox="0 0 120 118" aria-hidden="true">${w.sticker}</svg>
  <span class="worldInfo"><span class="worldName">${w.name}</span>${progress}</span><span class="worldGo">${go}</span>`;
 b.onclick=()=>playGame(w);
 return b;
}
function showTitle(){
 const initial=!choices.childElementCount;
 if(!veil.hidden)dismiss(true);
 clearTimeout(noticeTimer);resetMotion();
 const destination=unlocked||world;
 document.body.dataset.world=0;
 document.body.dataset.adventure='choose';
 for(const css of document.querySelectorAll('style[data-adventure]'))css.media='not all';
 $('actors').innerHTML=castArt();$('wordmark').innerHTML=titleArt();
 choices.replaceChildren(...adventures.map(worldButton));
 sceneryKey='';setCover('title');audioIcon();
 if(!initial){
  const next=choices.children[adventures.indexOf(destination)];
  if(next&&!next.disabled)next.focus({preventScroll:true});
 }
}
function playGame(w){
 if(mode!=='title'||!available(w))return;
 bindWorld(w);
 $('actors').innerHTML=castArt();
 if(w.costume)document.querySelector('#biscuit .bob').insertAdjacentHTML('beforeend',w.costume);
 setCover('game');loadStage(save.stage,save.moves);
 unlock();soundFX('ui');audioIcon();resize();board.focus({preventScroll:true});
 const ending=nextEnding();
 if(ending)startFilm(ending,'resume');
 else intro();
}
function titleKey(e){
 const open=[...choices.querySelectorAll('button:enabled')];
 const index=open.indexOf(document.activeElement);
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
  e.preventDefault();
  const step=e.code==='ArrowLeft'||e.code==='ArrowUp'?-1:1;
  open[(Math.max(0,index)+step+open.length)%open.length].focus({preventScroll:true});
 }else if(['Enter','Space'].includes(e.code)&&document.activeElement!==$('frontSound')){
  e.preventDefault();
  if(!e.repeat)open[Math.max(index,0)].click();
 }
}
bindWorld(adventures[0]);
$('frontSound').onclick=e=>{
 if(e.detail)e.currentTarget.blur();
 toggleMute();
};
