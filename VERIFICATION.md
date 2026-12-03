# Verification record — LEXIFORGE v3

v3 iterates v2 (16 levels, 16 badges, 2,732-word dictionary, LINK mechanic,
play-test 27/27). Same game, same twist — the Anchor Chain — made deeper
again, with a third layer of wordplay and more content. Built from a copy
of the v2 dir (no .git copied); v2's files are untouched.

## What changed vs v2

**New mechanic — THE LOOP.** A forged word that STARTS and ENDS with the
anchor is a LOOP: it pays ×2 (LOOP_MULTIPLIER 2.0), counts as a LINK, and
keeps the anchor for the next word — the chain loops back to the same
letter. Visible everywhere: the chain panel marks LOOP in gold (first and
last letters gold), the word-value preview shows `worth ~X pts · LOOP!`,
the floating score shows the LOOP! tag, the how-to screen documents it,
and the end screens report `Loops N`.

**New mechanic — LINK CHAIN.** LINKs in a row build a chain: each
consecutive LINK adds +10% (CHAIN_STEP 0.1, cap +50% at CHAIN_CAP 1.5). A
non-LINK forge or a miss breaks the chain. Visible: the preview shows
`CHAIN xN` for the next LINK, the play screen shows
`Link chain ×N — next LINK pays +M% more`, the end screens report
`Longest link chain ×N`. The v2 LINK check still passes unchanged (SAUCE
= 20: the first LINK in a round has chain ×1, multiplier 1.0).

**Real bug fixed — fast typing dropped repeated letters.** `input.pressed`
was a map keyed by key name, so two presses of the same key inside one
frame coalesced into one: LEVEL typed fast became LEV and was refused as
"Not a word". `pressed` is now a queue and `handleKeys` drains it in
order, so words with repeated letters (LEVEL, TENT, EVERGREEN) survive
fast typing. Found by the v3 play-test, fixed in the game (input.js,
main.js), verified by the LOOP test typing LEVEL letter by letter.

**More content.**
- Dictionary 2,732 → 3,097 words (+365, validated: 0 duplicates, every
  word 3–9 lowercase letters, every theme word in the dictionary).
- Campaign 16 → 20 levels: new Desert (master MIRAGE), Jungle (master
  JAGUAR), Volcano (master ERUPTION) and Summit (master RAINBOW), slotted
  before Grand Forge so WORDSMITH stays the finale at level 20. Four new
  theme lists (desert 34, jungle 38, volcano 36, sky 46 words), all
  verified in the dictionary. (RAINFOREST was first picked as the Jungle
  master, then dropped: 10 letters can never be typed — rack and
  MAX_WORD are 9. JAGUAR replaced it.)
- Badges 16 → 20: Loop Smith (forge a LOOP), Chain Reaction (5 LINKs in a
  row), Molten Loop (LOOP while molten), Marathon (15 words in one round).
  Legend now means finishing level 20.
- Level select reflowed to a 5×4 grid; title and campaign screens count
  from LEVELS.length, no hard-coded 16; keyboard up/down moves by 5.

**README fixed**: body now says "20 themed levels" and "20 badges to
earn" (v2 still said 12/12), lists all 20 levels, and documents LOOP and
LINK CHAIN in the scoring section. Badges at the top unchanged.

**Screenshots re-staged to prove the new content** (same 4 slots, all <256 KiB):
- 1-cover.jpg (91,526 B): level 16 Desert, chain of 5 with 4 LINK tags and
  1 LOOP (ELSE, both E's gold), EYE being built with
  `worth ~38 pts · LOOP! · CHAIN x5`, furnace 80%, `Link chain ×4 — next
  LINK pays +40% more`, Badges 0/20.
- 2-howto.jpg (179,958 B): how-to screen with the new LOOP and LINK CHAIN
  sections.
- 3-molten.jpg (103,577 B): molten mode, chain of 8 with 7 LINK tags and 1
  LOOP (TENT), TEST being built with `worth ~75 pts · LOOP! · CHAIN x8`,
  MOLTEN banner, streak ×1.8.
- 4-end.jpg (66,616 B): level 20 Grand Forge COMPLETE, Score 1240,
  WORDSMITH (+603), Linked words 9, Loops 1, Longest link chain ×5,
  badges Grand Smith / Legend / Link Smith / Loop Smith.
- Title and level-select screens captured separately and eyeballed: 20
  levels in a clean 5×4 grid, BACK button clear, title reads "20 themed
  levels", "Badges 0 / 20", "Levels unlocked 1 / 20".

## Play-test (Playwright, real browser, 41/41)

All 27 v2 checks still pass (title, level select, master word ends level,
hint, SAU refused, anchor refused, normal forge, shuffle/redraw, pause,
quit, Blitz, Zen, SAUCE LINK = 20, 16→20 content checks updated) plus 14
new v3 checks:
- 20 levels, 20 badges, 3,097-word dictionary, level 16 Desert, level 17
  Jungle, level 20 master WORDSMITH.
- LOOP: fresh School round (anchor L), LEVEL forged for exactly 31 points
  (8 base ×1.3 length ×1.5 link ×2 loop), stats.loops = 1, anchor stays L,
  chain combo starts at 1.
- LINK CHAIN: LION forged next for exactly 8 points (4 ×1.15 ×1.1 streak
  ×1.5 link ×1.1 chain), score 39, links = 2, combo = 2, longest chain 2.
- Chain reset: SUN (not a LINK) forged for exactly 4 points (3 ×1.2
  streak), score 43, combo back to 0.
- No console errors, page errors, failed or external requests.

## Soak (live auto-play, no errors)

60 s auto-play (longest forgeable anchor word each turn) reached level 1's
goal (6 words) with 0 redraws and no errors. Score 116, level-done.

## Hand-in program

- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into fresh dirs writes
  byte-identical output (dossier.json 688,357 bytes, under the 1.5 MiB
  cap), both runs exit 0.
- Screenshots eyeballed: cover, how-to, molten, end — all correct, no
  overflow, LOOP and CHAIN tags visible where claimed. Title and
  level-select screens captured separately and eyeballed: 20 levels in a
  clean 5×4 grid, BACK button clear.

## Still needed before signing

- Push this v3 to the public GitHub repo dengjunqian2/word-game (v1 is
  already there; v2's push fixes README 12 → 16 — v3's README already
  says 20/20, so push v3's README as-is).
- Bundle this session's transcripts with the kit CLI and run the official
  check again with the bundle.
- The user signs on the phone (Phantom, Safari normal mode) before
  Dec 7 04:00 Beijing; entry is v3, no resubmission yet.

## Verdict vs v2: BETTER

v3 keeps everything that made v2 work (self-contained, no network, no
libraries, deterministic hand-in, clean play-test) and adds a genuine
third layer to the wordplay: the LOOP turns the anchor from a letter you
pass on into a letter you can choose to keep, and the LINK CHAIN turns
every LINK into a streak worth protecting — both are decisions the player
makes every word, and both are visible in the screenshots. On top of that
it has 13% more dictionary, 4 more levels with 4 new themes, 4 more
badges, and a real input bug fixed. Nothing regressed: same 27 v2 checks
pass, soak passes, determinism holds.
