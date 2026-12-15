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
 const goalNote=total===starMax?'<small id="goalNote">All 54 stars! Replay Make a Wheek in Cutscenes.</small>':save.best[17]?'<small id="goalNote">Collect 54 stars for a bonus cartoon!</small>':'';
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
 const last=level===levels.length-1,twins=s.q>=0||last||encore;
 const moves=+($('moves').textContent),r=rating(level,moves);
 const remark=encore?'All '+starMax+' stars! Both pigs are over the moon.':winLines[level];
 modal('complete',encore?'Perfect picnic!':last?'Burrows clear!':level%6===5?'World clear!':'Stage clear!',
  starRow(r,true)+'<div class="tag">'+(level%6===5?worlds[theme]:l.title)+'</div><p>'+remark+'</p>'+
  '<div class="stats"><span>Moves &nbsp;'+moves+'</span><span>Best &nbsp;'+save.best[level]+'</span></div>'+
  goalsLine(level)+
  button('next',last?'Choose a stage':(level%6===5?worlds[theme+1]:'Next stage')+' '+icon('next'),'gold')+'<div class="controls">'+button('replay','Replay')+button(last?'roll':'allStages',last?'Credits':'Stages')+'</div>',false);
 portrait(twins);
 if(announce)awardChimes(r);
 $('next').onclick=()=>{if(last)stageMenu();else visitStage(level+1)};
 $('replay').onclick=()=>{dismiss();loadStage(level)};
 if(last)$('roll').onclick=()=>{credits();mode='creditsWin';$('return').onclick=()=>completion(false)};
 else $('allStages').onclick=stageMenu;
}
