# LEXIFORGE v12 — verification

Built 2026-12-04. v12 of the word game (make.fun bounty
"Build a Word Game People Want to Play", $100 pool, deadline Dec 7 04:00
Beijing). v12 iterates v11: a new mechanic (SLIDE), four new levels, 67
new dictionary words, two new badges, seven more Daily Forge masters.

## What changed vs v11

- **New mechanic — SLIDE (×1.5, stacks):** a forged word whose letters
  fall in alphabetical order, each letter at most as high as the one
  before it (WON, POND, ROOF, WOLF — a word that slides down the
  alphabet) pays ×1.5. A SLIDE is the STAIR's twin and its mirror
  image: where a STAIR climbs, a SLIDE falls — and the two can never
  meet in one word. A SLIDE is intrinsic, like MIRROR, DOUBLE and
  STAIR: it needs no earlier word, so it can fire on the very first
  forge of a round. It stacks with everything it can meet: WON is a
  LINK and a SLIDE at once; TON is an ECHO and a SLIDE; TOLD is a NEST
  and a SLIDE; SOLD and WOLD are LADDERs and SLIDEs. It can never be a
  LOOP or a MIRROR (a falling word that starts and ends on the same
  letter can only be one letter repeated), and it can never be a STAIR.
  Examples, all verified against the engine: WON 14 (LINK + SLIDE,
  Slide Smith badge); TOLD → SOLD → WOLD is a SLIDE alley (13 / 27 /
  52) with two LADDERs and the Slide Alley badge; NOT → TON is SLIDE +
  ECHO (7 / 19), TON never an ANAGRAM; OLD → TOLD is SLIDE + NEST
  (9 / 23); MADAM is a LOOP and a MIRROR and counts zero SLIDEs (59);
  ALMOST in the molten scene still pays 157 (LINK + STAIR + CHAIN x12,
  molten ×2). SLIDE also lifts old words: REED and ROOD were already
  SLIDEs in the dictionary, so the end chain's per-word points moved
  (REED 16 → 24, ROOD 33 → 49) and the end chain total is now 762
  (v11: 720); the play chain total is now 167 (v11: 150), because TONE
  replaced TORN and TEN lost its LINK after it.
- **Content:** dictionary 3,765 → 3,832 words (67 added: 60 in the
  first chunk — 59 SLIDE words plus TORN, which is a real word but not
  a SLIDE — plus 'fan', 'void', 'poof', 'pooh', 'yule', 'wonk' for the
  new themes, plus 'won', added after the first probe failed because
  WON was not in the dictionary yet; 'told' was already in the
  dictionary, so the SLIDE alley needed no new word for it); campaign
  52 → 56 levels — new Festival (master FIREWORK), Swamp (CROCODILE),
  Tundra (WALRUS), Reef (OCTOPUS), slotted before Grand Forge, which
  is now level 56; 4 new 40-word theme lists (festival, swamp, tundra,
  reef); badges 38 → 40 (Slide Smith, Slide Alley); Daily Forge
  masters 56 → 63 (+ MOUNTAIN, RIVER, OCEAN, FOREST, DESERT, ISLAND,
  VOLCANO — a nine-week rotation).
- **Counts:** anagram groups 202 → 208 (439 → 453 words); reverse
  pairs 46 → 48; palindromes 36 (unchanged); compounds 186 → 190;
  words with a one-letter neighbour 1,698 → 1,748; words swallowing
  another dictionary word 1,768 → 1,810; STAIR words 134 (unchanged);
  SLIDE words 28 → 88 (60 new: 59 from the first chunk plus 'won').
- **UI:** word-value preview and chain panel show the SLIDE tag; end
  screens list "Slides N"; how-to gains a SLIDE paragraph and the
  scoring line; the title screen reads "56 themed levels" and
  "Badges 0 / 40"; the level select still fits in the 7-column grid.
