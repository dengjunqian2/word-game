#!/usr/bin/env python3
"""Patch devtools/playtest.cjs from v83 to v84 (fresh, not sed-adapted).

Every replacement is asserted exactly once. Values come from
devtools/derive-playtest-v84.mjs (engine-derived, never hand-multiplied):
- TRIO alley: GLOBAL gains AL — single 66 -> 99, alley 66/239/398 -> 99/272/431.
- TRIO masters: GLOBAL 566 -> 599, INTERNAL 606 -> 659 (GROCERY 605,
  HOMEWORK 766 unchanged; the old comment's 544/570 were stale already).
- LEAP masters: HOSPITAL 615 -> 673.
- AL section: REHEARSAL 1315/877, CELESTIAL 536/357, SEASONAL 359/239;
  alley REHEARSAL > LOCAL > LOYAL 1315/251/768 = 2334 (LOCAL LINK 207,
  LOYAL LINK 355 + x1.5 LADDER of LOCAL); masters 2472/1303/1038.
- Levels 329, badges 184, Daily 523 (REHEARSAL/CELESTIAL/SEASONAL).
Run from the version dir: python3 devtools/make-playtest-v84.py
"""
import pathlib

P = pathlib.Path(__file__).resolve().parent / "playtest.cjs"
s = P.read_text()

