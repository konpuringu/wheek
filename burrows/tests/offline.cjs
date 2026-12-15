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
  const file = url.pathname.slice('/wheek/burrows/'.length) || 'index.html';
  if (!url.pathname.startsWith('/wheek/burrows/') || !/^(index\.html|Burrows\.html|manifest\.webmanifest|sw\.js|icons\/[\w-]+\.png|(?:grotto|honeybell|starfall|duet|parade)\.mp3)$/.test(file)) {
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
    const site = 'http://127.0.0.1:' + server.address().port + '/wheek/burrows/';
    const picnicSave = JSON.stringify({stage:13,best:[17,24,18]});
    const ctx = await browser.newContext({
      ...devices['iPhone 14'], deviceScaleFactor: 1,
      storageState:{cookies:[],origins:[{origin:new URL(site).origin,localStorage:[{name:'wheek-v1',value:picnicSave}]}]}
    });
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
    assert(await first.evaluate(()=>s.dug!==0));
    assert.equal(await first.evaluate(()=>localStorage.getItem('wheek-v1')), picnicSave);
    console.log(engine.name(), 'installed and saved the first move');
    await first.close();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));

    const page = await ctx.newPage();
    await page.goto(site);
    await ready(page);
    assert.equal(await page.locator('#playText').textContent(), 'Continue');
    await page.tap('#play');
    assert.equal(await page.evaluate(() => JSON.stringify(s)), position);
    await page.waitForFunction(() => record?.src.buffer.duration > 60, null, {timeout:12000});
    const files = await page.evaluate(async () => {
      const manifest = await (await fetch('manifest.webmanifest')).json();
      const files = [...manifest.icons.map(icon => icon.src), 'icons/apple-touch-icon.png',
        'Burrows.html', ...sources];
      const sizes = await Promise.all(files.map(async url => (await (await fetch(url)).blob()).size));
      return {sizes, start: new URL(manifest.start_url, location.href).href, display: manifest.display};
    });
    assert.equal(files.display, 'standalone');
    assert.equal(files.start, site);
    assert(files.sizes.every(n => n > 1000));
    for(const n of [6,12]){
      await page.evaluate(n=>loadStage(n),n);
      await page.waitForFunction(n=>songNow===n/6&&record?.src.buffer.duration>70,n,{timeout:14000});
      assert(await page.evaluate(()=>record.src.loop));
    }
    await page.goto(site + 'index.html?source=bookmark');
    await ready(page);
    assert.equal(await page.evaluate(()=>localStorage.getItem('wheek-v1')), picnicSave);
    assert.equal(errors.length, 0);
    console.log(engine.name(), 'cold launch, save, soundtrack, icons and bookmark work without a server');
  } finally {
    if (server.listening) server.close();
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
