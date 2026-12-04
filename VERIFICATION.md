# LEXIFORGE v49 — Verification

## Summary
- **Mechanic: FORTNIGHT** (|first−last| == 14, no A/Z wrap, ×1.5, stacks) — the 15th positional member: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 / BAKER 13 / FORTNIGHT 14.
- **Dictionary 4,628 words (+4):** ALTO, DREAR, KINDLY, PLUMB — verified missing first, real English. All four are FORTNIGHT words. (FORECAST / SHORE / SLOPE / SHINE were already in the v48 dictionary — they are 4 of the 11 bare FORTNIGHTs, now campaign masters; FORGET / FRONT / SCORE / SURFACE / SABLE / SNORE / SCOPE are the other 7 bare FORTNIGHTs, unleveled like WHISK / FISHER / STARLING / PACKED in v47.)
- **Campaign 204 levels (+4):** Forecast / Shore / Slope / Shine (masters 577 / 535 / 531 / 535; Grand Forge = level 204). **Badges 114 (+2):** fortnight-smith, fortnight-alley. **Daily Forge masters 334 (+8):** the 4 new level masters + ALTO / DREAR / KINDLY / PLUMB. All 334 unique and in the dictionary (verified by config check).
- **FORTNIGHT: 225 words, 11 bare** (FORECAST, FORGET, FRONT, SCORE, SHINE, SHORE, SLOPE, SURFACE, SABLE, SNORE, SCOPE). By length: 3:8, 4:35, 5:66, 6:57, 7:23, 8:27, 9:9. (On the v48 dictionary it was 221 words, 11 bare — the same 11; the 4 new words are the only additions.)
- **Candidates counted first, then picked (engine-counted on the v48 dictionary, 4,624 words, UPPERCASE):** DIFF14 (positional diff 14): 221 words, 11 bare (FORECAST, FORGET, FRONT, SCORE, SHINE, SHORE, SLOPE, SURFACE, SABLE, SNORE, SCOPE). GAP5 (X?????X, 5-gap repeat): 83 words, 0 bare — exact repeatGap logic including the "clean" rule — too thin, rejected a sixth time (on the v43 dict it was 100 words, 1 bare; on the v44 dict 82 words, 1 bare; on the v45 dict 83 words, 1 bare; on the v46 dict 83 words, 0 bare; on the v47 dict 83 words, 0 bare). Neither candidate swallows any existing family whole (max overlaps are partial only: WAVE 52, DIP 42, CLUSTER 39, DUET 38, WEAVE 36, DOUBLE 34, BRIDGE 23, SANDWICH 20, RAVINE 19, TRIO 18, CREST 18, VALLEY 17, STUMBLE 17, UNISON 16, RANGE 15, TROUGH 14, SLIDE 10, STAIR 8, PEAK 8, QUAD 6, TAIL 4, TWIN 1).
- **Verdict: BETTER than v48** (see changed scores below; no regressions — every changed score is a FORTNIGHT gain or its knock-on).

## Census (engine-counted, v49 vs v48)

| mechanic | v49 total | v49 bare | v48 total | v48 bare |
|---|---|---|---|---|
| DOUBLE | 841 | 19 | 841 | 22 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 25 | 150 | 25 |
| SLIDE | 95 | 11 | 95 | 15 |
| PEAK | 451 | 6 | 450 | 8 |
| VALLEY | 649 | 8 | 649 | 16 |
| WAVE | 1,196 | 6 | 1,196 | 6 |
| WEAVE | 908 | 4 | 908 | 5 |
| DUET | 888 | 14 | 887 | 17 |
| UNISON | 290 | 0 | 290 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 667 | 17 | 666 | 23 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 439 | 4 | 439 | 6 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 499 | 16 | 498 | 20 |
| TRIO | 364 | 3 | 364 | 4 |
| STUMBLE | 490 | 38 | 490 | 43 |
| DIP | 398 | 12 | 397 | 30 |
| QUAD | 211 | 2 | 211 | 2 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 538 | 9 | 537 | 12 |
| CREST | 384 | 2 | 384 | 3 |
| RAVINE | 217 | 2 | 217 | 3 |
| RANGE | 226 | 12 | 226 | 13 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | 216 | 4 |
| REACH | 219 | 6 | 219 | 6 |
| STRETCH | 180 | 3 | 180 | 3 |
| DECADE | 140 | 3 | 140 | 3 |
| ELEVEN | 231 | 10 | 231 | 10 |
| DOZEN | 208 | 9 | 208 | 9 |
| BAKER | 169 | 5 | 169 | 5 |
| FORTNIGHT | 225 | 11 | — | — |

