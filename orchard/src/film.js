// One clock controls the lines, skating, props and sound. A skip has no timers to cancel.
const shorts=[
 {name:'Emergency Stop',area:0,end:9850,beats:[
  [0,0,'Pepper! I learned to skate!','talk','beam'],
  [2160,1,'Did you learn to stop?','surprise','talk'],
  [4160,0,'I was hoping you knew.','talk','surprise'],
  [6100,-1,'','squint','surprise','swish'],
  [7100,-1,'','beam','squint','bop'],
  [7670,0,'Oh! You do!','talk','stare']
 ]},
 {name:'A Runny Nose',area:0,track:3,end:11700,beats:[
  [0,1,'Meet our snowpig!','beam','talk'],
  [2410,0,'What a lovely… nose.','talk','beam'],
  [4530,-1,'','surprise','squint','swish'],
  [5330,-1,'','beam','stare','crunch'],
  [6190,1,'Biscuit! His nose!','beam','talk'],
  [8180,0,'It was running.','talk','stare'],
  [9750,0,'I caught it.','beam','squint','cheer']
 ]},
 {name:'Air Mail',area:1,end:11350,beats:[
  [0,1,'I sent you a ring by air mail.','surprise','talk'],
  [1820,-1,'','surprise','beam','gust'],
  [3760,-1,'','beam','squint','crunch'],
  [4260,1,'Did it arrive?','beam','talk'],
  [5950,0,'Mmm-hmm.','beam','surprise'],
  [7370,1,'Any reply?','stare','talk'],
  [9140,0,'Send more mail.','talk','beam','cheer']
 ]},
 {name:'Make a Wish',area:2,end:12000,beats:[
  [0,1,'A shooting star!','surprise','talk','star'],
  [1940,1,'Make a wish. Don’t say it!','squint','talk'],
  [4320,-1,'','beam','surprise','dream'],
  [6180,1,'You wished for a carrot.','surprise','talk'],
  [8360,0,'How did you hear that?!','talk','stare'],
  [10200,1,'You chew out loud.','beam','talk','crunch']
 ]},
 {name:'The Sky’s Scarf',area:2,end:12700,beats:[
  [0,1,'Look! A scarf for the sky!','surprise','talk'],
  [2260,0,'It’s HUGE!','talk','beam'],
  [3940,1,'Imagine knitting it.','stare','talk'],
  [6100,0,'Imagine the guinea pig.','talk','surprise'],
  [8190,-1,'','surprise','surprise','sky'],
  [10260,1,'I think it heard you.','beam','talk']
 ]},
 {name:'Half for You',area:2,track:4,end:15900,beats:[
  [0,0,'I saved my last carrot for you.','talk','surprise'],
  [2760,1,'Then you get half!','beam','talk'],
  [4720,-1,'','surprise','surprise','snap'],
  [5480,-1,'','beam','beam','crunch'],
  [6330,1,'Biscuit?','beam','talk'],
  [7530,1,'What’s in that basket?','stare','talk'],
  [9830,0,'My other last carrots.','talk','surprise','cheer'],
  [12500,-1,'','beam','beam','end']
 ]},
 {name:'Pairs Skating',area:2,track:5,end:13450,beats:[
  [0,1,'Fifty-four stars!','beam','talk','stars'],
  [2060,1,'And two gold medals!','surprise','beam','cheer'],
  [4210,0,'They look like ring treats.','talk','stare'],
  [6540,-1,'','beam','beam','crunch'],
  [7370,1,'They were.','stare','talk'],
  [9020,0,'Can we enter again?','talk','beam'],
  [10720,-1,'','beam','beam','perfect']
 ]}
];
const snowPig=`<g transform="translate(446 208)" stroke="#496298" stroke-width="5">
 <ellipse cy="48" rx="104" ry="15" fill="#597bb0" opacity=".22" stroke="none"/>
 <ellipse cy="-4" rx="83" ry="55" fill="#ccedff"/>
 <ellipse cx="-7" cy="-16" rx="72" ry="40" fill="#f5fcff" stroke="none"/>
 <ellipse cx="-32" cy="38" rx="21" ry="13" fill="white"/><ellipse cx="32" cy="38" rx="21" ry="13" fill="white"/>
 <path d="M-46 -47Q-13 13 61 -28L70 -11Q8 35 -53 -19Z" fill="#d55071"/>
 <circle cy="-63" r="57" fill="#f8feff"/>
 <circle cx="-40" cy="-105" r="18" fill="white"/><circle cx="40" cy="-105" r="18" fill="white"/>
 <path d="M-22 -115Q-16 -147 -1 -122Q17 -148 15 -112Z" fill="#50af77"/>
 <g fill="#3e2a3b" stroke="none"><circle cx="-41" cy="-74" r="6"/><circle cx="3" cy="-74" r="6"/></g>
 <path d="M-30 -34q6 7 12 0q7 7 13 -1" stroke-linecap="round" fill="none"/>
 <ellipse cx="22" cy="-51" rx="12" ry="6" stroke="none" fill="#ffa1a9"/>
 </g>`;
