#!/usr/bin/env python3
"""Patch devtools/playtest.cjs from v84 to v85 (fresh, not sed-adapted).

Every replacement is asserted exactly once. Values come from
devtools/derive-playtest-v85.mjs (engine-derived, never hand-multiplied):
- TENET (NEST+MIRROR): TEN 23, TENET 275 -> 412, total 298 -> 435.
- GAP alley: ROCKET gains ET — 47 -> 70, total 129 -> 152; ROCKET master 588 -> 632.
- CLUSTER alley: STREET gains ET — 124 -> 186, TRYST 430, THREE 213, total 767 -> 829; STREET master 624 -> 686.
- TROUGH alley: BASKET gains ET — 59 -> 88, TROPICAL 129, LAWYER 127, total 315 -> 344; BASKET master 588 -> 632, CARPET 573 -> 610, JACKET 639 -> 709.
- SWEET single 66 -> 99; ISLET 22 -> 33; INSET 33 -> 49.
- LEAP masters: PLANET 559 -> 588.
- ET section: TREBUCHET 1039/346, TENET 750/250, TRUMPET 401/134;
  alley TRUMPET > TENET > TREBUCHET 401/907/1496 = 2804 (cum 401/1308/2804);
  masters 2058/1624/1101.
- Levels 332, badges 186, Daily 526 (TREBUCHET/TENET/TRUMPET).
Run from the version dir: python3 devtools/make-playtest-v85.py
"""
import pathlib

P = pathlib.Path(__file__).resolve().parent / "playtest.cjs"
s = P.read_text()

