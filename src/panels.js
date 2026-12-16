function button(id,label,extra=''){return '<button id="'+id+'" class="control big '+extra+'">'+label+'</button>'}
function modal(name,title,body,closable=true){
 clearInput();mode=name;content.dataset.panel=name;levelsAudio();
 veil.hidden=false;$('screen').inert=true;$('pad').inert=true;
 content.innerHTML='<h2 id="modalTitle">'+title+'</h2>'+body;
 $('window').scrollTop=0;
 $('close').hidden=!closable;
 (content.querySelector('.gold:not(:disabled)')||content.querySelector('button:not(:disabled)')||$('close')).focus({preventScroll:true});
}
function dismiss(quiet=false){
 if(!quiet)soundFX('ui');
 veil.hidden=true;$('screen').inert=false;$('pad').inert=false;
 mode='game';levelsAudio();clearInput();board.focus({preventScroll:true})
}
function portrait(pair=false){
 const group=document.createElement('div');group.className='pair';
 for(let i=0;i<(pair?2:1);i++){
  let c=canvas(44,42);c.className='hero';put(c,(world.pigs||pigs)[i].closed[0]);group.append(c)
 }
 content.prepend(group)
}
function pauseMenu(){
 let copy=location.protocol!=='file:'?'<a href="Wheek.html" download="Wheek.html">Save offline copy</a>':'';
 const choices=['System','Full','Reduced'].map(label=>
  '<label><input type="radio" name="motion" value="'+label.toLowerCase()+'"><span>'+label+'</span></label>').join('');
 modal('pause','Snack break',goalsLine(level)+
  '<label>Music<input type="range" min="0" max="100" id="music" aria-label="Music volume"></label>'+
  '<label>Effects<input type="range" min="0" max="100" id="fx" aria-label="Effects volume"></label>'+
  '<button class="track" id="soundOpts"></button>'+
  '<div id="motionSetting" role="radiogroup" aria-labelledby="motionLabel"><span id="motionLabel">Motion</span><div>'+choices+'</div></div>'+
  button('resume','Resume','gold')+'<div class="controls">'+button('stages','Stages')+button('help','How to play')+'</div>'+
  '<div class="smallrow links"><div class="primary-links"><button id="shorts">Cutscenes</button><button id="backTitle">Title screen</button></div>'+copy+'<button id="credits">Credits</button></div>');
 portrait(s.q>=0);
 function soundLabel(){
  $('soundOpts').textContent=save.muted?'Sound off · Tap to unmute':'♫  '+tunes[theme];
  for(let k of ['music','fx'])$(k).value=round(save[k]*100)
 }
 soundLabel();
 for(const option of $('motionSetting').querySelectorAll('input')){
  option.checked=option.value===motionChoice;
  option.onchange=()=>chooseMotion(option.value);
 }
 $('soundOpts').onclick=()=>{toggleMute();soundLabel()};
 for(let k of ['music','fx']){
  $(k).oninput=()=>{save[k]=+$(k).value/100;setMuted(false);unlock();levelsAudio();audioIcon();writeSave();soundLabel()};
  if(k==='fx')$(k).onchange=()=>soundFX('pet');
 }
 $('shorts').onclick=showShorts;$('backTitle').onclick=showTitle;
 $('resume').onclick=()=>dismiss();$('stages').onclick=stageMenu;$('help').onclick=guide;$('credits').onclick=credits
}
function closeMenu(){
 if(mode==='complete')return;
 if(mode==='mapWin'||mode==='creditsWin')completion(false);
 else if(mode==='help'||mode==='credits'||mode==='shorts')pauseMenu();
 else dismiss()
}
