# LEXIFORGE v50 — Verification

## Summary
- **Mechanic: QUARTER** (|first−last| == 15, no A/Z wrap, ×1.5, stacks) — the 16th positional member: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 / BAKER 13 / FORTNIGHT 14 / QUARTER 15.
- **Dictionary 4,632 words (+4):** COSTAR, CROSSBAR, INBOX, INFLUX — verified missing first, real English. All four are QUARTER words. (EXPORT / TABLE / TWICE / ENLIST were already in the v49 dictionary — they are 4 of the 6 bare QUARTERs, now campaign masters; THOSE / SLOPED are the other 2 bare QUARTERs, unleveled like WHISK / FISHER / STARLING / PACKED in v47.)
- **Campaign 208 levels (+4):** Export / Table / Twice / Enlist (masters 573 / 531 / 544 / 529; Grand Forge = level 208). **Badges 116 (+2):** quarter-smith, quarter-alley. **Daily Forge masters 338 (+4):** the 4 new words only — see the note in Exposures. All 338 unique and in the dictionary (verified by module import).
- **QUARTER: 211 words, 6 bare** (EXPORT, TABLE, THOSE, TWICE, ENLIST, SLOPED). By length: 3:12, 4:34, 5:61, 6:52, 7:22, 8:19, 9:11. (On the v49 dictionary it was 207 words, 6 bare — the same 6; the 4 new words are the only additions.)
- **Candidates counted first, then picked (engine-counted on the v49 dictionary, 4,628 words, UPPERCASE):** DIFF15 (positional diff 15): 207 words, 6 bare (EXPORT, TABLE, THOSE, TWICE, ENLIST, SLOPED). GAP5 (X?????X, 5-gap repeat): 83 words, 0 bare — exact repeatGap logic including the "clean" rule — too thin, rejected a seventh time (on the v43 dict it was 100 words, 1 bare; on the v44 dict 82 words, 1 bare; on the v45 dict 83 words, 1 bare; on the v46 dict 83 words, 0 bare; on the v47 dict 83 words, 0 bare; on the v48 dict 83 words, 0 bare). Neither candidate swallows any existing family whole (max overlaps are partial only: WAVE 45, DUET 43, DIP 43, BRIDGE 36, WEAVE 35, DOUBLE 33, CLUSTER 31, STUMBLE 28, SANDWICH 26, RANGE 18, SLIDE 13, VALLEY 13, UNISON 12, RAVINE 12, TROUGH 11, TRIO 8, CREST 8, TAIL 7, STAIR 6, PEAK 6, QUAD 6, CHOIR 2, TWIN 1, QUINTET 1).
- **Verdict: BETTER than v49** (see changed scores below; no regressions — every changed score is a QUARTER gain or its knock-on).

## Census (engine-counted, v50 vs v49)

| mechanic | v50 total | v50 bare | v49 total | v49 bare |
|---|---|---|---|---|
| DOUBLE | 842 | 18 | 841 | 19 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 23 | 150 | 25 |
| SLIDE | 95 | 8 | 95 | 11 |
| PEAK | 451 | 5 | 451 | 6 |
| VALLEY | 649 | 5 | 649 | 8 |
| WAVE | 1,196 | 6 | 1,196 | 6 |
| WEAVE | 908 | 3 | 908 | 4 |
| DUET | 888 | 8 | 888 | 14 |
| UNISON | 290 | 0 | 290 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 669 | 13 | 667 | 17 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 439 | 3 | 439 | 4 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 499 | 8 | 499 | 16 |
| TRIO | 364 | 3 | 364 | 3 |
| STUMBLE | 493 | 34 | 490 | 38 |
| DIP | 398 | 8 | 398 | 12 |
| QUAD | 211 | 2 | 211 | 2 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 538 | 9 | 538 | 9 |
| CREST | 384 | 1 | 384 | 2 |
| RAVINE | 217 | 2 | 217 | 2 |
| RANGE | 226 | 7 | 226 | 12 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | 216 | 4 |
| REACH | 219 | 6 | 219 | 6 |
| STRETCH | 180 | 3 | 180 | 3 |
| DECADE | 140 | 3 | 140 | 3 |
| ELEVEN | 231 | 10 | 231 | 10 |
| DOZEN | 208 | 9 | 208 | 9 |
| BAKER | 169 | 5 | 169 | 5 |
| FORTNIGHT | 225 | 11 | 225 | 11 |
| QUARTER | 211 | 6 | — | — |

