# LEXIFORGE v40 — Verification

## What changed

- **New mechanic: RANGE (×1.5, stacks, intrinsic).** A word whose letters rise, fall, rise, fall, then rise again — exactly 4 direction changes, first an ascent, no flat step (ANCIENT, ANIMAL, APOLOGY, AUGUST). Rise-first twin of RAVINE; completes the four-change pair (RAVINE falls first, RANGE rises first) and the ten-member slope family STAIR / SLIDE / PEAK / VALLEY / WAVE / STUMBLE / TROUGH / CREST / RAVINE / RANGE.
- **Dictionary 4,592 words (+4):** EPISODE, OVERLAP, ADVISOR, EQUATOR — appended at the end of the literal, verified missing first, real English, ≤9 letters.
- **Campaign 168 levels (+4):** Chapter / Gravity / Discover / Produce (masters CHAPTER 576, GRAVITY 576, DISCOVER 583, PRODUCE 565 — each THEME+LINK+RANGE+500, engine-replayed). Grand Forge = level 168 / index 167. 168 unique masters of 168, 168 unique level names, all masters in the dictionary.
- **Badges 96 (+2):** range-smith, range-alley.
- **Daily Forge masters 264 (+8 bare RANGE).** Daily master 2026-12-04: NIGHT (doy 338 % 264 = 74; was RIVER at 338 % 256 = 82), dailyBest 539 ([MASTER LINK VALLEY CLUSTER], engine-replayed and play-test-confirmed).
- **Compression lever first:** THEMES as fixed-width 3-char zero-padded base-36 tokens with no separators (decoder `s.split(' ')` → `s.match(/.../g)`). All 163 themes deep-compare verified byte-identical after conversion; dossier 163,690 → 159,959 B before the RANGE work (3,731 B net). Final dossier 162,207 / 163,840 B (1,633 B headroom, bytes).

## Census (engine-counted, v40 dictionary)

| mechanic | v40 total | v40 bare | v39 total | v39 bare |
|---|---|---|---|---|
| DOUBLE | 838 | 52 | 838 | 52 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 46 | 150 | 46 |
| SLIDE | 95 | 20 | 95 | 20 |
| PEAK | 448 | 48 | 448 | 48 |
| VALLEY | 648 | 68 | 648 | 68 |
| WAVE | 1,189 | 9 | 1,189 | 27 |
| WEAVE | 900 | 16 | 899 | 20 |
| DUET | 880 | 47 | 879 | 58 |
| UNISON | 288 | 0 | 288 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 662 | 45 | 662 | 55 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 227 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 438 | 9 | 438 | 20 |
| EDGE | 403 | 8 | 402 | 10 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 497 | 32 | 497 | 38 |
| TRIO | 360 | 7 | 360 | 8 |
| STUMBLE | 488 | 64 | 488 | 64 |
| DIP | 397 | 48 | 397 | 48 |
| QUAD | 210 | 8 | 210 | 12 |
| SPAN | 289 | 5 | 289 | 7 |
| LEAP | 319 | 8 | 319 | 10 |
| VAULT | 272 | 7 | 272 | 9 |
| TROUGH | 530 | 38 | 530 | 38 |
| CREST | 380 | 20 | 380 | 20 |
| RAVINE | 214 | 14 | 214 | 14 |
| RANGE | 224 | 16 | — | — |

- BOOKEND 228 / 43 palindromes / 185 non-palindromes. TAIL 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1).
- RANGE by length: 6:68, 7:91, 8:49, 9:16. Overlaps (RANGE ∩ tag): WAVE 68, DUET 61, CLUSTER 54, SANDWICH 46, BRIDGE 46, TRIO 36, EDGE 23, WEAVE 15, QUAD 14, LEAP 12, GAP 11, VAULT 8, BOOKEND 7, SPAN 7, CHOIR 4, DRY 2; zero with STAIR/SLIDE/PEAK/VALLEY/STUMBLE/DIP/TROUGH/CREST/RAVINE/MIRROR/DOUBLE/UNISON/TWIN/QUINTET/TAIL.
- Full-dictionary forge diff (v40 engine vs a RANGE-disabled copy): **exactly 224 words changed scores** — the RANGE set, no other word changed.
- Bare-list leavers v39→v40 (words that gained RANGE and left a bare list): WAVE 27→9 (18: BUCKET BUDGET COLUMN DEBRIS ETHICS FLAVOR HOCKEY INJURY PRINCE SURVEY SUBWAY RUNWAY FROZEN HUNTER BIGTOP DUSTER DRAPES PRANCE), WEAVE 20→16 (4: DEPOSIT DECIMAL JUPITER JUNIPER), DUET 58→47 (12: CURTAIN EXHAUST QUALITY AEROBICS GLACIER SUNBEAM DISCOUNT COASTER CHAMOIS BOREALIS CONQUEST EQUATOR — EQUATOR is a new word), CLUSTER 55→45 (10: COMPLEX CRYSTAL DOLPHIN BUTCHER LOBSTER FLAGSHIP LUNCHBOX ALFREDO DRAGONFLY CYLINDER), SANDWICH 20→9 (11: APOLOGY CONSIST DISASTER ELEGANT ELEMENT ELEPHANT EXHIBIT CUCUMBER EYEBROW ANATOMY ETERNAL), EDGE 10→8 (3: DISTANCE SUBJECT OVERLAP — OVERLAP is a new word), BRIDGE 38→32 (6: CHICKEN CONTENT CONTEST CRICKET BLENDER CROCHET), TRIO 8→7 (1: DELIVERY), QUAD 12→8 (4: BROTHER CONDUCT DORMITORY DIRECTOR), SPAN 7→5 (2: PROBLEM ORBITAL), LEAP 10→8 (2: HOSPITAL PREDICT), VAULT 9→7 (2: JUSTICE OVERCAST). No leavers elsewhere.
- DUET bare reconciliation: 58 (v39) + 1 (EQUATOR, new word, bare DUET) − 12 leavers = 47. EDGE bare: 10 + 1 (OVERLAP) − 3 = 8.