REPLACEMENTS = [
    # header comment
    ("// v83 content: 326 levels, 182 badges, 4,724-word dictionary, Grove/",
     "// v84 content: 329 levels, 184 badges, 4,724-word dictionary, Grove/"),
    ("Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar, WORDSMITH finale at level 326.",
     "Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar/Rehearsal/Celestial/Seasonal, WORDSMITH finale at level 329."),
    # content object: three new levels
    ("      level326: h.LEVELS[325].name,\n      level326master: h.LEVELS[325].master,\n    };",
     "      level326: h.LEVELS[325].name,\n      level326master: h.LEVELS[325].master,\n      level327: h.LEVELS[326].name,\n      level327master: h.LEVELS[326].master,\n      level328: h.LEVELS[327].name,\n      level328master: h.LEVELS[327].master,\n      level329: h.LEVELS[328].name,\n      level329master: h.LEVELS[328].master,\n    };"),
    # count checks
    ("check('326 levels', content.levels === 326, 'got ' + content.levels);",
     "check('329 levels', content.levels === 329, 'got ' + content.levels);"),
    ("check('182 badges', content.badges === 182, 'got ' + content.badges);",
     "check('184 badges', content.badges === 184, 'got ' + content.badges);"),
    # level checks: 326 is Rehearsal now, 329 is the Grand Forge
    ("  check('level 326 is Grand Forge', content.level326 === 'Grand Forge', content.level326);\n  check('level 326 master is WORDSMITH', content.level326master === 'WORDSMITH', content.level326master);",
     "  check('level 326 is Rehearsal', content.level326 === 'Rehearsal', content.level326);\n  check('level 326 master is REHEARSAL', content.level326master === 'REHEARSAL', content.level326master);\n  check('level 327 is Celestial', content.level327 === 'Celestial', content.level327);\n  check('level 327 master is CELESTIAL', content.level327master === 'CELESTIAL', content.level327master);\n  check('level 328 is Seasonal', content.level328 === 'Seasonal', content.level328);\n  check('level 328 master is SEASONAL', content.level328master === 'SEASONAL', content.level328master);\n  check('level 329 is Grand Forge', content.level329 === 'Grand Forge', content.level329);\n  check('level 329 master is WORDSMITH', content.level329master === 'WORDSMITH', content.level329master);"),
    # TRIO single comment: GLOBAL gains AL
    ("  // GLOBAL (anchor G) is a TRIO and a VAULT (G to L is five steps): 9 base x1.45 length x1.5 link\n  // x1.5 trio x1.5 vault x1.5 dale = 66. And the GLOBAL -> LIKELY -> LIVELY alley forges\n  // three TRIOs in one round: GLOBAL 66 (LINK + TRIO + VAULT + DALE), LIKELY 173",
     "  // GLOBAL (anchor G) is a TRIO and a VAULT (G to L is five steps): 9 base x1.45 length x1.5 link\n  // x1.5 trio x1.5 vault x1.5 dale x1.5 al = 99. And the GLOBAL -> LIKELY -> LIVELY alley forges\n  // three TRIOs in one round: GLOBAL 99 (LINK + TRIO + VAULT + DALE + AL), LIKELY 173"),
    ("  // streak x1.2), total 398, and the Trio Alley badge is granted.",
     "  // streak x1.2), total 431, and the Trio Alley badge is granted."),
    ("check('GLOBAL forges for 66 (TRIO + VAULT + DALE)', globalState.includes('Score 66') && globalState.includes('GLOBAL forged!'), globalState);",
     "check('GLOBAL forges for 99 (TRIO + VAULT + DALE + AL)', globalState.includes('Score 99') && globalState.includes('GLOBAL forged!'), globalState);"),
    # TRIO alley
    ("  // TRIO alley: GLOBAL (66) -> LIKELY (239) -> LIVELY (398) in one School",
     "  // TRIO alley: GLOBAL (99) -> LIKELY (272) -> LIVELY (431) in one School"),
    ("check('trio alley GLOBAL (score 66)', alleyGlobalState.includes('Score 66') && alleyGlobalState.includes('GLOBAL forged!'), alleyGlobalState);",
     "check('trio alley GLOBAL (score 99)', alleyGlobalState.includes('Score 99') && alleyGlobalState.includes('GLOBAL forged!'), alleyGlobalState);"),
    ("check('trio alley LIKELY (score 239)', alleyLikelyState.includes('Score 239') && alleyLikelyState.includes('LIKELY forged!'), alleyLikelyState);",
     "check('trio alley LIKELY (score 272)', alleyLikelyState.includes('Score 272') && alleyLikelyState.includes('LIKELY forged!'), alleyLikelyState);"),
    ("check('trio alley LIVELY (score 398)', alleyLivelyState.includes('Score 398') && alleyLivelyState.includes('LIVELY forged!'), alleyLivelyState);",
     "check('trio alley LIVELY (score 431)', alleyLivelyState.includes('Score 431') && alleyLivelyState.includes('LIVELY forged!'), alleyLivelyState);"),
    # TRIO masters (comment values were stale already: 544/570 vs checks 566/605)
    ("  // TRIO masters: GLOBAL 544, GROCERY 570, HOMEWORK 766, INTERNAL 606 — the",
     "  // TRIO masters: GLOBAL 599, GROCERY 605, HOMEWORK 766, INTERNAL 659 — the"),
    ("  // when its theme list swapped KERNEL for INTERNAL: 571 -> 606).",
     "  // when its theme list swapped KERNEL for INTERNAL: 571 -> 606).\n  // (v84: GLOBAL 566 -> 599 and INTERNAL 606 -> 659 — both are AL words now.)"),
    ("check('GLOBAL master pays 566', globalMasterScore === 566, 'score=' + globalMasterScore);",
     "check('GLOBAL master pays 599', globalMasterScore === 599, 'score=' + globalMasterScore);"),
    ("check('INTERNAL master pays 606', internalMasterScore === 606, 'score=' + internalMasterScore);",
     "check('INTERNAL master pays 659', internalMasterScore === 659, 'score=' + internalMasterScore);"),
    # LEAP masters
    ("  // LEAP masters: ACTIVE 621, HOSPITAL 615, PLANET 559, VENDOR 610 — the four",
     "  // LEAP masters: ACTIVE 621, HOSPITAL 673, PLANET 559, VENDOR 610 — the four"),
    ("  // the +500 master bonus. (v82: VENDOR 573 -> 610 — VENDOR is an OR word now.)",
     "  // the +500 master bonus. (v82: VENDOR 573 -> 610 — VENDOR is an OR word now.)\n  // (v84: HOSPITAL 615 -> 673 — HOSPITAL is an AL word now.)"),
    ("check('HOSPITAL master pays 615', hospitalMasterScore === 615, 'score=' + hospitalMasterScore);",
     "check('HOSPITAL master pays 673', hospitalMasterScore === 673, 'score=' + hospitalMasterScore);"),
    # Daily list
    ("check('daily master is one of the five hundred and twenty', [",
     "check('daily master is one of the five hundred and twenty-three', ["),
    ("'RACECAR', 'STREETCAR', 'GRAMMAR'].includes(dailyInfo.master), dailyInfo.master);",
     "'RACECAR', 'STREETCAR', 'GRAMMAR', 'REHEARSAL', 'CELESTIAL', 'SEASONAL'].includes(dailyInfo.master), dailyInfo.master);"),
]

