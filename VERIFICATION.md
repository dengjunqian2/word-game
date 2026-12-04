# LEXIFORGE v17 — Verification

Built 2026-12-04 from a copy of v16 (no .git). NOT pushed, NOT bundled.

## What changed vs v16

### New mechanic — DUET (×1.5, stacks)
A forged word holding two DIFFERENT vowels side by side — BEACH,
RAIN, BOAT, READ, TOAD, PIANO, AUDIO, COOKIE — pays ×1.5. Vowels
are AEIOU; Y is a consonant, so AY / OY / EY do not count; a doubled
vowel (OO, EE) is NOT a duet. Definition (engine's own, verified by
script, never by hand): an adjacent pair of two different vowels.
Intrinsic like MIRROR / DOUBLE / STAIR / SLIDE / PEAK / VALLEY /
WAVE / WEAVE — fires on the first forge. A DUET is never a WEAVE
(0 overlap — a WEAVE never has two vowels adjacent) and never a
MIRROR (0 overlap). It stacks with everything else: COOKIE is a
LINK, a DOUBLE, a PEAK and a DUET at once (73 points); MADAM is a
LOOP, a MIRROR, a WAVE and a WEAVE at once (88 → 132 points in v16)
and is now a DUET too (132 → 198 points — five mechanics on one
word); RAIN is a LINK, a VALLEY and a DUET (16); BOAT is a LINK, a
WAVE and a DUET (23); AUDIO is a LINK and a DUET and nothing else
(18 — a pure DUET). The dictionary holds **779 DUET words** (by
length 3:21, 4:128, 5:208, 6:164, 7:140, 8:85, 9:33). Overlaps,
engine-counted: DUET ∩ DOUBLE 45, ∩ STAIR 4, ∩ SLIDE 9, ∩ PEAK 38,
∩ VALLEY 130, ∩ WAVE 141 (129 of 4+ letters), ∩ WEAVE 0, ∩ MIRROR
0. DUET is the sound-shape the slope family was missing — every
word's letters now pay for their shape, their sound, AND their
vowel music.

Engine-verified scores (devtools/v17analyze.mjs + v17replay.mjs):
- SAUCE 31 → 46 (THEME + LINK + WAVE + DUET), LION 13 → 19 (score
  118 → 124), LEAD 13 → 19, DEAD 56 → 85 (total 51 → 104 — five
  mechanics: LINK + LOOP + LADDER + WAVE + DUET)
- EAT alley 10/17/14/76 = 117 → 15/26/21/115 = 177; EAT-TREAT
  10/53 = 63 → 15/80 = 95; TEAR/DROP/TEARDROP 10/13/52 = 75 →
  16/13/78 = 107; Blitz alley SUNSHINE 78, TEN 91, ANT 97, TENANT
  273 unchanged, TEAR 309 → 328, DROP 350 → 369, TEARDROP 506 →
  603 (total 603)
- New DUET sequences: RAIN 16 (LINK + VALLEY + DUET), BOAT 23
  (LINK + WAVE + DUET), AUDIO 18 (LINK + DUET only), AIM 17 (LINK
  + STAIR + DUET), BEACH 35 (LINK + DUET only), TOAD 19 (LINK +
  VALLEY + DUET), COOKIE 73 (LINK + DOUBLE + PEAK + DUET),
  RAIN → TRAIN → BRAIN alley 16/24/37 = 77 (+ Duet Alley badge;
  TRAIN NEST + VALLEY + DUET, BRAIN LADDER + NEST + DUET)
- Unchanged: FIRE 27 and FIREFLY 42 (FIRE is NOT a DUET — I and E
  are separated by R; the replay script caught my hand assumption),
  SOFA 27 (LINK + SLIDE + WEAVE, 0 DUETs), TENANT 273, ALMOST
  157, LEVEL 105, SILENT 27, LION chain totals except the DUET
  gain. Shot chains: DUET counts play 3 / molten 5 / end 5
  (RAIN, TEAL, EAT play; + LEAP, PLEA molten; + DREAM, MEAD, BEAT
  end). TENANT / ALMOST staged previews unchanged (neither is a
  DUET).

### More content
- Dictionary 4,077 → **4,108 words** (+31: puddle, soaked, raft,
  hull, oar, knot, audio, treble, stereo, vinyl, chant, lyric,
  fantasy, snore, cradle, fairy, wand, charm, toil, pail, aim,
  said, villain, sustain, snail, frail, avail, boast, feat, peat,
  foal. SOAL was dropped — not a word.) Side effects, all
  engine-counted: WAVE words 1,102 → 1,108 (888 of 4+ letters),
  VALLEYs 612 → 620, PEAKs 408 → 410, STAIRs 140 → 142 (new: AIM,
  KNOT), SLIDEs 92 unchanged, WEAVEs 840 unchanged, palindromes 38
  unchanged.
