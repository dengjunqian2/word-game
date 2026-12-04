# LEXIFORGE v43 — Verification

## Summary
- **Mechanic: REACH** (|first−last| == 8, no A/Z wrap, ×1.5, stacks) — the 9th positional member: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8.
- **Dictionary 4,604 words (+4):** ALIBI, HICCUP, OUTLAW, PHOENIX — appended at the end of the literal, verified missing first, real English, ≤9 letters. All four are REACH words. (MACHINE / STICK / STOCK / UNIFORM / COMEBACK / MEGAPHONE were already in the v42 dictionary — they are the 6 bare REACHs, four of them now campaign masters.)
- **Campaign 180 levels (+4):** Machine / Uniform / Comeback / Megaphone (masters 576 / 565 / 618 / 609; Grand Forge = level 180). **Badges 102 (+2):** reach-smith, reach-alley. **Daily Forge masters 288 (+8):** the 4 bare REACH masters + ALIBI / HICCUP / OUTLAW / PHOENIX. All 288 unique and in the dictionary (verified by config check).
- **REACH: 219 words, 6 bare** (MACHINE, STICK, STOCK, UNIFORM, COMEBACK, MEGAPHONE).
- **Candidate counted first, then picked:** DIFF8 (positional diff 8): 215 words, 6 bare. GAP5 (X?????X, 5-gap repeat): 81 words, 2 bare (COMEBACK, STARFISH) — too thin, rejected. Neither candidate swallows any existing mechanic whole. (Probe lesson, re-learned: the dictionary literal is lowercase and detectors expect UPPERCASE — the first probe run without uppercasing gave garbage DRY/CLUSTER overlaps; fixed by uppercasing first, as in v23.)
- **Verdict: BETTER than v42** (see changed scores below; no regressions — every changed score is a REACH gain or its knock-on).

## Census (engine-counted, v43 vs v42)

| mechanic | v43 total | v43 bare | v42 total | v42 bare |
|---|---|---|---|---|
| DOUBLE | 839 | 42 | 838 | 45 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 42 | 150 | 44 |
| SLIDE | 95 | 20 | 95 | 20 |
| PEAK | 449 | 30 | 449 | 33 |
| VALLEY | 648 | 36 | 648 | 46 |
| WAVE | 1,193 | 9 | 1,192 | 9 |
| WEAVE | 904 | 13 | 903 | 14 |
| DUET | 883 | 33 | 881 | 38 |
| UNISON | 288 | 0 | 288 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 664 | 34 | 664 | 36 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 439 | 8 | 438 | 8 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 497 | 27 | 497 | 29 |
| TRIO | 360 | 6 | 360 | 7 |
| STUMBLE | 488 | 61 | 488 | 61 |
| DIP | 397 | 43 | 397 | 47 |
| QUAD | 210 | 6 | 210 | 6 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 533 | 22 | 533 | 26 |
| CREST | 380 | 14 | 380 | 15 |
| RAVINE | 215 | 8 | 215 | 10 |
| RANGE | 225 | 16 | 225 | 16 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | 216 | 4 |
| REACH | 219 | 6 | — | — |

- TAIL 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1). REACH by length: 3:14, 4:55, 5:55, 6:40, 7:25, 8:20, 9:10.
- Only census deltas vs v42 are the four new words (DOUBLE 838→839 HICCUP, WAVE 1,192→1,193 PHOENIX, WEAVE 903→904 ALIBI, DUET 881→883 OUTLAW + PHOENIX, SANDWICH 438→439 ALIBI) plus REACH itself (219). No existing mechanic lost a word to REACH — REACH only ever ADDS a tag.
- Bare-list leavers v42→v43 (words that gained REACH and left a bare list — all engine-verified as REACH words): DOUBLE 45→42 (3: TUNNEL, ZIPPER, MASSIVE), STAIR 44→42 (2: LOST, ELM), PEAK 33→30 (3: LORD, PUSH, CORK), VALLEY 46→36 (10: HELP, LAST, LEFT, LIFT, LIST, SICK, SNACK, SOCK, GECKO, TRIBAL), WEAVE 14→13 (1: MINUTE), DUET 38→33 (5: JUNIOR, STEAK, MAIZE, FRACTION, MAGPIE), CLUSTER 36→34 (2: PUNCH, MANTLE), BRIDGE 29→27 (2: CHECK, CLICK), TRIO 7→6 (1: MULTIPLE), DIP 47→43 (4: SHARK, SPARK, MAPLE, PLUSH), TROUGH 26→22 (4: TRAVEL, JASPER, TROWEL, TROPICAL), CREST 15→14 (1: CHIPMUNK), RAVINE 10→8 (2: MISTAKE, SIDEWALK). No leavers elsewhere. TAIL+DOUBLE-only shrank 4→3 (DISPELL left — it is a REACH word; COMPASS, BADNESS, GLADNESS remain).

