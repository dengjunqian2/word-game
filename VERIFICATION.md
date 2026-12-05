# LEXIFORGE v53 — Verification

## Summary
- **Mechanic: EIGHTEEN** (|first−last| == 18, no A/Z wrap, ×1.5, stacks) — the 19th positional member: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 / BAKER 13 / FORTNIGHT 14 / QUARTER 15 / SWEET 16 / SEVENTEEN 17 / EIGHTEEN 18.
- **Dictionary 4,644 words (+4):** FLUX, HERTZ, VEXED, FAX — verified missing first, real English. All four are EIGHTEEN words. (WASTE / WHILE / WHITE / SUPERNOVA were already in the v52 dictionary — they are 4 of the 5 bare EIGHTEENs, now campaign masters; WHOSE is the fifth bare EIGHTEEN, unleveled like COMBAT in v52.)
- **Campaign 220 levels (+4):** Waste / While / White / Supernova (masters 535 / 548 / 548 / 590; Grand Forge = level 220). **Badges 122 (+2):** eighteen-smith, eighteen-alley. **Daily Forge masters 362 entries / 361 unique (+8):** the 4 new words AND the 4 new level masters — the v51 pattern kept (see Exposures: the pool is 362 entries / 361 unique, not 362 unique — COBALT is duplicated).
- **EIGHTEEN: 133 words, 5 bare** (WASTE, WHILE, WHITE, WHOSE, SUPERNOVA). By length: 3:12, 4:33, 5:32, 6:21, 7:20, 8:6, 9:9. (On the v52 dictionary it was 129 words, 5 bare — the same 5; the 4 new words are the only additions.)
- **Candidates counted first, then picked (engine-counted on the v52 dictionary, 4,640 words, UPPERCASE):** DIFF18 (positional diff 18): 129 words, 5 bare (WASTE, WHILE, WHITE, WHOSE, SUPERNOVA). GAP5 (X?????X, 5-gap repeat): 103 words, 0 bare — rejected a tenth time (on the v51 dict it was 84 words, 0 bare; on the v50 dict 84/0; on the v49 dict 83/0; on the v43 dict 100/1; v44: 82/1; v45: 83/1; v46: 83/0; v47: 83/0; v48: 83/0). Neither candidate swallows any existing family whole (DIFF18 max overlap WEAVE 32 of 909 — partial only).
- **Verdict: BETTER than v52** (see changed scores below; no regressions — every changed score is an EIGHTEEN gain or its knock-on).

## How-to leading fix (FIRST TASK — done before the mechanic landed)
- The v52 exposure is fixed: the how-to line step was 9.5px for 66 lines, which put the DAILY line's baseline at 747.5 — past the BACK button's top edge (745). The step is now **9.0px for 67 lines** (start stays 130): the DAILY line (67th line, index 66) sits at baseline 130 + 66×9.0 = **724**.
- **Pixel scan of the re-shot how-to screenshot** (scan-v53.mjs, JPEG decoded in Chromium): DAILY's lowest bright pixel is y=728 (right of the chain tiles, x=820), BACK's top edge measures 744 (code 745) — **16px clearance** (code geometry predicts ~18px; the 2px gap is JPEG edge noise). The fix is verified, not just calculated.
- The SCORING lines (indices 60–62, baselines 670/679/688) clear the chain tiles at y=694 too: their lowest bright pixel above the tile band is y=693 — a descender tip, 1px above the tile top. The CONTROLS lines' lowest bright pixel (right of the tiles) is y=712.
- How-to screenshot FELL to 247,863 B (was 250,550 B in v52) — 14,281 B under the 256 KiB cap. The bullet block still overlaps (13px type on a 9px step — the render.js comment notes the cap height is ~9.1px either way, so consecutive caps still just touch; readability is unchanged from v51/v52, not a regression). The chain tiles still paint over the left part of the CONTROLS/DAILY lines (x < ~802, y 694–738) — pre-existing, same as v51/v52; the right portion of both lines is fully visible.

## Census (engine-counted, v53 vs v52)

