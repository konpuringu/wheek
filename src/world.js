const info={
 id:'picnic',name:'The Picnic',saveKey:'wheek-v1',
 perfectTitle:'Perfect picnic!',
 worlds:['Clover Creek','Maple Hollow','Moonberry Lake'],
 intros:{7:1,13:2},pending:'lastPicnic',
 faceStart:()=>1,
 upgrade(data){
  // The old game set intro while still on the previous victory screen.
  if(!Number.isInteger(data.reached)){
   for(const [stage,index] of [[6,1],[12,2]]){
    if(data.stage===stage&&data.intro!==stage)data.shortsSeen=(data.shortsSeen||0)|(1<<index);
   }
  }
 }
};
