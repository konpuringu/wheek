const winLines=[
 'Biscuit discovered fast food.',
 'Two snacks in one glide. A new personal best!',
 'One snow angel, four little paw prints.',
 'Biscuit checked. It’s definitely snow.',
 'Pepper would like a turn without the boop.',
 'Back to the orchard for seconds?'
];
function guide(){
 const rows=[
  [winterPigs[0].open[0],'Use arrows or WASD, swipe or tap a tile. Tap your pig for a happy hop.'],
  [iceTile,'One glide costs one move. Cross blue ice until you reach snow, a tree or a friend.'],
  [powder,'Snowflake patches stop you. Choose a new direction each time you stop.'],
  [carrot,'Eat every hay bale and ring on the way. Take the carrot last.'],
  [snowball,'Nudge a nearby ball. It rolls until snow or an obstacle. Snacks block it too.'],
  [winterPigs[1].open[0],'Switch for free with Space or a tap. The heart marks the active pig.']
 ];
 modal('help','How to play',rows.map(([,text])=>'<div class="keyline"><canvas></canvas><div>'+text+'</div></div>').join('')+'<div class="keyline">'+meritStar()+'<div>3 stars for the fewest moves, 2 for up to '+allowance+' extra, 1 for any other finish.</div></div><div class="smallnote">Z &nbsp; Undo &nbsp; · &nbsp; R &nbsp; Restart &nbsp; · &nbsp; H &nbsp; Hint</div>'+button('return','Back','gold'));
 content.querySelectorAll('canvas').forEach((c,i)=>put(c,rows[i][0]));$('return').onclick=pauseMenu
}
function credits(){
 modal('credits','The Frosty Orchard','<p>Starring Biscuit and Pepper<br>as two very hungry ice skaters</p><div class="tag">Original soundtrack</div><p>Mittens for Two<br><small>Orchard waltz</small></p><p>One More Lap<br><small>Final bow</small></p><p>The Golden Crunch<br><small>Medal ceremony</small></p><div class="smallnote">Instruments from GeneralUser GS by S. Christian Collins. Type set in Lilita One and Fredoka.</div>'+button('return','Back','gold'));
 portrait(true);$('return').onclick=pauseMenu
}
