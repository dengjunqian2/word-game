# Verification record — LEXIFORGE v1

A word game built from the prose spec in `word-game-spec.txt`, written in
this session from that spec alone. The twist: the Anchor Chain — every
forged word must contain the Anchor Letter, and the anchor becomes that
word's last letter, chaining words letter to letter. A furnace fills with
each forged word and goes molten (double points) at full heat.

Content: 12 themed campaign levels (each with a goal, a timer, a theme
list and a Master Word worth +500 that ends the level at once), Blitz
(90 s score attack) and Zen (15 words, no timer) modes, a 2,118-word
dictionary, 12 theme lists (18–36 words each, every one verified to be in
the dictionary), 12 badges, best scores / unlocked levels / badges saved
in localStorage. The first rack of each level holds the Master Word's
letters, so it is always forgeable at the start. After every refill the
rack is checked to hold at least one forgeable word containing the
anchor; if it does not, such a word's letters are planted into the rack,
so the player is never stuck with an unusable anchor.

Real bug fixed during testing: the first rack deal built plain letter
strings and passed them to a helper that expects tile objects, so the
anchor guarantee silently did nothing on that path (only reachable in
Blitz/Zen, where the anchor is picked after the deal). The deal now
builds tile objects first. A second real bug: the hint fell back to a
word without the anchor when no anchor word existed, and forging that
always failed — the fallback is removed, and the rack guarantee above
makes it unnecessary.

## Play-test (Playwright, real browser, 18/18)

- Title shows on load; ENTER opens level select; ENTER starts level 1.
- The first rack holds SUNRISE; typing it builds the word; ENTER forges
  the Master Word and the level ends (level-done).
- Level 2 (Kitchen) starts; Ctrl+H shows a hint at −10 points.
- SAU builds from the rack and is refused as "Not a word".
- PAN (spellable, no anchor S) is refused as "Needs the anchor S".
- A normal word (SUN) forges and scores (+3).
- Ctrl+S shuffle and Ctrl+N new letters do not crash.
- Escape pauses and resumes; quitting from pause returns to the title.
- Blitz and Zen both start from the title menu.
- No console errors, page errors, failed or external requests.

## Soak (live auto-play, no errors)

- 60 s: the auto-player (longest forgeable anchor word each turn) forged
  all 6 goal words of level 1 and reached the level-done screen in about
  4 seconds, with 0 redraws and no errors. Score 95.

## Screenshots (inspected by eye)

- 1-cover.jpg (84,282 B): mid-round, level 4 Space, chain of 5 words
  (QUIZ, ZOO, OCTOPUS, SOLAR, RAIN) with the linking letters in gold,
  furnace 80%, score 96, timer 1:24, goal 5/7, NEBULA being built
  (worth ~26 pts), streak ×1.5, Master Word hint T _ _ _ _ _ _ _ E.
- 2-howto.jpg (135,041 B): how-to-play screen — the anchor-chain rule,
  the CAT → TIGER → RAIN example as tiles with the linking letters in
  gold, furnace, scoring and controls.
- 3-molten.jpg (95,200 B): molten mode, golden tiles, "MOLTEN — double
  points! 18s left" banner, furnace full, chain of 8, GALAXY being built.
- 4-end.jpg (49,914 B): level 4 complete, score 980, 7 words forged,
  best word TELESCOPE (+540, Master Word), 3 theme words, 1 miss, time
  left 0:41, badges Master Smith and Theme Hunter.

## Hand-in program

- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice writes byte-identical
  output (dossier.json 568,779 bytes, under the 1.5 MiB cap).
- Official kit check (`node cli/makefun.mjs check --kit . --repo <dir>
  --worktree`): 4 passed (competition_open, snapshot, license_osi,
  entrypoint), 1 failed (transcripts_present — the bundle is made by the
  top-level agent after this build session finishes), 14 skipped, 5
  checked at submission (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot — all need the public GitHub repo
  and the push, which happen at submission time).

## Still needed before signing

- Create the public GitHub repository under dengjunqian2 (created after
  the 2026-12-02 19:40 UTC opening) and push this commit to it.
- Bundle this session's transcripts with the kit CLI and run the official
  check again with the bundle (transcripts_present must pass).
- The user signs on the phone (Phantom, Safari normal mode) before
  Dec 7 04:00 Beijing; entry is v1, no resubmission yet.
