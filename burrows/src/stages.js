function stageMenu(){
 const count=levels.filter((_,n)=>rating(n)>0).length,total=totalStars();
 let html=`<div id="mapTally"><span aria-label="${count} of ${levels.length} stages complete"><canvas id="mapCarrot"></canvas>${count} / ${levels.length}</span><i></i><span aria-label="${total} of ${starMax} stars">${meritStar()}<span id="starTally">${total} / ${starMax}</span></span></div><div id="worlds">`;
 html+='<div class="region">'+worlds[0]+'</div><div class="row">';
 for(let j=0;j<levels.length;j++){
   const r=rating(j),open=!j||save.best[j-1]||j===level||r;
   const label=open?stageScore(j):'Stage '+(j+1)+' locked';
   html+=`<button data-stage="${j}" title="${label}" aria-label="${label}" class="control ${r?'done ':j===level?'gold ':''}${j===level?'current':''}" ${open?'':'disabled'}>${open?'<span class="stageNo">'+(j+1)+'</span>'+starRow(r):icon('lock')}</button>`;
  }
 html+='</div>';
 const returning=mode==='complete'||mode==='mapWin';
 const goalNote=total===starMax?'<small id="goalNote">Every star! Extra hay for everyone.</small>':'';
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
 const remark=last&&allStars()?'All '+starMax+' stars! Both pigs are over the moon.':winLines[level];
 modal('complete',last?'Burrows clear!':'Stage clear!',
  starRow(r,true)+'<div class="tag">'+(last?'Glowcap Grotto':l.title)+'</div><p>'+remark+'</p>'+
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
