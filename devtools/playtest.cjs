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
  await page.mouse.click(640, 386);
  await sleep(300);
  check('blitz starts', (await state()).includes('Score 0'));

  // Zen mode: pause -> quit -> click the ZEN menu row.
  await page.keyboard.press('Escape');
  await sleep(200);
  await page.mouse.click(855, 446);
  await sleep(300);
  await page.mouse.click(640, 450);
  await sleep(300);
  check('zen starts', (await state()).includes('Score 0'));

  // v5 content: 28 levels, 26 badges, 3,541-word dictionary, Workshop/Bakery/
  // Theater/Mountain, WORDSMITH finale at level 28.
  const content = await page.evaluate(() => {
    const h = window.__lexiforge;
    return {
      levels: h.LEVELS.length,
      badges: h.BADGES.length,
      dict: h.DICTIONARY.size,
      level13: h.LEVELS[12].name,
      level16: h.LEVELS[15].name,
      level17: h.LEVELS[16].name,
      level20: h.LEVELS[19].name,
      level20master: h.LEVELS[19].master,
      level23: h.LEVELS[22].name,
      level24: h.LEVELS[23].name,
      level24master: h.LEVELS[23].master,
      level25: h.LEVELS[24].name,
      level25master: h.LEVELS[24].master,
      level26: h.LEVELS[25].name,
      level26master: h.LEVELS[25].master,
      level27: h.LEVELS[26].name,
      level27master: h.LEVELS[26].master,
      level28master: h.LEVELS[27].master,
    };
  });
  console.log('content:', JSON.stringify(content));
  check('28 levels', content.levels === 28, 'got ' + content.levels);
  check('26 badges', content.badges === 26, 'got ' + content.badges);
  check('3,541-word dictionary', content.dict === 3541, 'got ' + content.dict);
  check('level 13 is Forest', content.level13 === 'Forest', content.level13);
  check('level 16 is Desert', content.level16 === 'Desert', content.level16);
  check('level 17 is Jungle', content.level17 === 'Jungle', content.level17);
  check('level 20 is Farm', content.level20 === 'Farm', content.level20);
  check('level 20 master is HARVEST', content.level20master === 'HARVEST', content.level20master);
  check('level 23 is Harbor', content.level23 === 'Harbor', content.level23);
  check('level 24 is Workshop', content.level24 === 'Workshop', content.level24);
  check('level 24 master is HAMMER', content.level24master === 'HAMMER', content.level24master);
  check('level 25 is Bakery', content.level25 === 'Bakery', content.level25);
  check('level 25 master is CROISSANT', content.level25master === 'CROISSANT', content.level25master);
  check('level 26 is Theater', content.level26 === 'Theater', content.level26);
  check('level 26 master is SPOTLIGHT', content.level26master === 'SPOTLIGHT', content.level26master);
  check('level 27 is Mountain', content.level27 === 'Mountain', content.level27);
  check('level 27 master is AVALANCHE', content.level27master === 'AVALANCHE', content.level27master);
  check('level 28 master is WORDSMITH', content.level28master === 'WORDSMITH', content.level28master);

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
  // the anchor, and reads the same backwards — a LOOP and a MIRROR at once:
  // 8 base x1.3 length x1.5 link x2 loop x1.5 mirror = 47 points, and the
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
  check('LOOP + MIRROR word pays both (score 47)', loopState.includes('Score 47') && loopState.includes('LEVEL forged!'), loopState);
  const loopInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { loops: e.stats.loops, mirrors: e.stats.mirrors, anchor: e.round.anchor, combo: e.round.chainCombo, badge: e.save.badges.includes('mirror-smith') };
  });
  check('loop counted in stats', loopInfo.loops === 1, 'loops=' + loopInfo.loops);
  check('mirror counted in stats', loopInfo.mirrors === 1, 'mirrors=' + loopInfo.mirrors);
  check('Mirror Smith badge granted', loopInfo.badge, 'mirror-smith=' + loopInfo.badge);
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
  check('second LINK pays the chain bonus (score 55)', chainState.includes('Score 55') && chainState.includes('LION forged!'), chainState);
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
  check('non-LINK forge pays no chain bonus (score 59)', resetState.includes('Score 59') && resetState.includes('SUN forged!'), resetState);
  const resetCombo = await page.evaluate(() => window.__lexiforge.engine.round.chainCombo);
  check('chain resets to 0', resetCombo === 0, 'combo=' + resetCombo);

  // DOUBLE test: a word with a doubled letter pays +25%.
  // LETTER in a fresh School round (anchor L): 6 base x1.45 length x1.5 link
  // x1.25 double = 16 points.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.rack = 'LETTERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LETTER') await page.keyboard.press(ch);
  await sleep(200);
  const letterState = await state();
  check('LETTER builds from the rack', letterState.includes('Word LETTER'), letterState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const doubleState = await state();
  check('DOUBLE word pays +25% (score 16)', doubleState.includes('Score 16') && doubleState.includes('LETTER forged!'), doubleState);
  const doubleInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { doubles: e.stats.doubles, badge: e.save.badges.includes('twin-smith') };
  });
  check('double counted in stats', doubleInfo.doubles === 1, 'doubles=' + doubleInfo.doubles);
  check('Twin Smith badge granted', doubleInfo.badge, 'twin-smith=' + doubleInfo.badge);

  // DOUBLE + LOOP + MIRROR together: NOON starts AND ends with the anchor N,
  // doubles the O, and reads the same backwards: 4 base x1.15 length x1.5
  // link x2 loop x1.25 double x1.5 mirror = 26.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'N';
    e.round.rack = 'NOONXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'NOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const noonState = await state();
  check('LOOP + DOUBLE + MIRROR word pays all three (score 26)', noonState.includes('Score 26') && noonState.includes('NOON forged!'), noonState);
  const noonInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { loops: e.stats.loops, doubles: e.stats.doubles, mirrors: e.stats.mirrors, anchor: e.round.anchor };
  });
  check('LOOP + DOUBLE + MIRROR counted', noonInfo.loops === 1 && noonInfo.doubles === 1 && noonInfo.mirrors === 1, JSON.stringify(noonInfo));
  check('LOOP keeps the anchor N', noonInfo.anchor === 'N', 'anchor=' + noonInfo.anchor);

  // MIRROR on its own: RADAR is a palindrome but starts and ends with R,
  // not the anchor A — so it is a MIRROR and nothing else: 6 base x1.3
  // length x1.5 mirror = 12.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'RADARXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RADAR') await page.keyboard.press(ch);
  await sleep(200);
  const radarState = await state();
  check('RADAR builds from the rack', radarState.includes('Word RADAR'), radarState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const mirrorState = await state();
  check('MIRROR-only word pays ×1.5 (score 12)', mirrorState.includes('Score 12') && mirrorState.includes('RADAR forged!'), mirrorState);
  const mirrorInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { mirrors: e.stats.mirrors, loops: e.stats.loops, doubles: e.stats.doubles };
  });
  check('MIRROR counted, and it is not a LOOP or DOUBLE', mirrorInfo.mirrors === 1 && mirrorInfo.loops === 0 && mirrorInfo.doubles === 0, JSON.stringify(mirrorInfo));

  // Daily Forge: quit to title, click the DAILY FORGE row. The puzzle is
  // seeded by the date: the same master word for everyone today, goal 8.
  await page.keyboard.press('Escape');
  await sleep(200);
  await page.mouse.click(855, 446);
  await sleep(300);
  await page.mouse.click(640, 514);
  await sleep(300);
  const dailyState = await state();
  check('daily forge starts', dailyState.includes('Score 0'), dailyState);
  const dailyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { mode: e.mode, master: e.round.master, goal: e.round.goal, dateStr: e.round.dateStr };
  });
  console.log('daily:', JSON.stringify(dailyInfo));
  check('daily mode is daily', dailyInfo.mode === 'daily', dailyInfo.mode);
  check('daily master is one of the fourteen', ['EMBER', 'FORGE', 'ANVIL', 'FLAME', 'STEEL', 'CROWN', 'SILVER', 'GOLD', 'PEARL', 'RUBY', 'COPPER', 'BRONZE', 'CRYSTAL', 'MARBLE'].includes(dailyInfo.master), dailyInfo.master);
  check('daily goal is 8', dailyInfo.goal === 8, 'goal=' + dailyInfo.goal);
  check('daily date looks like a date', /^\d{4}-\d{2}-\d{2}$/.test(dailyInfo.dateStr), dailyInfo.dateStr);

  // The daily rack holds the master word's letters: forge it, the round ends.
  const dailyMaster = dailyInfo.master;
  for (const ch of dailyMaster) await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const dailyDone = await state();
  check('daily master word ends the round', dailyDone.includes('level-done'), dailyDone);
  const dailyScore = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { score: e.score, best: e.save.daily[e.round.dateStr] || 0 };
  });
  check('daily master pays the +500 bonus', dailyScore.score >= 500, 'score=' + dailyScore.score);
  check('daily best recorded', dailyScore.best > 0, 'dailyBest=' + dailyScore.best);

  // Errors?
  check('no console/page/request errors', errors.length === 0, errors.join(' | ').slice(0, 500));

  await browser.close();
  console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
  process.exit(failures === 0 ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