| mechanic | v53 total | v53 bare | v52 total | v52 bare |
|---|---|---|---|---|
| DOUBLE | 842 | 5 | 842 | 9 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 151 | 10 | 150 | 14 |
| SLIDE | 95 | 2 | 95 | 3 |
| PEAK | 451 | 1 | 451 | 1 |
| VALLEY | 652 | 1 | 650 | 1 |
| WAVE | 1,201 | 2 | 1,200 | 3 |
| WEAVE | 911 | 0 | 909 | 0 |
| DUET | 893 | 3 | 893 | 4 |
| UNISON | 290 | 0 | 290 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 670 | 6 | 669 | 8 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 442 | 0 | 441 | 1 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 501 | 0 | 501 | 2 |
| TRIO | 364 | 0 | 364 | 3 |
| STUMBLE | 494 | 15 | 494 | 18 |
| DIP | 399 | 1 | 398 | 6 |
| QUAD | 212 | 1 | 212 | 1 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 538 | 3 | 538 | 4 |
| CREST | 386 | 0 | 386 | 0 |
| RAVINE | 219 | 0 | 219 | 0 |
| RANGE | 227 | 4 | 227 | 6 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | 216 | 4 |
| REACH | 219 | 6 | 219 | 6 |
| STRETCH | 180 | 3 | 180 | 3 |
| DECADE | 140 | 3 | 140 | 3 |
| ELEVEN | 231 | 10 | 231 | 10 |
| DOZEN | 208 | 9 | 208 | 9 |
| BAKER | 169 | 5 | 169 | 5 |
| FORTNIGHT | 225 | 11 | 225 | 11 |
| QUARTER | 211 | 6 | 211 | 6 |
| SWEET | 140 | 8 | 140 | 8 |
| SEVENTEEN | 165 | 5 | 165 | 5 |
| EIGHTEEN | 133 | 5 | — | — |

- Only census deltas vs v52 are the four new words (CLUSTER 669→670 HERTZ, DIP 398→399 VEXED, SANDWICH 441→442 VEXED, STAIR 150→151 FLUX, VALLEY 650→652 HERTZ + FAX, WAVE 1,200→1,201 FAX, WEAVE 909→911 VEXED + FAX) plus EIGHTEEN itself (133). No existing mechanic lost a word to EIGHTEEN — EIGHTEEN only ever ADDS a tag.
- Bare-list leavers v52→v53 (words that gained EIGHTEEN and left a bare list — all engine-verified as EIGHTEEN words; 30 total): BRIDGE 2→0 (2: SALSA, ATLAS), CLUSTER 8→6 (2: BRIGHT, WHISTLE), DIP 6→1 (5: THUMB, WHALE, WHOLE, WRITE, WROTE), DOUBLE 9→5 (4: BULLET, GALLERY, BALLET, BUFFET), DUET 4→3 (1: SCORIA), RANGE 6→4 (2: GRAVITY, BLANKET), SANDWICH 1→0 (1: BASEMENT), SLIDE 3→2 (1: TOMB), STAIR 14→10 (4: BELT, BEST, GLORY, BENT), STUMBLE 18→15 (3: BLAST, ELBOW, GRAVY), TRIO 3→0 (3: GROCERY, WHOLESALE, SPATULA), TROUGH 4→3 (1: BASKET), WAVE 3→2 (1: VINEYARD — found by the final engine check, not the first leaver list).
- TAIL+DOUBLE-only is still **0** (BADNESS gained SEVENTEEN in v52; COMPASS has SWEET, GLADNESS has DOZEN).

