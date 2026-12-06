#!/usr/bin/env python3
"""Apply every v82->v83 change to devtools/playtest.cjs.

All score values engine-derived (devtools/derive-playtest-v83.mjs, log
kept; forge-v83.log for the tag sentences/alleys/masters): RACECAR forge
3045, STREETCAR 1004, GRAMMAR 410, AR alley 1004/1088/4384 = 6476, masters
RACECAR 5067 / STREETCAR 2006 / GRAMMAR 1115, JAGUAR master 731 -> 847,
RADAR master 1400 -> 1849, RADAR single 200 -> 300, TEAR 23 -> 35,
TEARDROP total 448 -> 460 (TEARDROP itself unchanged at 395 — it does
not end in -AR; the v82 comment's 263/total 316 was stale, missing the
SLALOM x1.5: TEARDROP is a SLALOM, 263 x 1.5 = 395). Everything else is
UNCHANGED (FIRE/FIREFLY, TRIO alley, TWENTYONE alley, LY section, OR
section, EST alley 35/127/1299 = 1461, ENCOURAGE forge, GAP7 alley,
LANGUAGE switchback, AGE masters 2022/1509/1392, IC masters 1307/1243/
1243, EST masters 1402/904/879, INE masters 3452/1397/1375, OR masters
4859/1711/1624, HONEST 66, HARVEST 105, CROSSBAR/DREAR/COSTAR are not
in this file — their sentences live only in the README).
The v82 playtest.cjs this script adapts from already carries the v82
OR section — this script does not touch it, so it carries over unchanged.
Run from the version dir: python3 devtools/make-playtest-v83.py
"""
import sys

SRC = 'devtools/playtest.cjs'

