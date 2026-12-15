// The pending final scene and the bonus have independent lifetimes. A player
// can earn both on a single clear, or the last star on an earlier stage.
function nextEnding(){
 if(save.lastPicnic)return 3;
 return !save.celebrated&&allStars()?4:0;
}
function recordClear(steps){
 save.best[level]=Math.min(save.best[level]||Infinity,steps);
 save.stage=Math.min(level+1,levels.length-1);save.moves=[];
 save.intro=level===5||level===11?level+1:0;
 if(level===levels.length-1)save.lastPicnic=true;
 writeSave();
}