## Changed scores (before → after, all engine-verified)
- EIGHTEEN singles (LINK+EIGHTEEN, School round, anchor = first letter): WASTE 23, WHILE 32, WHITE 32, SUPERNOVA 60. Neutral singles (no LINK, engine-replayed with an anchor inside the word but not its first letter): WASTE 16, WHILE 21, WHITE 21, SUPERNOVA 40. All four are bare EIGHTEENs. WHOSE neutral 21 / LINK 32 (bare EIGHTEEN, unleveled).
- EIGHTEEN alley (Waste level, index 215, anchor W): WHILE 32 → ELBOW 53 → WHITE 69, total 154 (cumulative 32 / 85 / 154). WHILE is LINK+EIGHTEEN; ELBOW is LINK+STUMBLE+EIGHTEEN (chain ×2, streak ×1.1); WHITE is LINK+LADDER+EIGHTEEN (chain ×3, streak ×1.2). None is a Waste theme word, so no THEME bonus leaks into the alley. (First alley attempt in the While level failed because WHILE is that level's master — forging it ends the round; the engine rolls the anchor on master forge, so the alley lives in the Waste level.)
- New masters: WASTE 535, WHILE 548, WHITE 548, SUPERNOVA 590 (all THEME+LINK+EIGHTEEN + 500; all four are bare EIGHTEENs; re-derived via node replay — forge the master in its own level).
- New words, neutral: FLUX 36 (LINK+STAIR+EIGHTEEN), HERTZ 75 (LINK+VALLEY+CLUSTER+EIGHTEEN), VEXED 105 (LINK+WEAVE+SANDWICH+DIP+EIGHTEEN), FAX 66 (LINK+VALLEY+WAVE+WEAVE+EIGHTEEN). LINK values: FLUX 54, HERTZ 112, VEXED 158, FAX 99.
- Older masters that gained EIGHTEEN (all re-derived via node replay): WAVE master 587→631, BOAT master 552→579, SEQUOIA master 694→792, BRIGHT master 559→588, ALWAYS master 588→632, GROCERY master 547→570, WRITE master 535→553, BASKET master 559→588, GRAVITY master 576→613. WORDSMITH Grand Forge master 615 unchanged (WORDSMITH is not EIGHTEEN).
- The 14 play-test run-1 failures — all real EIGHTEEN gains, each re-derived by node replay under the play-test's exact conditions (replay-fails-v53.mjs, all matched browser actuals exactly): NEST chain BEAT cumulative 61→81 (own 38→58, tags NEST+WAVE+DUET+STUMBLE+EIGHTEEN, streak ×1.1), GREAT 93→113 (own 32 unchanged), THREAT 673→693 (own 580 unchanged); STAIR alley BELT 61→70 (own 17→26), BEST 80→98 (own 19→28); BOAT single 35→52 (LINK+WAVE+DUET+STUMBLE+EIGHTEEN); ACCESS 92→138; SEQUOIA 130→194; BRIGHT 39→59; CHOIR alley ANXIOUS cumulative 396→441 (own 91→136, tags DUET+CHOIR+CREST+EIGHTEEN, streak ×1.2 — NOT a LINK, despite the v52 play-test comment claiming it was; comment corrected); ALWAYS single 59→88 (LINK+BRIDGE+CREST+EIGHTEEN); BRIDGE alley ALWAYS 59→88, COSMOS 113→142 (own 54 unchanged), DISTANT 165→194 (own 52 unchanged).
- TROUGH alley BASKET 39→59 single, alley 39/125/210→59/145/230; DIP alley WRITE (28)→(42), 91→105, masters (546, 566, 566, 553).
- Full-dictionary forge diff: exactly the 133 EIGHTEEN words changed scores, each gaining ONLY the EIGHTEEN tag with points within rounding of ×1.5, plus the 4 new words (133 changes total — the 129 old EIGHTEEN words + the 4 new words), nothing else. Verified by node replay (neutral setup, anchor = last letter, empty theme set, fresh chain/streak, master=''): baseline (v52 engine) vs post-mechanic. Note: the engine's letter-value lookup is case-sensitive for the DRY/CLUSTER vowel/consonant sets, so `intrinsicTags` on lowercase input spuriously adds DRY and CLUSTER tags — the forge diff and the census were both computed on UPPERCASE words.
- Must-not-regress (all verified identical via the forge diff and the passing play-test — none of these words is an EIGHTEEN word, so no score moved): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 311, TEARDROP 175, SUCCESS 501, CIVIC master 1300, CLOCK master 628, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, TAIL alley 252, CREST alley 151, TENANT chain 385, TON/NOT 43, BOUND singles NUTMEG 29 / ROSEMARY 51 / ANGELFISH 68 / GOLDEN 26, BOUND alley ANGELFISH 68 → HYDRA 143 → AFTERMATH 157 total 368, LATE 35, LACE total 73, LAKE total 157, LANE total 202, GREEN 49, LECTURE master 573, WON 30, BOOK alley 109 / cumulative 260, EDUCATION 115 / master 673, BLACK 57 / alley total 115 / master 586, STRETCH singles BRICK 38 / THINK 35 / PRICEY 42 / BOOKMARK 221, STRETCH alley BRICK 38 → KNOB 47 → BOOKMARK 319 total 404, DESIGN 26 / master 539, RADISH 33 / master 549, BENGAL 29 / master 544, DANDELION 106 / master 659, DECADE alley DESIGN 26 → NOMAD 42 → DANDELION 152 total 220, DOLPHIN master 658, HAMMER master 580, SAFARI master 723, BEAUTIFUL master 702, BELL master 565, JACKET master 639, DRAGON master 559, ORANGE master 551, ELEVEN singles (LINK) PRICE 26 / PRIDE 23 / PICTURE 40 / ANGEL 18 (neutral 18/16/26/12), ELEVEN alley PRICE 26 → EQUIP 127 → PICTURE 57 total 210, CHAMPION master 651, BOOKWORM master 710, WATERFALL master 680, PARADISE master 646, ORCHARD master 737, CANYON master 581, GLACIER master 622, BLOOM master 611, CABIN master 589, PALACE master 665, PLANE master 546, TSUNAMI master 573, PRODUCE master 597, DOZEN singles (LINK) BROKEN 39 / FINGER 33 / HONEST 29 / MONKEY 49, DOZEN alley FINGER 33 → ROOF 62 → FOSTER 63 total 158, BECKON 69 / FOSTER 44 / LATEX 118 / SOMETHING 96 (LINK values; neutrals 46/29/79/64), GORGEOUS 299 / master 799, MELODY 59 / master 588, SURFING master 589, SKATING master 597, ALARM master 604, TWIN alley total 992, BAKER singles (LINK) PLASTIC 40 / ASPEN 20 / ABDOMEN 43 / RINSE 15, BAKER alley ASPEN 20 → NEBULA 71 → ALIEN 32 total 123, BAKER masters PLASTIC 559 / ASPEN 531 / ABDOMEN 565 / RINSE 522, BINGO 35 / JIGSAW 83 / HAIKU 79 / ALIEN 22 (LINK values; neutrals 23/55/53/15), FACETIOUS 303 / master 954, LIBRARY master 646, EQUATOR 86, REPLACE 59, GHOST 39, TRIO alley 265 (LIKELY 115, LIVELY 106), QUINTET alley 430 (FACETIOUS 242), FORTNIGHT singles (LINK) FORECAST 51 / SHORE 23 / SLOPE 20 / SHINE 23, FORTNIGHT alley FORECAST 51 → THIEF 131 → FAULT 114 total 296, FORTNIGHT masters FORECAST 577 / SHORE 535 / SLOPE 531 / SHINE 535, SHAPE master 566, DISCOVER master 624, QUARTER singles (LINK) EXPORT 49 / TABLE 20 / TWICE 29 / ENLIST 20, QUARTER alley EXPORT 49 → TELESCOPE 151 → ELEPHANT 166 total 366, QUARTER masters EXPORT 573 / TABLE 531 / TWICE 544 / ENLIST 529, COSTAR 39 / CROSSBAR 89 / INBOX 61 / INFLUX 117 (LINK values), EAT 23, THREE 213 (CLUSTER alley 726), PAPA 127 (SANDWICH alley 870), CHAPTER 76 / master 613, FUSE/TEARDROP cumulative 2184, SWEET singles (LINK) BOTHER 36 / DIRECT 29 / DRIFT 26 / CAMPUS 39, SWEET alley CURIOUS 164 → SEISMIC 108 → CHAOS 95 total 367, SWEET masters BOTHER 554 / DIRECT 544 / DRIFT 539 / CAMPUS 559, CURIOUS master 664, CLASS master 586, JAZZ master 817, CANVAS master 621, HEX 99 / HOAX 122 / QUOTA 138 / STATIC 59 (LINK values), SEVENTEEN singles (LINK) ANGER 18 / CREDIT 29 / TRAGIC 29 / COBALT 33, SEVENTEEN alley ARCHER 182 → RIVIERA 221 → ARMCHAIR 431 total 834, SEVENTEEN masters ANGER 526 / CREDIT 544 / TRAGIC 544 / COBALT 549, CAT 38, ADVISOR 59, VEHICLE 122, QUAD alley 287, RANGE alley 115 / 156, HARMONY master 622, CRYPT master 678, VENTURE master 581, CONCERT master 589, HISTORY master 605, CARPET master 573, VINTAGE master 589, ANCHOR master 621, CROISSANT master 632, COMET master 559, AVIATOR 122 / RIVIERA 182 / UNWIND 110 / VIRTUE 44 (LINK values; neutrals 81/122/73/29).

## Compression lever
- **freshStats table-drive in engine.js** (done BEFORE the new mechanic landed): the 64-key stats-zero literal is now generated from one STAT_ZERO string via a shared table, instead of 64 hand-written `key: 0` lines. **Verified: identical order, no value mismatches** via `verify-lever-v53.mjs` (deep-compare of every generated key/value against the hand-written originals). engine.js 17,583 → 17,588 B (+5 B net despite the new `eighteens` key — the lever saved ~340 B). Dossier 152,190 → 153,303 B overall (headroom 11,650 → 10,537 B) — the lever saved ~340 B, the EIGHTEEN work added back ~1,453 B gross.

## Gates
- **Play-test: 1,293 / 1,293 ALL PASS, run 1 AND run 2 on final code.** Run 1: 1,279 PASS / 14 FAIL — all 14 were real EIGHTEEN gains, each re-derived by node replay under the play-test's exact conditions before the check was updated (never by hand). Run 2: clean on the final code, 0 failures. +35 checks vs v52's 1,258: EIGHTEEN block 27 (4 singles + 1 smith badge + 4 new-word LINK + 5 alley + 13 master checks) + 8 new level checks (levels 216–219 name + master, replacing the old 216 Grand Forge pair). The `check(` count went 1,259 → 1,294 (1,293 real checks + the `function check(` definition).
- **Soak: PASS** (score 371, forged 6, chain 6, redraws 0, no errors).
- **Determinism: byte-identical** (dossier sha256 bb85dfffbe4f398825ad9c184bc4821622e782d9867e2850b5a2969739f0351e, 2 runs on the final screenshots; the fresh-dir run produced the same hash).
- **Fresh-dir: exit 0** (dossier built from a clean copy of the submission tree).
- **Dossier: 153,303 / 163,840 B (10,537 B headroom, bytes via Buffer.byteLength)** — all 12 game files' heads AND tails present (verified against the dossier text). The word "CUT" appears in the dossier text exactly once, inside the how-to LADDER line ("CAT, COT, CUT") — not a truncation marker.
- **End-screen:** LEVEL 220, 44 staged badges (counted from the list literal in shots.js, not claimed: 22 left column + 22 right column, including "Legend — Finish level 220, Grand Forge"); stat font 12px (unchanged from v52); stat-line margins measured by pixel scan of the re-shot JPEG: line A **141px/side**, line B **63px/side**, line C **108px/side** — line B tightened from 99 (the "· Eighteens 0" addition lengthened it) but still positive, no re-balance needed. Staged chain holds NO EIGHTEEN word (eighteens: 0, engine-audited) and exactly ONE SEVENTEEN word (CAT — seventeens: 1, quarters 2, fortnights 3; molten chain holds BEST and SOFA as EIGHTEEN, unlisted in the molten stats literal — same pattern as v52's CAT, which was SEVENTEEN and unlisted there; the molten scene is a play screen, no stat lines display). End-chain stat claims re-verified from the re-shot screenshot: Seventeens 1, Eighteens 0, Sweets 0, Quarters 2, Fortnights 3, Bakers 0, Dozens 0, Elevens 0, Decades 0. bestWordScore 615 matches the v53 engine (WORDSMITH Grand Forge master 615, unchanged — WORDSMITH is not EIGHTEEN).
- **Level-select:** 220 levels, 22 rows (22 full rows of 10); last row bottoms 710, ~25px clear of BACK (736) — pixel scan: grid text bottoms 708, card rect bottoms 710, BACK top measured 735 (code 736); rows 709–727 hold zero bright pixels (the 1–2 px at 728/730/732/735 are ambient ember particles, not cards). Eyeballed on the re-shot level-select.jpg (all 220 cards visible). No layout change from v52 was needed.
- **Screenshots:** cover 109,426 B, how-to 247,863 B, molten 118,109 B, end 165,453 B (all < 256 KiB); level-select.jpg re-shot (283,683 B — in devtools/, not screenshots/, so the 256 KiB screenshots cap does not apply). How-to FELL by 2,687 B vs v52 (the leading fix + shorter lines): 14,281 B under the cap now, vs 11,594 B under in v52.
- **Daily master (Dec 4, verified by daily-mode replay): HEX, dailyBest 599 (doy 338 % 362 = 338 — the same index as v52's pool of 354; the pool grew but the index didn't move).** Run date Dec 5: HOAX, dailyBest 622 (doy 339 % 362 = 339).

## Themes
- New theme entries (base-85 2-char tokens into WORDS, master-first, validated all words in the dictionary): waste (21 words), while (21), white (21), supernova (21). All four decode byte-identically to the word lists; every theme word is in the dictionary.
- DAILY_IDX suffix for the 8 new pool words: `2y2z2021YfY5Y7d7` (indices FLUX 4640, HERTZ 4641, VEXED 4642, FAX 4643, WASTE 2071, WHILE 2097, WHITE 2099, SUPERNOVA 2524).

## Bugs found and fixed
1. **How-to DAILY line clearance (the FIRST TASK):** step 9.5px → 9.0px, DAILY baseline 747.5 → 724, verified by pixel scan at 16px clear of BACK (see above). The v51/v52 deferred fix is done.
2. **Tooling paths (v11/v49 lesson):** shots.cjs and soak.cjs were fixed to the v53 path before running (they were copied from v52 with v52's path). All 4 screenshots re-shot into the v53 dir (new md5s, new mtimes); the v52 dir's screenshots are untouched.
3. **CHOIR alley ANXIOUS wrongly called a LINK in the v52 play-test comment** — ANXIOUS is DUET+CHOIR+CREST+EIGHTEEN, not a LINK (its first letter A is not the round's anchor). Comment corrected; the check already used the right cumulative (441).
4. **README scoring line ended at QUARTER** — it omitted SWEET and SEVENTEEN (pre-existing v51/v52 defect; the in-game scoring line in game/src/render.js line 219 was already correct and complete). Now reads through EIGHTEEN.
5. **README TAIL paragraph's BADNESS claim was stale** — it said BADNESS was TAIL-and-DOUBLE-and-nothing-else; BADNESS gained SEVENTEEN in v52. Fixed.
6. **v52 play-test TROUGH-masters comment stale** — it said MELODY 559 (and the check said 588); MELODY master is 588. Corrected, with tag notes (BASKET also EIGHTEEN, CARPET also SEVENTEEN, JACKET also DECADE, MELODY also DOZEN).
7. **README census stale by 1–3 in v52** — WEAVE 908→911, DUET 890→893, fixed from the v53 engine census (the v52 README's totals were hand-carried, not engine-counted).
8. **README census checker false positives** — the SANDWICH/BRIDGE/TRIO 0-bare parentheticals ("BASEMENT gained EIGHTEEN" etc.) were parsed as bare-list members. Fixed by removing the parentheticals to match the CREST/RAVINE convention (the leaver detail lives in VERIFICATION's bare-list section, not the README sentence); checker now 23 claims, 0 mismatches.
9. **WAVE bare leaver VINEYARD** — found by the final engine check; the first bare-leaver list missed it (WAVE 3→2).

## Exposures
- Dossier headroom 10,537 B (was 11,650 B in v52; the lever freed ~340 B, the EIGHTEEN work added back ~1,453 B gross — the next version will need another lever).
- How-to screenshot 247,863 B — 14,281 B under the 256 KiB cap (IMPROVED from v52's 11,594 B under; the leading fix + shorter lines bought ~2,687 B). The next mechanic's bullet will cost ~1,000 B.
- **End-screen stat line B margin now 63px/side** (was 99 in v52 — the "· Eighteens 0" addition lengthened it). Still positive at 12px, but the next mechanic will tighten it further; v54 may need a stat-format change or a re-balance (the 12px font has little room to shrink).
- **Daily Forge masters 362 entries / 361 unique (+8): the 4 new words AND the 4 new level masters were BOTH added — DECISION: the v51 pattern is kept** (unlike v50, which added only the 4 new words). BUT the v52 pool was 354 entries / 353 unique, not 354 unique — COBALT appears twice (index 46 from an earlier version, index 353 appended in v52 as a level master), so v52's "All 354 unique" claim was WRONG. v53 keeps the append-8 pattern: 362 entries / 361 unique. Harmless (doy % length picks an entry; COBALT just has 2/362 weight); Dec 4 master is still HEX in both v52 and v53 (doy 338 % 354 = 338 % 362 = 338). `dailyInfo()` uses `DAILY_MASTERS[doy % length]`.
- **TAIL+DOUBLE-only is still 0** (BADNESS gained SEVENTEEN in v52; see Census). The category is empty for the second version running.
- Pre-existing, NOT fixed (deferred per the brief): how-to bullet block overlap (13px type on a 9px step — caps just touch, same as v51/v52); the chain tiles at y=694 overlap the left part of the CONTROLS/DAILY lines on the how-to page — same as v51/v52; TWIN-section intro comment still says COFFEE 193 (stale since v25; play-test 289 is authoritative); INTERNAL is not a theme word in its own level (pre-existing quirk).
- Level-select grid is now 22 rows (220 cards); the last row holds 10 cards (Campus, Anger, Credit, Tragic, Cobalt, Waste, While, White, Supernova, Grand Forge).

## Count audit (README/VERIFICATION corrections)
- EDGE paragraph now says "twenty-one ways" (BOOKEND + TAIL + SANDWICH + positional 0–18 = 3 + 19); the seventeen positional paragraphs (GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH/STRETCH/DECADE/ELEVEN/DOZEN/BAKER/FORTNIGHT/QUARTER/SWEET/SEVENTEEN + the new EIGHTEEN) now say "the nineteen ways" and enumerate the complete family in order — BOOKEND / EDGE / GAP / SPAN / LEAP / VAULT / STRIDE / BOUND / REACH / STRETCH / DECADE / ELEVEN / DOZEN / BAKER / FORTNIGHT / QUARTER / SWEET / SEVENTEEN / EIGHTEEN. Verified by count: "the nineteen ways" ×17, "the eighteen ways" ×0, "twenty-one ways" ×1, "twenty ways" ×0.
- **README campaign enumeration:** claims 220, enumerates 220, LEVELS holds 220, order + names identical (audit-readme-v53.mjs). The v51 short-enumeration defect (208 of 212) has stayed fixed since v52.
- CANVAS 621 unchanged in v53 (CANVAS is not EIGHTEEN; it gained SWEET in v51 — THEME+LINK+BRIDGE+TROUGH+SWEET). ALWAYS 632, CLOCK 628, CONCERT 589 — CONCERT gained SEVENTEEN in v52 (559→589); ALWAYS gained EIGHTEEN here (588→632); CLOCK unchanged.
- **BLACK master 586 (from the v44 bundle agent, applied in v45):** unchanged in v53 (BLACK is not EIGHTEEN). The v44 prompt's Modes master-scores list still said BLACK 557 — that was a prompt-generation artifact only; README/VERIFICATION on disk say 586.
- **QUAD masters correction (from the v42 bundle agent, applied in v43, updated in v52):** the QUAD masters line now reads "VENTURE, VEHICLE, TORNADO and LECTURE (581, 682, 597 and 573 points)" — VENTURE 554→581 and VEHICLE 622→682 both gained SEVENTEEN in v52; ADVENTURE 688 is the Travel master, not the Adventure-level master. LECTURE master is 573 (not 549 — it rose when BOUND landed in v42).
- **FOOTBALL neutral:** v41's VERIFICATION.md neutral list "FOOTBALL 96" is WRONG — neutral FOOTBALL is 144 (96 is the no-STRIDE value). Not repeated anywhere in v53.
- **TAIL+DOUBLE-only still 0:** BADNESS (see Census). COMPASS has SWEET (v51), GLADNESS has DOZEN (v47).
- **README bare-list verification:** every README bare list was checked against the engine census with a whitespace-insensitive set comparison (audit-readme-v53.mjs output: campaign enum 220/220 identical order; 23 census claims checked, 0 mismatches). All paragraph totals were re-derived from the v53 census.
- **LINK-value convention (v45 bundle-agent note, applied in v46, followed in v47–v53):** the v53 README's EIGHTEEN paragraph states LINK values for FLUX (54), HERTZ (112), VEXED (158) and FAX (99) with LINK in their tag sets, labeled "as a LINK value", while VERIFICATION lists the neutral values (36 / 75 / 105 / 66). WHILE appears in the EIGHTEEN alley (WHILE 32 → ELBOW 53 → WHITE 69); its LINK value is 32.
- **GORGEOUS:** the v53 README has no stale GORGEOUS 699: the only "699" in the README is MISSPELL's master (correct). GORGEOUS single 299 / master 799, engine-verified.
- **QUINTET / FACETIOUS (from the v48 bundle agent):** the v53 README's QUINTET paragraph says FACETIOUS "is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE and a BAKER at once (303 points)" — kept (FACETIOUS is not EIGHTEEN). Every other FACETIOUS value in the README was checked against VERIFICATION: RAVINE paragraph 303 with BAKER (correct), QUINTET alley FACETIOUS 242 (correct — alley value with streak ×1.2 and chain ×1.2).

## Session IDs (for future bundle briefs)
- v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf, v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (corrected).
- v52 builder session = d2243451-5c4e-4719-b281-22b4a9722222.
- v53 builder session = fd6d2c7c-e483-4b49-932e-07ec99acee1b.

## Files changed
- game/src/config.js (MULTIPLIERS EIGHTEEN: 1.5; 4 new LEVELS rows; legend badge 216→220; eighteen-smith/eighteen-alley badges; DAILY_MASTERS base-85 + 8 words → 362 entries; MODES.campaign.desc '216→220 themed levels')
- game/src/detectors.js (isEighteenWord via posDiff(w, 18) + TAGFNS entry; positional-family comment updated to nineteen ways)
- game/src/engine.js (freshStats table-drive lever — STAT_ZERO string, 64 keys; eighteens: 0 in freshStats; pluralKey('eighteen') → 'eighteens')
- game/src/words.js (4 new words; 4 new THEMES entries as base-85 tokens; DAILY_IDX appended 8 words)
- game/src/render.js (how-to step 9.5→9.0px leading fix; EIGHTEEN how-to bullet; scoring line +EIGHTEEN; statLines — Eighteens after Seventeens in line B; title menu '216→220 themed levels')
- game/src/shots.js (end scene index 215→219; eighteens: 0 — the staged chain holds no EIGHTEEN word; bestWordScore 615 — unchanged, matches the v53 engine)
- devtools/playtest.cjs (v53 content block; EIGHTEEN block 27 + 8 new level checks; updated expectations: NEST chain 81/113/693, STAIR alley 70/98, BOAT 52, ACCESS 138, SEQUOIA 194, BRIGHT 59, CHOIR alley 441, ALWAYS 88, BRIDGE alley 88/142/194, TROUGH alley 59/145/230, DIP alley 105, masters WAVE 631 / BOAT 579 / SEQUOIA 792 / BRIGHT 588 / ALWAYS 632 / GROCERY 570 / WRITE 553 / BASKET 588 / GRAVITY 613; census comments; daily list 354→362; count checks 220/122/4,644/362)
- devtools/shots.cjs, devtools/soak.cjs (paths fixed to v53 — the v49 hardcoded-v48-path bug; levelselect.cjs comment updated to "220-level grid")
- README.md (EIGHTEEN paragraph; counts 220/122/4,644/362; campaign enumeration 220 names; EDGE twenty-one ways; positional nineteen ways with complete enumeration incl. EIGHTEEN; census totals and bare lists; changed scores incl. WAVE 587→631, SEQUOIA 694→792, ALWAYS 588→632, TROUGH alley 210→230, DIP alley 91→105, NEST chain 61/93/673→81/113/693, CHOIR alley 396→441, BRIDGE alley 59/113/165→88/142/194, TAIL+DOUBLE-only stays 0; scoring line +SWEET +SEVENTEEN +EIGHTEEN — the v51/v52 omission fixed)
- shots.json (unchanged — quality 70 for how-to already)