function stageScene(which){
 props(which);
 film.shadows=$('friends').querySelectorAll(':scope > ellipse');
 if(which===1){
  $('farProps').innerHTML=snowPig;
  // Only the orange tip sticks out of the snow. Keep the cut edge
  // attached to the carrot as Biscuit makes off with it.
  $('nearProps').innerHTML=`<g id="nose">
   <clipPath id="snowLine"><path d="M-26 -17Q0 -36 26 -17V45H-26Z"/></clipPath>
   <use href="#palCarrot" clip-path="url(#snowLine)"/>
   <path d="M-22 -20Q0 -33 22 -20" fill="none" stroke="#572818" stroke-width="5" stroke-linecap="round"/>
  </g>`;
 }
 if(which===6){
  $('farProps').innerHTML=Array.from({length:54},(_,j)=>`<use href="#glint" class="prizeSpark" transform="translate(${20+j*49} 32)"/>`).join('');
  $('nearProps').innerHTML=[0,1].map(i=>`<g id="medal${i}" stroke-linejoin="round"><path d="M-24 -67L0 -15L24 -67" fill="none" stroke="#db3150" stroke-width="12"/><circle r="28" stroke="#7b3f20" stroke-width="21" fill="none"/><circle r="28" stroke="#ffb321" stroke-width="14" fill="none"/><path d="M-24 -11Q-12 -33 8 -27" fill="none" stroke="#ffef85" stroke-width="7" stroke-linecap="round"/></g>`).join('');
 }
}
function cue([at,who,text,a,b,sfx]){
 film.beat=at;film.who=who;
 $('dialogue').hidden=who<0;
 if(who>=0){
  $('speaker').textContent=names[who];$('line').textContent=text;$('dialogue').dataset.cast=who;
  $('dialogue').classList.remove('fresh');void $('dialogue').offsetWidth;$('dialogue').classList.add('fresh');
  if(mixer&&!save.muted&&save.fx)wheek(.025,who);
 }
 $('biscuit').setAttribute('class',a);$('pepper').setAttribute('class',b);
 if(sfx==='swish')iceSound('skate',810);
 if(sfx==='bop')soundFX('bump');
 if(sfx==='crunch')soundFX('ring');
 if(sfx==='cheer')soundFX('hint');
 if(sfx==='stars')awardChimes(3);
 if(sfx==='star'||sfx==='dream')iceSound('star');
 if(sfx==='gust')iceSound('wind');
 if(sfx==='snap')soundFX('hay');
 if(sfx==='sky'){
  iceSound('star');
  if(mixer&&!save.muted&&save.fx){wheek(.78);wheek(1.02,1)}
 }
 if(sfx==='end'||sfx==='perfect'){
  const perfect=sfx==='perfect';
  $('endCard').innerHTML='<div class="salute">'+(perfect?meritStar()+'54 stars!'+meritStar():'The End')+'</div>'+
   '<div class="signoff">'+(perfect?'Perfect pairs!':'Until the next picnic!')+'</div>';
  $('endCard').hidden=false;
  if(perfect)awardChimes(3);else soundFX('hint')
 }
}
function runFilm(t){
 if(!document.hidden)film.elapsed+=Math.max(0,Math.min(t-film.last,120));
 film.last=t;
 const {elapsed:e,story,which}=film;
 if(e>=story.end){finishFilm();return}
 while(film.next<story.beats.length&&story.beats[film.next][0]<=e)cue(story.beats[film.next++]);
 const p=(at,n)=>reduce.matches?+(e>=at+n/2):float01((e-at)/n);
 const hop=(at,n)=>reduce.matches?0:sin(pi*p(at,n));
 for(const [i,id] of ['biscuit','pepper'].entries()){
  const talk=i===film.who?hop(film.beat,350):0;
  let x=0,y=-14*talk,r=-2*talk;
  if(which===0){
   x=i?-19*p(7070,320):-82+105*p(6100,990)-24*p(7090,320);
   y-=hop(7020,410)*(i?39:18);r+=hop(6990,490)*(i?-16:10);
  }else if(which===1){
   x=-84+(i?0:75*hop(4500,1550));r+=i?0:12*hop(4500,1520);
   if(!i&&e>=5340&&e<6150&&!reduce.matches)y+=4*sin(e*.044);
  }else if(which===2){
   const lunge=hop(2950,1220);
   x=-48+(i?0:24*lunge);
   y-=(i?hop(1610,520):lunge)*31;
   r+=i?6*hop(1470,640):-8*lunge;
   if(!i&&e>3760&&e<4650&&!reduce.matches)y+=4*sin(e*.048);
  }else if(which===3||which===4){
   const tilt=which===3?p(3620,550)*(1-p(6020,390)):p(7200,1260);
   r-=(i?8:9)*tilt;
   if(which===3&&!i&&e>=4570&&e<6140&&!reduce.matches)y+=4*sin(e*.04);
   if(which===4)y-=27*hop(8900+i*90,590);
  }else if(which===5){
   x=-51-29*p(6610,980);
   if(!reduce.matches&&e>5540&&e<6310)y+=sin(e*.04)*4;
   y-=32*hop(9330+210*i,710)+51*hop(12410+140*i,760);
   r+=6*hop(4650,790)-5*hop(9490,690);
  }else{
   y-=(hop(115+i*130,600)+hop(840+i*130,630)+hop(6660,380))*42;
   if(!reduce.matches)r+=sin(e*.004)*2.2;
   const up=p(1830+200*i,720),bite=p(6260,480);
   const cx=i?556:330;
   $('medal'+i).setAttribute('transform',`translate(${cx+(i?-16:12)*bite} ${239-49*bite-6*up+y}) scale(${up*(1-bite)})`);
  }
  film.shadows[i].setAttribute('transform',`translate(${x*(i?-1:1.1)} 0)`);
  $(id).setAttribute('transform',`translate(${x} ${y}) rotate(${r} 170 210)`);
 }
 animateProps(which,e,p,hop);
 if(which===1){
  // Dip below Biscuit’s cheek and meet his mouth on the crunch.
  const chomp=p(4780,550),bite=chomp*chomp;
  poseProp('nose',414-74*bite,156+44*chomp+76*chomp*(1-chomp),.62*(1-bite),76);
 }
 if(which===6){
  let n=0;
  for(const star of $('farProps').children){
   const row=floor(n/18),j=n%18,a=n++*.8;
   const x=33+47*j+(row%2)*12;
   const y=41-row*41-70*sin(j*pi/17)+(reduce.matches?0:sin(e*.005+a)*8);
   const size=(.64+.17*row)*p(14*n,400)*(1-p(10440,440));
   star.setAttribute('transform',`translate(${x} ${y}) rotate(${reduce.matches?0:sin(e*.003+a)*18}) scale(${size})`);
  }
 }
}
