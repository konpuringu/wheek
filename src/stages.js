function stageMenu(){
 const count=levels.filter((_,n)=>rating(n)>0).length,total=totalStars();
 let html=`<div id="mapTally"><span aria-label="${count} of ${levels.length} stages complete"><canvas id="mapCarrot"></canvas>${count} / ${levels.length}</span><i></i><span aria-label="${total} of ${starMax} stars">${meritStar()}<span id="starTally">${total} / ${starMax}</span></span></div><div id="worlds">`;
 for(let k=0;k<worlds.length;k++){
  const start=6*k;
  const area=levels.slice(start,start+6);
  const earned=area.reduce((a,_,j)=>a+rating(start+j),0);
  html+=`<div class="region">${worlds[k]}<span>${meritStar()}${earned} / ${area.length*3}</span></div><div class="row">`;
  for(let j=start;j<start+area.length;j++){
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
 const last=level===levels.length-1,endOfArea=level%6===5;
 const moves=+($('moves').textContent),r=rating(level,moves);
 const heading=encore?world.perfectTitle:last?(world.clearTitle||'World clear!'):endOfArea?'Area clear!':'Stage clear!';
 const message=unlocked?unlocked.name+' is open! Pack a carrot for the trip.':
  encore?'All '+starMax+' stars! Both pigs are over the moon.':world.winLines[level];
 const travel=last||unlocked;
 modal('complete',heading,
  starRow(r,true)+'<div class="tag">'+(last?world.name:endOfArea?worlds[theme]:l.title)+'</div><p>'+message+'</p>'+
  '<div class="stats"><span>Moves &nbsp;'+moves+'</span><span>Best &nbsp;'+save.best[level]+'</span></div>'+
  goalsLine(level)+
  (travel?button('toWorlds','Choose world '+icon('next'),'gold'):'')+
  (last?'':button('next',(endOfArea?worlds[theme+1]:'Next stage')+' '+icon('next'),'gold'))+
  '<div class="controls">'+button('replay','Replay')+button(last?'next':'allStages','Stages')+
  (last?button('roll','Credits'):'')+'</div>',false);
 portrait(s.q>=0||last||encore);
 if(announce)awardChimes(r);
 if(travel)$('toWorlds').onclick=showTitle;
 $('next').onclick=()=>{if(last)stageMenu();else visitStage(level+1)};
 $('replay').onclick=()=>{dismiss();loadStage(level)};
 if(last)$('roll').onclick=()=>{credits();mode='creditsWin';$('return').onclick=()=>completion(false)};
 else $('allStages').onclick=stageMenu;
}
