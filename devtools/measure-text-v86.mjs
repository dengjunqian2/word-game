// v86 pre-build measurement: stat-line segment widths at 9px Arial and the
// MECHA suffix-row candidates at 12.5px bold Arial, via real Chromium
// measureText (same env as shots.cjs). Run from the version dir:
//   node devtools/measure-text-v86.mjs
import { chromium } from '/home/hatch/workspace/pwtest2/node_modules/playwright-core/index.mjs';

(async () => {
  const browser = await chromium.launch({
    executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage();
  const m = async (font, s) => page.evaluate(([f, str]) => {
    const c = document.createElement('canvas').getContext('2d');
    c.font = f;
    return c.measureText(str).width;
  }, [font, s]);

  // Stat-line segments at 9px Arial (end-screen stat lines are 9px).
  // v85 pixel-measured margins on 4-end.jpg: A 22/22 (width 1236), B 9/9 (width 1262), C 23/22 (width 1235).
  const seg = ' · Uss 0';
  const wSeg = await m('9px Arial, sans-serif', seg);
  console.log(`segment ${JSON.stringify(seg)} @9px: ${wSeg.toFixed(1)}px`);
  console.log(`  B + Uss: width ${(1262 + wSeg).toFixed(1)} -> margins ${((1280 - 1262 - wSeg) / 2).toFixed(1)} each side (negative = CLIPPED)`);
  console.log(`  C + Uss: width ${(1235 + wSeg).toFixed(1)} -> margins ${((1280 - 1235 - wSeg) / 2).toFixed(1)} each side`);
  // Swap option: move "Ets 0" (B) to C, add "Uss 0" to B.
  const wEts = await m('9px Arial, sans-serif', ' · Ets 0');
  console.log(`segment ' · Ets 0' @9px: ${wEts.toFixed(1)}px`);
  console.log(`  swap: B width ${(1262 - wEts + wSeg).toFixed(1)} -> margins ${((1280 - 1262 + wEts - wSeg) / 2).toFixed(1)}; C width ${(1235 + wEts).toFixed(1)} -> margins ${((1280 - 1235 - wEts) / 2).toFixed(1)}`);

  // MECHA suffix row at 12.5px bold Arial, drawn from x=90, right margin ~1190.
  const row85 = '• EST / INE / OR / AR / AL / ET — a word that ends in -EST, -INE, -OR, -AR, -AL or -ET (TEMPEST / EXAMINE / ROTATOR / RACECAR / REHEARSAL / TREBUCHET) pays ×1.5.';
  const row86one = '• EST / INE / OR / AR / AL / ET / US — a word that ends in -EST, -INE, -OR, -AR, -AL, -ET or -US (TEMPEST / EXAMINE / ROTATOR / RACECAR / REHEARSAL / TREBUCHET / CALCULUS) pays ×1.5.';
  const w85 = await m('bold 12.5px Arial, sans-serif', row85);
  const w86 = await m('bold 12.5px Arial, sans-serif', row86one);
  console.log(`MECHA row v85 @12.5 bold: ${w85.toFixed(1)}px ends x=${(90 + w85).toFixed(1)} (v85 measured 1017.3 -> x=1107)`);
  console.log(`MECHA row v86 single-row @12.5 bold: ${w86.toFixed(1)}px ends x=${(90 + w86).toFixed(1)} (right margin ~1190; over by ${(90 + w86 - 1190).toFixed(1)}px)`);
  // Split candidates (two rows, each measured the same way).
  const splitA = '• EST / INE / OR / AR — a word that ends in -EST, -INE, -OR or -AR (TEMPEST / EXAMINE / ROTATOR / RACECAR) pays ×1.5.';
  const splitB = '• AL / ET / US — a word that ends in -AL, -ET or -US (REHEARSAL / TREBUCHET / CALCULUS) pays ×1.5.';
  const wA = await m('bold 12.5px Arial, sans-serif', splitA);
  const wB = await m('bold 12.5px Arial, sans-serif', splitB);
  console.log(`split row A: ${wA.toFixed(1)}px ends x=${(90 + wA).toFixed(1)}`);
  console.log(`split row B: ${wB.toFixed(1)}px ends x=${(90 + wB).toFixed(1)}`);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
