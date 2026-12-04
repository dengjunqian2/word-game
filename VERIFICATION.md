# Verification record — LEXIFORGE v8

v8 iterates v7 (36 levels, 30 badges, 3,640-word dictionary, ANAGRAM +
Daily Forge, play-test 107/107). Same game, same twist — the Anchor Chain —
made deeper again, with an eighth layer of wordplay, four more levels, and
more content. Built from a copy of the v7 dir (no .git copied); v7's files
are untouched.

## What changed vs v7

**New mechanic — LADDER.** A forged word that differs from a word already
forged this round by exactly one letter (CAT, then COT, then CUT) pays
×1.5 (LADDER_MULTIPLIER 1.5). It is the word ladder, Lewis Carroll's
classic: change one letter at a time and climb. It stacks with everything:
a LINK that is also a LADDER is a rich word, and a LOOP that is also a
LADDER (DEAD after LEAD) is richer still. A LADDER can never be an ECHO
(a reverse differs in an even number of letters) or an ANAGRAM (changing
one letter changes the letter set), so the three never collide — the
engine does not need precedence between them. Visible everywhere: the
word-value preview shows `worth ~X pts · LADDER!`, the floating score
shows the LADDER! tag, the chain panel marks LADDER (and `LINK LADDER`
combos), the how-to screen documents it, and the end screens report
`Ladders N`. LADDER stacks with everything: LACE pays 11 as LADDER on
its own, LAKE 17, LANE 9, and DEAD pays 38 as LINK + LOOP + LADDER.