for old, new in REPLACEMENTS:
    n = s.count(old)
    assert n == 1, f"expected 1x, found {n}x: {old[:90]!r}"
    s = s.replace(old, new)

AL_SECTION = r"""
  // AL: a word that ends in -AL (REHEARSAL, CELESTIAL, SEASONAL).
  // 95 words in the dictionary end in -AL, 0 of them bare; by length 4:15,
  // 5:24, 6:26, 7:17, 8:10, 9:3. It meets 33 of the other 75 mechanics.
  // REHEARSAL (anchor R) is a LINK, a DUET, a SANDWICH, a BRIDGE, a
  // QUAD, a STRIDE, a TWO-PAIR, a THREE-PAIR, a SLALOM and an AL:
  // 1315 points (neutral 877).
  // CELESTIAL (anchor C) is a LINK, a DUET, a SANDWICH, a PENTA, a
  // RANGE, a STRETCH, a TWO-PAIR and an AL: 536 points (neutral 357).
  // SEASONAL (anchor S) is a LINK, a DUET, a BRIDGE, a TRIO, a
  // TROUGH, a BOUND, a TWO-PAIR and an AL: 359 points (neutral 239).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'REHEARSAL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'REHEARSAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rehearsalState = await state();
  check('REHEARSAL forges for 1315 (LINK+DUET+SANDWICH+BRIDGE+QUAD+STRIDE+TWO-PAIR+THREE-PAIR+SLALOM+AL)', rehearsalState.includes('Score 1315') && rehearsalState.includes('REHEARSAL forged!'), rehearsalState);
  const rehearsalInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { als: e.stats['als'], badge: e.save.badges.includes('al-smith') };
  });
  check('REHEARSAL counts one AL', rehearsalInfo.als === 1, 'als=' + rehearsalInfo.als);
  check('Al Smith badge granted', rehearsalInfo.badge, 'al-smith=' + rehearsalInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CELESTIAL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CELESTIAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const celestialState = await state();
  check('CELESTIAL forges for 536 (LINK+DUET+SANDWICH+PENTA+RANGE+STRETCH+TWO-PAIR+AL)', celestialState.includes('Score 536') && celestialState.includes('CELESTIAL forged!'), celestialState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SEASONAL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SEASONAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const seasonalState = await state();
  check('SEASONAL forges for 359 (LINK+DUET+BRIDGE+TRIO+TROUGH+BOUND+TWO-PAIR+AL)', seasonalState.includes('Score 359') && seasonalState.includes('SEASONAL forged!'), seasonalState);

  // AL alley: REHEARSAL -> LOCAL -> LOYAL in the School round
  // (anchor R, then L after REHEARSAL ends in L, then L again after
  // LOCAL ends in L). All three are LINKs: 1315 + 251 + 768 = 2334, the best AL alley (exact arithmetic
  // search over 830,490 ordered triples, seq-verified against the engine).
  // LOCAL pays 251 in the alley (207 x1.1 streak, x1.1 chain); LOYAL pays 768 (355 x1.5 ladder, x1.2 streak, x1.2 chain).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'REHEARSAL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'REHEARSAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alAlleyRehearsalState = await state();
  check('al alley REHEARSAL (score 1315)', alAlleyRehearsalState.includes('Score 1315') && alAlleyRehearsalState.includes('REHEARSAL forged!'), alAlleyRehearsalState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LOCAL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LOCAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alAlleyLocalState = await state();
  check('al alley LOCAL (score 1566)', alAlleyLocalState.includes('Score 1566') && alAlleyLocalState.includes('LOCAL forged!'), alAlleyLocalState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LOYAL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LOYAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alAlleyLoyalState = await state();
  check('al alley LOYAL (score 2334)', alAlleyLoyalState.includes('Score 2334') && alAlleyLoyalState.includes('LOYAL forged!'), alAlleyLoyalState);
  const alAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { als: e.stats['als'], badge: e.save.badges.includes('al-alley') };
  });
  check('three ALs counted in the alley', alAlleyInfo.als === 3, 'als=' + alAlleyInfo.als);
  check('Al Alley badge granted', alAlleyInfo.badge, 'al-alley=' + alAlleyInfo.badge);

  // AL masters: REHEARSAL 2472, CELESTIAL 1303, SEASONAL 1038
  // — the three new levels 326-328 (indices 325-327) before the Grand
  // Forge. Each master is a THEME word in its own level and an AL, on
  // top of the +500 master bonus. REHEARSAL is a MASTER, a THEME, a LINK,
  // a DUET, a SANDWICH, a BRIDGE, a QUAD, a STRIDE, a TWO-PAIR, a
  // THREE-PAIR, a SLALOM and an AL; CELESTIAL is a MASTER, a THEME, a
  // LINK, a DUET, a SANDWICH, a PENTA, a RANGE, a STRETCH, a TWO-PAIR
  // and an AL; SEASONAL is a MASTER, a THEME, a LINK, a DUET, a BRIDGE,
  // a TRIO, a TROUGH, a BOUND, a TWO-PAIR and an AL.
  // Five older masters gained AL and are re-checked above: CRYSTAL
  // 646 -> 719 has no dedicated master check in this file; GLOBAL
  // 566 -> 599 and INTERNAL 606 -> 659 (TRIO masters), HOSPITAL
  // 615 -> 673 (LEAP masters); BENGAL 566 -> 599 has no dedicated
  // master check in this file.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 325);
  });
  await sleep(300);
  for (const ch of 'REHEARSAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const rehearsalMasterState = await state();
  check('REHEARSAL master ends the level (level-done)', rehearsalMasterState.includes('level-done'), rehearsalMasterState);
  const rehearsalMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('REHEARSAL master pays 2472', rehearsalMasterScore === 2472, 'score=' + rehearsalMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 326);
  });
  await sleep(300);
  for (const ch of 'CELESTIAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const celestialMasterState = await state();
  check('CELESTIAL master ends the level (level-done)', celestialMasterState.includes('level-done'), celestialMasterState);
  const celestialMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CELESTIAL master pays 1303', celestialMasterScore === 1303, 'score=' + celestialMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 327);
  });
  await sleep(300);
  for (const ch of 'SEASONAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const seasonalMasterState = await state();
  check('SEASONAL master ends the level (level-done)', seasonalMasterState.includes('level-done'), seasonalMasterState);
  const seasonalMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SEASONAL master pays 1038', seasonalMasterScore === 1038, 'score=' + seasonalMasterScore);

"""

ANCHOR = "  check('GRAMMAR master pays 1115', grammarMasterScore === 1115, 'score=' + grammarMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
assert s.count(ANCHOR) == 1, f"anchor count {s.count(ANCHOR)}"
s = s.replace(ANCHOR, "  check('GRAMMAR master pays 1115', grammarMasterScore === 1115, 'score=' + grammarMasterScore);\n" + AL_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.")

P.write_text(s)
print(f"patched OK: {len(REPLACEMENTS)} replacements + AL section; {s.count(chr(10))} lines")