- Only census deltas vs v49 are the four new words (DOUBLE 841→842 CROSSBAR, CLUSTER 667→669 CROSSBAR + INFLUX, STUMBLE 490→493 COSTAR + INBOX + INFLUX) plus QUARTER itself (211). No existing mechanic lost a word to QUARTER — QUARTER only ever ADDS a tag.
- Bare-list leavers v49→v50 (words that gained QUARTER and left a bare list — all engine-verified as QUARTER words; 44 total): DOUBLE 19→18 (1: COLLAR), STAIR 25→23 (2: AMP, DIMS), SLIDE 11→8 (3: THE, SLED, SOLD), PEAK 6→5 (1: STUPID), VALLEY 8→5 (3: TRACE, TRADE, TRIBE), WEAVE 4→3 (1: CEDAR), DUET 14→8 (6: CLEAR, JOURNEY, SHOULD, SEABIRD, JUICY, COUGAR), CLUSTER 17→13 (4: TACKLE, WORTH, TRICKLE, WORDSMITH), SANDWICH 4→3 (1: ELECT), BRIDGE 16→8 (8: CORNER, EXPECT, EXPERT, TASTE, PASTA, CARPENTER, TENSE, CONDOR), STUMBLE 38→34 (4: EXACT, EXIST, INDEX, CLOVER), DIP 12→8 (4: SECOND, SPEND, SCARED, TROPE), CREST 2→1 (1: RUSTIC), RANGE 12→7 (5: CHAPTER, CONSIDER, CUSTOMER, COLANDER, CLIMBER).
- TAIL+DOUBLE-only is still 2 (COMPASS, BADNESS).

