'use strict';
// Play across the world boundary on the same page. Seek the turn and film
// clocks to check every clear and gallery without waiting for animation.
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const {read}=require('../tools/game.cjs');

async function run(){
 const engine=process.argv.includes('--webkit')?webkit:chromium;
 const browser=await engine.launch({executablePath:engine===webkit?webkit.executablePath():process.env.CHROMIUM_PATH});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  const url='http://wheek.test/wheek/',errors=[];
  const html=read('index.html');
  page.on('pageerror',e=>errors.push(e));
  await page.route('**/*',r=>r.request().url()===url?
   r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
  await page.goto(url);
  assert.equal(await page.locator('#choices button').count(),2);
  assert(await page.isEnabled('#play'));
  assert(await page.isDisabled('#play-burrows'));
  assert(await page.evaluate(()=>{
   playGame(adventures[1]);
   return mode==='title'&&!localStorage.getItem('wheek-burrows-v1');
  }));
  await page.tap('#frontSound');await page.tap('#play');
  const play=async (picnic)=>page.evaluate(async picnic=>{
   const expect=(ok,where)=>{if(!ok)throw Error(world.name+' '+(level+1)+' '+where)};
   const seen=[];
   const gallery=()=>{
    $('pause').click();$('shorts').click();
    const actual=Array.from(document.querySelectorAll('.filmBtn'),b=>b.id);
    expect(actual.join()===seen.map(i=>'story'+i).join(),'unexpected gallery '+actual);
    $('return').click();$('resume').click();
   };
   const watch=()=>{
    while(film){
     seen.push(film.which);
     for(let t=0;t<film.story.end;t+=480){film.elapsed=t;film.last=time();world.runFilm(film.last)}
     $('skip').click();
    }
   };
   for(let n=0;n<18;n++){
    if(n)$('next').click();
    watch();expect(level===n&&mode==='game','failed to enter stage');
    gallery();
    // In the picnic take six extra steps on First Nibbles. The ordinary
    // ending and the next world should both be available at 52 stars.
    if(picnic&&!n)for(let i=0;i<3;i++){
     for(const d of [0,2]){move(d);world.stepGame(motion.start+motion.duration+1)}
    }
    let steps=0;
    while(mode==='game'){
     if(!hintPath.length)await getHint();
     expect(hintPath.length&&++steps<100,'no hint');
     move(hintPath[0]);world.stepGame(motion.start+motion.duration+1);
    }
    expect(mode==='win','did not finish');
    world.stepGame(winning+1400);watch();
    expect(mode==='complete','missing score');
    expect(rating(level)===(picnic&&!n?1:3),'wrong score');
    expect(available(adventures[1])===(!picnic||n===17),'gate changed early');
   }
   const report={seen,stars:totalStars()};
   $('toWorlds').click();
   return report;
  },picnic);
  assert.deepEqual(await play(true),{seen:[1,2,3],stars:52});
  assert(await page.isEnabled('#play-burrows'));
  assert(await page.evaluate(()=>document.activeElement===$('play-burrows')));
  const picnic=await page.evaluate(()=>localStorage.getItem('wheek-v1'));
  await page.keyboard.press('Enter');
  assert(await page.evaluate(()=>world.id==='burrows'&&level===0&&totalStars()===0));
  assert.deepEqual(await play(false),{seen:[0,1,2,3,4,5],stars:54});
  assert.equal(await page.evaluate(()=>localStorage.getItem('wheek-v1')),picnic);
  await page.reload();await page.tap('#play-burrows');
  assert(await page.evaluate(()=>level===17&&totalStars()===54&&nextEnding()===0));
  await page.tap('#pause');await page.tap('#shorts');
  assert.equal(await page.locator('.filmBtn').count(),6);
  await page.tap('#return');await page.tap('#backTitle');await page.tap('#play');
  await page.tap('#pause');await page.tap('#shorts');
  assert.equal(await page.locator('.filmBtn').count(),3);

  // Reconstruct a pre-combination save, with a hole in an otherwise
  // complete scorecard. The last level on its own cannot unlock a world.
  await page.evaluate(()=>{
   const best=Array(18).fill(99);best[3]=null;
   localStorage.setItem('wheek-v1',JSON.stringify({stage:17,best,moves:[]}));
  });
  await page.reload();assert(await page.isDisabled('#play-burrows'));
  await page.evaluate(()=>{
   localStorage.setItem('wheek-v1',JSON.stringify({stage:17,best:Array(18).fill(99),moves:[]}));
  });
  await page.reload();assert(await page.isEnabled('#play-burrows'));
  await page.tap('#play');await page.tap('#pause');await page.tap('#shorts');
  assert.equal(await page.locator('.filmBtn').count(),3);
  assert.deepEqual(errors,[]);
  console.log(engine.name(),'36 clears via hints, unlock at 52 stars, all galleries, saved progress, one-star and incomplete legacy saves pass.');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
