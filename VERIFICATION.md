# LEXIFORGE v44 — Verification

## Summary
- **Mechanic: STRETCH** (|first−last| == 9, no A/Z wrap, ×1.5, stacks) — the 10th positional member: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9.
- **Dictionary 4,608 words (+4):** BOOKMARK, NECKLACE, LOGIC, KNOB — appended at the end of the literal, verified missing first (none appears in the 176-word DIFF9 list), real English, ≤9 letters. All four are STRETCH words. (BRICK / THINK / PRICEY were already in the v43 dictionary — they are the 3 bare STRETCHs, now campaign masters.)
- **Campaign 184 levels (+4):** Brick / Think / Pricey / Bookmark (masters 557 / 553 / 564 / 832; Grand Forge = level 184). **Badges 104 (+2):** stretch-smith, stretch-alley. **Daily Forge masters 295 (+7):** the 4 new level masters + NECKLACE / LOGIC / KNOB. All 295 unique and in the dictionary (verified by config check).
- **STRETCH: 180 words, 3 bare** (BRICK, THINK, PRICEY).
- **Candidates counted first, then picked (engine-counted on the v43 dictionary, 4,604 words):** DIFF9 (positional diff 9): 176 words, 3 bare (BRICK, THINK, PRICEY). GAP5 (X?????X, 5-gap repeat): 100 words, 1 bare (STARFISH) — too thin, rejected (on the v42 dict it was 81 words, 2 bare: COMEBACK, STARFISH; COMEBACK gained REACH in v43, so it is no longer bare). Neither candidate swallows any existing family whole (max overlaps: GAP5 BOOKEND 47/100; DIFF9 WAVE 60/176 — partial only).
- **Verdict: BETTER than v43** (see changed scores below; no regressions — every changed score is a STRETCH gain or its knock-on).

## Census (engine-counted, v44 vs v43)

| mechanic | v44 total | v44 bare | v43 total | v43 bare |
|---|---|---|---|---|
| DOUBLE | 840 | 36 | 839 | 42 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 41 | 150 | 42 |
| SLIDE | 95 | 20 | 95 | 20 |
| PEAK | 450 | 25 | 449 | 30 |
| VALLEY | 648 | 27 | 648 | 36 |
| WAVE | 1,194 | 7 | 1,193 | 9 |
| WEAVE | 905 | 10 | 904 | 13 |
| DUET | 883 | 29 | 883 | 33 |
| UNISON | 289 | 0 | 288 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 665 | 33 | 664 | 34 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 439 | 8 | 439 | 8 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 497 | 26 | 497 | 27 |
| TRIO | 362 | 6 | 360 | 6 |
| STUMBLE | 488 | 58 | 488 | 61 |
| DIP | 397 | 41 | 397 | 43 |
| QUAD | 210 | 4 | 210 | 6 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 534 | 22 | 533 | 22 |
| CREST | 381 | 14 | 380 | 14 |
| RAVINE | 215 | 8 | 215 | 8 |
| RANGE | 225 | 16 | 225 | 16 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | 216 | 4 |
| REACH | 219 | 6 | 219 | 6 |
| STRETCH | 180 | 3 | — | — |

- TAIL 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1 — unchanged from v43). STRETCH by length: 3:14, 4:53, 5:42, 6:33, 7:21, 8:14, 9:3.
- Only census deltas vs v43 are the four new words (DOUBLE 839→840 BOOKMARK, PEAK 449→450 KNOB, WAVE 1,193→1,194 LOGIC, WEAVE 904→905 LOGIC, UNISON 288→289 BOOKMARK, CLUSTER 664→665 NECKLACE, TRIO 360→362 BOOKMARK + NECKLACE, TROUGH 533→534 NECKLACE, CREST 380→381 LOGIC) plus STRETCH itself (180). No existing mechanic lost a word to STRETCH — STRETCH only ever ADDS a tag.
- Bare-list leavers v43→v44 (words that gained STRETCH and left a bare list — all engine-verified as STRETCH words): DOUBLE 42→36 (6: CHANNEL, NARROW, PUDDING, FALSETTO, PULLEY, WARREN), STAIR 42→41 (1: KNOT), PEAK 30→25 (5: BULK, DRUM, MOLD, DORM, BUNK), VALLEY 36→27 (9: BACK, PITY, PLAY, POLICY, TRACK, TRICK, WHEN, TREK, WREN), WAVE 9→7 (2: MUSTARD, FLAMINGO), WEAVE 13→10 (3: NATURE, NOTICE, WAGON), DUET 33→29 (4: BREAK, DREAM, ERUPTION, CAROUSEL), CLUSTER 34→33 (1: KNIGHT), BRIDGE 27→26 (1: NERVE), STUMBLE 61→58 (3: BLACK, BLOCK, CHISEL), DIP 43→41 (2: THANK, TRUNK), QUAD 6→4 (2: NEPTUNE, CARNIVAL). No leavers elsewhere. TAIL+DOUBLE-only still 3 (COMPASS, BADNESS, GLADNESS).

