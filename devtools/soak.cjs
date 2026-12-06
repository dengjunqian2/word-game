// LEXIFORGE 60-second live auto-play soak (written for this build). Starts a
// campaign round and plays it through the debug handle: read the rack and
// anchor, find the longest forgeable word containing the anchor (same rule
// the in-game hint uses), type it, forge it, repeat. No errors allowed;
// 6+ words must be forged in total inside the minute (v68: the count is
// cumulative across rounds, since stats.forged resets in startRound; the
// finder skips words already forged this round, and a missed forge is
// cleared with Backspace — the game leaves a failed word's tiles used,
// so without that one miss cascades into a stuck loop).
const { chromium } = require('/home/hatch/workspace/pwtest2/node_modules/playwright-core');
const fs = require('node:fs');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The dictionary, imported from the game's own words file (v61: words.js
// bit-packs the dictionary now, so the soak imports WORDS instead of
// regex-parsing a literal; loaded inside the run, path fixed to v75).
let WORD_LIST = [];

function canSpell(rack, word) {
  const counts = {};
  for (const l of rack) counts[l] = (counts[l] || 0) + 1;
  for (const ch of word) { if (!counts[ch]) return false; counts[ch] -= 1; }
  return true;
}
function findWord(rack, anchor, chain) {
  let best = '';
  for (const word of WORD_LIST) {
    if (word.length > rack.length || word.length <= best.length) continue;
    if (anchor && !word.includes(anchor)) continue;
    if (chain.includes(word)) continue; // already forged this round: the engine rejects it
    if (canSpell(rack, word)) best = word;
  }
  return best;
}

(async () => {
  const { WORDS } = await import('/home/hatch/workspace/more-bounties/word-game-20261204-v75/game/src/words.js');
  WORD_LIST = WORDS.map((w) => w.toUpperCase()).filter((w) => w.length >= 3 && w.length <= 9);
  const browser = await chromium.launch({
    executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));

  await page.goto('http://localhost:8081/index.html?seed=11', { waitUntil: 'load' });
  await sleep(500);
  await page.keyboard.press('Enter'); // title -> levels
  await sleep(200);
  await page.keyboard.press('Enter'); // level 1
  await sleep(200);

  const started = Date.now();
  let forged = 0;
  let redraws = 0;
  const wordsForged = [];
  let nulls = 0;
  // Total forged across rounds: stats.forged resets in startRound, so the
  // pass criterion must accumulate it (v68: the old `final.forged >= 6`
  // check read only the last round — a run that completed rounds and was
  // mid-round at 60 s failed on timing luck, not on the game).
  let totalForged = 0;
  let lastLevel = -1;
  let lastForged = 0;
  while (Date.now() - started < 60000) {
    const info = await page.evaluate(() => {
      const e = window.__lexiforge.engine;
      if (!e.round) return null;
      return {
        screen: e.screen, score: e.score, over: e.round.over, forged: e.stats.forged,
        misses: e.stats.misses, level: e.levelIndex, chain: e.round.chain.slice(),
        rack: e.round.rack.map((t) => t.letter), anchor: e.round.anchor,
      };
    });
    if (!info) {
      nulls += 1;
      if (nulls > 5) break;
      await sleep(200);
      continue;
    }
    nulls = 0;
    if (info.level !== lastLevel) {
      // A new round started: bank the previous round's final forged count.
      if (lastLevel !== -1) totalForged += lastForged;
      lastLevel = info.level;
      lastForged = info.forged;
    } else {
      lastForged = Math.max(lastForged, info.forged);
    }
    // Screen first: on the level select the stale round reports over=true,
    // so the over check must not fire before the advance below.
    // A forged master ends the level (level-done) — that is the game
    // working, not a failure: advance to the next level and keep playing
    // until the minute is up or 6+ words are forged in total. One Enter
    // leaves level-done for the level select; a second starts the next
    // level (harmless if the first already started play).
    if (info.screen !== 'play') {
      await page.keyboard.press('Enter');
      await sleep(400);
      const again = await page.evaluate(() => window.__lexiforge.engine.screen);
      if (again !== 'play') {
        await page.keyboard.press('Enter');
        await sleep(400);
      }
      continue;
    }
    if (info.over) break;
    forged = info.forged;
    const word = findWord(info.rack, info.anchor, info.chain);
    if (word) {
      const missesBefore = info.misses;
      for (const ch of word) await page.keyboard.press(ch);
      await sleep(40);
      await page.keyboard.press('Enter');
      await sleep(120);
      wordsForged.push(word);
      // A failed forge leaves its tiles used (the game has no auto-clear),
      // so without recovery every later attempt fails the same way (the
      // v68 run-1 TREK loop). Clear the stuck word with Backspace so the
      // rack is usable again; a human player does the same after a miss.
      const afterMiss = await page.evaluate(() => window.__lexiforge.engine.stats.misses);
      if (afterMiss > missesBefore) {
        for (let k = 0; k < 9; k++) await page.keyboard.press('Backspace');
        await sleep(120);
      }
    } else {
      await page.keyboard.press('Control+n');
      redraws += 1;
      await sleep(120);
    }
  }
  console.log('soak words:', wordsForged.join(' '));
  const final = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { screen: e.screen, score: e.score, forged: e.stats.forged, chain: e.round ? e.round.chain.length : 0 };
  });
  totalForged += final.forged;
  console.log('soak final:', JSON.stringify(final), 'totalForged:', totalForged, 'redraws:', redraws);
  console.log('errors:', errors.length === 0 ? 'none' : errors.join(' | '));
  const ok = errors.length === 0 && totalForged >= 6 && redraws === 0;
  console.log(ok ? 'SOAK PASS' : 'SOAK FAIL');
  await browser.close();
  process.exit(ok ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
