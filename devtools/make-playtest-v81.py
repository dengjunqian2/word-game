#!/usr/bin/env python3
"""Apply every v80->v81 change to devtools/playtest.cjs.

All score values engine-derived (devtools/derive-playtest-v81.mjs, log
kept; forge-v81.log for the tag sentences/alleys/masters): EXAMINE forge
1968, MAGAZINE 598, MEDICINE 583, INE alley 79/709/4961, masters
EXAMINE 3452 / MAGAZINE 1397 / MEDICINE 1375, MACHINE forge 76 -> 113
+ master 613 -> 670, SHINE master 553 -> 579, FUSE SHINE 26 -> 39
(total 49 -> 62) + SUNSHINE 592 -> 888 (total 641 -> 950). Everything
else is UNCHANGED (FIRE/FIREFLY, TRIO alley, TWENTYONE alley, LY
section, EST alley 35/162/1461, ENCOURAGE forge, GAP7 alley, LANGUAGE
switchback, AGE masters 2022/1509/1392, IC masters 1307/1243/1243,
EST masters 1402/904/879, HONEST 66, HARVEST 105).
The STAIR-alley BEST fix from v80 (98 -> 112) is already in the v80
playtest.cjs this script adapts from — this script does not touch the
STAIR alley, so the fix carries over unchanged.
Run from the version dir: python3 devtools/make-playtest-v81.py
"""
import sys

SRC = 'devtools/playtest.cjs'

# (old, new, expected_count)
REPLACEMENTS = [
    # Header comment.
    ("// v80 content: 317 levels, 176 badges,",
     "// v81 content: 320 levels, 178 badges,", 1),
    ("Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic/Tempest/Greatest/Conquest, WORDSMITH finale at level 317.",
     "Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic/Tempest/Greatest/Conquest/Examine/Magazine/Medicine, WORDSMITH finale at level 320.", 1),
    # Content object: levels 318-320.
    ("      level317: h.LEVELS[316].name,\n      level317master: h.LEVELS[316].master,",
     "      level317: h.LEVELS[316].name,\n      level317master: h.LEVELS[316].master,\n      level318: h.LEVELS[317].name,\n      level318master: h.LEVELS[317].master,\n      level319: h.LEVELS[318].name,\n      level319master: h.LEVELS[318].master,\n      level320: h.LEVELS[319].name,\n      level320master: h.LEVELS[319].master,", 1),
    ("check('317 levels', content.levels === 317, 'got ' + content.levels);",
     "check('320 levels', content.levels === 320, 'got ' + content.levels);", 1),
    ("check('176 badges', content.badges === 176, 'got ' + content.badges);",
     "check('178 badges', content.badges === 178, 'got ' + content.badges);", 1),
    # Level checks: 317 is now Examine; 318/319/320 added.
    ("check('level 317 is Grand Forge', content.level317 === 'Grand Forge', content.level317);\n  check('level 317 master is WORDSMITH', content.level317master === 'WORDSMITH', content.level317master);",
     "check('level 317 is Examine', content.level317 === 'Examine', content.level317);\n  check('level 317 master is EXAMINE', content.level317master === 'EXAMINE', content.level317master);\n  check('level 318 is Magazine', content.level318 === 'Magazine', content.level318);\n  check('level 318 master is MAGAZINE', content.level318master === 'MAGAZINE', content.level318master);\n  check('level 319 is Medicine', content.level319 === 'Medicine', content.level319);\n  check('level 319 master is MEDICINE', content.level319master === 'MEDICINE', content.level319master);\n  check('level 320 is Grand Forge', content.level320 === 'Grand Forge', content.level320);\n  check('level 320 master is WORDSMITH', content.level320master === 'WORDSMITH', content.level320master);", 1),
    # MACHINE forge: 76 -> 113 (comment arithmetic corrected to the full
    # form — the v80 comment said 15 base x1.45 and omitted KNOLL; the
    # engine base is 14 and MACHINE is 7 letters, so x1.6).
    ("  // MEGAPHONE gained GAP6 in v60; COMEBACK gained PENTA in v55). MACHINE (anchor M) is a bare REACH: 15 base\n  // x1.45 length x1.5 link x1.5 reach = 50. UNIFORM (anchor U) is a bare",
     "  // MEGAPHONE gained GAP6 in v60; COMEBACK gained PENTA in v55). MACHINE (anchor M) is a LINK, a REACH, a KNOLL and an INE: 14 base\n  // x1.6 length x1.5 link x1.5 reach x1.5 knoll x1.5 ine = 113. UNIFORM (anchor U) is a bare", 1),
    ("check('MACHINE forges for 76 (LINK+REACH+KNOLL)', machineState.includes('Score 76') && machineState.includes('MACHINE forged!'), machineState);",
     "check('MACHINE forges for 113 (LINK+REACH+KNOLL+INE)', machineState.includes('Score 113') && machineState.includes('MACHINE forged!'), machineState);", 1),
    # MACHINE master: 613 -> 670.
    ("check('MACHINE master pays 613', machineMasterScore === 613, 'score=' + machineMasterScore);",
     "check('MACHINE master pays 670', machineMasterScore === 670, 'score=' + machineMasterScore);", 1),
    # SHINE master: 553 -> 579.
    ("check('SHINE master pays 553', shineMasterScore === 553, 'score=' + shineMasterScore);",
     "check('SHINE master pays 579', shineMasterScore === 579, 'score=' + shineMasterScore);", 1),
    # FUSE section: SHINE 26 -> 39 (total 49 -> 62); SUNSHINE 592 -> 888
    # (total 641 -> 950). Engine-replayed (alley-words-v81 + derive §15):
    # SUN stays 23; SHINE gains INE x1.5; SUNSHINE gains INE x1.5.
    ("  // 8 base x1.3 length x1.1 streak x1.5 fortnight x1.5 knoll = 26 (total 49); SUNSHINE 11 base\n  // x1.75 length x1.2 streak x1.5 nest x1.5 fuse x1.5 cluster x1.5 bridge x1.5 trio x1.5 fortnight x1.5 two-pair x1.5 zigzag = 592 (total 641).",
     "  // 8 base x1.3 length x1.1 streak x1.5 fortnight x1.5 knoll x1.5 ine = 39 (total 62); SUNSHINE 11 base\n  // x1.75 length x1.2 streak x1.5 nest x1.5 fuse x1.5 cluster x1.5 bridge x1.5 trio x1.5 fortnight x1.5 two-pair x1.5 zigzag x1.5 ine = 888 (total 950).", 1),
    ("check('SHINE pays (score 49)', shineState.includes('Score 49') && shineState.includes('SHINE forged!'), shineState);",
     "check('SHINE pays (score 62)', shineState.includes('Score 62') && shineState.includes('SHINE forged!'), shineState);", 1),
    ("check('FUSE word pays NEST + FUSE + BRIDGE + TRIO + FORTNIGHT + TWO-PAIR + ZIGZAG (score 641)', sunshineState.includes('Score 641') && sunshineState.includes('SUNSHINE forged!'), sunshineState);",
     "check('FUSE word pays NEST + FUSE + BRIDGE + TRIO + FORTNIGHT + TWO-PAIR + ZIGZAG + INE (score 950)', sunshineState.includes('Score 950') && sunshineState.includes('SUNSHINE forged!'), sunshineState);", 1),
    # Daily list: 511 -> 514, three new masters appended (pool order).
    ("check('daily master is one of the five hundred and eleven'",
     "check('daily master is one of the five hundred and fourteen'", 1),
    ("'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC', 'TEMPEST', 'GREATEST', 'CONQUEST'].includes(dailyInfo.master)",
     "'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC', 'TEMPEST', 'GREATEST', 'CONQUEST', 'EXAMINE', 'MAGAZINE', 'MEDICINE'].includes(dailyInfo.master)", 1),
]

