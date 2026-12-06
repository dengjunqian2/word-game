#!/usr/bin/env python3
"""Apply every v79->v80 change to devtools/playtest.cjs.

All score values engine-derived (devtools/derive-playtest-v80.mjs, log
kept; forge-v80.log for the tag sentences/alleys/masters): HONEST forge
44 -> 66, HONEST master 566 -> 599, EST alley 35/162/1461, masters
TEMPEST 1402 / GREATEST 904 / CONQUEST 879. Everything else is UNCHANGED
(FIRE/FIREFLY, TRIO alley, TWENTYONE alley, LY section, ENCOURAGE forge,
GAP7 alley, LANGUAGE switchback, AGE masters 2022/1509/1392, IC section).
Run from the version dir: python3 devtools/make-playtest-v80.py
"""
import sys

SRC = 'devtools/playtest.cjs'

# (old, new, expected_count)
REPLACEMENTS = [
    # Header comment.
    ("// v79 content: 314 levels, 174 badges,",
     "// v80 content: 317 levels, 176 badges,", 1),
    ("Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic, WORDSMITH finale at level 314.",
     "Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic/Tempest/Greatest/Conquest, WORDSMITH finale at level 317.", 1),
    # Content object: levels 315-317.
    ("      level314: h.LEVELS[313].name,\n      level314master: h.LEVELS[313].master,",
     "      level314: h.LEVELS[313].name,\n      level314master: h.LEVELS[313].master,\n      level315: h.LEVELS[314].name,\n      level315master: h.LEVELS[314].master,\n      level316: h.LEVELS[315].name,\n      level316master: h.LEVELS[315].master,\n      level317: h.LEVELS[316].name,\n      level317master: h.LEVELS[316].master,", 1),
    ("check('314 levels', content.levels === 314, 'got ' + content.levels);",
     "check('317 levels', content.levels === 317, 'got ' + content.levels);", 1),
    ("check('174 badges', content.badges === 174, 'got ' + content.badges);",
     "check('176 badges', content.badges === 176, 'got ' + content.badges);", 1),
    # Level checks: 314 is now Tempest; 315/316/317 added.
    ("check('level 314 is Grand Forge', content.level314 === 'Grand Forge', content.level314);\n  check('level 314 master is WORDSMITH', content.level314master === 'WORDSMITH', content.level314master);",
     "check('level 314 is Tempest', content.level314 === 'Tempest', content.level314);\n  check('level 314 master is TEMPEST', content.level314master === 'TEMPEST', content.level314master);\n  check('level 315 is Greatest', content.level315 === 'Greatest', content.level315);\n  check('level 315 master is GREATEST', content.level315master === 'GREATEST', content.level315master);\n  check('level 316 is Conquest', content.level316 === 'Conquest', content.level316);\n  check('level 316 master is CONQUEST', content.level316master === 'CONQUEST', content.level316master);\n  check('level 317 is Grand Forge', content.level317 === 'Grand Forge', content.level317);\n  check('level 317 master is WORDSMITH', content.level317master === 'WORDSMITH', content.level317master);", 1),
    # HONEST forge: 44 -> 66 (comment arithmetic gains the DALE multiplier
    # it previously omitted, plus the EST multiplier).
    ("  // FINGER (anchor F) is a bare DOZEN and an ER: 10 base x1.45 length x1.5 link\n  // x1.5 dozen x1.5 er = 49. HONEST (anchor H) is a bare DOZEN: 9 base x1.45\n  // length x1.5 link x1.5 dozen = 29. MONKEY (anchor M) is a bare",
     "  // FINGER (anchor F) is a bare DOZEN and an ER: 10 base x1.45 length x1.5 link\n  // x1.5 dozen x1.5 er = 49. HONEST (anchor H) is a DOZEN, a DALE and an EST: 9 base x1.45\n  // length x1.5 link x1.5 dozen x1.5 dale x1.5 est = 66. MONKEY (anchor M) is a bare", 1),
    ("check('HONEST forges for 44 (LINK+DOZEN+DALE)', honestState.includes('Score 44') && honestState.includes('HONEST forged!'), honestState);",
     "check('HONEST forges for 66 (LINK+DOZEN+DALE+EST)', honestState.includes('Score 66') && honestState.includes('HONEST forged!'), honestState);", 1),
    # HONEST master: comment value 544 -> 599, check 566 -> 599.
    ("  // DOZEN masters: BROKEN 559, FINGER 549, HONEST 544, MONKEY 573 —",
     "  // DOZEN masters: BROKEN 559, FINGER 549, HONEST 599, MONKEY 573 —", 1),
    ("check('HONEST master pays 566', honestMasterScore === 566, 'score=' + honestMasterScore);",
     "check('HONEST master pays 599', honestMasterScore === 599, 'score=' + honestMasterScore);", 1),
    # Daily list: 508 -> 511, three new masters appended (pool order).
    ("check('daily master is one of the five hundred and eight'",
     "check('daily master is one of the five hundred and eleven'", 1),
    ("'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC'].includes(dailyInfo.master)",
     "'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC', 'TEMPEST', 'GREATEST', 'CONQUEST'].includes(dailyInfo.master)", 1),
]