**More content.**
- Dictionary 3,640 → **3,671 words** (+31, validated by importing the
  module itself: 3,671 tokens, 0 duplicates, every word 3–9 letters,
  every theme word in the dictionary, every master word in the
  dictionary). Anagram groups 196 (423 words in groups — SEAM joined
  SAME's group), 36 palindromes and 46 reverse pairs unchanged.
  1,660 of the 3,671 words have a one-letter neighbour in the dictionary,
  so LADDERs fire constantly in real play. New words added deliberately:
  9 ladder words (LACE, SEAM, COT, COP, HOG, BUST, PEER, WEED, ELEVATE),
  3 daily masters (AMETHYST, MOONSTONE, SUNSTONE), 1 master (FOUNDRY)
  and 18 theme words (INGOT, CRUCIBLE, GRAFT, JUICY, STATUE, FOSSIL,
  RELIC, ROMAN, GREEK, SCROLL, BEAD, DINOSAUR, ARCTIC, BOREALIS,
  AUSTRALIS, PLASMA, RIBBON, VIOLET).
- Campaign 36 → **40 levels**: new Foundry (master FOUNDRY), Orchard
  (master ORCHARD), Museum (master MUSEUM) and Aurora (master AURORA),
  slotted before Grand Forge so WORDSMITH stays the finale at level 40.
  Four new theme lists (foundry 40, orchard 40, museum 40, aurora 40
  words), all verified in the dictionary. New levels ask for 13 words in
  240 s — a gentle rise at the end of the campaign.
- Badges 30 → **32**: Ladder Smith (forge a LADDER word), Ladder Alley
  (3 LADDER words in one round). Legend now means finishing level 40.
- Daily Forge masters 28 → **35** (adds AMETHYST, OBSIDIAN, MOONSTONE,
  SUNSTONE, TURQUOISE, MALACHITE, LAPIS) — a five-week rotation.
- Level select stays a 5×8 grid (40 levels now fill it exactly);
  keyboard up/down still moves by 8. Title and campaign screens count
  from LEVELS.length, no hard-coded 36.
- How-to screen reflowed: line spacing 16 → 15 px, so the new LADDER
  section fits without colliding with the example chain tiles; the
  SCORING line now lists all eight multipliers.

**Real bugs found and fixed during v8.**
- My own DEAD test arithmetic was wrong (19 instead of 38): I forgot
  DEAD starts AND ends with the anchor D, so it is a LOOP as well as a
  LINK and a LADDER. The engine was right at 38 (total 47); the draft
  was fixed, and the test now asserts LINK + LOOP + LADDER together.
  Lesson: when a test word starts and ends with the anchor, it is a
  LOOP — check the first and last letters, not just the mechanic under
  test.
- My staged cover chain was anchor-consistent but my stats were not:
  LATE is an ANAGRAM of TEAL (same letters), so the chain panel tagged
  it LINK ANAGRAM while my staged stats claimed 0 anagrams. Caught by
  eyeballing the screenshot. Fixed the staged stats (anagrams 1) and the
  record. Lesson: **a staged chain's stats must be recomputed from the
  engine's own rules, not from the story I meant to stage** — anagrams
  and ladders hide in plain sight (LATE/TEAL, TELL/TEAL).
- Same lesson, molten chain: TELL is a LADDER of TEAL (one letter off)
  and LATE is an ANAGRAM of TEAL, so the chain holds 2 ANAGRAMs and 2
  LADDERs, not 1 and 1. Caught by eyeballing the screenshot; staged
  stats corrected (anagrams 2, ladders 2).

**README** updated to 40 levels / 32 badges, all 40 levels listed,
LADDER + 35 daily masters documented.

## Play-test (Playwright, real browser, 134/134)

All 107 v7 checks still pass (title, level select, master word ends
level, hint, SAU refused, anchor refused, normal forge, shuffle/redraw,
pause, quit, Blitz, Zen, SAUCE LINK = 20, LINK CHAIN LION and reset SUN,
LETTER DOUBLE = 16, NOON = 26, RADAR = 12, DOG/GOD ECHO = 22, KEEP/PEEK
= 61, LISTEN/SILENT/ENLIST/INLETS = 13/27/43/60, DUSTY/STUDY = 47,
daily QUARTZ) plus 27 new v8 checks:
- 40 levels, 32 badges, 3,671-word dictionary, level 36 Foundry (master
  FOUNDRY), level 37 Orchard (master ORCHARD), level 38 Museum (master
  MUSEUM), level 39 Aurora (master AURORA), level 40 master WORDSMITH.
- LADDER: fresh School round (anchor L), LATE forged for 7, LACE forged
  for 11 (total 18), stats.ladders = 1, echoes = 0, anagrams = 0, Ladder
  Smith badge granted, anchor moves to E; LAKE forged for 17 (total 35);
  LANE forged for 9 (total 44), ladders = 3, Ladder Alley badge granted,
  anchor stays E.
- LINK + LOOP + LADDER: fresh School round (anchor L), LEAD forged for
  9, DEAD forged for 38 (total 47), ladders = 1, links = 2, loops = 1,
  chain combo 2, echoes = 0, anagrams = 0.
- A reverse is not a LADDER: after GOD, ladders = 0.
- An ANAGRAM is not a LADDER: after SILENT, ladders = 0.
- Daily Forge: master is one of the thirty-five (today QUARTZ,
  2026-12-04).
- No console errors, page errors, failed or external requests.

## Headless smoke test (Node, no browser, 48/48)

Module-import validation (3,671 tokens, 0 duplicates, all 3–9 letters,
196 anagram groups, 46 reverse pairs, 36 palindromes, all themes valid,
all 40 masters and all 35 daily masters in the dictionary) plus exact
engine scores: LATE 7, LACE 11 (total 18, ladders 1, Ladder Smith),
LAKE 17 (total 35), LANE 9 (total 44, ladders 3, Ladder Alley); LEAD 9,
DEAD 38 (total 47, LINK + LOOP + LADDER); DOG 8, GOD 14 (total 22,
echoes 1, ladders 0); LISTEN 13, SILENT 14 (total 27, anagrams 1,
ladders 0), ENLIST 16 (total 43), INLETS 17 (total 60, anagrams 3);
DUSTY 18, STUDY 29 (total 47); RADAR 12 (mirror, echoes 0, ladders 0);
LEVEL 47; NOON 26; KEEP 22, PEEK 39 (total 61).

## Soak (live auto-play, no errors)

60 s auto-play (longest forgeable anchor word each turn) reached level
1's goal (6 words) with 0 redraws and no errors. Score 174,
level-done.

## Hand-in program

- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into fresh dirs writes
  byte-identical output (dossier.json 852,048 bytes, under the 1.5 MiB
  cap), both runs exit 0. A copy in a fresh dir also exits 0.
- Screenshots re-staged and eyeballed — cover (level 36 Foundry, chain
  with 6 LINKs, 1 ANAGRAM in LATE and 1 LADDER in EAT, TEAM `worth ~40
  pts · LINK! · LADDER! · CHAIN x7`), how-to (LADDER section, no
  overflow), molten (chain of 12 with 11 LINKs, 1 DOUBLE, 1 ECHO,
  2 ANAGRAMs and 2 LADDERs, ANNA `worth ~155 pts · LOOP! · DOUBLE! ·
  MIRROR! · CHAIN x12`), end (level 40 Grand Forge COMPLETE, Ladders 1,
  9 badges incl. Ladder Smith). All 4 < 256 KiB. Title (5 menu rows,
  Badges 0/32, Levels unlocked 1/40) and level-select (clean 5×8 grid
  with all 40 levels, BACK clear, no overflow) captured and eyeballed
  separately.

## Still needed before signing

- Push v8 to the public GitHub repo `dengjunqian2/word-game` (v7 is
  live there).
- Bundle this session's transcripts with the kit CLI + official check.
- User signs the best version on his phone before **Dec 7 04:00 Beijing**.

## Verdict vs v7: BETTER

v8 keeps everything that made v7 work (self-contained, no network, no
libraries, deterministic hand-in, clean play-test) and adds a genuine
eighth layer to the wordplay: the LADDER turns every forged word into a
standing invitation a third way — its one-letter neighbours are finds
waiting in the rack, and 1,660 of the 3,671 dictionary words have one —
and it stacks with LINK and LOOP for the richest single-word plays yet.
On top of that it has 4 more levels with 4 new themes, 31 more
dictionary words, 2 more badges, a five-week daily rotation, a reflowed
how-to screen, and three real validation bugs fixed (one test
arithmetic error, two staged-chain stat errors caught by eyeballing).
Nothing regressed: same 107 v7 checks pass, soak passes, determinism
holds.