- **README:** SLIDE paragraph, 56 levels / 40 badges, 63 daily
  masters, scoring line, TENANT corrected 70 → 112 points (the cover
  scene's chain — the 70 was stale since v10), badges + bounty link
  unchanged.

## Bugs found and fixed during v12 verification

1. **My first SLIDE candidate list was sloppy, twice:** 'TOP' is not a
   SLIDE (O < P, it rises at the end) and 'TORN' is not one either
   (O < R), so the first ECHO + SLIDE example (POT → TOP) and the
   first play-chain insert (TON after BEST) were both wrong. The
   engine caught both: TOP forged with zero slides, and TON made TEN a
   LADDER of itself (T-O-N vs T-E-N differ by one letter), which would
   have broken the staged LADDER counts. The fixes are TONE (T-O-N-E,
   a true SLIDE that TEN cannot be a LADDER of, since the lengths
   differ) in both staged chains, and NOT → TON for the ECHO + SLIDE
   test (TON is the reverse of NOT and its letters fall). Every
   mechanic-word claim is now checked against the engine's own
   definition, never by hand — the same lesson as v11's STAIR list.
2. **WON was not in the dictionary:** the first SLIDE probe failed
   with "Not a word" (the forge returned ok:false). 'won' is a real
   word, a SLIDE, an anagram of NOW/OWN and the word WONK swallows —
   added it, and the probe then gave 14 (LINK + SLIDE).
3. **Level indices off by one in my smoke test again** (Festival is
   level 52, index 51) — test-script error; the game was right.
4. **Staged-chain SLIDE counts wrong in my first draft:** PLEA, REED
   and ROOD are SLIDE words too (they were already in the dictionary),
   so the molten scene has 2 SLIDEs (PLEA, SOFA), not 1, and the end
   scene has 3 (REED, ROOD, TONE), not 1. Caught by playing the staged
   chains through the engine; fixed the staged stats and comments.
5. **A wrong example in the how-to text:** the SLIDE line said
   "(WON, POND, ROOF, WORD)" but WORD is not a SLIDE (O < R, it rises
   in the middle). Fixed to WOLF in render.js and in the matching
   comments in config.js and engine.js, and re-ran the screenshots.
6. **soak.cjs still read the v10 words file** (a hardcoded path left
   from an earlier copy). Fixed to the v12 path before running it —
   the same hardcoded-path trap as v11's shots.cjs.

Note on staged values: the end screen's Score 1145, Misses 1 and the
play scene's furnace 80% are illustrative freeze-frame values carried
from v9/v10, not the exact sums of the staged chains (the end chain's
no-molten total is 762 with CAT as a LINK, WORDSMITH 68 before its +500
master bonus; the play chain's 11-forge no-molten sum is 167). The
per-word +N values in the chain panel are base scores only (wordScore),
so they never sum to the total either — this is v9's design, unchanged.

## Verification

- **Headless smoke** (`/tmp/v12smoke.mjs`, Node imports the engine
  directly): **176/176 pass, 0 failures.** The first run had 6 failures — all
  test-script or counting errors, the game was right: level indices off
  by one, and the staged-chain SLIDE counts (see bugs 3–4 above).
  Fixed the test, re-ran to 176/176.
- **Staged-chain verification** (`/tmp/v12counts.mjs` — the three staged
  chains played through the engine, mechanic counts recomputed from the
  engine's own definitions): play chain 7 LINKs, 1 ANAGRAM (LATE of
  TEAL), 1 LADDER (EAT off CAT), 2 STAIRs (BEST, ANT), 1 SLIDE (TONE),
  longest chain 7, TENANT preview 112; molten chain 11 LINKs, 1 DOUBLE
  (TELL), 1 ECHO (POT of TOP), 2 ANAGRAMs (LATE of TEAL, PLEA of
  LEAP), 2 LADDERs (EAT off CAT, TELL off TEAL), 1 STAIR (BEST), 2
  SLIDEs (PLEA, SOFA), longest chain 11, ALMOST exactly 157 pts; end
  chain 13 LINKs, 2 LOOPs (MADAM, TENANT), 4 DOUBLEs (LETTER, REED,
  DOOR, ROOD), 1 MIRROR (MADAM), 1 ECHO (ROOD of DOOR), 1 ANAGRAM
  (DAME of MEAD), 2 LADDERs (EAT off CAT, BEST off BEAT), 2 NESTs
  (BEAT of EAT, TENANT of TEN and ANT), 1 FUSE (TENANT), 3 STAIRs
  (DOOR, BEST, ANT), 3 SLIDEs (REED, ROOD, TONE), longest chain ×8, 1
  theme word (LETTER), WORDSMITH 68 + 500 = 568.
- **Browser play-test** (`devtools/playtest.cjs`, Chromium, served by
  `python3 -m http.server 8081` on localhost:8081): **245/245 pass, 0
  failures, exit 0** (run twice). 220 v11 regression checks (1 STAIR
  expectation updated: TON now forges for 7, not 5, because it gained
  the SLIDE bonus; the TON → NOT total is now 19, not 17) + 9 new
  level/content checks + 16 new SLIDE checks. No console errors, no
  page errors, no external requests. Daily Forge today (2026-12-04)
  runs with master QUARTZ; the daily master word ends the round and
  pays the +500 bonus (score 552, best recorded).
- **Soak** (`devtools/soak.cjs`, 60 s auto-play): **PASS** — 6 words
  forged, score 117, 0 redraws, no errors.
- **Determinism:** `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into
  fresh dirs — byte-identical output, both exit 0. Dossier 879,525 B
  (v11: 859,347 B).
- **Fresh-dir exit 0:** the two determinism runs were into fresh output
  dirs, both exit 0.
- **Screenshots** (`devtools/shots.cjs`, seed 7): all four staged shots
  under 256 KiB — 1-cover.jpg 94,353 B, 2-howto.jpg 234,039 B,
  3-molten.jpg 111,611 B, 4-end.jpg 110,278 B. Eyeballed: cover shows
  level 44 Beach with TENANT being built ("worth ~112 pts · LOOP! ·
  NEST! · FUSE!") and the chain panel showing TONE LINK SLIDE, BEST
  STAIR and ANT STAIR; how-to shows the SLIDE paragraph with the
  corrected WOLF example and the full scoring line, DAILY FORGE clear
  of the tiles, nothing cut off; molten shows ALMOST previewed as
  "worth ~157 pts · LINK! · STAIR! · CHAIN x12" under a MOLTEN banner
  with SOFA forged as "SLIDE ×1.5" and PLEA tagged "LINK ANAGRAM
  SLIDE"; end shows LEVEL 56 Grand Forge COMPLETE, score 1145,
  "Theme words 1 · Linked words 13 · Loops 2 · Doubles 4 · Mirrors 1 ·
  Echoes 1", "Anagrams 1 · Ladders 2 · Nests 2 · Fuses 1 · Stairs 3 ·
  Slides 3 · Misses 1", "Longest link chain ×8", 13 badges including
  Slide Smith, buttons fully visible.

## Verdict vs v11

**Better.** v12 keeps everything v11 had (all 220 regression checks pass,
with only the one TON score expectation moved +2 by the new SLIDE
bonus) and adds a genuinely new wordplay layer — SLIDE turns the
alphabet's downward slope into a scoring surface, the exact mirror of
STAIR: 88 words in the dictionary already fall, so the mechanic fires
from the very first forge of any round, and it stacks with LINK,
DOUBLE, ECHO, ANAGRAM, LADDER, NEST and FUSE (TOLD → SOLD → WOLD is
a 52-point alley built from one idea; NOT → TON is an ECHO and a SLIDE
at once; OLD → TOLD is a NEST and a SLIDE). It also adds 4 levels, 67
words and 2 badges of content, a nine-week Daily Forge rotation, and
fixes six defects found while verifying (three of them my own counting
errors, two pre-existing staging traps: the soak.cjs hardcoded path and
the stale TENANT 70 in the README). No mechanic, mode or level was
removed; nothing regressed.

## Hand-in

- `main.ts` (Node, type-stripping) copies `game/` into the output dir and
  writes `dossier.json`; deterministic, no network, no libraries.
- Not pushed, not bundled — the parent handles those.
