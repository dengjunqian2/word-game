# LEXIFORGE v41 — Verification

## What changed

- **New mechanic: STRIDE (×1.5, stacks, intrinsic).** A word whose first and last letters are exactly six steps apart in the alphabet, no A/Z wrap (FESTIVAL, THORN, LUMBER, FORMAL, FRUGAL). Seventh member of the positional family: BOOKEND (0 apart) / EDGE (1) / GAP (2) / SPAN (3) / LEAP (4) / VAULT (5) / STRIDE (6).
- **Dictionary 4,596 words (+4):** KINDLE, TALON, TOXIN, TURBAN — appended at the end of the literal, verified missing first, real English, ≤9 letters. All four are STRIDE words; TURBAN is the 6th bare STRIDE.
- **Campaign 172 levels (+4):** Thorn / Lumber / Kindle / Toucan (masters THORN 535, LUMBER 549, KINDLE 682, TOUCAN 588 — each THEME+LINK+STRIDE+500, engine-replayed). Grand Forge = level 172 / index 171. 172 unique masters of 172, 172 unique level names, all masters in the dictionary.
- **Badges 98 (+2):** stride-smith, stride-alley.
- **Daily Forge masters 272 (+8 STRIDE).** The 8: the 5 bare STRIDEs FESTIVAL / THORN / LUMBER / FORMAL / FRUGAL + NIGHT / TOUCAN / KINDLE (STRIDE words already in the daily list were NOT re-added — NIGHT was already a daily master, so STREAM was added in its place to keep all 272 unique). Daily master 2026-12-04: BLOOM (doy 338 % 272 = 66), dailyBest 549 ([DOUBLE PEAK UNISON], engine-replayed and play-test-confirmed).
- **Compression lever first:** the staged-stat assignments in `game/src/shots.js` (47 end-scene + 21 molten + 25 play-scene lines) became three `Object.assign(engine.stats, {...})` literals. `snapshot-shots.mjs` ran `stageShot` for all four scenes before and after the change — the dumped engine state (screen, score, stats, chain, anchor, message, newBadges) is byte-identical. shots.js 5,934 → 4,719 B. Dossier 163,831 → 162,671 B before the STRIDE work; final dossier 162,672 / 163,840 B (1,168 B headroom, bytes).

## Census (engine-counted, v41 dictionary)

| mechanic | v41 total | v41 bare | v40 total | v40 bare |
|---|---|---|---|---|
| DOUBLE | 838 | 46 | 838 | 52 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 46 | 150 | 46 |
| SLIDE | 95 | 20 | 95 | 20 |
| PEAK | 448 | 41 | 448 | 48 |
| VALLEY | 648 | 58 | 648 | 68 |
| WAVE | 1,191 | 9 | 1,189 | 9 |
| WEAVE | 902 | 14 | 900 | 16 |
| DUET | 880 | 42 | 880 | 47 |
| UNISON | 288 | 0 | 288 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 663 | 41 | 662 | 45 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 228 | 0 | 228 | 0 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 438 | 9 | 438 | 9 |
| EDGE | 403 | 8 | 403 | 8 |
| GAP | 415 | 6 | 415 | 6 |
| BRIDGE | 497 | 31 | 497 | 32 |
| TRIO | 360 | 7 | 360 | 7 |
| STUMBLE | 488 | 62 | 488 | 64 |
| DIP | 397 | 48 | 397 | 48 |
| QUAD | 210 | 8 | 210 | 8 |
| SPAN | 289 | 5 | 289 | 5 |
| LEAP | 319 | 8 | 319 | 8 |
| VAULT | 272 | 7 | 272 | 7 |
| TROUGH | 531 | 35 | 530 | 38 |
| CREST | 380 | 17 | 380 | 20 |
| RAVINE | 215 | 13 | 214 | 14 |
| RANGE | 224 | 16 | 224 | 16 |
| STRIDE | 235 | 6 | — | — |

