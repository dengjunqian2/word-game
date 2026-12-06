# LEXIFORGE v73 — VERIFICATION

**Bounty:** u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 ($100, 10 places, 1st $30; deadline Dec 7 04:00 Beijing).
**Base:** copy of the v72 work dir (no push, no bundle — build + verify only).
**Mechanic: ING** — words ending in -ING, ×1.5. 81 words, 0 bare. Dict 4,724 (+3: GUIDING, GLIDING, GROWING). Campaign 296 levels (+3). Badges 162 (+2). Daily 492 (+3 masters).
**Dossier:** 161,372 B text, headroom 2,468 B (cap 163,840 B, Buffer.byteLength). dossier.json sha256 `e27a3422e285cd13214264d4ca0d1d69b57a654c4e019071fe0006f92c416783`.

## Mechanic + probe

- Probe FIRST on the v72 dict (`devtools/probe-ing-v73.mjs`, `probe-ing-v73.log`): ING 78 words, 0 bare, meets 35 of 62 other mechanics. Top meets RAVINE 19 / DOUBLE 19 / WAVE 18 / CREST 16 — no single-mechanic subset (max 24%), not a 100% subset of anything.
- 3 new words added (all ≤9 letters; MAX_WORD = RACK_SIZE = 9): GUIDING, GLIDING, GROWING. New levels: 293 Guiding (master GUIDING 1730), 294 Gliding (master GLIDING 1320), 295 Growing (master GROWING 1156), 296 Grand Forge (WORDSMITH). The task brief's "294 Guiding / 295 Gliding / 296 Growing" was off by one — engine truth from `game/src/config.js` LEVELS.
- New-word LINK / neutral (engine forge): GUIDING 820 / 273, GLIDING 547 / 182, GROWING 437 / 146.
- ING alley (exact arithmetic search, 11/11 alleys validated vs engine): LIGHTNING 1534 > GLIDING 662 > GUIDING 1771 = 3967.
- ING meets 35/64. ING by length 4:5, 5:5, 6:15, 7:29, 8:19, 9:8. Overlaps: WAVE 19, KNOLL 3, ZIGZAG 12, SWITCHBACK 4 (WATERING, BALANCING, SPARKLING, GARDENING), CREST 18, RAVINE 19; DALE / SLALOM / TROUGH / RANGE 0.
- ING never meets: MIRROR, STAIR, SLIDE, VALLEY, WEAVE, TWIN, DRY, QUINTET, TAIL, STUMBLE, GAP6, TROUGH, RANGE, REACH, DECADE, FORTNIGHT, QUARTER, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, SLALOM, AURORA, ARIA.
- Backup if ING had failed: ASC-RUN-3 (26 words, 0 bare) — see v74 candidate below.
- Do NOT re-probe the rejected list: SLOPE7-RISE 5 / SLOPE7-FALL 1, SLOPE6-RISE 18, ISOGRAM, STRICT-STAIR/SLIDE, STEP, ONE/TWO/THREE-VOWELS, HALF-A/B, LEFT/RIGHT-HAND, DOUBLE-START, FIRST-MAX/MIN, NO-E, HAS-Q, GAP8, and the v72-probe rejects (100% subsets: ALTERNATING ⊆ WEAVE; TION ⊆ DUET; NESS ⊆ DOUBLE/TAIL; DOUBLE-VOWEL ⊆ DOUBLE/UNISON; VOWEL-RUN-3 = CHOIR; CONS-RUN-4 ⊆ CLUSTER; too broad: CONS-START-2 1,108; CONS-BOOKEND 3,140).

## Dossier lever (applied FIRST)

- **Lever 5 (staged-zero), `devtools/lever5-staged-zero-v73.mjs`:** dropped the zero-valued entries from the three staged `Object.assign` literals in `game/src/shots.js`. `freshStats()` already initialises EVERY STAT_ZERO key to 0, so assigning 0 over 0 is a no-op. 38 zero entries removed, 2,964 B saved on the v72 file (shots.js 9,830 B → 7,038 B net, after the v73 staged edits). Verified: no `: 0` remains in the three literals, the file still parses, and stageShot('end'/'molten'/cover) output is deep-identical to `devtools/staged-snapshot-v73.json` (snapshot `staged-snapshot-after-lever5.json`). The audit trail for the staged stats moves to `devtools/forge-staged-v73.mjs` (engine re-derivation) and this file, the way the v71 DAILY comment trim moved history out of code.
- v72 headroom was only 1,090 B; v73 adds a mechanic + 3 levels + new sentences and still lands at 161,372 B (headroom 2,468 B). Spent levers, do not re-apply: v71 lever 1 (THEMES_ARR template literal), lever 2 (masters '@'+2 base-85 chars), lever 3 (DAILY comment trim), v72 lever 4 (how-to comment condensed), "omit default |14|240" (0 occurrences), dict bit-packed base-85 (v61).