## Changed scores (before → after, all engine-verified)
- REACH singles (LINK+REACH, School round, anchor = first letter): MACHINE 50, STICK 32, STOCK 32, UNIFORM 43, COMEBACK 79, MEGAPHONE 73. Neutral singles (no LINK): MACHINE 34, STICK 21, STOCK 21, UNIFORM 29, COMEBACK 53, MEGAPHONE 48.
- REACH alley: MACHINE 50 → ELM 20 → MEGAPHONE 105, total 175. ELM is LINK+STAIR+REACH; none of the three is a School theme word, so no THEME bonus leaks into the alley.
- New masters: MACHINE 576, UNIFORM 565, COMEBACK 618, MEGAPHONE 609 (all THEME+LINK+REACH + 500).
- Older scores that gained REACH (all re-derived via node replay under the play-test's exact conditions, each matching the browser actuals exactly): LEAD 19→29; DEAD combo total 304→314 (DEAD's own 285 unchanged — knock-on of LEAD); PEAK alley COOK own 58→87, total 195→224; VALLEY alley LET own 18→27, total 89→98; CLOCK master 586→628; TROUGH alley TROPICAL own 57→86, cumulative 96→125, LAWYER cumulative 181→210 (LAWYER's own 85 unchanged — knock-on of TROPICAL); CHIPMUNK master 624→686; MISTAKE single 47→70; RAVINE alley MISTAKE 70, WONDERFUL cumulative 97→120 (own 50 unchanged), LEXIFORGE cumulative 251→274 (own 154 unchanged); SIDEWALK master 595→642.
- Full-dictionary forge diff: exactly the 219 REACH words changed scores (215 old + 4 new), nothing else. Verified by node replay (neutral setup, anchor = last letter, empty theme set, fresh chain/streak): baseline replay-v43-baseline.json vs post-mechanic replay-v43-mechanic.json.
- Must-not-regress (all verified identical): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 207, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, THREAT 654, TRYST 355, SAUCE 69, WORDSMITH fresh forge 577, CIVIC master 1300, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, FACETIOUS 202 / master 803, SPRING 66 / master 566, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, CREST alley 151, TENANT chain 385, TON/NOT 43. (TAIL alley: v42 total 252, unchanged. NOTE: CLOCK master 586 is NO LONGER in this list — CLOCK is a REACH word, 586→628 is a real gain, not a regression. The v42 brief's must-not-regress list is wrong for CLOCK in v43. The TROUGH alley total 181 is superseded by the REACH gain, now 210.)

## Compression lever
- **Multiplier table-drive** (done BEFORE the new mechanic landed): the 43 one-line `export const X_MULTIPLIER = v;` exports in config.js replaced by a single `MULTIPLIERS` object (THEME 1.5, LINK 1.5, LOOP 2, DOUBLE 1.25, all others 1.5, MOLTEN 2); engine.js imports `MULTIPLIERS` only and the scoring loop uses `MULTIPLIERS[k]` with string keys. **Verified: 0 forge diffs across all 4,600 words** (replay-v43.mjs neutral setup, baseline vs post-lever replay JSONs). No `_MULTIPLIER` references remain anywhere in the dir. **Dossier: 163,495 → 161,638 B (headroom 345 B → 2,202 B).**
- NOTE for the push verification: config.js no longer has individual `X_MULTIPLIER = 1.5` lines — the new mechanic's multiplier is `REACH: 1.5` inside the MULTIPLIERS table; the push check must look for that instead.

## Gates
- **Play-test: 1,014 / 1,014 ALL PASS** (run 2 on final code; run 1 was 1,001 PASS + 13 FAIL — all 13 real REACH gains or their knock-ons, each re-derived via node replay under the play-test's exact conditions before updating the check).
- **Soak: PASS** (score 319, forged 6, chain 6, redraws 0, no errors).
- **Determinism: byte-identical** (dossier sha256 930bd24a727aa29aa7e7c45d4ac358d869326c0412e2fd63c298b7ec8ca73cb2, 3 runs).
- **Fresh-dir: exit 0** (dossier built from a clean copy, text 163,105 B, sha identical to the main build).
- **Dossier: 163,105 / 163,840 B (735 B headroom, bytes)** — all 12 game files' heads AND tails present (verified against the dossier text; the 8 root files — README, LICENSE, VERIFICATION, main.ts, serve.ts, shots.json, word-game-spec.txt, vendor — are not part of the dossier text by design, same as v42).
- **End-screen:** LEVEL 180, 44 staged badges (counted from the list, not claimed); stat lines re-balanced (Misses moved to line A, Fuses to line B, Reaches added to line C); worst stat-line margin **41.5px/side on line A at double-digit counters** (B 42.5, C 70.3 — measured in the browser with canvas measureText at 15px Arial, the exact font drawStats uses for lines[2..4]; staged single-digit margins A 99.8 / B 105.0 / C 128.7, cross-checked against the screenshot pixels within ~1px).
- **Level-select:** 180 levels, 18 rows, grid UNCHANGED from v42 (title 62, y0 94, card 34; last row bottoms 723, 13px clear of BACK — eyeballed).
- **Screenshots:** cover 107,825 B, how-to 253,466 B, molten 115,691 B, end 164,982 B (all < 256 KiB); level-select.jpg re-shot.
- **Daily master (run date, VM clock Dec 4): GRANITE, dailyBest 543.**

## Themes
- New theme entries (base-36 3-char tokens into WORDS, master-first, validated all words in the dictionary): machine (21 words), uniform (20), comeback (20), megaphone (19). All four decode byte-identically to the word lists; every theme word is in the dictionary. ('factory' was NOT in the dictionary — replaced with 'workshop' in the machine theme.)

## Bugs found and fixed
1. **Probe uppercase trap (process, caught before building):** the first DIFF8 probe ran on the lowercase dictionary literal and reported all 215 DIFF8 words as DRY/CLUSTER — detectors expect UPPERCASE. Fixed by uppercasing first (v23 lesson, re-learned); the corrected probe gave DIFF8 215 / GAP5 81.
2. **Census-script uppercase trap (same root cause):** the first census run reported WEAVE 0 / DUET 0 / DRY 4,604 — fixed the same way; the corrected census is the table above.
3. **Masters-script off-by-one (my script, not the game):** the four new levels are indices 175–178, not 176–179 (Grand Forge is index 179). The first run failed with "Needs the anchor U" (it hit the Uniform level while forging MACHINE); fixed the indices, masters replayed cleanly.
4. **Alley forged in a master round (my script, not the game):** forging MACHINE in its own level ends the round, so the alley can't continue there. Fixed by forging the alley in a non-master round (campaign 7, anchor overridden), exactly like v42's BOUND alley.
5. **EXAM theme leak (alley choice, caught by engine audit):** the first REACH alley draft used EXAM as the middle word — EXAM is a School theme word, so it picked up a THEME bonus (206). Replaced with ELM (LINK+STAIR+REACH, no School theme membership) — clean alley 50 → 20 → 105 = 175.
6. **VM clock is UTC (not a bug, noted):** the browser and node share the VM clock (Dec 4 UTC = Dec 5 CST). The daily master at build time is GRANITE (doy 338 % 288 = 50), dailyBest 543 — recorded as of the run date.

## Exposures
- Dossier headroom 735 B after the lever (was 345 B in v42; the lever freed 1,857 B, the REACH work added back ~1,467 B); the next version will need another lever.
- How-to screenshot 253,466 B — only 8,678 B under the 256 KiB cap (quality already 70 in shots.json since v31).
- End-screen stat-line margins at double-digit counters: A 41.5 / B 42.5 / C 70.3 px/side (re-balanced this version; line A is now the tightest — it was line C at 39.0px/side in v42).
- Pre-existing, NOT fixed (deferred per the brief): how-to leading tight (13px text on 10.2px step); TWIN-section intro comment still says COFFEE 193 (stale since v25; play-test 289 is authoritative); INTERNAL is not a theme word in its own level (pre-existing quirk).
- The v39-era RAVINE intro comment in playtest.cjs said "214 words, 14 bare" (stale since v39) — fixed to "215 words, 8 bare" in v43.

## Count audit (README/VERIFICATION corrections)
- EDGE paragraph now says "eleven ways" (BOOKEND + TAIL + SANDWICH + positional 0–8 = 3 + 8); the five positional paragraphs (GAP/SPAN/LEAP/VAULT/STRIDE/BOUND) now say "the nine ways" (was "the eight ways"); the REACH paragraph states "the nine ways". All re-derived from the v43 engine census.
- CANVAS 554→581 fix (found by the v40 bundle agent, fixed in v41): CANVAS master is 581, engine-verified against the v43 engine — unchanged. ALWAYS 588, CLOCK 586→628 (CLOCK gained REACH — see changed scores), CONCERT 559 engine-verified against the v43 engine — unchanged. The other "554" in the README is VENTURE's master score — correct, left alone.
- **QUAD masters correction (from the v42 bundle agent, applied in v43):** the QUAD masters line reads "VENTURE, VEHICLE, TORNADO and LECTURE (554, 622, 597 and 573 points)" — VENTURE 554 is the Adventure-level master; ADVENTURE 688 is the Travel master. The v41 prompt's "ADVENTURE (688)" in that line was wrong. Verified in the v43 README: the QUAD paragraph says VENTURE 554; the two "ADVENTURE (688 points as the Travel master)" mentions (LEAP and CREST paragraphs) are correct uses and were left alone.
- **FOOTBALL neutral:** v41's VERIFICATION.md neutral list "FOOTBALL 96" is WRONG — verified against the v43 engine: neutral FOOTBALL is 144 (96 is the no-STRIDE value). Not repeated anywhere in v43.
- **TAIL+DOUBLE-only 4→3:** DISPELL left (it is a REACH word); COMPASS, BADNESS, GLADNESS remain.

## Session IDs (for future bundle briefs)
- v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf, v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (corrected).
- v42 builder session (continuation) = 8957901f-68b3-4253-bc67-bec9f74131b5.
- v43 builder session = ee07c56d-494e-447b-9ae9-5f1ef50ad0bf.

## Files changed
- game/src/config.js (MULTIPLIERS table-drive; REACH: 1.5; 4 new LEVELS_RAW rows; legend badge 180; reach-smith/reach-alley badges; DAILY_MASTERS +8; MODES.campaign.desc '180 themed levels')
- game/src/detectors.js (isReachWord + intrinsicTags entry)
- game/src/engine.js (reaches: 0 in freshStats; isReach scoring + table entry; badgeRows; tags)
- game/src/words.js (4 new words; 4 new THEMES entries)
- game/src/render.js (how-to REACH bullet; scoring line +REACH; statLines re-balance; title menu '180 themed levels')
- game/src/shots.js (end scene index 175→179; staged reaches: 0)
- devtools/playtest.cjs (v43 content block; 21 new REACH checks; 13 updated expectations, all re-derived)
- devtools/shots.cjs, devtools/soak.cjs, devtools/levelselect.cjs (v43 paths / 180-level comment)
- README.md (REACH paragraph; counts 180/102/288; family paragraphs nine/eleven ways; bare-list leavers; changed master scores)
- shots.json (unchanged — quality 70 for how-to already)
