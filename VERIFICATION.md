# LEXIFORGE v48 — Verification

## Summary
- **Mechanic: BAKER** (|first−last| == 13, no A/Z wrap, ×1.5, stacks) — the 14th positional member: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 / BAKER 13.
- **Dictionary 4,624 words (+4):** BINGO, JIGSAW, HAIKU, ALIEN — verified missing first, real English, all 5 letters. All four are BAKER words. (PLASTIC / ASPEN / ABDOMEN / RINSE were already in the v47 dictionary — they are 4 of the 5 bare BAKERs, now campaign masters; THING is the fifth bare BAKER, unleveled like WHISK / FISHER / STARLING / PACKED in v47.)
- **Campaign 200 levels (+4):** Plastic / Aspen / Abdomen / Rinse (masters 559 / 531 / 565 / 522; Grand Forge = level 200). **Badges 112 (+2):** baker-smith, baker-alley. **Daily Forge masters 326 (+8):** the 4 new level masters + BINGO / JIGSAW / HAIKU / ALIEN. All 326 unique and in the dictionary (verified by config check).
- **BAKER: 169 words, 5 bare** (PLASTIC, THING, ASPEN, ABDOMEN, RINSE). By length: 3:11, 4:41, 5:48, 6:37, 7:19, 8:8, 9:5.
- **Candidates counted first, then picked (engine-counted on the v47 dictionary, 4,620 words, UPPERCASE):** DIFF13 (positional diff 13): 165 words, 5 bare (PLASTIC, THING, ASPEN, ABDOMEN, RINSE). GAP5 (X?????X, 5-gap repeat): 83 words, 0 bare — exact repeatGap logic including the "clean" rule (a first naive count of 102 was wrong; 83 matches the v46 recount exactly) — too thin, rejected a fifth time (on the v43 dict it was 100 words, 1 bare; on the v44 dict 82 words, 1 bare; on the v45 dict 83 words, 1 bare; on the v46 dict 83 words, 0 bare). Neither candidate swallows any existing family whole (max overlaps are partial only: WEAVE 43, WAVE 40, DUET 31, DOUBLE 30, STUMBLE 27, DIP 24, TRIO 21, CLUSTER 18, SANDWICH 17, VALLEY 16, PEAK 15, BRIDGE 14, TAIL 14, TROUGH 13, RAVINE 11, STAIR 9, UNISON 7, CREST 6, RANGE 5, QUAD 5, SLIDE 3, CHOIR 3, TWIN 2, QUINTET 1).
- **Verdict: BETTER than v47** (see changed scores below; no regressions — every changed score is a BAKER gain or its knock-on).

## Census (engine-counted, v48 vs v47)

| mechanic | v48 total | v48 bare | v47 total | v47 bare |
|---|---|---|---|---|
| DOUBLE | 841 | 22 | 841 | 26 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 25 | 150 | 32 |
| SLIDE | 95 | 15 | 95 | 15 |
| PEAK | 450 | 8 | 450 | 14 |
| VALLEY | 649 | 16 | 648 | 18 |
| WAVE | 1,196 | 6 | 1,196 | 6 |
| WEAVE | 908 | 5 | 908 | 5 |
| DUET | 887 | 17 | 885 | 22 |
| UNISON | 290 | 0 | 290 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 666 | 23 | 666 | 24 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 439 | 6 | 439 | 7 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 498 | 20 | 498 | 20 |
| TRIO | 364 | 4 | 364 | 5 |
| STUMBLE | 490 | 43 | 489 | 47 |
| DIP | 397 | 30 | 397 | 34 |
| QUAD | 211 | 2 | 211 | 2 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 537 | 12 | 536 | 13 |
| CREST | 384 | 3 | 384 | 4 |
| RAVINE | 217 | 3 | 217 | 3 |
| RANGE | 226 | 13 | 226 | 13 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | 216 | 4 |
| REACH | 219 | 6 | 219 | 6 |
| STRETCH | 180 | 3 | 180 | 3 |
| DECADE | 140 | 3 | 140 | 3 |
| ELEVEN | 231 | 10 | 231 | 10 |
| DOZEN | 208 | 9 | 208 | 9 |
| BAKER | 169 | 5 | — | — |

