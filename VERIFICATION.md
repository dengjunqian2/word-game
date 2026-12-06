# LEXIFORGE v72 — VERIFICATION

Bounty: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 ($100, deadline Dec 7 04:00 Beijing).
Base: copy of `~/workspace/more-bounties/word-game-20261204-v71/`. Build + verify only — NOT pushed, NOT bundled.

## Mechanic: ARIA (more vowels than consonants, ×1.5)

- SLOPE7 re-probed on the v71 dict: RISE 5, FALL 1 (GEOGRAPHY) — both below the 20 bar again; slope family exhausted at 6 changes.
- Rejected in the v72 probe: 100% subsets (ALTERNATING ⊆ WEAVE; TION ⊆ DUET; NESS ⊆ DOUBLE/TAIL; DOUBLE-VOWEL ⊆ DOUBLE/UNISON; VOWEL-RUN-3 = CHOIR; CONS-RUN-4 ⊆ CLUSTER); too broad (CONS-START-2 1,108; CONS-BOOKEND 3,140).
- ARIA chosen: 261 words on the v71 dict, 0 bare, meets 56/62. New words (all verified missing, all ≤9 letters): AERIE, AUREOLE, AEROSOL → 3 new levels (Aerie / Aureole / Aerosol) → campaign 293, badges 160, Daily 489.
- ARIA census (engine, v72 dict): **264 words, 0 bare** (261 old + 3 new), by length 3:39, 4:4, 5:107, 6:13, 7:73, 8:9, 9:19; meets **56 of 63**, never: TWIN, DRY, TWENTY, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, SLALOM. ∩ WAVE 64, DALE 24, KNOLL 29, ZIGZAG 19, SLALOM 0, SWITCHBACK 1 (EDUCATION), TROUGH 15, CREST 55, RAVINE 21, RANGE 10.
- ARIA alley (exact arithmetic search, 11/11 validated, verified by real engine seq()): **SEQUOIAS > SEAWEED > DEIFIED: 1525/682/4783 = 6990** (also best all-LINK; searched 5,964,790 valid triples of 18,191,184). First search run was WRONG (searched 220 AURORA words due to `isAuroraWord` surviving a sed — fixed to `isAriaWord` and re-run).
- New-word tags: AERIE → PEAK, DUET, BRIDGE, LEAP, AURORA, ARIA; AUREOLE → DUET, BRIDGE, LEAP, CREST, AURORA, ARIA; AEROSOL → DUET, SANDWICH, CREST, ELEVEN, ARIA. New-word LINK/neutral: AERIE 111/74, AUREOLE 191/128, AEROSOL 128/85. New masters: Aerie 667, Aureole 787, Aerosol 691.
- `pluralKey('ARIA') = 'arias'` verified in node; STAT_ZERO 83 keys.

## Content

- Dictionary re-encoded with the verbatim v71 encoder → **4,721 words**; DICT_B85 22,800→22,815 chars; indices 4718/4719/4720; round-trip identical. Junk deleted from the v72 copy at the start (8 game-copy dirs + 2 wordlists; worktree now 386 files, 9.2 MB).
- Themes encoded + applied (21-word lists, all in dict; old 289 decode-identical; Grand Forge MIXED at 292). Daily appended → **489 unique**, HEX at 338, HOAX at 339 preserved.
- LEVELS_STR + Legend (293) + campaign desc (293) + 2 badges (aria-smith, aria-alley) + MULT_NAMES ARIA (70th) in config.js; `isAriaWord` in detectors.js + TAGFNS last; render.js MECHA bullet + how-to step 8.1→8.0px + level-select ch 22→21 + STATGROUPS line C + Arias + CAMPAIGN subtitle 293; shots.js Grand Forge index 292 + staged score 1739 + `arias: 2` (end), `arias: 1` (molten), `arias: 2` (cover).
- Dossier lever: how-to comment block condensed (v67–v71 history → current-state facts, 1,122 B → ~490 B, saves ~630 B). The "omit default |14|240" lever was already applied (0 occurrences); dict already bit-packed base-85 (v61).

## Census v71 → v72 (changed totals only; all other totals unchanged, all bare 0)

DUET 909→912, SANDWICH 455→456, BRIDGE 516→518, LEAP 323→325, CREST 387→389, ELEVEN 234→235, AURORA 218→220, PEAK 452→453, ARIA —→264. Meets: THREE-PAIR 45→46, DALE 39→40, KNOLL 38→39, ZIGZAG 36→37, SWITCHBACK 34→35, AURORA 42→43, SLALOM 34 stays (never-list gains ARIA). Full census in `devtools/census-v72.log` (all validations pass).

## Changed scores (all engine-forged)

