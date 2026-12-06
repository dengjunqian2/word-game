#!/usr/bin/env python3
"""Patch devtools/playtest.cjs from v85 to v86 (fresh, not sed-adapted).

Every replacement is asserted exactly once. Values come from
devtools/derive-playtest-v86.mjs (engine-derived, never hand-multiplied):
- QUINTET: FACETIOUS single 454 -> 682; FACETIOUS master 1182 -> 1523;
  quintet alley FACETIOUS 788 -> 969 (per-forge 545).
- CHOIR: GORGEOUS single 449 -> 673; CURIOUS master 746 -> 869;
  PRECIOUS master 659 -> 739; GORGEOUS master 949 -> 1173;
  choir alley ANXIOUS 890 -> 992 (per-forge 306).
- SWEET: CAMPUS single 59 -> 88 (comment formula fixed: was missing the
  KNOLL x1.5); sweet alley CURIOUS 246 -> 369, SEISMIC 610 -> 733,
  CHAOS 752 -> 875; CAMPUS master 588 -> 632.
- ASCENT: STUDIOUS single 1211 -> 1816 (neutral 404 -> 605);
  ascent alley STUDIOUS 1211 -> 1816, STUFFED 1468 -> 2073,
  DEFENDER 2727 -> 3332.
- US section: CALCULUS 807/538, CAESIOUS 673/449, AQUEOUS 656/437;
  alley CALCULUS > SERIOUS > STUDIOUS 807/695/2616 = 4118
  (cum 807/1502/4118; tied with CALCULUS > STRATUS > STUDIOUS, also
  4118); masters 1711/1509/1484.
- Levels 335, badges 188, Daily 529 (CALCULUS/CAESIOUS/AQUEOUS).
Run from the version dir: python3 devtools/make-playtest-v86.py
"""
import pathlib

P = pathlib.Path(__file__).resolve().parent / "playtest.cjs"
s = P.read_text()