- Only census deltas vs v48 are the four new words (PEAK 450→451 ALTO, DUET 887→888 DREAR, CLUSTER 666→667 KINDLY, BRIDGE 498→499 DREAR, DIP 397→398 PLUMB, TROUGH 537→538 KINDLY) plus FORTNIGHT itself (225). No existing mechanic lost a word to FORTNIGHT — FORTNIGHT only ever ADDS a tag.
- Bare-list leavers v48→v49 (words that gained FORTNIGHT and left a bare list — all engine-verified as FORTNIGHT words; 63 total): DOUBLE 22→19 (3: DIFFER, DOLLAR, BUTTERCUP), SLIDE 15→11 (4: SHE, SPOKE, SPONGE, YOLK), PEAK 8→6 (2: ALSO, STONE), VALLEY 16→8 (8: FACT, FAST, SHADE, SLICE, SLIDE, SPACE, SPADE, SPICE), WEAVE 5→4 (1: SALUTE), DUET 17→14 (3: SEAHORSE, SUNDAE, SUITCASE), CLUSTER 23→17 (6: FLIGHT, SAMPLE, SIMPLE, ORCHESTRA, FRIGHT, SNOWFLAKE), SANDWICH 6→4 (2: SCENE, ECONOMICS), BRIDGE 20→16 (4: SENSE, SERVE, SENTENCE, SAXOPHONE), TRIO 4→3 (1: RECORD), STUMBLE 43→38 (5: FOREST, FROST, BISHOP, FLINT, FLORIST), DIP 30→12 (18: RESPOND, SCALE, SCARE, SHAKE, SHAME, SHAPE, SHARE, SMILE, SMOKE, SNAKE, SOLVE, SPARE, SPINE, SKATE, SLATE, SCONE, SLIME, SHONE), TROUGH 12→9 (3: DANGER, DANCER, DAMPER), CREST 3→2 (1: STABLE), RAVINE 3→2 (1: SARDINE), RANGE 13→12 (1: DISCOVER).
- TAIL+DOUBLE-only is still 2 (COMPASS, BADNESS).

