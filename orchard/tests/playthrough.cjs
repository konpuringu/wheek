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
      name, value:JSON.stringify({best:Array(18).fill(99+i),stage:2,moves:[2,1]})
    }));
    const p=await browser.newPage({...devices['iPhone 14'],deviceScaleFactor:1,reducedMotion:'reduce',
      storageState:{cookies:[],origins:[{origin,localStorage:legacy}]}});
    p.setDefaultTimeout(23000);
    const errors=[], standalone=read('Wheek.html');
    p.on('pageerror',e=>{errors.push(e.message);console.error(e)});
    p.on('console',m=>{if (m.type()==='warning' && m.text().includes('Music unavailable')) errors.push(m.text())});
    await p.route('**/*',r=>r.request().url()===origin+'/Wheek.html' ?
      r.fulfill({contentType:'text/html; charset=utf-8',body:standalone}):r.abort());
    const tap=id=>p.tap('#'+id);
    const tapTile=async i=>{
      const at=await p.evaluate(i=>{
        const b=board.getBoundingClientRect(),[x,y]=xy(i);
        return [b.left+b.width*(x+20)/CW,b.top+b.height*(y+20)/CH];
      },i);
      await p.touchscreen.tap(...at);
      await p.waitForFunction(()=>!motion&&!queue.length);
    };
    const settle=async n=>p.waitForFunction(n=>!motion&&!queue.length&&past.length===n,n);
    const gallery=async count=>{
      await tap('pause');
      await tap('shorts');
      assert.equal(await p.locator('.filmBtn').count(),count);
      await tap('return');
      await tap('resume');
    };
    const music=async i=>p.waitForFunction(i=>songNow===i && record?.src.buffer.duration>(i<3?80:11)
      && record.src.loop===(i<3),i);
    const screen=async i=>{
      await p.waitForFunction(i=>mode==='movie'&&film.which===i,i,{timeout:22000});
      await music([0,3,1,2,2,4,5][i]);
      assert.equal(await p.evaluate(i=>reached(i),i),true);
      if (!live) {
        // Advance through every expression, sound and prop, then use the skip button.
        await p.evaluate(()=>{
          for (let at=film.elapsed;at<film.story.end-1600;at+=140) {
            film.elapsed=at;
            film.last=time();
            world.runFilm(film.last);
          }
        });
        await tap('skip');
      }
    };
    await p.goto(origin+'/Wheek.html');
    assert.deepEqual(await p.evaluate(()=>adventures.map(w=>w.id)),['picnic','burrows','orchard']);
    assert.equal(await p.evaluate(()=>reduce.matches),false);
    await tap('play-orchard');
    await music(0);
    await tap('pause');
    assert(await p.getByRole('radio',{name:'Full',exact:true}).isChecked());
    assert.equal(await p.evaluate(()=>reduce.matches),false);
    await tap('resume');
    await gallery(0);
    await tap('map');
    assert.equal(await p.locator('[data-stage]').count(),18);
    assert.equal(await p.locator('[data-stage]:disabled').count(),17);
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
    await tap('play-orchard');
    await settle(1);
    assert.equal(await p.evaluate(()=>s.p),30);
    await p.tap('#pad [data-dir="0"]');
    await settle(2);
    assert.equal(await p.innerText('#hayCount'),'1/2');
    await tap('undo');
    assert.equal(await p.innerText('#hayCount'),'0/2');
    // Tap a snack partway along the ice. The pig continues to the snow.
    await tapTile(21);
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
    const results=[5,8,9,12,13,17,10,13,15,16,17,20,14,17,18,19,22,25];
    const cartoons=[4,6,9,12,15];
    for (let i=0; i<results.length; i++) {
      if (cartoons.includes(i)) await screen(cartoons.indexOf(i));
      await p.waitForFunction(i=>mode==='game'&&level===i,i);
      await music(Math.floor(i/6));
      if (cartoons.includes(i)) await gallery(cartoons.indexOf(i)+1);
      // These taps used to plan several glides, sometimes spending two stars.
      const distant={1:41,3:33,7:2,13:31};
      if (i in distant) {
        const before=await p.evaluate(()=>JSON.stringify(s));
        await tapTile(distant[i]);
        assert.equal(await p.evaluate(()=>JSON.stringify(s)),before);
        assert.equal(await p.innerText('#moves'),'0');
        assert.equal(await p.evaluate(()=>past.length),0);
      }
      if (i===3) {
        // Approach the snowball, then nudge it with a separate tap.
        for (const tile of [26,44,42,33]) await tapTile(tile);
        assert.deepEqual(await p.evaluate(()=>[s.p,s.ball,past.length]),[33,24,4]);
        await tap('restart');
      }
      if (i===4) {
        await tapTile(7);
        assert.deepEqual(await p.evaluate(()=>[s.turn,past.length]),[1,1]);
        await tap('undo');
        await tap('swap');
        await settle(1);
        assert.equal(await p.innerText('#moves'),'0');
        assert.equal(await p.evaluate(()=>s.turn),1);
        await p.keyboard.press('z');
      }
      if (i===6 || i===12) {
        // A wind turn and an entire glide over star snow each cost one move.
        await tapTile(i===6?32:39);
        await settle(1);
        assert.deepEqual(await p.evaluate(()=>[s.p,s.ate,s.spent]),i===6?[5,2,0]:[39,0,1]);
        assert.equal(await p.innerText('#moves'),'1');
        await tap('undo');
        assert.deepEqual(await p.evaluate(()=>[s.ate,s.spent]),[0,0]);
        await tap('pause');
        await tap('help');
        assert.match(await p.innerText('#content'),/against the wind/);
        assert.equal((await p.innerText('#content')).includes('Star snow'),i===12);
        await tap('return');
        await tap('resume');
      }
      if (i===7) {
        await tapTile(49);
        await tapTile(7); // One tap through two wind turns.
        assert.deepEqual(await p.evaluate(()=>[s.p,past.length]),[7,2]);
        await tap('restart');
      }
      if (live) {
        await follow(p,await p.evaluate(()=>Array.from(routes[level],Number)));
      } else {
        await finishWithHints();
      }
      if (i===17) {
        await screen(5);
        if (live) await screen(6);
      }
      await p.waitForFunction(()=>mode==='complete',null,{timeout:20000});
      const message=await p.innerText('#content p');
      assert(message.length>5 && !message.includes('undefined'));
      const extra=(!live && i===0)?2:0;
      assert.equal(await p.locator('.prizes .lit').count(),extra?2:3);
      assert.equal(await p.evaluate(()=>save.best[level]),results[i]+extra);
      console.log(engine.name(),i+1,await p.evaluate(()=>l.title),results[i]+extra,'moves');
      await tap('next');
    }
    if (!live) {
      assert.equal(await p.innerText('#starTally'),'53 / 54');
      assert(await p.evaluate(()=>!save.celebrated&&save.reached===63));
      await p.tap('[data-stage="0"]');
      await gallery(6);
      await finishWithHints();
      await screen(6);
      await p.waitForFunction(()=>mode==='complete');
      assert.equal(await p.innerText('#modalTitle'),'Perfect glide!');
      await tap('allStages');
    }
    assert.equal(await p.innerText('#starTally'),'54 / 54');
    assert(await p.evaluate(()=>save.celebrated && allStars() && save.reached===127));
    await p.tap('[data-stage="0"]');
    await gallery(7);
    await tap('pause');
    await tap('shorts');
    if (!live) {
      // Replay the medal ceremony, then skip straight into another cartoon.
      await tap('story6');
      await p.evaluate(()=>{
        const seek=at=>{film.elapsed=at;film.last=time();world.runFilm(film.last)};
        seek(3200);
        for (const [i,id] of ['biscuit','pepper'].entries()) {
          const rings=$(id).querySelectorAll('.scarf #medal'+i);
          if (rings.length!==1) throw Error('Expected one medal on '+id+'’s scarf');
          const ring=rings[0].getBoundingClientRect(),nose=$(id).querySelector('.snout').getBoundingClientRect();
          if (!ring.width || (i?ring.left<nose.right:ring.right>nose.left)) throw Error('Medal overlaps '+id+'’s face');
        }
        seek(7200);
        for (const i of [0,1]) {
          if ($('medal'+i).getBoundingClientRect().width || !$('prize'+i).getBoundingClientRect().width)
            throw Error('Only the gold rings should disappear at the crunch');
        }
      });
      await tap('skip');
      assert.equal(await p.locator('#prize0,#prize1').count(),0);
    }
    await tap('story4');
    await screen(4);
    await p.waitForFunction(()=>mode==='shorts');
    await music(0);
    assert.deepEqual(await p.evaluate(()=>[level,theme,past.length]),[0,0,0]);
    await tap('return');
    await tap('backTitle');
    await p.reload();
    await tap('play-orchard');
    await gallery(7);
    assert.deepEqual(await p.evaluate(names=>names.map(n=>localStorage.getItem(n)),legacy.map(l=>l.name)),
      legacy.map(l=>l.value));
    // A completed six-stage preview should go to the village. Its medal
    // scene must never unlock a full-game ending or another cartoon.
    const preview={stage:5,moves:[],best:results.slice(0,6),reached:7,celebrated:true,bonusPending:true,orchardEnding:true};
    await p.evaluate(data=>localStorage.setItem(saveKey,JSON.stringify(data)),preview);
    await p.reload();
    await tap('play-orchard');
    assert.deepEqual(await p.evaluate(()=>[level,mode,totalStars(),save.reached,save.celebrated]),[6,'game',18,3,false]);
    await gallery(2);
    await p.evaluate(data=>localStorage.setItem(saveKey,JSON.stringify(data)),{
      ...preview,stage:1,best:[5],moves:[1],reached:0
    });
    await p.reload();
    await tap('play-orchard');
    assert.deepEqual(await p.evaluate(()=>[level,mode,past.length,s.p,totalStars()]),[1,'game',1,7,3]);
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'standalone, controls, audio, save isolation, cartoons and 54 stars passed');
  } finally {
    await browser.close();
  }
}
test().catch(e=>{console.error(e);process.exitCode=1});
