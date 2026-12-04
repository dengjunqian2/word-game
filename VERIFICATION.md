# LEXIFORGE v37 — Verification

Built 2026-12-04 from a copy of v36 (no .git). NOT pushed, NOT bundled, NOT submitted.

## What changed vs v36

### New mechanic — TROUGH (×1.5, stacks)
A forged word whose letters fall, rise, fall, then rise again
(BASKET, MARKET, TRAVEL, HARVEST — exactly three direction
changes, the first a descent, no flat adjacent pair) pays ×1.5.
The dictionary holds **530 TROUGH words** (11.6%; by length
5:194, 6:197, 7:100, 8:32, 9:7 — counted on the v37 dictionary;
528 on the v36 dictionary, +2 from the new words BASIN and
WICKER). Engine-counted overlaps on the v37 dictionary
(strict TROUGH ∩ each intrinsic tag): WAVE 194, WEAVE 137,
DUET 113, BRIDGE 92, CLUSTER 79, GAP 75, SANDWICH 68, EDGE 60,
TRIO 60, VAULT 56, BOOKEND 48, LEAP 42, QUAD 39, SPAN 16,
MIRROR 11, CHOIR 4, DRY 3, QUINTET 1, DOUBLE 0, STAIR 0, SLIDE
0, PEAK 0, VALLEY 0, UNISON 0, TWIN 0, TAIL 0, STUMBLE 0, DIP 0.
**38 TROUGH-and-nothing-else ("bare") words** (BASKET CARPET
DANGER FACTOR FAMILY FATHER GARDEN GATHER HARVEST JACKET MARKET
MELODY SPIRAL TRAVEL SPINACH CASHEW BADGER BANKER DANCER LAWYER
JASPER GARNET SHOVEL TROWEL MAGNET MIDWAY BAKERY CAVORT SATINY
SAVORY SIGNAL SPINEL SNORKEL DAMPER TROPICAL BANTER VERTICAL
MEDALIST) — 0.8% of the dictionary, far above the 50-word
threshold in total and far below degenerate: the mechanic fires
on roughly one word in nine, so it is a find, not a given.
TROUGH is the fall-first twin of CREST and the two-valleys
member of the slope family: STAIR (climb), SLIDE (fall), PEAK
(rise then fall), VALLEY (fall then rise), WAVE (zigzag),
STUMBLE (climb with one dip), and now TROUGH (fall, rise, fall,
then rise again). A TROUGH can never be a STAIR, a SLIDE, a
PEAK or a VALLEY (three direction changes is none of those
shapes) — but it stacks with everything else, and it stacks
hardest with the bare lists: 38 bare words stay bare, but every
other mechanic's bare list shrinks, because a word that was
X-and-nothing-else is now X-and-TROUGH (see the bare-list
deltas below).

