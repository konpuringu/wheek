'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { levels, solve, root } = require('../tools/game.cjs');
const paths = levels.map(data => Array.from(solve(data), Number));

(async()=>{
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH})
 const p=await b.newPage({viewport:{width:1140,height:710},reducedMotion:'reduce'})
 let errors=[];
 p.on('pageerror',err=>{console.log(err);errors.push(err)});p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')console.log(m.text())});
 await p.context().setOffline(true);
 await p.route('**/*', r=>{
 if(r.request().isNavigationRequest())return r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(process.argv[2]||root+'/Wheek.html')});
 console.log('external request!',r.request().url());errors.push('External resource');return r.abort()})
 await p.goto('http://offline.test/')
 assert(await p.evaluate(()=>mode==='title'&&$('playText').textContent==='Play'))
 await p.click('#play')
 await p.evaluate(()=>document.fonts.ready);const start=Date.now()
 try{
 for(let [n,path] of paths.entries()){
  if(n>0)await p.click('#next',{timeout:5000});
  if(n===6||n===12){
    assert(await p.evaluate(n=>mode==='movie'&&film.which===n/6&&theme===n/6,n));
    console.log('Watching movie',await p.evaluate(()=>film.story.name));
    await p.waitForFunction(()=>mode==='game',null,{timeout:18000});
  }
  assert(await p.evaluate(i=>mode==='game'&&level===i&&s===l.start,n));
  await p.click('#hint');
  await p.waitForFunction(()=>hintPath.length>0,null,{timeout:15000});
  assert(await p.evaluate(x=>hintPath[0]===x,path[0]));
  for(let [j,d] of path.entries()){
   if(j&&j%2===0)await p.waitForFunction(j=>past.length>=j-1,j,{timeout:2200});
   await p.keyboard.press(['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','Space'][d]);
  }
  if(n===17)for(const z of [3,4]){
   await p.waitForFunction(z=>film?.which===z&&record?.src.buffer.duration>9&&songNow===z,z,{timeout:19000});
   assert.equal(await p.evaluate(()=>film.after),'victory');
   console.log('Watching',await p.evaluate(()=>[film.story.name,record.src.buffer.duration,record.src.loop]));
   await p.waitForFunction(z=>film?.which===z&&!$('endCard').hidden,z,{timeout:16000});
  }
  await p.waitForFunction(()=>mode==='complete'&&record,null,{timeout:8000})
  assert.equal(await p.locator('.prizes .lit').count(),3);
  assert.equal(await p.evaluate(()=>totalStars()),(n+1)*3);
  assert.equal(await p.evaluate(()=>!!save.celebrated),n===17);
  let result=await p.evaluate(()=>[level,save.best[level],mixer?.state,record?.src.buffer.duration,songNow]);
  console.log('Clear',n+1,...result,Date.now()-start);
  assert.equal(result[1],path.filter(x=>x!==4).length);
  assert.equal(result[2],'running');assert(result[3]>60);assert.equal(result[4],Math.floor(n/6))
 }
 await p.click('#next')
 assert.equal(await p.locator('.row .done').count(),18);
 assert.equal(await p.locator('.row .lit').count(),54);
 assert.equal(await p.locator('#starTally').textContent(),'54 / 54');
 await p.click('[data-stage="3"]');assert(await p.evaluate(()=>mode==='game'&&level===3))
 await p.reload();assert(await p.evaluate(()=>mode==='title'&&$('playText').textContent==='Continue'));await p.click('#play');await p.waitForFunction(()=>mode==='game'&&level===3)
 assert.equal(await p.evaluate(()=>save.best.filter(Boolean).length),18);
 assert(!errors.length);
 console.log('All stages, music, stage menu and reload pass.')
 }catch(err){console.error(err);console.log(await p.evaluate(()=>[mode,level,s,past.map(e=>e.d)]));process.exitCode=1}
 await b.close()
})()
