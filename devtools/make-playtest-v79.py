#!/usr/bin/env python3
"""Apply every v78->v79 change to devtools/playtest.cjs.

All score values engine-derived (devtools/derive-playtest-v79.mjs, log
kept; forge-v79.log for the tag sentences/alleys/masters): CLASSIC forge
223 -> 334, BOOKEND alley 223/623/1099 -> 334/934/1648, CLASSIC master
834 -> 1001, CIVIC master 1699 -> 2299, GARLIC master 599 -> 649, PLASTIC
forge 59 -> 89 and master 589 -> 634, SWEET alley SEISMIC 489 -> 610 and
CHAOS 631 -> 752, TRAGIC forge 44 -> 66 and master 566 -> 599, VOLCANIC
forge 199 -> 299, IC alley 538/1138/2865, masters TECTONIC 1307 / CLINIC
1243 / CRITIC 1243. Everything else is UNCHANGED (FIRE/FIREFLY, TRIO
alley, TWENTYONE alley, LY section, ENCOURAGE forge, GAP7 alley,
LANGUAGE switchback, AGE masters 2022/1509/1392).
Run from the version dir: python3 devtools/make-playtest-v79.py
"""
import sys

SRC = 'devtools/playtest.cjs'

# (old, new, expected_count)
REPLACEMENTS = [
    # Header comment.
    ("// v78 content: 311 levels, 172 badges,",
     "// v79 content: 314 levels, 174 badges,", 1),
    ("Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage, WORDSMITH finale at level 311.",
     "Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic, WORDSMITH finale at level 314.", 1),
    # Content object: levels 312-314.
    ("      level311: h.LEVELS[310].name,\n      level311master: h.LEVELS[310].master,",
     "      level311: h.LEVELS[310].name,\n      level311master: h.LEVELS[310].master,\n      level312: h.LEVELS[311].name,\n      level312master: h.LEVELS[311].master,\n      level313: h.LEVELS[312].name,\n      level313master: h.LEVELS[312].master,\n      level314: h.LEVELS[313].name,\n      level314master: h.LEVELS[313].master,", 1),
    ("check('311 levels', content.levels === 311, 'got ' + content.levels);",
     "check('314 levels', content.levels === 314, 'got ' + content.levels);", 1),
    ("check('172 badges', content.badges === 172, 'got ' + content.badges);",
     "check('174 badges', content.badges === 174, 'got ' + content.badges);", 1),
    # Level checks: 311 is now Tectonic; 312/313/314 added.
    ("check('level 311 is Grand Forge', content.level311 === 'Grand Forge', content.level311);\n  check('level 311 master is WORDSMITH', content.level311master === 'WORDSMITH', content.level311master);",
     "check('level 311 is Tectonic', content.level311 === 'Tectonic', content.level311);\n  check('level 311 master is TECTONIC', content.level311master === 'TECTONIC', content.level311master);\n  check('level 312 is Clinic', content.level312 === 'Clinic', content.level312);\n  check('level 312 master is CLINIC', content.level312master === 'CLINIC', content.level312master);\n  check('level 313 is Critic', content.level313 === 'Critic', content.level313);\n  check('level 313 master is CRITIC', content.level313master === 'CRITIC', content.level313master);\n  check('level 314 is Grand Forge', content.level314 === 'Grand Forge', content.level314);\n  check('level 314 master is WORDSMITH', content.level314master === 'WORDSMITH', content.level314master);", 1),
    # CLASSIC forge: 223 -> 334 (tag list gains IC; comment arithmetic gains
    # the TWO-PAIR and IC multipliers it previously omitted).
    ("  // BOOKEND, a LOOP and a PENTA: 11 base x1.6 length x1.5 link x1.25 double\n  // x1.5 bookend x2 loop x1.5 penta = 149. A plain word after it (CAT, not\n  // a BOOKEND) leaves the bookend count at 1.",
     "  // BOOKEND, a LOOP, a PENTA, a TWO-PAIR and an IC: 11 base x1.6 length x1.5 link x1.25 double\n  // x1.5 bookend x2 loop x1.5 penta x1.5 two-pair x1.5 ic = 334. A plain word after it (CAT, not\n  // a BOOKEND) leaves the bookend count at 1.", 1),
    ("check('CLASSIC forges for 223 (LINK+DOUBLE+BOOKEND+LOOP+PENTA+TWO-PAIR)', classicState.includes('Score 223') && classicState.includes('CLASSIC forged!'), classicState);",
     "check('CLASSIC forges for 334 (LINK+DOUBLE+BOOKEND+LOOP+PENTA+TWO-PAIR+IC)', classicState.includes('Score 334') && classicState.includes('CLASSIC forged!'), classicState);", 1),
    # BOOKEND alley: CLASSIC (223) -> CLINIC (400) -> CRITIC (476), total 1099
    # -> CLASSIC (334) -> CLINIC (600) -> CRITIC (714), total 1648.
    ("  // BOOKEND alley: CLASSIC (223) -> CLINIC (400) -> CRITIC (476) in one School\n  // round (anchor C throughout). All three start and end with C, so all\n  // three are LINKs and the LINK CHAIN adds +10% per LINK. CLINIC and\n  // CRITIC are QUADs too (C at 0 and 5), so each pays ×1.5 more than in\n  // v32. CLASSIC gained PENTA in v55 (C at 0 and 6). Total 732, three BOOKENDs.",
     "  // BOOKEND alley: CLASSIC (334) -> CLINIC (600) -> CRITIC (714) in one School\n  // round (anchor C throughout). All three start and end with C, so all\n  // three are LINKs and the LINK CHAIN adds +10% per LINK. CLINIC and\n  // CRITIC are QUADs too (C at 0 and 5), so each pays ×1.5 more than in\n  // v32. CLASSIC gained PENTA in v55 (C at 0 and 6). All three are ICs\n  // too, so each pays ×1.5 more than in v78. Total 1648, three BOOKENDs.", 1),
    ("check('bookend alley CLASSIC (score 223)', alleyClassicState.includes('Score 223') && alleyClassicState.includes('CLASSIC forged!'), alleyClassicState);",
     "check('bookend alley CLASSIC (score 334)', alleyClassicState.includes('Score 334') && alleyClassicState.includes('CLASSIC forged!'), alleyClassicState);", 1),
    ("check('bookend alley CLINIC (score 623)', alleyClinicState.includes('Score 623') && alleyClinicState.includes('CLINIC forged!'), alleyClinicState);",
     "check('bookend alley CLINIC (score 934)', alleyClinicState.includes('Score 934') && alleyClinicState.includes('CLINIC forged!'), alleyClinicState);", 1),
    ("check('bookend alley CRITIC (score 1099)', alleyCriticState.includes('Score 1099') && alleyCriticState.includes('CRITIC forged!'), alleyCriticState);",
     "check('bookend alley CRITIC (score 1648)', alleyCriticState.includes('Score 1648') && alleyCriticState.includes('CRITIC forged!'), alleyCriticState);", 1),
    # CLASSIC master: 834 -> 1001.
    ("check('CLASSIC master pays 834', classicMasterScore === 834, 'score=' + classicMasterScore);",
     "check('CLASSIC master pays 1001', classicMasterScore === 1001, 'score=' + classicMasterScore);", 1),
    # CIVIC master: comment value 1300 -> 2299, tag list gains TWO-PAIR and IC.
    ("  // SANDWICH masters: MOM 859, ALARM 546, CIVIC 1300, RADAR 900 — the",
     "  // SANDWICH masters: MOM 859, ALARM 546, CIVIC 2299, RADAR 900 — the", 1),
    ("  // CIVIC is the biggest master in the game: a LOOP, a MIRROR, a PEAK,\n  // a WEAVE, a BOOKEND, a SANDWICH and a TRIO, on top of the +500 master bonus.",
     "  // CIVIC is the biggest master in the game: a LOOP, a MIRROR, a PEAK,\n  // a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TWO-PAIR and an IC, on top of the +500 master bonus.", 1),
    ("check('CIVIC master pays 1699', civicMasterScore === 1699, 'score=' + civicMasterScore);",
     "check('CIVIC master pays 2299', civicMasterScore === 2299, 'score=' + civicMasterScore);", 1),
    # GARLIC master: comment value 566 -> 649.
    ("  // DIP masters: PLANE 546, GARLIC 566, SHAPE 566, WRITE 553 — the four",
     "  // DIP masters: PLANE 546, GARLIC 649, SHAPE 566, WRITE 553 — the four", 1),
    ("check('GARLIC master pays 599', garlicMasterScore === 599, 'score=' + garlicMasterScore);",
     "check('GARLIC master pays 649', garlicMasterScore === 649, 'score=' + garlicMasterScore);", 1),
    # PLASTIC forge: 59 -> 89 (comment arithmetic gains the KNOLL and IC
    # multipliers it previously omitted).
    ("  // a bare BAKER: 11 base x1.6 length x1.5 link x1.5 baker = 40.",
     "  // a bare BAKER: 11 base x1.6 length x1.5 link x1.5 baker x1.5 knoll x1.5 ic = 89.", 1),
    ("check('PLASTIC forges for 59 (LINK+BAKER+KNOLL)', plasticState.includes('Score 59') && plasticState.includes('PLASTIC forged!'), plasticState);",
     "check('PLASTIC forges for 89 (LINK+BAKER+KNOLL+IC)', plasticState.includes('Score 89') && plasticState.includes('PLASTIC forged!'), plasticState);", 1),
    # PLASTIC master: comment value 559 -> 634.
    ("  // BAKER masters: PLASTIC 559, ASPEN 531, ABDOMEN 565, RINSE 522 —",
     "  // BAKER masters: PLASTIC 634, ASPEN 531, ABDOMEN 565, RINSE 522 —", 1),
    ("check('PLASTIC master pays 589', plasticMasterScore === 589, 'score=' + plasticMasterScore);",
     "check('PLASTIC master pays 634', plasticMasterScore === 634, 'score=' + plasticMasterScore);", 1),
    # SWEET alley: SEISMIC 489 -> 610, CHAOS 631 -> 752. Comment numbers are
    # the raw cumulative frame (164 + 162 + 142 = 468); SEISMIC's raw 162
    # gains the IC x1.5 -> 243, so the raw cumulative becomes 164/407/549.
    ("  // SWEET alley: CURIOUS (164) -> SEISMIC (326) -> CHAOS (468) in the\n  // Campus round (anchor C, then S, then C). CURIOUS is a LINK, a DUET,\n  // a CHOIR, a TRIO, a CREST and a SWEET; SEISMIC is a LINK, a DUET, a\n  // BRIDGE and a SWEET; CHAOS is a LINK, a DUET, a STUMBLE, a SWEET and\n  // a DALE.\n  // The streak lifts the second forge x1.1 and the third x1.2, and the\n  // chain lifts the second x1.1 and the third x1.2: 164 + 162 + 142 = 468.",
     "  // SWEET alley: CURIOUS (164) -> SEISMIC (407) -> CHAOS (549) in the\n  // Campus round (anchor C, then S, then C). CURIOUS is a LINK, a DUET,\n  // a CHOIR, a TRIO, a CREST and a SWEET; SEISMIC is a LINK, a DUET, a\n  // BRIDGE, a SWEET, a TWO-PAIR, a KNOLL and an IC; CHAOS is a LINK, a DUET, a STUMBLE, a SWEET and\n  // a DALE.\n  // The streak lifts the second forge x1.1 and the third x1.2, and the\n  // chain lifts the second x1.1 and the third x1.2: 164 + 243 + 142 = 549.", 1),
    ("check('sweet alley SEISMIC (score 489)', alleySeismicState.includes('Score 489') && alleySeismicState.includes('SEISMIC forged!'), alleySeismicState);",
     "check('sweet alley SEISMIC (score 610)', alleySeismicState.includes('Score 610') && alleySeismicState.includes('SEISMIC forged!'), alleySeismicState);", 1),
    ("check('sweet alley CHAOS (score 631)', alleyChaosState.includes('Score 631') && alleyChaosState.includes('CHAOS forged!'), alleyChaosState);",
     "check('sweet alley CHAOS (score 752)', alleyChaosState.includes('Score 752') && alleyChaosState.includes('CHAOS forged!'), alleyChaosState);", 1),
    # TRAGIC forge: 44 -> 66 (comment arithmetic gains the KNOLL and IC
    # multipliers it previously omitted).
    ("  // SEVENTEEN: 9 base x1.45 length x1.5 link x1.5 seventeen = 29. TRAGIC\n  // (anchor T) is a bare SEVENTEEN: 9 base x1.45 length x1.5 link x1.5\n  // seventeen = 29. COBALT (anchor C) is a bare SEVENTEEN: 10 base x1.45",
     "  // SEVENTEEN: 9 base x1.45 length x1.5 link x1.5 seventeen = 29. TRAGIC\n  // (anchor T) is a bare SEVENTEEN: 9 base x1.45 length x1.5 link x1.5\n  // seventeen x1.5 knoll x1.5 ic = 66. COBALT (anchor C) is a bare SEVENTEEN: 10 base x1.45", 1),
    ("check('TRAGIC forges for 44 (LINK+SEVENTEEN+KNOLL)', tragicState.includes('Score 44') && tragicState.includes('TRAGIC forged!'), tragicState);",
     "check('TRAGIC forges for 66 (LINK+SEVENTEEN+KNOLL+IC)', tragicState.includes('Score 66') && tragicState.includes('TRAGIC forged!'), tragicState);", 1),
    # TRAGIC master: comment value 544 -> 599.
    ("  // SEVENTEEN masters: ANGER 526, CREDIT 544, TRAGIC 544, COBALT 549 —",
     "  // SEVENTEEN masters: ANGER 526, CREDIT 544, TRAGIC 599, COBALT 549 —", 1),
    ("check('TRAGIC master pays 566', tragicMasterScore === 566, 'score=' + tragicMasterScore);",
     "check('TRAGIC master pays 599', tragicMasterScore === 599, 'score=' + tragicMasterScore);", 1),
    # VOLCANIC forge: comment neutral 133 -> 199, tag list gains KNOLL and IC.
    ("  // (72 points); VOLCANIC is a LINK, a TRIO, a DIP and a NINETEEN\n  // (133 points).",
     "  // (72 points); VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN,\n  // a KNOLL and an IC (199 points).", 1),
    ("check('VOLCANIC forges for 199 (LINK value)', volcanicState.includes('Score 199') && volcanicState.includes('VOLCANIC forged!'), volcanicState);",
     "check('VOLCANIC forges for 299 (LINK value)', volcanicState.includes('Score 299') && volcanicState.includes('VOLCANIC forged!'), volcanicState);", 1),
    # Daily list: 505 -> 508, three new masters appended (pool order).
    ("check('daily master is one of the five hundred and five'",
     "check('daily master is one of the five hundred and eight'", 1),
    ("'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE'].includes(dailyInfo.master)",
     "'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC'].includes(dailyInfo.master)", 1),
]

