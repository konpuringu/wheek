const tunes=['Mittens for Two','The Cider Bell','A Pocket of Sky','One More Lap','Half for You','The Golden Crunch'];
function currentSong(){return film?.story.track??film?.story.area??theme}
function iceSound(which,ms=0){
 if(!mixer||save.muted||!save.fx)return;
 if(which==='wind'){
  shush(2400,.105,.21);
  tone(652,1220,.048,.19,.014,'sine',.042);
  tone(914,1520,.022,.16,.078);
 }else if(which==='star'){
  shush(3080,.10,.24);
  [83,86,90].forEach((n,i)=>chime(n,i*.066,.108-i*.018));
 }else if(which==='step'){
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