## Changed scores (all engine-replayed, seed 7, play-test conditions)

- RANGE singles: ADVISOR 40 [LINK RANGE], CHAPTER 50 [LINK RANGE].
- RANGE alley: ADVISOR 40 → DISCOVERY 56 → BLUSTERY 41, total 137, 3 ranges, range-alley badge granted.
- Stacking: EPISODE 162 [LOOP WEAVE BOOKEND RANGE], OVERLAP 43 [EDGE RANGE], EQUATOR 58 [DUET RANGE].
- Masters changed: INTERNAL 547→571 [MASTER LINK TRIO SPAN RANGE — NOT a theme word in its own level; the 'internal' theme does not contain 'internal', a pre-existing quirk], HOSPITAL 577→615 [MASTER THEME LINK LEAP RANGE].
- New masters: CHAPTER 576, GRAVITY 576, DISCOVER 583, PRODUCE 565.
- Must-not-regress (all verified identical): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 207, TEARDROP 175, SUCCESS 501, FOOTBALL 144, ACCESS 92, LEVEL 533, MADAM 666, THREAT 654, TRYST 355, SAUCE 69, WORDSMITH fresh forge 577, CIVIC master 1300, CLOCK master 586, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, FACETIOUS 202 / master 803, SPRING 66 / master 566, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613.
- Neutral-setup controls (v39 vs v40, no theme/anchor): COOKIE 110, COFFEE 193, COMMITTEE 180, QUEUE 138, TEARDROP 97, SUCCESS 501, FOOTBALL 96, ACCESS 61, LEVEL 533, MADAM 666, THREAT 297, TRYST 355, SAUCE 31, WORDSMITH 51 — all identical. (Neutral values are NOT play-test absolutes; play-test absolutes were verified separately by the browser play-test.)

## Levers

- THEMES fixed-width 3-char base-36, no separators: `convert-themes-fixed3.mjs` encoded all 163 themes; `verify-themes-fixed3.mjs` decoded and deep-compared every theme byte-identical against the pre-conversion words.js. Dossier 163,690 → 159,959 B. No other lever needed; RANGE work then grew it to 162,207 B.

## End screen

- LEVEL 168, Score 1145, 44 staged badges (counted from the list, not claimed).
- Staged stats: Ranges 0 — the staged chain holds no RANGE word (engine-audited).
- Stat lines, 16px Arial centered at 640 (measured in the browser with canvas measureText):
  - A: staged 1075.0px / two-digit 1190.7px — margin 44.6px/side.
  - B: staged 1070.1px / two-digit 1194.7px — margin 42.6px/side (worst; v39 was 42.7 — unchanged).
  - C: staged 989.4px / two-digit 1105.1px — margin 87.5px/side.
- All three lines fit at double-digit counters with margin. No re-balance needed: line A gained "· Ranges" (+~82px staged, +~92px two-digit) but line B remains the worst and is unchanged from v39.

## How-to and screenshots

- How-to: 54 lines (was 53), step 10.4→10.2, last baseline 678.6, tile row at 690 (11.4px gap). RANGE bullet added; scoring line now ends "…a RAVINE pays ×1.5; a RANGE pays ×1.5; LINKs in a row…".
- Screenshots (all < 256 KiB): 1-cover.jpg 106,076 B, 2-howto.jpg 244,369 B, 3-molten.jpg 114,903 B, 4-end.jpg 167,097 B.
- Level-select: 168 cards, all visible. See "Bugs found + fixed" — the 17-row grid overflowed the BACK button before the fix.