REPLACEMENTS = [
    # header comment
    ("// v85 content: 332 levels, 186 badges, 4,724-word dictionary, Grove/",
     "// v86 content: 335 levels, 188 badges, 4,724-word dictionary, Grove/"),
    ("Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar/Rehearsal/Celestial/Seasonal/Trebuchet/Tenet/Trumpet, WORDSMITH finale at level 332.",
     "Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar/Rehearsal/Celestial/Seasonal/Trebuchet/Tenet/Trumpet/Calculus/Caesious/Aqueous, WORDSMITH finale at level 335."),
    # content object: three new levels
    ("      level331: h.LEVELS[330].name,\n      level331master: h.LEVELS[330].master,\n      level332: h.LEVELS[331].name,\n      level332master: h.LEVELS[331].master,\n    };",
     "      level331: h.LEVELS[330].name,\n      level331master: h.LEVELS[330].master,\n      level332: h.LEVELS[331].name,\n      level332master: h.LEVELS[331].master,\n      level333: h.LEVELS[332].name,\n      level333master: h.LEVELS[332].master,\n      level334: h.LEVELS[333].name,\n      level334master: h.LEVELS[333].master,\n      level335: h.LEVELS[334].name,\n      level335master: h.LEVELS[334].master,\n    };"),
    # count checks
    ("check('332 levels', content.levels === 332, 'got ' + content.levels);",
     "check('335 levels', content.levels === 335, 'got ' + content.levels);"),
    ("check('186 badges', content.badges === 186, 'got ' + content.badges);",
     "check('188 badges', content.badges === 188, 'got ' + content.badges);"),
    # level checks: 332 is Calculus now, 335 is the Grand Forge
    ("  check('level 332 is Grand Forge', content.level332 === 'Grand Forge', content.level332);\n  check('level 332 master is WORDSMITH', content.level332master === 'WORDSMITH', content.level332master);",
     "  check('level 332 is Calculus', content.level332 === 'Calculus', content.level332);\n  check('level 332 master is CALCULUS', content.level332master === 'CALCULUS', content.level332master);\n  check('level 333 is Caesious', content.level333 === 'Caesious', content.level333);\n  check('level 333 master is CAESIOUS', content.level333master === 'CAESIOUS', content.level333master);\n  check('level 334 is Aqueous', content.level334 === 'Aqueous', content.level334);\n  check('level 334 master is AQUEOUS', content.level334master === 'AQUEOUS', content.level334master);\n  check('level 335 is Grand Forge', content.level335 === 'Grand Forge', content.level335);\n  check('level 335 master is WORDSMITH', content.level335master === 'WORDSMITH', content.level335master);"),
    # QUINTET: FACETIOUS single + master + alley
    ("check('FACETIOUS forges for 454 (LINK+DUET+QUINTET+CHOIR+RAVINE+BAKER+ARIA)', facetiousState.includes('Score 454') && facetiousState.includes('FACETIOUS forged!'), facetiousState);",
     "check('FACETIOUS forges for 682 (LINK+DUET+QUINTET+CHOIR+RAVINE+BAKER+ARIA+US)', facetiousState.includes('Score 682') && facetiousState.includes('FACETIOUS forged!'), facetiousState);"),
    ("check('FACETIOUS master pays 1182', facetiousMasterScore === 1182, 'score=' + facetiousMasterScore);",
     "check('FACETIOUS master pays 1523', facetiousMasterScore === 1523, 'score=' + facetiousMasterScore);"),
    ("check('quintet alley FACETIOUS (score 788)', alleyFacetiousState.includes('Score 788') && alleyFacetiousState.includes('FACETIOUS forged!'), alleyFacetiousState);",
     "check('quintet alley FACETIOUS (score 969)', alleyFacetiousState.includes('Score 969') && alleyFacetiousState.includes('FACETIOUS forged!'), alleyFacetiousState);"),
    # CHOIR: GORGEOUS single + CURIOUS/PRECIOUS/GORGEOUS masters + alley
    ("check('GORGEOUS forges for 449 (LINK+DUET+CHOIR+BRIDGE+TRIO+CREST+DOZEN+TWO-PAIR)', gorgeousState.includes('Score 449') && gorgeousState.includes('GORGEOUS forged!'), gorgeousState);",
     "check('GORGEOUS forges for 673 (LINK+DUET+CHOIR+BRIDGE+TRIO+CREST+DOZEN+TWO-PAIR+US)', gorgeousState.includes('Score 673') && gorgeousState.includes('GORGEOUS forged!'), gorgeousState);"),
    ("check('CURIOUS master pays 746', curiousMasterScore === 746, 'score=' + curiousMasterScore);",
     "check('CURIOUS master pays 869', curiousMasterScore === 869, 'score=' + curiousMasterScore);"),
    ("check('PRECIOUS master pays 659', preciousMasterScore === 659, 'score=' + preciousMasterScore);",
     "check('PRECIOUS master pays 739', preciousMasterScore === 739, 'score=' + preciousMasterScore);"),
    ("check('GORGEOUS master pays 949', gorgeousMasterScore === 949, 'score=' + gorgeousMasterScore);",
     "check('GORGEOUS master pays 1173', gorgeousMasterScore === 1173, 'score=' + gorgeousMasterScore);"),
    ("check('choir alley ANXIOUS (score 890)', alleyAnxiousState.includes('Score 890') && alleyAnxiousState.includes('ANXIOUS forged!'), alleyAnxiousState);",
     "check('choir alley ANXIOUS (score 992)', alleyAnxiousState.includes('Score 992') && alleyAnxiousState.includes('ANXIOUS forged!'), alleyAnxiousState);"),
    # SWEET: CAMPUS comment formula (was missing the KNOLL x1.5) + single + alley + master
    ("  // x1.3 length x1.5 link x1.5 sweet = 26. CAMPUS (anchor C) is a bare\n  // SWEET: 12 base x1.45 length x1.5 link x1.5 sweet = 39.",
     "  // x1.3 length x1.5 link x1.5 sweet = 26. CAMPUS (anchor C) is a SWEET\n  // and a KNOLL: 12 base x1.45 length x1.5 link x1.5 sweet x1.5 knoll x1.5 us = 88.\n  // (v86: the old comment was missing the KNOLL x1.5 — 39 was never the CAMPUS value; v85 value 59, v86 88 with US.)"),
    ("check('CAMPUS forges for 59 (LINK+SWEET+KNOLL)', campusState.includes('Score 59') && campusState.includes('CAMPUS forged!'), campusState);",
     "check('CAMPUS forges for 88 (LINK+SWEET+KNOLL+US)', campusState.includes('Score 88') && campusState.includes('CAMPUS forged!'), campusState);"),
    ("check('sweet alley CURIOUS (score 246)', alleyCuriousState.includes('Score 246') && alleyCuriousState.includes('CURIOUS forged!'), alleyCuriousState);",
     "check('sweet alley CURIOUS (score 369)', alleyCuriousState.includes('Score 369') && alleyCuriousState.includes('CURIOUS forged!'), alleyCuriousState);"),
    ("check('sweet alley SEISMIC (score 610)', alleySeismicState.includes('Score 610') && alleySeismicState.includes('SEISMIC forged!'), alleySeismicState);",
     "check('sweet alley SEISMIC (score 733)', alleySeismicState.includes('Score 733') && alleySeismicState.includes('SEISMIC forged!'), alleySeismicState);"),
    ("check('sweet alley CHAOS (score 752)', alleyChaosState.includes('Score 752') && alleyChaosState.includes('CHAOS forged!'), alleyChaosState);",
     "check('sweet alley CHAOS (score 875)', alleyChaosState.includes('Score 875') && alleyChaosState.includes('CHAOS forged!'), alleyChaosState);"),
    ("check('CAMPUS master pays 588', campusMasterScore === 588, 'score=' + campusMasterScore);",
     "check('CAMPUS master pays 632', campusMasterScore === 632, 'score=' + campusMasterScore);"),
    # ASCENT: STUDIOUS comment + single + alley comment + alley checks
    ("  // STUDIOUS (anchor S) is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a\n  // GAP6, a CREST, a TWO-PAIR and an ASCENT: 1211 points (neutral 404).",
     "  // STUDIOUS (anchor S) is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a\n  // GAP6, a CREST, a TWO-PAIR, an ASCENT and a US: 1816 points (neutral 605)."),
    ("check('STUDIOUS forges for 1211 (LOOP+DUET+CHOIR+BOOKEND+TRIO+GAP6+CREST+TWO-PAIR+ASCENT)', studiousState.includes('Score 1211') && studiousState.includes('STUDIOUS forged!'), studiousState);",
     "check('STUDIOUS forges for 1816 (LOOP+DUET+CHOIR+BOOKEND+TRIO+GAP6+CREST+TWO-PAIR+ASCENT+US)', studiousState.includes('Score 1816') && studiousState.includes('STUDIOUS forged!'), studiousState);"),
    ("  // Ascent alley: STUDIOUS -> STUFFED -> DEFENDER in the School round\n  // (anchor S, then S after STUDIOUS ends in S, then D). 1211 + 257\n  // + 1259 = 2727, the best ASCENT alley (engine-verified). v76: STUFFED\n  // 172 -> 257 — it is an ED word now.",
     "  // Ascent alley: STUDIOUS -> STUFFED -> DEFENDER in the School round\n  // (anchor S, then S after STUDIOUS ends in S, then D). 1816 + 257\n  // + 1259 = 3332, the best ASCENT alley (engine-verified). v76: STUFFED\n  // 172 -> 257 — it is an ED word now. v86: STUDIOUS 1211 -> 1816 — it is a US word now."),
    ("check('ascent alley STUDIOUS (score 1211)', ascentAlleyStudiousState.includes('Score 1211') && ascentAlleyStudiousState.includes('STUDIOUS forged!'), ascentAlleyStudiousState);",
     "check('ascent alley STUDIOUS (score 1816)', ascentAlleyStudiousState.includes('Score 1816') && ascentAlleyStudiousState.includes('STUDIOUS forged!'), ascentAlleyStudiousState);"),
    ("check('ascent alley STUFFED (score 1468)', ascentAlleyStuffedState.includes('Score 1468') && ascentAlleyStuffedState.includes('STUFFED forged!'), ascentAlleyStuffedState);",
     "check('ascent alley STUFFED (score 2073)', ascentAlleyStuffedState.includes('Score 2073') && ascentAlleyStuffedState.includes('STUFFED forged!'), ascentAlleyStuffedState);"),
    ("check('ascent alley DEFENDER (score 2727)', ascentAlleyDefenderState.includes('Score 2727') && ascentAlleyDefenderState.includes('DEFENDER forged!'), ascentAlleyDefenderState);",
     "check('ascent alley DEFENDER (score 3332)', ascentAlleyDefenderState.includes('Score 3332') && ascentAlleyDefenderState.includes('DEFENDER forged!'), ascentAlleyDefenderState);"),
    # Daily list
    ("check('daily master is one of the five hundred and twenty-six', [",
     "check('daily master is one of the five hundred and twenty-nine', ["),
    ("'RACECAR', 'STREETCAR', 'GRAMMAR', 'REHEARSAL', 'CELESTIAL', 'SEASONAL', 'TREBUCHET', 'TENET', 'TRUMPET'].includes(dailyInfo.master), dailyInfo.master);",
     "'RACECAR', 'STREETCAR', 'GRAMMAR', 'REHEARSAL', 'CELESTIAL', 'SEASONAL', 'TREBUCHET', 'TENET', 'TRUMPET', 'CALCULUS', 'CAESIOUS', 'AQUEOUS'].includes(dailyInfo.master), dailyInfo.master);"),
]

