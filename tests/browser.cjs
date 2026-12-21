const { chromium } = require('playwright-core'),
  path = require('path'),
  fs = require('fs'),
  assert = require('assert');
const src = path.resolve(__dirname, '..'),
  url =
    process.env.BRAMBLE_TEST_URL ||
    require('url').pathToFileURL(path.resolve(src, process.argv[2] || 'index.html')).href;
const read = (p) => fs.readFileSync(path.join(src, p), 'utf8');
const generate = new Function(
  ['world', 'rooms', 'devices', 'actors', 'clockwork', 'exam']
    .map((f) => read('src/' + f + '.js'))
    .join('\n') +
    '\n' +
    read('tests/route.js') +
    '\nreturn alt=>{const seq=[];playRoute(new Stage(),alt,i=>seq.push(i));return seq}',
)();
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    for (const alt of [false, true]) {
      const page = await browser.newPage({ viewport: { width: 1152, height: 648 } });
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.addInitScript(() => {
        window.requestAnimationFrame = (fn) => {
          window.next = fn;
          return 1;
        };
      });
      await page.goto(url);
      const seq = generate(alt),
        codes = {
          up: 'ArrowUp',
          down: 'ArrowDown',
          left: 'KeyA',
          right: 'ArrowRight',
          bomb: 'KeyB',
          fire: 'KeyF',
          use: 'KeyE',
          held: 'Space',
        };
      let held = [];
      const batches = [];
      let batch;
      for (let i of seq) {
        const down = Object.keys(codes)
          .filter((k) => i[k])
          .map((k) => codes[k]);
        if (!batch || batch.keys.join() != down.join() || i.bomb || i.jump || i.use || batch.n >= 11) {
          batch = { keys: down, n: 0, jump: i.jump };
          batches.push(batch);
        }
        batch.n++;
      }
      for (let b of batches) {
        for (const key of held)
          if (!b.keys.includes(key) || (b.jump && key === 'Space') || key === 'KeyB' || key === 'KeyE')
            await page.keyboard.up(key);
        for (const key of b.keys)
          if (!held.includes(key) || (b.jump && key === 'Space') || key === 'KeyB' || key === 'KeyE')
            await page.keyboard.down(key);
        held = b.keys;
        const mode = await page.evaluate((n) => {
          next(last + ((n + 0.000001) * 1000) / 120);
          return game.mode;
        }, b.n);
        if (mode === 'exam') {
          for (const k of ['1', '3', '2', '3', '2', '1']) await page.keyboard.press(k);
        }
        if (mode === 'note') {
          await page.keyboard.up('KeyE');
          await page.keyboard.press('KeyE');
          held = [];
          await page.keyboard.press('Escape');
          await page.locator('[data-menu=n1]').click({ force: true, timeout: 1400 });
          assert((await page.locator('blockquote').textContent()).includes('I passed'));
          await page.keyboard.press('Escape');
          await page.keyboard.press('Escape');
        }
      }
      const result = await page.evaluate(() => [
        game.mode,
        game.id,
        game.hearts,
        game.shot,
        game.bombs,
        game.key,
        game.r.name,
        game.elapsed,
        localStorage.getItem('bramble.eclipse.complete'),
        game.rooms[7].cargo[1].tied,
      ]);
      console.log(alt, result, errors);
      assert.deepEqual(result.slice(0, 6), ['won', 8, 3, 0, 0, true]);
      assert.equal(result[8], '1');
      assert.equal(result[9], alt);
      assert(!errors.length);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