# (old, new, expected_count)
REPLACEMENTS = [
    # Header comment.
    ("// v82 content: 323 levels, 180 badges,",
     "// v83 content: 326 levels, 182 badges,", 1),
    ("Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic/Tempest/Greatest/Conquest/Examine/Magazine/Medicine/Rotator/Phosphor/Rotor, WORDSMITH finale at level 323.",
     "Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic/Tempest/Greatest/Conquest/Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar, WORDSMITH finale at level 326.", 1),
    # Content object: levels 324-326.
    ("      level323: h.LEVELS[322].name,\n      level323master: h.LEVELS[322].master,",
     "      level323: h.LEVELS[322].name,\n      level323master: h.LEVELS[322].master,\n      level324: h.LEVELS[323].name,\n      level324master: h.LEVELS[323].master,\n      level325: h.LEVELS[324].name,\n      level325master: h.LEVELS[324].master,\n      level326: h.LEVELS[325].name,\n      level326master: h.LEVELS[325].master,", 1),
    ("check('323 levels', content.levels === 323, 'got ' + content.levels);",
     "check('326 levels', content.levels === 326, 'got ' + content.levels);", 1),
    ("check('180 badges', content.badges === 180, 'got ' + content.badges);",
     "check('182 badges', content.badges === 182, 'got ' + content.badges);", 1),
    # Level checks: 323 is now Racecar; 324/325/326 added.
    ("check('level 323 is Grand Forge', content.level323 === 'Grand Forge', content.level323);\n  check('level 323 master is WORDSMITH', content.level323master === 'WORDSMITH', content.level323master);",
     "check('level 323 is Racecar', content.level323 === 'Racecar', content.level323);\n  check('level 323 master is RACECAR', content.level323master === 'RACECAR', content.level323master);\n  check('level 324 is Streetcar', content.level324 === 'Streetcar', content.level324);\n  check('level 324 master is STREETCAR', content.level324master === 'STREETCAR', content.level324master);\n  check('level 325 is Grammar', content.level325 === 'Grammar', content.level325);\n  check('level 325 master is GRAMMAR', content.level325master === 'GRAMMAR', content.level325master);\n  check('level 326 is Grand Forge', content.level326 === 'Grand Forge', content.level326);\n  check('level 326 master is WORDSMITH', content.level326master === 'WORDSMITH', content.level326master);", 1),
    # RADAR single: 200 -> 300. The v82 comment was stale (it said 133 and
    # omitted TWO-PAIR; the check already said 200). Corrected in full:
    # 6 base x1.3 length x1.5 mirror x1.5 wave x1.5 weave x1.5 bookend
    # x1.5 sandwich x1.5 trio x1.5 trough x1.5 two-pair = 200, x1.5 ar = 300.
    ("  // MIRROR on its own: RADAR is a palindrome but starts and ends with R,\n  // not the anchor A — so it is a MIRROR and a WAVE (R falls to A, rises\n  // to D, falls to A, rises to R) and a TRIO and a TROUGH: 6 base x1.3\n  // length x1.5 mirror x1.5 wave x1.5 weave x1.5 bookend x1.5 sandwich x1.5 trio x1.5 trough = 133.",
     "  // MIRROR on its own: RADAR is a palindrome but starts and ends with R,\n  // not the anchor A — so it is a MIRROR and a WAVE (R falls to A, rises\n  // to D, falls to A, rises to R), a TRIO, a TROUGH and a TWO-PAIR, and\n  // an AR: 6 base x1.3 length x1.5 mirror x1.5 wave x1.5 weave x1.5 bookend x1.5 sandwich x1.5 trio x1.5 trough x1.5 two-pair x1.5 ar = 300 (was 200 in v82 — the v82 comment said 133, omitting TWO-PAIR).", 1),
    ("check('MIRROR + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO + TROUGH + TWO-PAIR word pays all eight (score 200)', mirrorState.includes('Score 200') && mirrorState.includes('RADAR forged!'), mirrorState);",
     "check('MIRROR + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO + TROUGH + TWO-PAIR + AR word pays all nine (score 300)', mirrorState.includes('Score 300') && mirrorState.includes('RADAR forged!'), mirrorState);", 1),
    # RADAR master: 1400 -> 1849.
    ("check('RADAR master pays 1400', radarMasterScore === 1400, 'score=' + radarMasterScore);",
     "check('RADAR master pays 1849', radarMasterScore === 1849, 'score=' + radarMasterScore);", 1),
    # TEAR/DROP/TEARDROP: TEAR 23 -> 35 (gains AR); DROP stays 30
    # (total 53 -> 65); TEARDROP stays 395 — the v82 comment's 263/total
    # 316 was stale, missing the SLALOM x1.5 (TEARDROP is a SLALOM:
    # falls, rises, falls, rises, falls, rises — five direction changes,
    # falling first); total 448 -> 460.
    ("  // FUSE again: TEAR then DROP then TEARDROP in a fresh School round\n  // (anchor T): TEAR 4 base x1.15 length x1.5 link x1.5 valley x1.5 duet x1.5 gap = 23 (TEAR\n  // falls to A, then rises to R, so it is a VALLEY and a DUET; T to R is\n  // two steps, so it is a GAP too); DROP 7 base\n  // x1.15 length x1.1 streak x1.5 wave x1.5 stumble x1.5 dozen = 30 (total 53); TEARDROP 11 base\n  // x1.75 length x1.2 streak x1.5 nest x1.5 fuse x1.5 duet x1.5 cluster x1.5 sandwich x1.5 leap = 263 (total 316).\n  // (TEARDROP is a SANDWICH too: R sits on both sides of the D. And it is\n  // a LEAP: T to P is four steps in the alphabet.)",
     "  // FUSE again: TEAR then DROP then TEARDROP in a fresh School round\n  // (anchor T): TEAR 4 base x1.15 length x1.5 link x1.5 valley x1.5 duet x1.5 gap x1.5 ar = 35 (TEAR\n  // falls to A, then rises to R, so it is a VALLEY and a DUET; T to R is\n  // two steps, so it is a GAP too); DROP 7 base\n  // x1.15 length x1.1 streak x1.5 wave x1.5 stumble x1.5 dozen = 30 (total 65); TEARDROP 11 base\n  // x1.75 length x1.2 streak x1.5 nest x1.5 fuse x1.5 duet x1.5 cluster x1.5 sandwich x1.5 leap x1.5 slalom = 395 (total 460).\n  // (TEARDROP is a SANDWICH too: R sits on both sides of the D. And it is\n  // a LEAP: T to P is four steps in the alphabet. And it is a SLALOM:\n  // T falls to E to A, rises to R, falls to D, rises to R, falls to O,\n  // rises to P — five direction changes, falling first. The v82 comment\n  // said 263/total 316, omitting the SLALOM; the v82 check already said 448.)",
     1),
    ("check('TEAR pays the LINK bonus (score 23)', tearState.includes('Score 23') && tearState.includes('TEAR forged!'), tearState);",
     "check('TEAR pays the LINK bonus (score 35)', tearState.includes('Score 35') && tearState.includes('TEAR forged!'), tearState);", 1),
    ("check('second FUSE word pays NEST + FUSE + LEAP (score 448)', teardropState.includes('Score 448') && teardropState.includes('TEARDROP forged!'), teardropState);",
     "check('second FUSE word pays NEST + FUSE + LEAP + SLALOM (score 460)', teardropState.includes('Score 460') && teardropState.includes('TEARDROP forged!'), teardropState);", 1),
    # Daily list: 517 -> 520, three new masters appended (pool order).
    ("check('daily master is one of the five hundred and seventeen'",
     "check('daily master is one of the five hundred and twenty'", 1),
    ("'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC', 'TEMPEST', 'GREATEST', 'CONQUEST', 'EXAMINE', 'MAGAZINE', 'MEDICINE', 'ROTATOR', 'PHOSPHOR', 'ROTOR'].includes(dailyInfo.master)",
     "'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC', 'TEMPEST', 'GREATEST', 'CONQUEST', 'EXAMINE', 'MAGAZINE', 'MEDICINE', 'ROTATOR', 'PHOSPHOR', 'ROTOR', 'RACECAR', 'STREETCAR', 'GRAMMAR'].includes(dailyInfo.master)", 1),
]