for old, new in REPLACEMENTS:
    n = s.count(old)
    assert n == 1, f"expected 1x, found {n}x: {old[:90]!r}"
    s = s.replace(old, new)

US_SECTION = r"""
  // US: a word that ends in -US (CALCULUS, CAESIOUS, AQUEOUS).
  // 54 words in the dictionary end in -US, 0 of them bare; by length 4:2,
  // 5:5, 6:13, 7:17, 8:14, 9:3. It meets 41 of the other 77 mechanics.
  // CALCULUS (anchor C) is a LINK, a WAVE, a SANDWICH, a BRIDGE, a SWEET,
  // a TWO-PAIR, a THREE-PAIR, a SWITCHBACK and a US: 807 points (neutral 538).
  // CAESIOUS (anchor C) is a LINK, a DUET, a QUINTET, a CHOIR, a TRIO, a
  // RAVINE, a SWEET, an ARIA and a US: 673 points (neutral 449).
  // AQUEOUS (anchor A) is a LINK, a DUET, a CHOIR, a BRIDGE, a CREST, an
  // EIGHTEEN, an ARIA and a US: 656 points (neutral 437).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CALCULUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CALCULUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const calculusState = await state();
  check('CALCULUS forges for 807 (LINK+WAVE+SANDWICH+BRIDGE+SWEET+TWO-PAIR+THREE-PAIR+SWITCHBACK+US)', calculusState.includes('Score 807') && calculusState.includes('CALCULUS forged!'), calculusState);
  const calculusInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { uss: e.stats['uss'], badge: e.save.badges.includes('us-smith') };
  });
  check('CALCULUS counts one US', calculusInfo.uss === 1, 'uss=' + calculusInfo.uss);
  check('Us Smith badge granted', calculusInfo.badge, 'us-smith=' + calculusInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CAESIOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CAESIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const caesiousState = await state();
  check('CAESIOUS forges for 673 (LINK+DUET+QUINTET+CHOIR+TRIO+RAVINE+SWEET+ARIA+US)', caesiousState.includes('Score 673') && caesiousState.includes('CAESIOUS forged!'), caesiousState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AQUEOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AQUEOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const aqueousState = await state();
  check('AQUEOUS forges for 656 (LINK+DUET+CHOIR+BRIDGE+CREST+EIGHTEEN+ARIA+US)', aqueousState.includes('Score 656') && aqueousState.includes('AQUEOUS forged!'), aqueousState);

  // US alley: CALCULUS -> SERIOUS -> STUDIOUS in the School round
  // (anchor C, then S after CALCULUS ends in S, then S again after
  // SERIOUS ends in S). All three are LINKs: 807 + 695 + 2616 = 4118, the best US alley (exact arithmetic
  // search over 148,824 ordered triples, seq-verified against the engine; tied with CALCULUS > STRATUS >
  // STUDIOUS, also 4118).
  // SERIOUS pays 695 in the alley (574 x1.1 streak, x1.1 chain); STUDIOUS pays 2616 (streak x1.2, chain x1.2).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CALCULUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CALCULUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const usAlleyCalculusState = await state();
  check('us alley CALCULUS (score 807)', usAlleyCalculusState.includes('Score 807') && usAlleyCalculusState.includes('CALCULUS forged!'), usAlleyCalculusState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SERIOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SERIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const usAlleySeriousState = await state();
  check('us alley SERIOUS (score 1502)', usAlleySeriousState.includes('Score 1502') && usAlleySeriousState.includes('SERIOUS forged!'), usAlleySeriousState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'STUDIOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'STUDIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const usAlleyStudiousState = await state();
  check('us alley STUDIOUS (score 4118)', usAlleyStudiousState.includes('Score 4118') && usAlleyStudiousState.includes('STUDIOUS forged!'), usAlleyStudiousState);
  const usAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { uss: e.stats['uss'], badge: e.save.badges.includes('us-alley') };
  });
  check('three USs counted in the alley', usAlleyInfo.uss === 3, 'uss=' + usAlleyInfo.uss);
  check('Us Alley badge granted', usAlleyInfo.badge, 'us-alley=' + usAlleyInfo.badge);

  // US masters: CALCULUS 1711, CAESIOUS 1509, AQUEOUS 1484
  // — the three new levels 332-334 (indices 331-333) before the Grand
  // Forge. Each master is a THEME word in its own level and a US, on
  // top of the +500 master bonus. CALCULUS is a MASTER, a THEME, a LINK,
  // a WAVE, a SANDWICH, a BRIDGE, a SWEET, a TWO-PAIR, a THREE-PAIR, a
  // SWITCHBACK and a US; CAESIOUS is a MASTER, a THEME, a LINK, a DUET,
  // a QUINTET, a CHOIR, a TRIO, a RAVINE, a SWEET, an ARIA and a US;
  // AQUEOUS is a MASTER, a THEME, a LINK, a DUET, a CHOIR, a BRIDGE, a
  // CREST, an EIGHTEEN, an ARIA and a US.
  // Five older masters gained US and are re-checked above: FACETIOUS
  // 1182 -> 1523, CURIOUS 746 -> 869, PRECIOUS 659 -> 739, GORGEOUS
  // 949 -> 1173, CAMPUS 588 -> 632; STUDIOUS 2316 -> 3225, WALRUS
  // 566 -> 599 and OCTOPUS 634 -> 700 have no dedicated master value
  // check in this file.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 331);
  });
  await sleep(300);
  for (const ch of 'CALCULUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const calculusMasterState = await state();
  check('CALCULUS master ends the level (level-done)', calculusMasterState.includes('level-done'), calculusMasterState);
  const calculusMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CALCULUS master pays 1711', calculusMasterScore === 1711, 'score=' + calculusMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 332);
  });
  await sleep(300);
  for (const ch of 'CAESIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const caesiousMasterState = await state();
  check('CAESIOUS master ends the level (level-done)', caesiousMasterState.includes('level-done'), caesiousMasterState);
  const caesiousMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CAESIOUS master pays 1509', caesiousMasterScore === 1509, 'score=' + caesiousMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 333);
  });
  await sleep(300);
  for (const ch of 'AQUEOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const aqueousMasterState = await state();
  check('AQUEOUS master ends the level (level-done)', aqueousMasterState.includes('level-done'), aqueousMasterState);
  const aqueousMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('AQUEOUS master pays 1484', aqueousMasterScore === 1484, 'score=' + aqueousMasterScore);

"""

anchor = "  check('TRUMPET master pays 1101', trumpetMasterScore === 1101, 'score=' + trumpetMasterScore);\n"
assert s.count(anchor) == 1, "TRUMPET master anchor not found exactly once"
s = s.replace(anchor, anchor + US_SECTION)

P.write_text(s)
print(f"playtest patched: {len(REPLACEMENTS)} replacements + US section")
print("check() count now:", s.count("check('"))
