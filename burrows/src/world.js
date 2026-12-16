const info={
 id:'burrows',name:'The Burrows',requires:'picnic',saveKey:'wheek-burrows-v1',
 costumes:[helmet],perfectTitle:'Perfect dig!',
 worlds:['Glowcap Grotto','Honeybell Hollow','Starfall Springs'],
 intros:{5:0,7:1,10:2,13:3},pending:'finalPending',
 faceStart:s=>s.p%W>W/2?-1:1,
 upgrade(data){
  // Keep the original five-stage checkpoint and the old gallery flags.
  if(!data.edition&&data.stage===4&&data.best[4]&&!data.moves.length)data.stage=5;
  data.edition=1;
  if(data.metPepper)data.shortsSeen=(data.shortsSeen||0)|1;
  if(!Number.isInteger(data.reached)&&!data.bonusPending&&
    levels.every((_,i)=>score(data.best[i],this.goals[i])===3))data.celebrated=true;
 }
};