- 26 tag sentences: COOKIE 165→248, SEQUOIA 292→437, FACETIOUS 303→454, EULOGIA 219→328, BEAUTIFUL 303→454, QUEUE 466→700, EPISODE 365→547, EVAPORATE 1363→2045, ENCOURAGE 519→779, ELABORATE 1071→1607, EERIE 416→625, AVERAGE 451→677, OVERDUE 301→451, AEROSPACE 633→950, AUSTRALIA 1315→1972, EUNOIA 149→223, EQUATOR 86→130 neutral, EQUIP 191→287 alley, CAUTION 73→109, HAIKU 79→118, ALIEN 33→49, CURIOUS 164→246 alley, QUOTA 138→207, RIVIERA 331→496 alley / 273→410 LINK, AVIATOR 122→182.
- 10 alleys: QUINTET 524→788, CHOIR 593→890, GAP7 3534→5302, TRIPLE 1516→1816, KNOLL 430→630, LEAP 469→601, ELEVEN 316→412, BAKER 185→209, SWEET 549→631, SEVENTEEN 1482→1647.
- Masters changed: OREGANO 937→1156, EVAPORATE 2545→3568, ENCOURAGE 1279→1669, OPINION 1746→2368, EQUINOX 919→1129, AVOCADO 1033→1300, OVERDUE 951→1177, AEROSPACE 1450→1924, AUSTRALIA 2472→3458. **STARFISH README value 624 was a v71 README error — engine gives 686 on both v71 and v72; corrected to 686 here.**
- Staged replay (engine-forged): School **1739** (EAT 15→23, EDUCATION 115→173; v71 reproduced 1673 exactly), Grand Forge **2257** (v71: 2191); WORDSMITH master unchanged 673 (not ARIA). Staged arias: EAT, EDUCATION.

## Gates (all on FINAL code)

- **Dossier: 162,750 B of 163,840 (headroom 1,090 B), sha256 `05b8ef4fd604e27b…`** (sha of the whole dossier.json file, canonical JSON — NOT the text field).
- **Determinism PASS**: sha256 identical across 2 local + 1 fresh-dir runs (`devtools/dossier-v72-det1.log`, `det2.log`, `dossier-v72-fresh.log`; fresh dir `~/workspace/word-game-v72-verify`, trashed after).
- **README audit ALL PASS (520 checks)** — `devtools/audit-readme-v72.mjs` (`audit-readme-v72.log`): engine census totals + bare-list sets, campaign enumeration 293/293 == LEVELS order+names, badges 160, Daily 489, bounty Markdown link, positional/EDGE counts, every changed sentence/alley/masters list, stale guards for every v71 form.
- **Play-test 1,761/1,761 ×3 clean** (runs 2, 3, 4; `playtest-v72-run2/3/4.log`). Run 1 had 68 stale-literal failures, all fixed by `fix-playtest-v72.mjs` (78 replacements: structural counts, new levels 290–293, every stale score — observed live-game values). Run 4's first attempt was killed mid-run by a runtime service restart (SIGTERM, no output — partial run does NOT count); server restarted (new PID 1719) and run 4 re-ran clean. New checks added: level 290 Aerie/AERIE, 291 Aureole/AUREOLE, 292 Aerosol/AEROSOL, 293 Grand Forge/WORDSMITH.
- **Soak PASS ×3** (word-game soak.cjs, fixed 60 s loop): run 1 totalForged 115, run 2 117, run 3 116; errors none; 0 redraws (`soak-v72-run1/2/3.log`). Never run concurrently with the play-test.
- **Screenshots: exactly 4, all < 256 KiB, all md5s differ from v71** (server on 8081, PID 1719, root `game/`):

| shot | size | md5 | v71 size / md5 |
|---|---|---|---|
| 1-cover.jpg | 109,122 B | 2e5f096f… | 108,723 B / ba835375… |
| 2-howto.jpg | 245,119 B | 0fa34c2f… | 242,705 B / 9d49bc9e… |
| 3-molten.jpg | 119,375 B | 7c79d1d9… | 119,053 B / ae182912… |
| 4-end.jpg | 160,656 B | edf6dfde… | 160,202 B / 4a925db8… |

- Pixel measurement (`devtools/measure-shots-v72.log`): end lines A 106/106, B 131/131, C 24/24; how-to DAILY clearance 4px (lowest bright y=739, BACK top y=744); level-select 293/293 cards in 30 rows (0–29), last-row bottom 723/724, BACK top 749, clearance 25px.
- Eyeballed all 4 + title (`devtools/title-v72.jpg`) + level-select (`devtools/level-select.jpg`): cover shows ARIA tags in the chain (EAT +3, EDUCATION +23) and Badges 0/160; how-to is the same dense 76-line layout as v71 with the ARIA bullet in the list; molten clean with EAT/ARIA; end shows LEVEL 293 — Grand Forge COMPLETE, Score 1739, WORDSMITH (+673), Arias 2, Legend "Finish level 293, Grand Forge"; title shows "293 themed levels" and "Levels unlocked 1 / 293"; level-select last row reads 291 Aureole / 292 Aerosol / 293 Grand Forge, BACK clear.
- Daily Forge masters: all unique, 489; HEX at 338, HOAX at 339 preserved.

