const tunes=['Root Vegetable Rag'],sources=['@@SONG0'];
let mixer=null,bgm,fxBus,noiseData,songNow=-1,record=null,started=false;
function currentSong(){return 0}

// Short sounds are tied to the visible action, not to the total length of
// the turn. Cancelling a fall with Undo therefore cancels its landing too.
function burrowSound(kind,n=1){
 if(!mixer||save.muted||!save.fx)return;
 switch(kind){
  case 'dig':
   for(let i=0;i<3;i++){
    shush(760+i*520,.15-i*.024,.125,i*.049);
    tone(230+49*i,84,.062,.088,i*.047,'triangle');
   }
   break;
  case 'roll':case 'push':
   shush(320,.19,.26);
   for(let i=0;i<4;i++)tone(115+(i%2)*36,65,.096,.095,i*.036,'triangle');
   break;
  case 'fall':tone(448,131,.054,.13*Math.sqrt(n));break;
  case 'land':
   tone(147,48,.21,.21,0,'triangle');shush(295,.2,.2);
   tone(220,103,.072,.099,.073);shush(2800,.043,.08,.092);
   break;
 }
}
