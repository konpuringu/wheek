function tip(message,duration=0){
 clearTimeout(noticeTimer);
 const ready=s.ate===l.total;
 const tipText=level===6&&!past.length?'Slide right. The arrow turns you up the rink!':l.tip;
 $('tip').textContent=message||(ready?(buddy(s)===l.goal?'Switch to '+names[1-s.turn]+' for the carrot!':'All snacks packed! Head for the carrot.'):tipText);
 if(duration)noticeTimer=setTimeout(()=>tip(),duration);
}
function move(d){
 if(mode!=='game'||motion)return;
 if(d===4&&s.q<0){walk(active(s));return}
 const from=s,swap=d===4,trail=[],rolling=[];
 const next=swap?transition(l,s,d):glide(l,s,d,trail,rolling);
 if(!next){
  if(DX[d])pose[s.turn]=DX[d];
  const near=l.step[active(s)][d];
  if(l.wind[near]===(d+2)%4)tip('Headwind! Try crossing the arrow from the side.',2000);
  if(near>=0&&near===buddy(s))tip('Tap your friend or press Space to switch.',2000);
  if(near>=0&&near===s.ball)tip('The snowball needs room to roll.',2300);
  if(time()-bumped>420)soundFX('bump');
  queue=[];auto=false;bumped=time();
  motion={from,d,start:bumped,duration:108,bump:true};return;
 }
 const push=from.ball!==next.ball,run=trail.length;
 const roll=rolling.length;
 const slide=run>1;
 const route=push?[from.ball,...rolling]:[active(from),...trail];
 const bends=route.slice(1,-1).filter((i,j)=>direction(route[j],i)!==direction(i,route[j+2])).length;
 const duration=reduce.matches?70:(swap?105:push?157+roll*90:slide?121+run*84:131)+bends*73;
 const start=lastStep=time();
 motion={from,d,start,duration,roll,slide,push,swap,trail,route,passed:0,ate:from.ate,spent:from.spent,heading:d};
 remember(d,next);persist();counters(from.ate);
 if(swap)soundFX('swap');
 else if(push)iceSound('roll',duration);
 else if(slide)iceSound('skate',duration);
 else iceSound('step');
 clearHint();tip();
 if(!swap&&active(s)===l.goal&&s.ate!==l.total)tip('Almost! Find the rest of the hay and rings.',2400);
 if(finished(l,s)){
  clearInput();mode='win';winning=start+duration;
  recordClear(+$('moves').textContent);tip('A very well-earned crunch!');
 }
}
// Ease into the glide and brake gently. Snacks and the sprite use the same clock.
function ease(k){return k*k*(3-2*k)}
function rollFraction(a,t){
 return reduce.matches?1:ease(float01((t-a.start-26)/(a.duration-26)));
}
function fraction(a,t){
 if(!a.push)return ease(float01((t-a.start)/a.duration));
 // Stay in contact for the first tile, then let the snowball roll on.
 const k=Math.min(1,rollFraction(a,t)*a.roll);
 return k+.08*sin(pi*k);
}
function nibble(at,kind){
 const k=s.turn,last=kind==='C';
 bites[k]={kind,start:time()};munch[k]=time()+(last?1260:490);
 scatter(at,last?'win':'snack');
 soundFX(last?'finish':kind==='h'?'hay':'ring');
 if(last)bark(at,choose(['WHEEK!','Brrr-avo!','Crrrunch!']),1130);
 else if(!motion.slide||at===active(s))bark(at,choose(kind==='o'?['Doughnut!','Ooooh!','Ring rink!']:['Hay there!','Toasty!','Mmmph!']),620);
}
function stepGame(t){
 if(motion){
  const a=motion;
  if(a.trail){
   const distance=a.push?rollFraction(a,t)*a.roll:fraction(a,t)*a.trail.length;
   while(a.passed+1<a.route.length&&a.passed+.77<=distance){
    const i=a.route[++a.passed];
    if(!a.push && (l.food[i]&~a.ate)){
     a.ate|=l.food[i];counters(a.ate);nibble(i,l.raw[i])
    }
    if(l.snow[i]&~a.spent){
     a.spent|=l.snow[i];iceSound('star');sparkSpray(i,true);
    }
    if(l.wind[i]>=0&&a.passed+1<a.route.length){
     const heading=direction(i,a.route[a.passed+1]);
     if(a.heading!==heading){
      a.heading=heading;iceSound('wind');sparkSpray(i,false);
      if(!a.push&&DX[heading])pose[s.turn]=DX[heading];
     }
    }
   }
  }
  if(t>=a.start+a.duration){
   if(!a.bump){
    const at=active(s);
    if(winning)nibble(at,'C');
    else if(a.swap){scatter(at,'swap');bark(at,names[s.turn]+'!',560)}
    else if(a.push){snowPuff(s.ball);iceSound('stop')}
    else if(a.slide){
     snowPuff(at);iceSound('stop');
     if(s.q>=0&&l.step[at][a.heading]===buddy(s)){
      popcorn[1-s.turn]=time()+430;bark(buddy(s),'Boop!',550)
     }
    }
   }
   motion=null;
  }
 }
 if(mode==='win'&&t>winning+1370){
  const end=nextEnding();if(end)startFilm(end,'victory');else completion();
 }
 if(mode!=='game'||motion)return;
 if(queue.length){move(queue.shift());if(!queue.length)auto=false}
 else if(held.length&&t>repeatAt){
  move(held.at(-1).d);repeatAt=t+(motion?.bump?260:155);
 }
}
function walk(target){
 if(mode!=='game'||target<0||target>=N)return;
 clearInput();
 if(target===active(s)){
  soundFX('pet');bites[s.turn]=null;popcorn[s.turn]=munch[s.turn]=time()+700;
  scatter(target,'swap');bark(target,choose(['Wheek!','Snow day!','Hot cocoa?','Brrr!','Boop!']));return;
 }
 if(target===buddy(s)){enqueue(4);return}
 let path;
 if(target===s.ball){
  const d=l.step[active(s)].indexOf(target);
  if(d>=0){enqueue(d);return}
  // Approach a distant snowball without unexpectedly rolling it.
  const paths=l.step[target].filter(i=>i>=0).map(i=>pathTo(l,s,i,true)).filter(Boolean);
  path=paths.sort((a,b)=>a.length-b.length)[0];
 }else if(l.raw[target]!=='#')path=pathTo(l,s,target);
 if(path?.length){queue=path;auto=true;return}
 soundFX('bump');
 if(l.raw[target]==='#')bark(active(s),['Too twiggy!','Cocoa break?','Brrr!'][theme],650);
 else tip(s.q<0?'Try approaching from a different side.':'Try another direction or switch pigs.',2050);
}
function cacheRoute(state,path){
 cache.set(keyOf(l,state),path);
 if(path)for(let i=0;i<path.length;i++){
  state=transition(l,state,path[i]);cache.set(keyOf(l,state),path.slice(i+1));
 }
}
async function solveFrom(state,id){
 const k=keyOf(l,state);
 if(cache.has(k))return cache.get(k);
 const it=search(l,state);
 for(;;){
  const now=time();let step;
  do{step=it.next()}while(!step.done&&time()-now<7);
  if(step.done){cacheRoute(state,step.value);return step.value}
  await new Promise(requestAnimationFrame);
  if(id!==hintID)return;
 }
}
async function getHint(){
 if(mode!=='game')return;
 clearInput();
 if(rescue>=0){restore(rescue);tip('Back on the ice! Tap Hint for the next move.',2300);return}
 if(hintPath.length){clearHint();tip();return}
 const id=++hintID;
 $('hint').classList.add('calling');tip('Sniffing out a path…');soundFX('hint');
 const path=await solveFrom(s,id);
 if(id!==hintID)return;
 if(!path){
  let lo=0,hi=past.length;
  while(lo+1<hi){
   const mid=floor((lo+hi)/2);
   const possible=await solveFrom(past[mid].s,id);if(id!==hintID)return;
   if(possible)lo=mid;else hi=mid;
  }
  rescue=lo;$('hint').innerHTML='Rewind';tip('Stuck! Rewind to the last solvable move.');return;
 }
 const d=path[0],next=transition(l,s,d);
 hintPath=[d];
 if(d===4){$('swap').classList.add('calling');tip('Switch to '+names[next.turn]+' with Space or the swap button.');return}
 const trail=[];glide(l,s,d,trail);
 tip(next.ball!==s.ball?'Nudge the snowball '+dirs[d]+'.':
     names[s.turn]+', '+(trail.length>1?'slide ':'go ')+dirs[d]+(finished(l,next)?' for the carrot!':next.ate!==s.ate?' for a snack!':'.'));
}
