// v86: render.js changes for US — CAMPAIGN sub 332 -> 335, MECHA suffix
// row splits in two (single row would end x=1242.7, 52.7px past the ~1190
// right margin — measured with real Chromium measureText, see
// devtools/measure-text-v86.log; v82 precedent), how-to step 7.8 -> 7.7
// (79 lines: 130 + 78 x 7.7 = 730.6, DAILY baseline unchanged, clearance
// stays 4px), STATGROUPS line C gains "Uss" after "Lys" (line B at 9/9
// cannot take it — measured -6.5px CLIPPED; C 23/22 -> ~7/7, fits; C
// already carries the ER/ED/LY suffix labels), level-select comment
// 332 -> 335 levels (31 rows, last row 5 cards 331-335, bottoms 714).
// Run from the version dir: node devtools/apply-render-v86.mjs
import fs from 'node:fs';

const path = './game/src/render.js';
let src = fs.readFileSync(path, 'utf8');
const must = (cond, msg) => { if (!cond) { console.error(msg); process.exit(1); } };

// 1. CAMPAIGN sub 332 -> 335.
must(src.includes("sub: '332 themed levels"), 'CAMPAIGN SUB NOT FOUND');
src = src.replace("sub: '332 themed levels", "sub: '335 themed levels");
console.log('campaign sub 332 -> 335');

// 2. MECHA suffix row splits in two.
const oldRow = 'EST / INE / OR / AR / AL / ET|that ends in -EST, -INE, -OR, -AR, -AL or -ET|TEMPEST / EXAMINE / ROTATOR / RACECAR / REHEARSAL / TREBUCHET';
must(src.includes(oldRow), 'MECHA SUFFIX ROW NOT FOUND');
const newRows = 'EST / INE / OR / AR|that ends in -EST, -INE, -OR or -AR|TEMPEST / EXAMINE / ROTATOR / RACECAR\nAL / ET / US|that ends in -AL, -ET or -US|REHEARSAL / TREBUCHET / CALCULUS';
src = src.replace(oldRow, () => newRows);
console.log('MECHA suffix row split in two (EST/INE/OR/AR + AL/ET/US)');

// 3. How-to step 7.8 -> 7.7 + comment (79 lines, DAILY baseline unchanged).
must(src.includes('130 + i * 7.8'), 'HOW-TO STEP NOT FOUND');
src = src.replace('130 + i * 7.8', '130 + i * 7.7');
must(src.includes('// (How-to leading: 78 lines at 7.8px, DAILY baseline 130 + 77 x 7.8 ='), 'HOW-TO COMMENT NOT FOUND');
src = src.replace('// (How-to leading: 78 lines at 7.8px, DAILY baseline 130 + 77 x 7.8 =', '// (How-to leading: 79 lines at 7.7px, DAILY baseline 130 + 78 x 7.7 =');
must(src.includes('// (v73), 7.9→7.8 (v82) — each new bullet costs 0.1px; merged bullets'), 'STEP LEVER COMMENT NOT FOUND');
src = src.replace('// (v73), 7.9→7.8 (v82) — each new bullet costs 0.1px; merged bullets', '// (v73), 7.9→7.8 (v82), 7.8→7.7 (v86 — suffix row splits in two, +1 line; 79 x 7.7 keeps DAILY at 730.6) — each new bullet costs 0.1px; merged bullets');
must(src.includes('// tail at the right edge. Count the lines array (78 entries), never a'), 'LINE COUNT COMMENT NOT FOUND');
src = src.replace('// tail at the right edge. Count the lines array (78 entries), never a', '// tail at the right edge. v86 splits the EST–ET row in two (EST/INE/OR/AR + AL/ET/US): the single row would have ended x=1242.7, 52.7px past the ~1190 margin. Count the lines array (79 entries), never a');
console.log('how-to step 7.8 -> 7.7 (79 lines)');

// 4. STATGROUPS line C gains "Uss" after "Lys".
must(src.includes('Ascents Ers Eds Lys\''), 'STATGROUPS LINE C NOT FOUND');
src = src.replace('Ascents Ers Eds Lys\'', 'Ascents Ers Eds Lys Uss\'');
must(src.includes('// line C — v78: Ages moves to line B'), 'LINE C COMMENT NOT FOUND');
src = src.replace('// line C — v78: Ages moves to line B', '// line C — v86: Uss joins after Lys (C margins were 23/22 in v85; B at 9/9 cannot take it — measured -6.5px CLIPPED; C goes to ~7/7; C already carries the ER/ED/LY suffix labels); v78: Ages moves to line B');
console.log('STATGROUPS line C + Uss');

// 5. Level-select comment 332 -> 335 levels.
must(src.includes('31 rows for 332 levels: last row 2 cards (331-332), bottoms 714'), 'LEVEL-SELECT COMMENT NOT FOUND');
src = src.replace('31 rows for 332 levels: last row 2 cards (331-332), bottoms 714', '31 rows for 335 levels: last row 5 cards (331-335), bottoms 714');
console.log('level-select comment 332 -> 335 levels');

fs.writeFileSync(path, src);
console.log('RENDER v86 edits applied — validating by import:');
const render = await import('../game/src/render.js?v86render');
console.log('render module loads OK; statLines present:', typeof render.posLines === 'function');
