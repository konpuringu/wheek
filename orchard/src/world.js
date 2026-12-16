const info={
 id:'orchard',name:'The Frosty Orchard',requires:'burrows',saveKey:'wheek-orchard-v1',
 costumes:[scarf(false),scarf(true)],perfectTitle:'Perfect glide!',clearTitle:'Orchard clear!',
 worlds:['Pippin Pond','Lantern Village','Aurora Ridge'],pigs:winterPigs,singleSwipe:true,
 intros:{5:0,7:1,10:2,13:3,16:4},pending:'orchardEnding',
 faceStart:s=>s.p%W>W/2?-1:1,
 upgrade(data){
  if(data.edition===18)return;
  // The six-stage preview ended with the snowpig. Keep its gallery entry
  // and the first six scores, but reserve the medal ceremony for 54 stars.
  const completed=data.best[5]>0 && !data.moves.length && data.stage===5;
  if(completed)data.stage=6;
  data.reached=(data.reached||data.shortsSeen||0)&3;
  data.shortsSeen=data.reached;
  data.orchardEnding=false;data.celebrated=false;data.bonusPending=false;
  data.edition=18;
 }
};
