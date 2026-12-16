// One clock controls the lines, skating, props and sound. A skip has no timers to cancel.
const shorts=[
 {name:'Emergency Stop',end:9850,beats:[
  [0,0,'Pepper! I learned to skate!','talk','beam'],
  [2160,1,'Did you learn to stop?','surprise','talk'],
  [4160,0,'I was hoping you knew.','talk','surprise'],
  [6100,-1,'','squint','surprise','swish'],
  [7100,-1,'','beam','squint','bop'],
  [7670,0,'Oh! You do!','talk','stare']
 ]},
 {name:'A Runny Nose',end:11700,beats:[
  [0,1,'Meet our snowpig!','beam','talk'],
  [2410,0,'What a lovely… nose.','talk','beam'],
  [4530,-1,'','surprise','squint','swish'],
  [5330,-1,'','beam','stare','crunch'],
  [6190,1,'Biscuit! His nose!','beam','talk'],
  [8180,0,'It was running.','talk','stare'],
  [9750,0,'I caught it.','beam','squint','cheer']
 ]},
 {name:'Pairs Skating',end:11700,beats:[
  [0,1,'Eighteen stars!','beam','talk','stars'],
  [2000,1,'And two gold medals!','surprise','beam','cheer'],
  [4160,0,'They look like ring treats.','talk','stare'],
  [6540,-1,'','beam','beam','crunch'],
  [7370,1,'They were.','stare','talk'],
  [9160,0,'Can we enter again?','talk','beam','stars']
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
 <g fill="#3e2a3b" stroke="none"><circle cx="-41" cy="-69" r="6"/><circle cx="3" cy="-69" r="6"/></g>
 <path d="M-30 -39q6 7 12 0q7 7 13 -1" stroke-linecap="round" fill="none"/>
 <ellipse cx="22" cy="-51" rx="12" ry="6" stroke="none" fill="#ffa1a9"/>
 </g>`;
function stageScene(which){
 film.shadows=$('friends').querySelectorAll(':scope > ellipse');
 if(which===1){
  $('farProps').innerHTML=snowPig;
  $('nearProps').innerHTML='<use id="nose" href="#palCarrot"/>';
 }
 if(which===2){
  $('farProps').innerHTML=Array.from({length:18},(_,j)=>`<use href="#glint" class="prizeSpark" transform="translate(${20+j*49} 32)"/>`).join('');
  $('nearProps').innerHTML=[0,1].map(i=>`<g id="medal${i}" stroke-linejoin="round"><path d="M-24 -67L0 -15L24 -67" fill="none" stroke="#db3150" stroke-width="12"/><circle r="28" stroke="#7b3f20" stroke-width="21" fill="none"/><circle r="28" stroke="#ffb321" stroke-width="14" fill="none"/><path d="M-24 -11Q-12 -33 8 -27" fill="none" stroke="#ffef85" stroke-width="7" stroke-linecap="round"/></g>`).join('');
 }
}
function cue([at,who,text,a,b,sfx]){
 film.beat=at;film.who=who;
 $('dialogue').hidden=who<0;
 if(who>=0){
  $('speaker').textContent=names[who];$('line').textContent=text;$('dialogue').dataset.cast=who;
  $('dialogue').classList.remove('fresh');void $('dialogue').offsetWidth;$('dialogue').classList.add('fresh');
  soundFX('pet');
 }
 $('biscuit').setAttribute('class',a);$('pepper').setAttribute('class',b);
 if(sfx==='swish')iceSound('skate',810);
 if(sfx==='bop')soundFX('bump');
 if(sfx==='crunch')soundFX('ring');
 if(sfx==='cheer')soundFX('hint');
 if(sfx==='stars')awardChimes(3);
}
function runFilm(t){
 if(!document.hidden)film.elapsed+=Math.max(0,Math.min(t-film.last,120));
 film.last=t;
 const {elapsed:e,story,which}=film;
 if(e>=story.end){finishFilm();return}
 while(film.next<story.beats.length&&story.beats[film.next][0]<=e)cue(story.beats[film.next++]);
 const p=(at,n)=>reduce.matches?+(e>=at):float01((e-at)/n);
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
 if(which===1){
  const chomp=p(4940,430);
  $('nose').setAttribute('transform',`translate(${413-66*chomp} ${155+21*chomp}) rotate(73) scale(${.66*(1-chomp)})`);
 }
 if(which===2){
  let n=0;
  for(const star of $('farProps').children){
   const a=n++*.8;
   star.setAttribute('transform',`translate(${22+48*n-48} ${18+Math.abs(cos(a))*43+(reduce.matches?0:sin(e*.005+a)*9)}) rotate(${reduce.matches?0:sin(e*.003+a)*18}) scale(.83)`);
  }
 }
}