INE_SECTION = r'''
  // INE: a word that ends in -INE (EXAMINE, MAGAZINE, MEDICINE).
  // 31 words in the dictionary end in -INE, 0 of them bare; by length 4:7,
  // 5:2, 6:6, 7:9, 8:3, 9:4. It meets 35 of the other 72 mechanics.
  // EXAMINE (anchor E) is a LOOP, a WAVE, a WEAVE, a BOOKEND, a PENTA,
  // a ZIGZAG, an AURORA, an ARIA and an INE: 1968 points (neutral 656).
  // MAGAZINE (anchor M) is a LINK, a WAVE, a WEAVE, a SANDWICH, a REACH,
  // a SWITCHBACK and an INE: 598 points (neutral 399).
  // MEDICINE (anchor M) is a LINK, a WEAVE, a SANDWICH, a PENTA, a
  // RAVINE, a REACH, a TWO-PAIR and an INE: 583 points (neutral 389).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EXAMINE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EXAMINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const examineState = await state();
  check('EXAMINE forges for 1968 (LOOP+WAVE+WEAVE+BOOKEND+PENTA+ZIGZAG+AURORA+ARIA+INE)', examineState.includes('Score 1968') && examineState.includes('EXAMINE forged!'), examineState);
  const examineInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ines: e.stats['ines'], badge: e.save.badges.includes('ine-smith') };
  });
  check('EXAMINE counts one INE', examineInfo.ines === 1, 'ines=' + examineInfo.ines);
  check('Ine Smith badge granted', examineInfo.badge, 'ine-smith=' + examineInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MAGAZINE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MAGAZINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const magazineState = await state();
  check('MAGAZINE forges for 598 (LINK+WAVE+WEAVE+SANDWICH+REACH+SWITCHBACK+INE)', magazineState.includes('Score 598') && magazineState.includes('MAGAZINE forged!'), magazineState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MEDICINE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MEDICINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const medicineState = await state();
  check('MEDICINE forges for 583 (LINK+WEAVE+SANDWICH+PENTA+RAVINE+REACH+TWO-PAIR+INE)', medicineState.includes('Score 583') && medicineState.includes('MEDICINE forged!'), medicineState);

  // INE alley: MINE -> ENGINE -> EXAMINE in the School round
  // (anchor M, then E after MINE ends in E, then E again after
  // ENGINE ends in E). All three are LINKs: 79 + 630 + 4252 = 4961, the best INE alley (exact arithmetic
  // search over 26,970 ordered triples, seq-verified against the engine).
  // ENGINE pays 630 in the alley (520 x1.1 streak, x1.1 chain); EXAMINE pays 4252 (1968 x1.2 streak, x1.2 chain, x1.5 nest — EXAMINE nests MINE).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MINE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ineAlleyMineState = await state();
  check('ine alley MINE (score 79)', ineAlleyMineState.includes('Score 79') && ineAlleyMineState.includes('MINE forged!'), ineAlleyMineState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ENGINE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ENGINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ineAlleyEngineState = await state();
  check('ine alley ENGINE (score 709)', ineAlleyEngineState.includes('Score 709') && ineAlleyEngineState.includes('ENGINE forged!'), ineAlleyEngineState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EXAMINE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EXAMINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ineAlleyExamineState = await state();
  check('ine alley EXAMINE (score 4961)', ineAlleyExamineState.includes('Score 4961') && ineAlleyExamineState.includes('EXAMINE forged!'), ineAlleyExamineState);
  const ineAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ines: e.stats['ines'], badge: e.save.badges.includes('ine-alley') };
  });
  check('three INEs counted in the alley', ineAlleyInfo.ines === 3, 'ines=' + ineAlleyInfo.ines);
  check('Ine Alley badge granted', ineAlleyInfo.badge, 'ine-alley=' + ineAlleyInfo.badge);

  // INE masters: EXAMINE 3452, MAGAZINE 1397, MEDICINE 1375
  // — the three new levels 317-319 (indices 316-318) before the Grand
  // Forge. Each master is a THEME word in its own level and an INE, on
  // top of the +500 master bonus. EXAMINE is a MASTER, a THEME, a LOOP,
  // a WAVE, a WEAVE, a BOOKEND, a PENTA, a ZIGZAG, an AURORA, an ARIA
  // and an INE; MAGAZINE is a MASTER, a THEME, a LINK, a WAVE, a WEAVE,
  // a SANDWICH, a REACH, a SWITCHBACK and an INE; MEDICINE is a MASTER,
  // a THEME, a LINK, a WEAVE, a SANDWICH, a PENTA, a RAVINE, a REACH,
  // a TWO-PAIR and an INE.
  // Three older masters gained INE and are re-checked above: MACHINE
  // 613 -> 670 (REACH section) and SHINE 553 -> 579 (FUSE section);
  // VALENTINE 890 -> 1084 has no dedicated master check in this file.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 316);
  });
  await sleep(300);
  for (const ch of 'EXAMINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const examineMasterState = await state();
  check('EXAMINE master ends the level (level-done)', examineMasterState.includes('level-done'), examineMasterState);
  const examineMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('EXAMINE master pays 3452', examineMasterScore === 3452, 'score=' + examineMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 317);
  });
  await sleep(300);
  for (const ch of 'MAGAZINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const magazineMasterState = await state();
  check('MAGAZINE master ends the level (level-done)', magazineMasterState.includes('level-done'), magazineMasterState);
  const magazineMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MAGAZINE master pays 1397', magazineMasterScore === 1397, 'score=' + magazineMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 318);
  });
  await sleep(300);
  for (const ch of 'MEDICINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const medicineMasterState = await state();
  check('MEDICINE master ends the level (level-done)', medicineMasterState.includes('level-done'), medicineMasterState);
  const medicineMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MEDICINE master pays 1375', medicineMasterScore === 1375, 'score=' + medicineMasterScore);

'''

def main():
    with open(SRC, encoding='utf-8') as f:
        src = f.read()
    out = src
    for old, new, expected in REPLACEMENTS:
        n = out.count(old)
        if n != expected:
            print(f'COUNT MISMATCH: expected {expected}, found {n}: {old[:90]!r}')
            sys.exit(1)
        out = out.replace(old, new)
    anchor = "  check('CONQUEST master pays 879', conquestMasterScore === 879, 'score=' + conquestMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, "  check('CONQUEST master pays 879', conquestMasterScore === 879, 'score=' + conquestMasterScore);\n" + INE_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.", 1)
    with open(SRC, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'applied {len(REPLACEMENTS)} replacements + INE section ({out.count("check(")} check() calls total)')

if __name__ == '__main__':
    main()