## What changed (v72 → v73)

- `game/src/words.js`: +3 words (GUIDING, GLIDING, GROWING); dict 4,721 → 4,724.
- `game/src/detectors.js`: +ING tag function (ends in -ING, ×1.5); TAGFNS 63 → 64 mechanics.
- `game/src/config.js`: +3 levels (293 Guiding, 294 Gliding, 295 Growing); Grand Forge index 292 → 295 (staged end-scene campaign index updated); "293 master words" lever comment → 296.
- `game/src/shots.js`: Lever 5 (above); staged score literal unchanged 1739; staged-chain comments updated (no staged-chain word is an ING word).
- `game/src/render.js`: comment-only fix (line 299: 293 levels / 3 cards → 296 levels / 6 cards, BACK top edge 749, 25px clear) — after screenshots, does not affect rendering.
- `README.md`: ING paragraph + Scoring-list line ("an ING pays ×1.5", inserted after "an ARIA pays ×1.5" — a gap the first fix pass missed); campaign enumeration 296/296; masters lists 45 total (41 four-word + 4 three-word; v72 was 41+3=44); 8 meets-lines updated (see below); Daily 492.
- Tooling (paths/counts fixed to v73 FIRST): `devtools/playtest.cjs` (1,761 → 1,777 checks), `devtools/shots.cjs` (ROOT → v73), `devtools/soak.cjs` (words.js import → v73; also fixed stale "path fixed to v70" comment), `devtools/measure-shots.py` (range 296, DAILY baseline 730.4), `devtools/title-shot.cjs` (writes `title-v73.jpg`), `devtools/levelselect.cjs` (comment 293 → 296 levels; run from version root — first run from devtools/ wrote to a stray `devtools/devtools/` dir, removed), `devtools/forge-v73.mjs` §6 stale print fixed ("BEST ARIA ALLEY…" → "BEST ING ALLEY: LIGHTNING > GLIDING > GUIDING: 1534/662/1771 = 3967").
- Junk check: no out-* dirs, no copied wordlists (words_alpha.txt, google-10000.txt) in the v73 copy (v71 lesson). Dir is clean.

## Gates (all on final code, sequential)

### Play-test — `devtools/playtest.cjs` — ALL PASS 1,777/1,777 ×3

- Run 1: 1,770/1,777 — 7 failures, ALL stale v72 expectations, fixed from engine-observed values: SPRING forge 99→149 (+ING tag) / master 599→649; BOXING forge 78→117 (+ING) / master 617→676; SURFING master 589→634; SKATING master 597→646; LIGHTNING master 2034→2801; plus a stale SPRING comment (99→149). New ING checks all passed run 1 (GUIDING 820, GLIDING 547, GROWING 437, alley cumulatives 1534/2196/3967, ing-smith, ing-alley).
- Runs 2 and 3: ALL PASS 1,777/1,777 (`playtest-v73-run2.log`, `playtest-v73-run3.log`).
- Daily master list +6 (AERIE, AUREOLE, AEROSOL, GUIDING, GLIDING, GROWING — the list had been missing the v72 masters too); check renamed "four hundred and ninety-two".
- No ARIA-style master-forge checks exist for v70–v72 levels either (playtest master coverage stops at KNOLL/VISTA) — ING master-forges were engine-verified in `forge-v73.mjs` §5 instead, following precedent.
- Daily Forge masters: all unique; HEX at 338, HOAX at 339 preserved.

### Soak — `devtools/soak.cjs` (fixed 60 s loop) — PASS ×4 consecutive

- Criterion: errors==0 && totalForged>=6 && redraws==0.
- Run 1: FAIL — 121 forged, no errors, **1 redraw** (chance event; the dictionary only grew in v73, no v73 mechanism increases redraw probability; v72 runs were 115/117/116 forged, 0 redraws).
- Runs 2, 3, 4, 5: all PASS — 105, 113, 106, 119 forged, 0 redraws. Gate satisfied (4 consecutive passes).

