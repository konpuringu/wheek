'use strict';
// Start from a completed five-stage save. Cover a perfect first finish,
// then replay the last puzzle with the bonus already unlocked.
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const {read}=require('../tools/game.cjs');

async function run(){
 const wk=process.argv.includes('--webkit'),engine=wk?webkit:chromium;
 const browser=await engine.launch({executablePath:wk?webkit.executablePath():process.env.CHROMIUM_PATH});
 const keys=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','Space'];
 try{
  const origin='http://burrows.test',url=origin+'/Wheek.html';
  const prior={stage:4,best:[15,22,17,31,23],moves:[],metPepper:true,fx:.53,music:.3};
  const original=JSON.stringify({stage:17,best:Array(18).fill(100)});
  const localStorage=[{name:'wheek-burrows-v1',value:JSON.stringify(prior)},{name:'wheek-v1',value:original}];
  const page=await browser.newPage({viewport:{width:375,height:667},hasTouch:true,
    storageState:{cookies:[],origins:[{origin,localStorage}]}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e));
  await page.route('**/*',r=>r.request().url()===url?
    r.fulfill({contentType:'text/html; charset=utf-8',body:read('../Wheek.html')}):r.abort());
  const tap=id=>page.tap('#'+id);
  const idle=()=>page.waitForFunction(()=>!motion&&mode==='game');
  const before=async(n,i)=>page.evaluate(([n,i])=>{
   loadStage(n,Array.from(routes[n].slice(0,i),Number));
   return {snapshot:JSON.stringify(s),key:routes[n].at(i)};
  },[n,i]);
  await page.goto(url);
  await tap('play-burrows');await idle();
  assert(await page.evaluate(()=>level===5&&totalStars()===15&&save.fx===.53&&save.music===.3));
  for(const [n,i] of [[6,6],[12,1]]){
   const {snapshot,key}=await before(n,i);
   await page.keyboard.press(keys[key]);await idle();
   assert(await page.evaluate(n=>n===6?s.filled===l.need:s.up,n));
   await tap('undo');await idle();
   assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
  }

  // Resume with Pepper active after a gravity change and a snack.
  const {snapshot}=await before(17,23);
  assert(await page.evaluate(()=>s.up&&s.turn===1));
  await page.reload();await tap('play-burrows');await idle();
  assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
  await tap('restart');await page.keyboard.press('ArrowUp');await idle();
  assert(await page.evaluate(()=>!cache.has(keyOf(s))&&past.length===1));
  await tap('hint');await page.waitForFunction(()=>hintPath.length);
  assert(await page.evaluate(()=>{
   const path=cache.get(keyOf(s));
   return path[0]===hintPath[0]&&finished(l,path.reduce((a,d)=>transition(l,a,d),s));
  }));

  await page.evaluate(()=>{save.best=goals.slice(0,-1)});
  for(const first of [true,false]){
   const {key}=await before(17,-1);
   await page.keyboard.press(keys[key]);
   await page.waitForFunction(()=>film?.which===4);
   await tap('skip');
   if(first){
    await page.waitForFunction(()=>film?.which===5);
    await tap('skip');
   }
   await page.waitForFunction(()=>mode==='complete');
   assert.equal(await page.textContent('#modalTitle'),first?'Perfect dig!':'World clear!');
   assert.equal(await page.evaluate(()=>available(adventures[2])),true);
   assert(await page.evaluate(()=>totalStars()===54&&save.best[17]===47));
   if(first)await tap('replay');
  }
  await tap('roll');assert((await page.textContent('#content')).includes('Water Sky'));
  await tap('return');await tap('next');
  assert.equal(await page.textContent('#starTally'),'54 / 54');
  await page.reload();
  assert(await page.evaluate(()=>$('play-burrows').title.includes('54 of 54 stars')));
  // Interrupt each screening in turn. Continue should start just that
  // screening, with no repeat after it is watched or skipped.
  await tap('play-burrows');await idle();
  await page.evaluate(()=>{save.best[17]++;writeSave()});
  const last=await before(17,-1);
  await page.keyboard.press(keys[last.key]);
  for(const which of [4,5]){
   await page.waitForFunction(n=>film?.which===n,which);
   await page.reload();await tap('play-burrows');
   assert.equal(await page.evaluate(()=>film.which),which);
   await tap('skip');
  }
  await idle();
  await page.reload();await tap('play-burrows');await idle();
  assert(await page.evaluate(()=>nextEnding()===0&&allStars()));
  assert.equal(await page.evaluate(()=>localStorage.getItem('wheek-v1')),original);
  assert.deepEqual(errors,[]);
  console.log(engine.name(),'save upgrade, undo, team resume, fresh hint, perfect first finish, interrupted scenes and replay pass.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
