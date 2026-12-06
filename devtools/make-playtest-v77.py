#!/usr/bin/env python3
"""Apply every v76->v77 change to devtools/playtest.cjs.

All score values engine-derived (devtools/derive-playtest-v77.mjs, log
kept): FIREFLY forge 522, TRIO alley 66/239/398, TWENTYONE alley
69/177/305, APTLY 148 / ANGRILY 134 / ANOMALY 146, ACTUALLY 729,
WOOLLY 557, LOUDLY 372, LY alley 729/1050/1496, masters ACTUALLY 1593 /
WOOLLY 1336 / LOUDLY 1057, FIREFLY master 1156, BUTTERFLY master 704.
Run from the version dir: python3 devtools/make-playtest-v77.py
"""
import sys

SRC = 'devtools/playtest.cjs'

# (old, new, expected_count)
REPLACEMENTS = [
    # Header comment.
    ("// v76 content: 305 levels, 168 badges,",
     "// v77 content: 308 levels, 170 badges,", 1),
    ("Deified/Developed/Addressed, WORDSMITH finale at level 305.",
     "Deified/Developed/Addressed/Actually/Woolly/Loudly, WORDSMITH finale at level 308.", 1),
    # Content object: levels 306-308.
    ("      level305: h.LEVELS[304].name,\n      level305master: h.LEVELS[304].master,",
     "      level305: h.LEVELS[304].name,\n      level305master: h.LEVELS[304].master,\n      level306: h.LEVELS[305].name,\n      level306master: h.LEVELS[305].master,\n      level307: h.LEVELS[306].name,\n      level307master: h.LEVELS[306].master,\n      level308: h.LEVELS[307].name,\n      level308master: h.LEVELS[307].master,", 1),
    ("check('305 levels', content.levels === 305, 'got ' + content.levels);",
     "check('308 levels', content.levels === 308, 'got ' + content.levels);", 1),
    ("check('168 badges', content.badges === 168, 'got ' + content.badges);",
     "check('170 badges', content.badges === 170, 'got ' + content.badges);", 1),
    # Level checks: 305 is now Actually; 306/307/308 added.
    ("check('level 305 is Grand Forge', content.level305 === 'Grand Forge', content.level305);\n  check('level 305 master is WORDSMITH', content.level305master === 'WORDSMITH', content.level305master);",
     "check('level 305 is Actually', content.level305 === 'Actually', content.level305);\n  check('level 305 master is ACTUALLY', content.level305master === 'ACTUALLY', content.level305master);\n  check('level 306 is Woolly', content.level306 === 'Woolly', content.level306);\n  check('level 306 master is WOOLLY', content.level306master === 'WOOLLY', content.level306master);\n  check('level 307 is Loudly', content.level307 === 'Loudly', content.level307);\n  check('level 307 master is LOUDLY', content.level307master === 'LOUDLY', content.level307master);\n  check('level 308 is Grand Forge', content.level308 === 'Grand Forge', content.level308);\n  check('level 308 master is WORDSMITH', content.level308master === 'WORDSMITH', content.level308master);", 1),
    # FIREFLY forge: 362 -> 522 (FIREFLY gains LY + DALE is in the tags).
    ("  // peak x1.5 weave x1.5 edge = 41; FIREFLY 16 base x1.6 length x1.1\n  // streak x1.5 nest x1.5 cluster x1.5 trio x1.5 stumble x1.5 nineteen = 214. Total 255.",
     "  // peak x1.5 weave x1.5 edge = 41; FIREFLY 16 base x1.6 length x1.1\n  // streak x1.5 nest x1.5 cluster x1.5 trio x1.5 stumble x1.5 nineteen\n  // x1.5 dale x1.5 ly = 481. Total 522.", 1),
    ("check('FIREFLY forges (score 362)', fireflyState.includes('Score 362')",
     "check('FIREFLY forges (score 522)', fireflyState.includes('Score 522')", 1),
    # TRIO alley: GLOBAL 66 (comment arithmetic gains the missing x1.5 dale),
    # LIKELY 181 -> 239, LIVELY 287 -> 398.
    ("  // GLOBAL (anchor G) is a TRIO and a VAULT (G to L is five steps): 9 base x1.45 length x1.5 link\n  // x1.5 trio x1.5 vault = 44. And the GLOBAL -> LIKELY -> LIVELY alley forges\n  // three TRIOs in one round: GLOBAL 44 (LINK + TRIO + VAULT), LIKELY 115\n  // (LINK + TRIO + TROUGH + BAKER, streak x1.1, chain x2), LIVELY 106 (LADDER + TRIO + TROUGH + BAKER,\n  // streak x1.2), total 265, and the Trio Alley badge is granted.",
     "  // GLOBAL (anchor G) is a TRIO and a VAULT (G to L is five steps): 9 base x1.45 length x1.5 link\n  // x1.5 trio x1.5 vault x1.5 dale = 66. And the GLOBAL -> LIKELY -> LIVELY alley forges\n  // three TRIOs in one round: GLOBAL 66 (LINK + TRIO + VAULT + DALE), LIKELY 173\n  // (LINK + TRIO + TROUGH + BAKER + LY, streak x1.1, chain x2), LIVELY 159 (LADDER + TRIO + TROUGH + BAKER + LY,\n  // streak x1.2), total 398, and the Trio Alley badge is granted.", 1),
    ("  // TRIO alley: GLOBAL (44) -> LIKELY (159) -> LIVELY (265) in one School",
     "  // TRIO alley: GLOBAL (66) -> LIKELY (239) -> LIVELY (398) in one School", 1),
    ("check('trio alley LIKELY (score 181)', alleyLikelyState.includes('Score 181')",
     "check('trio alley LIKELY (score 239)', alleyLikelyState.includes('Score 239')", 1),
    ("check('trio alley LIVELY (score 287)', alleyLivelyState.includes('Score 287')",
     "check('trio alley LIVELY (score 398)', alleyLivelyState.includes('Score 398')", 1),
    # TWENTYONE alley: DAILY 262 -> 305.
    ("  // TWENTYONE alley: DONKEY (46) -> YIELD (118) -> DAILY (203) in the",
     "  // TWENTYONE alley: DONKEY (69) -> YIELD (177) -> DAILY (305) in the", 1),
    ("  // a LINK, a VALLEY, a DUET and a TWENTYONE. The streak lifts the",
     "  // a LINK, a VALLEY, a DUET, a TWENTYONE and an LY. The streak lifts the", 1),
    ("  // x1.1 and the third x1.2: 46 + 72 + 85 = 203. (None of the three is a",
     "  // x1.1 and the third x1.2: 69 + 108 + 128 = 305. (None of the three is a", 1),
    ("check('twentyone alley DAILY (score 262)', alleyDailyState.includes('Score 262')",
     "check('twentyone alley DAILY (score 305)', alleyDailyState.includes('Score 305')", 1),
    # New-word LINK singles: APTLY 99 -> 148, ANGRILY 89 -> 134, ANOMALY 97 -> 146.
    ("  // New words as LINK values (engine-replayed): APTLY is a LINK, a\n  // CLUSTER, a STUMBLE and a TWENTYFOUR (66 points); ANGRILY is a LINK,\n  // a CLUSTER, a RANGE and a TWENTYFOUR (89 points); ANOMALY is a LINK,\n  // a TRIO and a TWENTYFOUR (65 points); BLITZ is a LINK, a STUMBLE and\n  // a TWENTYFOUR (70 points).",
     "  // New words as LINK values (engine-replayed): APTLY is a LINK, a\n  // CLUSTER, a STUMBLE, a TWENTYFOUR, a DALE and an LY (148 points);\n  // ANGRILY is a LINK, a CLUSTER, a RANGE, a TWENTYFOUR and an LY\n  // (134 points); ANOMALY is a LINK, a TRIO, a TWENTYFOUR, a DALE and\n  // an LY (146 points); BLITZ is a LINK, a STUMBLE and a TWENTYFOUR\n  // (105 points).", 1),
    ("check('APTLY forges for 99 (LINK value)', aptlyState.includes('Score 99')",
     "check('APTLY forges for 148 (LINK value)', aptlyState.includes('Score 148')", 1),
    ("check('ANGRILY forges for 89 (LINK value)', angrilyState.includes('Score 89')",
     "check('ANGRILY forges for 134 (LINK value)', angrilyState.includes('Score 134')", 1),
    ("check('ANOMALY forges for 97 (LINK value)', anomalyState.includes('Score 97')",
     "check('ANOMALY forges for 146 (LINK value)', anomalyState.includes('Score 146')", 1),
    # DALE masters: FIREFLY 937 -> 1156.
    ("  // DALE masters: ABSTRACT 1038, FIREFLY 937, EQUINOX 919, AVOCADO 1033",
     "  // DALE masters: ABSTRACT 1038, FIREFLY 1156, EQUINOX 919, AVOCADO 1033", 1),
    ("  // a DALE; FIREFLY is a MASTER, a THEME, a LINK, a CLUSTER, a TRIO, a\n  // STUMBLE, a NINETEEN and a DALE;",
     "  // a DALE; FIREFLY is a MASTER, a THEME, a LINK, a CLUSTER, a TRIO, a\n  // STUMBLE, a NINETEEN, a DALE and an LY;", 1),
    ("check('FIREFLY master pays 937', fireflyMasterScore === 937, 'score=' + fireflyMasterScore);",
     "check('FIREFLY master pays 1156', fireflyMasterScore === 1156, 'score=' + fireflyMasterScore);", 1),
    # Daily list: 499 -> 502, three new masters appended (pool order).
    ("check('daily master is one of the four hundred and ninety-nine'",
     "check('daily master is one of the five hundred and two'", 1),
    ("'REPAPER', 'ADDRESSED'].includes(dailyInfo.master)",
     "'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY'].includes(dailyInfo.master)", 1),
]