- BOOKEND 228 / 43 palindromes / 185 non-palindromes. TAIL 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1).
- STRIDE by length: 3:19, 4:55, 5:67, 6:44, 7:30, 8:12, 9:8. Overlaps (STRIDE ∩ tag): WAVE 79, VALLEY 52, DOUBLE 51, WEAVE 50, CLUSTER 50, DUET 39, TROUGH 34, STUMBLE 27, PEAK 22, UNISON 17, SANDWICH 18, TRIO 16, TAIL 15, CREST 14, RAVINE 11, DIP 10, BRIDGE 9, DRY 8, RANGE 7, QUAD 6, STAIR 3, SLIDE 2, TWIN 2; zero with MIRROR / QUINTET / CHOIR / BOOKEND / EDGE / GAP / SPAN / LEAP / VAULT.
- Full-dictionary forge diff (v41 engine vs a STRIDE-disabled copy, neutral setup, anchor = word's last letter): **exactly 235 words changed scores** — the STRIDE set, no other word changed. (The first diff run reported 0 changed because it called the v41 `forgeWord` for both engines; the fixed run uses each engine's own functions.)
- Bare-list leavers v40→v41 (words that gained STRIDE and left a bare list): DOUBLE 52→46 (6: FUNNEL, HAPPEN, GORILLA, MITTENS, CONFETTI, NUGGET), PEAK 48→41 (7: BOTH, BRUSH, BUSH, HORN, INTO, KNIFE, TURN), VALLEY 68→58 (10: MARS, NEST, SLIM, THAN, THEN, THIN, ZEST, SNOWY, SPICY, SHINY), WEAVE 16→14 (3: HUMAN, LUNAR, TALON — TALON is a new word), DUET 47→42 (5: QUICK, STEADY, STEAM, HARLEQUIN, GLEAM), CLUSTER 45→41 (4: BUNCH, STICKY, STURDY, BRUNCH), BRIDGE 32→31 (1: SURGERY), STUMBLE 64→62 (2: STORY, STUDY), TROUGH 38→35 (3: LAWYER, SATINY, SAVORY), CREST 20→17 (3: EMBARK, ACTING, BISMUTH), RAVINE 14→13 (1: MELTING). No leavers elsewhere. TAIL+DOUBLE-only shrank 7→6 (MADNESS left — it is DOUBLE+TAIL+STRIDE now).
- WEAVE total 900→902: the two new WEAVE words are TALON and TOXIN (T-O-X-I-N alternates consonant/vowel). CLUSTER total 662→663: BRUNCH is the new CLUSTER word (it is also a STRIDE). TROUGH total 530→531: TOXIN is the new TROUGH word. RAVINE total 214→215: KINDLE is the new RAVINE word. WAVE total 1,189→1,191: KINDLE and TOXIN are the new WAVE words.

## Changed scores (all engine-replayed, seed 7, play-test conditions)

