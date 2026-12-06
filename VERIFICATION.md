# LEXIFORGE v74 — VERIFICATION

**Bounty:** u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 ($100, 10 places, 1st $30; deadline Dec 7 04:00 Beijing).
**Base:** copy of the v73 work dir (no push, no bundle — build + verify only).
**Mechanic: ASCENT** — a word holding three alphabet-consecutive letters in a row, ×1.5. 26 words, 0 bare. Dict 4,724 (unchanged — no new words). Campaign 299 levels (+3). Badges 164 (+2). Daily 495 (+3 masters).
**Dossier:** 162,241 B text, headroom 1,599 B (cap 163,840 B, Buffer.byteLength). dossier.json sha256 `90be9d2e4cddd5c7cff803803e4496df67f7d26ecf11c12d2323faaf11498762`.

## Mechanic + probe + judgment call

- Probe FIRST on the v73 dict (`devtools/probe-asc-run-3-v74.mjs`, `probe-asc-run-3-v74.log`): ASC-RUN-3 26 words, 0 bare, meets 39 of 64, byLen 4:1, 5:5, 6:7, 7:8, 8:5. Max single overlap DALE 8 / CLUSTER 7 / STUMBLE 7 (31%) — no subset.
- **JUDGMENT CALL — ACCEPTED as ASCENT.** Definition (probe code, authoritative): three letters that are consecutive in the alphabet AND adjacent in the word (w[i+1]=w[i]+1 AND w[i+2]=w[i]+2), e.g. DEF, STU, RST. NOT the loose "three ascending letters" — that reading was wrong and would have wrongly flagged staged-chain words. It is distinct from STAIR (local alphabet run vs whole-word climb): only FIRST and DEFT of the 26 are STAIR words, so ASCENT is not a subset of STAIR. Words: BURST DEFEAT DEFEND DEFINE FIRST STUDENT STUDIO STUDY STUFF STUPID DEFENDER ESTUARY STUMP CANOPY STUBBORN STURDY THIRSTY PASTURE DOORSTEP COSTUME DEFT DEFENSE SUNBURST STUDIOUS STUFFED STUMBLE. Only ESTUARY was already a level master.
- 3 new levels, no new dict words (STUDIOUS, DEFENDER, DEFEND were already in the dict; WORDS indices 4313/2616/485; master tokens @y#/@e&/@F8; DAILY tokens y#e&F8): 296 Studious (master STUDIOUS 2316), 297 Defender (master DEFENDER 1375), 298 Defend (master DEFEND 1318), 299 Grand Forge (WORDSMITH).
- New-word LINK / neutral (engine forge, v74 engine — LINKs include the ASCENT ×1.5): STUDIOUS 1211 / 404, DEFENDER 583 / 389, DEFEND 545 / 182. (The probe's v73-engine LINKs 807/389/363 are superseded.)
- ASCENT alley (exact arithmetic search, 11/11 alleys validated vs engine): STUDIOUS 1211 > STUFFED 172 > DEFENDER 840 = 2223 (best overall and best all-LINK; #2 STUDIOUS > STUFFED > DEFEND 1211/172/785 = 2168).
- ASCENT meets 39/65. ASCENT by length 4:1, 5:5, 6:7, 7:8, 8:5. Overlaps: DALE 8, STUMBLE 7, CLUSTER 7, CREST 4, STAIR 2, RANGE 2, KNOLL 1; WAVE / ZIGZAG / SLALOM / SWITCHBACK / TROUGH / RAVINE 0.
- ASCENT never meets: ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE, ZIGZAG.
- Do NOT re-probe the rejected list: SLOPE7, SLOPE6-RISE, ISOGRAM, STRICT-STAIR/SLIDE, STEP, ONE/TWO/THREE-VOWELS, HALF-A/B, LEFT/RIGHT-HAND, DOUBLE-START, FIRST-MAX/MIN, NO-E, HAS-Q, GAP8, or the v72 100%-subset / too-broad rejects (ALTERNATING ⊆ WEAVE; TION ⊆ DUET; NESS ⊆ DOUBLE/TAIL; DOUBLE-VOWEL ⊆ DOUBLE/UNISON; VOWEL-RUN-3 = CHOIR; CONS-RUN-4 ⊆ CLUSTER; CONS-START-2 1,108 and CONS-BOOKEND 3,140 too broad).

## Dossier lever (applied FIRST)

- **Lever 6 (pluralKey comment trim):** the `pluralKey` history comment in `game/src/engine.js` trimmed 9 lines → 5 (rule + v56 lesson + v74 check note kept; history moved to this file); NO DAILY comment append in `devtools/apply-daily-v74.mjs` (ledger lives in devtools + this file); short comments on the ASCENT additions.
- v73 headroom was 2,468 B; v74 adds a mechanic + 3 levels + new sentences and still lands at 162,241 B (headroom 1,599 B) — net +869 B vs v73. Spent levers, do not re-apply: v71 lever 1 (THEMES_ARR template literal), lever 2 (masters '@'+2 base-85 chars), lever 3 (DAILY comment trim), v72 lever 4 (how-to comment condensed), v73 lever 5 (staged-zero, 2,964 B), "omit default |14|240" (0 occurrences), dict bit-packed base-85 (v61).

## What changed (v73 → v74)

- `game/src/words.js`: no change — dict 4,724 unchanged (STUDIOUS/DEFENDER/DEFEND already present).
- `game/src/detectors.js`: +`isAscentWord` (verbatim probe logic) + TAGFNS entry `[isAscentWord, 'ASCENT']` last; TAGFNS 65 → 66 mechanics. (Note: v73 TAGFNS was actually 65, not 64 as the v73 VERIFICATION.md claimed; `meets-v73.log` "of 64" + `census-v73.log` "total mechanics: 65" prove it.)
- `game/src/engine.js`: STAT_ZERO + `' ascents'`; pluralKey comment trim (lever 6).
- `game/src/config.js`: MULT_NAMES + ASCENT (72nd, ×1.5); Legend badge level 296 → 299; badges +ascent-smith/ascent-alley (162 → 164); LEVELS_STR + Studious|@y# / Defender|@e& / Defend|@F8 before Grand Forge; MODES desc 296 → 299; lever comment "296 master words" → 299; DAILY suffix y#e&F8, Daily 492 → 495 (HEX at 338, HOAX at 339 preserved, no dupes — 0-based indices, identical to v73).
- `game/src/words.js` themes: 3 new theme token lines appended (studious/defender/defend, 21 words each, all in dict; old 295 decode-identical, new 3 decode-verify, both MIXED).
- `game/src/render.js`: MECHA STAIR row merged → `STAIR / ASCENT|whose letters climb in alphabetical order, or hold three alphabet-consecutive letters in a row|BELL, BEST, FIRST / DEFEND, STUDENT, STUDIOUS`; STATGROUPS line A += ' Knolls' after 'Dales', line C += ' Ascents' after 'Ings' (comments updated); level-select comment 296 → 299, last row 6 → 9 cards (291–299); CAMPAIGN sub 296 → 299 themed levels.
- `game/src/shots.js`: staged end scene Grand Forge index 295 → 298, THEMES_ARR[295] → [298], score comment updated (v74: no staged-chain word is an ASCENT word).
- `README.md`: ASCENT paragraph + Scoring-list line ("an ASCENT pays ×1.5", after ING); campaign enumeration 299/299; masters lists 46 total (41 four-word + 5 three-word; v73 was 41+4=45); 9 meets-lines updated (see below); Daily 495; ESTUARY masters list 682 → 773. No census lines changed (dict unchanged). No tag sentences changed (0 touched ASCENT words — `extract-sentences-v74.mjs` found 0 tag sentences, 0 alleys, 1 masters list).
- Tooling (paths/counts fixed to v74 FIRST): `devtools/playtest.cjs` (1,777 → 1,795 checks), `devtools/shots.cjs` (ROOT → v74), `devtools/soak.cjs` (words.js import → v74), `devtools/measure-shots.py` (range 299), `devtools/title-shot.cjs` (writes `title-v74.jpg`), `devtools/levelselect.cjs` (comment 296 → 299 levels; run from version root — a devtools/ run writes to a stray `devtools/devtools/` dir), `devtools/measure-dossier-v74.mjs` (adapted from v73).
- Junk check: no out-* dirs, no copied wordlists (words_alpha.txt, google-10000.txt) in the v74 copy (v71 lesson). Dir is clean.

## Gates (all on final code, sequential)

### Play-test — `devtools/playtest.cjs` — ALL PASS 1,795/1,795 ×3 on final code

- Run 1: 1,794/1,795 — 1 failure, a stale v73 expectation, fixed from the engine-observed value: ESTUARY master pays 682 → 773 (+ASCENT tag; comment "ESTUARY 622" → 773, tag set now DUET + STUMBLE + TWENTY + ASCENT). New ASCENT checks all passed run 1 (STUDIOUS 1211, DEFENDER 583, DEFEND 545, alley cumulatives 1211/1383/2223, ascent-smith, ascent-alley).
- Runs 2, 3, 4: ALL PASS 1,795/1,795 (`playtest-v74-run2.log`, `playtest-v74-run3.log`, `playtest-v74-run4.log`). Gate needs ×3 clean runs on final code — runs 2–4 satisfy it (run 1 was pre-fix test code, game code unchanged throughout).
- Daily master list +3 (STUDIOUS, DEFENDER, DEFEND); check renamed "four hundred and ninety-five".
- STUDY check corrected: DUSTY 89 + STUDY 147 = 236 (was 187; the old playtest comment's "DUSTY 59 / STUDY 65" was stale pre-DALE). FIRST 53 → 79 (gains ASCENT; stairs 1, ascents 1, stair-smith + ascent-smith badges).

### Soak — `devtools/soak.cjs` (fixed 60 s loop) — PASS ×4 consecutive

- Criterion: errors==0 && totalForged>=6 && redraws==0.
- Run 1: 114 forged, 0 redraws, no errors — PASS. Run 2: 108 forged, 0 redraws — PASS. Run 3: 113 forged, 0 redraws — PASS. Run 4: 118 forged, 0 redraws — PASS. (`soak-v74-run1..4.log`.)

### Determinism — PASS (3 runs, identical)

- det1 + det2 (local): dossier text 162,241 B, headroom 1,599 B, dossier.json sha256 `90be9d2e4cddd5c7…`.
- det-fresh (fresh dir `~/workspace/fresh-v74-det`, trashed after, recoverable trash_id `20261206-024155-553c1c8209b74ce7aae6298daf37bd7a`): identical — 162,241 B / sha256 `90be9d2e4cddd5c7…`.
- Full sha256: `90be9d2e4cddd5c7cff803803e4496df67f7d26ecf11c12d2323faaf11498762` (verified on `out/dossier.json`, regenerated from final code via `MAKEFUN_OUTPUT_DIR=out node main.ts`; matches `devtools/out-det1/dossier.json` byte-for-byte).
- Note: the pre-gates figure was sha256 `c09c0d84…` — it changed when the final screenshots landed (dossier.json embeds the screenshots), so determinism ran on final screenshots only.

### README audit — ALL PASS (588 checks)

- `devtools/audit-readme-v74.mjs` (adapted from v73 via `devtools/make-audit-v74.py`, 33 replacements with count assertions + new section 18: ASCENT paragraph, changed masters, stale guards for every v73 form). Log `devtools/audit-v74-run1.log` (re-run from devtools/ — the script reads `../README.md` relative to CWD; a run from the version root fails ENOENT).
- Cross-check first (`devtools/crosscheck-ascent-sentences-v74.mjs`): 3 ASCENT sentences, 0 mismatches (`crosscheck-ascent-sentences-v74.log`).
- Masters sentence note: one masters sentence (HOMEWORK) is split across lines in raw README.md — the audit flattens whitespace so it counts; verified by node (v73 41/4=45, v74 41/5=46).

### Screenshots — exactly 4, all < 256 KiB, all md5s differ from v73

| file | size | md5 |
|---|---|---|
| `screenshots/1-cover.jpg` | 109,077 B | `e763fbcf2b554554873bf3ff2ccd85ec` |
| `screenshots/2-howto.jpg` | 243,764 B | `2745df3c6c60864922f772512a1109de` |
| `screenshots/3-molten.jpg` | 119,337 B | `e2f25151ca1c168c2288ecb1b13dee65` |
| `screenshots/4-end.jpg` | 161,076 B | `f89703206053730461c356e8f2c459bf` |

- Title capture `devtools/title-v74.jpg` md5 `3575ad79b8e2ea327f2fe81b7f92f34b27dcd5c1c2f750456538a4f048b73984` (55,428 B). Level-select capture `devtools/level-select.jpg` md5 `7776743cd702b483f9e126f023755858c138e57fce39a32ba3b065e2d41e8799` (297,744 B).
- Pixel-measured (`devtools/measure-shots-v74.log`): end lines A margins 66/66, B 131/131, C 23/23 (symmetric, fits); how-to DAILY clearance 4px (BACK top 744); level-select 299/299 cards in 30 rows (rows 0–29), last-row bottom 723, BACK top 749, clearance 25px. (First measure run read the stale v73 level-select capture — 296/299 — re-captured from the version root, then 299/299.)
- Eyeballed all 4 + title + level-select: title shows "299 themed levels", "Badges 0 / 164", "Levels unlocked 1 / 299"; end screen "LEVEL 299 — Grand Forge COMPLETE!", Score 1739, WORDSMITH (+673), line C ends "Arias 2 · Ings 0 · Ascents 0", Legend badge "Finish level 299, Grand Forge"; level-select last row 296 Studious / 297 Defender / 298 Defend / 299 Grand Forge; how-to density matches v73 (same overlapping-wall rendering, STAIR/ASCENT merged line present); cover shows "Badges 0 / 164".

### Staged replay

- School (level 7): 1739. Grand Forge (cross-check): 2257. Staged ascents: none. Best word WORDSMITH 673, unchanged since v70. (`forge-v74.log` §4; `shots.js` literal is 1739.)

### Daily Forge masters

- All unique (299/299 level masters, 495 Daily, 0 dupes); HEX at 338, HOAX at 339 preserved (0-based indices, identical to v73); every master and every Daily master is in the dictionary (case-insensitive check — WORDS are lowercase). (`devtools/verify-daily-v74.mjs`, `verify-daily-v74.log`.)

## Census deltas (v73 → v74, engine-counted; all bare 0)

No dict words added, so every v73 count is identical. ASCENT is new at 26. All bare counts 0. (`census-v74.log`: "CENSUS VALIDATED: all v73 counts identical, ASCENT 26, all bare 0".)

## Changed scores (engine forge, `forge-v74.log` / `forge-arith-v74.log`)

- Tag sentences: none changed (0 ASCENT sentences outside the new paragraph).
- Masters: ESTUARY 682 → 773 (only masters-list change — the only old master that is an ASCENT word). All other masters unchanged.
- New masters exact: STUDIOUS 2316, DEFENDER 1375, DEFEND 1318.
- Meets-line changes (of 65): DALE 40 → 41, KNOLL 40 → 41 (both meet ASCENT); THREE-PAIR 47, ZIGZAG 38, SLALOM 34, SWITCHBACK 36, AURORA 43, ARIA 56, ING 35 (counts unchanged, ASCENT added to each never list).

## Layout exposures (all handled, pixel-verified)

- LEVEL-SELECT GRID: 299 cards in 30 rows (ch 21), last-row bottom 724, BACK top 749, clearance 25px (`measure-shots.py` updated to the new ch FIRST and its hardcoded bottom to the measured bottom — the v72 script initially still used ch=22 and reported a bogus overlap).
- HOW-TO DAILY: clearance 4px at step 8.0px, 76 lines (both earlier levers spent; the v74 lever freed dossier room, the how-to layout itself is unchanged and still fits at 4px).
- END-SCREEN line C: margins 23/23 (v73 was 27/27; ASCENT cost 4px/side) — re-balanced after adding the new mechanic; text fits, symmetric, nothing clipped.

## v75 candidate

**DESCENT** — the mirror of ASCENT: three letters that are consecutive in the alphabet AND adjacent in the word, descending (w[i+1]=w[i]-1 AND w[i+2]=w[i]-2), e.g. FED, CBA, ZYX. Same distinctness judgment as ASCENT applies vs SLIDE (local descending run vs whole-word fall — only whole-word-descending words are SLIDE). Probe FIRST on the v74 dict: confirm count ≥20, bare 0, no 100%-subset (watch SLIDE / CLUSTER / TROUGH overlap), pick 3 new-word masters (all ≤9 letters). If DESCENT fails the probe, re-probe from the rejected list — do not re-probe SLOPE7, SLOPE6-RISE, ISOGRAM, STRICT-STAIR/SLIDE, STEP, ONE/TWO/THREE-VOWELS, HALF-A/B, LEFT/RIGHT-HAND, DOUBLE-START, FIRST-MAX/MIN, NO-E, HAS-Q, GAP8, or the v72 100%-subset / too-broad rejects.

## Notes for the bundle / push agent

- v74 is the new signing candidate; v73 is the fallback (dossier sha256 `e27a3422…`, play-test 1,777/1,777 ×3, README audit 561 checks), v72 the second fallback (HEAD e8b5cfd, bundle sha256 `e9347f2e…`).
- The v74 work dir holds many `devtools/*.log` files (kept as gate evidence, same as v73). The v71 junk trap still applies: exclude any out-* dirs and copied wordlists from the bundle copy (none present in this dir — verified clean; the `devtools/out-det*` scratch dirs were removed after the determinism gate).
- Server: python3 http.server PID 3783 on port 8081 (started by the v74 builder for the play-test/soak/shots gates). Killed at the end of the build; port 8081 verified free.
- Sign before Dec 7 04:00 Beijing. Bundle upload waits until near signing (links expire ~48h).