LY_SECTION = r'''
  // LY: a word that ends in -LY (ACTUALLY, WOOLLY, LOUDLY).
  // 41 words in the dictionary end in -LY, 0 of them bare; by length 3:1,
  // 4:6, 5:12, 6:14, 7:5, 8:1, 9:2. It meets 31 of the other 68 mechanics.
  // ACTUALLY (anchor A) is a LINK, a DOUBLE, a DUET, a CLUSTER, a TRIO, a
  // STUMBLE, a TWENTYFOUR, a TWO-PAIR and an LY: 729 points (neutral 486).
  // WOOLLY (anchor W) is a LINK, a DOUBLE, a VALLEY, a UNISON, a TWIN, a
  // CLUSTER, a GAP, a TWO-PAIR and an LY: 557 points (neutral 372).
  // LOUDLY (anchor L) is a LINK, a DUET, a CLUSTER, a TRIO, a STUMBLE, a
  // BAKER, a DALE and an LY: 372 points (neutral 248).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ACTUALLY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ACTUALLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const actuallyState = await state();
  check('ACTUALLY forges for 729 (LINK+DOUBLE+DUET+CLUSTER+TRIO+STUMBLE+TWENTYFOUR+TWO-PAIR+LY)', actuallyState.includes('Score 729') && actuallyState.includes('ACTUALLY forged!'), actuallyState);
  const actuallyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { lys: e.stats['lys'], badge: e.save.badges.includes('ly-smith') };
  });
  check('ACTUALLY counts one LY', actuallyInfo.lys === 1, 'lys=' + actuallyInfo.lys);
  check('Ly Smith badge granted', actuallyInfo.badge, 'ly-smith=' + actuallyInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WOOLLY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WOOLLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const woollyState = await state();
  check('WOOLLY forges for 557 (LINK+DOUBLE+VALLEY+UNISON+TWIN+CLUSTER+GAP+TWO-PAIR+LY)', woollyState.includes('Score 557') && woollyState.includes('WOOLLY forged!'), woollyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LOUDLY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LOUDLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const loudlyState = await state();
  check('LOUDLY forges for 372 (LINK+DUET+CLUSTER+TRIO+STUMBLE+BAKER+DALE+LY)', loudlyState.includes('Score 372') && loudlyState.includes('LOUDLY forged!'), loudlyState);

  // LY alley: ACTUALLY -> FIREFLY -> WOOLLY in the School round
  // (anchor A, then Y after ACTUALLY ends in Y, then Y again after
  // FIREFLY ends in Y). Only ACTUALLY is a LINK — FIREFLY and WOOLLY
  // hold the Y but do not start with it, so they pay their non-LINK
  // values: 729 + 321 + 446 = 1496, the best LY alley (exact arithmetic
  // search over 63,960 ordered triples, seq-verified against the engine).
  // No all-LINK LY alley exists: every LY word ends in Y and none starts
  // with Y.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ACTUALLY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ACTUALLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const lyAlleyActuallyState = await state();
  check('ly alley ACTUALLY (score 729)', lyAlleyActuallyState.includes('Score 729') && lyAlleyActuallyState.includes('ACTUALLY forged!'), lyAlleyActuallyState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'FIREFLY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'FIREFLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const lyAlleyFireflyState = await state();
  check('ly alley FIREFLY (score 1050)', lyAlleyFireflyState.includes('Score 1050') && lyAlleyFireflyState.includes('FIREFLY forged!'), lyAlleyFireflyState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WOOLLY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WOOLLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const lyAlleyWoollyState = await state();
  check('ly alley WOOLLY (score 1496)', lyAlleyWoollyState.includes('Score 1496') && lyAlleyWoollyState.includes('WOOLLY forged!'), lyAlleyWoollyState);
  const lyAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { lys: e.stats['lys'], badge: e.save.badges.includes('ly-alley') };
  });
  check('three LYs counted in the alley', lyAlleyInfo.lys === 3, 'lys=' + lyAlleyInfo.lys);
  check('Ly Alley badge granted', lyAlleyInfo.badge, 'ly-alley=' + lyAlleyInfo.badge);

  // LY masters: ACTUALLY 1593, WOOLLY 1336, LOUDLY 1057
  // — the three new levels 305-307 (indices 304-306) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and an
  // LY, on top of the +500 master bonus. ACTUALLY is a MASTER, a THEME,
  // a LINK, a DOUBLE, a DUET, a CLUSTER, a TRIO, a STUMBLE, a TWENTYFOUR,
  // a TWO-PAIR and an LY; WOOLLY is a MASTER, a THEME, a LINK, a DOUBLE,
  // a VALLEY, a UNISON, a TWIN, a CLUSTER, a GAP, a TWO-PAIR and an LY;
  // LOUDLY is a MASTER, a THEME, a LINK, a DUET, a CLUSTER, a TRIO, a
  // STUMBLE, a BAKER, a DALE and an LY. Two older masters gained LY:
  // BUTTERFLY 636 -> 704 and FIREFLY 937 -> 1156 (FIREFLY re-checked in
  // its own section above; BUTTERFLY is not score-checked here).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 304);
  });
  await sleep(300);
  for (const ch of 'ACTUALLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const actuallyMasterState = await state();
  check('ACTUALLY master ends the level (level-done)', actuallyMasterState.includes('level-done'), actuallyMasterState);
  const actuallyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ACTUALLY master pays 1593', actuallyMasterScore === 1593, 'score=' + actuallyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 305);
  });
  await sleep(300);
  for (const ch of 'WOOLLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const woollyMasterState = await state();
  check('WOOLLY master ends the level (level-done)', woollyMasterState.includes('level-done'), woollyMasterState);
  const woollyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WOOLLY master pays 1336', woollyMasterScore === 1336, 'score=' + woollyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 306);
  });
  await sleep(300);
  for (const ch of 'LOUDLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const loudlyMasterState = await state();
  check('LOUDLY master ends the level (level-done)', loudlyMasterState.includes('level-done'), loudlyMasterState);
  const loudlyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('LOUDLY master pays 1057', loudlyMasterScore === 1057, 'score=' + loudlyMasterScore);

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
    anchor = "  check('VISTA master pays 553', vistaMasterScore === 553, 'score=' + vistaMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, "  check('VISTA master pays 553', vistaMasterScore === 553, 'score=' + vistaMasterScore);\n" + LY_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.", 1)
    with open(SRC, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'applied {len(REPLACEMENTS)} replacements + LY section ({out.count("check(")} check() calls total)')

if __name__ == '__main__':
    main()