REPLACEMENTS = [
    # header comment
    ("// v84 content: 329 levels, 184 badges, 4,724-word dictionary, Grove/",
     "// v85 content: 332 levels, 186 badges, 4,724-word dictionary, Grove/"),
    ("Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar/Rehearsal/Celestial/Seasonal, WORDSMITH finale at level 329.",
     "Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar/Rehearsal/Celestial/Seasonal/Trebuchet/Tenet/Trumpet, WORDSMITH finale at level 332."),
    # content object: three new levels
    ("      level326: h.LEVELS[325].name,\n      level326master: h.LEVELS[325].master,\n      level327: h.LEVELS[326].name,\n      level327master: h.LEVELS[326].master,\n      level328: h.LEVELS[327].name,\n      level328master: h.LEVELS[327].master,\n      level329: h.LEVELS[328].name,\n      level329master: h.LEVELS[328].master,\n    };",
     "      level326: h.LEVELS[325].name,\n      level326master: h.LEVELS[325].master,\n      level327: h.LEVELS[326].name,\n      level327master: h.LEVELS[326].master,\n      level328: h.LEVELS[327].name,\n      level328master: h.LEVELS[327].master,\n      level329: h.LEVELS[328].name,\n      level329master: h.LEVELS[328].master,\n      level330: h.LEVELS[329].name,\n      level330master: h.LEVELS[329].master,\n      level331: h.LEVELS[330].name,\n      level331master: h.LEVELS[330].master,\n      level332: h.LEVELS[331].name,\n      level332master: h.LEVELS[331].master,\n    };"),
    # count checks
    ("check('329 levels', content.levels === 329, 'got ' + content.levels);",
     "check('332 levels', content.levels === 332, 'got ' + content.levels);"),
    ("check('184 badges', content.badges === 184, 'got ' + content.badges);",
     "check('186 badges', content.badges === 186, 'got ' + content.badges);"),
    # level checks: 329 is Trebuchet now, 332 is the Grand Forge
    ("  check('level 329 is Grand Forge', content.level329 === 'Grand Forge', content.level329);\n  check('level 329 master is WORDSMITH', content.level329master === 'WORDSMITH', content.level329master);",
     "  check('level 329 is Trebuchet', content.level329 === 'Trebuchet', content.level329);\n  check('level 329 master is TREBUCHET', content.level329master === 'TREBUCHET', content.level329master);\n  check('level 330 is Tenet', content.level330 === 'Tenet', content.level330);\n  check('level 330 master is TENET', content.level330master === 'TENET', content.level330master);\n  check('level 331 is Trumpet', content.level331 === 'Trumpet', content.level331);\n  check('level 331 master is TRUMPET', content.level331master === 'TRUMPET', content.level331master);\n  check('level 332 is Grand Forge', content.level332 === 'Grand Forge', content.level332);\n  check('level 332 master is WORDSMITH', content.level332master === 'WORDSMITH', content.level332master);"),
    # TENET (NEST + MIRROR): gains ET
    ("  // x1.5 sandwich x1.5 trio x1.5 trough = 183 (total 206).",
     "  // x1.5 sandwich x1.5 trio x1.5 trough x1.5 two-pair x1.5 et = 412 (total 435)."),
    ("check('MIRROR + NEST + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO + TROUGH + TWO-PAIR word pays all nine (score 298)', tenetState.includes('Score 298') && tenetState.includes('TENET forged!'), tenetState);",
     "check('MIRROR + NEST + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO + TROUGH + TWO-PAIR + ET word pays all ten (score 435)', tenetState.includes('Score 435') && tenetState.includes('TENET forged!'), tenetState);"),
    # GAP alley: ROCKET gains ET
    ("  // CABLE 39 (LINK + GAP + KNOLL), CHARGE 43 (GAP + CREST, streak x1.1),\n  // ROCKET 47 (GAP + TROUGH, streak x1.2), total 129, and the Gap Alley",
     "  // CABLE 39 (LINK + GAP + KNOLL), CHARGE 43 (GAP + CREST, streak x1.1),\n  // ROCKET 70 (GAP + TROUGH + ET, streak x1.2), total 152, and the Gap Alley"),
    ("  // GAP alley: CABLE (39) -> CHARGE (82) -> ROCKET (129) in one School",
     "  // GAP alley: CABLE (39) -> CHARGE (82) -> ROCKET (152) in one School"),
    ("check('gap alley ROCKET (score 129)', alleyRocketState.includes('Score 129') && alleyRocketState.includes('ROCKET forged!'), alleyRocketState);",
     "check('gap alley ROCKET (score 152)', alleyRocketState.includes('Score 152') && alleyRocketState.includes('ROCKET forged!'), alleyRocketState);"),
    # GAP masters
    ("  // GAP masters: ROCKET 588, LISTEN 544, TOGETHER 739, CUPCAKE 638 — the",
     "  // GAP masters: ROCKET 632, LISTEN 544, TOGETHER 739, CUPCAKE 638 — the\n  // (v85: ROCKET 588 -> 632 — ROCKET is an ET word now.)"),
    ("check('ROCKET master pays 588', rocketMasterScore === 588, 'score=' + rocketMasterScore);",
     "check('ROCKET master pays 632', rocketMasterScore === 632, 'score=' + rocketMasterScore);"),
    # STREET single + master
    ("check('STREET forges for 124 (LINK+DOUBLE+UNISON+CLUSTER+EDGE+TRIO+TWO-PAIR)', streetState.includes('Score 124') && streetState.includes('STREET forged!'), streetState);",
     "check('STREET forges for 186 (LINK+DOUBLE+UNISON+CLUSTER+EDGE+TRIO+TWO-PAIR+ET)', streetState.includes('Score 186') && streetState.includes('STREET forged!'), streetState);"),
    ("check('STREET master pays 624', streetMasterScore === 624, 'score=' + streetMasterScore);",
     "check('STREET master pays 686', streetMasterScore === 686, 'score=' + streetMasterScore);"),
    # CLUSTER alley: STREET gains ET
    ("  // CLUSTER alley: STREET (83) -> TRYST (430) -> THREE (142) in one School round",
     "  // CLUSTER alley: STREET (186) -> TRYST (430) -> THREE (213) in one School round\n  // (v85: STREET 124 -> 186 — STREET is an ET word now; TRYST 430 and THREE 213 unchanged)."),
    ("  // TRYST and THREE are LINKs here — the anchor after STREET is T and\n  // after TRYST is T, and the LINK CHAIN adds +10% per LINK. THREE is a\n  // TAIL too (LINK + DOUBLE + UNISON + CLUSTER + TAIL + DIP + QUARTER). Total 726, three\n  // CLUSTERs.",
     "  // TRYST and THREE are LINKs here — the anchor after STREET is T and\n  // after TRYST is T, and the LINK CHAIN adds +10% per LINK. THREE is a\n  // TAIL too (LINK + DOUBLE + UNISON + CLUSTER + TAIL + DIP + QUARTER). Total 829, three\n  // CLUSTERs."),
    ("check('cluster alley STREET (score 124)', alleyStreetState.includes('Score 124') && alleyStreetState.includes('STREET forged!'), alleyStreetState);",
     "check('cluster alley STREET (score 186)', alleyStreetState.includes('Score 186') && alleyStreetState.includes('STREET forged!'), alleyStreetState);"),
    ("check('cluster alley TRYST (score 554)', clusterTrystState.includes('Score 554') && clusterTrystState.includes('TRYST forged!'), clusterTrystState);",
     "check('cluster alley TRYST (score 616)', clusterTrystState.includes('Score 616') && clusterTrystState.includes('TRYST forged!'), clusterTrystState);"),
    ("check('cluster alley THREE (score 767)', alleyThreeState.includes('Score 767') && alleyThreeState.includes('THREE forged!'), alleyThreeState);",
     "check('cluster alley THREE (score 829)', alleyThreeState.includes('Score 829') && alleyThreeState.includes('THREE forged!'), alleyThreeState);"),
    # SWEET single
    ("check('SWEET forges for 66 (LINK+DOUBLE+UNISON+EDGE+STUMBLE)', sweetState.includes('Score 66') && sweetState.includes('SWEET forged!'), sweetState);",
     "check('SWEET forges for 99 (LINK+DOUBLE+UNISON+EDGE+STUMBLE+ET)', sweetState.includes('Score 99') && sweetState.includes('SWEET forged!'), sweetState);"),
    # TROUGH: BASKET single
    ("  // BASKET (anchor B) is a TROUGH and an EIGHTEEN: 12 base x1.45 length x1.5\n  // link x1.5 trough x1.5 eighteen = 59. MELODY (anchor M) is a bare TROUGH: 12 base",
     "  // BASKET (anchor B) is a TROUGH and an EIGHTEEN: 12 base x1.45 length x1.5\n  // link x1.5 trough x1.5 eighteen x1.5 et = 88. MELODY (anchor M) is a bare TROUGH: 12 base"),
    ("check('BASKET forges for 59 (LINK+TROUGH+EIGHTEEN)', basketState.includes('Score 59') && basketState.includes('BASKET forged!'), basketState);",
     "check('BASKET forges for 88 (LINK+TROUGH+EIGHTEEN+ET)', basketState.includes('Score 88') && basketState.includes('BASKET forged!'), basketState);"),
    # TROUGH alley
    ("  // TROUGH alley: BASKET (59) -> TROPICAL (188) -> LAWYER (315) in one",
     "  // TROUGH alley: BASKET (88) -> TROPICAL (217) -> LAWYER (344) in one\n  // (v85: BASKET 59 -> 88 — BASKET is an ET word now; TROPICAL 129 and LAWYER 127 unchanged)."),
    ("check('trough alley BASKET (score 59)', alleyBasketState.includes('Score 59') && alleyBasketState.includes('BASKET forged!'), alleyBasketState);",
     "check('trough alley BASKET (score 88)', alleyBasketState.includes('Score 88') && alleyBasketState.includes('BASKET forged!'), alleyBasketState);"),
    ("check('trough alley TROPICAL (score 188)', alleyTropicalState.includes('Score 188') && alleyTropicalState.includes('TROPICAL forged!'), alleyTropicalState);",
     "check('trough alley TROPICAL (score 217)', alleyTropicalState.includes('Score 217') && alleyTropicalState.includes('TROPICAL forged!'), alleyTropicalState);"),
    ("check('trough alley LAWYER (score 315)', alleyLawyerState.includes('Score 315') && alleyLawyerState.includes('LAWYER forged!'), alleyLawyerState);",
     "check('trough alley LAWYER (score 344)', alleyLawyerState.includes('Score 344') && alleyLawyerState.includes('LAWYER forged!'), alleyLawyerState);"),
    # TROUGH masters
    ("  // TROUGH masters: BASKET 588, CARPET 573, JACKET 639, MELODY 588 —",
     "  // TROUGH masters: BASKET 632, CARPET 610, JACKET 709, MELODY 588 —\n  // (v85: BASKET 588 -> 632, CARPET 573 -> 610, JACKET 639 -> 709 — all three are ET words now.)"),
    ("check('BASKET master pays 588', basketMasterScore === 588, 'score=' + basketMasterScore);",
     "check('BASKET master pays 632', basketMasterScore === 632, 'score=' + basketMasterScore);"),
    ("check('CARPET master pays 573', carpetMasterScore === 573, 'score=' + carpetMasterScore);",
     "check('CARPET master pays 610', carpetMasterScore === 610, 'score=' + carpetMasterScore);"),
    ("check('JACKET master pays 639', jacketMasterScore === 639, 'score=' + jacketMasterScore);",
     "check('JACKET master pays 709', jacketMasterScore === 709, 'score=' + jacketMasterScore);"),
    # DALE: ISLET + INSET
    ("  // (anchor I) is a LINK, an ELEVEN and a DALE: 22 points (neutral 15).",
     "  // (anchor I) is a LINK, an ELEVEN and a DALE: 33 points (neutral 22)."),
    ("check('ISLET forges for 22 (LINK+ELEVEN+DALE)', isletState.includes('Score 22') && isletState.includes('ISLET forged!'), isletState);",
     "check('ISLET forges for 33 (LINK+ELEVEN+DALE+ET)', isletState.includes('Score 33') && isletState.includes('ISLET forged!'), isletState);"),
    ("  // STUMBLE, an ELEVEN and a DALE: 33 points (neutral 22). And the",
     "  // STUMBLE, an ELEVEN and a DALE: 49 points (neutral 33). And the"),
    ("check('INSET forges for 33 (LINK+STUMBLE+ELEVEN+DALE)', insetState.includes('Score 33') && insetState.includes('INSET forged!'), insetState);",
     "check('INSET forges for 49 (LINK+STUMBLE+ELEVEN+DALE+ET)', insetState.includes('Score 49') && insetState.includes('INSET forged!'), insetState);"),
    # LEAP masters: PLANET
    ("  // LEAP masters: ACTIVE 621, HOSPITAL 673, PLANET 559, VENDOR 610 — the four",
     "  // LEAP masters: ACTIVE 621, HOSPITAL 673, PLANET 588, VENDOR 610 — the four\n  // (v85: PLANET 559 -> 588 — PLANET is an ET word now.)"),
    ("check('PLANET master pays 559', planetMasterScore === 559, 'score=' + planetMasterScore);",
     "check('PLANET master pays 588', planetMasterScore === 588, 'score=' + planetMasterScore);"),
    # Daily list
    ("check('daily master is one of the five hundred and twenty-three', [",
     "check('daily master is one of the five hundred and twenty-six', ["),
    ("'RACECAR', 'STREETCAR', 'GRAMMAR', 'REHEARSAL', 'CELESTIAL', 'SEASONAL'].includes(dailyInfo.master), dailyInfo.master);",
     "'RACECAR', 'STREETCAR', 'GRAMMAR', 'REHEARSAL', 'CELESTIAL', 'SEASONAL', 'TREBUCHET', 'TENET', 'TRUMPET'].includes(dailyInfo.master), dailyInfo.master);"),
]

