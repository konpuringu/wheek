const content=$('content'),veil=$('veil');
function flash(id){
 const b=$(id);b.classList.add('press');setTimeout(()=>b.classList.remove('press'),140);
}
const winLines=[
 'Biscuit has eaten the evidence. Except for the dirt.',
 'One rock. Two ears. A very silly hat.',
 'The rock got a head start. The hay never stood a chance.',
 'Express delivery, straight to the cheeks.',
 'Pepper did the digging. Biscuit took care of the paperwork. He ate it.',
 'The crumbs led straight to Biscuit. Again.',
 'A hole in one! A carrot in one bite!',
 'Biscuit would like to try rolling downhill, too.',
 'Two pots, no spoons. A very sticky situation.',
 'Pepper offered a high five. Biscuit offered a high four.',
 'A shortcut to lunch is a very long way round.',
 'The queen has granted you a royal second helping.',
 'That was the first time Biscuit ever looked up to a rock.',
 'Gravity went home for a little lie down.',
 'Even upside down, the carrot goes in the same end.',
 'One small step for Pepper. One giant chew for Biscuit.',
 'Biscuit has put a ring into orbit. Around a tooth.',
 'They split the last carrot right down the middle. More or less.'
];
// Keep the two screenings independent. A refresh during either cartoon
// should still let the player see it on Continue.
function nextEnding(){return save.finalPending?4:save.bonusPending?5:0}
function recordClear(steps){
 const perfect=allStars();
 save.best[level]=Math.min(save.best[level]||Infinity,steps);
 encore=!perfect&&allStars();
 save.finalPending=level===levels.length-1;
 save.bonusPending=encore;
 save.stage=Math.min(level+1,levels.length-1);save.moves=[];writeSave();
}
function intro(){
 const which=[4,6,9,12].indexOf(level);
 if(which<0||save.best[level]||past.length||which===0&&save.metPepper||save.shortsSeen&(1<<which))return;
 startFilm(which);
}
function visitStage(n){
 dismiss();loadStage(n);
 intro();
}
function guide(){
 const rows=[
  [pigs[0].open[0],'Move with arrows or WASD, tap a tile, or swipe.'],
  [carrot,'Eat every hay bale and ring first. Either pig can take the carrot.'],
  [soilTiles[1],'Walk into soil to dig. Stone walls stay put.'],
  [boulder,'Push sideways into empty space. Rocks drop after each step. Pigs and snacks are safe supports.'],
  [rockPair,'A rock rolls off a stack if the side and diagonal are free. Left wins a tie.'],
  [passage,'Enter either glowing tunnel to pop out of its twin.'],
  [honeyPot,'Rocks sink in honey pots. Fill them all to open the striped gate. Pigs can cross any pot.'],
  [starPad,'Each step onto a star flips gravity for all rocks. The arrows show which way they fall.'],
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
 modal('credits','The Burrows','<p>Starring Biscuit and Pepper</p>'+
  '<p>18 burrows · 54 stars</p><div class="tag">Original soundtrack</div><p>'+tunes.join('<br>')+'</p>'+
  '<div class="smallnote">Instruments from GeneralUser GS by S. Christian Collins. Type set in Lilita One and Fredoka.</div>'+button('return','Back','gold'));
 $('return').onclick=pauseMenu;
}
function closeMenu(){
 if(mode==='complete')return;
 if(mode==='mapWin'||mode==='creditsWin')completion(false);
 else if(mode==='help'||mode==='credits'||mode==='shorts')pauseMenu();
 else dismiss();
}
