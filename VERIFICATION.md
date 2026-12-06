# LEXIFORGE v75 — VERIFICATION

**Bounty:** u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 ($100, 10 places, 1st $30; deadline Dec 7 04:00 Beijing).
**Base:** copy of the v74 work dir (no push, no bundle — build + verify only).
**Mechanic: ER** — a word ending in -ER, ×1.5. 306 words, 0 bare. Dict 4,724 (unchanged — no new words). Campaign 302 levels (+3). Badges 166 (+2). Daily 498 (+3 masters).
**Dossier:** 162,940 B text, headroom 900 B (cap 163,840 B, Buffer.byteLength). dossier.json sha256 `ef2002e1e1f8f2aec48a578c44b0da2d137c4ab6872fa138d88dec7a403c44ed`.

## Mechanic + probe + judgment call

- **DESCENT probed FIRST and REJECTED** (`devtools/probe-desc-run-3-v75.mjs`, `probe-desc-run-3-v75.log`): DESC-RUN-3 count **8**, bare 0, meets 19 of 66, byLen 4:2, 6:3, 7:3. Words: OUTSIDE POND RESPOND UPON WEAPON SPONGE COUPON STUFFED. Max single overlap DUET 3 / SLIDE 3 (38%). 3 of the 8 are SLIDE words (POND, UPON, SPONGE). **8 < 20 bar — rejected.** Master candidates by LINK: OUTSIDE 146, STUFFED 142, WEAPON 121, COUPON 110, RESPOND 81, SPONGE 44, UPON 35, POND 27. No master was already a level master.
- Suffix candidates re-probed on the v74 dict (`devtools/probe-suffix-v75.mjs`, `probe-suffix-v75.log`): LY 41 words bare 0 meets 31/66 (masters ACTUALLY 486 / WOOLLY 372 / LOUDLY 248); **ER 306 words bare 0 meets 44/66**; ED 57 words bare 0 meets 43/66 (masters DEIFIED 3322 / DEVELOPED 1558 / ADDRESSED 730); EST 25 words bare 0 meets 27/66 (masters TEMPEST 401 / GREATEST 179 / CONQUEST 168). ER is the biggest with the best masters — chosen.
- **JUDGMENT CALL — ACCEPTED as ER.** Definition (probe code, authoritative): a word ending in -ER (`w.endsWith('ER')` — HER, PER included). It is distinct from SLIDE (ER ∩ SLIDE = 0 — no ER word is whole-word descending) and from ING (ER ∩ ING = 0). ER ∩ ASCENT = 1. Max single overlap TROUGH 110 (36%) — no subset. By length 3:2, 4:7, 5:72, 6:113, 7:73, 8:28, 9:11. Meets 44/66. Already masters (20): ANGER BOTHER CHAPTER DISCOVER FINGER PAPER REMEMBER THUNDER TIGER TOGETHER DEFENDER GLACIER LUMBER HAMMER SUNFLOWER STARGAZER SEAWATER SEAFARER WHENEVER WHATEVER.
- ER never meets: SLIDE, PEAK, TWIN, DRY, QUINTET, CHOIR, TAIL, DIP, CREST, RAVINE, EIGHTEEN, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, KNOLL, ZIGZAG, SWITCHBACK, AURORA, ING.
- 3 new levels, no new dict words (REDIVIDER, REVIVER, REPAPER were already in the dict; WORDS indices 4596/3781/4599; master tokens @y:/@o!/@y/; DAILY tokens y:o!y/): 299 Redivider (master REDIVIDER 10854), 300 Reviver (master REVIVER 8596), 301 Repaper (master REPAPER 7351), 302 Grand Forge (WORDSMITH).
- New-word LINK / neutral (engine forge, v75 engine — LINKs include the ER ×1.5): REDIVIDER 6903 / 2301, REVIVER 5397 / 1799, REPAPER 4567 / 1522. (The probe's LINKs 4602/3598/3045 were computed on the v74 engine without the ER tag — superseded.)
- ER alley (exact arithmetic search, 28,372,320 valid triples, seq-verified by engine — top 3 all match exactly): **REPAPER > REVIVER > REDIVIDER: 4567 / 6531 / 9940 = 21038** (best overall). Runner-ups: REVIVER > REPAPER > REDIVIDER 20863, REPAPER > REDIVIDER > REVIVER 20691. Biggest word last wins (streak+chain ×1.2×1.2 on the final forge).
- Do NOT re-probe the rejected list: DESCENT (8 words, below the bar), SLOPE7, SLOPE6-RISE, ISOGRAM, STRICT-STAIR/SLIDE, STEP, ONE/TWO/THREE-VOWELS, HALF-A/B, LEFT/RIGHT-HAND, DOUBLE-START, FIRST-MAX/MIN, NO-E, HAS-Q, GAP8, or the v72 100%-subset / too-broad rejects (ALTERNATING ⊆ WEAVE; TION ⊆ DUET; NESS ⊆ DOUBLE/TAIL; DOUBLE-VOWEL ⊆ DOUBLE/UNISON; VOWEL-RUN-3 = CHOIR; CONS-RUN-4 ⊆ CLUSTER; CONS-START-2 1,108 and CONS-BOOKEND 3,140 too broad). VOWEL-HEAVY is ARIA by definition, VOWEL-BOOKEND-DIFF is a 100% subset of AURORA, ABBA-START was 16 words — none re-probed.

## Dossier lever (applied FIRST)

- **Lever 7 (render.js MECHA/scoreLines comment trim, ~1,000 B):** the v59 history comment above MECHA trimmed and the v66/v68 merge history above `scoreLines` trimmed (rules unchanged); NO DAILY comment append in `devtools/apply-daily-v75.mjs` (ledger lives in devtools + this file); short comments on the ER additions.
- v74 headroom was 1,599 B; v75 adds a mechanic + 3 levels + new sentences and still lands at 162,940 B (headroom 900 B) — net +699 B vs v74. Spent levers, do not re-apply: v71 lever 1 (THEMES_ARR template literal), lever 2 (masters '@'+2 base-85 chars), lever 3 (DAILY comment trim), v72 lever 4 (how-to comment condensed), v73 lever 5 (staged-zero, 2,964 B), v74 lever 6 (pluralKey comment trim), "omit default |14|240" (0 occurrences), dict bit-packed base-85 (v61).

## What changed (v74 → v75)

- `game/src/words.js`: no change — dict 4,724 unchanged (REDIVIDER/REVIVER/REPAPER already present).
- `game/src/detectors.js`: +`isErWord` (verbatim probe logic: `w.endsWith('ER')`) + TAGFNS entry `[isErWord, 'ER']` last; TAGFNS 66 → 67 mechanics.
- `game/src/engine.js`: STAT_ZERO + `' ers'`; pluralKey('ER')='ers' confirmed in node before the play-test (v56 lesson).
- `game/src/config.js`: MULT_NAMES + ER (73rd, ×1.5); Legend badge level 299 → 302; badges +er-smith/er-alley (164 → 166); LEVELS_STR + Redivider|@y: / Reviver|@o! / Repaper|@y/ before Grand Forge; MODES desc 299 → 302; lever comment "299 master words" → 302; DAILY suffix y:o!y/, Daily 495 → 498 (HEX at 338, HOAX at 339 preserved, no dupes — 0-based indices, identical to v74).
- `game/src/words.js` themes: 3 new theme token lines appended (redivider/reviver/repaper, 21 words each, all in dict; old 298 decode-identical, new 3 decode-verify, both MIXED).
- `game/src/render.js`: MECHA ING row merged → `ING / ER|that ends in -ING or -ER|GUIDING, GLIDING, GROWING / REDIVIDER, REVIVER, REPAPER`; STATGROUPS line A += ' Ings' after 'Knolls', line C += ' Ers' after 'Ascents' (comments updated); level-select ch 21 → 20 (31 rows for 302 levels, last row 2 cards 301–302); CAMPAIGN sub 299 → 302 themed levels; how-to step 8.0 → 7.9px (77 lines, ING/ER merged bullet).
- `game/src/shots.js`: staged end scene Grand Forge index 298 → 301, THEMES_ARR[298] → [301], score literal 1739 → 1770 (TIGER 26 → 39, LETTER 37 → 55 — both gain ER; staged ers TIGER, LETTER).
- `README.md`: ER paragraph after the ASCENT paragraph (census 306/0 bare, alley 21038, meets 44/66, never-list alphabetical, masters 10854/8596/7351) + Scoring-list line ("an ER pays ×1.5", after ASCENT); campaign enumeration 302/302; masters lists 47 total (41 four-word + 6 three-word; v74 was 41+5=46); 14 tag sentences updated (LINK first in engine order — 5 corrected from v74 style: CHAPTER/LUMBER now list LINK, FINGER/BOTHER/ANGER reordered LINK-first); 6 alleys updated (ASCENT 2642, VAULT 272, TROUGH 272, DOZEN 278, SEVENTEEN 1738, SLALOM 15236 — the SLALOM extract regex missed the mixed-case "Slaloms" alley, verified by direct engine seq()); 44 meets-lines gain +1 (denominator 65 → 66); KNOLL/ZIGZAG/SWITCHBACK/AURORA/ING never-lists gain ER; Daily 498. GRAVITY pre-existing README error fixed: 576 → 613 (v74 AND v75 engines say 613; play-test line 6270 already expected 613). No census lines changed (dict unchanged).
- Tooling (paths/counts fixed to v75 FIRST): `devtools/playtest.cjs` (1,795 → 1,811 checks), `devtools/shots.cjs` (ROOT → v75), `devtools/soak.cjs` (words.js import → v75; stale "path fixed to v74" comment updated), `devtools/measure-shots.py` (ch 21 → 20, range 299 → 302, last row 29 → 30), `devtools/title-shot.cjs` (writes `title-v75.jpg`), `devtools/levelselect.cjs` (comment 299 → 302 levels; run from version root — a devtools/ run writes to a stray `devtools/devtools/` dir), `devtools/measure-dossier-v75.mjs` (adapted from v74).
- Junk check: no out-* dirs, no copied wordlists (words_alpha.txt, google-10000.txt) in the v75 copy (v71 lesson). Dir is clean — `devtools/out-det1`, `out-det2`, `out-run`, `out-pre-gates` scratch dirs removed after the determinism gate; `out/dossier.json` is the canonical regenerated output.

## Gates (all on final code, sequential)

### Play-test — `devtools/playtest.cjs` — ALL PASS 1,811/1,811 ×3 on final code

- **Restart note:** the first run-1 attempt was interrupted mid-run by a runtime service restart (~03:37 UTC) at 1,514/1,811 checks (0 FAIL) — it killed the port-8081 python3 listener PID 15523 (which had held port 8081 since the v70 build). Partial run does NOT count. Restarted the server (new PID 1743, cwd v75/game, curl-verified 302 levels) and re-ran run 1 cleanly from scratch.
- Run 1: ALL PASS 1,811/1,811 (`playtest-v75-run1.log`). Run 2: ALL PASS 1,811/1,811 (`playtest-v75-run2.log`). Run 3: ALL PASS 1,811/1,811 (`playtest-v75-run3.log`). Exit 0 each.
- New ER checks all passed run 1: REDIVIDER 6903 (LINK+LOOP+MIRROR+WEAVE+BOOKEND+SANDWICH+TRIO+PENTA+GAP7+TROUGH+TWO-PAIR+THREE-PAIR+ER), REVIVER 5397, REPAPER 4567, ER alley cumulatives 4567/11098/21038, er-smith, er-alley.
- Engine-computed values, never hand-multiplied (+500 master bonus added AFTER multipliers; engine rounds ONCE on the full product — play-test observed marginals used, never multiplied singles): PAPER LINK 133 → 200, DAUGHTER 173 → 259, LETTER 55 → 83, ANGER 26 → 39 (master 539 → 559), BOTHER 54 → 81 (master 581 → 621), CHAPTER 76 → 113 (master 613 → 670), DEFENDER 583 → 875 (master 1375 → 1812), DISCOVER master 624 → 686, FINGER 49 → 73 (master 573 → 610), LUMBER 49 → 73 (master 573 → 610), MASTER 39 → 59. Alley cumulatives: VAULT 59/177/272, TROUGH 59/145/272, DOZEN 73/135/278, SEVENTEEN 273/769/1738, ASCENT 1211/1383/2642, SLALOM 1938/7464/15236. Two stale play-test comments corrected (DOZEN alley "33/62/63" and SEVENTEEN alley "182/221/646" never matched the engine; rewritten to forge-verified marginals).
- Content: 302 levels, 166 badges, levels 299 Redivider / 300 Reviver / 301 Repaper / 302 Grand Forge, Daily 498 with REDIVIDER/REVIVER/REPAPER added. Daily best recorded 707.

### Soak — `devtools/soak.cjs` (fixed 60 s loop) — PASS ×4 consecutive

- Criterion: errors==0 && totalForged>=6 && redraws==0.
- Run 1: 112 forged, 0 redraws, no errors — PASS. Run 2: 54 forged, 0 redraws — PASS. Run 3: 61 forged, 0 redraws — PASS. Run 4: 58 forged, 0 redraws — PASS. (`soak-v75-run1..4.log`.)

### Determinism — PASS (3 runs, identical)

- det1 + det2 (local): dossier text 162,940 B, headroom 900 B, dossier.json sha256 `ef2002e1e1f8f2aec…`.
- det-fresh (fresh dir `~/workspace/fresh-v75-det`, trashed after, recoverable trash_id `20261206-042446-eb87180a646d4e53a531628b98df7fc2`): identical — 162,940 B / sha256 `ef2002e1e1f8f2aec…`.
- Full sha256: `ef2002e1e1f8f2aec48a578c44b0da2d137c4ab6872fa138d88dec7a403c44ed` (verified on `out/dossier.json`, regenerated from final code via `MAKEFUN_OUTPUT_DIR=out node main.ts`; matches `devtools/out-det1/dossier.json` byte-for-byte).
- Note: the pre-gates figure was sha256 `b831cdef7e46ef0d…` — it changed when the final screenshots landed (dossier.json embeds the screenshots), so determinism ran on final screenshots only. The pre-gates size (162,940 B / 900 B headroom) happened to match the final size exactly; only the sha256 changed.

### README audit — ALL PASS (663 checks)

- `devtools/audit-readme-v75.mjs` (adapted from v74 via `devtools/make-audit-v75.py`, 47 replacements with count assertions + new section 19: ER paragraph, changed masters, stale guards for every v74 form). Logs `devtools/audit-v75-run1.log` and `audit-v75-run2.log` (re-run from devtools/ — the script reads `../README.md` relative to CWD; a run from the version root fails ENOENT).
- Cross-check first (`devtools/crosscheck-er-sentences-v75.mjs`): 15 checked, 0 mismatches (`crosscheck-er-sentences-v75.log`). Its LINK~LOOP rule was fixed this turn: accepts both LINK-instead-of-LOOP (EVAPORATE style) and LINK+LOOP (TREBUCHET/REDIVIDER style, both listed).
- Audit escaping lesson: the audit file's regexes use a SINGLE backslash `\(` (JS regex literal); the .py REPLACEMENTS (regular strings) need `\\(` in source, section 19 (raw string) needs `\(` in source; TROUGH alley casing is "TROUGHs" (all caps).

### Screenshots — exactly 4, all < 256 KiB, all md5s differ from v74

| file | size | md5 |
|---|---|---|
| `screenshots/1-cover.jpg` | 109,139 B | `e2774128ec915dd10f01a096511d915e` |
| `screenshots/2-howto.jpg` | 245,062 B | `4159b813f44d4cd1dae1b213cb2a0f7f` |
| `screenshots/3-molten.jpg` | 119,358 B | `3f949fb47ad79d4f32fe9044048f13ee` |
| `screenshots/4-end.jpg` | 161,063 B | `7afced256d2f47cdcdb747f6a75f9590` |

- Title capture `devtools/title-v75.jpg` md5 `98311caa98a8776ee997cbebf3f211fc` (55,500 B). Level-select capture `devtools/level-select.jpg` md5 `d995d529e902bc5917e0da37f9d7e767` (287,751 B).
- Pixel-measured (`devtools/measure-shots-v75.log`): end lines A margins 50/50, B 131/131, C 25/25 (symmetric, fits); how-to DAILY clearance 4px (DAILY lowest bright pixel y=739, BACK top edge y=744); level-select 302/302 cards in 31 rows (rows 0–30), last-row bottom 713 (card bottom edge 714), BACK top 749, clearance 35px. (First measure run read a stale level-select capture byte-identical to v74's — re-captured from the version root, then 302/302 with a fresh md5.)
- Eyeballed all 4 + title + level-select: title shows "302 themed levels", "Badges 0 / 166", "Levels unlocked 1 / 302"; end screen "LEVEL 302 — Grand Forge COMPLETE!", Score 1770, WORDSMITH (+673), line C ends "Arias 2 · Ascents 0 · Ers 2", Legend badge "Finish level 302, Grand Forge"; level-select last row 301 Repaper / 302 Grand Forge (2 cards), BACK clear below; how-to shows the merged "ING / ER" bullet; cover shows "Badges 0 / 166".

### Staged replay

- School (level 7): 1770. Grand Forge (cross-check): 2298. Staged ers: TIGER, LETTER. Best word WORDSMITH 673, unchanged since v70. (`forge-v75.log` §4; `shots.js` literal is 1770.)

### Daily Forge masters

- All unique (302/302 level masters, 498 Daily, 0 dupes); HEX at 338, HOAX at 339 preserved (0-based indices, identical to v74); every master and every Daily master is in the dictionary (case-insensitive check — WORDS are lowercase). (`devtools/apply-daily-v75.mjs`; verified live: DAILY_MASTERS.length 498, unique 498, last 3 REDIVIDER/REVIVER/REPAPER.)

## Census deltas (v74 → v75, engine-counted; all bare 0)

No dict words added, so every v74 count is identical. ER is new at 306. All bare counts 0. (`census-v75.log`: "CENSUS VALIDATED: all v74 counts identical, ER 306, all bare 0".) ER overlaps: TROUGH 110, WAVE 66, WEAVE 69, DOUBLE 62, DUET 45, CLUSTER 24, BOOKEND 19, MIRROR 5, ARIA 3, ASCENT 1, SLIDE 0, ING 0, AURORA 0.

## Changed scores (engine forge, `forge-v75.log` / `forge-arith-v75.log`)

- Tag sentences: 14 changed (LINK first in engine order — 5 corrected from v74 style: CHAPTER/LUMBER now list LINK, FINGER/BOTHER/ANGER reordered LINK-first).
- Masters: ANGER 539 → 559, BOTHER 581 → 621, CHAPTER 613 → 670, DEFENDER 1375 → 1812, DISCOVER 624 → 686, FINGER 573 → 610, LUMBER 573 → 610 (all gain ER; DEFENDER was the v74 ASCENT master, now gains ER too). All other masters unchanged.
- New masters exact: REDIVIDER 10854, REVIVER 8596, REPAPER 7351.
- Meets-line changes (of 66): 44 mechanics gain +1 (denominator 65 → 66); KNOLL, ZIGZAG, SWITCHBACK, AURORA, ING (counts unchanged, ER added to each never list). ER meets 44/66.

## Layout exposures (all handled, pixel-verified)

- LEVEL-SELECT GRID: 302 cards in 31 rows (ch 20), last-row bottom 714, BACK top 749, clearance 35px (`measure-shots.py` updated to the new ch FIRST — ch 20, range 302, last row 30 — the v74 script still used ch=21 and range 299).
- HOW-TO DAILY: clearance 4px at step 7.9px, 77 lines (ING/ER merged into one bullet; both earlier levers spent; the v75 lever freed dossier room, the how-to layout itself fits at 4px).
- END-SCREEN line C: margins 25/25 (v74 was 23/23; Ers cost 2px/side, paid by moving Ings to line A) — re-balanced after adding the new mechanic; text fits, symmetric, nothing clipped.

## v76 candidate

**ED** — a word ending in -ED, ×1.5. Probed on the v74 dict in v75 (`probe-suffix-v75.log`): **57 words, bare 0, meets 43/66**, byLen 3:2, 4:9, 5:12, 6:20, 7:11, 8:1, 9:2. Already masters: SEED only. Master candidates by LINK: DEIFIED 3322, DEVELOPED 1558, ADDRESSED 730, QUEUED 595, SEAWEED 564, DOOMED 413, DEED 295, MIAOUED 273. Probe FIRST on the v75 dict (dict unchanged, so counts should hold — verify before building). Backup: **LY** (41 words, bare 0, meets 31/66; masters ACTUALLY 486 / WOOLLY 372 / LOUDLY 248). Do NOT re-probe DESCENT (8 words, below the bar), SLOPE7, SLOPE6-RISE, ISOGRAM, STRICT-STAIR/SLIDE, STEP, ONE/TWO/THREE-VOWELS, HALF-A/B, LEFT/RIGHT-HAND, DOUBLE-START, FIRST-MAX/MIN, NO-E, HAS-Q, GAP8, or the v72 100%-subset / too-broad rejects.

## Notes for the bundle / push agent

- v75 is the new signing candidate; v74 is the fallback (dossier sha256 `90be9d2e…`, play-test 1,795/1,795 ×3, README audit 588 checks), v73 the second fallback (HEAD 4990e07, bundle sha256 `f64cd3c0…`).
- The v75 work dir holds many `devtools/*.log` files (kept as gate evidence, same as v74). The v71 junk trap still applies: exclude any out-* dirs and copied wordlists from the bundle copy (none present in this dir — verified clean; the `devtools/out-det*` / `out-run` / `out-pre-gates` scratch dirs were removed after the determinism gate).
- Server: python3 http.server PID 1743 on port 8081 (started by the v75 builder after the runtime restart killed PID 15523; cwd v75/game, serving the 302-level game). Kill it BY PID at the end of the build; port 8081 verified free before it started.
- Sign before Dec 7 04:00 Beijing. Bundle upload waits until near signing (links expire ~48h).