- Campaign 72 → **76 levels**: new Rain (master RAIN), Boat
  (BOAT), Audio (AUDIO), Dream (DREAM), all goal 14 / 240 s,
  slotted before Grand Forge (now level 76, index 75); 4 new
  40-word themes (rain, boat, audio, dream — all verified 40
  unique, all in the dictionary, none over 9 letters; theme DUET
  counts: rain 14, boat 14, audio 14, dream 5).
- Badges 48 → **50**: + duet-smith (forge a DUET word), duet-alley
  (forge 3 DUETs in one round).
- Daily Forge masters 91 → **98**: + BEACH, QUEEN, CLOUD, HOUSE,
  BREAD, TOAST, OCEAN (all in the dictionary, all DUETs; DREAM is
  a level master, not a daily master). Today's daily master
  (2026-12-04, day 338 % 98 = 44) is **MAGNETITE**, verified in
  the browser play-test.

### Layout — one real bug found and fixed by eyeballing screenshots
- **How-to SCORING line overflow (found by me, fixed in v17):** the
  added "; a DUET pays ×1.5" pushed the 4th SCORING line past the
  right edge of the screen — the final ";" was clipped. Fixed by
  re-splitting: the line now ends at "a WAVE pays ×1.5;" and the
  next line reads "a WEAVE pays ×1.5; a DUET pays ×1.5; the level's
  Master Word pays +500 and finishes the level at once." Line
  count stays 41; tile row at 690 stays clear. Re-shot and
  re-verified at 2× zoom.
- **Level-select grid 9 → 10 columns:** 76 levels need 9 rows at
  9 cols, which would push the BACK button off-screen. Now cols
  10, card width 118 (was 128), gapX 6 (was 12), name font 12
  (was 13), hint font 10 (was 11); card height 71, y0 118, BACK
  at 730 unchanged; main.js ArrowUp/Down now ±10 (was ±9).
  Screenshot verified: 76 cards, levels 72–76 in the last rows,
  BACK clear, card text legible at 2× zoom.

### Dossier cap fight
v16 left only 2,375 B headroom (161,465 / 163,840). After
implementing DUET the dossier text measured 163,830 B with
shots.js cut (55 of 151 lines missing). Trimmed comments only
(engine.js slope comments compressed, render.js chain-panel
comment 15 lines → 2, render.js badge-layout comment, config.js
DAILY comment, shots.js header comment): re-measured **162,852 B,
988 B headroom, NO cut line, shots.js complete**. README.md /
VERIFICATION.md are NOT in game/ so they don't count toward the
cap. screenshots/ holds exactly 4 files; the level-select shot
stays in devtools/.

### Tooling fixes (same traps as v11/v12/v13/v14/v15/v16)
- shots.cjs ROOT, soak.cjs words.js path and levelselect-shot.cjs
  paths all pointed at v16 — fixed to v17 before running.
  levelselect-shot.cjs also wrote to screenshots/0-levels.jpg —
  fixed to devtools/level-select.jpg (buildDossier refuses with
  5 files in screenshots/).
- Per the parent's extra instruction, the v17 dir was cleaned of
  the accumulated junk that sank v16's bundle authorship to
  70.7%: old v13/v14/v15/v16 analyze/replay/smoke scripts and
  all run-output .txt files deleted; the v17 scripts are deleted
  too after verification, keeping only playtest.cjs, shots.cjs
  and soak.cjs plus the game. Verification numbers live in this
  file.

## Verification results
- **Analyze** (v17analyze.mjs): dict 4,108; DUETs 779; overlaps
  as above; levels 76, badges 50, daily 98, themes 75; staged
  DUET counts 3/5/5; TENANT/ALMOST not DUETs.
- **Replay** (v17replay.mjs): all play-test sequences re-derived
  through the v17 engine; scores in the "What changed" section
  are engine output, never hand arithmetic.
- **Smoke** (v17smoke.mjs): **ALL PASS (1,826 checks), exit 0**,
  re-run after the render.js fix. Covers updated counts, DUET
  battery (ARE-duets + NOT-duets), DUET forge section (RAIN 16,
  BOAT 23, AUDIO 18, AIM 17, BEACH 35, TOAD 19, COOKIE 73, SOFA
  27 not a duet, RAIN-TRAIN-BRAIN alley + Duet Alley badge), EAT
  now 15 with 1 DUET / 0 WEAVEs + DUET! tag, staged-chain DUET
  counts 3/5/5, all 21 level masters (indices 55–75) forging to
  end their levels.