- STRIDE singles: THORN 23 [LINK STRIDE], LUMBER 33 [LINK STRIDE].
- STRIDE alley: THORN 23 → NIGHT 72 → TOUCAN 85, total 180, 3 strides, stride-alley badge granted. All three are LINKs, so the chain climbs to 3. NIGHT is VALLEY+CLUSTER+STRIDE; TOUCAN is DUET+TROUGH+STRIDE; only THORN is bare.
- Stacking: FOOTBALL 144→216 [LINK DOUBLE UNISON TWIN TAIL STRIDE], FULL 34→51 [LINK DOUBLE PEAK TAIL STRIDE], TEN 15→23 [LINK VALLEY WAVE WEAVE STRIDE], LETTER 24→37 [LINK DOUBLE BRIDGE STRIDE], STUDY 43→65 [THEME ANAGRAM STUMBLE STRIDE, total with DUSTY 82→104], TRAIN 24→36 [NEST VALLEY DUET STRIDE, alley total 47→59], BRAIN alley total 102→114 (BRAIN itself unchanged at +55).
- TAIL alley: FULL 51 → LULL 159 → LESS 28, total 238 (was 34/193/221).
- TROUGH alley: BASKET 39 → TROPICAL 57 → LAWYER 85, total 181 (was 39/57/56, total 152). LAWYER is no longer a bare TROUGH.
- CREST alley: INLETS 20 → STABLE 32 → EMBARK 99, total 151 (was 20/32/66, total 118). EMBARK is no longer a bare CREST.
- FUSE alley (blitz): TEN 13→20, so every total after it rises by 7: 222→229, 228→235, 1120→1127, 1202→1209, 1264→1271, 2053→2060. SUNSHINE 209 unchanged.
- TENANT chain: TEN 23 + ANT 5 + TENANT 357 = 385 (was 377). TENET chain: TEN 23 + TENET 183 = 206 (was 198).
- TON/NOT (both directions): TON 10→15, NOT 18→28, total 28→43. Both are LINK+SLIDE/STAIR+WEAVE+STRIDE (+ECHO on the second forge).
- Masters changed: JUMP 587→631 [MASTER THEME LINK WAVE STUMBLE STRIDE — JUMP is also a WAVE and a STUMBLE, which the first hand calc missed], FOOTBALL 716→824 [MASTER THEME LINK DOUBLE UNISON TWIN TAIL STRIDE], FULL 551→576 [MASTER THEME LINK DOUBLE PEAK TAIL STRIDE].
- New masters: THORN 535, LUMBER 549, KINDLE 682, TOUCAN 588.
- BRIDGE paragraph correction (found by the v40 bundle agent, fixed here, NOT in v40): CANVAS master is 581, not 554 (it changed in v37 with TROUGH). ALWAYS 588, CLOCK 586, CONCERT 559 engine-verified against the v41 engine — all unchanged.
- Must-not-regress (all verified identical): COOKIE 165, COFFEE 289, COMMITTEE 271, QUEUE 207, TEARDROP 175, SUCCESS 501, ACCESS 92, LEVEL 533, MADAM 666, THREAT 654, TRYST 355, SAUCE 69, WORDSMITH fresh forge 577, CIVIC master 1300, CLOCK master 586, RAINBOW master 646, RHYTHM master 921, ADVENTURE master 688, BOXING master 617, ACTIVE 54 / master 581, FACETIOUS 202 / master 803, SPRING 66 / master 566, VEHICLE 81 / master 622, DAMAGE master 665, POTATO 797, NETWORK master 613, INTERNAL master 571, HOSPITAL master 615.
- Neutral-setup controls (v41 engine vs STRIDE-disabled copy, anchor = last letter, no theme): COOKIE 110, COFFEE 193, COMMITTEE 180, QUEUE 138, TEARDROP 97, SUCCESS 501, FOOTBALL 96, ACCESS 61, LEVEL 533, MADAM 666, THREAT 297, TRYST 355, SAUCE 31, WORDSMITH 51 — all identical. (Neutral values are NOT play-test absolutes; play-test absolutes were verified separately by the browser play-test.)

## Levers

- Staged-stats `Object.assign` in `game/src/shots.js` (see "What changed"): shots.js 5,934 → 4,719 B (−1,215 B); dossier 163,831 → 162,671 B. Staged state verified byte-identical before/after via `snapshot-shots.mjs` (all four scenes: screen, score, stats, chain, anchor, message, newBadges).
- No other lever needed. The dossier was CUT before the lever: "[Cut at 163840 bytes: 0 files and 162 bytes of source left out.]" and shots.js's tail was missing from the dossier text. After the lever: no cut notice, all 12 game files' heads AND tails present.

## End screen

