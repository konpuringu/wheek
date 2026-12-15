'use strict';
// Play the self-contained edition with all network requests disabled.
const {follow}=require('../../tests/controls.cjs');
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const {read,levels,solve}=require('../tools/game.cjs');

async function play(){
 const wk=process.argv.includes('--webkit'),engine=wk?webkit:chromium;
 const browser=await engine.launch({executablePath:wk?webkit.executablePath():process.env.CHROMIUM_PATH});
 const errors=[];
 try{
  const page=await browser.newPage({hasTouch:true,viewport:{width:390,height:844}});
  page.setDefaultTimeout(16000);
  page.on('pageerror',e=>{console.error(e);errors.push(e)});
  const url='http://offline.test/Wheek.html';
  const picnic=JSON.stringify({best:Array(18).fill(100),stage:17,moves:[]});
  await page.addInitScript(data=>localStorage.setItem('wheek-v1',data),picnic);
  await page.route('**/*',r=>{
   if(r.request().url()===url)return r.fulfill({contentType:'text/html; charset=utf-8',body:read('../Wheek.html')});
   errors.push(r.request().url());return r.abort();
  });
  const tap=id=>page.tap('#'+id),wait=(fn,arg)=>page.waitForFunction(fn,arg);
  const idle=()=>wait(()=>!motion&&!queue.length);
  const step=async d=>{await follow(page,[d]);await idle()};
  async function tile(cell){
   const point=await page.evaluate(i=>{
    const r=board.getBoundingClientRect(),[x,y]=xy(i);
    return [r.x+(x+20)*r.width/CW,r.y+(y+20)*r.height/CH];
   },cell);
   await page.touchscreen.tap(...point);await idle();
  }
  await page.goto(url);
  assert.match(await page.getAttribute('#play-burrows','title'),/^Play /);
  await tap('play-burrows');
  await wait(()=>record?.src.buffer.duration>80);
  assert(await page.evaluate(()=>mixer.state==='running'&&record.src.loop));
  assert(await page.evaluate(()=>goals.every((g,i)=>rating(i,g)===3&&rating(i,g+1)===2&&rating(i,g+4)===2&&rating(i,g+5)===1)));
  await tap('sound');assert(await page.evaluate(()=>save.muted));await tap('sound');
  await page.tap('#pad button[data-dir="1"]');await idle();
  assert(await page.evaluate(()=>active(s)===29&&s.dug!==0));
  const box=await page.locator('#board').boundingBox();
  await page.mouse.move(box.x+box.width*.5,box.y+box.height*.5);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width*.58,box.y+box.height*.5);
  await page.mouse.up();await idle();
  assert(await page.evaluate(()=>active(s)===30));
  await tile(31);assert(await page.evaluate(()=>active(s)===31&&s.rocks[0]===50));
  await tap('restart');
  await tile(28);assert(await page.evaluate(()=>popcorn[0]>0&&past.length===0));
  await tile(10);await wait(()=>past.length===2&&!motion);
  assert(await page.evaluate(()=>s.ate&&s.dug&&active(s)===10));
  await tap('undo');assert(await page.evaluate(()=>!s.ate&&s.dug));
  await page.reload();
  assert.match(await page.getAttribute('#play-burrows','title'),/^Continue /);
  await tap('play-burrows');assert(await page.evaluate(()=>s.dug&&past.length===1));
  await tap('restart');
  // Undo the entire push, including its gravity cascade, while it is falling.
  await step(1);await step(1);
  const before=await page.evaluate(()=>JSON.stringify(s));
  await page.keyboard.press('ArrowRight');
  await wait(()=>motion?.events.some(e=>e.kind==='fall'));
  await page.keyboard.press('KeyZ');await idle();
  assert.equal(await page.evaluate(()=>JSON.stringify(s)),before);
  await tap('restart');
  await tap('pause');await tap('help');await tap('return');
  await tap('shorts');assert.equal(await page.locator('.filmBtn').count(),0);await tap('return');await tap('resume');
  await tap('map');assert.equal(await page.locator('[data-stage]:disabled').count(),17);await tap('close');
  await page.setViewportSize({width:1220,height:790});
  for(const [n,data] of levels.entries()){
   if(n)await tap('next');
   const intro=[4,6,9,12].indexOf(n);
   if(intro!==-1){
    await wait(i=>mode==='movie'&&film.which===i,intro);
    await page.waitForFunction(()=>mode==='game',null,{timeout:37000});
   }
   await wait(n=>songNow===Math.floor(n/6)&&record?.src.loop,n);
   if(n===4){
    await tile(43);assert(await page.evaluate(()=>s.turn===1&&$('moves').textContent==='0'));
    await tap('undo');assert(await page.evaluate(()=>s.turn===0));
   }
   assert(await page.evaluate(i=>mode==='game'&&level===i&&past.length===0,n));
   if(n===2){
    for(const d of [3,3,0])await step(d);
    await tap('hint');await wait(()=>rescue===2);
    await tap('hint');assert(await page.evaluate(()=>past.length===2&&rescue<0));
    await tap('restart');
   }
   if(n===0){
    // Six extra moves. One star still unlocks stage two.
    for(const d of [3,1,3,1,3,1])await step(d);
    // Go off the baked route to exercise a new shortest-path hint.
    await step(3);await tap('hint');await wait(()=>hintPath.length>0);
    assert(await page.evaluate(()=>cache.has(keyOf(s))));
    await tap('undo');
   }
   const path=Array.from(solve(data),Number);
   await tap('hint');await wait(()=>hintPath.length>0);
   assert.equal(await page.evaluate(()=>hintPath[0]),path[0]);
   await follow(page,path);await idle();
   if(n===17){
    await wait(()=>mode==='movie'&&film.which===4&&songNow===3&&record&&!record.src.loop);
    await page.waitForFunction(()=>!$('endCard').hidden,null,{timeout:42000});
    await wait(()=>mode==='complete');
   }else await wait(()=>mode==='complete');
   assert.equal(await page.locator('.prizes .lit').count(),n===0?1:3);
   const best=await page.evaluate(()=>save.best[level]);
   assert.equal(best,path.filter(d=>d!==4).length+(n===0?6:0));
   console.log(engine.name(),data[0],best,'moves');
  }
  await tap('next');assert.equal(await page.textContent('#starTally'),'52 / 54');
  await page.click('[data-stage="0"]');
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const d of Array.from(solve(levels[0]),Number))await step(d);
  await wait(()=>mode==='movie'&&film.which===5&&songNow===4&&record&&!record.src.loop);
  await page.waitForFunction(()=>!$('endCard').hidden,null,{timeout:46000});
  assert.equal(await page.locator('#nearProps use[visibility="visible"]').count(),108);
  await wait(()=>mode==='complete');
  assert(await page.evaluate(()=>allStars()&&totalStars()===54));
  await tap('allStages');assert.equal(await page.textContent('#starTally'),'54 / 54');
  await page.click('[data-stage="4"]');await tap('pause');await tap('shorts');
  for(let i=0;i<6;i++){
   await tap('story'+i);await tap('skip');await wait(()=>mode==='shorts');
   assert(await page.evaluate(()=>!film&&$('endCard').hidden&&!$('nearProps').childElementCount));
  }
  await page.reload();
  await tap('play-burrows');
  assert(await page.evaluate(()=>allStars()&&save.stage===4));
  assert.equal(await page.evaluate(()=>localStorage.getItem('wheek-v1')),picnic);
  assert.deepEqual(errors,[]);
  console.log('Star thresholds, progression, hints, rewind, touch, cutscenes, audio and saves pass.');
 }finally{await browser.close()}
}
play().catch(e=>{console.error(e);process.exitCode=1});
