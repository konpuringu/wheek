let mixer=null,bgm,fxBus,noiseData,songNow=-1,record=null,started=false;
let playingWorld=null;
function unlock(){
 started=true;
 if(save.muted||!window.AudioContext)return;
 if(!mixer){
  mixer=new AudioContext();
  bgm=mixer.createGain();bgm.connect(mixer.destination);
  fxBus=mixer.createGain();fxBus.connect(mixer.destination);
  noiseData=mixer.createBuffer(1,mixer.sampleRate,mixer.sampleRate);
  const f=noiseData.getChannelData(0);for(let i=0;i<f.length;i++)f[i]=Math.random()*2-1;
  levelsAudio();
 }
 if(mixer.state==='suspended')mixer.resume().catch(()=>{});
 if(songNow!==currentSong()||playingWorld!==world)changeTrack()
}
function levelsAudio(){
 if(!mixer)return;
 const t=mixer.currentTime;
 bgm.gain.setTargetAtTime(save.muted?0:save.music*(mode==='game'?.67:film?.which>2?.61:.39),t,.07);
 fxBus.gain.setTargetAtTime(save.muted?0:save.fx*.62,t,.02);
}
async function changeTrack(){
 if(!mixer)return;
 levelsAudio();
 if(songNow===currentSong()&&playingWorld===world)return;
 const owner=playingWorld=world;
 const track=songNow=currentSong();
 if(record){
  let {bus,src}=record;const t=mixer.currentTime;
  bus.gain.setTargetAtTime(0,t,.22);src.stop(t+1.3);record=null;
 }
 try{
  let url=sources[track];
  const raw=url.startsWith('data:')?Uint8Array.from(atob(url.slice(url.indexOf(',')+1)),c=>c.charCodeAt(0)).buffer:await (await fetch(url)).arrayBuffer();
  const buffer=await mixer.decodeAudioData(raw);
  if(owner!==playingWorld||track!==songNow||record)return;
  const src=mixer.createBufferSource(),bus=mixer.createGain();
  src.buffer=buffer;src.loop=track<owner.worlds.length;bus.gain.value=0;
  src.connect(bus);bus.connect(bgm);
  bus.gain.setTargetAtTime(1,mixer.currentTime,.24);src.start();
  record={src,bus}
 }catch(e){if(playingWorld===owner&&songNow===track)songNow=-1;console.warn('Music unavailable',e)}
}
function tone(freq,end,vel,length,delay=0,wave='sine',attack=.01){
 const g=mixer.createGain(),o=mixer.createOscillator(),t=mixer.currentTime+delay;
 o.type=wave;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+length);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vel,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+length);
 o.connect(g);g.connect(fxBus);o.start(t);o.stop(t+length+.01)
}
function shush(freq,vel,length,delay=0){
 let src=mixer.createBufferSource(),g=mixer.createGain(),b=mixer.createBiquadFilter(),t=mixer.currentTime+delay;
 src.buffer=noiseData;b.type='bandpass';b.frequency.value=freq;b.Q.value=.9;
 g.gain.setValueAtTime(vel,t);g.gain.exponentialRampToValueAtTime(.0001,t+length);
 src.connect(b);b.connect(g);g.connect(fxBus);src.start(t,Math.random()*.5);src.stop(t+length+.01);
}
function chime(n,delay=0,vel=.19){
 let pitch=440*2**((n-69)/12);
 tone(pitch,pitch,vel,.48,delay);tone(pitch*2.01,pitch*2.01,vel*.28,.23,delay);
}
function wheek(delay,pepper=s.turn){
 let freq=pepper?930:1170;
 for(let j=0;j<2;j++){
  let t=delay+j*.131,p=freq*(.96+.12*j);
  tone(p*.66,p*1.36,.067,.124,t,'sine',.054);
  tone(p*1.32,p*2.72,.011,.113,t,'sine',.048);
  tone(p*1.02,p*.87,.036,.08,t+.063);
 }
}
function soundFX(which,n=0){
 if(!mixer||save.muted||!save.fx)return;
 switch(which){
  case 'step':tone(153+(n%2)*29,66,.062,.089);shush(710,.023,.08);break;
  case 'bump':tone(206,94,.145,.14,0,'triangle');tone(92,150,.1,.14,.064);break;
  case 'push':shush(450,.13,.27);tone(135,75,.13,.135,0,'triangle');tone(180,86,.081,.11,.09);break;
  case 'splash':shush(1500,.12,.4,.09);[440,320,590,700].forEach((f,i)=>tone(f,f*1.7,.1,.13,.08+i*.05));break;
  case 'warp':tone(640,140,.13,.18);tone(220,970,.148,.23,.12);break;
  case 'switch':chime(71,.04);chime(78,.14,.1);break;
  case 'swap':tone(290,540,.11,.17);wheek(.05);break;
  case 'undo':tone(561,235,.13,.17);break;
  case 'restart':chime(74);chime(71,.066);chime(67,.134);break;
  case 'hint':chime(83);chime(86,.073);break;
  case 'pet':wheek(.032);break;
  case 'ring':case 'hay':
   for(let i=0;i<4;i++)shush(1400+Math.random()*2200,.13,.092,.09+.088*i);
   chime(which==='ring'?79:74,.07);chime(which==='ring'?86:81,.19);if((motion?.ate??s.ate)===l.total)wheek(.31);break;
  case 'finish':
   levelsAudio();wheek(.15);[67,71,74,79,78,81,86].forEach((m,i)=>chime(m,[.14,.22,.3,.38,.59,.68,.79][i],.23));break;
  default:tone(430,675,.105,.089)
 }
}
function audioIcon(){
 $('sound').innerHTML=icon(save.muted?'mute':'sound');
 $('sound').title=save.muted?'Enable sound':'Mute sound';
 $('sound').setAttribute('aria-label',$('sound').title);
 $('frontSound').innerHTML=$('sound').innerHTML;
 $('frontSound').title=$('sound').title;
 $('frontSound').setAttribute('aria-label',$('sound').title)
}
// The title has one mute button for the whole game. Keep the two music
// and effects sliders independent and never replace the other checkpoint.
function setMuted(value){
 save.muted=value;
 try{localStorage.setItem('wheek-muted',value?'1':'0')}catch{}
 for(const w of adventures)w.save.muted=value;
}
function toggleMute(){
 setMuted(!save.muted);
 if(!save.muted){if(!save.fx&&!save.music){save.fx=.72;save.music=.65}unlock()}
 levelsAudio();soundFX('ui');audioIcon();writeSave()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){clearInput();mixer?.suspend().catch(()=>{})}
 else if(started)unlock()
});