IC_SECTION = r'''
  // IC: a word that ends in -IC (TECTONIC, CLINIC, CRITIC).
  // 32 words in the dictionary end in -IC, 0 of them bare; by length 5:12,
  // 6:11, 7:5, 8:3, 9:1. It meets 30 of the other 70 mechanics.
  // TECTONIC (anchor T) is a LINK, a BRIDGE, a DIP, a QUAD, a SEVENTEEN,
  // a TWO-PAIR, a KNOLL and an IC: 538 points (neutral 359).
  // CLINIC (anchor C) is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST,
  // a TWO-PAIR and an IC: 495 points (neutral 165).
  // CRITIC (anchor C) is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST,
  // a TWO-PAIR and an IC: 495 points (neutral 165).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TECTONIC'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TECTONIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tectonicState = await state();
  check('TECTONIC forges for 538 (LINK+BRIDGE+DIP+QUAD+SEVENTEEN+TWO-PAIR+KNOLL+IC)', tectonicState.includes('Score 538') && tectonicState.includes('TECTONIC forged!'), tectonicState);
  const tectonicInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ics: e.stats['ics'], badge: e.save.badges.includes('ic-smith') };
  });
  check('TECTONIC counts one IC', tectonicInfo.ics === 1, 'ics=' + tectonicInfo.ics);
  check('Ic Smith badge granted', tectonicInfo.badge, 'ic-smith=' + tectonicInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CLINIC'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CLINIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const clinicState = await state();
  check('CLINIC forges for 495 (LOOP+BOOKEND+SANDWICH+QUAD+CREST+TWO-PAIR+IC)', clinicState.includes('Score 495') && clinicState.includes('CLINIC forged!'), clinicState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CRITIC'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CRITIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const criticState = await state();
  check('CRITIC forges for 495 (LOOP+BOOKEND+SANDWICH+QUAD+CREST+TWO-PAIR+IC)', criticState.includes('Score 495') && criticState.includes('CRITIC forged!'), criticState);

  // IC alley: TECTONIC -> CLINIC -> CIVIC in the School round
  // (anchor T, then C after TECTONIC ends in C, then C again after
  // CLINIC ends in C). All three are LINKs: 538 + 600 + 1727 = 2865, the best IC alley (exact arithmetic
  // search over 29,760 ordered triples, seq-verified against the engine).
  // CLINIC pays 600 in the alley (495 x1.1 streak, x1.1 chain); CIVIC pays 1727 (1199 standalone LINK
  // x1.2 streak, x1.2 chain). CIVIC is a LOOP, a MIRROR, a PEAK, a WEAVE, a BOOKEND, a SANDWICH,
  // a TRIO, a TWO-PAIR and an IC — the biggest IC payoff in the game.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TECTONIC'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TECTONIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const icAlleyTectonicState = await state();
  check('ic alley TECTONIC (score 538)', icAlleyTectonicState.includes('Score 538') && icAlleyTectonicState.includes('TECTONIC forged!'), icAlleyTectonicState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CLINIC'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CLINIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const icAlleyClinicState = await state();
  check('ic alley CLINIC (score 1138)', icAlleyClinicState.includes('Score 1138') && icAlleyClinicState.includes('CLINIC forged!'), icAlleyClinicState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CIVIC'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CIVIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const icAlleyCivicState = await state();
  check('ic alley CIVIC (score 2865)', icAlleyCivicState.includes('Score 2865') && icAlleyCivicState.includes('CIVIC forged!'), icAlleyCivicState);
  const icAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ics: e.stats['ics'], badge: e.save.badges.includes('ic-alley') };
  });
  check('three ICs counted in the alley', icAlleyInfo.ics === 3, 'ics=' + icAlleyInfo.ics);
  check('Ic Alley badge granted', icAlleyInfo.badge, 'ic-alley=' + icAlleyInfo.badge);

  // IC masters: TECTONIC 1307, CLINIC 1243, CRITIC 1243
  // — the three new levels 311-313 (indices 310-312) before the Grand
  // Forge. Each master is a THEME word in its own level and an IC, on
  // top of the +500 master bonus. TECTONIC is a MASTER, a THEME, a LINK,
  // a BRIDGE, a DIP, a QUAD, a SEVENTEEN, a TWO-PAIR, a KNOLL and an
  // IC; CLINIC is a MASTER, a THEME, a LOOP, a BOOKEND, a SANDWICH, a
  // QUAD, a CREST, a TWO-PAIR and an IC; CRITIC is the same as CLINIC.
  // Five older masters gained IC: PLASTIC 589 -> 634, GARLIC 599 -> 649,
  // TRAGIC 566 -> 599, CIVIC 1699 -> 2299 and CLASSIC 834 -> 1001 (re-checked
  // in their own sections above).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 310);
  });
  await sleep(300);
  for (const ch of 'TECTONIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tectonicMasterState = await state();
  check('TECTONIC master ends the level (level-done)', tectonicMasterState.includes('level-done'), tectonicMasterState);
  const tectonicMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TECTONIC master pays 1307', tectonicMasterScore === 1307, 'score=' + tectonicMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 311);
  });
  await sleep(300);
  for (const ch of 'CLINIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const clinicMasterState = await state();
  check('CLINIC master ends the level (level-done)', clinicMasterState.includes('level-done'), clinicMasterState);
  const clinicMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CLINIC master pays 1243', clinicMasterScore === 1243, 'score=' + clinicMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 312);
  });
  await sleep(300);
  for (const ch of 'CRITIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const criticMasterState = await state();
  check('CRITIC master ends the level (level-done)', criticMasterState.includes('level-done'), criticMasterState);
  const criticMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CRITIC master pays 1243', criticMasterScore === 1243, 'score=' + criticMasterScore);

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
    anchor = "  check('ENGAGE master pays 1392', engageMasterScore === 1392, 'score=' + engageMasterScore);\n\n\n  // Daily Forge: quit to title, click the DAILY FORGE row."
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, "  check('ENGAGE master pays 1392', engageMasterScore === 1392, 'score=' + engageMasterScore);\n" + IC_SECTION + "\n  // Daily Forge: quit to title, click the DAILY FORGE row.", 1)
    with open(SRC, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'applied {len(REPLACEMENTS)} replacements + IC section ({out.count("check(")} check() calls total)')

if __name__ == '__main__':
    main()