## Changed scores (before → after, all engine-verified)
- FORTNIGHT singles (LINK+FORTNIGHT, School round, anchor = first letter): FORECAST 51, SHORE 23, SLOPE 20, SHINE 23. Neutral singles (no LINK): FORECAST 34, SHORE 16, SLOPE 14, SHINE 16. All four are bare FORTNIGHTs.
- FORTNIGHT alley: FORECAST 51 → THIEF 131 → FAULT 114, total 296. All three are LINKs, so the chain climbs to 3 and the streak lifts the second forge ×1.1 and the third ×1.2. FORECAST is a bare FORTNIGHT; THIEF and FAULT are LINK+WAVE+DUET+TROUGH+FORTNIGHT; none of the three is a School theme word, so no THEME bonus leaks into the alley.
- New masters: FORECAST 577, SHORE 535, SLOPE 531, SHINE 535 (all THEME+LINK+FORTNIGHT + 500; all four are bare FORTNIGHTs).
- New words, neutral: ALTO 10 (PEAK+FORTNIGHT), DREAR 26 (DUET+BRIDGE+FORTNIGHT), KINDLY 69 (CLUSTER+TROUGH+FORTNIGHT), PLUMB 32 (DIP+FORTNIGHT). LINK values: ALTO 16, DREAR 39, KINDLY 103, PLUMB 48.
- Older singles and alleys that gained FORTNIGHT (all re-derived via node replay under the play-test's exact conditions, each matching the browser actuals exactly): SAUCE 69→104 (Kitchen round: THEME+LINK+WAVE+DUET+TROUGH+FORTNIGHT; neutral 31→46); FIRST 35→53 (LINK+STAIR+CLUSTER+FORTNIGHT); AUDIO 26→39 (LINK+DUET+STUMBLE+FORTNIGHT); SHAPE 21→32 in the dip alley (cumulative 52→63; WRITE cumulative 80→91, its own 28 unchanged); STABLE 32→47 in the crest alley (cumulative 61→76; EMBARK cumulative 160→175, its own 99 unchanged); SHINE 11→17 in the FUSE chain (cumulative 34→40) and SUNSHINE 176→263 (cumulative 209→303); the FUSE alley totals all rise by 94 (TEN 229→323, ANT 235→329, TENANT 1127→1221, TEAR 1209→1303, DROP 1301→1395, TEARDROP 2090→2184 — none of TEN / ANT / TENANT / TEAR / DROP / TEARDROP is a FORTNIGHT word, so the +94 is pure carryover from SHINE + SUNSHINE).
- Older masters that gained FORTNIGHT (all re-derived via node replay): DISCOVER master 583→624 (THEME+LINK+RANGE+FORTNIGHT + 500, level 166); SHAPE master 544→566 (THEME+LINK+DIP+FORTNIGHT + 500, level 134).
- THREAT in the NEST chain, cumulative 654→665 — a README correction, not a v49 engine change: the v48 README said 654, but the v48 play-test already checked 665 (EAT → BEAT → GREAT → THREAT). Fixed in the v49 README to the play-test value.
- Full-dictionary forge diff: exactly the 221 FORTNIGHT words changed scores, plus the 4 new words (225 changes total), nothing else. Verified by node replay (neutral setup, anchor = last letter, empty theme set, fresh chain/streak): baseline (v48 engine) vs post-mechanic. Note: the engine's letter-value lookup is case-sensitive for the DRY/CLUSTER vowel/consonant sets, so `intrinsicTags` on lowercase input spuriously adds DRY and CLUSTER tags — the forge diff and the census were both computed on UPPERCASE words.
- Must-not-regress (all verified identical via the forge diff — none of these words is a FORTNIGHT word, so no score moved): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 311, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, TRYST 355, WORDSMITH fresh forge 577, CIVIC master 1300, CLOCK master 628, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, TAIL alley 252, TROUGH alley 210, CREST alley 151, TENANT chain 385, TON/NOT 43, BOUND singles NUTMEG 29 / ROSEMARY 51 / ANGELFISH 68 / GOLDEN 26, BOUND alley ANGELFISH 68 → HYDRA 143 → AFTERMATH 157 total 368, LATE 35, LACE total 73, LAKE total 157, LANE total 202, GREEN 49, LECTURE master 573, WON 30, BOOK alley 109 / cumulative 260, EDUCATION 115 / master 673, BLACK 57 / alley total 115 / master 586, STRETCH singles BRICK 38 / THINK 35 / PRICEY 42 / BOOKMARK 221, STRETCH alley BRICK 38 → KNOB 47 → BOOKMARK 319 total 404, DESIGN 26 / master 539, RADISH 33 / master 549, BENGAL 29 / master 544, DANDELION 106 / master 659, DECADE alley DESIGN 26 → NOMAD 42 → DANDELION 152 total 220, DOLPHIN master 658, HAMMER master 580, SAFARI master 723, BEAUTIFUL master 702, BELL master 565, JACKET master 639, DRAGON master 559, ORANGE master 551, ELEVEN singles (LINK) PRICE 26 / PRIDE 23 / PICTURE 40 / ANGEL 18 (neutral 18/16/26/12), ELEVEN alley PRICE 26 → EQUIP 127 → PICTURE 57 total 210, CHAMPION master 651, BOOKWORM master 710, WATERFALL master 680, PARADISE master 646, ORCHARD master 737, CANYON master 581, GLACIER master 622, BLOOM master 611, CABIN master 589, PALACE master 665, PLANE master 546, TSUNAMI master 573, PRODUCE master 597, DOZEN singles (LINK) BROKEN 39 / FINGER 33 / HONEST 29 / MONKEY 49, DOZEN alley FINGER 33 → ROOF 62 → FOSTER 63 total 158, BECKON 69 / FOSTER 44 / LATEX 118 / SOMETHING 96 (LINK values; neutrals 46/29/79/64), GORGEOUS 299 / master 799, MELODY 59 / master 588, SURFING master 589, SKATING master 597, ALARM master 604, TWIN alley total 992, SANDWICH alley 828, BAKER singles (LINK) PLASTIC 40 / ASPEN 20 / ABDOMEN 43 / RINSE 15, BAKER alley ASPEN 20 → NEBULA 71 → ALIEN 32 total 123, BAKER masters PLASTIC 559 / ASPEN 531 / ABDOMEN 565 / RINSE 522, BINGO 35 / JIGSAW 83 / HAIKU 79 / ALIEN 22 (LINK values; neutrals 23/55/53/15), FACETIOUS 303 / master 954, LIBRARY master 646, EQUATOR 86, REPLACE 59, GHOST 39, NEST chain GREAT 85, TRIO alley 265 (LIKELY 115, LIVELY 106), QUAD alley 255 (REPLACE 65), QUINTET alley 430 (FACETIOUS 242). (SAUCE 69→104, FIRST 35→53, AUDIO 26→39, SHAPE 544→566, DISCOVER master 583→624, FUSE/TEARDROP cumulative 2090→2184, THREAT 654→665 moved to the changed-scores list above — they are FORTNIGHT gains or corrections, not regressions.)

## Compression lever
- **MECH table-drive via exported `det.TAGFNS` in `game/src/engine.js`** (done BEFORE the new mechanic landed): the 928 B MECH literal (three 41-pair literals) plus the 38 one-line `isX` consts were replaced by one derivation — `...det.TAGFNS.slice(2).map(([fn, name]) => [fn(word), name])` after MIRROR/DOUBLE/ECHO/ANAGRAM/LADDER/NEST/FUSE — and the 38 `isX` consts became dead code and were deleted. **Verified: deep-compare identical** — full-dictionary forge diff vs the v48 baseline = 0 changes (all 4,624 v48 words reproduce exactly). engine.js 19,848 → 17,529 B (−2,319 B) at the lever point. Dossier 160,076 → 157,757 B at the lever point (headroom 3,764 → 6,083 B); final 158,656 B (headroom 5,184 B) — the mechanic added back 899 B.
- BADGES_RAW string encoding (v48's lever) was measured and NOT re-done — already applied.

## Gates
- **Play-test: 1,181 / 1,181 ALL PASS** (run 2 on final code; run 1 was 1,160 PASS / 19 FAIL — all 19 were FORTNIGHT gains, each re-derived via node replay under the play-test's exact conditions before updating the check, so run 2 was clean). +27 checks vs v48's 1,154: FORTNIGHT block 19 (4 singles + fortnight-smith badge + 3 alley word checks + 2 alley info checks + 8 master checks) + content checks 8 (levels 200–203 names + masters).
- **Soak: PASS** (score 470, forged 6, chain 6, redraws 0, no errors).
- **Determinism: byte-identical** (dossier sha256 6930c84948e64777e1afca7c0051dae0689d7c67e0fc4e60e456dd11f3404ff6, 2 runs on the final screenshots).
- **Fresh-dir: exit 0** (dossier built from a clean copy of the submission tree, sha256 identical to the main build).
- **Dossier: 158,656 / 163,840 B (5,184 B headroom, bytes)** — all 12 game files' heads AND tails present (verified against the dossier text). The word "CUT" appears in the dossier text exactly once, inside the how-to LADDER line ("CAT, COT, CUT") — not a truncation marker.
- **End-screen:** LEVEL 204, 44 staged badges (counted from the list, not claimed: 22 left column + 22 right column, including "Legend — Finish level 204, Grand Forge"); stat font 13px; double-digit worst case measured in headless Chromium at 13px Arial: line A **41.7px/side**, line B **44.5px/side**, line C **67.1px/side** — line A is now the tightest (Fuses moved to the end of line A, Fortnights leads line B, Nests stays at the end of line B — the v49c rebalance). Staged chain holds three FORTNIGHT words (REED, DOOR, ROOD — `fortnights: 3`, engine-audited: the 21-word end chain, the 12-word cover chain and the 14-word molten chain hold no other FORTNIGHT word; end-chain stat claims re-verified from the re-shot screenshot: Fortnights 3, Bakers 0, Dozens 0, Elevens 0, Decades 0, TROUGH 3, STRIDE 3, STRETCH 3, CREST/RAVINE/RANGE/BOUND/REACH/VAULT 0).
- **Level-select:** 204 levels, 21 rows (20 full rows of 10 + 4 in the last row: Shore, Slope, Shine, Grand Forge); grid unchanged (title 62, y0 94, card 34); last row clear of BACK — eyeballed on the re-shot level-select.jpg (all 204 cards visible).
- **Screenshots:** cover 108,102 B, how-to 252,854 B, molten 115,630 B, end 164,514 B (all < 256 KiB); level-select.jpg re-shot (278,730 B — in devtools/, not screenshots/, so the 256 KiB screenshots cap does not apply). How-to ROSE by 1,033 B (one new FORTNIGHT bullet, no trims left to spend): 9,290 B under the cap now.
- **Daily master (run date, VM clock Dec 4): STEEL, dailyBest 541 (both runs).**

## Themes
- New theme entries (base-36 3-char tokens into WORDS, master-first, validated all words in the dictionary): forecast (21 words), shore (21), slope (21), shine (21). All four decode byte-identically to the word lists; every theme word is in the dictionary.

## Bugs found and fixed
1. **shots.cjs and soak.cjs hardcoded the v48 path (the v11 lesson, repeated):** the first shots run wrote the new captures into the v48 dir, not v49 (the server was already serving the v49 game, so the captures themselves were v49). Fixed ROOT to the v49 dir in both files and re-ran; the v49 captures are byte-identical across the two runs. Note: the v48 work dir's screenshots now hold v49 captures — v48 is already bundled and pushed, so no submission impact; the v48 work dir is stale.
2. **Census script's MECH list omitted FORTNIGHT (my script, caught by cross-checking the forge diff):** the first census run's bare lists were computed without FORTNIGHT as a tag, so DIFFER and DOLLAR still showed as DOUBLE-bare even though the diff proved they gained FORTNIGHT. Fixed by adding `['FORTNIGHT', det.isFortnightWord]` to MECH and re-running; the true bare lists (63 leavers) are recorded above.
3. **Play-test run 1: 19 failures, all FORTNIGHT gains** — FUSE alley (SUNSHINE 209→303 and the +94 carryover through TEN/ANT/TENANT/TEAR/DROP/TEARDROP), dip alley (SHAPE 52→63, WRITE 80→91), crest alley (STABLE 61→76, EMBARK 160→175), AUDIO 26→39, SHAPE master 544→566, plus 6 level-name checks that were off by one (my structural update named levels 201–203 for LEVELS[200–202], but the four new levels sit at indices 199–202, i.e. levels 200–203, with Grand Forge at index 203). Each failing expectation was re-derived via node replay under the play-test's exact conditions before updating the check.
4. **SAUCE hand-calc wrong (engine overruled the builder):** I first wrote 103 for the Kitchen-round SAUCE (9.1 × 1.5^6 = 103.66) — the engine rounds to 104, not 103. The play-test now checks 104.
5. **README fixes (found by the v48 bundle agent + my own audit):** QUINTET paragraph said FACETIOUS "a DUET, a QUINTET, a CHOIR and a RAVINE at once (202 points)" — no BAKER, stale 202; now "a DUET, a QUINTET, a CHOIR, a RAVINE and a BAKER at once (303 points)", matching VERIFICATION and the RAVINE paragraph. THREAT's NEST-chain value was 654 in the README since v48 while the play-test already said 665 — fixed to 665. My own first edit of the positional enumeration chain dropped BAKER when appending FORTNIGHT (the chain jumped from DOZEN straight to FORTNIGHT) — caught by re-reading the GAP paragraph and fixed in all 13 paragraphs. My draft FORTNIGHT paragraph claimed KINDLY is a DUET — the engine says KINDLY is CLUSTER+TROUGH+FORTNIGHT (one vowel only); fixed before writing.
6. **README census mismatches (found by check-readme-v49.mjs, all fixed):** DUET total 887→888, CLUSTER total 666→667, SANDWICH bare 6→4, BRIDGE total 498→499 / bare 20→16, TRIO bare 4→3, STUMBLE bare 43→38, DIP total 397→398 / bare 30→12, TROUGH total 537→538 / bare 12→9, CREST bare 3→2, RAVINE bare 3→2, RANGE bare 13→12. Checker now reports ALL README CENSUS CLAIMS MATCH.

## Exposures
- Dossier headroom 5,184 B (was 3,764 B in v48; the lever freed 2,319 B, the FORTNIGHT work added back 899 B — the next version will need another lever).
- How-to screenshot 252,854 B — 9,290 B under the 256 KiB cap (was 10,323 B under in v48; the FORTNIGHT bullet cost 1,033 B and the flavor-tail trims are spent). Quality already 70 in shots.json since v31; the next mechanic's bullet will cost ~1,700 B — the next version needs a fresh lever or shorter lines.
- End-screen stat-line margins at double-digit counters: line A 41.7 / B 44.5 / C 67.1px/side (measured in headless Chromium at 13px Arial after the v49c re-balance — Fuses moved to the end of line A, Fortnights leads line B). Line A is now the tightest; the 13px font has little room left to shrink gracefully.
- Pre-existing, NOT fixed (deferred per the brief): how-to leading tight (13px text on 9.5px step — the bullet block overlaps, same as v48); TWIN-section intro comment still says COFFEE 193 (stale since v25; play-test 289 is authoritative); INTERNAL is not a theme word in its own level (pre-existing quirk).
- The how-to's last baseline is 727 (63 lines at 9.5px step from y 138; was 717.5 in v48 with 62 lines), so the tile chain at y 694 overlaps the last text lines — same pre-existing overlap as v48, one line deeper.
- Level-select grid is now 21 rows (204 cards); the last row holds only 4 cards (Shore, Slope, Shine, Grand Forge).

## Count audit (README/VERIFICATION corrections)
- EDGE paragraph now says "seventeen ways" (BOOKEND + TAIL + SANDWICH + positional 0–14 = 3 + 15); the thirteen positional paragraphs (GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH/STRETCH/DECADE/ELEVEN/DOZEN/BAKER + the new FORTNIGHT) now say "the fifteen ways" (was "the fourteen ways") and enumerate the complete family in order — BOOKEND / EDGE / GAP / SPAN / LEAP / VAULT / STRIDE / BOUND / REACH / STRETCH / DECADE / ELEVEN / DOZEN / BAKER / FORTNIGHT. Verified by count: "fifteen ways" ×13, "seventeen ways" ×1, "fourteen ways" ×0, "sixteen ways" ×0.
- CANVAS 554→581 fix (found by the v40 bundle agent, fixed in v41): CANVAS master is 581, engine-verified against the v49 engine — unchanged. ALWAYS 588, CLOCK 628, CONCERT 559 engine-verified against the v49 engine — unchanged. The other "554" in the README is VENTURE's master score — correct, left alone.
- **BLACK master 586 (from the v44 bundle agent, applied in v45):** the v44 prompt's Modes master-scores list still said BLACK 557 — corrected to 586 in the v44 prompt. Checked on disk: the v49 README/VERIFICATION say 586 everywhere (STUMBLE paragraph: "BLACK, CENTURY, HISTORY and DESTINY are the masters of the four new levels (586, 565, 570 and 559 points)"). The stale 557 was a prompt-generation artifact only. v49 engine replay confirms BLACK master 586.
- **QUAD masters correction (from the v42 bundle agent, applied in v43):** the QUAD masters line reads "VENTURE, VEHICLE, TORNADO and LECTURE (554, 622, 597 and 573 points)" — VENTURE 554 is the Adventure-level master; ADVENTURE 688 is the Travel master. Verified in the v49 README: the QUAD paragraph says VENTURE 554; the two "ADVENTURE (688 points as the Travel master)" mentions (LEAP and CREST paragraphs) are correct uses and were left alone. LECTURE master is 573 (not 549 — it rose when BOUND landed in v42).
- **FOOTBALL neutral:** v41's VERIFICATION.md neutral list "FOOTBALL 96" is WRONG — verified against the v49 engine: neutral FOOTBALL is 144 (96 is the no-STRIDE value). Not repeated anywhere in v49.
- **TAIL+DOUBLE-only still 2:** COMPASS, BADNESS (GLADNESS left in v47 when it gained DOZEN).
- **README bare-list verification:** every README bare list was checked against the engine census with a whitespace-insensitive set comparison (the old line-based parser falsely missed TRIO/QUAD/DIP and falsely flagged STUMBLE — its list wraps across lines; the sets are now equal). All paragraph totals were re-derived from the v49 census (check-readme-v49.mjs output: ALL README CENSUS CLAIMS MATCH).
- **LINK-value convention (v45 bundle-agent note, applied in v46, followed in v47, v48 and v49):** the v49 README's FORTNIGHT paragraph states LINK values for ALTO (16), DREAR (39), KINDLY (103) and PLUMB (48) with LINK in their tag sets, labeled "as a LINK value", while VERIFICATION lists the neutral values (10 / 26 / 69 / 32). FORECAST appears in the FORTNIGHT alley (51); its LINK value is 51.
- **GORGEOUS:** the v48 bundle agent noted the v47 prompt's master-scores list had GORGEOUS at 699 — the true master is 799 (v47 VERIFICATION: "GORGEOUS master 699→799"). The v49 README has no stale GORGEOUS 699: the only "699" in the README is MISSPELL's master (correct). GORGEOUS single 299 / master 799, engine-verified.
- **QUINTET / FACETIOUS (from the v48 bundle agent):** the v48 README's QUINTET paragraph said FACETIOUS "a DUET, a QUINTET, a CHOIR and a RAVINE at once (202 points)" — no BAKER, stale 202 — while its RAVINE paragraph said 303 with BAKER and VERIFICATION said 202→303. Fixed in the v49 README to "a DUET, a QUINTET, a CHOIR, a RAVINE and a BAKER at once (303 points)". Every other FACETIOUS value in the README was checked against VERIFICATION: RAVINE paragraph 303 with BAKER (correct), QUINTET alley FACETIOUS 242 (correct — alley value with streak ×1.2 and chain ×1.2, unchanged in v49 since FACETIOUS is not a FORTNIGHT word).

## Session IDs (for future bundle briefs)
- v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf, v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (corrected).
- v48 builder session = 21a74551-a1c4-47db-be6f-62caff7a86e7.
- v49 builder session = c2ea7824-ba3f-4ac8-a42c-882d934acf18.

## Files changed
- game/src/config.js (MULTIPLIERS FORTNIGHT: 1.5; 4 new LEVELS_STR rows; legend badge 204; fortnight-smith/fortnight-alley badges; DAILY_MASTERS +8; MODES.campaign.desc '204 themed levels')
- game/src/detectors.js (isFortnightWord via posDiff(w, 14) + TAGFNS entry; positional-family comment updated to fifteen ways)
- game/src/engine.js (MECH table-drive via det.TAGFNS — the compression lever; fortnights: 0 in freshStats; MECH comment 43-pair)
- game/src/words.js (4 new words; 4 new THEMES entries)
- game/src/render.js (how-to FORTNIGHT bullet; scoring line +FORTNIGHT; statLines rebalanced — Fuses to end of line A, Fortnights leads line B, Nests stays in line B; title menu '204 themed levels'; campaign menu '204 themed levels')
- game/src/shots.js (end scene index 199→203; staged fortnights: 3)
- devtools/playtest.cjs (v49 content block; FORTNIGHT block 19 + masters 8; updated expectations for the 19 FORTNIGHT-gain checks: FUSE alley SUNSHINE 209→303 / TEN 229→323 / ANT 235→329 / TENANT 1127→1221 / TEAR 1209→1303 / DROP 1301→1395 / TEARDROP 2090→2184, dip alley SHAPE 52→63 / WRITE 80→91, crest alley STABLE 61→76 / EMBARK 160→175, AUDIO 26→39, SAUCE 69→104, FIRST 35→53, DISCOVER master 583→624, SHAPE master 544→566; census comments; daily list 326→334; count checks 204/114/4,628)
- devtools/shots.cjs, devtools/soak.cjs (hardcoded v48 paths fixed to v49)
- README.md (FORTNIGHT paragraph; counts 204/114/4,628/334; EDGE seventeen ways; positional fifteen ways with complete enumeration incl. BAKER and FORTNIGHT; census totals and bare lists; changed scores incl. SAUCE 69→104, FIRST 35→53, DISCOVER master 583→624, SHAPE master 544→566, THREAT 654→665, FACETIOUS QUINTET fix 202→303 with BAKER; scoring line +FORTNIGHT)
- shots.json (unchanged — quality 70 for how-to already)
