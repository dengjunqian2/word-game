# LEXIFORGE v42 — Verification

## What changed

- **New mechanic: BOUND (×1.5, stacks, intrinsic).** A word whose first and last letters are exactly seven steps apart in the alphabet, no A/Z wrap (NUTMEG, ROSEMARY, ANGELFISH, GOLDEN). Eighth member of the positional family: BOOKEND (0 apart) / EDGE (1) / GAP (2) / SPAN (3) / LEAP (4) / VAULT (5) / STRIDE (6) / BOUND (7).
- **Dictionary 4,600 words (+4):** LOTUS, VIREO, SERVAL, MUSKRAT — appended at the end of the literal, verified missing first, real English, ≤9 letters. All four are BOUND words. (NUTMEG / ROSEMARY / ANGELFISH / GOLDEN were already in the v41 dictionary — they are the 4 bare BOUNDs, now campaign masters.)
- **Campaign 176 levels (+4):** Nutmeg / Rosemary / Angelfish / Golden (masters NUTMEG 544, ROSEMARY 577, ANGELFISH 603, GOLDEN 539 — each THEME+LINK+BOUND+500, engine-replayed). Grand Forge = level 176 / index 175. 176 unique masters of 176, 176 unique level names, all masters in the dictionary.
- **Badges 100 (+2):** bound-smith, bound-alley.
- **Daily Forge masters 280 (+8).** The 8: the 4 bare BOUNDs NUTMEG / ROSEMARY / ANGELFISH / GOLDEN + LOTUS / VIREO / SERVAL / MUSKRAT. All 280 unique and in the dictionary (verified by config check). Daily master 2026-12-04: HAMMER (doy 338 % 280 = 58), dailyBest 535 ([MASTER LINK DOUBLE], engine-replayed and play-test-confirmed).
- **Level-select grid re-compacted for 176 levels.** At v40 geometry (y0 98, card 36) the 18th row would bottom at 763, 27px under the BACK button (y=736). Fixed in `game/src/render.js`: title 66→62, subtitle 92→88, y0 98→94, card height 36→34 — last row (row 17, levels 171–176) now bottoms at 723, 13px clear of the BACK button. All 176 cards visible (eyeballed in the re-shot level-select screenshot). The card text layout is unchanged from v40/v41 (same line offsets — the faint overlap of the theme line behind the goal line at zoom is pre-existing, verified identical to v41's screenshot).
- **End-screen stat font 16→15px for lines 2–3** (`game/src/render.js` drawStats: `i >= 2 ? 15 : 20`), to make room for the new "· Bounds N" counter on line C. See End screen for the measured widths.
- **Compression lever:** shared `slopeScan()` in `game/src/detectors.js` — RAVINE / RANGE / CREST / TROUGH each ran their own copy of the direction-change loop; they now share one. Deep-compare verified: all 11 slope detectors (STAIR/SLIDE/PEAK/VALLEY/WAVE/STUMBLE/DIP/TROUGH/CREST/RAVINE/RANGE) give byte-identical outputs on all 4,596 shared words vs the v41 detectors. detectors.js 13,758 → 13,589 B net (the BOUND detector is also in the file). No other lever was needed: the dossier landed at 163,495 B (345 B headroom) with no cut notice.

## Census (engine-counted, v42 dictionary)

| mechanic | v42 total | v42 bare | v41 total | v41 bare |
|---|---|---|---|---|
| DOUBLE | 838 | 45 | 838 | 46 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 44 | 150 | 46 |
| SLIDE | 95 | 20 | 95 | 20 |
| PEAK | 449 | 33 | 448 | 41 |
| VALLEY | 648 | 46 | 648 | 58 |
| WAVE | 1,192 | 9 | 1,191 | 9 |
| WEAVE | 903 | 14 | 902 | 14 |
| DUET | 881 | 38 | 880 | 42 |
| UNISON | 288 | 0 | 288 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 664 | 36 | 663 | 41 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 438 | 8 | 438 | 9 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 497 | 29 | 497 | 31 |
| TRIO | 360 | 7 | 360 | 7 |
| STUMBLE | 488 | 61 | 488 | 62 |
| DIP | 397 | 47 | 397 | 48 |
| QUAD | 210 | 6 | 210 | 8 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 533 | 26 | 531 | 35 |
| CREST | 380 | 15 | 380 | 17 |
| RAVINE | 215 | 10 | 215 | 13 |
| RANGE | 225 | 16 | 224 | 16 |
| STRIDE | 235 | 6 | 235 | 6 |
| BOUND | 216 | 4 | — | — |

- BOOKEND 228 / 43 palindromes / 185 non-palindromes. TAIL 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1).
- BOUND by length: 3:11, 4:68, 5:51, 6:35, 7:22, 8:21, 9:8. Overlaps (BOUND ∩ tag): DOUBLE 51, WAVE 50, VALLEY 47, DUET 42, WEAVE 35, TROUGH 29, CLUSTER 28, TAIL 23, PEAK 22, DIP 22, STUMBLE 21, UNISON 15, BRIDGE 13, QUAD 11, SANDWICH 10, CREST 9, RAVINE 7, STAIR 5, SLIDE 5, RANGE 3, TWIN 1, CHOIR 1; zero with MIRROR / DRY / QUINTET / BOOKEND / EDGE / GAP / SPAN / LEAP / VAULT / STRIDE.
- Full-dictionary forge diff (v42 engine vs a BOUND-disabled copy, neutral setup, anchor = word's last letter): **exactly 216 words changed scores** — the BOUND set, no other word changed.
- Bare-list leavers v41→v42 (words that gained BOUND and left a bare list): DOUBLE 46→45 (1: LACROSSE), STAIR 46→44 (2: FILM, MOST), PEAK 41→33 (8: DESK, FIRM, FORM, FROM, GOWN, DUSK, DUNK, LOTS), VALLEY 58→46 (12: LENS, MELT, RELY, ROCK, THEM, URBAN, WRAP, MINT, MIST, PLOW, MAST, WHIP), DUET 42→38 (4: STEAL, ZEALOUS, KNEAD, GLEAN), CLUSTER 41→36 (5: OSTRICH, LYRICS, RUGBY, MERCHANT, LIGHTS), SANDWICH 9→8 (1: MOMENT), BRIDGE 31→29 (2: LICENSE, LADLE), STUMBLE 62→61 (1: MODEST), DIP 48→47 (1: LARGE), QUAD 8→6 (2: LECTURE, AFTERMATH), TROUGH 35→26 (9: GARDEN, MARKET, SPIRAL, SHOVEL, MAGNET, SIGNAL, SPINEL, SNORKEL, MEDALIST), CREST 17→15 (2: GOVERN, ABOLISH), RAVINE 13→10 (3: LEXIFORGE, HARMONICA, VIBRATO). No leavers elsewhere. TAIL+DOUBLE-only shrank 6→4 (SNOWBALL, SNOWFALL left — both are BOUND words; MADNESS left that list in v41, not here).
- Total changes v41→v42 (all from the 4 new words): PEAK 448→449 (LOTUS), WAVE 1,191→1,192 (VIREO), WEAVE 902→903 (LOTUS), DUET 880→881 (VIREO), CLUSTER 663→664 (MUSKRAT), TROUGH 531→533 (VIREO, SERVAL), RANGE 224→225 (MUSKRAT). New-word census: LOTUS is PEAK+WEAVE+BOUND, VIREO is WAVE+DUET+TROUGH+BOUND, SERVAL is TROUGH+BOUND, MUSKRAT is CLUSTER+RANGE+BOUND.

## Changed scores (all engine-replayed, seed 7, play-test conditions)

- BOUND singles: NUTMEG 29 [LINK BOUND], ROSEMARY 51 [LINK BOUND], ANGELFISH 68 [LINK BOUND], GOLDEN 26 [LINK BOUND].
- BOUND alley: ANGELFISH 68 → HYDRA 143 → AFTERMATH 157, total 368, 3 bounds, bound-alley badge granted. HYDRA is LINK+WAVE+CLUSTER+CREST+BOUND; AFTERMATH is LINK+QUAD+BOUND; only ANGELFISH is bare.
- Stacking: LATE 23→35 [LINK WAVE WEAVE DIP BOUND], LACE total 49→73 [LINK VALLEY WEAVE BOUND], LAKE total 105→157 [LINK WAVE WEAVE DIP BOUND], LANE total 135→202 [LINK WAVE WEAVE DIP BOUND], GREEN 33→49 [LINK DOUBLE UNISON STUMBLE BOUND].
- TAIL alley: FULL 51 → LULL 159 → LESS 42, total 252 (was 51/159/28, total 238). LESS is LINK+DOUBLE+VALLEY+TAIL+BOUND.
- RAVINE alley: LEXIFORGE 103→154, total 200→251. LEXIFORGE is RAVINE+BOUND.
- Masters changed: LECTURE 549→573 [MASTER THEME LINK QUAD BOUND].
- New masters: NUTMEG 544, ROSEMARY 577, ANGELFISH 603, GOLDEN 539.
- Must-not-regress (all verified identical): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 207, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, THREAT 654, TRYST 355, SAUCE 69, WORDSMITH fresh forge 577, CIVIC master 1300, CLOCK master 586, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, FACETIOUS 202 / master 803, SPRING 66 / master 566, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615, FOOTBALL 216 (single) / master 824, FULL 51 / master 576, JUMP master 631, TEN 23, LETTER 37, STUDY total 104, TRAIN alley 59, TROUGH alley 181, CREST alley 151, TENANT chain 385, TON/NOT 43. (TAIL alley: v41 total 238 → v42 total 252, see above.)
- Neutral-setup controls (v42 engine vs BOUND-disabled copy, anchor = last letter, no theme): COOKIE 110, COFFEE 193, COMMITTEE 180, QUEUE 138, TEARDROP 97, SUCCESS 501, FOOTBALL 144, ACCESS 61, LEVEL 533, MADAM 666, THREAT 297, TRYST 355, SAUCE 31, WORDSMITH 51 — all identical. (Neutral values are NOT play-test absolutes; play-test absolutes were verified separately by the browser play-test.)
- **Correction to v41's VERIFICATION.md (verified against the v41 engine): its neutral list says "FOOTBALL 96" — that is wrong. The v41 engine's neutral FOOTBALL is 144 (96 is the no-STRIDE value, i.e. the STRIDE-disabled copy's score).** The v42 neutral list above carries the correct 144.

## Levers

- Shared `slopeScan()` in `game/src/detectors.js` (see "What changed"): RAVINE / RANGE / CREST / TROUGH shared one direction-change loop instead of four copies. Deep-compare verified — all 11 slope detectors byte-identical on all 4,596 shared words vs v41. detectors.js 13,758 → 13,589 B net.
- No other lever was needed. The dossier landed at 163,495 B (345 B headroom) with no cut notice and all 12 game files' heads AND tails present in the dossier text.

## End screen

- LEVEL 176, Score 1145, 44 staged badges (counted from the list, not claimed; 0 BOUND — the staged list is the frozen historical list, same as v41's 0 STRIDE).
- Staged stats: Bounds 0; Strides 3 (NIGHT, LETTER, TEN — engine-audited); Troughs 3 (MADAM, TRYST, TENANT); Vaults / Crests / Ravines / Ranges 0.
- Stat lines, 15px Arial for lines 2–3 (16px in v41) centered at 640 (measured in the browser with canvas measureText):
  - A (Theme): staged 1007.8px / two-digit 1116.3px — margin 81.9px/side (was 1075.0/1190.7 at 16px in v41).
  - B (Bookends): staged 1003.2px / two-digit 1120.0px — margin 80.0px/side (was 1070.1/1194.7 at 16px in v41).
  - C (Fuses): staged 1076.8px / two-digit 1201.9px — margin 39.0px/side (was 1066.8/1191.3 at 16px in v41 — gained "· Bounds 0", now the worst line).
  - Score line: staged 104.5px; Words-forged line: staged 547.6px / two-digit 558.7px (both 20px, trivial).
- All lines fit at double-digit counters with margin. No re-balance needed — but the worst margin (39.0px/side on line C) is thinner than v41's 42.6px; the next mechanic will likely need a re-balance or a shorter line.

## How-to and screenshots

- How-to: 56 lines (was 55), step 10.0 (unchanged). BOUND bullet added ("a word whose first and last letters are exactly seven steps apart in the alphabet (NUTMEG, ROSEMARY, ANGELFISH) pays ×1.5; the ends bound seven letters"); scoring line now ends "…a STRIDE pays ×1.5; a BOUND pays ×1.5; LINKs in a row…". All 56 lines fit (eyeballed in the re-shot screenshot; the last text line sits just above the chain tiles).
- Screenshots (all < 256 KiB): 1-cover.jpg 107,349 B, 2-howto.jpg 250,702 B, 3-molten.jpg 115,264 B, 4-end.jpg 164,240 B.
- Level-select: 176 cards, all visible; last row (171 Toucan, 172 Nutmeg, 173 Rosemary, 174 Angelfish, 175 Golden, 176 Grand Forge) bottoms at 723, 13px clear of the BACK button (verified by reading the re-shot screenshot + the zoomed bottom crop).
- Cover: TENANT 565 pts, all 7 tags visible (LOOP! · NEST! · FUSE! · BOOKEND! · SANDWICH! · QUAD! · TROUGH!); chain panel shows LATE "LINK WAVE WEAVE DIP BOUND" (new BOUND tag) and NIGHT "LINK VALLEY CLUSTER STRIDE"; "Badges 0 / 100".

## Verification runs

- **Play-test: 985/985 ALL PASS** (run 2, on the final code; 958 v41 checks + 27 new: 8 new-level checks, 2 BOUND singles + bound count + bound-smith badge, ROSEMARY/ANGELFISH/GOLDEN singles, 3 alley scores + bound count + bound-alley badge, 8 master checks). Exit 0, no console/page/request errors. Daily master HAMMER, dailyBest 535.
  - Run 1: 977 PASS, 8 FAIL — all 8 were real BOUND gains, each re-derived via node replay under the play-test's exact conditions before updating the check: LATE 23→35, LACE total 49→73, LAKE total 105→157, LANE total 135→202, GREEN 33→49, TAIL alley LESS total 238→252, LECTURE master 549→573, RAVINE alley LEXIFORGE total 200→251.
  - Run 2: 985/985 ALL PASS.
- **Soak: PASS** — score 356, forged 6, chain 6, redraws 0, no errors.
- **Determinism: PASS** — three main.ts runs on the final code produce byte-identical dossier.json (sha256 684ea4a992eaa1e2ec5042c691dd201b157c1e706e8b83c32c8bc99ac2d80098). (An earlier set of runs hashed 6a66537b… — that was before the screenshots were re-shot; the dossier.json embeds screenshot metadata, so re-shooting changed the file hash while the dossier text stayed 163,495 B.)
- **Fresh-dir: exit 0** — dossier 163,495 B, same as in-place.
- **Dossier: 163,495 / 163,840 B (345 B headroom, bytes via Buffer.byteLength).** All 12 game files' heads AND tails present in the dossier text (index.html + 11 files in game/src/). No cut notice.

## Count audit (README / VERIFICATION cross-checks)

- EDGE paragraph now says "ten ways a word's edges can relate" (was "nine ways" in v41 — BOUND is the 10th: BOOKEND + TAIL + SANDWICH + positional 0–7 = 3 + 7). The five positional-family paragraphs (GAP / SPAN / LEAP / VAULT / STRIDE) say "the eight ways" (positional family diff 0–7 = 8 — correct, do NOT change to nine). All verified by reading the README lines.
- CANVAS 554→581 fix (found by the v40 bundle agent, fixed in v41): CANVAS master is 581, engine-verified against the v42 engine — unchanged. ALWAYS 588, CLOCK 586, CONCERT 559 engine-verified against the v42 engine — all unchanged. The other "554" in the README is VENTURE's master score — correct, left alone.
- README census figures re-derived from the v42 engine census (this file's table), not copied from v41: WEAVE 903, DUET 881, CLUSTER 664, TROUGH 533 / 26 bare, RANGE 225, EDGE 403, GAP 415, STUMBLE 488, BOOKEND 228 / 43 palindromes / 185 non-palindromes, TAIL 193, BRIDGE bare 29, STUMBLE bare 61, DIP bare 47, QUAD bare 6, CREST bare 15, RAVINE bare 10, TAIL+DOUBLE-only 4 (COMPASS, DISPELL, BADNESS, GLADNESS).
- README bounty link is a real Markdown link (`See [the bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).`) — verified, never revert to plain text.
- FOOTBALL neutral-value correction (see Changed scores): v41's VERIFICATION.md "FOOTBALL 96" is wrong; the v41 engine's neutral FOOTBALL is 144.

## Bugs found + fixed

1. **Level-select grid overflow at 176 levels (REAL, found by geometry check before running).** At v40 geometry (y0 98, card 36) the 18th row would bottom at 763, 27px under the BACK button — the last row (171–176) would be hidden. Fixed in `game/src/render.js`: title 66→62, subtitle 92→88, y0 98→94, card 36→34; last row now bottoms at 723, 13px clear. Verified by eyeballing the re-shot level-select screenshot (all 176 cards visible, last row clear of BACK).
2. **Tooling paths pointed at v41 (found by the first builder, fixed before running).** `devtools/shots.cjs` ROOT and `devtools/soak.cjs` words.js path still pointed at the v41 dir; `devtools/levelselect.cjs` comment still said "168-level". All fixed to v42 / "176-level".
3. **Stale dossier.json in out/ (found by the heads-and-tails check).** The out/dossier.json on disk was generated before the render.js grid edit, so render.js's new content diverged from it (head and tail matched, full content did not). Regenerated with the current code — all 12 files now fully present, sha256 matches the determinism runs.
4. **Audit-script tag lists were wrong (found by engine cross-check, audit only — no game code affected).** The first builder's audit script reported HYDRA as WAVE+WEAVE+QUINTET+DUET+BOUND and AFTERMATH as DOUBLE+QUAD+BOUND. The engine's `intrinsicTags` says HYDRA is WAVE+CLUSTER+CREST+BOUND and AFTERMATH is QUAD+BOUND (DOUBLE needs an *adjacent* doubled letter — AFTERMATH's repeats are separated; HYDRA has one vowel, so it can never be a QUINTET). All tag claims in this file come from the engine's `intrinsicTags`, not from the audit script. The audit script's counts (census totals, bare lists, forge diff) were re-verified independently and are correct.
5. **Stale server on port 8081 (recurring).** A python http.server from an earlier session held 8081; killed by PID (not `pkill -f`, which SIGTERMs the exec shell itself — v41 lesson). Fresh server started, curl-verified "176 themed levels" + BOUND_MULTIPLIER before the play-test.
6. **README bare-list audit (found by engine audit, fixed in README only).** PEAK bare 41→33, VALLEY bare 58→46, DUET bare 42→38, CLUSTER bare 41→36, SANDWICH bare 9→8, BRIDGE bare 31→29, STUMBLE bare 62→61, DIP bare 48→47, QUAD bare 8→6, TROUGH bare 35→26, CREST bare 17→15, RAVINE bare 13→10, TAIL+DOUBLE-only 6→4 (SNOWBALL, SNOWFALL left). All leavers engine-verified as BOUND words.

## Known issues / exposures

- **How-to leading (pre-existing, NOT a v42 regression).** 13px text on a 10.0px step means descenders occasionally touch the next line's caps on zoom. A real fix needs a layout change and is deferred to a later version. The text remains readable and the play-test passes.
- **TWIN-section intro comment still says COFFEE 193 (pre-existing, stale since v25).** Play-test 289 is authoritative; left as-is.
- **INTERNAL is not a theme word in its own level** (the 'internal' theme does not contain 'internal') — pre-existing quirk; its master score 571 comes from LINK only.
- **How-to screenshot 250,702 B** — only 11,442 B under the 256 KiB cap; the next mechanic's bullet will need a quality check (lower quality in shots.json if needed).
- **Dossier headroom 345 B** — the next mechanic will need another compression lever first.
- **End-screen line C margin 39.0px/side at double-digit counters** — fits, but thinner than v41's 42.6px; the next mechanic will likely need a re-balance or a shorter line.
- **README bounty link** is a real Markdown link (`See [the bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).`) — verified, never revert to plain text.
- **Session IDs for the bundle brief (standing correction):** v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf (no hyphen in the last segment) and v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (trailing "a"). The v39/v40/v41 usage files already carry the real IDs; use the real IDs in any future session list.

## Files

- `~/workspace/more-bounties/word-game-20261204-v42/` — game, devtools (playtest.cjs, shots.cjs, soak.cjs, levelselect.cjs), README.md, VERIFICATION.md (this file).
- Screenshots in `screenshots/` (4 files, max 4). Level-select capture in `devtools/level-select.jpg`.
- Session: 8957901f-68b3-4253-bc67-bec9f74131b5.
