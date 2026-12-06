#!/usr/bin/env python3
"""Apply every v77->v78 change to devtools/playtest.cjs.

All score values engine-derived (devtools/derive-playtest-v78.mjs, log
kept): FIRE/FIREFLY, TRIO alley, TWENTYONE alley, APTLY/ANGRILY/ANOMALY
and the LY section are UNCHANGED; ENCOURAGE forge 1169 (neutral 390),
GAP7 alley 2045/3459/5773, ENCOURAGE master 2253, VINTAGE master 634,
DAMAGE master 748, LANGUAGE forge 673 (neutral 449), AGE alley
182/901/3425, masters AVERAGE 2022 / LANGUAGE 1509 / ENGAGE 1392.
Run from the version dir: python3 devtools/make-playtest-v78.py
"""
import sys

SRC = 'devtools/playtest.cjs'

# (old, new, expected_count)
REPLACEMENTS = [
    # Header comment.
    ("// v77 content: 308 levels, 170 badges,",
     "// v78 content: 311 levels, 172 badges,", 1),
    ("Deified/Developed/Addressed/Actually/Woolly/Loudly, WORDSMITH finale at level 308.",
     "Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage, WORDSMITH finale at level 311.", 1),
    # Content object: levels 309-311.
    ("      level308: h.LEVELS[307].name,\n      level308master: h.LEVELS[307].master,",
     "      level308: h.LEVELS[307].name,\n      level308master: h.LEVELS[307].master,\n      level309: h.LEVELS[308].name,\n      level309master: h.LEVELS[308].master,\n      level310: h.LEVELS[309].name,\n      level310master: h.LEVELS[309].master,\n      level311: h.LEVELS[310].name,\n      level311master: h.LEVELS[310].master,", 1),
    ("check('308 levels', content.levels === 308, 'got ' + content.levels);",
     "check('311 levels', content.levels === 311, 'got ' + content.levels);", 1),
    ("check('170 badges', content.badges === 170, 'got ' + content.badges);",
     "check('172 badges', content.badges === 172, 'got ' + content.badges);", 1),
    # Level checks: 308 is now Average; 309/310/311 added.
    ("check('level 308 is Grand Forge', content.level308 === 'Grand Forge', content.level308);\n  check('level 308 master is WORDSMITH', content.level308master === 'WORDSMITH', content.level308master);",
     "check('level 308 is Average', content.level308 === 'Average', content.level308);\n  check('level 308 master is AVERAGE', content.level308master === 'AVERAGE', content.level308master);\n  check('level 309 is Language', content.level309 === 'Language', content.level309);\n  check('level 309 master is LANGUAGE', content.level309master === 'LANGUAGE', content.level309master);\n  check('level 310 is Engage', content.level310 === 'Engage', content.level310);\n  check('level 310 master is ENGAGE', content.level310master === 'ENGAGE', content.level310master);\n  check('level 311 is Grand Forge', content.level311 === 'Grand Forge', content.level311);\n  check('level 311 master is WORDSMITH', content.level311master === 'WORDSMITH', content.level311master);", 1),
    # EDGE masters: DAMAGE 610 -> 748 (comment only; MISSPELL 699 stays stale as in v77).
    ("  // EDGE masters: DEGREE 872, MISSPELL 699, DAMAGE 610, POTATO 698 — the",
     "  // EDGE masters: DEGREE 872, MISSPELL 699, DAMAGE 748, POTATO 698 — the", 1),
    ("check('DAMAGE master pays 665', damageMasterScore === 665, 'score=' + damageMasterScore);",
     "check('DAMAGE master pays 748', damageMasterScore === 748, 'score=' + damageMasterScore);", 1),
    # RAVINE masters: VINTAGE 559 -> 634 (comment only; SKATING 565 stays stale as in v77).
    ("  // RAVINE masters: TSUNAMI 573, SKATING 565, SIDEWALK 642, VINTAGE 559 —",
     "  // RAVINE masters: TSUNAMI 573, SKATING 565, SIDEWALK 642, VINTAGE 634 —", 1),
    ("check('VINTAGE master pays 589', vintageMasterScore === 589, 'score=' + vintageMasterScore);",
     "check('VINTAGE master pays 634', vintageMasterScore === 634, 'score=' + vintageMasterScore);", 1),
    # ENCOURAGE forge: 779 -> 1169 (neutral 390); tag list gains AURORA, ARIA, AGE.
    ("ENCOURAGE (anchor E) is a LOOP, a DUET, a BOOKEND,\n  // a GAP7 and a ZIGZAG: 346 points (neutral 12).",
     "ENCOURAGE (anchor E) is a LOOP, a DUET, a BOOKEND,\n  // a GAP7, a ZIGZAG, an AURORA, an ARIA and an AGE: 1169 points (neutral 390).", 1),
    ("check('ENCOURAGE forges for 779 (LOOP+DUET+BOOKEND+GAP7+ZIGZAG+AURORA+ARIA)', encourageState.includes('Score 779')",
     "check('ENCOURAGE forges for 1169 (LOOP+DUET+BOOKEND+GAP7+ZIGZAG+AURORA+ARIA+AGE)', encourageState.includes('Score 1169')", 1),
    # GAP7 alley: EVAPORATE (2045) -> ENCOURAGE (3459) -> ELABORATE (5773).
    ("  // GAP7 alley: EVAPORATE (909) -> ENCOURAGE (1328) -> ELABORATE (2356)\n  // in the School round (anchor E throughout — each word ends in E, so\n  // the anchor advances to E by itself). EVAPORATE is a LINK, a WAVE,\n  // a WEAVE, a BOOKEND, a TRIO, a GAP7 and a TWO-PAIR; ENCOURAGE is a LOOP,\n  // a DUET, a BOOKEND, a GAP7 and a ZIGZAG; ELABORATE is a LOOP, a WEAVE,\n  // a BOOKEND, a TRIO, a GAP7, a TWO-PAIR and a ZIGZAG. The streak lifts the second forge x1.1 and the\n  // third x1.2, and the chain lifts the second x1.1 and the third x1.2:\n  // 909 + 419 + 1028 = 2356. (None of the three is a School theme word,\n  // so the alley runs in School.)",
     "  // GAP7 alley: EVAPORATE (2045) -> ENCOURAGE (3459) -> ELABORATE (5773)\n  // in the School round (anchor E throughout — each word ends in E, so\n  // the anchor advances to E by itself). EVAPORATE is a LINK, a WAVE,\n  // a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, an AURORA and an ARIA; ENCOURAGE is a LOOP,\n  // a DUET, a BOOKEND, a GAP7, a ZIGZAG, an AURORA, an ARIA and an AGE; ELABORATE is a LOOP, a WEAVE,\n  // a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, a ZIGZAG, an AURORA and an ARIA. The streak lifts the second forge x1.1 and the\n  // third x1.2, and the chain lifts the second x1.1 and the third x1.2:\n  // 2045 + 1414 + 2314 = 5773. (None of the three is a School theme word,\n  // so the alley runs in School.)", 1),
    ("check('gap7 alley ENCOURAGE (score 2988)', alleyEncourageState.includes('Score 2988')",
     "check('gap7 alley ENCOURAGE (score 3459)', alleyEncourageState.includes('Score 3459')", 1),
    ("check('gap7 alley ELABORATE (score 5302)', alleyElaborateState.includes('Score 5302')",
     "check('gap7 alley ELABORATE (score 5773)', alleyElaborateState.includes('Score 5773')", 1),
    # GAP7 masters: ENCOURAGE 1279 -> 2253 (comment only; EVAPORATE 2545 stays stale as in v77).
    ("  // GAP7 masters: SOMETIMES 2399, ANDROMEDA 2399, EVAPORATE 2545,\n  // ENCOURAGE 1279 — the four new levels 252-255 (indices 251-254)",
     "  // GAP7 masters: SOMETIMES 2399, ANDROMEDA 2399, EVAPORATE 2545,\n  // ENCOURAGE 2253 — the four new levels 252-255 (indices 251-254)", 1),
    ("check('ENCOURAGE master pays 1669', encourageMasterScore === 1669, 'score=' + encourageMasterScore);",
     "check('ENCOURAGE master pays 2253', encourageMasterScore === 2253, 'score=' + encourageMasterScore);", 1),
    # LANGUAGE switchback single: 449 -> 673 (neutral 449); tag list gains AGE.
    ("  // LANGUAGE (anchor L) is a LINK, a WAVE, a DUET, a BRIDGE, a TRIO, a\n  // BOUND, a TWO-PAIR and a SWITCHBACK: 449 points (neutral 299).",
     "  // LANGUAGE (anchor L) is a LINK, a WAVE, a DUET, a BRIDGE, a TRIO, a\n  // BOUND, a TWO-PAIR, a SWITCHBACK and an AGE: 673 points (neutral 449).", 1),
    ("check('LANGUAGE forges for 449 (LINK+WAVE+DUET+BRIDGE+TRIO+BOUND+TWO-PAIR+SWITCHBACK)', languageSwitchbackState.includes('Score 449')",
     "check('LANGUAGE forges for 673 (LINK+WAVE+DUET+BRIDGE+TRIO+BOUND+TWO-PAIR+SWITCHBACK+AGE)', languageSwitchbackState.includes('Score 673')", 1),
    # Daily list: 502 -> 505, three new masters appended (pool order).
    ("check('daily master is one of the five hundred and two'",
     "check('daily master is one of the five hundred and five'", 1),
    ("'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY'].includes(dailyInfo.master)",
     "'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE'].includes(dailyInfo.master)", 1),
]

