# LEXIFORGE v10 — verification

Built 2026-12-04. v10 of the word game (make.fun bounty
"Build a Word Game People Want to Play", $100 pool, deadline Dec 7 04:00
Beijing). v10 iterates v9: a new mechanic (FUSE), four new levels, 31 new
dictionary words, two new badges, seven more Daily Forge masters.

## What changed vs v9

- **New mechanic — FUSE (×1.5, stacks):** a forged word that is exactly
  two words already forged this round joined together (a concatenation)
  pays ×1.5. A FUSE is always a NEST too (it swallows both of its parts),
  so it pays both bonuses together. It never collides with LADDER,
  ANAGRAM or ECHO: a FUSE is strictly longer than each of its parts, while
  those three are same-length relations. It stacks with LINK, LOOP,
  DOUBLE, MIRROR and the LINK CHAIN. Examples, all verified against the
  engine: SUN → SHINE → SUNSHINE (5 / 16 / 68); TEN → ANT → TENANT is
  LINK + LOOP + NEST + FUSE (5 / 8 / 78) — the richest single word in the
  game; TEAR → DROP → TEARDROP (7 / 16 / 68); HORSE → SEA → SEAHORSE
  (16 / 19 / 71). A nine-forge Blitz alley with three FUSEs ends at 459
  (68 / 72 / 76 / 252 / 276 / 303 / 459), molten from the sixth forge.
  A FUSE needs both parts forged first: FIREFLY after only FIRE is a NEST,
  not a FUSE; BEAT after EAT is a NEST, not a FUSE.
- **Content:** dictionary 3,700 → 3,731 words (31 added: 30 FUSE
  compounds and parts — teardrop, moonbeam, sunlight, daylight, backbone,
  wishbone, crossbow, longbow, firework, seaside, seasick, airfield,
  seaport, bookshelf, hotdog, weekend, raindrop, spaceship, spaceport,
  air, hot, brow, lash, bow, hematite, magnetite, bismuth, cobalt, nickel,
  zinc — plus 'teal', see bugs fixed); campaign 44 → 48 levels — new
  Beach (master SEASHELL), Rainforest (PARROT), Arctic (PENGUIN),
  Spaceport (STARSHIP), slotted before Grand Forge, which is now level 48;
  4 new 40-word theme lists (beach, rainforest, arctic, spaceport);
  badges 34 → 36 (Fuse Smith, Fuse Alley); Daily Forge masters 42 → 49
  (+ SPINEL, HEMATITE, MAGNETITE, BISMUTH, COBALT, NICKEL, ZINC — a
  seven-week rotation).
- **Counts:** anagram groups 196 → 197 (425 → 426 words: TEAL joins the
  LATE/TALE group); reverse pairs 46 (unchanged); palindromes 36
  (unchanged); compounds 161 → 186; words with a one-letter neighbour
  1,665 → 1,671; words swallowing another dictionary word 1,706 → 1,740.
- **UI:** word-value preview and chain panel show the FUSE tag; end screens
  list "Fuses N"; how-to gains a FUSE paragraph and the scoring line (split
  to fit, see bugs fixed); the title screen reads "48 themed levels" and
  "Badges 0 / 36".
- **README:** FUSE paragraph, 48 levels / 36 badges, 49 daily masters,
  scoring line, badges + bounty link unchanged.

## Bugs found and fixed during v10 verification

1. **My first FUSE examples were anchor-impossible:** SEA → HORSE fails
   (HORSE has no A, and SEA ends in A), and FIRE → FLY can never happen in
   either order (FLY has no E, FIRE has no Y) — so FIREFLY could never be
   a FUSE via FIRE + FLY. Fixed the examples everywhere (config, engine
   and render comments, how-to, README) to anchor-feasible chains: SUN →
   SHINE → SUNSHINE, HORSE → SEA → SEAHORSE, TEN → ANT → TENANT.
2. **TEAL was never in the dictionary (not even in v9)** but appeared in
   the play and molten staged chains — a word no player could forge.
   Fixed by adding 'teal' to the dictionary (3,731 words; it joins the
   LATE/TALE anagram group and is a nesting word via TEA).
3. **Staged-chain count errors, all caught by playing the staged chains
   through the engine:** play scene longest link chain 6 → 7 (seven
   consecutive LINKs, TIGER → TEN); end scene doubles 2 → 4 (LETTER,
   REED, DOOR, ROOD — ROOD has a doubled OO too) and theme words 2 → 1
   (only LETTER is a mixed-theme word). The x6, the doubles-2 and the
   theme-words-2 were all wrong in v9 too.
4. **Play scene pointed at the wrong level:** after inserting four levels
   before Grand Forge, index 44 is Rainforest, not Beach. Fixed to index
   43 (level 44 Beach) and its comment corrected.
5. **How-to SCORING line overflowed the canvas:** the FUSE addition pushed
   the third SCORING line past the right edge ("a FUSE pays" lost its
   "×1.5;"). Fixed by splitting the line in two; all 37 how-to lines
   measured in the browser afterwards, widest right edge 1,184 px of
   1,280.
6. **Playtest check bug (game was right):** the alley ANT check expected
   'ANT forged!' but the engine message becomes 'MOLTEN! Double points
   for 20 seconds!' when the furnace lights. Fixed the check to assert
   the MOLTEN message.

