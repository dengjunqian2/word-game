// LEXIFORGE 60-second live auto-play soak (written for this build). Starts a
// campaign round and plays it through the debug handle: read the rack and
// anchor, find the longest forgeable word containing the anchor (same rule
// the in-game hint uses), type it, forge it, repeat. No errors allowed;
// the round's goal (6 words) must be reached inside the minute.
const { chromium } = require('/home/hatch/workspace/pwtest2/node_modules/playwright-core');
const fs = require('node:fs');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The dictionary, read from the game's own words file.
const src = fs.readFileSync('/home/hatch/workspace/more-bounties/word-game-20261204-v19/game/src/words.js', 'utf8');
const dictMatch = src.match(/export const DICTIONARY_WORDS =\n((?:  '[^']*' \+\n?)+)  '[^']*';/);
const WORDS = [];
for (const m of dictMatch[0].matchAll(/'([^']*)'/g)) WORDS.push(...m[1].split(' ').filter(Boolean));
const WORD_LIST = WORDS.map((w) => w.toUpperCase()).filter((w) => w.length >= 3 && w.length <= 9);

function canSpell(rack, word) {
  const counts = {};
  for (const l of rack) counts[l] = (counts[l] || 0) + 1;
  for (const ch of word) { if (!counts[ch]) return false; counts[ch] -= 1; }
  return true;
}
function findWord(rack, anchor) {
  let best = '';
  for (const word of WORD_LIST) {
    if (word.length > rack.length || word.length <= best.length) continue;
    if (anchor && !word.includes(anchor)) continue;
    if (canSpell(rack, word)) best = word;
  }
  return best;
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

  await page.goto('http://localhost:8081/index.html?seed=11', { waitUntil: 'load' });
  await sleep(500);
  await page.keyboard.press('Enter'); // title -> levels
  await sleep(200);
  await page.keyboard.press('Enter'); // level 1
  await sleep(200);

  const started = Date.now();
  let forged = 0;
  let redraws = 0;
  while (Date.now() - started < 60000) {
    const info = await page.evaluate(() => {
      const e = window.__lexiforge.engine;
      if (!e.round) return null;
      return {
        screen: e.screen, score: e.score, over: e.round.over, forged: e.stats.forged,
        rack: e.round.rack.map((t) => t.letter), anchor: e.round.anchor,
      };
    });
    if (!info || info.over || info.screen !== 'play') break;
    forged = info.forged;
    const word = findWord(info.rack, info.anchor);
    if (word) {
      for (const ch of word) await page.keyboard.press(ch);
      await sleep(40);
      await page.keyboard.press('Enter');
      await sleep(120);
    } else {
      await page.keyboard.press('Control+n');
      redraws += 1;
      await sleep(120);
    }
  }
  const final = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { screen: e.screen, score: e.score, forged: e.stats.forged, chain: e.round ? e.round.chain.length : 0 };
  });
  console.log('soak final:', JSON.stringify(final), 'redraws:', redraws);
  console.log('errors:', errors.length === 0 ? 'none' : errors.join(' | '));
  const ok = errors.length === 0 && final.forged >= 6;
  console.log(ok ? 'SOAK PASS' : 'SOAK FAIL');
  await browser.close();
  process.exit(ok ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
