'use strict';
// The shortcut grants entry only. No score, stage, gallery or checkpoint writes.
const assert=require('node:assert/strict');
const {chromium,webkit,devices}=require('playwright');
const {read}=require('../tools/game.cjs');

async function run(){
 const wk=process.argv.includes('--webkit'),engine=wk?webkit:chromium;
 const browser=await engine.launch(wk?{}:{executablePath:process.env.CHROMIUM_PATH});
 try{
  const p=await browser.newPage({...devices['iPhone 14'],deviceScaleFactor:1});
  const url='http://test.wheek/wheek/',html=read('index.html'),errors=[];
  p.on('pageerror',e=>errors.push(e));
  // The native iOS loupe isn't visible to Playwright. Observe which starts
  // the game cancels, then verify those same touches still play normally.
  await p.addInitScript(()=>{
   window.touchStarts=[];
   window.addEventListener('touchstart',e=>window.touchStarts.push(e.defaultPrevented));
  });
  const starts=()=>p.evaluate(()=>window.touchStarts.splice(0));
  await p.route('**/*',r=>r.request().isNavigationRequest()?
   r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
  const tap=id=>p.tap('#'+id);
  const checkTouch=async selector=>{
   const guarded=await p.locator(selector).evaluate(el=>{
    const style=getComputedStyle(el);
    return (style.webkitUserSelect||style.userSelect)==='none'&&
     (!CSS.supports('-webkit-touch-callout','none')||style.getPropertyValue('-webkit-touch-callout')==='none')&&
     !el.dispatchEvent(new Event('selectstart',{bubbles:true,cancelable:true}))&&
     !el.dispatchEvent(new PointerEvent('contextmenu',{pointerType:'touch',bubbles:true,cancelable:true}));
   });
   assert(guarded,'Native selection or touch menu enabled on '+selector);
  };
  const passes=()=>p.locator('#choices button:enabled').count();
  const saves=()=>p.evaluate(()=>adventures.map(w=>localStorage.getItem(w.saveKey)));
  const tile=async i=>{
   const point=await p.evaluate(i=>{
    const r=board.getBoundingClientRect(),[x,y]=xy(i);
    return [r.x+(x+20)*r.width/CW,r.y+(y+20)*r.height/CH];
   },i);
   await p.touchscreen.tap(...point);
   await p.waitForFunction(()=>!motion&&!queue.length);
  };
  const back=async()=>{await tap('pause');await tap('backTitle')};
  await p.goto(url+'#all-worlds');
  assert(await p.isVisible('#worldPass'));
  await checkTouch('#passCopy');
  assert.equal(await passes(),1);
  await tap('passCancel');
  await p.reload();
  assert(await p.isHidden('#worldPass'));
  assert.equal(await passes(),1);
  await tap('wordTap');await tap('wordTap');
  assert(await p.isHidden('#worldPass'));
  await tap('wordTap');
  assert(await p.isVisible('#worldPass'));
  assert.deepEqual(await starts(),[false,true,true]);
  assert.equal(await passes(),1);
  await tap('passConfirm');
  assert.equal(await passes(),3);
  assert.deepEqual(await saves(),[null,null,null]);
  await p.reload();
  assert.equal(await passes(),3);
  await tap('play-orchard');
  await checkTouch('#board');
  await checkTouch('#hint');
  await tap('map');
  assert.equal(await p.locator('[data-stage]:disabled').count(),17);
  await tap('close');await tap('pause');
  await checkTouch('#content a[download]');
  await tap('shorts');
  assert.equal(await p.locator('.filmBtn').count(),0);
  await tap('return');await tap('resume');
  // The distant ring needs several glides. A tap on nearby ice starts only one.
  await starts();
  await tile(15);
  assert.deepEqual(await p.evaluate(()=>[s.p,past.length,totalStars()]),[28,0,0]);
  await tile(29);
  assert.deepEqual(await p.evaluate(()=>[s.p,past.length]),[30,1]);
  assert.deepEqual(await starts(),[true,true]);
  await back();
  // The other worlds still find the full path to a snack in one tap.
  for(const id of ['play','play-burrows']){
   await tap(id);
   if(id==='play'){
    await starts();
    for(let i=0;i<2;i++)await p.tap('#pad [data-dir="0"]');
    await p.waitForFunction(()=>!motion&&!queue.length);
    assert.equal(await p.evaluate(()=>past.length),2);
    await tap('undo');await tap('undo');
    assert.equal(await p.evaluate(()=>past.length),0);
    assert.deepEqual(await starts(),[true,true,false,true]);
   }
   await tile(10);
   assert.deepEqual(await p.evaluate(()=>[s.p,past.length,totalStars()]),[10,2,0]);
   await back();
  }
  const before=await saves();
  await p.focus('#wordTap');
  for(let i=0;i<3;i++)await p.keyboard.press('Enter');
  assert.equal(await p.innerText('#passConfirm'),'Restore world locks');
  await tap('passConfirm');
  assert.equal(await passes(),1);
  await p.reload();
  assert.equal(await passes(),1);
  assert.deepEqual(await saves(),before);
  await p.goto(url+'#all-worlds');
  await tap('passConfirm');
  assert.deepEqual(await saves(),before);
  await p.keyboard.press('Enter');
  assert.deepEqual(await p.evaluate(()=>[world.id,s.p,past.length]),['orchard',30,1]);
  await back();await p.reload();
  assert.equal(await passes(),3);
  assert.deepEqual(errors,[]);
  console.log(engine.name(),'shortcut, restore, three independent checkpoints and per-world taps pass.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
