# LEXIFORGE v45 — Verification

## Summary
- **Mechanic: DECADE** (|first−last| == 10, no A/Z wrap, ×1.5, stacks) — the 11th positional member: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10.
- **Dictionary 4,612 words (+4):** DANDELION, DECAGON, DROWN, AARDVARK — verified missing first, real English, ≤9 letters. All four are DECADE words. (DESIGN / RADISH / BENGAL were already in the v44 dictionary — they are the 3 bare DECADEs, now campaign masters.)
- **Campaign 188 levels (+4):** Design / Radish / Bengal / Dandelion (masters 539 / 549 / 544 / 659; Grand Forge = level 188). **Badges 106 (+2):** decade-smith, decade-alley. **Daily Forge masters 302 (+7):** the 4 new level masters + DECAGON / DROWN / AARDVARK. All 302 unique and in the dictionary (verified by config check).
- **DECADE: 140 words, 3 bare** (DESIGN, RADISH, BENGAL).
- **Candidates counted first, then picked (engine-counted on the v44 dictionary, 4,608 words):** DECADE (positional diff 10): 136 words, 3 bare (DESIGN, RADISH, BENGAL). GAP5 (X?????X, 5-gap repeat): 82 words, 1 bare (STARFISH) — too thin, rejected (on the v43 dict it was 100 words, 1 bare; the recount on the v44 dict made it thinner, not richer). Neither candidate swallows any existing family whole (max overlaps are partial only).
- **Verdict: BETTER than v44** (see changed scores below; no regressions — every changed score is a DECADE gain or its knock-on).

## Census (engine-counted, v45 vs v44)

| mechanic | v45 total | v45 bare | v44 total | v44 bare |
|---|---|---|---|---|
| DOUBLE | 841 | 31 | 840 | 36 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 40 | 150 | 41 |
| SLIDE | 95 | 19 | 95 | 20 |
| PEAK | 450 | 22 | 450 | 25 |
| VALLEY | 648 | 23 | 648 | 27 |
| WAVE | 1,195 | 7 | 1,194 | 7 |
| WEAVE | 906 | 8 | 905 | 10 |
| DUET | 884 | 26 | 883 | 29 |
| UNISON | 290 | 0 | 289 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 666 | 31 | 665 | 33 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 439 | 7 | 439 | 8 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 498 | 26 | 497 | 26 |
| TRIO | 363 | 6 | 362 | 6 |
| STUMBLE | 488 | 58 | 488 | 58 |
| DIP | 397 | 41 | 397 | 41 |
| QUAD | 210 | 3 | 210 | 4 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 534 | 20 | 534 | 22 |
| CREST | 383 | 8 | 381 | 14 |
| RAVINE | 215 | 8 | 215 | 8 |
| RANGE | 225 | 16 | 225 | 16 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | 216 | 4 |
| REACH | 219 | 6 | 219 | 6 |
| STRETCH | 180 | 3 | 180 | 3 |
| DECADE | 140 | 3 | — | — |

- TAIL 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1 — unchanged from v44). DECADE by length: 3:14, 4:31, 5:32, 6:32, 7:15, 8:11, 9:5.
- Only census deltas vs v44 are the four new words (DOUBLE 840→841 AARDVARK, WAVE 1,194→1,195 DROWN, WEAVE 905→906 DECAGON, DUET 883→884 DANDELION, UNISON 289→290 AARDVARK, CLUSTER 665→666 AARDVARK, BRIDGE 497→498 DANDELION, TRIO 362→363 AARDVARK, CREST 381→383 DECAGON + DROWN) plus DECADE itself (140). No existing mechanic lost a word to DECADE — DECADE only ever ADDS a tag.
- Bare-list leavers v44→v45 (words that gained DECADE and left a bare list — all engine-verified as DECADE words): DOUBLE 36→31 (5: OCCUPY, SPAGHETTI, HAMMER, BARREL, OFFICE), STAIR 41→40 (1: FLOP), SLIDE 20→19 (1: SKI), PEAK 25→22 (3: BOWL, DOWN, RUSH), VALLEY 27→23 (4: CALM, ECHO, ONCE, RICH), WEAVE 10→8 (2: MAGIC, NOMAD), DUET 29→26 (3: CREAM, DOMAIN, OUTSIDE), CLUSTER 33→31 (2: DECATHLON, VINYL), SANDWICH 8→7 (1: SUSHI), QUAD 4→3 (1: OVERTIME), TROUGH 22→20 (2: JACKET, VERTICAL), CREST 14→8 (6: CUSTOM, ORANGE, DRAGON, CONFIRM, INLETS, ORACLE). 31 leavers in all. No leavers elsewhere. TAIL+DOUBLE-only still 3 (COMPASS, BADNESS, GLADNESS).