## Changed scores (before → after, all engine-verified)
- QUARTER singles (LINK+QUARTER, School round, anchor = first letter): EXPORT 49, TABLE 20, TWICE 29, ENLIST 20. Neutral singles (no LINK): EXPORT 33, TABLE 14, TWICE 20, ENLIST 13. All four are bare QUARTERs.
- QUARTER alley: EXPORT 49 → TELESCOPE 151 → ELEPHANT 166, total 366. All three are LINKs, so the chain climbs to 3 and the streak lifts the second forge ×1.1 and the third ×1.2. EXPORT is a bare QUARTER; TELESCOPE is LINK+SANDWICH+QUAD+QUARTER (single 125); ELEPHANT is LINK+SANDWICH+RANGE+QUARTER (single 115); none of the three is a School theme word, so no THEME bonus leaks into the alley.
- New masters: EXPORT 573, TABLE 531, TWICE 544, ENLIST 529 (all THEME+LINK+QUARTER + 500; all four are bare QUARTERs).
- New words, neutral: COSTAR 26 (STUMBLE+QUARTER), CROSSBAR 59 (DOUBLE+CLUSTER+QUARTER), INBOX 41 (STUMBLE+QUARTER), INFLUX 78 (CLUSTER+STUMBLE+QUARTER). LINK values: COSTAR 39, CROSSBAR 89, INBOX 61, INFLUX 117.
- Older singles and alleys that gained QUARTER (all re-derived via node replay under the play-test's exact conditions, each matching the browser actuals exactly): EAT 15→23 (LINK+VALLEY+WAVE+DUET+QUARTER); NEST chain BEAT 53→61 (BEAT's own 38 unchanged), GREAT 85→93 (own 32 unchanged), THREAT 665→673 (own 580 unchanged); TREAT cumulative 194→202 (own 179 unchanged); ENLIST in the anagram alley 77→84 (own points 16→23), INLETS cumulative 115→122 (own 38 unchanged); SLIDE alley SOLD 27→34 (own 14→21), WOLD 52→59 (own 25 unchanged); SEED 24→36 (LINK+DOUBLE+SLIDE+UNISON+QUARTER); CLUSTER alley THREE 655→726 (own 142→213); SANDWICH alley PAPA 324→366 (own 85→127), ALARM 424→466 (own 100 unchanged), MOM 828→870 (own 404 unchanged); CHAPTER single 50→76 (LINK+RANGE+QUARTER).
- Older masters that gained QUARTER (all re-derived via node replay): CHAPTER master 576→613 (THEME+LINK+RANGE+QUARTER + 500, level 164); WORDSMITH Grand Forge master 577→615 (THEME+LINK+CLUSTER+QUARTER + 500, level 208). WORDSMITH neutral 51→77, LINK 77→115.
- Full-dictionary forge diff: exactly the 207 QUARTER words changed scores, plus the 4 new words (211 changes total), nothing else. Verified by node replay (neutral setup, anchor = last letter, empty theme set, fresh chain/streak): baseline (v49 engine) vs post-mechanic. Note: the engine's letter-value lookup is case-sensitive for the DRY/CLUSTER vowel/consonant sets, so `intrinsicTags` on lowercase input spuriously adds DRY and CLUSTER tags — the forge diff and the census were both computed on UPPERCASE words.
- Must-not-regress (all verified identical via the forge diff — none of these words is a QUARTER word, so no score moved): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 311, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, TRYST 355, SAUCE 104, FIRST 53, AUDIO 39, CIVIC master 1300, CLOCK master 628, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, TAIL alley 252, TROUGH alley 210, CREST alley 151, TENANT chain 385, TON/NOT 43, BOUND singles NUTMEG 29 / ROSEMARY 51 / ANGELFISH 68 / GOLDEN 26, BOUND alley ANGELFISH 68 → HYDRA 143 → AFTERMATH 157 total 368, LATE 35, LACE total 73, LAKE total 157, LANE total 202, GREEN 49, LECTURE master 573, WON 30, BOOK alley 109 / cumulative 260, EDUCATION 115 / master 673, BLACK 57 / alley total 115 / master 586, STRETCH singles BRICK 38 / THINK 35 / PRICEY 42 / BOOKMARK 221, STRETCH alley BRICK 38 → KNOB 47 → BOOKMARK 319 total 404, DESIGN 26 / master 539, RADISH 33 / master 549, BENGAL 29 / master 544, DANDELION 106 / master 659, DECADE alley DESIGN 26 → NOMAD 42 → DANDELION 152 total 220, DOLPHIN master 658, HAMMER master 580, SAFARI master 723, BEAUTIFUL master 702, BELL master 565, JACKET master 639, DRAGON master 559, ORANGE master 551, ELEVEN singles (LINK) PRICE 26 / PRIDE 23 / PICTURE 40 / ANGEL 18 (neutral 18/16/26/12), ELEVEN alley PRICE 26 → EQUIP 127 → PICTURE 57 total 210, CHAMPION master 651, BOOKWORM master 710, WATERFALL master 680, PARADISE master 646, ORCHARD master 737, CANYON master 581, GLACIER master 622, BLOOM master 611, CABIN master 589, PALACE master 665, PLANE master 546, TSUNAMI master 573, PRODUCE master 597, DOZEN singles (LINK) BROKEN 39 / FINGER 33 / HONEST 29 / MONKEY 49, DOZEN alley FINGER 33 → ROOF 62 → FOSTER 63 total 158, BECKON 69 / FOSTER 44 / LATEX 118 / SOMETHING 96 (LINK values; neutrals 46/29/79/64), GORGEOUS 299 / master 799, MELODY 59 / master 588, SURFING master 589, SKATING master 597, ALARM master 604, TWIN alley total 992, BAKER singles (LINK) PLASTIC 40 / ASPEN 20 / ABDOMEN 43 / RINSE 15, BAKER alley ASPEN 20 → NEBULA 71 → ALIEN 32 total 123, BAKER masters PLASTIC 559 / ASPEN 531 / ABDOMEN 565 / RINSE 522, BINGO 35 / JIGSAW 83 / HAIKU 79 / ALIEN 22 (LINK values; neutrals 23/55/53/15), FACETIOUS 303 / master 954, LIBRARY master 646, EQUATOR 86, REPLACE 59, GHOST 39, TRIO alley 265 (LIKELY 115, LIVELY 106), QUAD alley 255 (REPLACE 65), QUINTET alley 430 (FACETIOUS 242), FORTNIGHT singles (LINK) FORECAST 51 / SHORE 23 / SLOPE 20 / SHINE 23, FORTNIGHT alley FORECAST 51 → THIEF 131 → FAULT 114 total 296, FORTNIGHT masters FORECAST 577 / SHORE 535 / SLOPE 531 / SHINE 535, SHAPE master 566, DISCOVER master 624, FUSE/TEARDROP cumulative 2184. (THREAT 665→673, NEST chain GREAT 85→93, SANDWICH alley 828→870, WORDSMITH master 577→615 moved to the changed-scores list above — they are QUARTER gains, not regressions.)

