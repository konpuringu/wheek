// Short, silent-readable scenes. Each beat cues a line, two expressions and a sound.
// Time advances only while the page is visible. Skipping has no queued timers.
let film=null;
const shorts=[
 null,
 {name:'Undercover',end:8480,beats:[
  [0,-1,'','squint','surprise','rustle'],
  [980,1,'Biscuit? Is that you?','squint','talk','ask'],
  [2660,0,'Nope. Just a leaf.','talk','','reply'],
  [4430,1,'More carrots for me, then!','surprise','beam','ask'],
  [6230,0,'LEAVES EAT CARROTS!','beam','surprise','jump'],
  [7050,null,'','beam','stare','crunch']
 ]},
 {name:'Wish Upon a Snack',end:7660,beats:[
  [0,-1,'','','surprise','star'],
  [370,1,'Quick, make a wish!','surprise','talk','ask'],
  [1900,-1,'','squint',''],
  [2470,null,'','beam','surprise','shower'],
  [3440,1,'How many carrots did you wish for?','beam','talk','ask'],
  [5680,0,'Yes.','talk','stare','reply'],
  [6320,null,'','beam','stare','plop']
  ]},
 {name:'The Last Carrot',end:12100,beats:[
  [0,-1,'','','beam'],
  [550,1,'I saved you the last carrot.','surprise','talk','ask'],
  [3100,0,'But I saved YOU the last carrot!','talk','surprise','reply'],
  [5680,1,'Two last carrots?','beam','talk','ask'],
  [7540,2,'Cheers!','beam','beam','toast'],
  [8210,null,'','squint','squint','crunch'],
  [8950,-1,'','beam','beam','duet']
 ]},
 {name:'A Very Grand Wheek',end:11050,beats:[
  [0,-1,'','surprise','beam'],
  [490,1,'We got all 54 stars!','beam','talk','ask'],
  [2750,1,'Speech! Speech!','surprise','beam','call'],
  [4600,0,'Wheek.','talk','stare','tiny'],
  [5520,1,'A little longer?','surprise','talk','ask'],
  [7330,2,'WHEEEEEEEEK!','beam','beam','party'],
  [9040,-1,'','beam','beam','duet']
 ]}
];
const maple=`<g id="maple" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-2 -75Q-58 -144 -49 -155" fill="none" stroke="#78351e" stroke-width="13"/>
 <path fill="#e45220" stroke="#753024" stroke-width="7" d="M0 -94Q31 -121 57 -117L53 -91L118 -102L103 -68L142 -54L104 -25Q95 -17 120 -17L139 -19L137 13L183 21Q159 51 125 64L142 81Q99 94 55 72Q34 63 44 88L61 102L30 105L0 136L-34 102L-58 108L-43 75Q-39 66 -53 75Q-97 96 -147 83L-123 62L-180 22L-134 14L-150 -17L-110 -17Q-88 -19 -111 -33L-145 -54L-103 -63L-119 -104L-51 -90L-60 -117Q-27 -114 0 -94Z"/>
 <path fill="#ff8a21" d="M-2 -82Q22 -104 46 -108L44 -82L106 -94L94 -62L123 -54L87 -22Q83 -8 115 -9L126 -10L127 18L162 27L103 67L41 48L15 91L-15 96L-30 55L-105 64L-159 26L-123 21L-133 -9L-81 -14L-123 -49L-95 -59L-105 -93L-40 -79L-47 -105Z"/>
 <path d="M-3 -92Q8 -45 0 105M0 -29L-85 -69M2 -27L83 -70M1 -16L-7 14L-119 34M1 10L119 35" fill="none" stroke="#c5431e" stroke-width="8"/>
 <path d="M-88 1L-65 -3M68 -60L86 -80" stroke="#ffc352" stroke-width="9"/>
</g>`;
const shooting=`<g id="shooting">
 <path d="M0 0Q125 -105 349 -119Q155 -101 7 13" fill="#fff9ad" opacity=".79"/>
 <path d="M-16 2Q105 -71 262 -86" stroke="#fffef4" stroke-width="5" stroke-linecap="round" fill="none"/>
 <path d="M0 -37L11 -11L41 -8L17 11L26 39L0 22L-27 39L-18 10L-41 -9L-11 -11Z" fill="#fff589" stroke="#fffdea" stroke-width="5" stroke-linejoin="round"/>
</g>`;
function filmSound(tag){
 if(!mixer||save.muted||!save.fx)return;
 if(tag==='ask')wheek(0,true);
 if(tag==='reply')wheek(0,false);
 if(tag==='rustle'){shush(1750,.13,.63);shush(1360,.15,.39,.22)}
 if(tag==='jump'){tone(260,1100,.17,.38);wheek(.05,false);shush(1830,.08,.35)}
 if(tag==='crunch')for(let i=0;i<4;i++)shush(2000,.14,.104,.076*i);
 if(tag==='star')[79,83,86,90,91].forEach((x,i)=>chime(x,.072*i,.11));
 if(tag==='shower'){chime(88);chime(84,.1)}
 if(tag==='toast'){chime(88,.10,.15);chime(95,.17,.09)}
 if(tag==='duet'){wheek(.05,true);wheek(.12,false)}
 if(tag==='call'){wheek(0,true);wheek(.38,true)}
 if(tag==='tiny')tone(1020,1680,.083,.116,.04,'sine',.043);
 if(tag==='party'){shush(2610,.12,.32);wheek(.04,false);wheek(.23,true);wheek(.47,false);chime(86,.65,.09)}
 if(tag==='plop'){tone(400,90,.155,.23);tone(340,200,.072,.17,.11)}
}
function showShorts(){
 const open=[false,true,true,!!save.best[levels.length-1],allStars()];
 const caption=['',worlds[1],worlds[2],open[3]?'Ending':'Clear stage 18',open[4]?'Bonus ending':'Earn all '+starMax+' stars'];
 modal('shorts','Cutscenes',
  shorts.slice(1).map((f,k)=>{
   const n=k+1,title=open[n]?f.name:icon('lock')+(n===3?'Ending':'Bonus ending');
   return button('story'+n,'<span class="sceneName">'+title+'</span><small>'+caption[n]+'</small>','filmBtn'+(n===4&&open[n]?' trophy':''));
  }).join('')+button('return','Back','gold'));
 portrait(true);
 for(let n=1;n<shorts.length;n++){
  $('story'+n).disabled=!open[n];
  if(open[n])$('story'+n).onclick=()=>startFilm(n,'shorts');
 }
 $('return').onclick=pauseMenu;
}
function visitStage(n){
 dismiss();save.intro=0;loadStage(n);
 if(n===6||n===12)startFilm(n/6);
}
function startFilm(which,after='game'){
 if(after==='shorts')dismiss(true);
 const story=shorts[which],t=time();
 film={story,which,after,last:t,elapsed:0,next:0,beat:0};
 $('dialogue').hidden=true;
 $('theater').setAttribute('aria-label',story.name);
 $('farProps').innerHTML=which===2?shooting:'';
 if(which>2)stageFinale(which);
 else $('nearProps').innerHTML=which===1?maple+'<use href="#palCarrot" id="snatched"/>':
  Array.from({length:19},(_,i)=>`<use id="car${i}" href="#palCarrot"/>`).join('');
 film.crops=[];
 if(which===2)for(let j=0;j<18;j++){
  const side=j%2?-1:1;
  const x=440+side*[17,330,245,120,375,48,186,276,83,348,297,31,220,78,362,144,255,123][j];
  film.crops.push({el:$('car'+j),x,y:262+(j%4)*11,when:2340+j*161,angle:side*(48+(j*31)%78),k:.68+((j*13)%11)*.033,landed:false});
 }
 theme=Math.min(which,2);document.body.dataset.world=which===4?3:theme;
 setCover('movie');changeTrack();runFilm(t);
 $('skip').focus({preventScroll:true});
}
function finishFilm(){
 if(!film)return;
 const {which,after}=film;film=null;
 $('endCard').hidden=true;$('endCard').replaceChildren();
 $('theater').removeAttribute('data-ending');
 $('story').removeAttribute('data-finale');
 $('dialogue').hidden=true;
 $('farProps').replaceChildren();$('nearProps').replaceChildren();
 for(const id of ['biscuit','pepper']){
  $(id).removeAttribute('transform');$(id).removeAttribute('class');
 }
 if(which>2&&after!=='shorts'){
  if(which===3)save.lastPicnic=false;
  if(which===4)save.celebrated=true;
  // Write just the flags. The save already points to the next playable stage.
  writeSave();
  const following=nextEnding();
  if(following){startFilm(following,after);return}
 }
 theme=floor(level/6);document.body.dataset.world=theme;
 setCover('game');changeTrack();entered=time();resize();
 if(after==='shorts')showShorts();
 else if(after==='victory')completion();
 else if(after==='resume')enterPuzzle();
 else board.focus({preventScroll:true});
}
$('skip').onclick=finishFilm;
function cueFilm([ms,who,words,a,b,sound]){
 if(who!==null){
  $('dialogue').hidden=who<0;
  if(who>=0){
   $('speaker').textContent=who===2?'Both':names[who];$('line').textContent=words;$('dialogue').dataset.cast=who;
   $('dialogue').classList.remove('fresh');void $('dialogue').offsetWidth;
   $('dialogue').classList.add('fresh');
  }
 }
 $('biscuit').setAttribute('class',a);$('pepper').setAttribute('class',b);film.beat=ms;
 filmSound(sound);
}
function place(el,x,y,k=1,turn=0){
 el.setAttribute('transform',`translate(${x} ${y}) rotate(${turn}) scale(${k})`)
}
function hopAt(t,d){return Math.sin(Math.PI*float01(t/d))}
function firstFilm(t,still){
 // A windblown maple leaf is a perfect disguise, right down to the pink toes.
 const leaf=$('maple'),food=$('snatched');
 const fall=still?1:float01(t/770),rise=still?+(t>=6230):float01((t-6230)/740);
 const wiggle=still?0:hopAt(t-2660,1130)*sin(t/61);
 place(leaf,284+(1-fall)*102-rise*218,140-420*(1-fall*fall)-rise*(680-300*rise),.99,-6-46*(1-fall)+rise*210+5*wiggle);
 leaf.style.visibility=t>=6960||still&&rise?'hidden':'visible';
 const up=still?+(t>=4430):float01((t-4430)/470);
 const steal=still?+(t>=6230):float01((t-6410)/640);
 const eaten=still?+(t>=7050):float01((t-7040)/520);
 food.style.visibility=up&&eaten<1?'visible':'hidden';
 place(food,534-131*steal,223-46*up-(still?0:68*hopAt(t-6410,640)),(1.24-.33*steal)*(1-eaten)*up,-42+109*steal);
 const jump=still?0:hopAt(t-6230,720);
 const slide=still?0:float01((t-6240)/760)*34;
 place($('biscuit'),slide/1.1,-jump*92,1,0);
 const bounce=still?0:hopAt(t-6460,412);
 place($('pepper'),-bounce*13,-bounce*40);
}
function secondFilm(t,still){
 const part=still?.45:float01(t/1610);
 $('shooting').style.visibility=t<1620?'visible':'hidden';
 place($('shooting'),750-840*part,-247+231*part,.87,-12+part*15);
 for(const [idx,c] of film.crops.entries()){
  const life=t-c.when,f=still?+(life>=630):float01(life/630);
  c.el.style.visibility=f===0?'hidden':'visible';
  if(f===0)continue;
  const lift=still?0:34*hopAt(life-630,260)+9*hopAt(life-890,130);
  place(c.el,c.x+68*(1-f),c.y-(1-f*f)*670-lift,c.k,c.angle+150*(1-f));
  if(!c.landed&&life>630){
   c.landed=true;
   if(mixer&&!save.muted&&save.fx)tone(232+idx%5*40,115,.068,.12);
  }
 }
 const bonk=still?+(t>=6310):float01((t-5650)/660),last=$('car18');
 last.style.visibility=bonk===0?'hidden':'visible';
 place(last,616-45*(1-bonk),58-568*(1-bonk*bonk)-(still?0:18*hopAt(t-6310,240)),1.18,-107+120*(1-bonk));
 const nod=still?0:Math.abs(sin(pi*2*float01((t-5600)/490)));
 const duck=still?0:hopAt(t-6310,230);
 place($('biscuit'),0,nod*9); place($('pepper'),0,duck*9);
}
function runFilm(t){
 if(!film)return;
 if(!document.hidden)film.elapsed+=Math.max(0,Math.min(t-film.last,120));
 film.last=t;
 const {story,elapsed}=film;
 if(elapsed>=story.end){finishFilm();return}
 while(film.next<story.beats.length&&story.beats[film.next][0]<=elapsed)cueFilm(story.beats[film.next++]);
 if(film.which===1)firstFilm(elapsed,reduce.matches);
 else if(film.which===2)secondFilm(elapsed,reduce.matches);
 else if(film.which===3)lastCarrot(elapsed,reduce.matches);
 else jubilee(elapsed,reduce.matches);
}
