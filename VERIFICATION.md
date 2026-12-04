# LEXIFORGE v11 — verification

Built 2026-12-04. v11 of the word game (make.fun bounty
"Build a Word Game People Want to Play", $100 pool, deadline Dec 7 04:00
Beijing). v11 iterates v10: a new mechanic (STAIR), four new levels, 34
new dictionary words, two new badges, seven more Daily Forge masters.

## What changed vs v10

- **New mechanic — STAIR (×1.5, stacks):** a forged word whose letters
  climb in alphabetical order, each letter at least as high as the one
  before it (BELL, BEST, FIRST, GHOST, ALMOST — a word that climbs the
  alphabet like a staircase) pays ×1.5. A STAIR is intrinsic, like MIRROR
  and DOUBLE: it needs no earlier word, so it can fire on the very first
  forge of a round. It stacks with everything it can meet: BELL is a
  LINK, a DOUBLE and a STAIR at once; NOT is an ECHO and a STAIR; BEST
  is a LADDER and a STAIR. It can never be a LOOP or a MIRROR (a climbing
  word that starts and ends on the same letter can only be one letter
  repeated). Examples, all verified against the engine: FIRST 23 (LINK +
  STAIR); GHOST 26 (LINK + STAIR); BELL → BELT → BEST is a STAIR alley
  (19 / 36 / 55) with two LADDERs and the Stair Alley badge; TON → NOT
  is STAIR + ECHO (5 / 17), NOT never an ANAGRAM; MADAM is a LOOP and a
  MIRROR and counts zero STAIRs (59); ALMOST in the molten scene pays
  157 (LINK + STAIR + CHAIN x12, molten ×2). STAIR also lifts old
  words: ANT is a STAIR word, so TEN → ANT → TENANT now runs 5 / 10 /
  80 (ANT pays 5, not 3) and the three-FUSE Blitz alley ends at 461
  (68 / 72 / 78 / 254 / 278 / 305 / 461).
- **Content:** dictionary 3,731 → 3,765 words (34 added: 22 STAIR
  words — abhor, amp, befit, bells, chintz, cops, deft, deity, dewy,
  dill, dims, elms, fins, firs, flop, ghost, gilt, gins, girt, hilt,
  hips, hops — plus 12 other real words, among them 'mineral' for the
  cavern theme and 'ghost' for the STAIR showcase); campaign 48 → 52
  levels — new Zoo (master GIRAFFE), Cavern (CRYSTAL), Prairie
  (SUNFLOWER), Lagoon (MERMAID), slotted before Grand Forge, which is
  now level 52; 4 new 40-word theme lists (zoo, cavern, prairie,
  lagoon); badges 36 → 38 (Stair Smith, Stair Alley); Daily Forge
  masters 49 → 56 (+ SLATE, GRANITE, BASALT, PUMICE, SULFUR, PEBBLE,
  BOULDER — an eight-week rotation).
- **Counts:** anagram groups 197 → 202 (426 → 439 words); reverse pairs
  46 (unchanged); palindromes 36 (unchanged); compounds 186 (unchanged);
  words with a one-letter neighbour 1,671 → 1,698; words swallowing
  another dictionary word 1,740 → 1,768; STAIR words 112 → 134.
- **UI:** word-value preview and chain panel show the STAIR tag; end
  screens list "Stairs N"; how-to gains a STAIR paragraph and the scoring
  line; the title screen reads "52 themed levels" and "Badges 0 / 38";
  the level select is a 7-column grid (52 cards fit without shrinking)
  and its keyboard up/down moves by 7 to match.
- **README:** STAIR paragraph, 52 levels / 38 badges, 56 daily masters,
  scoring line, badges + bounty link unchanged.

## Bugs found and fixed during v11 verification

1. **My STAIR candidate list was sloppy:** 12 of the 34 added words are
   not STAIR words — 'pest', 'alum', 'ants', 'bits', 'bows', 'buns',
   'cots', 'cups', 'fits', 'hits', 'opts' (mostly -TS endings: T > S, so
   they descend at the end) and 'mineral' (added for the cavern theme).
   The dictionary is still correct — all 34 are real words, validated by
   importing the module, never by regex — but the STAIR count is 134,
   not the 144 I first claimed. Fixed the counts everywhere (config,
   README, playtest, this file).
