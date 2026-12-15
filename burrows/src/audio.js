const tunes=['Root Vegetable Rag','Bumblebee Waltz','Water Sky','Room for Two','Make a Wheek'];
const sources=['@@SONG0','@@SONG1','@@SONG2','@@SONG3','@@SONG4'];
let mixer=null,bgm,fxBus,noiseData,songNow=-1,record=null,started=false;
function currentSong(){return film?.which>=4?film.which-1:film?film.story.world:theme}

// Short sounds are tied to the visible action, not to the total length of
// the turn. Cancelling a fall with Undo therefore cancels its landing too.
function burrowSound(kind,n=1){
 if(!mixer||save.muted||!save.fx)return;
 switch(kind){
  case 'sink':
   tone(460,92,.14,.17,0,'sine');tone(252,700,.082,.11,.12);shush(1000,.09,.14);
   break;
  case 'gate':
   [72,76,79,84].forEach((v,i)=>chime(v,i*.062,.108));break;
  case 'rise':case 'lower':
   (kind==='rise'?[65,69,72,77]:[77,72,69,65]).forEach((v,i)=>chime(v,i*.045,.105));
   shush(kind==='rise'?3600:1200,.075,.34);break;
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
  case 'lift':tone(131,538,.054,.13*Math.sqrt(n));break;
  case 'fall':tone(448,131,.054,.13*Math.sqrt(n));break;
  case 'land':
   tone(147,48,.21,.21,0,'triangle');shush(295,.2,.2);
   tone(220,103,.072,.099,.073);shush(2800,.043,.08,.092);
   break;
 }
}
