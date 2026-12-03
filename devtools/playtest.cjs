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

  // v3 content: 20 levels, 20 badges, 3,097-word dictionary, JAGUAR/WORDSMITH finale.
  const content = await page.evaluate(() => {
    const h = window.__lexiforge;
    return {
      levels: h.LEVELS.length,
      badges: h.BADGES.length,
      dict: h.DICTIONARY.size,
      level13: h.LEVELS[12].name,
      level16: h.LEVELS[15].name,
      level17: h.LEVELS[16].name,
      level20master: h.LEVELS[19].master,
    };
  });
  console.log('content:', JSON.stringify(content));
  check('20 levels', content.levels === 20, 'got ' + content.levels);
  check('20 badges', content.badges === 20, 'got ' + content.badges);
  check('3,097-word dictionary', content.dict === 3097, 'got ' + content.dict);
  check('level 13 is Forest', content.level13 === 'Forest', content.level13);
  check('level 16 is Desert', content.level16 === 'Desert', content.level16);
  check('level 17 is Jungle', content.level17 === 'Jungle', content.level17);
  check('level 20 master is WORDSMITH', content.level20master === 'WORDSMITH', content.level20master);

  // LINK test: fresh Kitchen round (anchor S, rack holds SAUCEPAN letters).
  // SAUCE starts with the anchor and is a theme word: 7 base x1.3 length
  // x1.5 theme x1.5 link = 20 points (14 without the link bonus).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 1);
  });
  await sleep(300);
  for (const ch of 'SAUCE') await page.keyboard.press(ch);
  await sleep(200);
  const sauceState = await state();
  check('SAUCE builds from the rack', sauceState.includes('Word SAUCE'), sauceState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const linkState = await state();
  check('linked word pays the LINK bonus (score 20)', linkState.includes('Score 20') && linkState.includes('SAUCE forged!'), linkState);
  const links = await page.evaluate(() => window.__lexiforge.engine.stats.links);
  check('link counted in stats', links === 1, 'links=' + links);

  // LOOP test: School round (level 8), anchor L. LEVEL starts AND ends with
  // the anchor: 8 base x1.3 length x1.5 link x2 loop = 31 points, and the
  // anchor stays L after the forge.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LEVELXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LEVEL') await page.keyboard.press(ch);
  await sleep(200);
  const levelState = await state();
  check('LEVEL builds from the rack', levelState.includes('Word LEVEL'), levelState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const loopState = await state();
  check('LOOP word pays double (score 31)', loopState.includes('Score 31') && loopState.includes('LEVEL forged!'), loopState);
  const loopInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { loops: e.stats.loops, anchor: e.round.anchor, combo: e.round.chainCombo };
  });
  check('loop counted in stats', loopInfo.loops === 1, 'loops=' + loopInfo.loops);
  check('LOOP keeps the anchor L', loopInfo.anchor === 'L', 'anchor=' + loopInfo.anchor);
  check('LOOP starts the chain (combo 1)', loopInfo.combo === 1, 'combo=' + loopInfo.combo);

  // LINK CHAIN test: a second LINK in a row adds +10% (chain x2).
  // LION: 4 base x1.15 length x1.1 streak x1.5 link x1.1 chain = 8 points.
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LIONXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const chainState = await state();
  check('second LINK pays the chain bonus (score 39)', chainState.includes('Score 39') && chainState.includes('LION forged!'), chainState);
  const chainInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { links: e.stats.links, combo: e.round.chainCombo, maxCombo: e.stats.maxChainCombo };
  });
  check('links counted (2)', chainInfo.links === 2, 'links=' + chainInfo.links);
  check('chain combo is 2', chainInfo.combo === 2, 'combo=' + chainInfo.combo);
  check('longest chain is 2', chainInfo.maxCombo === 2, 'maxCombo=' + chainInfo.maxCombo);

  // A non-LINK forge breaks the chain: SUN (anchor N) pays no chain bonus.
  // 3 base x1.0 length x1.2 streak = 4 points.
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SUNXQZJKB'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SUN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const resetState = await state();
  check('non-LINK forge pays no chain bonus (score 43)', resetState.includes('Score 43') && resetState.includes('SUN forged!'), resetState);
  const resetCombo = await page.evaluate(() => window.__lexiforge.engine.round.chainCombo);
  check('chain resets to 0', resetCombo === 0, 'combo=' + resetCombo);

  // Errors?
  check('no console/page/request errors', errors.length === 0, errors.join(' | ').slice(0, 500));

  await browser.close();
  console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
  process.exit(failures === 0 ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