- TAIL 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1 — unchanged from v47). BAKER by length: 3:11, 4:41, 5:48, 6:37, 7:19, 8:8, 9:5.
- Only census deltas vs v47 are the four new words (STUMBLE 489→490 BINGO, DUET 885→887 HAIKU + ALIEN, VALLEY 648→649 HAIKU, TROUGH 536→537 JIGSAW) plus BAKER itself (169). No existing mechanic lost a word to BAKER — BAKER only ever ADDS a tag.
- Bare-list leavers v47→v48 (words that gained BAKER and left a bare list — all engine-verified as BAKER words; 37 old leavers, plus 3 new words that sit in a {X, BAKER} pair): DOUBLE 26→22 (4: ASSIGN, BURRITO, FERRIS, TREKKING), STAIR 32→25 (7: CHIP, CHOP, FINS, FIRS, GHOST, GILT, GIRT), PEAK 14→8 (6: APRON, SURF, TWIG, ACORN, ADORN, FITS), VALLEY 18→16 (2: CAMP, LADY), DUET 22→17 (5 old: CHEAP, FAMOUS, GREAT, RAISE, FRIES; ALIEN is new, DUET+BAKER), CLUSTER 24→23 (1: RECTANGLE), SANDWICH 7→6 (1: LUXURY), TRIO 5→4 (1: LONELY), STUMBLE 47→43 (4 old: GRANT, GLINT, CLAMP, GRAFT; BINGO is new, STUMBLE+BAKER), DIP 34→30 (4: RANGE, SHELF, SCARF, RIDGE), TROUGH 13→12 (1 old: GARNET; JIGSAW is new, TROUGH+BAKER), CREST 4→3 (1: PUBLIC).
- TAIL+DOUBLE-only is still 2 (COMPASS, BADNESS).