AR_SECTION = r'''
  // AR: a word that ends in -AR (RACECAR, STREETCAR, GRAMMAR).
  // 55 words in the dictionary end in -AR, 0 of them bare; by length 4:14,
  // 5:14, 6:15, 7:10, 8:1, 9:1. It meets 35 of the other 74 mechanics.
  // RACECAR (anchor R) is a LOOP, a MIRROR, a WEAVE, a BOOKEND, a
  // SANDWICH, a TRIO, a PENTA, a TROUGH, a TWO-PAIR, a THREE-PAIR and
  // an AR: 3045 points (neutral 1015).
  // STREETCAR (anchor S) is a LINK, a DOUBLE, a UNISON, a CLUSTER, an
  // EDGE, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR and an AR: 1004
  // points (neutral 670).
  // GRAMMAR (anchor G) is a LINK, a DOUBLE, a BRIDGE, a QUAD, an
  // ELEVEN, a TWO-PAIR, a THREE-PAIR and an AR: 410 points (neutral 273).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'RACECAR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RACECAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const racecarState = await state();
  check('RACECAR forges for 3045 (LOOP+MIRROR+WEAVE+BOOKEND+SANDWICH+TRIO+PENTA+TROUGH+TWO-PAIR+THREE-PAIR+AR)', racecarState.includes('Score 3045') && racecarState.includes('RACECAR forged!'), racecarState);
  const racecarInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ars: e.stats['ars'], badge: e.save.badges.includes('ar-smith') };
  });
  check('RACECAR counts one AR', racecarInfo.ars === 1, 'ars=' + racecarInfo.ars);
  check('Ar Smith badge granted', racecarInfo.badge, 'ar-smith=' + racecarInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STREETCAR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STREETCAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const streetcarState = await state();
  check('STREETCAR forges for 1004 (LINK+DOUBLE+UNISON+CLUSTER+EDGE+TRIO+PENTA+TWO-PAIR+THREE-PAIR+AR)', streetcarState.includes('Score 1004') && streetcarState.includes('STREETCAR forged!'), streetcarState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GRAMMAR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GRAMMAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const grammarState = await state();
  check('GRAMMAR forges for 410 (LINK+DOUBLE+BRIDGE+QUAD+ELEVEN+TWO-PAIR+THREE-PAIR+AR)', grammarState.includes('Score 410') && grammarState.includes('GRAMMAR forged!'), grammarState);

  // AR alley: STREETCAR -> RADAR -> RACECAR in the School round
  // (anchor S, then R after STREETCAR ends in R, then R again after
  // RADAR ends in R). All three are LINKs: 1004 + 1088 + 4384 = 6476, the best AR alley (exact arithmetic
  // search over 157,410 ordered triples, seq-verified against the engine).
  // RADAR pays 1088 in the alley (900 x1.1 streak, x1.1 chain — RADAR is
  // a LOOP on anchor R, so its LINK value is 900, not 300); RACECAR pays
  // 4384 (3045 x1.2 streak, x1.2 chain).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STREETCAR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STREETCAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const arAlleyStreetcarState = await state();
  check('ar alley STREETCAR (score 1004)', arAlleyStreetcarState.includes('Score 1004') && arAlleyStreetcarState.includes('STREETCAR forged!'), arAlleyStreetcarState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'RADAR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'RADAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const arAlleyRadarState = await state();
  check('ar alley RADAR (score 2092)', arAlleyRadarState.includes('Score 2092') && arAlleyRadarState.includes('RADAR forged!'), arAlleyRadarState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'RACECAR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'RACECAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const arAlleyRacecarState = await state();
  check('ar alley RACECAR (score 6476)', arAlleyRacecarState.includes('Score 6476') && arAlleyRacecarState.includes('RACECAR forged!'), arAlleyRacecarState);
  const arAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ars: e.stats['ars'], badge: e.save.badges.includes('ar-alley') };
  });
  check('three ARs counted in the alley', arAlleyInfo.ars === 3, 'ars=' + arAlleyInfo.ars);
  check('Ar Alley badge granted', arAlleyInfo.badge, 'ar-alley=' + arAlleyInfo.badge);

  // AR masters: RACECAR 5067, STREETCAR 2006, GRAMMAR 1115
  // — the three new levels 323-325 (indices 322-324) before the Grand
  // Forge. Each master is a THEME word in its own level and an AR, on
  // top of the +500 master bonus. RACECAR is a MASTER, a THEME, a LOOP,
  // a MIRROR, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a
  // TROUGH, a TWO-PAIR, a THREE-PAIR and an AR; STREETCAR is a MASTER,
  // a THEME, a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO,
  // a PENTA, a TWO-PAIR, a THREE-PAIR and an AR; GRAMMAR is a MASTER,
  // a THEME, a LINK, a DOUBLE, a BRIDGE, a QUAD, an ELEVEN, a
  // TWO-PAIR, a THREE-PAIR and an AR.
  // Two older masters gained AR and are re-checked above: JAGUAR
  // 731 -> 847 has no dedicated master check in this file; RADAR
  // 1400 -> 1849 (MIRROR section master check).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 322);
  });
  await sleep(300);
  for (const ch of 'RACECAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const racecarMasterState = await state();
  check('RACECAR master ends the level (level-done)', racecarMasterState.includes('level-done'), racecarMasterState);
  const racecarMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('RACECAR master pays 5067', racecarMasterScore === 5067, 'score=' + racecarMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 323);
  });
  await sleep(300);
  for (const ch of 'STREETCAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const streetcarMasterState = await state();
  check('STREETCAR master ends the level (level-done)', streetcarMasterState.includes('level-done'), streetcarMasterState);
  const streetcarMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('STREETCAR master pays 2006', streetcarMasterScore === 2006, 'score=' + streetcarMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 324);
  });
  await sleep(300);
  for (const ch of 'GRAMMAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const grammarMasterState = await state();
  check('GRAMMAR master ends the level (level-done)', grammarMasterState.includes('level-done'), grammarMasterState);
  const grammarMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GRAMMAR master pays 1115', grammarMasterScore === 1115, 'score=' + grammarMasterScore);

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
    anchor = "  check('ROTOR master pays 1624', rotorMasterScore === 1624, 'score=' + rotorMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, "  check('ROTOR master pays 1624', rotorMasterScore === 1624, 'score=' + rotorMasterScore);\n" + AR_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.", 1)
    with open(SRC, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'applied {len(REPLACEMENTS)} replacements + AR section ({out.count("check(")} check() calls total)')

if __name__ == '__main__':
    main()