## Changed scores (before → after, all engine-verified)
- STRETCH singles (LINK+STRETCH, School round, anchor = first letter): BRICK 38, THINK 35, PRICEY 42, BOOKMARK 221 (LINK+DOUBLE+UNISON+TRIO+STRETCH). Neutral singles (no LINK): BRICK 25, THINK 23, PRICEY 28, BOOKMARK 148.
- STRETCH alley: BRICK 38 → KNOB 47 → BOOKMARK 319, total 404. All three are LINKs, so the chain climbs to 3 and the streak lifts the second forge ×1.1 and the third ×1.2. KNOB is LINK+PEAK+STRETCH; BOOKMARK is LINK+DOUBLE+UNISON+TRIO+STRETCH; none of the three is a School theme word, so no THEME bonus leaks into the alley.
- New masters: BRICK 557, THINK 553, PRICEY 564, BOOKMARK 832 (all THEME+LINK+STRETCH + 500; BOOKMARK also DOUBLE+UNISON+TRIO).
- New words, neutral: NECKLACE 142 (CLUSTER+TRIO+TROUGH+STRETCH), LOGIC 53 (WAVE+WEAVE+CREST+STRETCH), KNOB 26 (PEAK+STRETCH).
- Older scores that gained STRETCH (all re-derived via node replay under the play-test's exact conditions, each matching the browser actuals exactly): WON 20→30 (first STRETCH forge in the test run — stretch-smith granted there); BOOK alley BOOK 73→109 (BOOK is also a School theme word: THEME+LINK+DOUBLE+PEAK+UNISON+STRETCH), LOOK 64 unchanged, COOK 87 unchanged, cumulative 109 → 173 → 260 (was 73 → 137 → 224); EDUCATION single 77→115 (LINK+DUET+QUINTET+STRETCH), EDUCATION master 615→673 (MASTER+THEME+LINK+DUET+QUINTET+STRETCH), QUINTET alley EDUCATION 115 → EUNOIA 73 → FACETIOUS 162, cumulative 115 → 188 → 350 (was 77 → 150 → 312; EUNOIA/FACETIOUS unchanged); BLACK single 38→57 (LINK+STUMBLE+STRETCH; BLACK is NO LONGER a bare STUMBLE), BLACK alley BLACK 57 → FLAKY 89 → IVORY 115, total 115 (was 38 → 70 → 96; FLAKY 32 / IVORY 26 unchanged), BLACK master 557→586 (MASTER+THEME+LINK+STUMBLE+STRETCH).
- Full-dictionary forge diff: exactly the 176 STRETCH words changed scores (176 old + 4 new, all carrying the STRETCH tag), nothing else. Verified by node replay (neutral setup, anchor = last letter, empty theme set, fresh chain/streak): baseline replay-v44-baseline.json vs post-mechanic replay-v44-stretch.json.
- Must-not-regress (all verified identical): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 207, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, THREAT 654, TRYST 355, SAUCE 69, WORDSMITH fresh forge 577, CIVIC master 1300, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, FACETIOUS 202 / master 803, SPRING 66 / master 566, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, CREST alley 151, TENANT chain 385, TON/NOT 43. (Corrected v43 values, per the v43 bundle agent — the v44 brief's must-not-regress list carried v42-era figures: CLOCK master 628 (not 586 — CLOCK is a REACH word), TROUGH alley total 210 (not 181), RAVINE alley LEXIFORGE total 274 (not 251), TAIL alley total 252 (not 238). All four re-derived on the v44 engine under the play-test's exact conditions and confirmed unchanged by STRETCH: TAIL FULL 51 → LULL 159 (cum 210) → LESS 42 (cum 252); TROUGH BASKET 39 → TROPICAL 86 (cum 125) → LAWYER 85 (cum 210); RAVINE MISTAKE 70 → WONDERFUL 50 (cum 120) → LEXIFORGE 154 (cum 274); CLOCK master 628, LECTURE master 573, VENTURE master 554, ADVENTURE master 688.)

## Compression lever
- **MECH table-drive in `game/src/engine.js`** (done BEFORE the new mechanic landed): the multiplier loop, the tags loop, and the badgeRows loop each carried a 41-pair literal list of the same mechanics; replaced with ONE shared `MECH` table defined after the isX variables, in tags order (MIRROR before DOUBLE — tags order is display order and may be asserted by the play-test; multiplier order is provably safe to change since multiplication commutes over exact binary fractions 1.5/1.25/2, and the code comment already says so; badge-grant order changes only the `newBadges` array order, the SET is identical). Badge stats key derived from the mechanic name with a plural helper: `+es` only for names ending in `ch` (SANDWICH, REACH) or `echo`; otherwise `+s` (TRIO → `trios` is the exception that proves the `o` rule wrong — do NOT use a generic `o → es` rule). THEME/LINK/LOOP kept inline in the multiplier loop (`[[isTheme,'THEME'],[isLink,'LINK'],[isLoop,'LOOP'],...MECH]`). **Verified: 0 point diffs, 0 tag diffs, 0 badge-set diffs across all 4,604 words** (replay-v44-lever.json vs replay-v44-baseline.json); only 7 words have badge grant-order-only diffs (NOON, DEED, REDDER, ANNA, PEEP, TOOT, BOOB — mirror-smith now grants before double-smith; cosmetic only). engine.js 20,901 → 19,467 B (−1,434 B). **Dossier: 163,105 → 161,671 B (headroom 735 B → 2,169 B).**

## Gates
- **Play-test: 1,046 / 1,046 ALL PASS** (run 2 on final code; run 1 also ALL PASS, 0 failures — the typed-word intersection found exactly 4 affected words: WON, BOOK, EDUCATION, BLACK; each re-derived via node replay under the play-test's exact conditions before updating the check. +32 checks vs v43's 1,014: STRETCH block 19 + WON 2 + BOOK/PEAK alley 1 + EDUCATION 1 + BLACK 1 + new level 180–183 name/master checks 8.)
- **Soak: PASS** (score 363, forged 6, chain 6, redraws 0, no errors).
- **Determinism: byte-identical** (dossier sha256 744d940778b8cf351c0271ba5ca07c5cf41069aab3dfa0b349c99b63ecec9700, 2 runs).
- **Fresh-dir: exit 0** (dossier built from a clean copy, text 162,992 B, identical to the main build).
- **Dossier: 162,992 / 163,840 B (848 B headroom, bytes)** — all 12 game files' heads AND tails present (verified against the dossier text; the 8 root files — README, LICENSE, VERIFICATION, main.ts, serve.ts, shots.json, word-game-spec.txt, vendor — are not part of the dossier text by design, same as v43). The word "CUT" appears in the dossier text only inside the how-to LADDER line ("CAT, COT, CUT") — not a truncation marker.
- **End-screen:** LEVEL 184, 44 staged badges (counted from the list, not claimed); stat lines re-measured at 15px Arial (the exact font drawStats uses for lines[2..4]): staged single-digit margins A 104.0 / B 105.0 / C 84.1 px/side; double-digit worst case (every counter 12) A 41.4 / B 42.5 / **C 21.5** — line C is now the tightest (was 70.3 in v43; the '· Stretches 12' addition costs ~49px), still fits. No re-balance needed.
- **Level-select:** 184 levels, 19 rows, grid re-compacted for 184 levels (title 62, y0 94, card 34→32, gapY 1→0, text offsets 8/13/19/25/31 → 7/12/18/24/30; last row bottoms 702, 34px clear of BACK at y 736 — eyeballed).
- **Screenshots:** cover 108,111 B, how-to 251,020 B, molten 115,664 B, end 165,487 B (all < 256 KiB); level-select.jpg re-shot (262,229 B — in devtools/, not screenshots/, so the 256 KiB screenshots cap does not apply; v42's was 269,784 B, v43's 275,375 B).
- **Daily master (run date, VM clock Dec 4): HEMATITE, dailyBest 673.**

## Themes
- New theme entries (base-36 3-char tokens into WORDS, master-first, validated all words in the dictionary): brick (21 words), think (21), pricey (21), bookmark (21). All four decode byte-identically to the word lists; every theme word is in the dictionary. ('cement' and 'stack' were NOT in the dictionary — replaced with 'roof' and 'plaster' in the brick theme; 'ponder' was NOT in the dictionary — replaced with 'reflect' in the think theme.)

## Bugs found and fixed
1. **Masters-script off-by-one (my script, not the game — v43 lesson, re-learned):** the four new levels are indices 179–182, not 180–183 (Grand Forge is index 183). The first run forged masters in the wrong levels and returned the single values 38/35/42/221; fixed the indices, masters replayed cleanly (557/553/564/832).
2. **Masters-script themeSet lowercase (my script, not the game):** the themeSet was built lowercase while the engine uppercases theme words — the first run missed the THEME bonus and returned 538/535/542/721. Fixed by uppercasing the set; masters replayed cleanly.
3. **Staged end-scene stretch count (my brief, not the game):** the brief said the staged end chain holds 1 STRETCH word; the engine audit found 3 — DREAM, MEAD, EDUCATION (the hand audit missed MEAD (M−D=9) and EDUCATION (E−N=9)). Staged `stretches: 3` set in shots.js. The cover chain holds 1 STRETCH word (EDUCATION — its chain tags gain STRETCH automatically, rendered live, no manual fix); the molten chain holds none. The staged newBadges list stays at 44 (it omits stretch-smith/stretch-alley just as it omits stride-smith/stride-alley despite the chain holding 3 STRIDE words — it is a curated snapshot, not a full accounting).
4. **Stale play-test comments fixed (v44):** QUINTET comment (FACETIOUS 135→202, EUNOIA 66→99, masters FACETIOUS 702→803, EUNOIA 599→649, alley 77/48/108/233→115/73/162/350); census comments CLUSTER 609→665, BOOKEND 209→228 (167→185 non-palindromes, 45→0 bare), LEAP bare 30→8, VAULT 271→272 / bare 31→7, TROUGH 530→534 / bare 38→22, CREST 380→381 / bare 20→14, RANGE 224→225. All re-derived from the v44 engine census.
5. **VM clock is UTC (not a bug, noted):** the browser and node share the VM clock (Dec 4 UTC = Dec 5 CST). The daily master at build time is HEMATITE (doy 338 % 295 = 43), dailyBest 673 — recorded as of the run date.

## Exposures
- Dossier headroom 848 B after the lever (was 735 B in v43; the lever freed 1,434 B, the STRETCH work added back ~1,321 B); the next version will need another lever.
- How-to screenshot 251,020 B — 11,124 B under the 256 KiB cap (quality already 70 in shots.json since v31; the new how-to lines fit because the step went 10.0 → 9.5).
- End-screen stat-line margins at double-digit counters: A 41.4 / B 42.5 / C 21.5 px/side (line C is now the tightest — it was line A at 41.5px/side in v43). If the next mechanic lengthens line C again, it will need a re-balance or a shorter line.
- Pre-existing, NOT fixed (deferred per the brief): how-to leading tight (13px text on 9.5px step — the bullet block overlaps, same as v43's 10.0px step; the last lines now sit fully above the tile row, better than v43); TWIN-section intro comment still says COFFEE 193 (stale since v25; play-test 289 is authoritative); INTERNAL is not a theme word in its own level (pre-existing quirk).
- The how-to's last baseline is 679.5, ~8px clear of the tile row at y 690 — the pre-existing v43 defect where the last lines hid behind the tile row is NOT otherwise fixed, per the brief's deferral.

## Count audit (README/VERIFICATION corrections)
- EDGE paragraph now says "twelve ways" (BOOKEND + TAIL + SANDWICH + positional 0–9 = 3 + 9); the eight positional paragraphs (GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH + the new STRETCH) now say "the ten ways" (was "the nine ways"). All re-derived from the v44 engine census.
- CANVAS 554→581 fix (found by the v40 bundle agent, fixed in v41): CANVAS master is 581, engine-verified against the v44 engine — unchanged. ALWAYS 588, CLOCK 628 (CLOCK gained REACH in v43 — see changed scores), CONCERT 559 engine-verified against the v44 engine — unchanged. The other "554" in the README is VENTURE's master score — correct, left alone.
- **QUAD masters correction (from the v42 bundle agent, applied in v43):** the QUAD masters line reads "VENTURE, VEHICLE, TORNADO and LECTURE (554, 622, 597 and 573 points)" — VENTURE 554 is the Adventure-level master; ADVENTURE 688 is the Travel master. Verified in the v44 README: the QUAD paragraph says VENTURE 554; the two "ADVENTURE (688 points as the Travel master)" mentions (LEAP and CREST paragraphs) are correct uses and were left alone. LECTURE master is 573 (not 549 — it rose when BOUND landed in v42).
- **FOOTBALL neutral:** v41's VERIFICATION.md neutral list "FOOTBALL 96" is WRONG — verified against the v44 engine: neutral FOOTBALL is 144 (96 is the no-STRIDE value). Not repeated anywhere in v44.
- **TAIL+DOUBLE-only still 3:** COMPASS, BADNESS, GLADNESS remain (DISPELL left in v43 when it gained REACH).
- **v43-values correction (from the v43 bundle agent, applied in v44):** the v44 brief's must-not-regress list carried four v42-era figures — CLOCK master 586→628, TROUGH alley 181→210, RAVINE alley LEXIFORGE total 251→274, TAIL alley 238→252. All four are v43 REACH gains, confirmed unchanged by STRETCH on the v44 engine (see Changed scores). The v43 prompt already used the corrected values.

## Session IDs (for future bundle briefs)
- v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf, v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (corrected).
- v43 builder session = ee07c56d-494e-447b-9ae9-5f1ef50ad0bf.
- v44 builder session = 21377fd6-41fb-4e4f-a986-1e6887ed99e4.

## Files changed
- game/src/config.js (MULTIPLIERS STRETCH: 1.5; 4 new LEVELS_RAW rows; legend badge 184; stretch-smith/stretch-alley badges; DAILY_MASTERS +7; MODES.campaign.desc '184 themed levels')
- game/src/detectors.js (isStretchWord + intrinsicTags entry)
- game/src/engine.js (MECH table-drive lever; stretches: 0 in freshStats; isStretch scoring + table entry; badgeRows; tags)
- game/src/words.js (4 new words; 4 new THEMES entries)
- game/src/render.js (how-to STRETCH bullet; scoring line +STRETCH; statLines '· Stretches ${s.stretches}'; level-select grid re-compact; title menu '184 themed levels'; how-to step 10.0 → 9.5)
- game/src/shots.js (end scene index 179→183; staged stretches: 3)
- devtools/playtest.cjs (v44 content block; 25 new STRETCH checks; updated expectations for WON/BOOK/EDUCATION/BLACK + alley cumulatives; daily master list 288→295; stale comment fixes)
- devtools/shots.cjs, devtools/soak.cjs, devtools/levelselect.cjs (v44 paths / 184-level comment)
- README.md (STRETCH paragraph; counts 184/104; family paragraphs ten/twelve ways; STUMBLE bare list 61→58; QUINTET/BLACK scores; TROUGH 533→534, CREST 380→381; scoring line +STRETCH)
- shots.json (unchanged — quality 70 for how-to already)