AGE_SECTION = r'''
  // AGE: a word that ends in -AGE (AVERAGE, LANGUAGE, ENGAGE).
  // 30 words in the dictionary end in -AGE, 0 of them bare; by length 4:4,
  // 5:2, 6:7, 7:12, 8:3, 9:2. It meets 30 of the other 69 mechanics.
  // AVERAGE (anchor A) is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a
  // TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE: 1015 points (neutral 677).
  // LANGUAGE (anchor L) is a LINK, a WAVE, a DUET, a BRIDGE, a TRIO, a
  // BOUND, a TWO-PAIR, a SWITCHBACK and an AGE: 673 points (neutral 449).
  // ENGAGE (anchor E) is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST,
  // a TWO-PAIR, an AURORA and an AGE: 595 points (neutral 198).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AVERAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AVERAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const averageState = await state();
  check('AVERAGE forges for 1015 (LINK+WAVE+WEAVE+TRIO+LEAP+TWO-PAIR+ZIGZAG+AURORA+ARIA+AGE)', averageState.includes('Score 1015') && averageState.includes('AVERAGE forged!'), averageState);
  const averageInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ages: e.stats['ages'], badge: e.save.badges.includes('age-smith') };
  });
  check('AVERAGE counts one AGE', averageInfo.ages === 1, 'ages=' + averageInfo.ages);
  check('Age Smith badge granted', averageInfo.badge, 'age-smith=' + averageInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LANGUAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LANGUAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const languageState = await state();
  check('LANGUAGE forges for 673 (LINK+WAVE+DUET+BRIDGE+TRIO+BOUND+TWO-PAIR+SWITCHBACK+AGE)', languageState.includes('Score 673') && languageState.includes('LANGUAGE forged!'), languageState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENGAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENGAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const engageState = await state();
  check('ENGAGE forges for 595 (LOOP+BOOKEND+SANDWICH+QUAD+CREST+TWO-PAIR+AURORA+AGE)', engageState.includes('Score 595') && engageState.includes('ENGAGE forged!'), engageState);

  // AGE alley: COURAGE -> ENGAGE -> ENCOURAGE in the School round
  // (anchor C, then E after COURAGE ends in E, then E again after
  // ENGAGE ends in E). All three are LINKs: 182 + 719 + 2524 = 3425, the best AGE alley (exact arithmetic
  // search over 24,360 ordered triples, seq-verified against the engine).
  // ENCOURAGE pays 2524 in the alley, not 1683: it NESTs COURAGE, forged
  // just before it in the round (ENCOURAGE contains COURAGE), on top of
  // the streak x1.2 and chain x1.2; ENGAGE pays 719 (streak x1.1, chain x1.1).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COURAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COURAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ageAlleyCourageState = await state();
  check('age alley COURAGE (score 182)', ageAlleyCourageState.includes('Score 182') && ageAlleyCourageState.includes('COURAGE forged!'), ageAlleyCourageState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ENGAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ENGAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ageAlleyEngageState = await state();
  check('age alley ENGAGE (score 901)', ageAlleyEngageState.includes('Score 901') && ageAlleyEngageState.includes('ENGAGE forged!'), ageAlleyEngageState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ENCOURAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ENCOURAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ageAlleyEncourageState = await state();
  check('age alley ENCOURAGE (score 3425)', ageAlleyEncourageState.includes('Score 3425') && ageAlleyEncourageState.includes('ENCOURAGE forged!'), ageAlleyEncourageState);
  const ageAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ages: e.stats['ages'], badge: e.save.badges.includes('age-alley') };
  });
  check('three AGEs counted in the alley', ageAlleyInfo.ages === 3, 'ages=' + ageAlleyInfo.ages);
  check('Age Alley badge granted', ageAlleyInfo.badge, 'age-alley=' + ageAlleyInfo.badge);

  // AGE masters: AVERAGE 2022, LANGUAGE 1509, ENGAGE 1392
  // — the three new levels 308-310 (indices 307-309) before the Grand
  // Forge. Each master is a THEME word in its own level and an AGE, on
  // top of the +500 master bonus. AVERAGE is a MASTER, a THEME, a LINK,
  // a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA,
  // an ARIA and an AGE; LANGUAGE is a MASTER, a THEME, a LINK, a WAVE,
  // a DUET, a BRIDGE, a TRIO, a BOUND, a TWO-PAIR, a SWITCHBACK and an
  // AGE; ENGAGE is a MASTER, a THEME, a LOOP, a BOOKEND, a SANDWICH, a
  // QUAD, a CREST, a TWO-PAIR, an AURORA and an AGE. Five older masters
  // gained AGE: DAMAGE 665 -> 748, MIRAGE 649 -> 723, ENCOURAGE
  // 1669 -> 2253, COTTAGE 568 -> 601 and VINTAGE 589 -> 634 (re-checked
  // in their own sections above).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 307);
  });
  await sleep(300);
  for (const ch of 'AVERAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const averageMasterState = await state();
  check('AVERAGE master ends the level (level-done)', averageMasterState.includes('level-done'), averageMasterState);
  const averageMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('AVERAGE master pays 2022', averageMasterScore === 2022, 'score=' + averageMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 308);
  });
  await sleep(300);
  for (const ch of 'LANGUAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const languageMasterState = await state();
  check('LANGUAGE master ends the level (level-done)', languageMasterState.includes('level-done'), languageMasterState);
  const languageMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('LANGUAGE master pays 1509', languageMasterScore === 1509, 'score=' + languageMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 309);
  });
  await sleep(300);
  for (const ch of 'ENGAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const engageMasterState = await state();
  check('ENGAGE master ends the level (level-done)', engageMasterState.includes('level-done'), engageMasterState);
  const engageMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ENGAGE master pays 1392', engageMasterScore === 1392, 'score=' + engageMasterScore);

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
    anchor = "  check('LOUDLY master pays 1057', loudlyMasterScore === 1057, 'score=' + loudlyMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, "  check('LOUDLY master pays 1057', loudlyMasterScore === 1057, 'score=' + loudlyMasterScore);\n" + AGE_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.", 1)
    with open(SRC, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'applied {len(REPLACEMENTS)} replacements + AGE section ({out.count("check(")} check() calls total)')

if __name__ == '__main__':
    main()