- LEVEL 172, Score 1145, 44 staged badges (counted from the list, not claimed; 0 STRIDE — the staged list is the frozen historical list, same as v40's 0 RANGE).
- Staged stats: Strides 3 (NIGHT, LETTER, TEN — engine-audited); Ranges 0.
- Stat lines, 16px Arial centered at 640 (measured in the browser with canvas measureText):
  - A: staged 1075.0px / two-digit 1190.7px — margin 44.6px/side (unchanged from v40).
  - B: staged 1070.1px / two-digit 1194.7px — margin 42.6px/side (worst; unchanged from v40).
  - C: staged 1066.8px / two-digit 1191.3px — margin 44.4px/side (was 989.4/1105.1 in v40 — gained "· Strides", still not the worst).
- All three lines fit at double-digit counters with margin. No re-balance needed.

## How-to and screenshots

- How-to: 55 lines (was 54), step 10.2→10.0. STRIDE bullet added; scoring line now ends "…a RAVINE pays ×1.5; a RANGE pays ×1.5; a STRIDE pays ×1.5; LINKs in a row…". All 55 lines fit (eyeballed in the re-shot screenshot).
- Screenshots (all < 256 KiB): 1-cover.jpg 106,710 B, 2-howto.jpg 246,250 B, 3-molten.jpg 114,884 B, 4-end.jpg 167,529 B.
- Level-select: 172 cards, all visible; last row (171 Toucan, 172 Grand Forge) bottoms clear of the BACK button (same y0 98 / card 36 geometry as v40; verified by reading the re-shot screenshot).
- Cover: TENANT 565 pts, all 8 tags visible; chain panel shows NIGHT "LINK VALLEY CLUSTER STRIDE" and TEN "VALLEY WAVE WEAVE STRIDE"; "Badges 0 / 98".

## Verification runs

- **Play-test: 958/958 ALL PASS** (run 3, on the final code; 933 v40 checks + 25 new: 8 new-level checks, 2 STRIDE singles + stride count + stride-smith badge, 3 alley scores + stride count + stride-alley badge, 8 master checks). Exit 0, no console/page/request errors. Daily master BLOOM, dailyBest 549.
  - Run 1: 939 PASS, 19 FAIL — all 19 were real STRIDE gains, each re-derived via node replay under the play-test's exact conditions before updating the check: TEN single 15→23, TENANT total 377→385, FUSE alley 222→229 / 228→235 / 1120→1127 / 1202→1209 / 1264→1271 / 2053→2060, TON 10→15 / NOT 28→43 (both directions), TRAIN 47→59 / BRAIN 102→114, LAWYER 152→181, EMBARK 118→151, FULL 34→51 (already updated before run 1), FOOTBALL 144→216 (already updated before run 1).
  - Run 2: 955 PASS, 3 FAIL — LETTER 24→37, STUDY total 82→104, TENET total 198→206 (TENET itself unchanged at +183; TEN now pays 23 instead of 15). All three re-derived via node replay before updating.
  - Run 3: 958/958 ALL PASS.
- **Soak: PASS** — score 292, forged 6, chain 6, redraws 0, no errors.
- **Determinism: PASS** — two main.ts runs produce byte-identical dossier.json (sha256 026d06e1…).
- **Fresh-dir: exit 0** — dossier 162,672 B, same as in-place.
- **Dossier: 162,672 / 163,840 B (1,168 B headroom, bytes via Buffer.byteLength).** All 12 game files' heads AND tails present in the dossier text (index.html + 11 files in game/src/).

## Bugs found + fixed

1. **Dossier cut at the cap (REAL, found by the dossier check — the build "passed" at 163,831 B but truncated shots.js).** The dossier text carried "[Cut at 163840 bytes: 0 files and 162 bytes of source left out.]" and shots.js's last 6 lines were missing. Fixed with the `Object.assign` lever (see Levers); dossier now 162,672 B with no cut notice and all 12 files' heads+tails present.
2. **Level-check off-by-one in the first play-test edit (caught before running).** The first edit kept "level 168 is Grand Forge" and added Thorn as 169 — but in v41 level 168 IS Thorn (Grand Forge moved to 172). Fixed to 168 Thorn / 169 Lumber / 170 Kindle / 171 Toucan / 172 Grand Forge before the first run.
3. **Duplicate daily master (caught by a config check before running).** The 8 appended daily masters included NIGHT, which was already in the list at index 74. Replaced with STREAM (a STRIDE word, in-dict, not previously a daily master). All 272 daily masters are unique and in the dictionary.
4. **First forge-diff run reported 0 changed words (harness bug, not an engine bug).** The diff script imported `forgeWord`/`startRound`/`pickTile` from the v41 engine and used them for both engines, so both runs scored with STRIDE. Fixed by importing each engine's own functions; the corrected run reports exactly 235 changed = the STRIDE set.
5. **Stale server kill self-match (recurring).** `pkill -f "http-server.*8081"` matched the exec command's own shell and SIGTERM'd it. Killed nothing; verified with `ss` that nothing was listening, then started a fresh server and curl-verified "172 themed levels" + STRIDE_MULTIPLIER before the play-test.
6. **README bare-list audit (found by engine audit, fixed in README only).** BRIDGE 32→31 (SURGERY left), STUMBLE 64→62 (STORY, STUDY left), TROUGH 530→531 total / 38→35 bare (LAWYER, SATINY, SAVORY left), CREST 20→17 (EMBARK, ACTING, BISMUTH left), RAVINE 214→215 total / 14→13 bare (MELTING left), CLUSTER 662→663, TAIL+DOUBLE-only 7→6 (MADNESS left), FULL 34→51, TAIL alley 221→238, LETTER 24→37. All four positional-family paragraphs updated from "six ways" to "seven ways" with STRIDE. CANVAS 554→581 (see Changed scores).
7. **Comment arithmetic (pre-existing sloppiness, fixed where touched).** The TEN comment listed 3 multipliers for a 4-multiplier value (missing WEAVE); the TON/NOT comments said 7/12 while the checks said 10/18 (missing WEAVE); the DUET alley comment said BRAIN 37 / total 84 while the checks said 102 (BRAIN contributes 55). All fixed to the replay-verified values; the checks themselves were already right in v40.

## Known issues / exposures

- **How-to leading (pre-existing, NOT a v41 regression).** 13px text on a 10.0px step (10.2px in v40) means descenders occasionally touch the next line's caps on zoom. A real fix needs a layout change and is deferred to a later version. The text remains readable and the play-test passes.
- **TWIN-section intro comment still says COFFEE 193 (pre-existing, stale since v25).** Play-test 289 is authoritative; left as-is.
- **INTERNAL is not a theme word in its own level** (the 'internal' theme does not contain 'internal') — pre-existing quirk; its master score 571 comes from LINK only.
- **How-to screenshot 246,250 B** — 15.9 KiB under the 256 KiB cap; the next mechanic's bullet will need a quality check.
- **Dossier headroom 1,168 B** — the next mechanic will need another compression lever first.
- **README bounty link** is a real Markdown link (`See [the bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).`) — verified, never revert to plain text.
- **Session IDs for the bundle brief (standing correction):** v3 = 52c325fc-fd44-4fda-a33e-7b9dbe6ce4cf (no hyphen in the last segment) and v8 = 95b1de3a-37a6-4f5e-9541-3e69a4b2097a (trailing "a"). The v39/v40 usage files already carry the real IDs; use the real IDs in any future session list.

## Files

- `~/workspace/more-bounties/word-game-20261204-v41/` — game, devtools (playtest.cjs, shots.cjs, soak.cjs, levelselect.cjs), README.md, VERIFICATION.md (this file).
- Screenshots in `screenshots/` (4 files, max 4). Level-select capture in `devtools/level-select.jpg`.
- Session: 4f3fdd70-e58d-4bfa-bf3d-47054425b57e.