## Compression lever
- **THEMES_IDX 3-char base-36 tokens → 2-char base-85 tokens** (done BEFORE the new mechanic landed): the theme index in `game/src/words.js` now stores each word as a 2-character token in base 85 (85×85 = 7,225 > 4,632 words; charset `A-Z a-z 0-9` + `!#$%&()*+,-./:;<=>?@[]^`), decoded by `THEMES = Object.fromEntries(Object.entries(THEMES_IDX).map(([k, s]) => [k, s.match(/../g).map((t) => WORDS[B85.indexOf(t[0]) * 85 + B85.indexOf(t[1])]).join(' ')]))`. Token chars 21,846 → 14,564 (−7,282 B); words.js 55,911 → 48,967 B net (−6,944 B: lever −7,282 B, new words/themes +338 B). **Verified: deep-compare identical** — THEMES decode byte-identical to v49 for all 203 themes (0 diffs) and full-dictionary forge diff vs the v49 baseline (lever only) = 0 changes (all 4,628 v49 words reproduce exactly). Dossier 158,656 → 152,465 B (headroom 5,184 → 11,375 B) — the lever freed 7,282 B in words.js, the QUARTER work added back ~1,091 B net.

## Gates
- **Play-test: 1,200 / 1,200 ALL PASS** (run 3 on final code; run 2 was 1,200/1,200 on pre-rebalance code, run 1 was 1,198 PASS / 2 FAIL — both were NEST-chain EAT knock-ons, each re-derived via node replay under the play-test's exact conditions before updating the check, so run 3 was clean). +19 checks vs v49's 1,181: QUARTER block 19 (4 singles + quarter-smith badge + 3 alley word checks + 2 alley info checks + 8 master checks).
- **Soak: PASS** (score 317, forged 6, chain 6, redraws 0, no errors).
- **Determinism: byte-identical** (dossier sha256 1ba47f89f46a45080f57defa6713d0d876c88b52ed4530aa65bc637872222201, 2 runs on the final screenshots).
- **Fresh-dir: exit 0** (dossier built from a clean copy of the submission tree, sha256 identical to the main build).
- **Dossier: 152,465 / 163,840 B (11,375 B headroom, bytes)** — all 12 game files' heads AND tails present (verified against the dossier text). The word "CUT" appears in the dossier text exactly once, inside the how-to LADDER line ("CAT, COT, CUT") — not a truncation marker.
- **End-screen:** LEVEL 208, 44 staged badges (counted from the list, not claimed: 22 left column + 22 right column, including "Legend — Finish level 208, Grand Forge"); stat font 13px; double-digit worst case measured in headless Chromium at 13px Arial: line A **41.7px/side**, line B **35.8px/side**, line C **35.7px/side** — balanced after the v50 re-balance (Nests moved from line B to line C, Quarters leads line B after Fortnights; before the re-balance line B measured 4.4px/side — too tight for cross-platform Arial variance, hence the move). Staged chain holds two QUARTER words (EAT, WORDSMITH — `quarters: 2`, engine-audited) and three FORTNIGHT words (REED, DOOR, ROOD); the cover chain holds two QUARTER words (EAT, TONE) and the molten chain holds two (EAT, PLEA). End-chain stat claims re-verified from the re-shot screenshot: Quarters 2, Fortnights 3, Bakers 0, Dozens 0, Elevens 0, Decades 0.
- **Level-select:** 208 levels, 21 rows (20 full rows of 10 + 8 in the last row: Shore, Slope, Shine, Export, Table, Twice, Enlist, Grand Forge); grid unchanged (title 62, y0 94, card 34); last row clear of BACK — eyeballed on the re-shot level-select.jpg (all 208 cards visible).
- **Screenshots:** cover 109,391 B, how-to 253,461 B, molten 117,020 B, end 165,095 B (all < 256 KiB); level-select.jpg re-shot (283,256 B — in devtools/, not screenshots/, so the 256 KiB screenshots cap does not apply). How-to ROSE by 607 B (one new QUARTER bullet): 8,683 B under the cap now.
- **Daily master (run date, VM clock Dec 4): EMBER, dailyBest 559 (runs 1–3).**

## Themes
- New theme entries (base-85 2-char tokens into WORDS, master-first, validated all words in the dictionary): export (21 words), table (21), twice (21), enlist (21). All four decode byte-identically to the word lists; every theme word is in the dictionary.

## Bugs found and fixed
1. **Lever script's `String.replace` corrupted words.js (the `$` trap):** the first lever run truncated a `museum` token line because `String.replace` with a replacement STRING interprets `$` patterns (`$'`, `` $` ``, `$&`, `$1`…) and the base-85 tokens contain `$`. words.js was restored from v49 and the script re-run with replacer functions; then verified THEMES decode byte-identical and forge diff 0.
2. **The node script that appends the 4 new words + 4 theme entries threw "themes block close not found" before writing:** the THEMES_IDX block closes with `};` followed by `const B85`, not `export const THEMES`. Fixed the anchor; words.js was untouched by the failed run (throw before write). Verified dict 4,632 and all 4 themes decode.
3. **Play-test run 1: 2 failures, both NEST-chain EAT knock-ons** — GREAT 85→93, THREAT 665→673. The pre-scan caught EAT as a QUARTER word but the chain's cumulative checks weren't in the re-derive list (the chain's first word EAT feeds all three later checks). Each failing expectation was re-derived via node replay under the play-test's exact conditions before updating the check.
4. **v49's staged end scene claimed WORDSMITH best-word 603, but the v49 engine's Grand Forge master is 577** — the staged value was stale (it predates the current engine state). v50's staged 615 matches the v50 engine (masterScore 615). Also: the v49 VERIFICATION's "WORDSMITH fresh forge 577" IS the Grand Forge master score (577 = 77 forge points + 500); in v50 it is 615 (115 + 500). WORDSMITH neutral 51→77, LINK 77→115.
5. **README fixes (found by my own audit):** THREE 142→213 (own points, CLUSTER alley total 655→726); PAPA 85→127 (own points, SANDWICH alley total 828→870); CHAPTER single 50→76 and master 576→613; the play-test's FORTNIGHT comment said 221 words (stale v48-dict count) — fixed to 225.
6. **Tooling paths (v49 bundle-agent note):** shots.cjs, soak.cjs, playtest.cjs and levelselect.cjs were verified to point at the v50 dir before running (shots.cjs ROOT = v50, soak.cjs reads v50 words.js, playtest/levelselect use localhost:8081 served from the v50 dir, levelselect writes devtools/level-select.jpg relative to CWD = v50). All 4 screenshots re-shot into the v50 dir (new md5s, new mtimes); the v49 dir's screenshots are untouched.

## Exposures
- Dossier headroom 11,375 B (was 5,184 B in v49; the lever freed 7,282 B in words.js, the QUARTER work added back ~1,091 B net — the next version will need another lever).
- How-to screenshot 253,461 B — 8,683 B under the 256 KiB cap (was 9,290 B under in v49; the QUARTER bullet cost 607 B and the flavor-tail trims are spent). Quality already 70 in shots.json since v31; the next mechanic's bullet will cost ~600 B — the next version needs a fresh lever or shorter lines.
- End-screen stat-line margins at double-digit counters: line A 41.7 / B 35.8 / C 35.7px/side (measured in headless Chromium at 13px Arial after the v50 re-balance — Nests moved from line B to line C, Quarters leads line B after Fortnights). Balanced; the next mechanic will need another lever or re-balance (line B has 35.8px/side left).
- **Daily Forge masters 338 (+4): only the 4 new words were added** — the 4 new level masters (EXPORT/TABLE/TWICE/ENLIST) were NOT added to the daily pool (unlike v49, which added both masters and new words). The pool is a curated rotation, not all masters; the parent brief's "342" assumed the v49 pattern — the engine-counted 338 is authoritative and consistent across config/play-test/README. v51 may add the masters if the pool should track them.
- Pre-existing, NOT fixed (deferred per the brief): how-to leading tight (13px text on 9.5px step — the bullet block overlaps, same as v49); TWIN-section intro comment still says COFFEE 193 (stale since v25; play-test 289 is authoritative); INTERNAL is not a theme word in its own level (pre-existing quirk).
- Level-select grid is now 21 rows (208 cards); the last row holds 8 cards (Shore, Slope, Shine, Export, Table, Twice, Enlist, Grand Forge).

## Count audit (README/VERIFICATION corrections)
- EDGE paragraph now says "eighteen ways" (BOOKEND + TAIL + SANDWICH + positional 0–15 = 3 + 16); the fourteen positional paragraphs (GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH/STRETCH/DECADE/ELEVEN/DOZEN/BAKER/FORTNIGHT + the new QUARTER) now say "the sixteen ways" and enumerate the complete family in order — BOOKEND / EDGE / GAP / SPAN / LEAP / VAULT / STRIDE / BOUND / REACH / STRETCH / DECADE / ELEVEN / DOZEN / BAKER / FORTNIGHT / QUARTER. Verified by count: "sixteen ways" ×14, "eighteen ways" ×1, "fifteen ways" ×0, "seventeen ways" ×0.
- CANVAS 554→581 fix (found by the v40 bundle agent, fixed in v41): CANVAS master is 581 — unchanged in v50 (CANVAS is not a QUARTER word, so the forge diff proves it). ALWAYS 588, CLOCK 628, CONCERT 559 — unchanged for the same reason. The other "554" in the README is VENTURE's master score — correct, left alone.
- **BLACK master 586 (from the v44 bundle agent, applied in v45):** the v44 prompt's Modes master-scores list still said BLACK 557 — corrected to 586 in the v44 prompt. Checked on disk: the v50 README/VERIFICATION say 586 everywhere (STUMBLE paragraph: "BLACK, CENTURY, HISTORY and DESTINY are the masters of the four new levels (586, 565, 570 and 559 points)"). The stale 557 was a prompt-generation artifact only. v50 engine replay confirms BLACK master 586.
- **QUAD masters correction (from the v42 bundle agent, applied in v43):** the QUAD masters line reads "VENTURE, VEHICLE, TORNADO and LECTURE (554, 622, 597 and 573 points)" — VENTURE 554 is the Adventure-level master; ADVENTURE 688 is the Travel master. Verified in the v50 README: the QUAD paragraph says VENTURE 554; the two "ADVENTURE (688 points as the Travel master)" mentions (LEAP and CREST paragraphs) are correct uses and were left alone. LECTURE master is 573 (not 549 — it rose when BOUND landed in v42).
- **FOOTBALL neutral:** v41's VERIFICATION.md neutral list "FOOTBALL 96" is WRONG — verified against the v50 engine: neutral FOOTBALL is 144 (96 is the no-STRIDE value). Not repeated anywhere in v50.
- **TAIL+DOUBLE-only still 2:** COMPASS, BADNESS (GLADNESS left in v47 when it gained DOZEN).
- **README bare-list verification:** every README bare list was checked against the engine census with a whitespace-insensitive set comparison (the old line-based parser falsely missed TRIO/QUAD/DIP and falsely flagged STUMBLE — its list wraps across lines; the sets are now equal). All paragraph totals were re-derived from the v50 census (check-readme-v50.mjs output: 25 claims, 0 mismatches).
- **LINK-value convention (v45 bundle-agent note, applied in v46, followed in v47, v48, v49 and v50):** the v50 README's QUARTER paragraph states LINK values for COSTAR (39), CROSSBAR (89), INBOX (61) and INFLUX (117) with LINK in their tag sets, labeled "as a LINK value", while VERIFICATION lists the neutral values (26 / 59 / 41 / 78). EXPORT appears in the QUARTER alley (49); its LINK value is 49.
- **GORGEOUS:** the v49 README has no stale GORGEOUS 699: the only "699" in the README is MISSPELL's master (correct). GORGEOUS single 299 / master 799, engine-verified.
- **QUINTET / FACETIOUS (from the v48 bundle agent):** the v48 README's QUINTET paragraph said FACETIOUS "a DUET, a QUINTET, a CHOIR and a RAVINE at once (202 points)" — no BAKER, stale 202 — while its RAVINE paragraph said 303 with BAKER and VERIFICATION said 202→303. Fixed in the v49 README to "a DUET, a QUINTET, a CHOIR, a RAVINE and a BAKER at once (303 points)". v50 keeps it (verified: the README's FACETIOUS line reads "is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE and a BAKER at once (303 points)"). Every other FACETIOUS value in the README was checked against VERIFICATION: RAVINE paragraph 303 with BAKER (correct), QUINTET alley FACETIOUS 242 (correct — alley value with streak ×1.2 and chain ×1.2, unchanged in v50 since FACETIOUS is not a QUARTER word).

