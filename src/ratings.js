// Use the same shortest paths for the starting hints and the three-star goals.
// The four direction controls count as moves. Passing the turn does not.
const goals=routes.map(path=>path.replace(/4/g,'').length);
const allowance=4,starMax=levels.length*3;
function rating(n,steps=save.best[n]){
 if(!Number.isInteger(steps)||steps<1)return 0;
 return steps<=goals[n]?3:steps<=goals[n]+allowance?2:1;
}
function totalStars(){return levels.reduce((sum,_,n)=>sum+rating(n),0)}
function allStars(){return levels.every((_,n)=>rating(n)===3)}
function stageScore(n){
 const r=rating(n);
 return (n+1)+' · '+levels[n][0]+(r?' · '+r+(r===1?' star':' stars')+' · Best '+save.best[n]:'')+' · 3 stars in '+goals[n]+' moves';
}
// The pending final scene and the bonus have independent lifetimes. A player
// can earn both on a single clear, or the last star on an earlier stage.
function nextEnding(){
 if(save.lastPicnic)return 3;
 return !save.celebrated&&allStars()?4:0;
}
function recordClear(steps){
 save.best[level]=Math.min(save.best[level]||Infinity,steps);
 save.stage=Math.min(level+1,levels.length-1);save.moves=[];
 save.intro=level===5||level===11?level+1:0;
 if(level===levels.length-1)save.lastPicnic=true;
 writeSave();
}
const starShape='M32 5Q34 5 36 9L42 21L56 23Q64 24 58 31L48 41L50 54Q51 62 44 58L32 52L19 58Q12 62 14 53L16 41L5 30Q0 24 8 23L22 21L28 9Q30 5 32 5Z';
function meritStar(gold=true){
 return `<svg class="merit ${gold?'lit':'unlit'}" viewBox="0 0 64 66" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
 <path d="${starShape}" transform="translate(0 3)" fill="${gold?'#bf6117':'#ffeebe'}" stroke="${gold?'#77341a':'#ffeebe'}" stroke-width="4.4"/>
 <path d="${starShape}" fill="${gold?'#ffae18':'#e0b276'}" stroke="${gold?'#713119':'#b68055'}" stroke-width="4.2"/>
 ${gold?'<path fill="#ffdf30" d="M32 7Q33 7 34 9L41 23L56 25Q60 25 56 29L45 39L48 51L32 44L16 52L18 40L7 29Q4 25 9 25L23 23L30 9Q31 7 32 7Z"/><path fill="#fff696" d="M31 9L25 24L10 26L18 35L48 25L40 24L34 10Q32 5 31 9Z"/><path d="M24 24L20 25M28 18L31 12" stroke="#fffef6" stroke-width="4"/>':''}
 </svg>`;
}
function starRow(r,large=false){
 const label=r+' of 3 stars';
 return `<span class="${large?'prizes':'stars'}" role="img" aria-label="${label}" data-rating="${r}">${[0,1,2].map(k=>`<span class="slot" style="--place:${k}">${large||k>=r?meritStar(false):''}${k<r?meritStar():''}</span>`).join('')}</span>`
}
function goalsLine(n){
 return `<div class="goalsLine"><span>3 stars in <b>${goals[n]}</b> moves</span><i></i><span>2 stars in <b>${goals[n]+1}–${goals[n]+allowance}</b></span></div>`;
}
function awardChimes(r){
 if(!mixer||!save.fx||save.muted)return;
 for(let i=0;i<r;i++){
  const t=.19+.18*i;
  chime([76,79,84][i],t,.16);
  if(i===2)chime(91,t+.075,.065);
 }
}
function stageGuide(n){
 const best=save.best[n];
 return `<b>${levels[n][0]}</b>${best?' · Best '+best:''}${goalsLine(n)}`;
}
function stageMenu(){
 const count=levels.filter((_,n)=>rating(n)>0).length,total=totalStars();
 let html=`<div id="mapTally"><span aria-label="${count} of ${levels.length} stages complete"><canvas id="mapCarrot"></canvas>${count} / ${levels.length}</span><i></i><span aria-label="${total} of ${starMax} stars">${meritStar()}<span id="starTally">${total} / ${starMax}</span></span></div><div id="worlds">`;
 for(let k=0;k<worlds.length;k++){
  const start=6*k;
  const earned=levels.slice(start,start+6).reduce((a,_,j)=>a+rating(start+j),0);
  html+=`<div class="region">${worlds[k]}<span>${meritStar()}${earned} / 18</span></div><div class="row">`;
  for(let j=start;j<start+6;j++){
   const r=rating(j),open=!j||save.best[j-1]||j===level||r;
   const label=open?stageScore(j):'Stage '+(j+1)+' locked';
   html+=`<button data-stage="${j}" title="${label}" aria-label="${label}" class="control ${r?'done ':j===level?'gold ':''}${j===level?'current':''}" ${open?'':'disabled'}>${open?'<span class="stageNo">'+(j+1)+'</span>'+starRow(r):icon('lock')}</button>`;
  }
  html+='</div>'
 }
 const returning=mode==='complete'||mode==='mapWin';
 const goalNote=count===levels.length?'<small id="goalNote">'+(total===starMax?'Bonus ending unlocked!':'Earn all '+starMax+' stars for the bonus ending!')+'</small>':'';
 modal(returning?'mapWin':'map','Choose a stage',html+'</div><div id="desc">'+stageGuide(level)+'</div>'+goalNote);
 put($('mapCarrot'),carrot);
 for(let b of content.querySelectorAll('[data-stage]')){
  const n=+b.dataset.stage;
  b.onmouseenter=b.onfocus=()=>{$('desc').innerHTML=b.disabled?'Finish stage '+n+' to unlock this stage.':stageGuide(n)};
  b.onmouseleave=()=>{$('desc').innerHTML=stageGuide(level)};
  b.onclick=()=>{if(n!==level||returning)visitStage(n);else dismiss()}
 }
}
function completion(announce=true){
 const last=level===levels.length-1,twins=s.q>=0||last;
 const moves=+($('moves').textContent),r=rating(level,moves);
 const remark=last&&!allStars()?'Earn all '+starMax+' stars for the bonus ending!':winLines[level];
 modal('complete',last?'A full picnic!':'Stage clear!',
  starRow(r,true)+'<div class="tag">'+(last?'All 18 carrots collected':l.title)+'</div><p>'+remark+'</p>'+
  '<div class="stats"><span>Moves &nbsp;'+moves+'</span><span>Best &nbsp;'+save.best[level]+'</span></div>'+
  goalsLine(level)+
  button('next',last?'Choose a stage':'Next stage '+icon('next'),'gold')+'<div class="controls">'+button('replay','Replay')+button(last?'roll':'allStages',last?'Credits':'Stages')+'</div>',false);
 portrait(twins);
 if(announce)awardChimes(r);
 $('next').onclick=()=>{if(last)stageMenu();else visitStage(level+1)};
 $('replay').onclick=()=>{dismiss();loadStage(level)};
 if(last)$('roll').onclick=()=>{credits();mode='creditsWin';$('return').onclick=()=>completion(false)};
 else $('allStages').onclick=stageMenu;
}