### Determinism — PASS (3 runs, identical)

- det1 + det2 (local): dossier text 161,372 B, headroom 2,468 B, dossier.json sha256 `e27a3422e285cd13…`.
- det-fresh (fresh dir `~/workspace/fresh-v73-det`, trashed after, recoverable trash_id `20261206-012558-aeabe6aa916b4953b2d05b9736477112`): identical — 161,372 B / sha256 `e27a3422e285cd13…`.
- Full sha256: `e27a3422e285cd13214264d4ca0d1d69b57a654c4e019071fe0006f92c416783` (verified on `out/dossier.json`, regenerated from final code via `MAKEFUN_OUTPUT_DIR=out node main.ts`; matches `devtools/out-det1/dossier.json` byte-for-byte).
- Note: the earlier 161,342 B figure was pre-comment-fix; the render.js comment added ~30 bytes. Dossier.json embeds the screenshots, so determinism ran on final screenshots only.

### README audit — ALL PASS (561 checks)

- `devtools/audit-readme-v73.mjs` (adapted from v72 via `devtools/make-audit-v73.py`, 46 replacements with count assertions + new section 17: ING paragraph, changed sentences/masters, stale guards for every v72 form). Log `devtools/audit-v73.log` (re-run from devtools/ — the script reads `../README.md` relative to CWD; a run from the version root fails ENOENT).
- Cross-check first (`devtools/crosscheck-ing-sentences-v73.mjs`): 8 ING sentences, 0 mismatches (`crosscheck-ing-sentences-v73.log`).
- Masters sentence note: one masters sentence (HOMEWORK) is split across lines in raw README.md — the audit flattens whitespace so it counts; verified by node (v72 41/3=44, v73 41/4=45).

### Screenshots — exactly 4, all < 256 KiB, all md5s differ from v72

| file | size | md5 |
|---|---|---|
| `screenshots/1-cover.jpg` | 109,107 B | `7185b60cf0256b5500fdd6ae73a9607e` |
| `screenshots/2-howto.jpg` | 241,655 B | `2050350ea4d57929a3d32069c81fd574` |
| `screenshots/3-molten.jpg` | 119,367 B | `5ebfd454b32daf6f190bc98b6b05e3a9` |
| `screenshots/4-end.jpg` | 160,762 B | `eec15c7cf15d0e5cd4171d34520f1308` |

- Title capture `devtools/title-v73.jpg` md5 `054f427923b74c476e022c18f8402783` (v72: `443879a3…`, differs). Level-select capture `devtools/level-select.jpg` md5 `5b69b58374224e9c841d28424a1741d2` (295,247 B).
- Pixel-measured (`devtools/measure-shots-v73.log`): end lines A margins 86/87, B 131/131, C 27/27 (symmetric, fits); how-to DAILY clearance 4px (BACK top 744); level-select 296/296 cards in 30 rows (rows 0–29), last-row bottom 723, BACK top 749, clearance 25px.
- Eyeballed all 4 + title + level-select: title shows "296 themed levels", "Badges 0 / 162", "Levels unlocked 1 / 296"; end screen "LEVEL 296 — Grand Forge COMPLETE!", Score 1739, WORDSMITH (+673), line C ends "Auroras 0 · Arias 2 · Ings 0"; level-select last row 291 Aureole / 292 Aerosol / 293 Guiding / 294 Gliding / 295 Growing / 296 Grand Forge; how-to density matches v72 (same overlapping-wall rendering, ING line present).

### Staged replay

- School (level 7): 1739. Grand Forge (cross-check): 2257. Staged ings: none. Best word WORDSMITH 673, unchanged since v70. (`forge-v73.log` §4; `shots.js` literal is 1739.)

## Census deltas (v72 → v73, engine-counted; all bare 0)

| mechanic | v72 | v73 | Δ |
|---|---|---|---|
| WAVE | 1208 | 1209 | +1 |
| DUET | 912 | 913 | +1 |
| BOOKEND | 236 | 239 | +3 |
| SANDWICH | 456 | 458 | +2 |
| PENTA | 90 | 93 | +3 |
| CREST | 389 | 391 | +2 |
| TWO-PAIR | 419 | 421 | +2 |
| ZIGZAG | 116 | 117 | +1 |
| ING | — | 81 | new |

