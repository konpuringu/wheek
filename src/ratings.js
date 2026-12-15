// A world opens as soon as every stage in the preceding world has a
// valid finish. Earning the last star only affects that world's encore.
let unlocked=null;
function nextEnding(){
 if(save[world.pending])return world.ending;
 return save.bonusPending||!save.celebrated&&allStars()?world.ending+1:0;
}
function recordClear(steps){
 const perfect=allStars();
 const next=adventures.find(w=>w.requires===world.id&&!available(w));
 save.best[level]=Math.min(save.best[level]||Infinity,steps);
 unlocked=next&&available(next)?next:null;
 encore=!perfect&&allStars();
 save.stage=Math.min(level+1,levels.length-1);save.moves=[];
 save[world.pending]=level===levels.length-1;
 save.bonusPending=encore;
 if(world.intros[save.stage+1]!=null)save.intro=save.stage;
 else save.intro=0;
 writeSave();
}