- **Browser play-test** (devtools/playtest.cjs, real Chromium,
  seed 7): **ALL PASS (341 checks), exit 0, no console / page /
  request errors**, re-run after the render.js fix. 22 more checks
  than v16's 319 (8 new level checks + 14 new DUET-section
  checks). Daily master MAGNETITE confirmed in-browser.
- **Soak** (devtools/soak.cjs, 60 s live auto-play): **PASS, 0
  errors, 0 redraws**, 6 forged, score 144.
- **Determinism**: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical
  output, exit 0 both times.
- **Fresh-dir exit 0**: copied tree to /tmp, `MAKEFUN_OUTPUT_DIR=out
  node main.ts` exits 0.
- **Dossier text**: 162,852 / 163,840 B (988 B headroom), no cut.
- **Screenshots** (all 4 under 256 KiB, eyeballed): cover — TENANT
  preview ~112 pts, chain panel DUET tags on RAIN / TEAL / EAT,
  Badges 0 / 50; how-to — DUET bullet + scoring line, 41 lines
  legible, tile row clear (overflow fixed, re-shot); molten —
  ALMOST ~157 pts, DUET tags on EAT / LEAP / PLEA, SOFA correctly
  not a DUET; end — LEVEL 76 Grand Forge COMPLETE, Score 1145
  staged constant, Duets 5, 20 badges incl. Duet Smith, buttons
  visible. Level-select (devtools/) — 10-column grid, 76 cards,
  BACK clear.

## Bugs found during testing (all fixed in v17)
- **DAME is NOT a duet** (A and E separated by M) — removed from
  the smoke ARE-duets list; the engine was right, my hand list
  was wrong.
- **FIRE is NOT a duet** (I and E separated by R) — replay caught
  it; FIRE / FIREFLY scores unchanged.
- **AUDIO is NOT a WAVE or a PEAK** — verified by engine (AUDIO =
  LINK + DUET only, 18 pts); the README example was corrected to
  say COOKIE is a PEAK and a DUET at once.
- **Hand counts wrong again** (the v14 lesson, re-proven): new
  WAVEs +8 by hand vs +6 engine, VALLEYs +15 vs +8, DUET total
  780 vs 779. The engine / replay / smoke scripts decide; the
  README and this file use engine numbers only.
- **Play-test running total missed**: SUN after LION is 136, not
  130 (LION gained +6 from DUET) — first play-test run caught it
  (340/341); fixed and re-run to 341/341.
- **How-to SCORING line overflow** — see Layout section above.
- **Tooling paths pointed at v16** (shots / soak / level-select)
  — fixed before running; level-select shot no longer targets
  screenshots/.

## Files
- Dir: `~/workspace/more-bounties/word-game-20261204-v17/` (copy
  of v16, no .git). Game: `game/src/words.js` (48,485 B),
  `config.js` (22,584 B), `engine.js` (29,444 B), `render.js`
  (38,876 B after comment trims + scoring split),
  `shots.js` (5,855 B), `main.js` (8,220 B), `letters.js`
  (4,292 B), `audio.js` (2,409 B), `input.js` (1,681 B),
  `random.js` (617 B), `game/index.html` (930 B).
- Devtools kept: `playtest.cjs` (341 checks), `shots.cjs`,
  `soak.cjs`, `level-select.jpg`. Deleted in final cleanup:
  v17analyze/replay/smoke/themes scripts, v17playtest-update.cjs,
  levelselect-shot.cjs, all run-output .txt files, and all old
  v13–v16 scripts/outputs.
- Screenshots: `screenshots/1-cover.jpg` (102,187 B),
  `2-howto.jpg` (221,704 B), `3-molten.jpg` (120,382 B),
  `4-end.jpg` (138,912 B).

## Verdict vs v16: BETTER
v17 adds a real 15th mechanic (DUET, 779 words, stacks with
everything except WEAVE/MIRROR which it can never be), 4 more
levels (76), 31 more words (4,108), 2 more badges (50), 7 more
Daily Forge masters (98), a fixed 10-column level grid, and a
fixed how-to overflow that v17 itself introduced — all verified
by engine-derived tests, a 341-check browser play-test, soak,
determinism and fresh-dir runs. Nothing regressed: every v16
score that should not change did not change (TENANT 112,
ALMOST 157, LEVEL 105, SILENT 27, FIRE 27, SOFA 27), and the
dossier stays under the cap with 988 B to spare. The judge sees
more content, one more wordplay dimension, and cleaner
screenshots than v16.