## Layout exposures — resolved

- LEVEL-SELECT GRID: was full at 290 (29 rows, BACK clearance 17px). v72: card height 22→21px in render.js; 293 cards = 30 rows, last-row bottom 724, BACK 749, **clearance 25px**. (measure-shots.py initially still used ch=22 and reported a bogus overlap — fixed to ch=21 and its hardcoded 732 bottom to the measured bottom.)
- HOW-TO DAILY: still **4px** clearance (step 8.1→8.0px absorbed the new bullet; 76 lines, DAILY baseline 730.0). Same as v71, not worse. The CAT/TIGER/RAIN demo tiles overlap the bottom lines exactly as in v71 — pre-existing design, not a v72 regression.
- END-SCREEN line C: margins **24/24** (v71: 42/42). Text fits, symmetric, nothing clipped; the 9px lever was already spent, so no further lever was available — the ARIA addition cost 18px/side and the line still fits.

## README repair (found by the audit prep, not by the first fix pass)

`fix-readme-v72.mjs` (65 replacements) missed 4 stale sentences because its patterns were whitespace-sensitive and its extractor never captured EDUCATION:
- DUET-paragraph COOKIE "(165 points)" (line-broken in raw) → 248 + ARIA.
- UNISON-paragraph COOKIE "— six mechanics on one word, 165 points" → "— seven mechanics on one word, 248 points" + ARIA.
- CHOIR-paragraph QUEUE "(466\npoints)" (line-broken) → 700 + ARIA.
- SWITCHBACK-paragraph EDUCATION "(173 points)" → 260 + ARIA (engine LINK forge; the 173 is now the NEUTRAL value).
All four repaired by `fix-readme-v72b.mjs` (engine-verified values). A focused cross-checker (`devtools/crosscheck-aria-sentences-v72.mjs`, 27 ARIA sentences, LINK/neutral form + tag list + mechanics count) now passes with 0 mismatches. **Lesson for v73: run the cross-checker BEFORE the audit, and make fix scripts whitespace-insensitive (or operate on flattened text) — `String.replace` with a single-line pattern silently skips line-broken duplicates, and it replaces only the FIRST occurrence.**

## Known quirks (pre-existing, not v72 defects)

- LINK/LOOP labeling: loop words forged as LINK show LOOP in engine tags, but the README lists LINK for EVAPORATE/ENCOURAGE/ELABORATE (EERIE lists LOOP). Values are engine-correct in all cases; only the label differs. Left as-is.
- PEAK has no census line in the README (short-form paragraph) — its 452→453 total is verified only by the engine census, not by an audit check.
- Census script header says "v71, dict 4721" — stale label; the numbers are the v72 dict.

## v73 candidate

- **ING (words ending in -ING): 78 words, 0 bare** — top meets RAVINE 19, DOUBLE 19, WAVE 18, CREST 16 (no single-mechanic subset; max 19/78). Clear suffix identity. Probe first: bare count is already 0 on the v72 dict; confirm no 100%-subset and pick masters from the 78.
- Backup: **ASC-RUN-3 (three letters ascending in a row): 26 words, 0 bare** — top meets DALE 8, CLUSTER 7, STUMBLE 7, PEAK 5. Thinner, and conceptually close to the slope family (judgment call whether a 3-letter ascending run is too close to STAIR).
- Slope family stays exhausted (SLOPE7 re-probed: RISE 5 / FALL 1).

## Files

Work dir: `~/workspace/more-bounties/word-game-20261204-v72/` (386 files, 9.2 MB; no out-* dirs left).
Key records: `VERIFICATION.md` (this file), `README.md`, `devtools/audit-readme-v72.mjs` + log, `devtools/playtest.cjs` + `playtest-v72-run2/3/4.log`, `devtools/soak-v72-run1/2/3.log`, `devtools/dossier-v72-det1/2.log`, `devtools/measure-shots-v72.log`, `screenshots/`, `devtools/fix-readme-v72.mjs` + `fix-readme-v72b.mjs`, `devtools/fix-audit-v72.mjs` + `fix-audit-v72b.mjs`, `devtools/fix-playtest-v72.mjs`, `devtools/crosscheck-aria-sentences-v72.mjs` + log, `devtools/forge-v72.mjs` + `forge-arith-v72.mjs`, `devtools/census-v72.mjs` + log, `devtools/meets-v72.mjs` + log, `devtools/staged-replay-v72.mjs` + log.