2. **Level indices off by one in my smoke test** (Zoo is level 48, index
   47) and **a letter-value slip** (G is 2, not 4, so GHOST pays 26, not
   32). Test-script errors; the game was right.
3. **Staged-chain STAIR counts wrong in my first draft:** ANT is a STAIR
   word (A-N-T climbs) and DOOR is one too (D-O-O-R climbs) — play scene
   stairs 2 (BEST, ANT), end scene stairs 3 (DOOR, BEST, ANT), and the
   end scene has 2 LADDERs (EAT off CAT, BEST off BEAT), not 1. Caught by
   playing the staged chains through the engine; fixed the staged stats
   and comments.
4. **The FUSE playtest expectations went stale:** ANT is a STAIR word,
   so it pays 5 instead of 3, shifting the TENANT test 78 → 80 and the
   whole FUSE alley +2 (76 → 78, 252 → 254, 276 → 278, 303 → 305,
   459 → 461). The game was right; the test expectations were updated.
5. **How-to overflow:** adding the STAIR paragraph pushed the DAILY
   FORGE line onto the example-tile row (38 lines, last y 688, tiles at
   690). Fixed by merging the STAIR paragraph into one line (37 lines
   again, last y 674; widest line 1,184 px — the FUSE line, unchanged
   from v10).
