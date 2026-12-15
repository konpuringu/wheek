// Each line also directs both actors. A single visible-time clock controls
// the props, voices and subtitles, so skipping never leaves a timer behind.
let film=null;
const shorts=[
 {name:'The Echo',end:9040,beats:[
  [0,1,'Listen! This cave has an echo.','surprise','talk'],
  [2180,1,'Hello!','squint','beam'],
  [3210,2,'…hello…','surprise',''],
  [4460,0,'Carrots?','talk',''],
  [5750,2,'…carrots…','surprise','squint'],
  [7010,0,'WHERE?!','beam','surprise'],
  [7750,null,'','surprise','stare']
 ]},
 {name:'Emergency Supplies',end:10920,beats:[
  [0,1,'I packed an emergency carrot.','surprise','talk'],
  [2420,0,'We had an emergency.','talk','surprise'],
  [4700,1,'When?','squint','talk'],
  [6040,0,'I heard the bag open.','talk','stare'],
  [7820,1,'Good thing I packed two.','surprise','beam'],
  [8800,null,'','beam','beam'],
  [9390,-1,'','squint','squint'],
  [9940,-1,'','beam','beam']
 ]}
];
const bag=`<g id="bag" stroke="#723925" stroke-width="6" stroke-linejoin="round">
 <path d="M-51 -78L-48 -11Q-47 1 -29 1H37Q51 0 49 -13L47 -77Z" fill="#cb7737"/>
 <path d="M-50 -72L-45 -9L-32 -3H18L12 -79Z" fill="#f5b95b"/>
 <path d="M-52 -79L-34 -91L-9 -79L14 -88L39 -81L47 -89L54 -72Q27 -54 -51 -66Z" fill="#ffdc8b"/>
 <path d="M43 -61L29 -29L43 -14" fill="none" stroke="#a55831" stroke-width="5"/>
 <path d="M-14 -12Q-55 -39 -29 -51Q-20 -53 -14 -45Q-8 -58 4 -51Q21 -40 -14 -12Z" fill="#fa6b57" stroke-width="4"/>
 <path d="M-29 -44l4 -2" stroke="#ffdab1" stroke-linecap="round" stroke-width="4"/>
</g>`;
const echo=`<g id="echo" stroke="#fffad4" stroke-width="8" fill="none" stroke-linecap="round">
 <path d="M-28 -19Q-48 3 -28 21M-44 -38Q-80 0 -44 37M28 -19Q48 3 28 21M44 -38Q80 0 44 37"/>
</g>`;
function showShorts(){
 const unlocked=[true,!!save.best[levels.length-1]];
 modal('shorts','Cutscenes',shorts.map((f,i)=>button('story'+i,'<span class="sceneName">'+
  (unlocked[i]?f.name:icon('lock')+'Finish the grotto')+'</span>','filmBtn')).join('')+button('return','Back','gold'));
 portrait(true);
 shorts.forEach((_,i)=>{
  $('story'+i).disabled=!unlocked[i];
  $('story'+i).onclick=()=>startFilm(i,'shorts');
 });
 $('return').onclick=pauseMenu;
}
function startFilm(which,after='game'){
 if(after==='shorts')dismiss(true);
 const story=shorts[which];
 film={which,after,story,last:time(),elapsed:0,next:0};
 $('theater').setAttribute('aria-label',story.name);
 $('dialogue').hidden=true;
 $('nearProps').innerHTML=which?'<use href="#palCarrot" id="spare"/>'+bag:echo;
 setCover('movie');runFilm(time());$('skip').focus({preventScroll:true});
}
function finishFilm(){
 if(!film)return;
 const {which,after}=film;film=null;
 if(!which&&after==='game'){save.metPepper=true;writeSave()}
 for(const id of ['biscuit','pepper']){
  $(id).removeAttribute('transform');$(id).removeAttribute('class');
 }
 $('nearProps').replaceChildren();$('dialogue').hidden=true;
 setCover('game');entered=time();resize();
 if(after==='shorts')showShorts();
 else if(after==='victory')completion();
 else board.focus({preventScroll:true});
}
$('skip').onclick=finishFilm;
function cue([start,who,words,a,b]){
 film.beat=start;film.who=who;
 if(who!==null)$('dialogue').hidden=who<0;
 if(words){
  $('speaker').textContent=names[who]||'Echo';$('line').textContent=words;$('dialogue').dataset.cast=who;
  $('dialogue').classList.remove('fresh');void $('dialogue').offsetWidth;$('dialogue').classList.add('fresh');
 }
 $('biscuit').setAttribute('class',a);$('pepper').setAttribute('class',b);
 if(!mixer||save.muted||!save.fx)return;
 if(who===2){
  for(let j=0;j<3;j++){
   const pitch=start===3210?785:994;
   tone(pitch*.83,pitch*1.42,.055/(j+1),.21,.16*j,'sine',.054);
  }
 }else if(words)wheek(0,who);
 if(film.which===1&&(start===0||start===7820)){
  shush(1270,.15,.36);shush(1700,.12,.26,.14);
 }
 if(start===7010){wheek(.16);tone(307,1080,.11,.4)}
 if(start===8800){chime(88,0,.1);chime(92,.07,.08)}
 if(start===9390)for(let i=0;i<5;i++)shush(1750+190*i,.17,.15,i*.077);
 if(start===9940){wheek(0,false);wheek(.12,true)}
}
function runFilm(t){
 if(!document.hidden)film.elapsed+=Math.max(0,Math.min(t-film.last,120));
 film.last=t;
 const {elapsed,story,which}=film;
 if(elapsed>=story.end){finishFilm();return}
 while(film.next<story.beats.length&&story.beats[film.next][0]<=elapsed)cue(story.beats[film.next++]);
 const progress=(at,ms)=>reduce.matches?+(elapsed>=at):float01((elapsed-at)/ms);
 const hop=(at,ms)=>sin(pi*progress(at,ms));
 for(const [idx,id] of ['biscuit','pepper'].entries()){
  const talk=film.who===idx||film.beat===9940?hop(film.beat,380):0;
  const leap=which?0:idx?hop(7090,390)*31:hop(7010,710)*100;
  const chew=which&&film.beat===9390&&!reduce.matches?sin(elapsed*.046)*5:0;
  $(id).setAttribute('transform',`translate(0 ${-20*talk-leap+chew}) rotate(${-3*talk-leap*.065} 160 210)`);
 }
 if(which){
  const toss=progress(7820,950),bite=progress(9230,560);
  const shake=(hop(80,910)+hop(7640,670))*sin(elapsed*.029);
  $('bag').setAttribute('transform',`translate(531 266) rotate(${10*shake+7*toss}) scale(.84)`);
  $('spare').setAttribute('transform',`translate(${531-85*toss} ${230-53*toss-188*sin(pi*toss)}) rotate(${-52+142*toss}) scale(${(1-bite)*toss*1.5})`);
 }else{
  const f=film.who===2?float01((elapsed-film.beat)/1190):0;
  $('echo').setAttribute('opacity',sin(pi*f));
  $('echo').setAttribute('transform',`translate(446 -72) scale(${reduce.matches?1:.55+f})`);
 }
}