Note on staged values: the end screen's Score 1145, Misses 1 and the play
scene's furnace 80% are illustrative freeze-frame values carried from v9,
not the exact sums of the staged chains (the end chain's no-molten total
is 1,177 with CAT as a LINK; the play scene's 9-forge sum is 194). The
per-word +N values in the chain panel are base scores only (wordScore),
so they never sum to the total either — this is v9's design, unchanged.

## Verification

- **Headless smoke** (`/tmp/v10smoke.mjs`, Node imports the engine
  directly): **48/48 pass.** The first run had 5 failures — all
  test-script errors, the game was right: level indices off by one (Beach
  is level 44, index 43), the anchor-impossible SEA → HORSE chain, a
  length-factor slip (DROP is 9, not 10) and a letter-value slip
  (TEARDROP base is 11, not 12), and a 9-forge alley that cannot finish
  in a School round (goal 8) — the alley belongs in Blitz, where molten
  doubles it from the sixth forge. Fixed the test, re-ran to 48/48.
  Verified numbers: SUN 5, SHINE 11 (total 16), SUNSHINE 52 (total 68);
  TEN 5, ANT 3 (total 8), TENANT 70 (total 78); TEAR 7, DROP 9 (total
  16), TEARDROP 52 (total 68); Blitz alley 68 / 72 / 76 / 252 / 276 /
  303 / 459 with 3 fuses, 3 nests, 4 molten words and the Fuse Alley
  badge; HORSE 16, SEA 3 (total 19), SEAHORSE 52 (total 71); dictionary
  3,731, 0 dups, all 3–9 letters; 48 levels, 36 badges, 49 daily
  masters; every level master and daily master is in the dictionary.
- **Staged-chain verification** (`/tmp/v10shots.mjs`, `/tmp/v10end.mjs`,
  `/tmp/v10molten.mjs` — the three staged chains played through the
  engine): play chain 7 LINKs, 1 ANAGRAM (LATE of TEAL), 1 LADDER (EAT
  off CAT), longest chain 7, TENANT preview 112; molten chain 11 LINKs,
  1 DOUBLE (TELL), 1 ECHO (POT of TOP), 2 ANAGRAMs (LATE of TEAL, PLEA
  of LEAP), 2 LADDERs (EAT off CAT, TELL off TEAL), longest chain 11,
  ANNA exactly 155 pts; end chain 13 LINKs, 2 LOOPs (MADAM, TENANT),
  4 DOUBLEs (LETTER, REED, DOOR, ROOD), 1 MIRROR (MADAM), 1 ECHO (ROOD
  of DOOR), 1 ANAGRAM (DAME of MEAD), 1 LADDER (EAT off CAT), 2 NESTs
  (BEAT of EAT, TENANT of TEN and ANT), 1 FUSE (TENANT), longest chain
  ×8, 1 theme word (LETTER), WORDSMITH 68 + 500 = 568.
- **Browser play-test** (`devtools/playtest.cjs`, Chromium, served by
  `node serve.ts` on localhost:8081): **197/197 pass, 0 failures, exit
  0.** 160 v9 regression checks + 8 new level/content checks + 29 new
  FUSE checks. No console errors, no page errors, no external requests.
  Daily Forge today (2026-12-04) runs with master MAGNETITE (a new v10
  master); the daily master word ends the round and pays the +500 bonus
  (score 534, best recorded).
- **Soak** (`devtools/soak.cjs`, 60 s auto-play): **PASS** — 6 words
  forged, score 137, 0 redraws, no errors.
- **Determinism:** `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into
  fresh dirs — byte-identical output, both exit 0. Dossier 837,705 B
  (v9: 856,401 B).
- **Fresh-dir exit 0:** the two determinism runs were into fresh output
  dirs, both exit 0.
- **Screenshots** (`devtools/shots.cjs`, seed 7): all four staged shots
  under 256 KiB — 1-cover.jpg 92,941 B, 2-howto.jpg 218,779 B,
  3-molten.jpg 112,516 B, 4-end.jpg 101,686 B. Eyeballed: cover shows
  level 44 Beach with TENANT being built ("worth ~112 pts · LOOP! ·
  NEST! · FUSE!"); how-to shows the FUSE paragraph and the full scoring
  line, nothing cut off; molten shows ANNA previewed as "worth ~155 pts
  · LOOP! · DOUBLE! · MIRROR! · CHAIN x12" under a MOLTEN banner; end
  shows LEVEL 48 Grand Forge COMPLETE, score 1145, "Theme words 1 ·
  Linked words 13 · Loops 2 · Doubles 4 · Mirrors 1 · Echoes 1",
  "Anagrams 1 · Ladders 1 · Nests 2 · Fuses 1", "Longest link chain ×8",
  11 badges including Fuse Smith, buttons fully visible.

## Verdict vs v9

**Better.** v10 keeps everything v9 had (all 160 regression checks pass
unchanged) and adds a genuinely new wordplay layer — FUSE turns the chain
itself into building material: every pair of words you forge is a
potential weld, so the round rewards planning pairs that fuse (SUN +
SHINE = SUNSHINE, TEN + ANT = TENANT at 70 points is the richest single
word in the game, and a three-FUSE Blitz alley ends at 459). It also adds
4 levels, 31 words and 2 badges of content, a seven-week Daily Forge
rotation, and fixes six defects found while verifying (three of them
pre-existing v9 staging errors: the TEAL dictionary gap and the
play/end count errors). No mechanic, mode or level was removed; nothing
regressed.

## Hand-in

- `main.ts` (Node, type-stripping) copies `game/` into the output dir and
  writes `dossier.json`; deterministic, no network, no libraries.
- Not pushed, not bundled — the parent handles those.
