const content=$('content'),veil=$('veil');
function flash(id){
 const b=$(id);b.classList.add('press');setTimeout(()=>b.classList.remove('press'),140)
}
const winLines=['Biscuit has discovered a second stomach.','Crumbs in both cheeks. A perfect fit!','Dry paws, full tummy.','A tiny engineer with a very big appetite.','The flowers got a nose boop.','Biscuit is officially too round to swim.','Two pigs, one carrot, zero leftovers.','Pepper would like to speak to the chef.','One wet whisker. Worth it.','That log had excellent acoustics.','The crate did most of the heavy sitting.','Nobody packed a napkin.','A midnight snack before midnight.','Guests of honor at the salad bar.','All that running earned an extra bite.','Two happy squeaks in perfect harmony.','Three crates and a very tidy picnic.','Two last carrots. Zero leftovers.'];
function button(id,label,extra=''){return '<button id="'+id+'" class="control big '+extra+'">'+label+'</button>'}
function modal(name,title,body,closable=true){
 clearInput();mode=name;content.dataset.panel=name;levelsAudio();
 veil.hidden=false;$('screen').inert=true;$('pad').inert=true;
 content.innerHTML='<h2 id="modalTitle">'+title+'</h2>'+body;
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
  let c=canvas(44,42);c.className='hero';put(c,pigs[i].closed[0]);group.append(c)
 }
 content.prepend(group)
}
function pauseMenu(){
 let copy=location.protocol!=='file:'?'<a href="Wheek.html" download="Wheek.html">Save offline copy</a>':'';
 modal('pause','Snack break',goalsLine(level)+
  '<label>Music<input type="range" min="0" max="100" id="music" aria-label="Music volume"></label>'+
  '<label>Effects<input type="range" min="0" max="100" id="fx" aria-label="Effects volume"></label>'+
  '<button class="track" id="soundOpts"></button>'+
  button('resume','Resume','gold')+'<div class="controls">'+button('stages','Stages')+button('help','How to play')+'</div>'+
  '<div class="smallrow links"><div class="primary-links"><button id="shorts">Cutscenes</button><button id="backTitle">Title screen</button></div>'+copy+'<button id="credits">Credits</button></div>');
 portrait(s.q>=0);
 function soundLabel(){
  $('soundOpts').textContent=save.muted?'Sound off · Tap to unmute':'♫  '+tunes[theme];
  for(let k of ['music','fx'])$(k).value=round(save[k]*100)
 }
 soundLabel();
 $('soundOpts').onclick=()=>{toggleMute();soundLabel()};
 for(let k of ['music','fx']){
  $(k).oninput=()=>{save[k]=+$(k).value/100;save.muted=false;unlock();levelsAudio();audioIcon();persist();soundLabel()};
  if(k==='fx')$(k).onchange=()=>soundFX('pet');
 }
 $('shorts').onclick=showShorts;$('backTitle').onclick=showTitle;
 $('resume').onclick=()=>dismiss();$('stages').onclick=stageMenu;$('help').onclick=guide;$('credits').onclick=credits
}
function guide(){
 const rows=[
  [pigs[0].open[0],'Use arrows or WASD, tap a tile, or swipe across the board.'],
  [carrot,'Eat all hay and rings first. Either pig can grab the carrot.'],
  [crate,'Push one crate at a time. Push it into water to make a bridge.'],
  [switches[0][0],'Keep a pig or crate on a switch to open matching gates.'],
  [pigs[1].open[0],'Press Space or tap your friend to switch for free. Look for the heart.'],
  [tunnel,'Walk into a hollow log to pop out of its twin.']
 ];
 modal('help','How to play',rows.map(([item,text])=>'<div class="keyline"><canvas></canvas><div>'+text+'</div></div>').join('')+'<div class="keyline">'+meritStar()+'<div>3 stars for the fewest moves, 2 for up to '+allowance+' extra, 1 for any other finish.</div></div><div class="smallnote">Z &nbsp; Undo &nbsp; · &nbsp; R &nbsp; Restart &nbsp; · &nbsp; H &nbsp; Hint</div>'+button('return','Back','gold'));
 content.querySelectorAll('canvas').forEach((c,i)=>put(c,rows[i][0]));$('return').onclick=pauseMenu
}
function credits(){
 modal('credits','Wheek!','<p>Starring Biscuit and Pepper</p><div class="tag">Original soundtrack</div>'+tunes.map((t,i)=>'<p>'+t+'<br><small>'+[...worlds,'Ending','Bonus ending'][i]+'</small></p>').join('')+'<div class="smallnote">Instruments from GeneralUser GS by S. Christian Collins. Type set in Lilita One and Fredoka.</div>'+button('return','Back','gold'));
 $('return').onclick=pauseMenu
}
function closeMenu(){
 if(mode==='complete')return;
 if(mode==='mapWin'||mode==='creditsWin')completion(false);
 else if(mode==='help'||mode==='credits'||mode==='shorts')pauseMenu();
 else dismiss()
}