TROUGH was engine-counted on the v36 dictionary before
committing: **528 total, 38 bare** (strict definition, no
flats; the loose definition, flats skipped, gives 627 total,
38 bare — the loose count is reported only to show the
definition's sensitivity, never used for the census). The
detector in detectors.js was diffed against the probe's strict
function on the same dictionary: **0 diffs; 528 total, 38
bare on the v36 dictionary**. Other candidates engine-counted
the same way on the v36 dictionary and not chosen: CREST
strict 376/19 bare, loose 451/19 (the fall-first twin was
chosen over CREST for twice the bare words — 38 vs 19 — a
total in the VALLEY band, and everyday bare words for levels
and masters; note the bare count is 19 under all three
definitions, vs v36's note of 25 — unexplained, possibly their
bare check predated a tag; the engine's 19 is authoritative
here), SIX (|first−last| == 6) 230/12 bare (too thin, and it
breaks the "six ways" positional framing — ARCH was already
rejected at 198/20 in v30), PENTA 80/3 bare (too thin, same
count as on v35), TERRACE 50/0 bare (every one is a DOUBLE +
STAIR by construction), SHELF 34/0 bare, ASCRUN 26/1 bare,
DESCRUN 8/0 bare, HEADDOUBLE 2/0 bare. TROUGH was chosen
because it is intrinsic (needs no earlier word), common enough
to matter (530), rare enough to be a find (11.6%), a real word
shape (two valleys, verifiable by eye on the tile row), the
fall-first twin of the slope family, and it yields a real alley
(BASKET → TROPICAL → LAWYER) and four real masters. Hand
arithmetic is unreliable — the engine decides, and every
changed score below was re-derived by replaying the exact
play-test context through the v37 engine (v37replay.mjs /
v37batch.mjs), never by hand: LEVEL 533 not hand-computed 532,
RADAR 133 not 133.5, PLANET master 559 not 558 — the engine
floors the exact non-integer product, so replay, never hand
arithmetic, is authoritative.

Engine-verified scores (v37replay.mjs — engine output, never
hand arithmetic; every value below is the cumulative
engine.score after replaying the play-test's exact forge
context: same startRound mode/level, same anchor, same racks,
same order):
- Harness validated first: control replays matched v36 exactly
  on unaffected words (COOKIE 165, COFFEE 289, COMMITTEE 271,
  QUEUE 138, TEARDROP 175 single, SUCCESS 501, FOOTBALL 144,
  ACCESS 92, CIVIC master 1300, CLOCK master 586, WORDSMITH
  fresh forge 577, LIAISON 103 — the engine floors 69×1.5,
  NOT 104).
- Changed singles (v36 → v37): SAUCE 46 → **69**, LEVEL 355 →
  **533**, RADAR 89 → **133**, LISTEN 20 → **29**, SILENT 42 →
  **61**, ENLIST 58 → **77**, INLETS 75 → **94**, THREAT 460 →
  **654**, TENET 137 → **198**, TENANT 258 → **377**, MADAM
  444 → **666**, PAPER 89 → **133**, PALACE 49 → **73**,
  TRYST 237 → **355**, PARENT 26 → **39**, MASTER 26 → **39**,
  TORNADO non-LINK 29 → **43** (replayed with anchor A; the
  LINK value is 65), REPLACE non-LINK 26 → **39** (replayed
  with anchor R the LINK value is 59 — the README's 26 is the
  non-LINK forge; either way ×1.5). Cover-scene TENANT
  (staged cover state, anchor T, streak 9, chainCombo 0, heat
  80): 377 → **565**, computed by forging TENANT in the staged
  cover state itself.
- Changed alleys (own points, v36 → v37): LION chain 397 →
  **575**, SUN reset 415 → **593**; FUSE alley TENANT 823 →
  **1120**, TEAR 905 → **1202**, DROP 967 → **1264**,
  TEARDROP 1756 → **2053** (molten ×2 + LEAP); DRY alley TRYST
  128 → **171**, PSST 180 → **223**; CLUSTER alley TRYST 370 →
  **513**, THREE 512 → **655** (THREE itself unchanged — the
  +143 is TRYST's TROUGH carried into the cumulative total);
  EDGE alley SILENT 73 → **80** (own 16 → 23); GAP alley
  ROCKET 86 → **102** (own 31 → 47); TRIO alley LIKELY 95 →
  **121** (own 51 → 77), LIVELY 142 → **191** (own 47 → 70);
  QUAD alley REPLACE 112 → **127** (own 29 → 44), VEHICLE 155
  → **170** (VEHICLE itself unchanged — the +15 is REPLACE's
  TROUGH carried into the cumulative total); VAULT alley
  MASTER 26 → **39**, RAINBOW 104 → **157** (own 78 → 118),
  WINTER 146 → **220** (own 42 → 63); TROUGH alley BASKET 39
  → TROPICAL-cum **96** (own 57) → LAWYER-cum **152** (own
  56), 152 points for three TROUGHs.
- Changed masters (v36 → v37): RADAR 900 → **1100**, ROCKET
  559 → **588**, LISTEN 529 → **544**, TOGETHER 659 → **739**,
  CANVAS 554 → **581**, TORNADO 565 → **597**, VICTORY 581 →
  **622**, PLANET 539 → **559**, VENDOR 549 → **573**, MENTOR
  539 → **559** (all ten are TROUGH words now, each +500
  master bonus applied after the ×1.5). New masters: BASKET
  **559**, CARPET **549**, JACKET **593**, MELODY **559**
  (each THEME + LINK + TROUGH + MASTER +500; JACKET is also a
  theme word). Daily master for 2026-12-04 is **AGREE**,
  dailyBest **574** (74+500; v36's was COFFEE 789) — the
  rotation shifted because the list grew: day-of-year 338 %
  240 = 98 (AGREE) vs 338 % 232 = 106 (COFFEE) in v36.
- New TROUGH singles: BASKET **39** (LINK + TROUGH), MELODY
  **39** (LINK + TROUGH). TROUGH alley BASKET **39** →
  TROPICAL-cum **96** → LAWYER-cum **152** (troughs 3,
  trough-alley badge).
- Must-not-regress, all verified unchanged: COOKIE 165, COFFEE
  289, COMMITTEE 271, QUEUE 138, TEARDROP 175 (single; the
  FUSE-alley TEARDROP is 2053, see above), SUCCESS 501,
  FOOTBALL 144, ACCESS 92, CIVIC master 1300, CLOCK master
  586, WORDSMITH fresh forge 577 (staged bestWordScore 603 and
  staged score 1145 are frozen display values, never derived
  — do NOT "fix" them). Four v36 must-not-regress values
  MOVED in v37 because the words are TROUGH words — they are
  in the changed lists above, not regressions: LEVEL 355 →
  533, MADAM 444 → 666, THREAT 460 → 654, TENANT FUSE 258 →
  377.

### More content
- Dictionary 4,576 → **4,580 words** (+4, all verified missing
  from the dictionary first by importing the module, all real
  English, all ≤9 letters): BASIN, GULLY, WICKER, HYMN. Side
  effects, all engine-counted (each of the 4 new words forged
  through the v37 engine in a fresh round, tags read off):
  BASIN WAVE + WEAVE + TROUGH; GULLY DOUBLE + CLUSTER +
  STUMBLE; WICKER VAULT + TROUGH; HYMN WAVE + DRY + CLUSTER +
  STUMBLE. Census deltas, reconciled word by word against
  those tags: DOUBLEs 837 → 838 (GULLY), WAVEs 1,183 → 1,185
  (BASIN, HYMN), WEAVEs 895 → 896 (BASIN), DRYs 33 → 34
  (HYMN), CLUSTERs 659 → 661 (GULLY, HYMN), STUMBLEs 486 →
  488 (GULLY, HYMN), VAULTs 271 → 272 (WICKER). STAIRs 150,
  SLIDEs 95, PEAKs 448, VALLEYs 648, DUETs 879, UNISONs 288,
  TWINs 35, QUINTETs 17, CHOIRs 47, BOOKENDs 227, TAILs 193,
  SANDWICHes 434, EDGEs 401, GAPs 414, BRIDGES 496, TRIOs 360,
  DIPs 397, QUADs 210, SPANs 289, LEAPs 319, palindromes 43
  unchanged.
- Bare-list side effects of TROUGH (engine-counted on the v37
  dictionary; every leaver below was verified a TROUGH word by
  the engine — exactly 3 direction changes, first a descent,
  no flats): bare BRIDGE 72 → **50** (CANCEL CANVAS GENDER
  HARBOR HELMET VICTIM WITHIN BALSAM SORCERY GEYSER BARBER
  FARMER JESTER BARKER ZIGZAG MARMOT ZESTER HELPER FANTASY
  JERSEY SANDAL PHARMACY left); bare CLUSTER 85 → **76**
  (PARSLEY PANTRY HAMSTER PENALTY SPRUCE WRENCH PASTRY
  DAYLIGHT SKETCH left); bare DUET 87 → **73** (SOCIAL SOURCE
  SPECIAL VIRTUAL VISUAL FAUCET SLEIGH TOUCAN TROUGH RETAIL
  BANQUET CARIBOU POUNCE TRANQUIL left); bare EDGE 32 → **18**
  (MARGIN MENTAL SHOWER SILENT SILVER SINGER SORBET SMOLDER
  SOCKET THERMOS SCAMPER SLITHER SERVANT SCARLET left); bare
  GAP 31 → **14** (LISTEN PLAYER POWDER RESULT ROCKET THUNDER
  VORTEX TIMBER PASTOR ROBUST TANKER VIBRANT NICKEL LICHEN
  POSTER PLASTER RACKET left); bare LEAP 30 → **22** (PARENT
  PENCIL PERMIT PLANET POCKET VENDOR NECTAR VICTOR left); bare
  QUAD 20 → **19** (REPLACE left); bare SANDWICH 32 → **26**
  (GALAXY LIBRARY RARELY REMEDY BASALT SCENERY left); bare
  SPAN 15 → **14** (VICTORY left); bare TRIO 13 → **9**
  (LIKELY MAHOGANY LIVELY SOMEBODY left); bare VAULT 31 →
  **16** (MASTER OBJECT WHISPER WINTER YOGURT WANDER MENTOR
  WASHER PADLOCK SHOWMAN TRAGEDY SHARPEN GERBIL SILKEN THERAPY
  left); bare WAVE 93 → **83** (MAYBE SHOCK SINCE THICK TRUCK
  UNTIL BANJO LANCE CARGO MINCE left); bare WEAVE 27 → **24**
  (LEMONADE CABINET EDITOR left). Bare DOUBLE 52, STAIR 46,
  SLIDE 20, PEAK 48, VALLEY 68, BOOKEND 4, DIP 48, STUMBLE 64
  unchanged; bare TAIL+DOUBLE-only 7 unchanged (COMPASS
  SNOWBALL SNOWFALL DISPELL MADNESS BADNESS GLADNESS). Bare
  TROUGH 38 (see above). No word was removed; only the "bare"
  label moved, because TROUGH is now a mechanic.
- Campaign 152 → **156 levels**: new Basket (master BASKET,
  B...T, LINK+TROUGH+theme), Carpet (CARPET, C...T,
  LINK+TROUGH+theme), Jacket (JACKET, J...T,
  LINK+theme+TROUGH), Melody (MELODY, M...Y,
  LINK+TROUGH+theme), all goal 14 / 240 s, slotted before
  Grand Forge (now level 156, index 155); 4 new 40-word themes
  (basket, carpet, jacket, melody — all verified 40 unique,
  all in the dictionary, none over 9 letters; the boxing theme
  still decodes byte-identical to v36's). All level themes and
  masters verified in the dictionary; 156 unique masters of
  156.
- Badges 88 → **90**: + trough-smith (forge a TROUGH word),
  trough-alley (forge 3 TROUGH words in one round).
- Daily Forge masters 232 → **240**: + DANGER, FACTOR,
  FAMILY, FATHER, GATHER, MARKET, SPIRAL, TRAVEL (all in the
  dictionary, all bare TROUGH words; the other 30 bare
  TROUGHs stay as spares). Today's daily master (2026-12-04)
  is **AGREE**, verified in the browser play-test (dailyBest
  574).
- **README stale figures fixed (all re-derived from the v37
  engine before use)**: every TROUGH-affected score, census
  total and bare list in the README was updated from the v37
  census and replay scores (39 replacements + the new TROUGH
  paragraph + 3 follow-up fixes found by a second sweep:
  the SANDWICH paragraph's MADAM 444, the CLUSTER alley's
  TRYST 287 / total 512, and the TRIO paragraph's MADAM 444
  — all three were missed by the first pass because the
  play-test does not score-check those mentions; a final
  extraction of every "(N points)" mention in the README found
  11 TROUGH-word mentions, all carrying v37 values). The
  README's census table now reads from the v37 census (see the
  "Verification results" census line); the v36 README's
  VAULT 271/31, LEAP 30, SPAN 15, QUAD 20, TRIO 13, BRIDGE
  72, GAP 31, EDGE 32, SANDWICH 32 figures are all superseded.

### Layout — end screen, how-to, level-select
- **End screen, still balanced (no regression):** the stats
  lines are 3 lines (statLines() in render.js). Line A is 11
  counters (Theme…Choirs), line B is now 14 (Bookends…Troughs
  — "· Troughs N" joined line B), line C is 13 (Fuses…Misses).
  Measured in Chromium at 16px Arial with every counter set to
  99 (two digits; Arial digits are tabular, so 10 and 99 render
  at the same width): line A 922.1px, line B 1194.7px, line C
  1105.1px — all fit the 1280px canvas (worst margin 42.7px
  each side, on line B; v36's worst was 87px on line C). Line B
  grew 1100.1 → 1194.7 with the 14th counter; line C is
  unchanged at ~1105. The staged single-digit values measure
  1070.1px. Re-shot and eyeballed: "LEVEL 156 — Grand Forge
  COMPLETE!", Score 1145, WORDSMITH +603, Chain ×8, "Spans 1 ·
  Leaps 1 · Vaults 0 · Troughs 3", all 44 staged badges
  (Trough Smith + Trough Alley last), buttons (PLAY AGAIN /
  LEVELS / TITLE) fully visible with clearance.
- **How-to screen (50 lines, was 49):** the TROUGH bullet was
  added after VAULT ("• TROUGH — a word whose letters fall,
  rise, fall, then rise again (BASKET, MARKET, TRAVEL,
  HARVEST) pays ×1.5; two valleys in one word."); the scoring
  line now ends "…SPAN, LEAP, VAULT, TROUGH each pay ×1.5;
  …" — measured in Chromium (12px Arial): right edge
  1219.4px, shorter than v36's shipped 1230.8px (the
  unshortened version overflowed to 1288.1px, past the 1280
  canvas edge — caught by measurement before shipping); the
  line step went 11.3 → 11.0px so the count grows by one
  without moving the tile row. Last baseline 138 + 49 × 11.0
  = 677, tile row at 690 — ~13px clearance. Re-shot and
  eyeballed: all 50 lines legible, TROUGH bullet + scoring
  line with TROUGH, DAILY FORGE line clear of the tile row,
  BACK clear. Screenshot 240,647 B — only ~21.5 KB under the
  256 KiB cap; watch it next version.
- **Level-select grid at 156 levels — no code change needed:**
  the v36 compaction (title y 66, y0 100, card height 38)
  already fits 16 rows; re-shot level-select verified all 156
  cards visible (last row: 151 Boxing, 152 Basket, 153
  Carpet, 154 Jacket, 155 Melody, 156 Grand Forge), BACK
  button clear below the last row. A new level count can break
  the level-select screen — check the grid geometry after any
  level-count change.
- **Staged end scene level:** the end shot's `startRound` used
  hardcoded index 151, which was Grand Forge (level 152) in
  v36 but is Basket (level 152) in v37 — fixed to index 155 so
  the shot is "LEVEL 156 — Grand Forge COMPLETE!" again,
  matching the Legend badge ("Finish level 156, Grand Forge")
  and the finale framing. Staged stats gained `troughs: 3`
  (MADAM, TRYST, TENANT — engine-audited) and the stats line B
  gained "· Troughs N" as its 14th counter; the staged badge
  count is 44 (trough-smith + trough-alley added — the staged
  chain forges 3 TROUGH words so the engine would grant both;
  the count was verified against the actual list, not
  trusted). Staged chains engine-audited on the v37
  dictionary: the end chain holds 3 TROUGHs (MADAM, TRYST,
  TENANT), 0 VAULTs, 1 LEAP (RAIN); the cover chain holds 1
  TROUGH (TRYST), 0 VAULTs, 1 LEAP (RAIN); the molten chain
  holds 0 TROUGHs, 0 VAULTs, 4 LEAPs (RAIN, TOP, POT, LEAP).
  Verify staged-chain counts with the engine, never trust
  prose — including this file's predecessors.
- **Legend badge text:** config.js said "Finish level 152,
  Grand Forge" — fixed to "Finish level 156, Grand Forge".
  The grant itself is index-based (`levelIndex ===
  LEVELS.length - 1`), so it was already correct; only the
  description was stale. Same character count, so the dossier
  size is unchanged by the fix. The MODES campaign description
  ("156 themed levels…") was updated the same way.

### Worth-line clip — REAL BUG, found by eyeballing the cover (FIXED)
The cover screenshot showed the current-word tag line clipped
by the chain panel: "worth ~565 pts · LOOP! · NEST! · FUSE! ·
BOOKEND! · SANDWICH! · QUAD! · TROUG" — the "H!" of TROUGH!
hidden behind the panel. Measured in Chromium (16px Arial):
the v37 line is 710.8px wide (right edge 880.8), the v36 line
613.9px (right edge 783.9); the chain panel starts at x=860,
so the line has 678px and v37 overflows it by ~33px. Fix in
render.js: the worth line now measures itself and shrinks the
font to fit (16px → computed size, 12px floor) when it would
exceed 678px — TENANT renders at 15px (666.4px, right edge
836.4). The fix is general, not TROUGH-specific: any future
many-tag word shrinks instead of clipping. Re-shot cover
verified: "worth ~565 pts · LOOP! · NEST! · FUSE! ·
BOOKEND! · SANDWICH! · QUAD! · TROUGH!" fully visible.
Lesson: a new mechanic's tag lands on the cover's busiest
line — eyeball the cover after every mechanic, and measure
the line, don't assume it still fits.

### Dossier cap — no new lever needed (but headroom is thinning)
v36's dossier text measured **158,238 B** (5,602 B headroom).
Implementing TROUGH and the new content cost a net +2,682 B
(the render.js shrink-to-fit fix added ~498 B of that), so
the final dossier text re-measured **160,920 B, 2,920 B
headroom, NO cut line** — measured on the FINAL code (after
the render fix). Every one of the 12 game files' heads AND
tails verified present in dossier.json text (index.html,
audio.js, config.js, detectors.js, engine.js, input.js,
letters.js, main.js, random.js, render.js, shots.js,
words.js). README.md / VERIFICATION.md are NOT in game/ so
they don't count toward the cap. screenshots/ holds exactly 4
files; the level-select shot stays in devtools/. Headroom is
now 2,920 B — the next mechanic will very likely need a
compression lever (the v36 levers are spent: LEVELS compact
rows, BADGES compact rows, DAILY_MASTERS one string, THEMES
base-36 indices, hint fields derived) or a quality cut on the
how-to screenshot (240,647 B, ~21.5 KB under its own cap).

### Tooling fixes (same traps as v11–v36)
- shots.cjs + soak.cjs + levelselect.cjs paths pointed at v36 —
  fixed to v37 before running (sed).
- **Stale-server trap (new this session):** a v36 server (pid
  10638, started 12:51) still held port 8081 when the v37
  server was started, so `node serve.ts` failed EADDRINUSE and
  the first play-test run (17 PASS, then a crash at the content
  evaluate: `LEVELS[152] is undefined`) ran against the v36
  game. Fixed by killing the stale server and verifying the
  live server serves v37 (curl: "156 themed levels",
  TROUGH_MULTIPLIER present) before re-running. The server
  died again later in the session (connection refused) and was
  restarted the same way. Lesson: always verify the server
  serves the version under test before a play-test run — a
  stale server silently tests the wrong game.
- **`.mjs` + `require`:** the fix script v37fixtest.mjs was
  written with `const fs = require('fs')` and failed with
  "require is not defined in ES module scope" — .mjs files
  need `import fs from 'node:fs'`. Fixed; the script then ran.
- **The fix script updated check NAMES but not assertions
  (new this session):** v37fixtest.mjs changed the 45 failing
  check names to the new scores but left the `includes('Score
  OLD')` assertion literals untouched, so play-test run 3
  failed the same 45 checks with the actual score already
  matching the new name. Fixed with line-targeted sed on all
  45 assertions (34 'Score NN' literals + 10 master `===
  OLD` comparisons + 1 RAINBOW alley literal); run 4 passed
  858/858. Lesson: a check has a name AND an assertion — a
  fix script must update both, and a run that fails with the
  actual value equal to the expected value means the
  assertion, not the game, is stale.
- **The TWIN-section intro comment still says COFFEE 193**
  (the v25–v27 value; COFFEE is 289 since v28) — pre-existing
  stale, out of TROUGH's scope, left as-is; the play-test
  check (289) is authoritative. Do not "fix" it by hand
  without a replay. (Repeated from v36; still true.)
- **The v29 note's CLOCK master figure (557) was stale** — the
  README's 586 is right (verified in-browser). The note, not
  the game, was wrong; no game change needed. (Repeated from
  v36; still true.)

## Bugs found this session
- **Worth-line clip (see Layout above):** the 8-tag TENANT
  preview overflowed the chain panel by ~33px at 16px.
  Fixed with shrink-to-fit in render.js; cover re-shot and
  verified.
- **MEMORY.md background job rewrote the word-game paragraph
  with STALE figures again during the v37 build** (v26 as
  "current candidate", COOKIE 110, MADAM 296, dossier
  163,442) — do NOT trust MEMORY.md's word-game paragraph;
  VERIFICATION.md on disk is the source of truth. (Repeated
  from v36; still true.)

## Verification results
- **Analyze** (v37probe.mjs / v37probe2.mjs / v37themes.mjs /
  v37census.mjs / v37replay.mjs / v37batch.mjs / v37readme.mjs /
  v37measure.cjs): TROUGH / CREST / SIX / PENTA / TERRACE /
  SHELF / ASCRUN / DESCRUN / HEADDOUBLE census before
  committing (TROUGH strict 528, 38 bare on the v36
  dictionary; CREST strict 376/19, loose 451/19; SIX 230/12;
  PENTA 80/3; TERRACE 50/0; SHELF 34/0; ASCRUN 26/1; DESCRUN
  8/0; HEADDOUBLE 2/0); detector diffed against the probe (0
  diffs, 528/38 on the v36 dict); TROUGH census 530 (38 bare)
  with overlaps on the v37 dictionary; all 4 new themes
  verified (40 unique, in dict, ≤9 letters; boxing theme
  decodes byte-identical to v36); all 4 new words verified
  missing first (by importing the module); all 8 new daily
  masters and all 4 new level masters in the dictionary;
  daily masters unique (240), level masters 156 unique of 156;
  badge-id uniqueness (all 90 unique); full mechanic census
  (DOUBLE 838, MIRROR 43, STAIR 150, SLIDE 95, PEAK 448,
  VALLEY 648, WAVE 1,185, WEAVE 896, DUET 879, UNISON 288,
  TWIN 35, DRY 34, QUINTET 17, CLUSTER 661, CHOIR 47, BOOKEND
  227, TAIL 193, SANDWICH 434, EDGE 401, GAP 414, BRIDGE 496,
  TRIO 360, STUMBLE 488, DIP 397, QUAD 210, SPAN 289, LEAP
  319, VAULT 272, TROUGH 530 — every drift from v36
  reconciled word by word against the 4 new words; see the
  side-effects note above); bare lists re-derived (DOUBLE 52,
  STAIR 46, SLIDE 20, PEAK 48, VALLEY 68, WAVE 83, WEAVE 24,
  DUET 73, CLUSTER 76, BOOKEND 4, SANDWICH 26, EDGE 18, GAP
  14, BRIDGE 50, TRIO 9, STUMBLE 64, DIP 48, QUAD 19, SPAN
  14, LEAP 22, VAULT 16, TROUGH 38, TAIL+DOUBLE-only 7);
  BOOKEND split re-derived (227 / 43 / 184); TAIL breakdown
  re-derived from the v37 dictionary (by length 3:12, 4:61,
  5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18,
  F:15, O:6, Z:5, D:2, G:1; both sum to 193); README bare
  lists + totals + score mentions re-verified against the
  fresh census and replay scores (v37readme.mjs + a second
  sweep + a stale-figure grep: **0 stale figures**; the final
  "(N points)" extraction found 11 TROUGH-word mentions, all
  v37-correct); how-to line count (50); end-screen stats lines
  measured in Chromium (line A 922.1, line B 1194.7, line C
  1105.1 at two-digit counters, worst margin 42.7px/side;
  staged single-digit values 1070.1px); staged chains audited
  (end 3 TROUGHs / 0 VAULTs / 1 LEAP, cover 1 / 0 / 1, molten
  0 / 0 / 4); worth line measured (710.8px at 16px, 666.4px
  at 15px after the fix, right edge 836.4 < 860). ALL PASS,
  exit 0.
- **TROUGH scores** (v37replay.mjs / v37batch.mjs): all 45
  changed play-test sequences re-derived through the engine
  (see "Engine-verified scores" above); control replays
  matched v36 exactly on unaffected words. The LEVEL/RADAR/
  PLANET hand values (532 / 133.5 / 558) were all wrong — the
  engine's 533 / 133 / 559 are authoritative.
- **Play-test** (devtools/playtest.cjs, in Chromium against
  http://localhost:8081): **ALL PASS, 858 checks, exit 0** —
  run TWICE on the final game code: run 6 (ALL PASS 858/858,
  exit 0) and run 7 (ALL PASS 858/858, exit 0). Runs 4 and 5
  also passed 858/858 but ran BEFORE the render fix, so they
  do not count as final-code runs. Run 2 was 813 PASS + 45
  FAIL (the 45 TROUGH-affected checks, all replay-verified
  before updating); run 3 was 813 PASS + 45 FAIL (same 45 —
  the fix script had updated the check names but not the
  assertion literals; see Tooling). Run 1 ran against a stale
  v36 server (see Tooling) and does not count. 858 = v36's 833
  + 25 new (the TROUGH section, the 4 new levels' content and
  master checks, and the expanded daily list). No console,
  page or request errors in any run.
- **Soak** (devtools/soak.cjs, re-run on the final code):
  score 259, forged 6, level-done, 0 errors, 0 redraws.
  **SOAK PASS.**
- **Screenshots** (devtools/shots.cjs + levelselect.cjs): all 4
  under 256 KiB — cover 106,068 B (Badges 0/90, TENANT preview
  565 pts with all 8 tags visible after the shrink-to-fit
  fix), how-to 240,647 B (50 lines, TROUGH bullet + scoring
  line ending "…VAULT, TROUGH each pay ×1.5", DAILY FORGE
  clears tile row), molten 114,876 B (MOLTEN 18s, score 742,
  chain shows TOP/POT/LEAP with LEAP tags), end 164,961 B
  ("LEVEL 156 — Grand Forge COMPLETE!", Score 1145, "Spans 1
  · Leaps 1 · Vaults 0 · Troughs 3", "Legend — Finish level
  156", 44 badges). Level-select re-shot: all 156 cards
  visible (last row: 151 Boxing, 152 Basket, 153 Carpet, 154
  Jacket, 155 Melody, 156 Grand Forge), BACK clear. All
  eyeballed.
- **Determinism**: dossier.json byte-identical across two
  MAKEFUN_OUTPUT_DIR runs, exit 0 both times; fresh-dir exit
  0.
- **Dossier** (final code): text **160,920 / 163,840 B (2,920
  B headroom)**, measured in BYTES via Buffer.byteLength; all
  12 game files' heads AND tails present; 4 screenshots in
  output.

## Verdict
**v37 is BETTER than v36.** One new mechanic (TROUGH, the
two-valleys member of the slope family — letters fall, rise,
fall, then rise again, exactly three direction changes, first
a descent, no flats), +4 dictionary words (4,576 → 4,580), +4
campaign levels (152 → 156), +2 badges (88 → 90), +8 Daily
Forge masters (232 → 240), daily master AGREE 574, and one
real fix: the cover's worth line no longer clips its 8th tag
(shrink-to-fit in render.js, general, not TROUGH-specific).
All final gates pass on the final code: play-test ALL PASS
858/858 (runs 6 and 7, both on the final code), soak PASS,
determinism byte-identical,
fresh-dir exit 0, dossier 160,920 / 163,840 B. Ready for
bundle; do NOT bundle, push, upload or submit from this
session.
