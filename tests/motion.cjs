'use strict';
// Exercise both animation paths with an iPhone-sized, motion-sensitive browser.
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const {read}=require('../tools/game.cjs');

async function run(){
 const wk=process.argv.includes('--webkit'),engine=wk?webkit:chromium;
 const browser=await engine.launch(wk?{}:{executablePath:process.env.CHROMIUM_PATH});
 try{
  const origin='http://motion.test',file=process.argv.includes('--standalone')?'Wheek.html':'index.html';
  const localStorage=[
   {name:'wheek-muted',value:'1'},
   {name:'wheek-v1',value:JSON.stringify({best:Array(18).fill(100),stage:0,moves:[1]})},
   {name:'wheek-burrows-v1',value:JSON.stringify({best:[],stage:0,reached:1})}
  ];
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,
   reducedMotion:'reduce',storageState:{cookies:[],origins:[{origin,localStorage}]}});
  const errors=[],html=read(file);
  page.on('pageerror',e=>errors.push(e));
  await page.route('**/*',r=>r.request().url()===origin+'/'+file?
   r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
  const tap=id=>page.tap('#'+id);
  const radio=name=>page.getByRole('radio',{name,exact:true});
  const check=async reduced=>{
   await page.waitForFunction(on=>reduce.matches===on&&
    (getComputedStyle(document.querySelector('#biscuit .bob')).animationName==='none')===on,reduced);
  };
  const snapshot=()=>page.evaluate(()=>[localStorage.getItem('wheek-v1'),localStorage.getItem('wheek-burrows-v1')]);
  await page.goto(origin+'/'+file);await check(false);
  await tap('play');await tap('pause');
  assert(await radio('Full').isChecked());
  const before=await snapshot();
  await radio('System').tap();await check(true);
  await radio('Full').tap();await check(false);
  assert(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  assert.deepEqual(await snapshot(),before);
  await tap('resume');
  assert.equal(await page.evaluate(()=>{move(3);return motion.duration}),122);
  await page.reload();await check(false);
  await tap('play-burrows');await tap('pause');assert(await radio('Full').isChecked());
  await tap('shorts');await tap('story0');
  // Biscuit jumps at the punchline of The Echo, even with iOS motion reduced.
  assert(await page.evaluate(()=>{
   film.elapsed=7365;film.last=time();world.runFilm(film.last);
   return $('biscuit').transform.baseVal.getItem(0).matrix.f < -95;
  }));
  await tap('skip');await tap('return');await tap('resume');
  assert(await page.evaluate(()=>{move(1);return motion.dig&&motion.travel>100}));
  await page.waitForFunction(()=>!motion);
  await tap('pause');await radio('Reduced').tap();await check(true);
  await page.emulateMedia({reducedMotion:'no-preference'});await check(true);
  await page.reload();await check(true);
  await tap('play-burrows');await tap('pause');assert(await radio('Reduced').isChecked());
  await page.setViewportSize({width:667,height:375});
  assert(await page.evaluate(()=>{const w=$('window');return w.scrollHeight<=w.clientHeight+1}));
  await radio('System').tap();await check(false);
  await page.emulateMedia({reducedMotion:'reduce'});await check(true);
  await page.reload();await check(true);
  await page.emulateMedia({reducedMotion:'no-preference'});await check(false);
  assert.deepEqual(errors,[]);
  console.log(engine.name(),file,'full motion default, saved settings, cutscene, saved progress and device changes pass.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