EST_SECTION = r'''
  // EST: a word that ends in -EST (TEMPEST, GREATEST, CONQUEST).
  // 25 words in the dictionary end in -EST, 0 of them bare; by length 4:8,
  // 5:4, 6:6, 7:4, 8:3. It meets 27 of the other 71 mechanics.
  // TEMPEST (anchor T) is a LOOP, a BOOKEND, a BRIDGE, a PENTA, a TROUGH,
  // a TWO-PAIR and an EST: 601 points (neutral 200).
  // GREATEST (anchor G) is a LINK, a DUET, a BRIDGE, a RANGE, a BAKER,
  // a TWO-PAIR and an EST: 269 points (neutral 179).
  // CONQUEST (anchor C) is a LINK, a DUET, a RANGE, a SEVENTEEN and an
  // EST: 252 points (neutral 168).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TEMPEST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TEMPEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tempestState = await state();
  check('TEMPEST forges for 601 (LOOP+BOOKEND+BRIDGE+PENTA+TROUGH+TWO-PAIR+EST)', tempestState.includes('Score 601') && tempestState.includes('TEMPEST forged!'), tempestState);
  const tempestInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ests: e.stats['ests'], badge: e.save.badges.includes('est-smith') };
  });
  check('TEMPEST counts one EST', tempestInfo.ests === 1, 'ests=' + tempestInfo.ests);
  check('Est Smith badge granted', tempestInfo.badge, 'est-smith=' + tempestInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GREATEST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GREATEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const greatestState = await state();
  check('GREATEST forges for 269 (LINK+DUET+BRIDGE+RANGE+BAKER+TWO-PAIR+EST)', greatestState.includes('Score 269') && greatestState.includes('GREATEST forged!'), greatestState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CONQUEST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CONQUEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const conquestState = await state();
  check('CONQUEST forges for 252 (LINK+DUET+RANGE+SEVENTEEN+EST)', conquestState.includes('Score 252') && conquestState.includes('CONQUEST forged!'), conquestState);

  // EST alley: PEST -> TEST -> TEMPEST in the School round
  // (anchor P, then T after PEST ends in T, then T again after
  // TEST ends in T). All three are LINKs: 35 + 127 + 1299 = 1461, the best EST alley (exact arithmetic
  // search over 13,800 ordered triples, seq-verified against the engine).
  // TEST pays 127 in the alley (70 x1.1 streak, x1.1 chain, x1.5 ladder — TEST differs from PEST by one
  // letter); TEMPEST pays 1299 (601 x1.2 streak, x1.2 chain, x1.5 nest — TEMPEST nests PEST).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PEST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const estAlleyPestState = await state();
  check('est alley PEST (score 35)', estAlleyPestState.includes('Score 35') && estAlleyPestState.includes('PEST forged!'), estAlleyPestState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TEST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const estAlleyTestState = await state();
  check('est alley TEST (score 162)', estAlleyTestState.includes('Score 162') && estAlleyTestState.includes('TEST forged!'), estAlleyTestState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TEMPEST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TEMPEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const estAlleyTempestState = await state();
  check('est alley TEMPEST (score 1461)', estAlleyTempestState.includes('Score 1461') && estAlleyTempestState.includes('TEMPEST forged!'), estAlleyTempestState);
  const estAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ests: e.stats['ests'], badge: e.save.badges.includes('est-alley') };
  });
  check('three ESTs counted in the alley', estAlleyInfo.ests === 3, 'ests=' + estAlleyInfo.ests);
  check('Est Alley badge granted', estAlleyInfo.badge, 'est-alley=' + estAlleyInfo.badge);

  // EST masters: TEMPEST 1402, GREATEST 904, CONQUEST 879
  // — the three new levels 314-316 (indices 313-315) before the Grand
  // Forge. Each master is a THEME word in its own level and an EST, on
  // top of the +500 master bonus. TEMPEST is a MASTER, a THEME, a LOOP,
  // a BOOKEND, a BRIDGE, a PENTA, a TROUGH, a TWO-PAIR and an EST;
  // GREATEST is a MASTER, a THEME, a LINK, a DUET, a BRIDGE, a RANGE,
  // a BAKER, a TWO-PAIR and an EST; CONQUEST is a MASTER, a THEME, a
  // LINK, a DUET, a RANGE, a SEVENTEEN and an EST.
  // One older master gained EST and is re-checked above: HONEST 566 -> 599
  // (DOZEN section). HARVEST 605 -> 658 also gained EST; it has no
  // dedicated master check in this file.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 313);
  });
  await sleep(300);
  for (const ch of 'TEMPEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tempestMasterState = await state();
  check('TEMPEST master ends the level (level-done)', tempestMasterState.includes('level-done'), tempestMasterState);
  const tempestMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TEMPEST master pays 1402', tempestMasterScore === 1402, 'score=' + tempestMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 314);
  });
  await sleep(300);
  for (const ch of 'GREATEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const greatestMasterState = await state();
  check('GREATEST master ends the level (level-done)', greatestMasterState.includes('level-done'), greatestMasterState);
  const greatestMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GREATEST master pays 904', greatestMasterScore === 904, 'score=' + greatestMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 315);
  });
  await sleep(300);
  for (const ch of 'CONQUEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const conquestMasterState = await state();
  check('CONQUEST master ends the level (level-done)', conquestMasterState.includes('level-done'), conquestMasterState);
  const conquestMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CONQUEST master pays 879', conquestMasterScore === 879, 'score=' + conquestMasterScore);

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
    anchor = "  check('CRITIC master pays 1243', criticMasterScore === 1243, 'score=' + criticMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, "  check('CRITIC master pays 1243', criticMasterScore === 1243, 'score=' + criticMasterScore);\n" + EST_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.", 1)
    with open(SRC, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'applied {len(REPLACEMENTS)} replacements + EST section ({out.count("check(")} check() calls total)')

if __name__ == '__main__':
    main()
