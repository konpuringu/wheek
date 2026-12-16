const winLines=[
 'Biscuit discovered fast food.',
 'Two snacks in one glide. A new personal best!',
 'One snow angel, four little paw prints.',
 'Biscuit checked. It’s definitely snow.',
 'Pepper would like a turn without the boop.',
 'The village bells are ringing. Must be lunchtime!',
 'The wind knows a shortcut to lunch.',
 'Two left feet. Two right feet. One dizzy pig.',
 'Biscuit’s ears make excellent sails.',
 'Special delivery! Someone ate the stamp.',
 'So that’s where the hay went. Check Pepper’s scarf!',
 'The bell rang twice. That means two suppers.',
 'Biscuit wished for seconds.',
 'Pepper saved one wish for dessert.',
 'The snowball got a turn to make a wish!',
 'Two little noses, one very big sky.',
 'That last spin put a curl in the hay.',
 'The whole orchard, right down to the last crumb!'
];
function guide(){
 const rows=[
  [winterPigs[0].open[0],'Use arrows or WASD, swipe or tap along a glide. Tap your pig for a happy hop.'],
  [iceTile,'One tap, one glide. Keep sliding until snow, a wall or a friend stops you.'],
  [powder,'Snowflakes stop you. Pick a new direction each time you stop.'],
  [carrot,'Eat every hay bale and ring on the way. Take the carrot last.'],
  [snowball,'Nudge a ball to roll it. You take its spot. Snacks stop the ball too.'],
  [winterPigs[1].open[0],'Switch for free with Space or a tap. The heart marks the active pig.']
 ];
 if(level>=6||save.best[5])rows.push([gusts[1],'Arrows turn pigs and balls. Go against the wind to stop just before the arrow.']);
 if(level>=12||save.best[11])rows.push([starSnow,'Star snow stops a pig or ball once, then turns to ice. Undo brings it back.']);
 modal('help','How to play',rows.map(([,text])=>'<div class="keyline"><canvas></canvas><div>'+text+'</div></div>').join('')+
  '<div class="keyline">'+meritStar()+'<div>3 stars for the fewest moves, 2 for up to '+allowance+' extra, 1 for any other finish. All '+starMax+' stars unlock a bonus cartoon!</div></div>'+
  '<div class="smallnote">Z &nbsp; Undo &nbsp; · &nbsp; R &nbsp; Restart &nbsp; · &nbsp; H &nbsp; Hint</div>'+button('return','Back','gold'));
 content.querySelectorAll('canvas').forEach((c,i)=>put(c,rows[i][0]));$('return').onclick=pauseMenu
}
function credits(){
 const scenes=[...worlds,'Snowpig interlude','Finale','Medal ceremony'];
 modal('credits','The Frosty Orchard','<p>Starring Biscuit and Pepper<br>as two very hungry ice skaters</p><div class="tag">Original soundtrack</div>'+
  '<div class="scoreList">'+tunes.map((name,i)=>'<div><small>'+scenes[i]+'</small><br>'+name+'</div>').join('')+'</div>'+
  '<div class="smallnote">Instruments from GeneralUser GS by S. Christian Collins. Type set in Lilita One and Fredoka.</div>'+button('return','Back','gold'));
 portrait(true);$('return').onclick=pauseMenu
}