6. **shots.cjs hardcoded the v10 directory** as its output root, so my
   first screenshot run wrote v11's shots into the v10 directory,
   overwriting v10's screenshots. Fixed the path, re-ran v11's shots,
   and restored v10's screenshots by re-running v10's shots.cjs against
   a v10 server (sizes match v10's VERIFICATION.md exactly).
7. **Level-select keyboard moved by 8** (the old 8-column grid) — fixed
   to 7 for the new 7-column grid.

Note on staged values: the end screen's Score 1145, Misses 1 and the play
scene's furnace 80% are illustrative freeze-frame values carried from
v9/v10, not the exact sums of the staged chains (the end chain's
no-molten total is 720 with CAT as a LINK, WORDSMITH 68 before its +500
master bonus; the play scene's 10-forge no-molten sum is 150). The
per-word +N values in the chain panel are base scores only (wordScore),
so they never sum to the total either — this is v9's design, unchanged.

## Verification

- **Headless smoke** (`/tmp/v11smoke.mjs`, Node imports the engine
  directly): **156/156 pass.** The first run had 9 failures — all
  test-script errors, the game was right: level indices off by one, the
  GHOST letter value, the STAIR candidate count, and the staged-chain
  STAIR counts (see bugs 1–3 above). Fixed the test, re-ran to 156/156.
  Verified numbers: FIRST 23, GHOST 26, BELL 19 / BELT 17 / BEST 19
  (total 55, 3 STAIRs, 2 LADDERs, Stair Alley badge), TON 5 / NOT 12
  (total 17, ECHO + STAIR, never ANAGRAM), MADAM 59 (LOOP + MIRROR,
  zero STAIRs), ALMOST 157 in the molten scene state; dictionary 3,765,
  0 dups, all 3–9 letters, 134 STAIR words, no STAIR word a palindrome;
  52 levels, 38 badges, 56 daily masters; every level master and daily
  master is in the dictionary; all four new theme lists are 40 words,
  all in the dictionary.
- **Staged-chain verification** (`/tmp/v11counts.mjs` — the three staged
  chains played through the engine, mechanic counts recomputed from the
  engine's own definitions): play chain 7 LINKs, 1 ANAGRAM (LATE of
  TEAL), 1 LADDER (EAT off CAT), 2 STAIRs (BEST, ANT), longest chain 7,
  TENANT preview 112; molten chain 11 LINKs, 1 DOUBLE (TELL), 1 ECHO
  (POT of TOP), 2 ANAGRAMs (LATE of TEAL, PLEA of LEAP), 2 LADDERs (EAT
  off CAT, TELL off TEAL), 1 STAIR (BEST), longest chain 11, ALMOST
  exactly 157 pts; end chain 13 LINKs, 2 LOOPs (MADAM, TENANT), 4
  DOUBLEs (LETTER, REED, DOOR, ROOD), 1 MIRROR (MADAM), 1 ECHO (ROOD
  of DOOR), 1 ANAGRAM (DAME of MEAD), 2 LADDERs (EAT off CAT, BEST off
  BEAT), 2 NESTs (BEAT of EAT, TENANT of TEN and ANT), 1 FUSE (TENANT),
  3 STAIRs (DOOR, BEST, ANT), longest chain ×8, 1 theme word (LETTER),
  WORDSMITH 68 + 500 = 568.
- **Browser play-test** (`devtools/playtest.cjs`, Chromium, served by
  `node serve.ts` on localhost:8081): **220/220 pass, 0 failures, exit
  0** (run twice). 197 v10 regression checks (6 FUSE expectations updated
  for the STAIR bonus) + 8 new level/content checks + 15 new STAIR
  checks. No console errors, no page errors, no external requests.
  Daily Forge today (2026-12-04) runs with master ANVIL; the daily
  master word ends the round and pays the +500 bonus (score 516, best
  recorded).
- **Soak** (`devtools/soak.cjs`, 60 s auto-play): **PASS** — 6 words
  forged, score 122, 0 redraws, no errors.
- **Determinism:** `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into
  fresh dirs — byte-identical output, both exit 0. Dossier 859,347 B
  (v10: 837,705 B).
- **Fresh-dir exit 0:** the two determinism runs were into fresh output
  dirs, both exit 0.
- **Screenshots** (`devtools/shots.cjs`, seed 7): all four staged shots
  under 256 KiB — 1-cover.jpg 94,303 B, 2-howto.jpg 226,641 B,
  3-molten.jpg 111,604 B, 4-end.jpg 106,269 B. Eyeballed: cover shows
  level 44 Beach with TENANT being built ("worth ~112 pts · LOOP! ·
  NEST! · FUSE!") and the chain panel showing BEST STAIR and ANT STAIR;
  how-to shows the STAIR paragraph and the full scoring line, DAILY
  FORGE clear of the tiles, nothing cut off; molten shows ALMOST
  previewed as "worth ~157 pts · LINK! · STAIR! · CHAIN x12" under a
  MOLTEN banner; end shows LEVEL 52 Grand Forge COMPLETE, score 1145,
  "Theme words 1 · Linked words 13 · Loops 2 · Doubles 4 · Mirrors 1 ·
  Echoes 1", "Anagrams 1 · Ladders 2 · Nests 2 · Fuses 1 · Stairs 3",
  "Longest link chain ×8", 12 badges including Stair Smith, buttons
  fully visible.

## Verdict vs v10

**Better.** v11 keeps everything v10 had (all 197 regression checks pass,
with only the six FUSE score expectations moved +2 by the new STAIR
bonus) and adds a genuinely new wordplay layer — STAIR turns the
alphabet itself into a scoring surface: 134 words in the dictionary
already climb, so the mechanic fires from the very first forge of any
round, and it stacks with LINK, DOUBLE, ECHO, ANAGRAM, LADDER, NEST
and FUSE (BELL → BELT → BEST is a 55-point alley built from one idea;
ALMOST is a 157-point molten word). It also adds 4 levels, 34 words and
2 badges of content, an eight-week Daily Forge rotation, a cleaner
7-column level select, and fixes seven defects found while verifying
(three of them my own counting errors, two pre-existing staging traps:
the shots.cjs hardcoded path and the level-select keyboard step). No
mechanic, mode or level was removed; nothing regressed.

## Hand-in

- `main.ts` (Node, type-stripping) copies `game/` into the output dir and
  writes `dossier.json`; deterministic, no network, no libraries.
- Not pushed, not bundled — the parent handles those.