## Session IDs (for future bundle briefs)
- v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf, v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (corrected).
- v49 builder session = c2ea7824-ba3f-4ac8-a42c-882d934acf18.
- v50 builder session = eb73bb76-10af-4fea-8115-d7fe65a64a26.

## Files changed
- game/src/config.js (MULTIPLIERS QUARTER: 1.5; 4 new LEVELS_STR rows; legend badge 208; quarter-smith/quarter-alley badges; DAILY_MASTERS +4; MODES.campaign.desc '208 themed levels')
- game/src/detectors.js (isQuarterWord via posDiff(w, 15) + TAGFNS entry; positional-family comment updated to sixteen ways)
- game/src/engine.js (quarters: 0 in freshStats)
- game/src/words.js (4 new words; 4 new THEMES entries; THEMES_IDX base-85 2-char tokens — the compression lever)
- game/src/render.js (how-to QUARTER bullet; scoring line +QUARTER; statLines rebalanced — Nests from line B to line C, Quarters leads line B after Fortnights; title menu '208 themed levels'; campaign menu '208 themed levels')
- game/src/shots.js (end scene index 203→207; staged quarters: 2; bestWordScore 603→615 — the v49 value was stale, v50's matches the engine)
- devtools/playtest.cjs (v50 content block; QUARTER block 19 + masters 8; updated expectations for the 2 QUARTER-gain checks: NEST chain GREAT 85→93 / THREAT 665→673; census comments; FORTNIGHT comment 221→225; daily list 334→338; count checks 208/116/4,632)
- devtools/shots.cjs, devtools/soak.cjs, devtools/levelselect.cjs (paths verified against v50 — no changes needed; the v49 hardcoded-v48-path bug does not exist here)
- README.md (QUARTER paragraph; counts 208/116/4,632/338; EDGE eighteen ways; positional sixteen ways with complete enumeration incl. QUARTER; census totals and bare lists; changed scores incl. THREAT 665→673, THREE 142→213 / CLUSTER alley 655→726, PAPA 85→127 / SANDWICH alley 828→870, CHAPTER 50→76 / master 576→613; scoring line +QUARTER)
- shots.json (unchanged — quality 70 for how-to already)
