const content=$('content'),veil=$('veil');
function flash(id){
 const b=$(id);b.classList.add('press');setTimeout(()=>b.classList.remove('press'),140);
}
const winLines=[
 'Biscuit has eaten the evidence. Except for the dirt.',
 'One rock. Two ears. A very silly hat.',
 'The rock got a head start. The hay never stood a chance.',
 'Express delivery, straight to the cheeks.',
 'Pepper did the digging. Biscuit took care of the paperwork. He ate it.'
];
function recordClear(steps){
 save.best[level]=Math.min(save.best[level]||Infinity,steps);
 save.stage=Math.min(level+1,levels.length-1);save.moves=[];writeSave();
}
function visitStage(n){
 dismiss();loadStage(n);
 if(n===levels.length-1&&!save.metPepper)startFilm(0);
}
function guide(){
 const rows=[
  [pigs[0].open[0],'Move with arrows or WASD, tap a tile, or swipe.'],
  [carrot,'Eat every hay bale and ring first. Either pig can take the carrot.'],
  [soilTiles[1],'Walk into soil to dig. The purple stone walls stay put.'],
  [boulder,'Push sideways into empty space. Rocks drop after each step. Pigs and snacks are safe supports.'],
  [rockPair,'A stacked rock rolls off if the side and diagonal below are empty. Left wins a tie.'],
  [passage,'Enter either glowing tunnel to pop out of its twin.'],
  [pigs[1].open[0],'Space or tap your friend to switch for free. The heart marks your pig.']
 ];
 modal('help','How to play',rows.map(()=>'<div class="keyline"><canvas></canvas><div></div></div>').join('')+
  '<div class="keyline">'+meritStar()+'<div>3 stars for the fewest moves, 2 for up to 4 extra, 1 for any other finish.</div></div>'+
  '<div class="smallnote">Z &nbsp; Undo &nbsp; · &nbsp; R &nbsp; Restart &nbsp; · &nbsp; H &nbsp; Hint</div>'+button('return','Back','gold'));
 content.querySelectorAll('canvas').forEach((c,i)=>{put(c,rows[i][0]);c.nextElementSibling.textContent=rows[i][1]});
 $('return').onclick=pauseMenu;
}
const rockPair=paint(40,40,()=>{stamp(boulder,10,0,20,20);stamp(boulder,10,20,20,20)});
function credits(){
 modal('credits','The Burrows','<p>Starring Biscuit and Pepper</p><div class="tag">Glowcap Grotto</div>'+
  '<p>Five puzzle prototype</p><div class="tag">Original soundtrack</div><p>'+tunes[0]+'</p>'+
  '<div class="smallnote">Instruments from GeneralUser GS by S. Christian Collins. Type set in Lilita One and Fredoka.</div>'+button('return','Back','gold'));
 $('return').onclick=pauseMenu;
}
function closeMenu(){
 if(mode==='complete')return;
 if(mode==='mapWin'||mode==='creditsWin')completion(false);
 else if(mode==='help'||mode==='credits'||mode==='shorts')pauseMenu();
 else dismiss();
}
