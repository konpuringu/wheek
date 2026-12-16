'use strict';

// Serve at a project subpath just like GitHub Pages. Shut the server down
// before relaunching so a passing test cannot depend on a network request.
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit, devices } = require('playwright');
const { root } = require('../tools/game.cjs');

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.png': 'image/png', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json'
};
function serve(req, res) {
  const url = new URL(req.url, 'http://127.0.0.1');
  const file = url.pathname.slice('/wheek/'.length) || 'index.html';
  if (!url.pathname.startsWith('/wheek/') || !/^(index\.html|Wheek\.html|manifest\.webmanifest|sw\.js|icons\/[\w-]+\.png|tune\d\.mp3|burrows\/(?:grotto|honeybell|starfall|duet|parade)\.mp3|orchard\/(?:mittens|bell|sky|lap|half|crunch)\.mp3)$/.test(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)], 'Cache-Control': 'no-store' });
  res.end(fs.readFileSync(path.join(root, file)));
}

async function run() {
  const wk = process.argv.includes('--webkit');
  const engine = wk ? webkit : chromium;
  const browser = await engine.launch({executablePath: wk ? webkit.executablePath() : process.env.CHROMIUM_PATH});
  const server = http.createServer(serve);
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const site = 'http://127.0.0.1:' + server.address().port + '/wheek/';
    const ctx = await browser.newContext({...devices['iPhone 14'], deviceScaleFactor: 1});
    const errors = [];
    ctx.on('page', p => {
      p.on('pageerror', e => {errors.push(e); console.error(e)});
      p.on('console', m => { if (['warning','error'].includes(m.type())) console.log(m.text()); });
    });
    const ready = p => p.waitForSelector('#offlineStatus[data-state="ready"]', {timeout:15000});
    const first = await ctx.newPage();
    await first.goto(site);
    await ready(first);
    assert.equal(await first.locator('link[rel=apple-touch-icon]').getAttribute('sizes'), '180x180');
    assert.equal(await first.evaluate(() => navigator.serviceWorker.controller.scriptURL), site + 'sw.js');
    await first.tap('#play');
    await first.keyboard.press('ArrowRight');
    await first.waitForFunction(() => past.length === 1 && !motion);
    const position = await first.evaluate(() => JSON.stringify(s));
    console.log(engine.name(), 'installed and saved the first move');
    await first.close();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));

    const page = await ctx.newPage();
    await page.goto(site);
    await ready(page);
    assert.match(await page.getAttribute('#play','title'),/^Continue /);
    await page.tap('#play');
    assert.equal(await page.evaluate(() => JSON.stringify(s)), position);
    await page.waitForFunction(() => record?.src.buffer.duration > 60, null, {timeout:12000});
    const files = await page.evaluate(async () => {
      const manifest = await (await fetch('manifest.webmanifest')).json();
      const files = [...manifest.icons.map(icon => icon.src), 'icons/apple-touch-icon.png',
        'Wheek.html', ...adventures.flatMap(w=>w.sources)];
      const sizes = await Promise.all(files.map(async url => (await (await fetch(url)).blob()).size));
      return {sizes, start: new URL(manifest.start_url, location.href).href, display: manifest.display};
    });
    assert.equal(files.display, 'standalone');
    assert.equal(files.start, site);
    assert(files.sizes.every(n => n > 1000));
    // Unlock The Burrows with one star per stage, then relaunch offline.
    await page.evaluate(()=>{save.best=goals.map(g=>g+6);writeSave()});
    await page.goto(site + 'index.html?source=bookmark');
    await ready(page);await page.tap('#play-burrows');
    await page.waitForFunction(()=>world.id==='burrows'&&record?.src.buffer.duration>60);
    await page.keyboard.press('ArrowRight');await page.waitForFunction(()=>!motion&&s.dug);
    const dug=await page.evaluate(()=>JSON.stringify(s));
    await page.reload();await ready(page);await page.tap('#play-burrows');
    assert.equal(await page.evaluate(()=>JSON.stringify(s)),dug);
    for(const n of [6,12]){
      await page.evaluate(n=>loadStage(n),n);
      await page.waitForFunction(n=>songNow===n/6&&record?.src.buffer.duration>70,n,{timeout:15000});
      assert(await page.evaluate(()=>record.src.loop));
    }
    await page.evaluate(()=>{save.best=goals.map(g=>g+6);writeSave()});
    await page.reload();await ready(page);await page.tap('#play-orchard');
    await page.waitForFunction(()=>world.id==='orchard'&&record?.src.buffer.duration>80);
    assert.deepEqual(await page.evaluate(()=>sources),['mittens','bell','sky','lap','half','crunch'].map(t=>'orchard/'+t+'.mp3'));
    for(const n of [6,12]){
      await page.evaluate(n=>loadStage(n),n);
      await page.waitForFunction(i=>songNow===i && record?.src.buffer.duration>80 && record.src.loop,n/6);
    }
    await page.keyboard.press('ArrowDown');
    await page.waitForFunction(()=>!motion&&s.spent===1);
    const spent=await page.evaluate(()=>JSON.stringify(s));
    await page.goto(site + 'index.html?source=bookmark');
    await ready(page);
    await page.tap('#play-orchard');
    assert.equal(await page.evaluate(() => JSON.stringify(s)),spent);
    await page.keyboard.press('z');
    assert.equal(await page.textContent('#moves'),'0');
    assert.equal(await page.evaluate(()=>s.spent),0);
    await page.tap('#pause');
    const download = page.waitForEvent('download');
    await page.tap('a[download]');
    const game = await download;
    assert.equal(game.suggestedFilename(),'Wheek.html');
    assert(fs.readFileSync(await game.path()).equals(fs.readFileSync(path.join(root,'Wheek.html'))));
    await page.tap('#backTitle');await page.tap('#play');
    assert.equal(await page.evaluate(()=>JSON.stringify(s)),position);
    assert.equal(errors.length, 0);
    console.log(engine.name(), 'cold launch, save, soundtrack, icons and bookmark work without a server');
  } finally {
    if (server.listening) server.close();
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
