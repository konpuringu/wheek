const tunes=['Mittens for Two','One More Lap','The Golden Crunch'];
function currentSong(){return film?.which||0}
function iceSound(which,ms=0){
 if(!mixer||save.muted||!save.fx)return;
 if(which==='step'){
  shush(1780,.105,.105);tone(214,109,.065,.088);
 }else if(which==='skate'){
  const dur=ms/1000;
  shush(3100,.11,dur);shush(1650,.061,dur*.64,dur*.21);
  tone(520,890,.026,dur*.78,.035,'sine',.069);
 }else if(which==='roll'){
  shush(890,.18,ms/1000);
  for(let i=0;i<ms/100;i++)tone(i%2?152:167,83,.055,.13,i*.093,'triangle');
 }else if(which==='stop'){
  shush(1480,.112,.124);tone(320,157,.048,.096);
 }
}