for old, new in REPLACEMENTS:
    n = s.count(old)
    assert n == 1, f"expected 1x, found {n}x: {old[:90]!r}"
    s = s.replace(old, new)

ET_SECTION = r"""
  // ET: a word that ends in -ET (TREBUCHET, TENET, TRUMPET).
  // 66 words in the dictionary end in -ET, 0 of them bare; by length 4:5,
  // 5:14, 6:35, 7:8, 8:3, 9:1. It meets 41 of the other 76 mechanics.
  // TREBUCHET (anchor T) is a LOOP, a BOOKEND, a QUAD, a GAP7, a
  // TWO-PAIR, a SLALOM and an ET: 1039 points (neutral 346).
  // TENET (anchor T) is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND,
  // a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an ET: 750 points
  // (neutral 250).
  // TRUMPET (anchor T) is a LOOP, a WAVE, a BOOKEND, a PENTA, a SLALOM
  // and an ET: 401 points (neutral 134).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TREBUCHET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TREBUCHET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const trebuchetState = await state();
  check('TREBUCHET forges for 1039 (LOOP+BOOKEND+QUAD+GAP7+TWO-PAIR+SLALOM+ET)', trebuchetState.includes('Score 1039') && trebuchetState.includes('TREBUCHET forged!'), trebuchetState);
  const trebuchetInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ets: e.stats['ets'], badge: e.save.badges.includes('et-smith') };
  });
  check('TREBUCHET counts one ET', trebuchetInfo.ets === 1, 'ets=' + trebuchetInfo.ets);
  check('Et Smith badge granted', trebuchetInfo.badge, 'et-smith=' + trebuchetInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TENET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TENET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tenetSingleState = await state();
  check('TENET forges for 750 (LOOP+MIRROR+WAVE+WEAVE+BOOKEND+SANDWICH+TRIO+TROUGH+TWO-PAIR+ET)', tenetSingleState.includes('Score 750') && tenetSingleState.includes('TENET forged!'), tenetSingleState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TRUMPET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TRUMPET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const trumpetState = await state();
  check('TRUMPET forges for 401 (LOOP+WAVE+BOOKEND+PENTA+SLALOM+ET)', trumpetState.includes('Score 401') && trumpetState.includes('TRUMPET forged!'), trumpetState);

  // ET alley: TRUMPET -> TENET -> TREBUCHET in the School round
  // (anchor T, then T after TRUMPET ends in T, then T again after
  // TENET ends in T). All three are LINKs: 401 + 907 + 1496 = 2804, the best ET alley (exact arithmetic
  // search over 274,560 ordered triples, seq-verified against the engine).
  // TENET pays 907 in the alley (750 x1.1 streak, x1.1 chain); TREBUCHET pays 1496 (1039 x1.2 streak, x1.2 chain).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TRUMPET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TRUMPET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const etAlleyTrumpetState = await state();
  check('et alley TRUMPET (score 401)', etAlleyTrumpetState.includes('Score 401') && etAlleyTrumpetState.includes('TRUMPET forged!'), etAlleyTrumpetState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TENET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TENET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const etAlleyTenetState = await state();
  check('et alley TENET (score 1308)', etAlleyTenetState.includes('Score 1308') && etAlleyTenetState.includes('TENET forged!'), etAlleyTenetState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TREBUCHET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TREBUCHET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const etAlleyTrebuchetState = await state();
  check('et alley TREBUCHET (score 2804)', etAlleyTrebuchetState.includes('Score 2804') && etAlleyTrebuchetState.includes('TREBUCHET forged!'), etAlleyTrebuchetState);
  const etAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ets: e.stats['ets'], badge: e.save.badges.includes('et-alley') };
  });
  check('three ETs counted in the alley', etAlleyInfo.ets === 3, 'ets=' + etAlleyInfo.ets);
  check('Et Alley badge granted', etAlleyInfo.badge, 'et-alley=' + etAlleyInfo.badge);

  // ET masters: TREBUCHET 2058, TENET 1624, TRUMPET 1101
  // — the three new levels 329-331 (indices 328-330) before the Grand
  // Forge. Each master is a THEME word in its own level and an ET, on
  // top of the +500 master bonus. TREBUCHET is a MASTER, a THEME, a LOOP,
  // a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET; TENET is
  // a MASTER, a THEME, a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a
  // SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an ET; TRUMPET is a
  // MASTER, a THEME, a LOOP, a WAVE, a BOOKEND, a PENTA, a SLALOM and
  // an ET.
  // Seven older masters gained ET and are re-checked above: BASKET
  // 588 -> 632, CARPET 573 -> 610 and JACKET 639 -> 709 (TROUGH masters),
  // PLANET 559 -> 588 (LEAP masters), ROCKET 588 -> 632 (GAP masters),
  // STREET 624 -> 686 (CLUSTER masters); COMET 589 -> 633 has no dedicated
  // master check in this file.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 328);
  });
  await sleep(300);
  for (const ch of 'TREBUCHET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const trebuchetMasterState = await state();
  check('TREBUCHET master ends the level (level-done)', trebuchetMasterState.includes('level-done'), trebuchetMasterState);
  const trebuchetMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TREBUCHET master pays 2058', trebuchetMasterScore === 2058, 'score=' + trebuchetMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 329);
  });
  await sleep(300);
  for (const ch of 'TENET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tenetMasterState = await state();
  check('TENET master ends the level (level-done)', tenetMasterState.includes('level-done'), tenetMasterState);
  const tenetMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TENET master pays 1624', tenetMasterScore === 1624, 'score=' + tenetMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 330);
  });
  await sleep(300);
  for (const ch of 'TRUMPET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const trumpetMasterState = await state();
  check('TRUMPET master ends the level (level-done)', trumpetMasterState.includes('level-done'), trumpetMasterState);
  const trumpetMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TRUMPET master pays 1101', trumpetMasterScore === 1101, 'score=' + trumpetMasterScore);

"""

ANCHOR = "  check('SEASONAL master pays 1038', seasonalMasterScore === 1038, 'score=' + seasonalMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
assert s.count(ANCHOR) == 1, f"anchor count {s.count(ANCHOR)}"
s = s.replace(ANCHOR, "  check('SEASONAL master pays 1038', seasonalMasterScore === 1038, 'score=' + seasonalMasterScore);\n" + ET_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.")

P.write_text(s)
print(f"patched OK: {len(REPLACEMENTS)} replacements + ET section; {s.count(chr(10))} lines")
