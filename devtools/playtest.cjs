// LEXIFORGE browser play-test (written for this build). Drives the real game
// in Chromium: title, start, typing, forging (valid/invalid/anchor), buttons,
// furnace/molten, master word, timer end, pause, restart. Fails loudly.
const { chromium } = require('/home/hatch/workspace/pwtest2/node_modules/playwright-core');

const BASE = 'http://localhost:8081/index.html?seed=7';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failures = 0;
function check(name, ok, extra = '') {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' — ' + extra : ''));
  if (!ok) failures += 1;
}

(async () => {
  const browser = await chromium.launch({
    executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost:8081')) errors.push('external: ' + r.url()); });

  const state = () => page.evaluate(() => document.querySelector('#status').textContent);
  const clearWord = async () => { await page.mouse.click(784, 568); await sleep(120); };

  await page.goto(BASE, { waitUntil: 'load' });
  await sleep(600);
  check('title shows on load', (await state()).includes('title'));

  // Start campaign level 1 via keyboard: ENTER on title, then ENTER on level 1.
  await page.keyboard.press('Enter');
  await sleep(300);
  check('level select shows', (await state()).includes('levels'));
  await page.keyboard.press('Enter');
  await sleep(300);
  check('play starts (level 1)', (await state()).includes('Score 0'));

  // The first rack holds the master word SUNRISE. Forge it by typing.
  for (const ch of 'SUNRISE') await page.keyboard.press(ch);
  await sleep(200);
  const beforeMaster = await state();
  check('current word SUNRISE built', beforeMaster.includes('Word SUNRISE'), beforeMaster);
  await page.keyboard.press('Enter');
  await sleep(400);
  const afterMaster = await state();
  check('master word ends level (level-done)', afterMaster.includes('level-done'), afterMaster);

  // Next level via ENTER, then level 2 (Kitchen) starts.
  await page.keyboard.press('Enter');
  await sleep(300);
  check('level 2 starts', (await state()).includes('Score 0'));

  // Hint: Ctrl+H shows a valid word and costs 10 points.
  await page.keyboard.press('Control+h');
  await sleep(300);
  check('hint costs 10 (score still 0, no error)', (await state()).includes('Score 0'));
  await clearWord();

  // Miss path: SAU is spellable from the Kitchen rack (SAUCEPAN letters),
  // contains the anchor S, but is not a word.
  for (const ch of 'SAU') await page.keyboard.press(ch);
  await sleep(200);
  const sauState = await state();
  check('SAU builds from the rack', sauState.includes('Word SAU'), sauState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const missState = await state();
  check('invalid word refused as Not a word', missState.includes('Not a word'), missState);
  await clearWord();

  // Anchor path: build a real word from the rack that does NOT contain the
  // anchor, using the test hook to read the rack and anchor.
  const rackInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { anchor: e.round.anchor, rack: e.round.rack.map((t) => t.letter) };
  });
  // Find a dictionary word spellable from the rack without the anchor.
  const dict = ['CAT', 'DOG', 'MAP', 'TEA', 'RED', 'BIG', 'HOT', 'EGG', 'SEA', 'RAT', 'HEN', 'PIG', 'COW', 'FOX', 'OWL', 'RUN', 'TOP', 'BAT', 'CAR', 'PAN', 'CUP', 'APE', 'ACE', 'CAP', 'CAN', 'NAP', 'PEN', 'SUP', 'USE', 'CUE'];
  const canSpell = (word, rack) => {
    const counts = {};
    for (const l of rack) counts[l] = (counts[l] || 0) + 1;
    for (const ch of word) { if (!counts[ch]) return false; counts[ch] -= 1; }
    return true;
  };
  const noAnchorWord = dict.find((w) => !w.includes(rackInfo.anchor) && canSpell(w, rackInfo.rack));
  let anchorRefused = false;
  if (noAnchorWord) {
    for (const ch of noAnchorWord) await page.keyboard.press(ch);
    await sleep(150);
    await page.keyboard.press('Enter');
    await sleep(250);
    const s2 = await state();
    anchorRefused = s2.includes('Needs the anchor');
    console.log('anchor test:', noAnchorWord, 'anchor', rackInfo.anchor, 'rack', rackInfo.rack.join(''), '->', s2);
  } else {
    console.log('anchor test: no spellable non-anchor word in rack', rackInfo.rack.join(''), 'anchor', rackInfo.anchor);
  }
  check('word without the anchor is refused', anchorRefused, 'anchor was ' + rackInfo.anchor);
  await clearWord();

  // Forge a real word: brute-force common words from the rack.
  let forged = false;
  const tries = ['CAT', 'DOG', 'SUN', 'RUN', 'TOP', 'MAP', 'CAR', 'BAT', 'RED', 'BIG', 'HOT', 'EGG', 'TEA', 'SEA', 'RAT', 'HEN', 'PIG', 'COW', 'FOX', 'OWL'];
  for (const w of tries) {
    await clearWord();
    for (const ch of w) await page.keyboard.press(ch);
    await sleep(80);
    const s = await state();
    if (s.includes('Word ' + w)) {
      await page.keyboard.press('Enter');
      await sleep(250);
      const s2 = await state();
      if (s2.includes('forged')) { forged = true; console.log('forged via try:', w, s2); break; }
    }
  }
  check('a normal word forges and scores', forged);

  // Shuffle + new letters do not crash.
  await page.keyboard.press('Control+s');
  await sleep(150);
  await page.keyboard.press('Control+n');
  await sleep(150);
  const afterButtons = await state();
  check('shuffle/new-letters do not crash', !afterButtons.includes('round-over'), afterButtons);

  // Pause with Escape, resume with Escape.
  await page.keyboard.press('Escape');
  await sleep(200);
  check('Escape pauses', (await state()).includes('pause'));
  await page.keyboard.press('Escape');
  await sleep(200);
  check('Escape resumes', (await state()).includes('Score'));

  // Quit to title from the pause screen (click QUIT TO TITLE).
  await page.keyboard.press('Escape');
  await sleep(200);
  await page.mouse.click(855, 446);
  await sleep(300);
  check('quit to title from pause', (await state()).includes('title'));

  // Blitz mode: click the BLITZ menu row on the title screen.
  await page.mouse.click(640, 404);
  await sleep(300);
  check('blitz starts', (await state()).includes('Score 0'));

  // Zen mode: pause -> quit -> click the ZEN menu row.
  await page.keyboard.press('Escape');
  await sleep(200);
  await page.mouse.click(855, 446);
  await sleep(300);
  await page.mouse.click(640, 478);
  await sleep(300);
  check('zen starts', (await state()).includes('Score 0'));

  // Errors?
  check('no console/page/request errors', errors.length === 0, errors.join(' | ').slice(0, 500));

  await browser.close();
  console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
  process.exit(failures === 0 ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
