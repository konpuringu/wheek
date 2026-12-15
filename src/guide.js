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
