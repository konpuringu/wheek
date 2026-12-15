const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
 const p=await b.newPage({hasTouch:true,viewport:{width:390,height:844}});
 const errors=[];
 p.on('pageerror',e=>{console.error(e);errors.push(e)});p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text())});
 p.setDefaultTimeout(5500);
 const tap=id=>p.locator('#'+id).tap(),wait=(pred,data)=>p.waitForFunction(pred,data);
 const is=async m=>assert.equal(await p.evaluate(()=>mode),m);
 const url=process.argv[2]||'http://127.0.0.1:3000/';
 const solve=async(index,extra=0)=>{
  // Replay legal actions, eliding walk animation except for the final move.
  const last=await p.evaluate(({index,extra})=>{
    if(!veil.hidden)dismiss();
    loadStage(index);
    const path=Array.from(routes[level],Number);
    if(extra){
     const reverse=[2,3,0,1],first=path[0];
     for(let j=0;j<extra;j+=2)path.unshift(first,reverse[first]);
    }
    for(const d of path.slice(0,-1)){
      const prev=s;s=transition(l,s,d);
      if(!s||finished(l,s))throw Error('test path');
      past.push({s:prev,d,pose:[1,-1]});
    }
    counters();persist();board.focus();
    return path.at(-1)
  },{index,extra});
  await p.keyboard.press(['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','Space'][last]);
  await wait(()=>mode==='win');
 };
 const result=async n=>{await wait(()=>mode==='complete');assert.equal(await p.locator('.prizes .lit').count(),n);};
 const watching=async n=>{await wait(n=>mode==='movie'&&film.which===n,n);};
 try{
  await p.goto(url);await tap('play');
  await p.evaluate(()=>{
   for(let i=0;i<levels.length;i++) {
    const g=goals[i];
    if(rating(i)!==0||rating(i,g)!==3||rating(i,g+1)!==2||rating(i,g+4)!==2||rating(i,g+5)!==1)throw Error('Boundary error on '+(i+1))
   }
  });
  await tap('pause');await tap('shorts');
  assert(await p.locator('#story3').isDisabled());assert(await p.locator('#story4').isDisabled());
  await tap('return');await tap('resume');
  for(const [ex,r,best] of [[6,1,23],[4,2,21],[0,3,17],[8,1,17]]){
   await solve(0,ex);await result(r);
   assert.equal(await p.evaluate(()=>save.best[0]),best);
   await tap('allStages');
   assert.equal(await p.locator('[data-stage="0"] .lit').count(),best===17?3:r);
   await p.locator('[data-stage="0"]').tap();
  }
  await p.reload();await tap('play');assert.equal(await p.evaluate(()=>rating(0)),3);
  console.log('All scoring boundaries, saved bests, completed runs with 1/2/3/1, stage picker and reload pass.');
  // Simulate an existing player's old save with different numbers of stars.
  await p.evaluate(()=>{localStorage.setItem(saveKey,JSON.stringify({best:goals.map((g,i)=>i===0?g+8:i===17?null:g),stage:17,moves:[],muted:false}))});
  await p.reload();await tap('play');await is('game');
  assert.equal(await p.evaluate(()=>totalStars()),49);
  await solve(17);await watching(3);
  await wait(()=>film.beat===550&&record&&songNow===3);
  await tap('skip');await result(3);
  assert.equal(await p.evaluate(()=>totalStars()),52);
  await tap('next');assert.equal(await p.locator('#starTally').textContent(),'52 / 54');
  await p.locator('[data-stage="0"]').tap();await tap('pause');await tap('shorts');
  assert(await p.locator('#story3').isEnabled());assert(await p.locator('#story4').isDisabled());
  await tap('story3');await watching(3);await p.keyboard.press('Escape');await is('shorts');
  await tap('return');await tap('resume');
  console.log('Old save, normal ending alone, replay + locked bonus pass');
  await solve(0);await watching(4);await wait(()=>film.beat===490&&songNow===4&&record);
  await p.reload();await tap('play');await watching(4);await tap('skip');await is('game');
  assert.equal(await p.evaluate(()=>save.celebrated),true);
  await solve(0);await result(3);
  await tap('next');await tap('pause');await tap('shorts');
  assert(await p.locator('#story4').isEnabled());
  await tap('story4');await watching(4);await tap('skip');await is('shorts');
  await tap('return');await tap('resume');await is('game');
  console.log('Out-of-order bonus on stage 1, recovery, one-time trigger, unlocked replays pass.');
  await p.evaluate(()=>{save.best=goals.map((g,i)=>i===8?g+2:g);save.celebrated=false;save.muted=true;persist()});
  await solve(8);await watching(4);await p.keyboard.press('Space');await result(3);
  assert(await p.evaluate(()=>save.celebrated&&level===8&&save.stage===9&&save.muted));
  await tap('next');assert.equal(await p.evaluate(()=>level),9);
  console.log('Out-of-order bonus on stage 9, muted, resumes the correct next stage.');
  await p.evaluate(()=>{save.best[17]=goals[17]+2;save.celebrated=false;persist()});
  await solve(17);await watching(3);
  await p.reload();await tap('play');await watching(3);
  await tap('skip');await watching(4);
  await p.reload();await tap('play');await watching(4);
  await tap('skip');await is('game');assert(await p.evaluate(()=>save.celebrated&&!save.lastPicnic));
  await p.reload();await tap('play');await is('game');
  await solve(17);await watching(3);await tap('skip');await result(3);
  await tap('roll');await tap('return');await is('complete');
  console.log('Reloading during both endings, stage 18 replay, credits and return pass.');
  assert.equal(errors.length,0);
 }catch(e){console.error(e);console.log(await p.evaluate(()=>[mode,level,film?.which,save]));process.exitCode=1}
 await b.close();
})()