## Verification runs

- **Play-test: 933/933 ALL PASS** (run 3, on the final code; 908 v39 checks + 25 new: 8 new-level checks, 2 RANGE singles + range count + range-smith badge, 3 alley scores + range count + range-alley badge, 8 master checks). Exit 0, no console/page/request errors. Daily master NIGHT, dailyBest 539.
  - Run 1: 931 PASS, 2 FAIL — INTERNAL master 547→571 and HOSPITAL master 577→615, both real RANGE gains (re-derived via node replay under the play-test's exact conditions before updating the checks). Run 2: 933/933. Run 3 (after the level-select fix): 933/933.
- **Soak: PASS** — score 309, forged 6, chain 6, redraws 0, no errors.
- **Determinism: PASS** — two main.ts runs produce byte-identical dossier.json (sha256 b30890f7…).
- **Fresh-dir: exit 0** — dossier 162,207 B, same as in-place.
- **Dossier: 162,207 / 163,840 B (1,633 B headroom, bytes via Buffer.byteLength).** All 12 game files' heads AND tails present in the dossier text (index.html + 11 files in game/src/).

## Bugs found + fixed

1. **Level-select 17-row overflow (REAL, found by eyeballing the level-select screenshot after the play-test passed — the play-test does not check pixel positions).** At 168 levels the grid has 17 rows; v39's layout (y0 100, card 38, gapY 1) put the last row at 724–762, overlapping the BACK button (736–780) by 26px — the last row's "Not played yet" lines were hidden behind BACK. Fixed in render.js: y0 100→98, card 38→36, text offsets 8/14/21/28/34 → 8/13/19/25/31. Last row now bottoms at 726, 10px above BACK; all 168 cards fully visible (verified by re-shooting and reading the screenshot).
2. **Stale title-menu string (pre-existing since v36).** The title screen's CAMPAIGN menu item hardcoded "152 themed levels" (config.js MODES desc already said 168). Fixed to "168 themed levels". The v36 builder updated config.js but missed this hardcoded string; v37–v39 inherited it.
3. **Play-test comment staleness (pre-existing since v35).** The LEAP masters comment said "ACTIVE 554" while the check (correctly) expected 581. Fixed the comment to 581.
4. **Census lowercase trap (recurring).** The first census run fed the lowercase dictionary to the detectors and wrongly reported DRY/CLUSTER overlaps of 220. Fixed by uppercasing first; the true RANGE overlaps are in the census table above.
5. **Bare-list calc for an unimplemented candidate.** Passing the candidate's own tag name to the bare filter gives 0 because it is not in intrinsicTags yet; bare = zero other intrinsic tags. True RANGE bare on the v39 dict is 15, on the v40 dict 16 (ADVISOR).
6. **Theme builder misses.** First theme drafts contained 10 words missing from the dictionary (words, lines, prose, preface, epilogue, newton, weight, ascent, descent, velocity, momentum, observatory, uncover) — the builder throws on the first miss; all were replaced with in-dict words (word, tale, myth, poem, sonnet; galaxy, nebula, aurora, cosmos, crater, eclipse, dawn; detect).
7. **Stale server (recurring).** The service restarted mid-shots, killing the server on 8081; the end shot was still the v39 file. Restarted the server, curl-verified RANGE_MULTIPLIER + "168 themed levels" before re-shooting.

## Known issues / exposures

- **How-to leading (pre-existing, NOT a v40 regression).** 13px/12px text on a 10.2px step (10.4px in v39) means descenders occasionally touch the next line's caps (visible on zoom: e.g. the 'g' in "forge" brushes the line below). The 0.2px step shrink from v39 is invisible; a real fix needs a layout change (smaller fonts or a second page) and is deferred to a later version. The text remains readable and the play-test passes.
- **TWIN-section intro comment still says COFFEE 193 (pre-existing, stale since v25).** Play-test 289 is authoritative; left as-is.
- **INTERNAL is not a theme word in its own level** (the 'internal' theme does not contain 'internal') — pre-existing quirk, documented in the changed-scores section; its master score 571 comes from LINK only.
- **How-to screenshot 244,369 B** — 17.8 KiB under the 256 KiB cap; the next mechanic's bullet will need a quality check.
- **Dossier headroom 1,633 B** — the next mechanic will need another compression lever first.
- **README bounty link** is a real Markdown link (`See [the bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).`) — verified, never revert to plain text.

## Files

- `~/workspace/more-bounties/word-game-20261204-v40/` — game, devtools (playtest.cjs, shots.cjs, soak.cjs, levelselect.cjs), README.md, VERIFICATION.md (this file).
- Screenshots in `screenshots/` (4 files, max 4). Level-select capture in `devtools/level-select.jpg`.
- Session: c05b1a1a-d729-49f9-ad00-cf524ebb5fde.
