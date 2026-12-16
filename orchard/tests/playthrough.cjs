'use strict';
const assert = require('node:assert/strict');
const {chromium, webkit, devices} = require('playwright');
const {read} = require('../tools/game.cjs');
const {follow} = require('../../tests/controls.cjs');
const live = process.argv.includes('--live');
const wk = process.argv.includes('--webkit');
const engine = wk?webkit:chromium;

async function test() {
  const browser = await engine.launch(wk?{}:{executablePath:process.env.CHROMIUM_PATH});
  try {
    const origin='http://orchard.test';
    const legacy=['wheek-v1','wheek-burrows-v1'].map((name,i)=>({
      name, value:JSON.stringify({best:[7,11+i],stage:2,moves:[2,1]})
    }));
    const p=await browser.newPage({...devices['iPhone 14'],deviceScaleFactor:1,reducedMotion:'reduce',
      storageState:{cookies:[],origins:[{origin,localStorage:legacy}]}});
    p.setDefaultTimeout(12000);
    const errors=[], standalone=read('Wheek.html');
    p.on('pageerror',e=>{errors.push(e.message);console.error(e)});
    p.on('console',m=>{if (m.type()==='warning' && m.text().includes('Music unavailable')) errors.push(m.text())});
    await p.route('**/*',r=>r.request().url()===origin+'/Wheek.html' ?
      r.fulfill({contentType:'text/html; charset=utf-8',body:standalone}):r.abort());
    const tap=id=>p.tap('#'+id);
    const settle=async n=>p.waitForFunction(n=>!motion&&!queue.length&&past.length===n,n);
    const gallery=async count=>{
      await tap('pause');
      await tap('shorts');
      assert.equal(await p.locator('.filmBtn').count(),count);
      await tap('return');
      await tap('resume');
    };
    const music=async i=>p.waitForFunction(i=>songNow===i && record?.src.buffer.duration>(i?11:89)
      && record.src.loop===(i===0),i);
    const screen=async i=>{
      await p.waitForFunction(i=>mode==='movie'&&film.which===i,i,{timeout:22000});
      await music(i);
      assert.equal(await p.evaluate(i=>reached(i),i),true);
      if (!live) {
        // Advance through every expression, sound and prop, then use the skip button.
        await p.evaluate(()=>{
          for (let at=film.elapsed;at<film.story.end-600;at+=140) {
            film.elapsed=at;
            film.last=time();
            world.runFilm(film.last);
          }
        });
        await tap('skip');
      }
    };
    await p.goto(origin+'/Wheek.html');
    assert.deepEqual(await p.evaluate(()=>adventures.map(w=>w.id)),['orchard']);
    assert.equal(await p.evaluate(()=>reduce.matches),true);
    await tap('play');
    await music(0);
    await tap('pause');
    await p.getByRole('radio',{name:'Full',exact:true}).tap();
    assert.equal(await p.evaluate(()=>reduce.matches),false);
    await tap('resume');
    await gallery(0);
    await tap('map');
    assert.equal(await p.locator('[data-stage]').count(),6);
    assert.equal(await p.locator('[data-stage]:disabled').count(),5);
    await tap('close');
    // A single long swipe must not continue across the next snow patch.
    const r=await p.locator('#board').boundingBox();
    await p.mouse.move(r.x+r.width*.19,r.y+r.height*.6);
    await p.mouse.down();
    await p.mouse.move(r.x+r.width*.8,r.y+r.height*.6,{steps:8});
    await p.mouse.up();
    await settle(1);
    assert.equal(await p.evaluate(()=>s.p),30);
    await p.reload();
    assert.equal(await p.evaluate(()=>reduce.matches),false);
    await tap('play');
    await settle(1);
    assert.equal(await p.evaluate(()=>s.p),30);
    await p.tap('#pad [data-dir="0"]');
    await settle(2);
    assert.equal(await p.innerText('#hayCount'),'1/2');
    await tap('undo');
    assert.equal(await p.innerText('#hayCount'),'0/2');
    // Tap a snack partway along the ice. The pig continues to the snow.
    const at=await p.evaluate(()=>{
      const b=board.getBoundingClientRect(),[x,y]=xy(21);
      return [b.left+b.width*(x+20)/CW,b.top+b.height*(y+20)/CH];
    });
    await p.touchscreen.tap(...at);
    await settle(2);
    assert.equal(await p.evaluate(()=>s.p),12);
    assert.equal(await p.innerText('#hayCount'),'1/2');
    await p.keyboard.press('r');
    await p.keyboard.press('ArrowDown');
    await settle(1);
    await tap('hint');
    await p.waitForFunction(()=>hintPath.length===1);
    assert(await p.evaluate(()=>!!transition(l,s,hintPath[0])));
    await tap('restart');
    const finishWithHints=()=>p.evaluate(async()=>{
      for (let n=0; mode==='game'&&n<60; n++) {
        await getHint();
        if (hintPath.length!==1) throw Error('Missing hint in '+l.title);
        move(hintPath[0]);
        if (!motion || motion.bump) throw Error('Invalid hint');
        world.stepGame(motion.start+motion.duration+1);
      }
      if (mode!=='win') throw Error('No carrot');
      world.stepGame(winning+1400);
    });
    // Also exercise the case where the last missing stars come from
    // replaying an early puzzle after the regular ending.
    if (!live) {
      await follow(p,[1,3]);
      await settle(2);
    }
    const results=[5,8,9,12,13,17];
    for (let i=0; i<results.length; i++) {
      if (i===4) await screen(0);
      await p.waitForFunction(i=>mode==='game'&&level===i,i);
      if (i===4) {
        await gallery(1);
        await tap('swap');
        await settle(1);
        assert.equal(await p.innerText('#moves'),'0');
        assert.equal(await p.evaluate(()=>s.turn),1);
        await p.keyboard.press('z');
      }
      if (live) {
        await follow(p,await p.evaluate(()=>Array.from(routes[level],Number)));
      } else {
        await finishWithHints();
      }
      if (i===5) {
        await screen(1);
        if (live) await screen(2);
      }
      await p.waitForFunction(()=>mode==='complete',null,{timeout:20000});
      const extra=(!live && i===0)?2:0;
      assert.equal(await p.locator('.prizes .lit').count(),extra?2:3);
      assert.equal(await p.evaluate(()=>save.best[level]),results[i]+extra);
      console.log(engine.name(),i+1,await p.evaluate(()=>l.title),results[i]+extra,'moves');
      await tap('next');
    }
    if (!live) {
      assert.equal(await p.innerText('#starTally'),'17 / 18');
      assert(await p.evaluate(()=>!save.celebrated&&save.reached===3));
      await p.tap('[data-stage="0"]');
      await gallery(2);
      await finishWithHints();
      await screen(2);
      await p.waitForFunction(()=>mode==='complete');
      assert.equal(await p.innerText('#modalTitle'),'Perfect glide!');
      await tap('allStages');
    }
    assert.equal(await p.innerText('#starTally'),'18 / 18');
    assert(await p.evaluate(()=>save.celebrated && allStars() && save.reached===7));
    await p.tap('[data-stage="0"]');
    await gallery(3);
    await tap('pause');
    await tap('backTitle');
    await p.reload();
    await tap('play');
    await gallery(3);
    assert.deepEqual(await p.evaluate(names=>names.map(n=>localStorage.getItem(n)),legacy.map(l=>l.name)),
      legacy.map(l=>l.value));
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'standalone, controls, audio, save isolation, cartoons and 18 stars passed');
  } finally {
    await browser.close();
  }
}
test().catch(e=>{console.error(e);process.exitCode=1});