## Changed scores (before → after, all engine-verified)
- DECADE singles (LINK+DECADE, School round, anchor = first letter): DESIGN 26, RADISH 33, BENGAL 29, DANDELION 106 (LINK+DUET+BRIDGE+DECADE). Neutral singles (no LINK): DESIGN 17, RADISH 22, BENGAL 20, DANDELION 71.
- DECADE alley: DESIGN 26 → NOMAD 42 → DANDELION 152, total 220. All three are LINKs, so the chain climbs to 3 and the streak lifts the second forge ×1.1 and the third ×1.2. NOMAD is LINK+WEAVE+DECADE; DANDELION is LINK+DUET+BRIDGE+DECADE; none of the three is a School theme word, so no THEME bonus leaks into the alley.
- New masters: DESIGN 539, RADISH 549, BENGAL 544, DANDELION 659 (all THEME+LINK+DECADE + 500; DANDELION also DUET+BRIDGE).
- New words, neutral: DECAGON 59 (WEAVE+CREST+DECADE), DROWN 39 (WAVE+CREST+DECADE), AARDVARK 177 (DOUBLE+UNISON+CLUSTER+TRIO+DECADE).
- Older scores that gained DECADE (all re-derived via node replay under the play-test's exact conditions, each matching the browser actuals exactly): ANAGRAM INLETS 25→38 (LINK+CREST+DECADE; third ANAGRAM total 102→115); CREST alley INLETS 20→29, STABLE cum 52→61, EMBARK cum 151→160; STAIR alley BELL 29→44 (LINK+DOUBLE+STAIR+TAIL+DECADE), BELT cum 46→61, BEST cum 65→80; UNISON alley NEED 35→52 in-alley (single 36), total 317→334; BEAUTIFUL single 135→202 (LINK+DUET+CHOIR+TRIO+DECADE), BEAUTIFUL master 635→702; CUSTOM 33→49 (LINK+CREST+DECADE), ORANGE 23→34 (LINK+CREST+DECADE); choir alley BEAUTIFUL 135→202, LIAISON cum 238→305, ANXIOUS cum 329→396 (total 396; LIAISON 103 and the 91-point ANXIOUS step are unchanged — only BEAUTIFUL's own gain flows through); DOLPHIN master 605→658, HAMMER master 553→580, SAFARI master 649→723, BELL master 544→565, JACKET master 593→639, DRAGON master 539→559, ORANGE master 534→551.
- Full-dictionary forge diff: exactly the 140 DECADE words changed scores (136 old + 4 new, all carrying the DECADE tag), nothing else. Verified by node replay (neutral setup, anchor = last letter, empty theme set, fresh chain/streak): baseline (MULTIPLIERS.DECADE neutralised to 1.0) vs post-mechanic. Note: the engine's letter-value lookup is case-sensitive for the DRY/CLUSTER vowel/consonant sets, so `intrinsicTags` on lowercase input spuriously adds DRY and CLUSTER tags — the forge diff compared both runs on the same (lowercase) input, so the changed set is exact, and all census bare counts were computed on UPPERCASE words, where the tags are correct.
- Must-not-regress (all verified identical): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 207, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, THREAT 654, TRYST 355, SAUCE 69, WORDSMITH fresh forge 577, CIVIC master 1300, CLOCK master 628, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, FACETIOUS 202 / master 803, SPRING 66 / master 566, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, TAIL alley 252, TROUGH alley 210, CREST alley 151, TENANT chain 385, TON/NOT 43, BRICK master 557, THINK master 553, PRICEY master 564, BOOKMARK master 832, BLACK master 586, LECTURE master 573, VENTURE master 554. (BLACK master is 586, not 557 — the v44 prompt's Modes list still said 557; the v44 README/VERIFICATION on disk already said 586, and the v45 engine replay confirms 586. See Count audit.)

## Compression lever
- **Detector unification in `game/src/detectors.js`** (done BEFORE the new mechanic landed): the 10 positional detectors (BOOKEND/EDGE/GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH/STRETCH) were 10 near-identical diff functions; replaced with one shared `posDiff(word, n)` plus one-line exports, including the new `isDecadeWord`. The 4 repeat detectors (SANDWICH/BRIDGE/TRIO/QUAD) were 4 near-identical gap functions; replaced with one shared `repeatGap(word, gap)` plus one-line exports. **Verified: 0 diffs on all 4,608 words** (deep-compare vs the v44 detectors backup, tag-for-tag); `isDecadeWord` matches a direct diff-10 implementation word for word. detectors.js 14,535 → 12,121 B (−2,414 B). **Dossier: 162,992 → 160,578 B (headroom 848 B → 3,262 B) after the lever; the DECADE work added back ~959 B to the final 161,537 B.**

## Gates
- **Play-test: 1,073 / 1,073 ALL PASS** (run 2 on final code; run 1 was 1,070 PASS / 4 FAIL — all 4 understood before fixing: 1 stale leftover check (`level 184 master is WORDSMITH`, deleted — level 188 already covers WORDSMITH) and 3 choir-alley expectations that were real DECADE gains (BEAUTIFUL 135→202, LIAISON 238→305, ANXIOUS 329→396, each re-derived via node replay under the play-test's exact conditions before updating the check). +27 checks vs v44's 1,046: DECADE block 11 + DECADE masters 8 + new level 184–188 name/master checks 9 − 1 deleted stale check. The check-name diff against v44 accounts for every line: 24 renamed (old-value → new-value) + 28 truly new − 1 deleted = +27.)
- **Soak: PASS** (score 402, forged 6, chain 6, redraws 0, no errors).
- **Determinism: byte-identical** (dossier sha256 84c0b38c4dacd3677dd48357a920015fed7cacec662accd4371739b4285d8135, 2 runs).
- **Fresh-dir: exit 0** (dossier built from a clean copy, text 161,537 B, identical to the main build).
- **Dossier: 161,537 / 163,840 B (2,303 B headroom, bytes)** — all 12 game files' heads AND tails present (verified against the dossier text; the 8 root files — README, LICENSE, VERIFICATION, main.ts, serve.ts, shots.json, word-game-spec.txt, vendor — are not part of the dossier text by design, same as v44). The word "CUT" appears in the dossier text exactly once, inside the how-to LADDER line ("CAT, COT, CUT") — not a truncation marker.
- **End-screen:** LEVEL 188, 44 staged badges (counted from the list, not claimed: 22 left column + 22 right column, including "Legend — Finish level 188, Grand Forge"); stat font shrunk 15→14px (at 15px line C overflowed at double-digit counters, margin −25.2px/side; at 14px the double-digit worst case is line C at **19.1px/side**, single-digit worst 81.5px/side — comparable to v44's 21.5px). Staged chain holds no DECADE word (`decades: 0`, engine-audited: the 21-word end chain, the 14-word cover chain and the 12-word molten chain contain no DECADE word at all); staged `stretches: 3` still correct (DREAM, MEAD, EDUCATION).
- **Level-select:** 188 levels, 19 rows, grid unchanged from the v42 fix (title 62, y0 94, card 34); last row bottoms 702, 34px clear of BACK at y 736 — eyeballed on the re-shot level-select.jpg (all 188 cards visible, last row: Think, Pricey, Bookmark, Design, Radish, Bengal, Dandelion, Grand Forge).
- **Screenshots:** cover 108,127 B, how-to 254,721 B, molten 115,696 B, end 164,872 B (all < 256 KiB); level-select.jpg re-shot (267,291 B — in devtools/, not screenshots/, so the 256 KiB screenshots cap does not apply). How-to grew by 3,701 B (one new DECADE bullet + 8 chars on the scoring line) and stays readable at quality 70.
- **Daily master (run date, VM clock Dec 4): AGATE, dailyBest 589.**

## Themes
- New theme entries (base-36 3-char tokens into WORDS, master-first, validated all words in the dictionary): design (21 words), radish (21), bengal (21), dandelion (21). All four decode byte-identically to the word lists; every theme word is in the dictionary. ('graphic' was NOT in the dictionary — replaced with 'canvas' in the design theme.)

## Bugs found and fixed
1. **`isDecadeWord` missing from `intrinsicTags` (my code, not the game logic):** the detector was added but not registered in the tags table, so every bare count came out 0 until the audit caught it. Fixed by adding it to `intrinsicTags`; the audit script's bare filter was also fixed to `tags.length===1 && tags[0]===name`.
2. **Play-test run 1 failures (4, all understood):** stale `level 184 master is WORDSMITH` check deleted; choir alley BEAUTIFUL/LIAISON/ANXIOUS updated 135/238/329 → 202/305/396 (real DECADE gains, replay-verified). The alley comment and the BEAUTIFUL single/master checks were updated in the same pass.
3. **Stale CREST intro comment in the play-test (found in the final sweep):** "381 words in the dictionary crest" → 383 (the alley scores had been updated, the intro total had not). All other mechanic intro totals re-checked against the v45 census in the same sweep — CREST was the only stale one.
4. **Hardcoded v44 paths in devtools (my copy, not the game):** shots.cjs and soak.cjs still pointed at the v44 directory (shots.cjs would have overwritten v44's screenshots; soak.cjs would have read v44's dictionary). Both fixed to the v45 paths before the gates ran. levelselect.cjs comment updated 184→188 levels.
5. **VM clock is UTC (not a bug, noted):** the browser and node share the VM clock (Dec 4 UTC = Dec 5 CST). The daily master at build time is AGATE (doy 338 % 302 = 36), dailyBest 589 — recorded as of the run date.

## Exposures
- Dossier headroom 2,303 B after the lever (was 848 B in v44; the lever freed 2,414 B, the DECADE work added back ~959 B); the next version will need another lever.
- How-to screenshot 254,721 B — 7,423 B under the 256 KiB cap (quality already 70 in shots.json since v31; the new DECADE bullet cost 3,701 B).
- End-screen stat-line margins at double-digit counters: line C is now the tightest at 19.1px/side (was 21.5 in v44) at 14px font. If the next mechanic lengthens line C again, it will need a re-balance or a shorter line — the 14px font has no more room to shrink gracefully.
- Pre-existing, NOT fixed (deferred per the brief): how-to leading tight (13px text on 9.5px step — the bullet block overlaps, same as v44); TWIN-section intro comment still says COFFEE 193 (stale since v25; play-test 289 is authoritative); INTERNAL is not a theme word in its own level (pre-existing quirk).
- The how-to's last baseline is 679.5, ~8px clear of the tile row at y 690 — the pre-existing v43 defect where the last lines hid behind the tile row is NOT otherwise fixed, per the brief's deferral.

## Count audit (README/VERIFICATION corrections)
- EDGE paragraph now says "thirteen ways" (BOOKEND + TAIL + SANDWICH + positional 0–10 = 3 + 10); the nine positional paragraphs (GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH/STRETCH + the new DECADE) now say "the eleven ways" (was "the ten ways"). All re-derived from the v45 engine census.
- CANVAS 554→581 fix (found by the v40 bundle agent, fixed in v41): CANVAS master is 581, engine-verified against the v45 engine — unchanged. ALWAYS 588, CLOCK 628 (CLOCK gained REACH in v43), CONCERT 559 engine-verified against the v45 engine — unchanged. The other "554" in the README is VENTURE's master score — correct, left alone.
- **BLACK master 586 (from the v44 bundle agent, applied in v45):** the v44 prompt's Modes master-scores list still said BLACK 557 — corrected to 586 in the v44 prompt. Checked on disk: the v44 README/VERIFICATION already said 586 everywhere (STUMBLE paragraph: "BLACK, CENTURY, HISTORY and DESTINY are the masters of the four new levels (586, 565, 570 and 559 points)"), and the v45 README keeps 586. The stale 557 was a prompt-generation artifact only. v45 engine replay confirms BLACK master 586 (BLACK is STRETCH, not DECADE).
- **CLASS masters comment 538→558 (fixed in the v45 play-test):** the TAIL masters comment said 538; the check already said 558 and the master replay confirms 558.
- **QUAD masters correction (from the v42 bundle agent, applied in v43):** the QUAD masters line reads "VENTURE, VEHICLE, TORNADO and LECTURE (554, 622, 597 and 573 points)" — VENTURE 554 is the Adventure-level master; ADVENTURE 688 is the Travel master. Verified in the v45 README: the QUAD paragraph says VENTURE 554; the two "ADVENTURE (688 points as the Travel master)" mentions (LEAP and CREST paragraphs) are correct uses and were left alone. LECTURE master is 573 (not 549 — it rose when BOUND landed in v42).
- **FOOTBALL neutral:** v41's VERIFICATION.md neutral list "FOOTBALL 96" is WRONG — verified against the v45 engine: neutral FOOTBALL is 144 (96 is the no-STRIDE value). Not repeated anywhere in v45.
- **TAIL+DOUBLE-only still 3:** COMPASS, BADNESS, GLADNESS remain (DISPELL left in v43 when it gained REACH).
- **README bare-list verification:** every README bare list was checked against the engine census with a newline-aware set comparison (the check script's line-based parser falsely flags STUMBLE — its list wraps across two lines; the sets are equal: 58 = 58). All paragraph totals were re-derived from the v45 census (check-readme-paras2 output: every mechanic's claimed total and bare count matches the engine).

## Session IDs (for future bundle briefs)
- v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf, v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (corrected).
- v43 builder session = ee07c56d-494e-447b-9ae9-5f1ef50ad0bf.
- v44 builder session = 21377fd6-41fb-4e4f-a986-1e6887ed99e4.
- v45 builder session = 5a1e5735-214c-449d-851c-aac111dff4ca.

## Files changed
- game/src/config.js (MULTIPLIERS DECADE: 1.5; 4 new LEVELS_RAW rows; legend badge 188; decade-smith/decade-alley badges; DAILY_MASTERS +7; MODES.campaign.desc '188 themed levels')
- game/src/detectors.js (posDiff/repeatGap lever; isDecadeWord + intrinsicTags entry)
- game/src/engine.js (isDecade const; MECH entry; decades: 0 in freshStats)
- game/src/words.js (4 new words; 4 new THEMES entries)
- game/src/render.js (how-to DECADE bullet; scoring line +DECADE; statLines '· Decades'; stat font 15→14px; title menu '188 themed levels'; campaign menu '188 themed levels')
- game/src/shots.js (end scene index 183→187; staged decades: 0)
- devtools/playtest.cjs (v45 content block; DECADE block 11 + masters 8; updated expectations for ANAGRAM/STAIR/UNISON/BEAUTIFUL/CUSTOM/ORANGE/choir/CREST/daily; stale level-184 check deleted; CREST intro 381→383; TAIL comment 538→558)
- devtools/shots.cjs, devtools/soak.cjs, devtools/levelselect.cjs (v45 paths / 188-level comment)
- README.md (DECADE paragraph; counts 188/106/4,612/302; EDGE thirteen ways; positional eleven ways; census totals and bare lists; changed scores; scoring line +DECADE)
- shots.json (unchanged — quality 70 for how-to already)