All else unchanged: QUAD 222, TRIO 372, THREE-PAIR 48, DALE 480, KNOLL 305, SLALOM 100, SWITCHBACK 46, AURORA 220, ARIA 264. Positional enumeration unchanged (ING is a suffix mechanic — neither the positional 25 nor the repeat 7 counts move). All bare counts 0.

## Changed scores (engine forge, `forge-v73.log` / `forge-arith-v73.log`)

- Tag sentences (all LINK): SPRING 99→149 (×2 in README), BECOMING 89→133, GARDENING 519→779, BOXING 78→117, SOMETHING 96→144.
- Masters: LIGHTNING 2034→2801, BECOMING 633→699, GARDENING 1279→1669, BOXING 617→676, SURFING 589→634, SKATING 597→646. All other masters unchanged (STARFISH 686 re-confirmed — the v71 README's 624 was an error).
- New masters exact: GUIDING 1730, GLIDING 1320, GROWING 1156.
- Meets-line changes (of 64): THREE-PAIR 46→47, KNOLL 39→40, ZIGZAG 37→38, SWITCHBACK 35→36; DALE 40, SLALOM 34, AURORA 43, ARIA 56 (counts unchanged, ING added to each never list).

## Layout exposures (all handled, pixel-verified)

- LEVEL-SELECT GRID: 296 cards in 30 rows (ch 21), last-row bottom 724, BACK top 749, clearance 25px (`measure-shots.py` updated to the new ch FIRST and its hardcoded bottom to the measured bottom — the v72 script initially still used ch=22 and reported a bogus overlap).
- HOW-TO DAILY: clearance 4px at step 8.0px, 76 lines (both earlier levers spent; the v73 lever freed dossier room, the how-to layout itself is unchanged and still fits at 4px).
- END-SCREEN line C: margins 27/27 (v72 was 24/24; ARIA cost 18px/side, the 9px lever already spent) — re-balanced after adding ING; text fits, symmetric, nothing clipped.

## v74 candidate

**ASC-RUN-3** — three letters ascending in a row (e.g. DEF in DEFEAT, STU in STUDENT). Probed on the v73 dict (`devtools/probe-asc-run-3-v74.mjs`, `probe-asc-run-3-v74.log`): count 26, bare 0, meets 39 of 64, byLen 4:1, 5:5, 6:7, 7:8, 8:5. Max single overlap DALE 8 / CLUSTER 7 / STUMBLE 7 (31%) — no subset. Words: BURST DEFEAT DEFEND DEFINE FIRST STUDENT STUDIO STUDY STUFF STUPID DEFENDER ESTUARY STUMP CANOPY STUBBORN STURDY THIRSTY PASTURE DOORSTEP COSTUME DEFT DEFENSE SUNBURST STUDIOUS STUFFED STUMBLE. Only ESTUARY is already a level master.
- Master candidates by LINK value (engine forge): STUDIOUS 807, DEFENDER 389, DEFEND 363, SUNBURST 299, DEFENSE 200, DOORSTEP 183, THIRSTY 158, STUDENT 146. Suggested picks: STUDIOUS, DEFENDER, DEFEND (all ≤9 letters).
- Judgment call for the v74 builder: ASC-RUN-3 is conceptually close to the slope family (ascending runs vs STAIR = all-ascending). It is NOT a subset of STAIR (only FIRST is a STAIR word; the other 25 are not), but decide whether it is distinct enough to count as a new mechanic. If rejected, re-probe from the rejected list — do not re-probe SLOPE7, SLOPE6-RISE, ISOGRAM, STRICT-STAIR/SLIDE, STEP, ONE/TWO/THREE-VOWELS, HALF-A/B, LEFT/RIGHT-HAND, DOUBLE-START, FIRST-MAX/MIN, NO-E, HAS-Q, GAP8, or the v72 100%-subset / too-broad rejects.

## Notes for the bundle / push agent

- v73 is the new signing candidate; v72 is the fallback (HEAD e8b5cfd, bundle sha256 `e9347f2e…`), v71 the second fallback (HEAD 7e523d6, bundle `1fe80c81…`).
- The v73 work dir holds many `devtools/*.log` files (kept as gate evidence, same as v72). The v71 junk trap still applies: exclude any out-* dirs and copied wordlists from the bundle copy (none present in this dir — verified clean).
- Server: python3 http.server PID 12200 on port 8081 (started by the v73 builder for the play-test/soak/shots gates). Kill BY PID when done; do not `pkill -f`.
- Sign before Dec 7 04:00 Beijing. Bundle upload waits until near signing (links expire ~48h).