## Changed scores (before → after, all engine-verified)
- BAKER singles (LINK+BAKER, School round, anchor = first letter): PLASTIC 40, ASPEN 20, ABDOMEN 43, RINSE 15. Neutral singles (no LINK): PLASTIC 26, ASPEN 14, ABDOMEN 29, RINSE 10. All four are bare BAKERs.
- BAKER alley: ASPEN 20 → NEBULA 71 → ALIEN 32, total 123. All three are LINKs, so the chain climbs to 3 and the streak lifts the second forge ×1.1 and the third ×1.2. ASPEN is a bare BAKER; NEBULA is LINK+WEAVE+DIP+BAKER; ALIEN is LINK+DUET+BAKER; none of the three is a School theme word, so no THEME bonus leaks into the alley.
- New masters: PLASTIC 559, ASPEN 531, ABDOMEN 565, RINSE 522 (all THEME+LINK+BAKER + 500; all four are bare BAKERs).
- New words, neutral: BINGO 23 (STUMBLE+BAKER), JIGSAW 55 (TROUGH+BAKER), HAIKU 53 (VALLEY+DUET+BAKER), ALIEN 15 (DUET+BAKER). LINK values: BINGO 35, JIGSAW 83, HAIKU 79, ALIEN 22.
- Older singles and alleys that gained BAKER (all re-derived via node replay under the play-test's exact conditions, each matching the browser actuals exactly): FACETIOUS 202→303 (LINK+DUET+QUINTET+CHOIR+RAVINE+BAKER); EQUATOR 58→86 (DUET+RANGE+BAKER, neutral); REPLACE 40→59 (QUAD+TROUGH+BAKER, neutral — the v47 README's "bare QUAD at once (39 points)" was wrong on both counts: REPLACE was never a bare QUAD (it is a TROUGH too) and its v47 neutral was 40, not 39 — fixed to the correct tag set and score); GHOST 26→39 (LINK+STAIR+BAKER); GREAT 21→32 in the NEST chain (cumulative 74→85, THREAT cumulative 654→665 — THREAT's own 580 unchanged).
- Older masters that gained BAKER (all re-derived via node replay): LIBRARY master 597→646 (THEME+LINK+BAKER + 500, level 8); FACETIOUS master 803→954 (THEME+LINK+DUET+QUINTET+CHOIR+RAVINE+BAKER + 500, level 89).
- Alleys that gained BAKER: TRIO alley LIKELY 77→115 (LINK+TRIO+TROUGH+BAKER), LIVELY 70→106 (LADDER+TRIO+TROUGH+BAKER), total 191→265; QUAD alley REPLACE 44→65 (QUAD+TROUGH+BAKER), total 234→255 (ADVENTURE 125, VEHICLE 65 unchanged); QUINTET alley FACETIOUS 162→242 (DUET+QUINTET+CHOIR+RAVINE+BAKER), total 350→430 (EDUCATION 115, EUNOIA 73 unchanged).
- Full-dictionary forge diff: exactly the 169 BAKER words changed scores, nothing else. Verified by node replay (neutral setup, anchor = last letter, empty theme set, fresh chain/streak): baseline (MULTIPLIERS.BAKER neutralised to 1.0) vs post-mechanic. Note: the engine's letter-value lookup is case-sensitive for the DRY/CLUSTER vowel/consonant sets, so `intrinsicTags` on lowercase input spuriously adds DRY and CLUSTER tags — the forge diff and the census were both computed on UPPERCASE words.
- Must-not-regress (all verified identical via the forge diff — none of these words is a BAKER word, so no score moved): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 311, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, THREAT 654 (own points 580 in the NEST chain), TRYST 355, SAUCE 69, WORDSMITH fresh forge 577, CIVIC master 1300, CLOCK master 628, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, TAIL alley 252, TROUGH alley 210, CREST alley 151, TENANT chain 385, TON/NOT 43, BOUND singles NUTMEG 29 / ROSEMARY 51 / ANGELFISH 68 / GOLDEN 26, BOUND alley ANGELFISH 68 → HYDRA 143 → AFTERMATH 157 total 368, LATE 35, LACE total 73, LAKE total 157, LANE total 202, GREEN 49, LECTURE master 573, WON 30, BOOK alley 109 / cumulative 260, EDUCATION 115 / master 673, BLACK 57 / alley total 115 / master 586, STRETCH singles BRICK 38 / THINK 35 / PRICEY 42 / BOOKMARK 221, STRETCH alley BRICK 38 → KNOB 47 → BOOKMARK 319 total 404, DESIGN 26 / master 539, RADISH 33 / master 549, BENGAL 29 / master 544, DANDELION 106 / master 659, DECADE alley DESIGN 26 → NOMAD 42 → DANDELION 152 total 220, DOLPHIN master 658, HAMMER master 580, SAFARI master 723, BEAUTIFUL master 702, BELL master 565, JACKET master 639, DRAGON master 559, ORANGE master 551, ELEVEN singles (LINK) PRICE 26 / PRIDE 23 / PICTURE 40 / ANGEL 18 (neutral 18/16/26/12), ELEVEN alley PRICE 26 → EQUIP 127 → PICTURE 57 total 210, CHAMPION master 651, BOOKWORM master 710, WATERFALL master 680, PARADISE master 646, ORCHARD master 737, CANYON master 581, GLACIER master 622, BLOOM master 611, CABIN master 589, PALACE master 665, PLANE master 546, TSUNAMI master 573, PRODUCE master 597, DOZEN singles (LINK) BROKEN 39 / FINGER 33 / HONEST 29 / MONKEY 49, DOZEN alley FINGER 33 → ROOF 62 → FOSTER 63 total 158, BECKON 69 / FOSTER 44 / LATEX 118 / SOMETHING 96 (LINK values; neutrals 46/29/79/64), GORGEOUS 299 / master 799, MELODY 59 / master 588, SURFING master 589, SKATING master 597, ALARM master 604, TWIN alley total 992, SANDWICH alley 828, FUSE/TEARDROP cumulative 2090. (FACETIOUS 202→303 / master 803→954, LIBRARY master 597→646, EDUCATION alley total 350→430, EQUATOR 58→86, REPLACE 40→59, GHOST 26→39, GREAT 74→85 and THREAT 654→665 moved to the changed-scores list above — they are BAKER gains, not regressions.)

## Compression lever
- **BADGES_RAW array-of-arrays → one pipe string in `game/src/config.js`** (done BEFORE the new mechanic landed): the 112 badge rows became one `|`-separated string; the same parser as LEVELS_STR reproduces the exact same BADGES mapping (id, name, desc per row). **Verified: deep-compare identical** — v48 BADGES === v47 BADGES, LEVELS and MODES identical (110 badges, 196 levels). config.js 13,263 → 12,453 chars (−810 B) at the lever point. Dossier 160,296 → 159,486 B at the lever point (headroom 3,544 → 4,354 B); final 160,076 B (headroom 3,764 B).
- freshStats compaction was measured and REJECTED in v47 (saves only 139 B) — not re-done.

## Gates
- **Play-test: 1,154 / 1,154 ALL PASS** (run 2 on final code; run 1 was also 1,154 PASS / 0 FAIL — every expectation was pre-derived via node replay under the play-test's exact conditions before run 1, so there was nothing to fix between runs). +27 checks vs v47's 1,127: BAKER block 19 (6 singles + 5 alley + 8 masters) + content checks 8 (levels 197–200).
- **Soak: PASS** (score 308, forged 6, chain 6, redraws 0, no errors).
- **Determinism: byte-identical** (dossier sha256 fab72544e2f261a3ad407505bd106f46dd4c7e3a60d073a25e13db0a05306473, 2 runs on the final screenshots).
- **Fresh-dir: exit 0** (dossier built from a clean copy of the submission tree, sha256 identical to the main build).
- **Dossier: 160,076 / 163,840 B (3,764 B headroom, bytes)** — all 12 game files' heads AND tails present (verified against the dossier text). The word "CUT" appears in the dossier text exactly once, inside the how-to LADDER line ("CAT, COT, CUT") — not a truncation marker.
- **End-screen:** LEVEL 200, 44 staged badges (counted from the list, not claimed: 22 left column + 22 right column, including "Legend — Finish level 200, Grand Forge"); stat font 13px (down from 14px in v47 — the v45 precedent: 15→14px); double-digit worst case measured in headless Chromium at 13px Arial: line A **74.3px/side**, line B **55.7px/side**, line C **67.1px/side** — line B is now the tightest (Bakers leads line B), all margins positive with room to spare. Staged chain holds no BAKER word (`bakers: 0`, engine-audited: the 21-word end chain, the 12-word cover chain, the 14-word molten chain; end-chain stat claims re-verified from the re-shot screenshot: Bakers 0, Dozens 0, Elevens 0, Decades 0, TROUGH 3, STRIDE 3, STRETCH 3, CREST/RAVINE/RANGE/BOUND/REACH/VAULT 0).
- **Level-select:** 200 levels, 20 rows, grid unchanged (title 62, y0 94, card 34); last row bottoms 694, 42px clear of BACK at y 736 — eyeballed on the re-shot level-select.jpg (all 200 cards visible, last row: Angel, Broken, Finger, Honest, Monkey, Plastic, Aspen, Abdomen, Rinse, Grand Forge).
- **Screenshots:** cover 108,101 B, how-to 251,821 B, molten 115,632 B, end 163,911 B (all < 256 KiB); level-select.jpg re-shot (274,179 B — in devtools/, not screenshots/, so the 256 KiB screenshots cap does not apply). How-to DROPPED by 9,619 B (one new BAKER bullet + 8 chars on the scoring line, minus 15 trimmed flavor tails — the trims removed ~511 characters of how-to text, worth ~7,600 B of JPEG): 10,323 B under the cap now.
- **Daily master (run date, VM clock Dec 4): CRYSTAL, dailyBest 597 (both runs).**

## Themes
- New theme entries (base-36 3-char tokens into WORDS, master-first, validated all words in the dictionary): plastic (21 words), aspen (21), abdomen (21), rinse (21). All four decode byte-identically to the word lists; every theme word is in the dictionary. (First drafts had container/package/arm/hip/soak missing or 23 words — fixed before writing.)

## Bugs found and fixed
1. **Daily Forge masters 322, not 326 (my config edit, caught by the smoke test):** the first edit appended only the 4 new words (BINGO/JIGSAW/HAIKU/ALIEN) and forgot the 4 new level masters (PLASTIC/ASPEN/ABDOMEN/RINSE). Fixed before any gate ran; config check now shows 326 unique, all in the dictionary.
2. **Hand-computed scores wrong three times (engine overruled the builder):** REPLACE is a TROUGH too (not just QUAD+BAKER) — neutral 59, not 40 (my hand calc missed TROUGH; the v47 README's 39 was doubly wrong). GHOST is 39, not 40 (26.325 × 1.5 = 39.4875 rounds to 39, not 40 — a rounding slip). The v47 README's REPLACE sentence ("bare QUAD at once (39 points)") was stale since before TROUGH landed — fixed to the correct tag set and score.
3. **VALLEY how-to trim pattern misremembered:** the VALLEY line ends "...or a PEAK", not "...or a SLIDE" (the README says "or a SLIDE" in prose). The trim script asserted every pattern before writing, so nothing was applied until the pattern was corrected — then all 15 trims applied.
4. **README census mismatches (found by check-readme.mjs, all fixed):** DUET total 885→887, SANDWICH bare 7→6, TRIO bare 5→4, STUMBLE total 489→490 / bare 47→43, DIP bare 34→30, TROUGH total 536→537 / bare 13→12, CREST bare 4→3. Checker now reports ALL README CENSUS CLAIMS MATCH.
5. **README positional enumerations skipped ELEVEN (found by the v47 bundle agent, fixed in v48):** the v47 README's GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH/STRETCH/DECADE/ELEVEN paragraphs enumerated up to DECADE then jumped to DOZEN, omitting ELEVEN. All twelve positional paragraphs (GAP..BAKER) now enumerate the complete family in order — BOOKEND / EDGE / GAP / SPAN / LEAP / VAULT / STRIDE / BOUND / REACH / STRETCH / DECADE / ELEVEN / DOZEN / BAKER — and say "the fourteen ways"; the EDGE paragraph says "sixteen ways". Verified by the checker (sixteen ×1, fourteen ×12).

## Exposures
- Dossier headroom 3,764 B (was 3,544 B in v47; the lever freed 810 B, the BAKER work added back 590 B — the next version will need another lever).
- How-to screenshot 251,821 B — 10,323 B under the 256 KiB cap (was 704 B under in v47; the trims bought back 9,619 B). Quality already 70 in shots.json since v31; the next mechanic's bullet will cost ~1,700 B and the trims are spent — the next version needs a fresh lever or shorter lines.
- End-screen stat-line margins at double-digit counters: line A 74.3 / B 55.7 / C 67.1px/side (measured in headless Chromium at 13px Arial after the re-balance — Bakers leads line B, font 14→13px). Line B is now the tightest; the 13px font has little room left to shrink gracefully.
- Pre-existing, NOT fixed (deferred per the brief): how-to leading tight (13px text on 9.5px step — the bullet block overlaps, same as v47); TWIN-section intro comment still says COFFEE 193 (stale since v25; play-test 289 is authoritative); INTERNAL is not a theme word in its own level (pre-existing quirk).
- The how-to's last baseline is 717.5 (62 lines at 9.5px step from y 138; was 708 in v47 with 61 lines), so the tile chain at y 694 overlaps the last text lines — same pre-existing overlap as v47, one line deeper.

## Count audit (README/VERIFICATION corrections)
- EDGE paragraph now says "sixteen ways" (BOOKEND + TAIL + SANDWICH + positional 0–13 = 3 + 14); the twelve positional paragraphs (GAP/SPAN/LEAP/VAULT/STRIDE/BOUND/REACH/STRETCH/DECADE/ELEVEN/DOZEN + the new BAKER) now say "the fourteen ways" (was "the thirteen ways"). All re-derived from the v48 engine census.
- CANVAS 554→581 fix (found by the v40 bundle agent, fixed in v41): CANVAS master is 581, engine-verified against the v48 engine — unchanged. ALWAYS 588, CLOCK 628, CONCERT 559 engine-verified against the v48 engine — unchanged. The other "554" in the README is VENTURE's master score — correct, left alone.
- **BLACK master 586 (from the v44 bundle agent, applied in v45):** the v44 prompt's Modes master-scores list still said BLACK 557 — corrected to 586 in the v44 prompt. Checked on disk: the v48 README/VERIFICATION say 586 everywhere (STUMBLE paragraph: "BLACK, CENTURY, HISTORY and DESTINY are the masters of the four new levels (586, 565, 570 and 559 points)"). The stale 557 was a prompt-generation artifact only. v48 engine replay confirms BLACK master 586.
- **QUAD masters correction (from the v42 bundle agent, applied in v43):** the QUAD masters line reads "VENTURE, VEHICLE, TORNADO and LECTURE (554, 622, 597 and 573 points)" — VENTURE 554 is the Adventure-level master; ADVENTURE 688 is the Travel master. Verified in the v48 README: the QUAD paragraph says VENTURE 554; the two "ADVENTURE (688 points as the Travel master)" mentions (LEAP and CREST paragraphs) are correct uses and were left alone. LECTURE master is 573 (not 549 — it rose when BOUND landed in v42).
- **FOOTBALL neutral:** v41's VERIFICATION.md neutral list "FOOTBALL 96" is WRONG — verified against the v48 engine: neutral FOOTBALL is 144 (96 is the no-STRIDE value). Not repeated anywhere in v48.
- **TAIL+DOUBLE-only still 2:** COMPASS, BADNESS (GLADNESS left in v47 when it gained DOZEN).
- **README bare-list verification:** every README bare list was checked against the engine census with a whitespace-insensitive set comparison (the old line-based parser falsely missed TRIO/QUAD/DIP and falsely flagged STUMBLE — its list wraps across lines and had 4 missing commas at line breaks in v47; the sets are now equal). All paragraph totals were re-derived from the v48 census (check-readme.mjs output: ALL README CENSUS CLAIMS MATCH).
- **LINK-value convention (v45 bundle-agent note, applied in v46, followed in v47 and v48):** the v48 README's BAKER paragraph states LINK values for BINGO (35), JIGSAW (83), HAIKU (79) and ALIEN (22) with LINK in their tag sets, labeled "as a LINK value", while VERIFICATION lists the neutral values (23 / 55 / 53 / 15). ALIEN appears in the BAKER alley (32, with streak/combo); its LINK value is 22.

## Session IDs (for future bundle briefs)
- v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf, v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (corrected).
- v43 builder session = ee07c56d-494e-447b-9ae9-5f1ef50ad0bf.
- v44 builder session = 21377fd6-41fb-4e4f-a986-1e6887ed99e4.
- v45 builder session = 5a1e5735-214c-449d-851c-aac111dff4ca.
- v46 builder session = 3ff3b79b-e606-432b-bb3a-06c675c2a36c.
- v47 builder session = 4b259115-2998-4bc5-ab69-1be986e689ce.
- v48 builder session = 21a74551-a1c4-47db-be6f-62caff7a86e7.

## Files changed
- game/src/config.js (MULTIPLIERS BAKER: 1.5; BADGES_RAW string encoding + parser reuse; 4 new LEVELS_STR rows; legend badge 200; baker-smith/baker-alley badges; DAILY_MASTERS +8; MODES.campaign.desc '200 themed levels')
- game/src/detectors.js (isBakerWord via posDiff(w, 13) + TAGFNS entry; positional-family comment updated to fourteen ways)
- game/src/engine.js (isBaker const; MECH entry; bakers: 0 in freshStats; MECH comment 41→42 pairs)
- game/src/words.js (4 new words; 4 new THEMES entries)
- game/src/render.js (how-to BAKER bullet + 15 flavor-tail trims; scoring line +BAKER; statLines rebalanced — Bakers leads line B, font 14→13px; title menu '200 themed levels'; campaign menu '200 themed levels')
- game/src/shots.js (end scene index 195→199; staged bakers: 0)
- devtools/playtest.cjs (v48 content block; BAKER block 19 + masters 8; updated expectations for the 8 BAKER-gain checks: NEST chain GREAT 74→85 / THREAT 654→665, GHOST 26→39, FACETIOUS single 202→303 / master 803→954, QUINTET alley 350→430, TRIO alley 121→159 / 191→265, QUAD alley 169→190 / 234→255; census comments; daily list 318→326; count checks 200/112/4,624)
- devtools/shots.cjs, devtools/soak.cjs, devtools/levelselect.cjs (v48 paths / 200-level comment)
- README.md (BAKER paragraph; counts 200/112/4,624/326; EDGE sixteen ways; positional fourteen ways with complete enumeration incl. ELEVEN; census totals and bare lists; changed scores incl. REPLACE fix and EQUATOR 58→86; scoring line +BAKER)
- shots.json (unchanged — quality 70 for how-to already)
