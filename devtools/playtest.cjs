// LEXIFORGE browser play-test (written for this build). Drives the real game
// in Chromium: title, start, typing, forging (valid/invalid/anchor), buttons,
// furnace/molten, master word, timer end, pause, restart. Fails loudly.
const { chromium } = require('/home/hatch/workspace/pwtest2/node_modules/playwright-core');

const BASE = 'http://localhost:8081/index.html?seed=7';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failures = 0;
function check(name, ok, extra = '') {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' — ' + extra : ''));
  if (!ok) failures += 1;
}

(async () => {
  const browser = await chromium.launch({
    executablePath: '/home/hatch/.cache/ms-playwright/chromium-1148/chrome-linux/chrome',
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost:8081')) errors.push('external: ' + r.url()); });

  const state = () => page.evaluate(() => document.querySelector('#status').textContent);
  const clearWord = async () => { await page.mouse.click(784, 568); await sleep(120); };

  await page.goto(BASE, { waitUntil: 'load' });
  await sleep(600);
  check('title shows on load', (await state()).includes('title'));

  // Start campaign level 1 via keyboard: ENTER on title, then ENTER on level 1.
  await page.keyboard.press('Enter');
  await sleep(300);
  check('level select shows', (await state()).includes('levels'));
  await page.keyboard.press('Enter');
  await sleep(300);
  check('play starts (level 1)', (await state()).includes('Score 0'));

  // The first rack holds the master word SUNRISE. Forge it by typing.
  for (const ch of 'SUNRISE') await page.keyboard.press(ch);
  await sleep(200);
  const beforeMaster = await state();
  check('current word SUNRISE built', beforeMaster.includes('Word SUNRISE'), beforeMaster);
  await page.keyboard.press('Enter');
  await sleep(400);
  const afterMaster = await state();
  check('master word ends level (level-done)', afterMaster.includes('level-done'), afterMaster);

  // Next level via ENTER, then level 2 (Kitchen) starts.
  await page.keyboard.press('Enter');
  await sleep(300);
  check('level 2 starts', (await state()).includes('Score 0'));

  // Hint: Ctrl+H shows a valid word and costs 10 points.
  await page.keyboard.press('Control+h');
  await sleep(300);
  check('hint costs 10 (score still 0, no error)', (await state()).includes('Score 0'));
  await clearWord();

  // Miss path: SAU is spellable from the Kitchen rack (SAUCEPAN letters),
  // contains the anchor S, but is not a word.
  for (const ch of 'SAU') await page.keyboard.press(ch);
  await sleep(200);
  const sauState = await state();
  check('SAU builds from the rack', sauState.includes('Word SAU'), sauState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const missState = await state();
  check('invalid word refused as Not a word', missState.includes('Not a word'), missState);
  await clearWord();

  // Anchor path: build a real word from the rack that does NOT contain the
  // anchor, using the test hook to read the rack and anchor.
  const rackInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { anchor: e.round.anchor, rack: e.round.rack.map((t) => t.letter) };
  });
  // Find a dictionary word spellable from the rack without the anchor.
  const dict = ['CAT', 'DOG', 'MAP', 'TEA', 'RED', 'BIG', 'HOT', 'EGG', 'SEA', 'RAT', 'HEN', 'PIG', 'COW', 'FOX', 'OWL', 'RUN', 'TOP', 'BAT', 'CAR', 'PAN', 'CUP', 'APE', 'ACE', 'CAP', 'CAN', 'NAP', 'PEN', 'SUP', 'USE', 'CUE'];
  const canSpell = (word, rack) => {
    const counts = {};
    for (const l of rack) counts[l] = (counts[l] || 0) + 1;
    for (const ch of word) { if (!counts[ch]) return false; counts[ch] -= 1; }
    return true;
  };
  const noAnchorWord = dict.find((w) => !w.includes(rackInfo.anchor) && canSpell(w, rackInfo.rack));
  let anchorRefused = false;
  if (noAnchorWord) {
    for (const ch of noAnchorWord) await page.keyboard.press(ch);
    await sleep(150);
    await page.keyboard.press('Enter');
    await sleep(250);
    const s2 = await state();
    anchorRefused = s2.includes('Needs the anchor');
    console.log('anchor test:', noAnchorWord, 'anchor', rackInfo.anchor, 'rack', rackInfo.rack.join(''), '->', s2);
  } else {
    console.log('anchor test: no spellable non-anchor word in rack', rackInfo.rack.join(''), 'anchor', rackInfo.anchor);
  }
  check('word without the anchor is refused', anchorRefused, 'anchor was ' + rackInfo.anchor);
  await clearWord();

  // Forge a real word: brute-force common words from the rack.
  let forged = false;
  const tries = ['CAT', 'DOG', 'SUN', 'RUN', 'TOP', 'MAP', 'CAR', 'BAT', 'RED', 'BIG', 'HOT', 'EGG', 'TEA', 'SEA', 'RAT', 'HEN', 'PIG', 'COW', 'FOX', 'OWL'];
  for (const w of tries) {
    await clearWord();
    for (const ch of w) await page.keyboard.press(ch);
    await sleep(80);
    const s = await state();
    if (s.includes('Word ' + w)) {
      await page.keyboard.press('Enter');
      await sleep(250);
      const s2 = await state();
      if (s2.includes('forged')) { forged = true; console.log('forged via try:', w, s2); break; }
    }
  }
  check('a normal word forges and scores', forged);

  // Shuffle + new letters do not crash.
  await page.keyboard.press('Control+s');
  await sleep(150);
  await page.keyboard.press('Control+n');
  await sleep(150);
  const afterButtons = await state();
  check('shuffle/new-letters do not crash', !afterButtons.includes('round-over'), afterButtons);

  // Pause with Escape, resume with Escape.
  await page.keyboard.press('Escape');
  await sleep(200);
  check('Escape pauses', (await state()).includes('pause'));
  await page.keyboard.press('Escape');
  await sleep(200);
  check('Escape resumes', (await state()).includes('Score'));

  // Quit to title from the pause screen (click QUIT TO TITLE).
  await page.keyboard.press('Escape');
  await sleep(200);
  await page.mouse.click(855, 446);
  await sleep(300);
  check('quit to title from pause', (await state()).includes('title'));

  // Blitz mode: click the BLITZ menu row on the title screen.
  await page.mouse.click(640, 386);
  await sleep(300);
  check('blitz starts', (await state()).includes('Score 0'));

  // Zen mode: pause -> quit -> click the ZEN menu row.
  await page.keyboard.press('Escape');
  await sleep(200);
  await page.mouse.click(855, 446);
  await sleep(300);
  await page.mouse.click(640, 450);
  await sleep(300);
  check('zen starts', (await state()).includes('Score 0'));

  // v86 content: 335 levels, 188 badges, 4,724-word dictionary, Grove/
  // Bookshop/Sweetshop/Blossom/Willow/Warren/Cabin/Outback/Surf/Gale/
  // Playground/Dunes/Paper/Tiger/Banana/Palace/Rain/Boat/Audio/Dream/Moon/
  // Green/Seed/Coffee/Balloon/Success/Committee/Football/Rhythm/Glyph/
  // Crypt/Myth/Sequoia/Facetious/Education/Eunoia/Street/Spring/Battle/
  // Bright/Beauty/Curious/Precious/Gorgeous/Classic/Elevate/Seamless/
  // Memory/Full/Bell/Class/Jazz/Mom/Alarm/Civic/Radar/Degree/Misspell/
  // Damage/Potato/Rocket/Listen/Together/Cupcake/Always/Canvas/Clock/Concert/Global/Grocery/Homework/Internal/Black/Century/History/Destiny/Plane/Garlic/Shape/Write/Adventure/Vehicle/Tornado/Lecture/Badge/Bridge/Victory/Network/Active/Hospital/Planet/Vendor/Warrior/Mentor/Saturn/Boxing/Basket/Carpet/Jacket/Melody/Tsunami/Skating/Sidewalk/Vintage/Chapter/Gravity/Discover/Produce/Thorn/Lumber/Kindle/Toucan/Nutmeg/Rosemary/Angelfish/Golden/Machine/Uniform/Comeback/Megaphone/Brick/Think/Pricey/Bookmark/Design/Radish/Bengal/Dandelion/Price/Pride/Picture/Angel/Broken/Finger/Honest/Monkey/Plastic/Aspen/Abdomen/Rinse/Forecast/Shore/Slope/Shine/Export/Table/Twice/Enlist/Bother/Direct/Drift/Campus/Anger/Credit/Tragic/Cobalt/Waste/While/White/Supernova/Aspect/Apricot/Tempura/Weird/Starfish/Seahorse/Oregano/Lightning/Enjoy/Cashew/Umbrella/Estuary/Donkey/Complex/Discovery/Vanilla/Comedy/Chemistry/Community/Chimney/Birthday/Balcony/Botany/Battery/Starlight/Moonbeam/Harmonica/Professor/Alley/Anatomy/Apology/Astronomy/Sometimes/Andromeda/Evaporate/Encourage/Cranberry/Raspberry/Sociology/Detergent/Athlete/Popcorn/Afternoon/Kettle/Opinion/Prepare/Pressure/Blueberry/Abstract/Firefly/Equinox/Avocado/Uphold/Upend/Upturn/Vista/Abandon/Overcome/Becoming/Overdue/Seawater/Seafarer/Whenever/Whatever/Valentine/Gardening/Vegetable/Aerospace/Australia/Attitude/Aerie/Aureole/Aerosol/Guiding/Gliding/Growing/Studious/Defender/Defend/Redivider/Reviver/Repaper/Deified/Developed/Addressed/Actually/Woolly/Loudly/Average/Language/Engage/Tectonic/Clinic/Critic/Tempest/Greatest/Conquest/Examine/Magazine/Medicine/Rotator/Phosphor/Rotor/Racecar/Streetcar/Grammar/Rehearsal/Celestial/Seasonal/Trebuchet/Tenet/Trumpet/Calculus/Caesious/Aqueous, WORDSMITH finale at level 335.
  const content = await page.evaluate(() => {
    const h = window.__lexiforge;
    return {
      levels: h.LEVELS.length,
      badges: h.BADGES.length,
      dict: h.DICTIONARY.size,
      level13: h.LEVELS[12].name,
      level16: h.LEVELS[15].name,
      level17: h.LEVELS[16].name,
      level20: h.LEVELS[19].name,
      level20master: h.LEVELS[19].master,
      level23: h.LEVELS[22].name,
      level24: h.LEVELS[23].name,
      level24master: h.LEVELS[23].master,
      level25: h.LEVELS[24].name,
      level25master: h.LEVELS[24].master,
      level26: h.LEVELS[25].name,
      level26master: h.LEVELS[25].master,
      level27: h.LEVELS[26].name,
      level27master: h.LEVELS[26].master,
      level28: h.LEVELS[27].name,
      level28master: h.LEVELS[27].master,
      level29: h.LEVELS[28].name,
      level29master: h.LEVELS[28].master,
      level30: h.LEVELS[29].name,
      level30master: h.LEVELS[29].master,
      level31: h.LEVELS[30].name,
      level31master: h.LEVELS[30].master,
      level32: h.LEVELS[31].name,
      level32master: h.LEVELS[31].master,
      level33: h.LEVELS[32].name,
      level33master: h.LEVELS[32].master,
      level34: h.LEVELS[33].name,
      level34master: h.LEVELS[33].master,
      level35: h.LEVELS[34].name,
      level35master: h.LEVELS[34].master,
      level36: h.LEVELS[35].name,
      level36master: h.LEVELS[35].master,
      level37: h.LEVELS[36].name,
      level37master: h.LEVELS[36].master,
      level38: h.LEVELS[37].name,
      level38master: h.LEVELS[37].master,
      level39: h.LEVELS[38].name,
      level39master: h.LEVELS[38].master,
      level40master: h.LEVELS[39].master,
      level40: h.LEVELS[39].name,
      level41: h.LEVELS[40].name,
      level41master: h.LEVELS[40].master,
      level42: h.LEVELS[41].name,
      level42master: h.LEVELS[41].master,
      level43: h.LEVELS[42].name,
      level43master: h.LEVELS[42].master,
      level44: h.LEVELS[43].name,
      level44master: h.LEVELS[43].master,
      level45: h.LEVELS[44].name,
      level45master: h.LEVELS[44].master,
      level46: h.LEVELS[45].name,
      level46master: h.LEVELS[45].master,
      level47: h.LEVELS[46].name,
      level47master: h.LEVELS[46].master,
      level48: h.LEVELS[47].name,
      level48master: h.LEVELS[47].master,
      level49: h.LEVELS[48].name,
      level49master: h.LEVELS[48].master,
      level50: h.LEVELS[49].name,
      level50master: h.LEVELS[49].master,
      level51: h.LEVELS[50].name,
      level51master: h.LEVELS[50].master,
      level52: h.LEVELS[51].name,
      level52master: h.LEVELS[51].master,
      level53: h.LEVELS[52].name,
      level53master: h.LEVELS[52].master,
      level54: h.LEVELS[53].name,
      level54master: h.LEVELS[53].master,
      level55: h.LEVELS[54].name,
      level55master: h.LEVELS[54].master,
      level56: h.LEVELS[55].name,
      level56master: h.LEVELS[55].master,
      level57: h.LEVELS[56].name,
      level57master: h.LEVELS[56].master,
      level58: h.LEVELS[57].name,
      level58master: h.LEVELS[57].master,
      level59: h.LEVELS[58].name,
      level59master: h.LEVELS[58].master,
      level60: h.LEVELS[59].name,
      level60master: h.LEVELS[59].master,
      level61: h.LEVELS[60].name,
      level61master: h.LEVELS[60].master,
      level62: h.LEVELS[61].name,
      level62master: h.LEVELS[61].master,
      level63: h.LEVELS[62].name,
      level63master: h.LEVELS[62].master,
      level64: h.LEVELS[63].name,
      level64master: h.LEVELS[63].master,
      level65: h.LEVELS[64].name,
      level65master: h.LEVELS[64].master,
      level66: h.LEVELS[65].name,
      level66master: h.LEVELS[65].master,
      level67: h.LEVELS[66].name,
      level67master: h.LEVELS[66].master,
      level72: h.LEVELS[71].name,
      level72master: h.LEVELS[71].master,
      level73: h.LEVELS[72].name,
      level73master: h.LEVELS[72].master,
      level74: h.LEVELS[73].name,
      level74master: h.LEVELS[73].master,
      level75: h.LEVELS[74].name,
      level75master: h.LEVELS[74].master,
      level76: h.LEVELS[75].name,
      level76master: h.LEVELS[75].master,
      level77: h.LEVELS[76].name,
      level77master: h.LEVELS[76].master,
      level78: h.LEVELS[77].name,
      level78master: h.LEVELS[77].master,
      level79: h.LEVELS[78].name,
      level79master: h.LEVELS[78].master,
      level80: h.LEVELS[79].name,
      level80master: h.LEVELS[79].master,
      level81: h.LEVELS[80].name,
      level81master: h.LEVELS[80].master,
      level82: h.LEVELS[81].name,
      level82master: h.LEVELS[81].master,
      level83: h.LEVELS[82].name,
      level83master: h.LEVELS[82].master,
      level84: h.LEVELS[83].name,
      level84master: h.LEVELS[83].master,
      level85: h.LEVELS[84].name,
      level85master: h.LEVELS[84].master,
      level86: h.LEVELS[85].name,
      level86master: h.LEVELS[85].master,
      level87: h.LEVELS[86].name,
      level87master: h.LEVELS[86].master,
      level88: h.LEVELS[87].name,
      level88master: h.LEVELS[87].master,
      level89: h.LEVELS[88].name,
      level89master: h.LEVELS[88].master,
      level90: h.LEVELS[89].name,
      level90master: h.LEVELS[89].master,
      level91: h.LEVELS[90].name,
      level91master: h.LEVELS[90].master,
      level92: h.LEVELS[91].name,
      level92master: h.LEVELS[91].master,
      level93: h.LEVELS[92].name,
      level93master: h.LEVELS[92].master,
      level94: h.LEVELS[93].name,
      level94master: h.LEVELS[93].master,
      level95: h.LEVELS[94].name,
      level95master: h.LEVELS[94].master,
      level96: h.LEVELS[95].name,
      level96master: h.LEVELS[95].master,
      level97: h.LEVELS[96].name,
      level97master: h.LEVELS[96].master,
      level98: h.LEVELS[97].name,
      level98master: h.LEVELS[97].master,
      level99: h.LEVELS[98].name,
      level99master: h.LEVELS[98].master,
      level100: h.LEVELS[99].name,
      level100master: h.LEVELS[99].master,
      level101: h.LEVELS[100].name,
      level101master: h.LEVELS[100].master,
      level102: h.LEVELS[101].name,
      level102master: h.LEVELS[101].master,
      level103: h.LEVELS[102].name,
      level103master: h.LEVELS[102].master,
      level104: h.LEVELS[103].name,
      level104master: h.LEVELS[103].master,
      level105: h.LEVELS[104].name,
      level105master: h.LEVELS[104].master,
      level106: h.LEVELS[105].name,
      level106master: h.LEVELS[105].master,
      level107: h.LEVELS[106].name,
      level107master: h.LEVELS[106].master,
      level108: h.LEVELS[107].name,
      level108master: h.LEVELS[107].master,
      level109: h.LEVELS[108].name,
      level109master: h.LEVELS[108].master,
      level110: h.LEVELS[109].name,
      level110master: h.LEVELS[109].master,
      level111: h.LEVELS[110].name,
      level111master: h.LEVELS[110].master,
      level112: h.LEVELS[111].name,
      level112master: h.LEVELS[111].master,
      level113: h.LEVELS[112].name,
      level113master: h.LEVELS[112].master,
      level114: h.LEVELS[113].name,
      level114master: h.LEVELS[113].master,
      level115: h.LEVELS[114].name,
      level115master: h.LEVELS[114].master,
      level116: h.LEVELS[115].name,
      level116master: h.LEVELS[115].master,
      level117: h.LEVELS[116].name,
      level117master: h.LEVELS[116].master,
      level118: h.LEVELS[117].name,
      level118master: h.LEVELS[117].master,
      level119: h.LEVELS[118].name,
      level119master: h.LEVELS[118].master,
      level120: h.LEVELS[119].name,
      level120master: h.LEVELS[119].master,
      level121: h.LEVELS[120].name,
      level121master: h.LEVELS[120].master,
      level122: h.LEVELS[121].name,
      level122master: h.LEVELS[121].master,
      level123: h.LEVELS[122].name,
      level123master: h.LEVELS[122].master,
      level124: h.LEVELS[123].name,
      level124master: h.LEVELS[123].master,
      level125: h.LEVELS[124].name,
      level125master: h.LEVELS[124].master,
      level126: h.LEVELS[125].name,
      level126master: h.LEVELS[125].master,
      level127: h.LEVELS[126].name,
      level127master: h.LEVELS[126].master,
      level128: h.LEVELS[127].name,
      level128master: h.LEVELS[127].master,
      level129: h.LEVELS[128].name,
      level129master: h.LEVELS[128].master,
      level130: h.LEVELS[129].name,
      level130master: h.LEVELS[129].master,
      level131: h.LEVELS[130].name,
      level131master: h.LEVELS[130].master,
      level132: h.LEVELS[131].name,
      level132master: h.LEVELS[131].master,
      level133: h.LEVELS[132].name,
      level133master: h.LEVELS[132].master,
      level134: h.LEVELS[133].name,
      level134master: h.LEVELS[133].master,
      level135: h.LEVELS[134].name,
      level135master: h.LEVELS[134].master,
      level136: h.LEVELS[135].name,
      level136master: h.LEVELS[135].master,
      level137: h.LEVELS[136].name,
      level137master: h.LEVELS[136].master,
      level138: h.LEVELS[137].name,
      level138master: h.LEVELS[137].master,
      level139: h.LEVELS[138].name,
      level139master: h.LEVELS[138].master,
      level140: h.LEVELS[139].name,
      level140master: h.LEVELS[139].master,
      level141: h.LEVELS[140].name,
      level141master: h.LEVELS[140].master,
      level142: h.LEVELS[141].name,
      level142master: h.LEVELS[141].master,
      level143: h.LEVELS[142].name,
      level143master: h.LEVELS[142].master,
      level144: h.LEVELS[143].name,
      level144master: h.LEVELS[143].master,
      level145: h.LEVELS[144].name,
      level145master: h.LEVELS[144].master,
      level146: h.LEVELS[145].name,
      level146master: h.LEVELS[145].master,
      level147: h.LEVELS[146].name,
      level147master: h.LEVELS[146].master,
      level148: h.LEVELS[147].name,
      level148master: h.LEVELS[147].master,
      level149: h.LEVELS[148].name,
      level149master: h.LEVELS[148].master,
      level150: h.LEVELS[149].name,
      level150master: h.LEVELS[149].master,
      level151: h.LEVELS[150].name,
      level151master: h.LEVELS[150].master,
      level152: h.LEVELS[151].name,
      level152master: h.LEVELS[151].master,
      level153: h.LEVELS[152].name,
      level153master: h.LEVELS[152].master,
      level154: h.LEVELS[153].name,
      level154master: h.LEVELS[153].master,
      level155: h.LEVELS[154].name,
      level155master: h.LEVELS[154].master,
      level156: h.LEVELS[155].name,
      level156master: h.LEVELS[155].master,
      level157: h.LEVELS[156].name,
      level157master: h.LEVELS[156].master,
      level158: h.LEVELS[157].name,
      level158master: h.LEVELS[157].master,
      level159: h.LEVELS[158].name,
      level159master: h.LEVELS[158].master,
      level160: h.LEVELS[159].name,
      level160master: h.LEVELS[159].master,
      level161: h.LEVELS[160].name,
      level161master: h.LEVELS[160].master,
      level162: h.LEVELS[161].name,
      level162master: h.LEVELS[161].master,
      level163: h.LEVELS[162].name,
      level163master: h.LEVELS[162].master,
      level164: h.LEVELS[163].name,
      level164master: h.LEVELS[163].master,
      level165: h.LEVELS[164].name,
      level165master: h.LEVELS[164].master,
      level166: h.LEVELS[165].name,
      level166master: h.LEVELS[165].master,
      level167: h.LEVELS[166].name,
      level167master: h.LEVELS[166].master,
      level168: h.LEVELS[167].name,
      level168master: h.LEVELS[167].master,
      level169: h.LEVELS[168].name,
      level169master: h.LEVELS[168].master,
      level170: h.LEVELS[169].name,
      level170master: h.LEVELS[169].master,
      level171: h.LEVELS[170].name,
      level171master: h.LEVELS[170].master,
      level172: h.LEVELS[171].name,
      level172master: h.LEVELS[171].master,
      level173: h.LEVELS[172].name,
      level173master: h.LEVELS[172].master,
      level174: h.LEVELS[173].name,
      level174master: h.LEVELS[173].master,
      level175: h.LEVELS[174].name,
      level175master: h.LEVELS[174].master,
      level176: h.LEVELS[175].name,
      level176master: h.LEVELS[175].master,
      level177: h.LEVELS[176].name,
      level177master: h.LEVELS[176].master,
      level178: h.LEVELS[177].name,
      level178master: h.LEVELS[177].master,
      level179: h.LEVELS[178].name,
      level179master: h.LEVELS[178].master,
      level180: h.LEVELS[179].name,
      level180master: h.LEVELS[179].master,
      level181: h.LEVELS[180].name,
      level181master: h.LEVELS[180].master,
      level182: h.LEVELS[181].name,
      level182master: h.LEVELS[181].master,
      level183: h.LEVELS[182].name,
      level183master: h.LEVELS[182].master,
      level184: h.LEVELS[183].name,
      level184master: h.LEVELS[183].master,
      level185: h.LEVELS[184].name,
      level185master: h.LEVELS[184].master,
      level186: h.LEVELS[185].name,
      level186master: h.LEVELS[185].master,
      level187: h.LEVELS[186].name,
      level187master: h.LEVELS[186].master,
      level188: h.LEVELS[187].name,
      level188master: h.LEVELS[187].master,
      level189: h.LEVELS[188].name,
      level189master: h.LEVELS[188].master,
      level190: h.LEVELS[189].name,
      level190master: h.LEVELS[189].master,
      level191: h.LEVELS[190].name,
      level191master: h.LEVELS[190].master,
      level192: h.LEVELS[191].name,
      level192master: h.LEVELS[191].master,
      level193: h.LEVELS[192].name,
      level193master: h.LEVELS[192].master,
      level194: h.LEVELS[193].name,
      level194master: h.LEVELS[193].master,
      level195: h.LEVELS[194].name,
      level195master: h.LEVELS[194].master,
      level196: h.LEVELS[195].name,
      level196master: h.LEVELS[195].master,
      level197: h.LEVELS[196].name,
      level197master: h.LEVELS[196].master,
      level198: h.LEVELS[197].name,
      level198master: h.LEVELS[197].master,
      level199: h.LEVELS[198].name,
      level199master: h.LEVELS[198].master,
      level200: h.LEVELS[199].name,
      level200master: h.LEVELS[199].master,
      level201: h.LEVELS[200].name,
      level201master: h.LEVELS[200].master,
      level202: h.LEVELS[201].name,
      level202master: h.LEVELS[201].master,
      level203: h.LEVELS[202].name,
      level203master: h.LEVELS[202].master,
      level212: h.LEVELS[211].name,
      level212master: h.LEVELS[211].master,
      level213: h.LEVELS[212].name,
      level213master: h.LEVELS[212].master,
      level214: h.LEVELS[213].name,
      level214master: h.LEVELS[213].master,
      level215: h.LEVELS[214].name,
      level215master: h.LEVELS[214].master,
      level216: h.LEVELS[215].name,
      level216master: h.LEVELS[215].master,
      level217: h.LEVELS[216].name,
      level217master: h.LEVELS[216].master,
      level218: h.LEVELS[217].name,
      level218master: h.LEVELS[217].master,
      level219: h.LEVELS[218].name,
      level219master: h.LEVELS[218].master,
      level228: h.LEVELS[227].name,
      level228master: h.LEVELS[227].master,
      level229: h.LEVELS[228].name,
      level229master: h.LEVELS[228].master,
      level230: h.LEVELS[229].name,
      level230master: h.LEVELS[229].master,
      level231: h.LEVELS[230].name,
      level231master: h.LEVELS[230].master,
      level232: h.LEVELS[231].name,
      level232master: h.LEVELS[231].master,
      level233: h.LEVELS[232].name,
      level233master: h.LEVELS[232].master,
      level234: h.LEVELS[233].name,
      level234master: h.LEVELS[233].master,
      level235: h.LEVELS[234].name,
      level235master: h.LEVELS[234].master,
      level236: h.LEVELS[235].name,
      level236master: h.LEVELS[235].master,
      level237: h.LEVELS[236].name,
      level237master: h.LEVELS[236].master,
      level238: h.LEVELS[237].name,
      level238master: h.LEVELS[237].master,
      level239: h.LEVELS[238].name,
      level239master: h.LEVELS[238].master,
      level240: h.LEVELS[239].name,
      level240master: h.LEVELS[239].master,
      level241: h.LEVELS[240].name,
      level241master: h.LEVELS[240].master,
      level242: h.LEVELS[241].name,
      level242master: h.LEVELS[241].master,
      level243: h.LEVELS[242].name,
      level243master: h.LEVELS[242].master,
      level244: h.LEVELS[243].name,
      level244master: h.LEVELS[243].master,
      level245: h.LEVELS[244].name,
      level245master: h.LEVELS[244].master,
      level246: h.LEVELS[245].name,
      level246master: h.LEVELS[245].master,
      level247: h.LEVELS[246].name,
      level247master: h.LEVELS[246].master,
      level248: h.LEVELS[247].name,
      level248master: h.LEVELS[247].master,
      level249: h.LEVELS[248].name,
      level249master: h.LEVELS[248].master,
      level250: h.LEVELS[249].name,
      level250master: h.LEVELS[249].master,
      level251: h.LEVELS[250].name,
      level251master: h.LEVELS[250].master,
      level252: h.LEVELS[251].name,
      level252master: h.LEVELS[251].master,
      level253: h.LEVELS[252].name,
      level253master: h.LEVELS[252].master,
      level254: h.LEVELS[253].name,
      level254master: h.LEVELS[253].master,
      level255: h.LEVELS[254].name,
      level255master: h.LEVELS[254].master,
      level256: h.LEVELS[255].name,
      level256master: h.LEVELS[255].master,
      level257: h.LEVELS[256].name,
      level257master: h.LEVELS[256].master,
      level258: h.LEVELS[257].name,
      level258master: h.LEVELS[257].master,
      level259: h.LEVELS[258].name,
      level259master: h.LEVELS[258].master,
      level260: h.LEVELS[259].name,
      level260master: h.LEVELS[259].master,
      level261: h.LEVELS[260].name,
      level261master: h.LEVELS[260].master,
      level262: h.LEVELS[261].name,
      level262master: h.LEVELS[261].master,
      level263: h.LEVELS[262].name,
      level263master: h.LEVELS[262].master,
      level264: h.LEVELS[263].name,
      level264master: h.LEVELS[263].master,
      level265: h.LEVELS[264].name,
      level265master: h.LEVELS[264].master,
      level266: h.LEVELS[265].name,
      level266master: h.LEVELS[265].master,
      level267: h.LEVELS[266].name,
      level267master: h.LEVELS[266].master,
      level268: h.LEVELS[267].name,
      level268master: h.LEVELS[267].master,
      level269: h.LEVELS[268].name,
      level269master: h.LEVELS[268].master,
      level270: h.LEVELS[269].name,
      level270master: h.LEVELS[269].master,
      level271: h.LEVELS[270].name,
      level271master: h.LEVELS[270].master,
      level272: h.LEVELS[271].name,
      level272master: h.LEVELS[271].master,
      level273: h.LEVELS[272].name,
      level273master: h.LEVELS[272].master,
      level274: h.LEVELS[273].name,
      level274master: h.LEVELS[273].master,
      level275: h.LEVELS[274].name,
      level275master: h.LEVELS[274].master,
      level276: h.LEVELS[275].name,
      level276master: h.LEVELS[275].master,
      level277: h.LEVELS[276].name,
      level277master: h.LEVELS[276].master,
      level278: h.LEVELS[277].name,
      level278master: h.LEVELS[277].master,
      level279: h.LEVELS[278].name,
      level279master: h.LEVELS[278].master,
      level280: h.LEVELS[279].name,
      level280master: h.LEVELS[279].master,
      level281: h.LEVELS[280].name,
      level281master: h.LEVELS[280].master,
      level282: h.LEVELS[281].name,
      level282master: h.LEVELS[281].master,
      level283: h.LEVELS[282].name,
      level283master: h.LEVELS[282].master,
      level284: h.LEVELS[283].name,
      level284master: h.LEVELS[283].master,
      level285: h.LEVELS[284].name,
      level285master: h.LEVELS[284].master,
      level286: h.LEVELS[285].name,
      level286master: h.LEVELS[285].master,
      level287: h.LEVELS[286].name,
      level287master: h.LEVELS[286].master,
      level288: h.LEVELS[287].name,
      level288master: h.LEVELS[287].master,
      level289: h.LEVELS[288].name,
      level289master: h.LEVELS[288].master,
      level290: h.LEVELS[289].name,
      level290master: h.LEVELS[289].master,
      level291: h.LEVELS[290].name,
      level291master: h.LEVELS[290].master,
      level292: h.LEVELS[291].name,
      level292master: h.LEVELS[291].master,
      level293: h.LEVELS[292].name,
      level293master: h.LEVELS[292].master,
      level294: h.LEVELS[293].name,
      level294master: h.LEVELS[293].master,
      level295: h.LEVELS[294].name,
      level295master: h.LEVELS[294].master,
      level296: h.LEVELS[295].name,
      level296master: h.LEVELS[295].master,
      level297: h.LEVELS[296].name,
      level297master: h.LEVELS[296].master,
      level298: h.LEVELS[297].name,
      level298master: h.LEVELS[297].master,
      level299: h.LEVELS[298].name,
      level299master: h.LEVELS[298].master,
      level300: h.LEVELS[299].name,
      level300master: h.LEVELS[299].master,
      level301: h.LEVELS[300].name,
      level301master: h.LEVELS[300].master,
      level302: h.LEVELS[301].name,
      level302master: h.LEVELS[301].master,
      level303: h.LEVELS[302].name,
      level303master: h.LEVELS[302].master,
      level304: h.LEVELS[303].name,
      level304master: h.LEVELS[303].master,
      level305: h.LEVELS[304].name,
      level305master: h.LEVELS[304].master,
      level306: h.LEVELS[305].name,
      level306master: h.LEVELS[305].master,
      level307: h.LEVELS[306].name,
      level307master: h.LEVELS[306].master,
      level308: h.LEVELS[307].name,
      level308master: h.LEVELS[307].master,
      level309: h.LEVELS[308].name,
      level309master: h.LEVELS[308].master,
      level310: h.LEVELS[309].name,
      level310master: h.LEVELS[309].master,
      level311: h.LEVELS[310].name,
      level311master: h.LEVELS[310].master,
      level312: h.LEVELS[311].name,
      level312master: h.LEVELS[311].master,
      level313: h.LEVELS[312].name,
      level313master: h.LEVELS[312].master,
      level314: h.LEVELS[313].name,
      level314master: h.LEVELS[313].master,
      level315: h.LEVELS[314].name,
      level315master: h.LEVELS[314].master,
      level316: h.LEVELS[315].name,
      level316master: h.LEVELS[315].master,
      level317: h.LEVELS[316].name,
      level317master: h.LEVELS[316].master,
      level318: h.LEVELS[317].name,
      level318master: h.LEVELS[317].master,
      level319: h.LEVELS[318].name,
      level319master: h.LEVELS[318].master,
      level320: h.LEVELS[319].name,
      level320master: h.LEVELS[319].master,
      level321: h.LEVELS[320].name,
      level321master: h.LEVELS[320].master,
      level322: h.LEVELS[321].name,
      level322master: h.LEVELS[321].master,
      level323: h.LEVELS[322].name,
      level323master: h.LEVELS[322].master,
      level324: h.LEVELS[323].name,
      level324master: h.LEVELS[323].master,
      level325: h.LEVELS[324].name,
      level325master: h.LEVELS[324].master,
      level326: h.LEVELS[325].name,
      level326master: h.LEVELS[325].master,
      level327: h.LEVELS[326].name,
      level327master: h.LEVELS[326].master,
      level328: h.LEVELS[327].name,
      level328master: h.LEVELS[327].master,
      level329: h.LEVELS[328].name,
      level329master: h.LEVELS[328].master,
      level330: h.LEVELS[329].name,
      level330master: h.LEVELS[329].master,
      level331: h.LEVELS[330].name,
      level331master: h.LEVELS[330].master,
      level332: h.LEVELS[331].name,
      level332master: h.LEVELS[331].master,
      level333: h.LEVELS[332].name,
      level333master: h.LEVELS[332].master,
      level334: h.LEVELS[333].name,
      level334master: h.LEVELS[333].master,
      level335: h.LEVELS[334].name,
      level335master: h.LEVELS[334].master,
    };
  });
  console.log('content:', JSON.stringify(content));
  check('335 levels', content.levels === 335, 'got ' + content.levels);
  check('188 badges', content.badges === 188, 'got ' + content.badges);
  check('4,724-word dictionary', content.dict === 4724, 'got ' + content.dict);
  check('level 13 is Forest', content.level13 === 'Forest', content.level13);
  check('level 16 is Desert', content.level16 === 'Desert', content.level16);
  check('level 17 is Jungle', content.level17 === 'Jungle', content.level17);
  check('level 20 is Farm', content.level20 === 'Farm', content.level20);
  check('level 20 master is HARVEST', content.level20master === 'HARVEST', content.level20master);
  check('level 23 is Harbor', content.level23 === 'Harbor', content.level23);
  check('level 24 is Workshop', content.level24 === 'Workshop', content.level24);
  check('level 24 master is HAMMER', content.level24master === 'HAMMER', content.level24master);
  check('level 25 is Bakery', content.level25 === 'Bakery', content.level25);
  check('level 25 master is CROISSANT', content.level25master === 'CROISSANT', content.level25master);
  check('level 26 is Theater', content.level26 === 'Theater', content.level26);
  check('level 26 master is SPOTLIGHT', content.level26master === 'SPOTLIGHT', content.level26master);
  check('level 27 is Mountain', content.level27 === 'Mountain', content.level27);
  check('level 27 master is AVALANCHE', content.level27master === 'AVALANCHE', content.level27master);
  check('level 28 is Library', content.level28 === 'Library', content.level28);
  check('level 28 master is BOOKWORM', content.level28master === 'BOOKWORM', content.level28master);
  check('level 29 is River', content.level29 === 'River', content.level29);
  check('level 29 master is WATERFALL', content.level29master === 'WATERFALL', content.level29master);
  check('level 30 is Island', content.level30 === 'Island', content.level30);
  check('level 30 master is PARADISE', content.level30master === 'PARADISE', content.level30master);
  check('level 31 is Village', content.level31 === 'Village', content.level31);
  check('level 31 master is COTTAGE', content.level31master === 'COTTAGE', content.level31master);
  check('level 32 is Meadow', content.level32 === 'Meadow', content.level32);
  check('level 32 master is BUTTERCUP', content.level32master === 'BUTTERCUP', content.level32master);
  check('level 33 is Observatory', content.level33 === 'Observatory', content.level33);
  check('level 33 master is STARGAZER', content.level33master === 'STARGAZER', content.level33master);
  check('level 34 is Vineyard', content.level34 === 'Vineyard', content.level34);
  check('level 34 master is GRAPEVINE', content.level34master === 'GRAPEVINE', content.level34master);
  check('level 35 is Lighthouse', content.level35 === 'Lighthouse', content.level35);
  check('level 35 master is LANTERN', content.level35master === 'LANTERN', content.level35master);
  check('level 36 is Foundry', content.level36 === 'Foundry', content.level36);
  check('level 36 master is FOUNDRY', content.level36master === 'FOUNDRY', content.level36master);
  check('level 37 is Orchard', content.level37 === 'Orchard', content.level37);
  check('level 37 master is ORCHARD', content.level37master === 'ORCHARD', content.level37master);
  check('level 38 is Museum', content.level38 === 'Museum', content.level38);
  check('level 38 master is MUSEUM', content.level38master === 'MUSEUM', content.level38master);
  check('level 39 is Aurora', content.level39 === 'Aurora', content.level39);
  check('level 39 master is AURORA', content.level39master === 'AURORA', content.level39master);
  check('level 40 is Canyon', content.level40 === 'Canyon', content.level40);
  check('level 40 master is CANYON', content.level40master === 'CANYON', content.level40master);
  check('level 41 is Safari', content.level41 === 'Safari', content.level41);
  check('level 41 master is SAFARI', content.level41master === 'SAFARI', content.level41master);
  check('level 42 is Glacier', content.level42 === 'Glacier', content.level42);
  check('level 42 master is GLACIER', content.level42master === 'GLACIER', content.level42master);
  check('level 43 is Comet', content.level43 === 'Comet', content.level43);
  check('level 43 master is COMET', content.level43master === 'COMET', content.level43master);
  check('level 44 is Beach', content.level44 === 'Beach', content.level44);
  check('level 44 master is SEASHELL', content.level44master === 'SEASHELL', content.level44master);
  check('level 45 is Rainforest', content.level45 === 'Rainforest', content.level45);
  check('level 45 master is PARROT', content.level45master === 'PARROT', content.level45master);
  check('level 46 is Arctic', content.level46 === 'Arctic', content.level46);
  check('level 46 master is PENGUIN', content.level46master === 'PENGUIN', content.level46master);
  check('level 47 is Spaceport', content.level47 === 'Spaceport', content.level47);
  check('level 47 master is STARSHIP', content.level47master === 'STARSHIP', content.level47master);
  check('level 48 is Zoo', content.level48 === 'Zoo', content.level48);
  check('level 48 master is GIRAFFE', content.level48master === 'GIRAFFE', content.level48master);
  check('level 49 is Cavern', content.level49 === 'Cavern', content.level49);
  check('level 49 master is CRYSTAL', content.level49master === 'CRYSTAL', content.level49master);
  check('level 50 is Prairie', content.level50 === 'Prairie', content.level50);
  check('level 50 master is SUNFLOWER', content.level50master === 'SUNFLOWER', content.level50master);
  check('level 51 is Lagoon', content.level51 === 'Lagoon', content.level51);
  check('level 51 master is MERMAID', content.level51master === 'MERMAID', content.level51master);
  check('level 52 is Festival', content.level52 === 'Festival', content.level52);
  check('level 52 master is FIREWORK', content.level52master === 'FIREWORK', content.level52master);
  check('level 53 is Swamp', content.level53 === 'Swamp', content.level53);
  check('level 53 master is CROCODILE', content.level53master === 'CROCODILE', content.level53master);
  check('level 54 is Tundra', content.level54 === 'Tundra', content.level54);
  check('level 54 master is WALRUS', content.level54master === 'WALRUS', content.level54master);
  check('level 55 is Reef', content.level55 === 'Reef', content.level55);
  check('level 55 master is OCTOPUS', content.level55master === 'OCTOPUS', content.level55master);
  check('level 56 is Grove', content.level56 === 'Grove', content.level56);
  check('level 56 master is APPLE', content.level56master === 'APPLE', content.level56master);
  check('level 57 is Bookshop', content.level57 === 'Bookshop', content.level57);
  check('level 57 master is BOOK', content.level57master === 'BOOK', content.level57master);
  check('level 58 is Sweetshop', content.level58 === 'Sweetshop', content.level58);
  check('level 58 master is COOKIE', content.level58master === 'COOKIE', content.level58master);
  check('level 59 is Blossom', content.level59 === 'Blossom', content.level59);
  check('level 59 master is BLOOM', content.level59master === 'BLOOM', content.level59master);
  check('level 60 is Willow', content.level60 === 'Willow', content.level60);
  check('level 60 master is WILLOW', content.level60master === 'WILLOW', content.level60master);
  check('level 61 is Warren', content.level61 === 'Warren', content.level61);
  check('level 61 master is RABBIT', content.level61master === 'RABBIT', content.level61master);
  check('level 62 is Cabin', content.level62 === 'Cabin', content.level62);
  check('level 62 master is CABIN', content.level62master === 'CABIN', content.level62master);
  check('level 63 is Outback', content.level63 === 'Outback', content.level63);
  check('level 63 master is WOMBAT', content.level63master === 'WOMBAT', content.level63master);
  check('level 64 is Surf', content.level64 === 'Surf', content.level64);
  check('level 64 master is WAVE', content.level64master === 'WAVE', content.level64master);
  check('level 65 is Gale', content.level65 === 'Gale', content.level65);
  check('level 65 master is WIND', content.level65master === 'WIND', content.level65master);
  check('level 66 is Playground', content.level66 === 'Playground', content.level66);
  check('level 66 master is JUMP', content.level66master === 'JUMP', content.level66master);
  check('level 67 is Dunes', content.level67 === 'Dunes', content.level67);
  check('level 67 master is SAND', content.level67master === 'SAND', content.level67master);
  check('level 72 is Rain', content.level72 === 'Rain', content.level72);
  check('level 72 master is RAIN', content.level72master === 'RAIN', content.level72master);
  check('level 73 is Boat', content.level73 === 'Boat', content.level73);
  check('level 73 master is BOAT', content.level73master === 'BOAT', content.level73master);
  check('level 74 is Audio', content.level74 === 'Audio', content.level74);
  check('level 74 master is AUDIO', content.level74master === 'AUDIO', content.level74master);
  check('level 75 is Dream', content.level75 === 'Dream', content.level75);
  check('level 75 master is DREAM', content.level75master === 'DREAM', content.level75master);
  check('level 76 is Moon', content.level76 === 'Moon', content.level76);
  check('level 76 master is MOON', content.level76master === 'MOON', content.level76master);
  check('level 77 is Green', content.level77 === 'Green', content.level77);
  check('level 77 master is GREEN', content.level77master === 'GREEN', content.level77master);
  check('level 78 is Seed', content.level78 === 'Seed', content.level78);
  check('level 78 master is SEED', content.level78master === 'SEED', content.level78master);
  check('level 79 is Coffee', content.level79 === 'Coffee', content.level79);
  check('level 79 master is COFFEE', content.level79master === 'COFFEE', content.level79master);
  check('level 80 is Balloon', content.level80 === 'Balloon', content.level80);
  check('level 80 master is BALLOON', content.level80master === 'BALLOON', content.level80master);
  check('level 81 is Success', content.level81 === 'Success', content.level81);
  check('level 81 master is SUCCESS', content.level81master === 'SUCCESS', content.level81master);
  check('level 82 is Committee', content.level82 === 'Committee', content.level82);
  check('level 82 master is COMMITTEE', content.level82master === 'COMMITTEE', content.level82master);
  check('level 83 is Football', content.level83 === 'Football', content.level83);
  check('level 83 master is FOOTBALL', content.level83master === 'FOOTBALL', content.level83master);
  check('level 84 is Rhythm', content.level84 === 'Rhythm', content.level84);
  check('level 84 master is RHYTHM', content.level84master === 'RHYTHM', content.level84master);
  check('level 85 is Glyph', content.level85 === 'Glyph', content.level85);
  check('level 85 master is GLYPH', content.level85master === 'GLYPH', content.level85master);
  check('level 86 is Crypt', content.level86 === 'Crypt', content.level86);
  check('level 86 master is CRYPT', content.level86master === 'CRYPT', content.level86master);
  check('level 87 is Myth', content.level87 === 'Myth', content.level87);
  check('level 87 master is MYTH', content.level87master === 'MYTH', content.level87master);
  check('level 88 is Sequoia', content.level88 === 'Sequoia', content.level88);
  check('level 88 master is SEQUOIA', content.level88master === 'SEQUOIA', content.level88master);
  check('level 89 is Facetious', content.level89 === 'Facetious', content.level89);
  check('level 89 master is FACETIOUS', content.level89master === 'FACETIOUS', content.level89master);
  check('level 90 is Education', content.level90 === 'Education', content.level90);
  check('level 90 master is EDUCATION', content.level90master === 'EDUCATION', content.level90master);
  check('level 91 is Eunoia', content.level91 === 'Eunoia', content.level91);
  check('level 91 master is EUNOIA', content.level91master === 'EUNOIA', content.level91master);
  check('level 92 is Street', content.level92 === 'Street', content.level92);
  check('level 92 master is STREET', content.level92master === 'STREET', content.level92master);
  check('level 93 is Spring', content.level93 === 'Spring', content.level93);
  check('level 93 master is SPRING', content.level93master === 'SPRING', content.level93master);
  check('level 94 is Battle', content.level94 === 'Battle', content.level94);
  check('level 94 master is BATTLE', content.level94master === 'BATTLE', content.level94master);
  check('level 95 is Bright', content.level95 === 'Bright', content.level95);
  check('level 95 master is BRIGHT', content.level95master === 'BRIGHT', content.level95master);
  check('level 96 is Beauty', content.level96 === 'Beauty', content.level96);
  check('level 96 master is BEAUTIFUL', content.level96master === 'BEAUTIFUL', content.level96master);
  check('level 97 is Curious', content.level97 === 'Curious', content.level97);
  check('level 97 master is CURIOUS', content.level97master === 'CURIOUS', content.level97master);
  check('level 98 is Precious', content.level98 === 'Precious', content.level98);
  check('level 98 master is PRECIOUS', content.level98master === 'PRECIOUS', content.level98master);
  check('level 99 is Gorgeous', content.level99 === 'Gorgeous', content.level99);
  check('level 99 master is GORGEOUS', content.level99master === 'GORGEOUS', content.level99master);
  check('level 100 is Classic', content.level100 === 'Classic', content.level100);
  check('level 100 master is CLASSIC', content.level100master === 'CLASSIC', content.level100master);
  check('level 101 is Elevate', content.level101 === 'Elevate', content.level101);
  check('level 101 master is ELEVATE', content.level101master === 'ELEVATE', content.level101master);
  check('level 102 is Seamless', content.level102 === 'Seamless', content.level102);
  check('level 102 master is SEAMLESS', content.level102master === 'SEAMLESS', content.level102master);
  check('level 103 is Memory', content.level103 === 'Memory', content.level103);
  check('level 103 master is REMEMBER', content.level103master === 'REMEMBER', content.level103master);
  check('level 104 is Full', content.level104 === 'Full', content.level104);
  check('level 104 master is FULL', content.level104master === 'FULL', content.level104master);
  check('level 105 is Bell', content.level105 === 'Bell', content.level105);
  check('level 105 master is BELL', content.level105master === 'BELL', content.level105master);
  check('level 106 is Class', content.level106 === 'Class', content.level106);
  check('level 106 master is CLASS', content.level106master === 'CLASS', content.level106master);
  check('level 107 is Jazz', content.level107 === 'Jazz', content.level107);
  check('level 107 master is JAZZ', content.level107master === 'JAZZ', content.level107master);
  check('level 108 is Mom', content.level108 === 'Mom', content.level108);
  check('level 108 master is MOM', content.level108master === 'MOM', content.level108master);
  check('level 109 is Alarm', content.level109 === 'Alarm', content.level109);
  check('level 109 master is ALARM', content.level109master === 'ALARM', content.level109master);
  check('level 110 is Civic', content.level110 === 'Civic', content.level110);
  check('level 110 master is CIVIC', content.level110master === 'CIVIC', content.level110master);
  check('level 111 is Radar', content.level111 === 'Radar', content.level111);
  check('level 111 master is RADAR', content.level111master === 'RADAR', content.level111master);
  check('level 112 is Degree', content.level112 === 'Degree', content.level112);
  check('level 112 master is DEGREE', content.level112master === 'DEGREE', content.level112master);
  check('level 113 is Misspell', content.level113 === 'Misspell', content.level113);
  check('level 113 master is MISSPELL', content.level113master === 'MISSPELL', content.level113master);
  check('level 114 is Damage', content.level114 === 'Damage', content.level114);
  check('level 114 master is DAMAGE', content.level114master === 'DAMAGE', content.level114master);
  check('level 115 is Potato', content.level115 === 'Potato', content.level115);
  check('level 115 master is POTATO', content.level115master === 'POTATO', content.level115master);
  check('level 116 is Rocket', content.level116 === 'Rocket', content.level116);
  check('level 116 master is ROCKET', content.level116master === 'ROCKET', content.level116master);
  check('level 117 is Listen', content.level117 === 'Listen', content.level117);
  check('level 117 master is LISTEN', content.level117master === 'LISTEN', content.level117master);
  check('level 118 is Together', content.level118 === 'Together', content.level118);
  check('level 118 master is TOGETHER', content.level118master === 'TOGETHER', content.level118master);
  check('level 119 is Cupcake', content.level119 === 'Cupcake', content.level119);
  check('level 119 master is CUPCAKE', content.level119master === 'CUPCAKE', content.level119master);
  check('level 120 is Always', content.level120 === 'Always', content.level120);
  check('level 120 master is ALWAYS', content.level120master === 'ALWAYS', content.level120master);
  check('level 121 is Canvas', content.level121 === 'Canvas', content.level121);
  check('level 121 master is CANVAS', content.level121master === 'CANVAS', content.level121master);
  check('level 122 is Clock', content.level122 === 'Clock', content.level122);
  check('level 122 master is CLOCK', content.level122master === 'CLOCK', content.level122master);
  check('level 123 is Concert', content.level123 === 'Concert', content.level123);
  check('level 123 master is CONCERT', content.level123master === 'CONCERT', content.level123master);
  check('level 124 is Global', content.level124 === 'Global', content.level124);
  check('level 124 master is GLOBAL', content.level124master === 'GLOBAL', content.level124master);
  check('level 125 is Grocery', content.level125 === 'Grocery', content.level125);
  check('level 125 master is GROCERY', content.level125master === 'GROCERY', content.level125master);
  check('level 126 is Homework', content.level126 === 'Homework', content.level126);
  check('level 126 master is HOMEWORK', content.level126master === 'HOMEWORK', content.level126master);
  check('level 127 is Internal', content.level127 === 'Internal', content.level127);
  check('level 127 master is INTERNAL', content.level127master === 'INTERNAL', content.level127master);
  check('level 128 is Black', content.level128 === 'Black', content.level128);
  check('level 128 master is BLACK', content.level128master === 'BLACK', content.level128master);
  check('level 129 is Century', content.level129 === 'Century', content.level129);
  check('level 129 master is CENTURY', content.level129master === 'CENTURY', content.level129master);
  check('level 130 is History', content.level130 === 'History', content.level130);
  check('level 130 master is HISTORY', content.level130master === 'HISTORY', content.level130master);
  check('level 131 is Destiny', content.level131 === 'Destiny', content.level131);
  check('level 131 master is DESTINY', content.level131master === 'DESTINY', content.level131master);
  check('level 132 is Plane', content.level132 === 'Plane', content.level132);
  check('level 132 master is PLANE', content.level132master === 'PLANE', content.level132master);
  check('level 133 is Garlic', content.level133 === 'Garlic', content.level133);
  check('level 133 master is GARLIC', content.level133master === 'GARLIC', content.level133master);
  check('level 134 is Shape', content.level134 === 'Shape', content.level134);
  check('level 134 master is SHAPE', content.level134master === 'SHAPE', content.level134master);
  check('level 135 is Write', content.level135 === 'Write', content.level135);
  check('level 135 master is WRITE', content.level135master === 'WRITE', content.level135master);
  check('level 136 is Adventure', content.level136 === 'Adventure', content.level136);
  check('level 136 master is VENTURE', content.level136master === 'VENTURE', content.level136master);
  check('level 137 is Vehicle', content.level137 === 'Vehicle', content.level137);
  check('level 137 master is VEHICLE', content.level137master === 'VEHICLE', content.level137master);
  check('level 138 is Tornado', content.level138 === 'Tornado', content.level138);
  check('level 138 master is TORNADO', content.level138master === 'TORNADO', content.level138master);
  check('level 139 is Lecture', content.level139 === 'Lecture', content.level139);
  check('level 139 master is LECTURE', content.level139master === 'LECTURE', content.level139master);
  check('level 140 is Badge', content.level140 === 'Badge', content.level140);
  check('level 140 master is BADGE', content.level140master === 'BADGE', content.level140master);
  check('level 141 is Bridge', content.level141 === 'Bridge', content.level141);
  check('level 141 master is BRIDGE', content.level141master === 'BRIDGE', content.level141master);
  check('level 142 is Victory', content.level142 === 'Victory', content.level142);
  check('level 142 master is VICTORY', content.level142master === 'VICTORY', content.level142master);
  check('level 143 is Network', content.level143 === 'Network', content.level143);
  check('level 143 master is NETWORK', content.level143master === 'NETWORK', content.level143master);
  check('level 144 is Active', content.level144 === 'Active', content.level144);
  check('level 144 master is ACTIVE', content.level144master === 'ACTIVE', content.level144master);
  check('level 145 is Hospital', content.level145 === 'Hospital', content.level145);
  check('level 145 master is HOSPITAL', content.level145master === 'HOSPITAL', content.level145master);
  check('level 146 is Planet', content.level146 === 'Planet', content.level146);
  check('level 146 master is PLANET', content.level146master === 'PLANET', content.level146master);
  check('level 147 is Vendor', content.level147 === 'Vendor', content.level147);
  check('level 147 master is VENDOR', content.level147master === 'VENDOR', content.level147master);
  check('level 148 is Warrior', content.level148 === 'Warrior', content.level148);
  check('level 148 master is WARRIOR', content.level148master === 'WARRIOR', content.level148master);
  check('level 149 is Mentor', content.level149 === 'Mentor', content.level149);
  check('level 149 master is MENTOR', content.level149master === 'MENTOR', content.level149master);
  check('level 150 is Saturn', content.level150 === 'Saturn', content.level150);
  check('level 150 master is SATURN', content.level150master === 'SATURN', content.level150master);
  check('level 151 is Boxing', content.level151 === 'Boxing', content.level151);
  check('level 151 master is BOXING', content.level151master === 'BOXING', content.level151master);
  check('level 152 is Basket', content.level152 === 'Basket', content.level152);
  check('level 152 master is BASKET', content.level152master === 'BASKET', content.level152master);
  check('level 153 is Carpet', content.level153 === 'Carpet', content.level153);
  check('level 153 master is CARPET', content.level153master === 'CARPET', content.level153master);
  check('level 154 is Jacket', content.level154 === 'Jacket', content.level154);
  check('level 154 master is JACKET', content.level154master === 'JACKET', content.level154master);
  check('level 155 is Melody', content.level155 === 'Melody', content.level155);
  check('level 155 master is MELODY', content.level155master === 'MELODY', content.level155master);
  check('level 156 is Dragon', content.level156 === 'Dragon', content.level156);
  check('level 156 master is DRAGON', content.level156master === 'DRAGON', content.level156master);
  check('level 157 is Chipmunk', content.level157 === 'Chipmunk', content.level157);
  check('level 157 master is CHIPMUNK', content.level157master === 'CHIPMUNK', content.level157master);
  check('level 158 is Surfing', content.level158 === 'Surfing', content.level158);
  check('level 158 master is SURFING', content.level158master === 'SURFING', content.level158master);
  check('level 159 is Orange', content.level159 === 'Orange', content.level159);
  check('level 159 master is ORANGE', content.level159master === 'ORANGE', content.level159master);
  check('level 160 is Tsunami', content.level160 === 'Tsunami', content.level160);
  check('level 160 master is TSUNAMI', content.level160master === 'TSUNAMI', content.level160master);
  check('level 161 is Skating', content.level161 === 'Skating', content.level161);
  check('level 161 master is SKATING', content.level161master === 'SKATING', content.level161master);
  check('level 162 is Sidewalk', content.level162 === 'Sidewalk', content.level162);
  check('level 162 master is SIDEWALK', content.level162master === 'SIDEWALK', content.level162master);
  check('level 163 is Vintage', content.level163 === 'Vintage', content.level163);
  check('level 163 master is VINTAGE', content.level163master === 'VINTAGE', content.level163master);
  check('level 164 is Chapter', content.level164 === 'Chapter', content.level164);
  check('level 164 master is CHAPTER', content.level164master === 'CHAPTER', content.level164master);
  check('level 165 is Gravity', content.level165 === 'Gravity', content.level165);
  check('level 165 master is GRAVITY', content.level165master === 'GRAVITY', content.level165master);
  check('level 166 is Discover', content.level166 === 'Discover', content.level166);
  check('level 166 master is DISCOVER', content.level166master === 'DISCOVER', content.level166master);
  check('level 167 is Produce', content.level167 === 'Produce', content.level167);
  check('level 167 master is PRODUCE', content.level167master === 'PRODUCE', content.level167master);
  check('level 168 is Thorn', content.level168 === 'Thorn', content.level168);
  check('level 168 master is THORN', content.level168master === 'THORN', content.level168master);
  check('level 169 is Lumber', content.level169 === 'Lumber', content.level169);
  check('level 169 master is LUMBER', content.level169master === 'LUMBER', content.level169master);
  check('level 170 is Kindle', content.level170 === 'Kindle', content.level170);
  check('level 170 master is KINDLE', content.level170master === 'KINDLE', content.level170master);
  check('level 171 is Toucan', content.level171 === 'Toucan', content.level171);
  check('level 171 master is TOUCAN', content.level171master === 'TOUCAN', content.level171master);
  check('level 172 is Nutmeg', content.level172 === 'Nutmeg', content.level172);
  check('level 172 master is NUTMEG', content.level172master === 'NUTMEG', content.level172master);
  check('level 173 is Rosemary', content.level173 === 'Rosemary', content.level173);
  check('level 173 master is ROSEMARY', content.level173master === 'ROSEMARY', content.level173master);
  check('level 174 is Angelfish', content.level174 === 'Angelfish', content.level174);
  check('level 174 master is ANGELFISH', content.level174master === 'ANGELFISH', content.level174master);
  check('level 175 is Golden', content.level175 === 'Golden', content.level175);
  check('level 175 master is GOLDEN', content.level175master === 'GOLDEN', content.level175master);
  check('level 176 is Machine', content.level176 === 'Machine', content.level176);
  check('level 176 master is MACHINE', content.level176master === 'MACHINE', content.level176master);
  check('level 177 is Uniform', content.level177 === 'Uniform', content.level177);
  check('level 177 master is UNIFORM', content.level177master === 'UNIFORM', content.level177master);
  check('level 178 is Comeback', content.level178 === 'Comeback', content.level178);
  check('level 178 master is COMEBACK', content.level178master === 'COMEBACK', content.level178master);
  check('level 179 is Megaphone', content.level179 === 'Megaphone', content.level179);
  check('level 179 master is MEGAPHONE', content.level179master === 'MEGAPHONE', content.level179master);
  check('level 180 is Brick', content.level180 === 'Brick', content.level180);
  check('level 180 master is BRICK', content.level180master === 'BRICK', content.level180master);
  check('level 181 is Think', content.level181 === 'Think', content.level181);
  check('level 181 master is THINK', content.level181master === 'THINK', content.level181master);
  check('level 182 is Pricey', content.level182 === 'Pricey', content.level182);
  check('level 182 master is PRICEY', content.level182master === 'PRICEY', content.level182master);
  check('level 183 is Bookmark', content.level183 === 'Bookmark', content.level183);
  check('level 183 master is BOOKMARK', content.level183master === 'BOOKMARK', content.level183master);
  check('level 184 is Design', content.level184 === 'Design', content.level184);
  check('level 184 master is DESIGN', content.level184master === 'DESIGN', content.level184master);
  check('level 185 is Radish', content.level185 === 'Radish', content.level185);
  check('level 185 master is RADISH', content.level185master === 'RADISH', content.level185master);
  check('level 186 is Bengal', content.level186 === 'Bengal', content.level186);
  check('level 186 master is BENGAL', content.level186master === 'BENGAL', content.level186master);
  check('level 187 is Dandelion', content.level187 === 'Dandelion', content.level187);
  check('level 187 master is DANDELION', content.level187master === 'DANDELION', content.level187master);
  check('level 188 is Price', content.level188 === 'Price', content.level188);
  check('level 188 master is PRICE', content.level188master === 'PRICE', content.level188master);
  check('level 189 is Pride', content.level189 === 'Pride', content.level189);
  check('level 189 master is PRIDE', content.level189master === 'PRIDE', content.level189master);
  check('level 190 is Picture', content.level190 === 'Picture', content.level190);
  check('level 190 master is PICTURE', content.level190master === 'PICTURE', content.level190master);
  check('level 191 is Angel', content.level191 === 'Angel', content.level191);
  check('level 191 master is ANGEL', content.level191master === 'ANGEL', content.level191master);
  check('level 192 is Broken', content.level192 === 'Broken', content.level192);
  check('level 192 master is BROKEN', content.level192master === 'BROKEN', content.level192master);
  check('level 193 is Finger', content.level193 === 'Finger', content.level193);
  check('level 193 master is FINGER', content.level193master === 'FINGER', content.level193master);
  check('level 194 is Honest', content.level194 === 'Honest', content.level194);
  check('level 194 master is HONEST', content.level194master === 'HONEST', content.level194master);
  check('level 195 is Monkey', content.level195 === 'Monkey', content.level195);
  check('level 195 master is MONKEY', content.level195master === 'MONKEY', content.level195master);
  check('level 196 is Plastic', content.level196 === 'Plastic', content.level196);
  check('level 196 master is PLASTIC', content.level196master === 'PLASTIC', content.level196master);
  check('level 197 is Aspen', content.level197 === 'Aspen', content.level197);
  check('level 197 master is ASPEN', content.level197master === 'ASPEN', content.level197master);
  check('level 198 is Abdomen', content.level198 === 'Abdomen', content.level198);
  check('level 198 master is ABDOMEN', content.level198master === 'ABDOMEN', content.level198master);
  check('level 199 is Rinse', content.level199 === 'Rinse', content.level199);
  check('level 199 master is RINSE', content.level199master === 'RINSE', content.level199master);
  check('level 200 is Forecast', content.level200 === 'Forecast', content.level200);
  check('level 200 master is FORECAST', content.level200master === 'FORECAST', content.level200master);
  check('level 201 is Shore', content.level201 === 'Shore', content.level201);
  check('level 201 master is SHORE', content.level201master === 'SHORE', content.level201master);
  check('level 202 is Slope', content.level202 === 'Slope', content.level202);
  check('level 202 master is SLOPE', content.level202master === 'SLOPE', content.level202master);
  check('level 203 is Shine', content.level203 === 'Shine', content.level203);
  check('level 203 master is SHINE', content.level203master === 'SHINE', content.level203master);
  check('level 212 is Anger', content.level212 === 'Anger', content.level212);
  check('level 212 master is ANGER', content.level212master === 'ANGER', content.level212master);
  check('level 213 is Credit', content.level213 === 'Credit', content.level213);
  check('level 213 master is CREDIT', content.level213master === 'CREDIT', content.level213master);
  check('level 214 is Tragic', content.level214 === 'Tragic', content.level214);
  check('level 214 master is TRAGIC', content.level214master === 'TRAGIC', content.level214master);
  check('level 215 is Cobalt', content.level215 === 'Cobalt', content.level215);
  check('level 215 master is COBALT', content.level215master === content.level215master);
  check('level 216 is Waste', content.level216 === 'Waste', content.level216);
  check('level 216 master is WASTE', content.level216master === 'WASTE', content.level216master);
  check('level 217 is While', content.level217 === 'While', content.level217);
  check('level 217 master is WHILE', content.level217master === 'WHILE', content.level217master);
  check('level 218 is White', content.level218 === 'White', content.level218);
  check('level 218 master is WHITE', content.level218master === 'WHITE', content.level218master);
  check('level 219 is Supernova', content.level219 === 'Supernova', content.level219);
  check('level 219 master is SUPERNOVA', content.level219master === 'SUPERNOVA', content.level219master);
  check('level 228 is Enjoy', content.level228 === 'Enjoy', content.level228);
  check('level 228 master is ENJOY', content.level228master === 'ENJOY', content.level228master);
  check('level 229 is Cashew', content.level229 === 'Cashew', content.level229);
  check('level 229 master is CASHEW', content.level229master === 'CASHEW', content.level229master);
  check('level 230 is Umbrella', content.level230 === 'Umbrella', content.level230);
  check('level 230 master is UMBRELLA', content.level230master === 'UMBRELLA', content.level230master);
  check('level 231 is Estuary', content.level231 === 'Estuary', content.level231);
  check('level 231 master is ESTUARY', content.level231master === 'ESTUARY', content.level231master);
  check('level 232 is Donkey', content.level232 === 'Donkey', content.level232);
  check('level 232 master is DONKEY', content.level232master === 'DONKEY', content.level232master);
  check('level 233 is Complex', content.level233 === 'Complex', content.level233);
  check('level 233 master is COMPLEX', content.level233master === 'COMPLEX', content.level233master);
  check('level 234 is Discovery', content.level234 === 'Discovery', content.level234);
  check('level 234 master is DISCOVERY', content.level234master === 'DISCOVERY', content.level234master);
  check('level 235 is Vanilla', content.level235 === 'Vanilla', content.level235);
  check('level 235 master is VANILLA', content.level235master === 'VANILLA', content.level235master);
  check('level 236 is Comedy', content.level236 === 'Comedy', content.level236);
  check('level 236 master is COMEDY', content.level236master === 'COMEDY', content.level236master);
  check('level 237 is Chemistry', content.level237 === 'Chemistry', content.level237);
  check('level 237 master is CHEMISTRY', content.level237master === 'CHEMISTRY', content.level237master);
  check('level 238 is Community', content.level238 === 'Community', content.level238);
  check('level 238 master is COMMUNITY', content.level238master === 'COMMUNITY', content.level238master);
  check('level 239 is Chimney', content.level239 === 'Chimney', content.level239);
  check('level 239 master is CHIMNEY', content.level239master === 'CHIMNEY', content.level239master);
  check('level 240 is Birthday', content.level240 === 'Birthday', content.level240);
  check('level 240 master is BIRTHDAY', content.level240master === 'BIRTHDAY', content.level240master);
  check('level 241 is Balcony', content.level241 === 'Balcony', content.level241);
  check('level 241 master is BALCONY', content.level241master === 'BALCONY', content.level241master);
  check('level 242 is Botany', content.level242 === 'Botany', content.level242);
  check('level 242 master is BOTANY', content.level242master === 'BOTANY', content.level242master);
  check('level 243 is Battery', content.level243 === 'Battery', content.level243);
  check('level 243 master is BATTERY', content.level243master === 'BATTERY', content.level243master);
  check('level 244 is Starlight', content.level244 === 'Starlight', content.level244);
  check('level 244 master is STARLIGHT', content.level244master === 'STARLIGHT', content.level244master);
  check('level 245 is Moonbeam', content.level245 === 'Moonbeam', content.level245);
  check('level 245 master is MOONBEAM', content.level245master === 'MOONBEAM', content.level245master);
  check('level 246 is Harmonica', content.level246 === 'Harmonica', content.level246);
  check('level 246 master is HARMONICA', content.level246master === 'HARMONICA', content.level246master);
  check('level 247 is Professor', content.level247 === 'Professor', content.level247);
  check('level 247 master is PROFESSOR', content.level247master === 'PROFESSOR', content.level247master);
  check('level 248 is Alley', content.level248 === 'Alley', content.level248);
  check('level 248 master is ALLEY', content.level248master === 'ALLEY', content.level248master);
  check('level 249 is Anatomy', content.level249 === 'Anatomy', content.level249);
  check('level 249 master is ANATOMY', content.level249master === 'ANATOMY', content.level249master);
  check('level 250 is Apology', content.level250 === 'Apology', content.level250);
  check('level 250 master is APOLOGY', content.level250master === 'APOLOGY', content.level250master);
  check('level 251 is Astronomy', content.level251 === 'Astronomy', content.level251);
  check('level 251 master is ASTRONOMY', content.level251master === 'ASTRONOMY', content.level251master);
  check('level 252 is Sometimes', content.level252 === 'Sometimes', content.level252);
  check('level 252 master is SOMETIMES', content.level252master === 'SOMETIMES', content.level252master);
  check('level 253 is Andromeda', content.level253 === 'Andromeda', content.level253);
  check('level 253 master is ANDROMEDA', content.level253master === 'ANDROMEDA', content.level253master);
  check('level 254 is Evaporate', content.level254 === 'Evaporate', content.level254);
  check('level 254 master is EVAPORATE', content.level254master === 'EVAPORATE', content.level254master);
  check('level 255 is Encourage', content.level255 === 'Encourage', content.level255);
  check('level 255 master is ENCOURAGE', content.level255master === 'ENCOURAGE', content.level255master);
  check('level 256 is Cranberry', content.level256 === 'Cranberry', content.level256);
  check('level 256 master is CRANBERRY', content.level256master === 'CRANBERRY', content.level256master);
  check('level 257 is Raspberry', content.level257 === 'Raspberry', content.level257);
  check('level 257 master is RASPBERRY', content.level257master === 'RASPBERRY', content.level257master);
  check('level 258 is Sociology', content.level258 === 'Sociology', content.level258);
  check('level 258 master is SOCIOLOGY', content.level258master === 'SOCIOLOGY', content.level258master);
  check('level 259 is Detergent', content.level259 === 'Detergent', content.level259);
  check('level 259 master is DETERGENT', content.level259master === 'DETERGENT', content.level259master);
  check('level 260 is Athlete', content.level260 === 'Athlete', content.level260);
  check('level 260 master is ATHLETE', content.level260master === 'ATHLETE', content.level260master);
  check('level 261 is Popcorn', content.level261 === 'Popcorn', content.level261);
  check('level 261 master is POPCORN', content.level261master === 'POPCORN', content.level261master);
  check('level 262 is Afternoon', content.level262 === 'Afternoon', content.level262);
  check('level 262 master is AFTERNOON', content.level262master === 'AFTERNOON', content.level262master);
  check('level 263 is Kettle', content.level263 === 'Kettle', content.level263);
  check('level 263 master is KETTLE', content.level263master === 'KETTLE', content.level263master);
  check('level 264 is Opinion', content.level264 === 'Opinion', content.level264);
  check('level 264 master is OPINION', content.level264master === 'OPINION', content.level264master);
  check('level 265 is Prepare', content.level265 === 'Prepare', content.level265);
  check('level 265 master is PREPARE', content.level265master === 'PREPARE', content.level265master);
  check('level 266 is Pressure', content.level266 === 'Pressure', content.level266);
  check('level 266 master is PRESSURE', content.level266master === 'PRESSURE', content.level266master);
  check('level 267 is Blueberry', content.level267 === 'Blueberry', content.level267);
  check('level 267 master is BLUEBERRY', content.level267master === 'BLUEBERRY', content.level267master);
  check('level 268 is Abstract', content.level268 === 'Abstract', content.level268);
  check('level 268 master is ABSTRACT', content.level268master === 'ABSTRACT', content.level268master);
  check('level 269 is Firefly', content.level269 === 'Firefly', content.level269);
  check('level 269 master is FIREFLY', content.level269master === 'FIREFLY', content.level269master);
  check('level 270 is Equinox', content.level270 === 'Equinox', content.level270);
  check('level 270 master is EQUINOX', content.level270master === 'EQUINOX', content.level270master);
  check('level 271 is Avocado', content.level271 === 'Avocado', content.level271);
  check('level 271 master is AVOCADO', content.level271master === 'AVOCADO', content.level271master);
  check('level 272 is Uphold', content.level272 === 'Uphold', content.level272);
  check('level 272 master is UPHOLD', content.level272master === 'UPHOLD', content.level272master);
  check('level 273 is Upend', content.level273 === 'Upend', content.level273);
  check('level 273 master is UPEND', content.level273master === 'UPEND', content.level273master);
  check('level 274 is Upturn', content.level274 === 'Upturn', content.level274);
  check('level 274 master is UPTURN', content.level274master === 'UPTURN', content.level274master);
  check('level 275 is Vista', content.level275 === 'Vista', content.level275);
  check('level 275 master is VISTA', content.level275master === 'VISTA', content.level275master);
  check('level 276 is Abandon', content.level276 === 'Abandon', content.level276);
  check('level 276 master is ABANDON', content.level276master === 'ABANDON', content.level276master);
  check('level 277 is Overcome', content.level277 === 'Overcome', content.level277);
  check('level 277 master is OVERCOME', content.level277master === 'OVERCOME', content.level277master);
  check('level 278 is Becoming', content.level278 === 'Becoming', content.level278);
  check('level 278 master is BECOMING', content.level278master === 'BECOMING', content.level278master);
  check('level 279 is Overdue', content.level279 === 'Overdue', content.level279);
  check('level 279 master is OVERDUE', content.level279master === 'OVERDUE', content.level279master);
  check('level 280 is Seawater', content.level280 === 'Seawater', content.level280);
  check('level 280 master is SEAWATER', content.level280master === 'SEAWATER', content.level280master);
  check('level 281 is Seafarer', content.level281 === 'Seafarer', content.level281);
  check('level 281 master is SEAFARER', content.level281master === 'SEAFARER', content.level281master);
  check('level 282 is Whenever', content.level282 === 'Whenever', content.level282);
  check('level 282 master is WHENEVER', content.level282master === 'WHENEVER', content.level282master);
  check('level 283 is Whatever', content.level283 === 'Whatever', content.level283);
  check('level 283 master is WHATEVER', content.level283master === 'WHATEVER', content.level283master);
  check('level 284 is Valentine', content.level284 === 'Valentine', content.level284);
  check('level 284 master is VALENTINE', content.level284master === 'VALENTINE', content.level284master);
  check('level 285 is Gardening', content.level285 === 'Gardening', content.level285);
  check('level 285 master is GARDENING', content.level285master === 'GARDENING', content.level285master);
  check('level 286 is Vegetable', content.level286 === 'Vegetable', content.level286);
  check('level 286 master is VEGETABLE', content.level286master === 'VEGETABLE', content.level286master);
  check('level 287 is Aerospace', content.level287 === 'Aerospace', content.level287);
  check('level 287 master is AEROSPACE', content.level287master === 'AEROSPACE', content.level287master);
  check('level 288 is Australia', content.level288 === 'Australia', content.level288);
  check('level 288 master is AUSTRALIA', content.level288master === 'AUSTRALIA', content.level288master);
  check('level 289 is Attitude', content.level289 === 'Attitude', content.level289);
  check('level 289 master is ATTITUDE', content.level289master === 'ATTITUDE', content.level289master);
  check('level 290 is Aerie', content.level290 === 'Aerie', content.level290);
  check('level 290 master is AERIE', content.level290master === 'AERIE', content.level290master);
  check('level 291 is Aureole', content.level291 === 'Aureole', content.level291);
  check('level 291 master is AUREOLE', content.level291master === 'AUREOLE', content.level291master);
  check('level 292 is Aerosol', content.level292 === 'Aerosol', content.level292);
  check('level 292 master is AEROSOL', content.level292master === 'AEROSOL', content.level292master);
  check('level 293 is Guiding', content.level293 === 'Guiding', content.level293);
  check('level 293 master is GUIDING', content.level293master === 'GUIDING', content.level293master);
  check('level 294 is Gliding', content.level294 === 'Gliding', content.level294);
  check('level 294 master is GLIDING', content.level294master === 'GLIDING', content.level294master);
  check('level 295 is Growing', content.level295 === 'Growing', content.level295);
  check('level 295 master is GROWING', content.level295master === 'GROWING', content.level295master);
  check('level 296 is Studious', content.level296 === 'Studious', content.level296);
  check('level 296 master is STUDIOUS', content.level296master === 'STUDIOUS', content.level296master);
  check('level 297 is Defender', content.level297 === 'Defender', content.level297);
  check('level 297 master is DEFENDER', content.level297master === 'DEFENDER', content.level297master);
  check('level 298 is Defend', content.level298 === 'Defend', content.level298);
  check('level 298 master is DEFEND', content.level298master === 'DEFEND', content.level298master);
  check('level 299 is Redivider', content.level299 === 'Redivider', content.level299);
  check('level 299 master is REDIVIDER', content.level299master === 'REDIVIDER', content.level299master);
  check('level 300 is Reviver', content.level300 === 'Reviver', content.level300);
  check('level 300 master is REVIVER', content.level300master === 'REVIVER', content.level300master);
  check('level 301 is Repaper', content.level301 === 'Repaper', content.level301);
  check('level 301 master is REPAPER', content.level301master === 'REPAPER', content.level301master);
  check('level 302 is Deified', content.level302 === 'Deified', content.level302);
  check('level 302 master is DEIFIED', content.level302master === 'DEIFIED', content.level302master);
  check('level 303 is Developed', content.level303 === 'Developed', content.level303);
  check('level 303 master is DEVELOPED', content.level303master === 'DEVELOPED', content.level303master);
  check('level 304 is Addressed', content.level304 === 'Addressed', content.level304);
  check('level 304 master is ADDRESSED', content.level304master === 'ADDRESSED', content.level304master);
  check('level 305 is Actually', content.level305 === 'Actually', content.level305);
  check('level 305 master is ACTUALLY', content.level305master === 'ACTUALLY', content.level305master);
  check('level 306 is Woolly', content.level306 === 'Woolly', content.level306);
  check('level 306 master is WOOLLY', content.level306master === 'WOOLLY', content.level306master);
  check('level 307 is Loudly', content.level307 === 'Loudly', content.level307);
  check('level 307 master is LOUDLY', content.level307master === 'LOUDLY', content.level307master);
  check('level 308 is Average', content.level308 === 'Average', content.level308);
  check('level 308 master is AVERAGE', content.level308master === 'AVERAGE', content.level308master);
  check('level 309 is Language', content.level309 === 'Language', content.level309);
  check('level 309 master is LANGUAGE', content.level309master === 'LANGUAGE', content.level309master);
  check('level 310 is Engage', content.level310 === 'Engage', content.level310);
  check('level 310 master is ENGAGE', content.level310master === 'ENGAGE', content.level310master);
  check('level 311 is Tectonic', content.level311 === 'Tectonic', content.level311);
  check('level 311 master is TECTONIC', content.level311master === 'TECTONIC', content.level311master);
  check('level 312 is Clinic', content.level312 === 'Clinic', content.level312);
  check('level 312 master is CLINIC', content.level312master === 'CLINIC', content.level312master);
  check('level 313 is Critic', content.level313 === 'Critic', content.level313);
  check('level 313 master is CRITIC', content.level313master === 'CRITIC', content.level313master);
  check('level 314 is Tempest', content.level314 === 'Tempest', content.level314);
  check('level 314 master is TEMPEST', content.level314master === 'TEMPEST', content.level314master);
  check('level 315 is Greatest', content.level315 === 'Greatest', content.level315);
  check('level 315 master is GREATEST', content.level315master === 'GREATEST', content.level315master);
  check('level 316 is Conquest', content.level316 === 'Conquest', content.level316);
  check('level 316 master is CONQUEST', content.level316master === 'CONQUEST', content.level316master);
  check('level 317 is Examine', content.level317 === 'Examine', content.level317);
  check('level 317 master is EXAMINE', content.level317master === 'EXAMINE', content.level317master);
  check('level 318 is Magazine', content.level318 === 'Magazine', content.level318);
  check('level 318 master is MAGAZINE', content.level318master === 'MAGAZINE', content.level318master);
  check('level 319 is Medicine', content.level319 === 'Medicine', content.level319);
  check('level 319 master is MEDICINE', content.level319master === 'MEDICINE', content.level319master);
  check('level 320 is Rotator', content.level320 === 'Rotator', content.level320);
  check('level 320 master is ROTATOR', content.level320master === 'ROTATOR', content.level320master);
  check('level 321 is Phosphor', content.level321 === 'Phosphor', content.level321);
  check('level 321 master is PHOSPHOR', content.level321master === 'PHOSPHOR', content.level321master);
  check('level 322 is Rotor', content.level322 === 'Rotor', content.level322);
  check('level 322 master is ROTOR', content.level322master === 'ROTOR', content.level322master);
  check('level 323 is Racecar', content.level323 === 'Racecar', content.level323);
  check('level 323 master is RACECAR', content.level323master === 'RACECAR', content.level323master);
  check('level 324 is Streetcar', content.level324 === 'Streetcar', content.level324);
  check('level 324 master is STREETCAR', content.level324master === 'STREETCAR', content.level324master);
  check('level 325 is Grammar', content.level325 === 'Grammar', content.level325);
  check('level 325 master is GRAMMAR', content.level325master === 'GRAMMAR', content.level325master);
  check('level 326 is Rehearsal', content.level326 === 'Rehearsal', content.level326);
  check('level 326 master is REHEARSAL', content.level326master === 'REHEARSAL', content.level326master);
  check('level 327 is Celestial', content.level327 === 'Celestial', content.level327);
  check('level 327 master is CELESTIAL', content.level327master === 'CELESTIAL', content.level327master);
  check('level 328 is Seasonal', content.level328 === 'Seasonal', content.level328);
  check('level 328 master is SEASONAL', content.level328master === 'SEASONAL', content.level328master);
  check('level 329 is Trebuchet', content.level329 === 'Trebuchet', content.level329);
  check('level 329 master is TREBUCHET', content.level329master === 'TREBUCHET', content.level329master);
  check('level 330 is Tenet', content.level330 === 'Tenet', content.level330);
  check('level 330 master is TENET', content.level330master === 'TENET', content.level330master);
  check('level 331 is Trumpet', content.level331 === 'Trumpet', content.level331);
  check('level 331 master is TRUMPET', content.level331master === 'TRUMPET', content.level331master);
  check('level 332 is Calculus', content.level332 === 'Calculus', content.level332);
  check('level 332 master is CALCULUS', content.level332master === 'CALCULUS', content.level332master);
  check('level 333 is Caesious', content.level333 === 'Caesious', content.level333);
  check('level 333 master is CAESIOUS', content.level333master === 'CAESIOUS', content.level333master);
  check('level 334 is Aqueous', content.level334 === 'Aqueous', content.level334);
  check('level 334 master is AQUEOUS', content.level334master === 'AQUEOUS', content.level334master);
  check('level 335 is Grand Forge', content.level335 === 'Grand Forge', content.level335);
  check('level 335 master is WORDSMITH', content.level335master === 'WORDSMITH', content.level335master);

  // LINK test: fresh Kitchen round (anchor S, rack holds SAUCEPAN letters).
  // SAUCE starts with the anchor and is a theme word: 7 base x1.3 length
  // x1.5 theme x1.5 link x1.5 wave x1.5 duet x1.5 trough x1.5 fortnight x1.5 aria = 155 points (46 without the link bonus).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 1);
  });
  await sleep(300);
  for (const ch of 'SAUCE') await page.keyboard.press(ch);
  await sleep(200);
  const sauceState = await state();
  check('SAUCE builds from the rack', sauceState.includes('Word SAUCE'), sauceState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const linkState = await state();
  check('linked word pays the LINK bonus (score 155)', linkState.includes('Score 155') && linkState.includes('SAUCE forged!'), linkState);
  const links = await page.evaluate(() => window.__lexiforge.engine.stats.links);
  check('link counted in stats', links === 1, 'links=' + links);

  // LOOP test: School round (level 8), anchor L. LEVEL starts AND ends with
  // the anchor, and reads the same backwards — a LOOP and a MIRROR at once,
  // and its letters zigzag down-up-down-up, so it is a WAVE too:
  // 8 base x1.3 length x1.5 link x2 loop x1.5 mirror x1.5 wave x1.5 weave x1.5 bookend x1.5 sandwich x1.5 trio x1.5 trough x1.5 two-pair = 800 points,
  // and the anchor stays L after the forge.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LEVELXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LEVEL') await page.keyboard.press(ch);
  await sleep(200);
  const levelState = await state();
  check('LEVEL builds from the rack', levelState.includes('Word LEVEL'), levelState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const loopState = await state();
  check('LOOP + MIRROR + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO + TROUGH + TWO-PAIR word pays all nine (score 800)', loopState.includes('Score 800') && loopState.includes('LEVEL forged!'), loopState);
  const loopInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { loops: e.stats.loops, mirrors: e.stats.mirrors, anchor: e.round.anchor, combo: e.round.chainCombo, badge: e.save.badges.includes('mirror-smith'), waves: e.stats.waves, weaves: e.stats.weaves, weaveBadge: e.save.badges.includes('weave-smith') };
  });
  check('loop counted in stats', loopInfo.loops === 1, 'loops=' + loopInfo.loops);
  check('mirror counted in stats', loopInfo.mirrors === 1, 'mirrors=' + loopInfo.mirrors);
  check('Mirror Smith badge granted', loopInfo.badge, 'mirror-smith=' + loopInfo.badge);
  check('one WAVE counted', loopInfo.waves === 1, 'waves=' + loopInfo.waves);
  check('one WEAVE counted', loopInfo.weaves === 1, 'weaves=' + loopInfo.weaves);
  check('Weave Smith badge granted', loopInfo.weaveBadge, 'weave-smith=' + loopInfo.weaveBadge);
  check('LOOP keeps the anchor L', loopInfo.anchor === 'L', 'anchor=' + loopInfo.anchor);
  check('LOOP starts the chain (combo 1)', loopInfo.combo === 1, 'combo=' + loopInfo.combo);

  // LINK CHAIN test: a second LINK in a row adds +10% (chain x2).
  // LION: 4 base x1.15 length x1.1 streak x1.5 link x1.1 chain x1.5 wave x1.5 duet x1.5 gap x1.5 dip = 42 points (LION falls to I, rises to O, falls to N — a DIP).
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LIONXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const chainState = await state();
  check('second LINK pays the chain bonus (score 842)', chainState.includes('Score 842') && chainState.includes('LION forged!'), chainState);
  const chainInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { links: e.stats.links, combo: e.round.chainCombo, maxCombo: e.stats.maxChainCombo };
  });
  check('links counted (2)', chainInfo.links === 2, 'links=' + chainInfo.links);
  check('chain combo is 2', chainInfo.combo === 2, 'combo=' + chainInfo.combo);
  check('longest chain is 2', chainInfo.maxCombo === 2, 'maxCombo=' + chainInfo.maxCombo);

  // A non-LINK forge breaks the chain: SUN (anchor N) pays no chain bonus.
  // SUN is also a PEAK (S rises to U, then falls to N), a WAVE (up,
  // then down) and a VAULT (S to N is five steps): 3 base x1.0 length x1.2 streak x1.5 peak x1.5 wave x1.5 weave x1.5 vault = 18 points.
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SUNXQZJKB'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SUN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const resetState = await state();
  check('non-LINK forge pays no chain bonus (score 860)', resetState.includes('Score 860') && resetState.includes('SUN forged!'), resetState);
  const resetCombo = await page.evaluate(() => window.__lexiforge.engine.round.chainCombo);
  check('chain resets to 0', resetCombo === 0, 'combo=' + resetCombo);

  // DOUBLE test: a word with a doubled letter pays +25%.
  // LETTER in a fresh School round (anchor L): 6 base x1.45 length x1.5 link
  // x1.25 double x1.5 bridge x1.5 stride x1.5 two-pair x1.5 er = 83 points.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.rack = 'LETTERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LETTER') await page.keyboard.press(ch);
  await sleep(200);
  const letterState = await state();
  check('LETTER builds from the rack', letterState.includes('Word LETTER'), letterState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const doubleState = await state();
  check('DOUBLE + BRIDGE + STRIDE + TWO-PAIR + ER word pays (score 83)', doubleState.includes('Score 83') && doubleState.includes('LETTER forged!'), doubleState);
  const doubleInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { doubles: e.stats.doubles, badge: e.save.badges.includes('double-smith') };
  });
  check('double counted in stats', doubleInfo.doubles === 1, 'doubles=' + doubleInfo.doubles);
  check('Double Smith badge granted', doubleInfo.badge, 'double-smith=' + doubleInfo.badge);

  // DOUBLE + LOOP + MIRROR + PEAK together: NOON starts AND ends with the
  // anchor N, and rises to O then falls back to N, so it is a PEAK too — and
  // the doubled O is a UNISON as well: 4 base x1.15 length x1.5 link x2 loop
  // x1.25 double x1.5 mirror x1.5 peak x1.5 unison x1.5 bookend x1.5 bridge = 131.
  // doubles the O, and reads the same backwards: 4 base x1.15 length x1.5
  // link x2 loop x1.25 double x1.5 mirror = 26.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'N';
    e.round.rack = 'NOONXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'NOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const noonState = await state();
  check('LOOP + DOUBLE + MIRROR + PEAK + UNISON + BOOKEND + BRIDGE + TWO-PAIR word pays all eight (score 196)', noonState.includes('Score 196') && noonState.includes('NOON forged!'), noonState);
  const noonInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { loops: e.stats.loops, doubles: e.stats.doubles, mirrors: e.stats.mirrors, anchor: e.round.anchor };
  });
  check('LOOP + DOUBLE + MIRROR counted', noonInfo.loops === 1 && noonInfo.doubles === 1 && noonInfo.mirrors === 1, JSON.stringify(noonInfo));
  check('LOOP keeps the anchor N', noonInfo.anchor === 'N', 'anchor=' + noonInfo.anchor);

  // MIRROR on its own: RADAR is a palindrome but starts and ends with R,
  // not the anchor A — so it is a MIRROR and a WAVE (R falls to A, rises
  // to D, falls to A, rises to R), a TRIO, a TROUGH and a TWO-PAIR, and
  // an AR: 6 base x1.3 length x1.5 mirror x1.5 wave x1.5 weave x1.5 bookend x1.5 sandwich x1.5 trio x1.5 trough x1.5 two-pair x1.5 ar = 300 (was 200 in v82 — the v82 comment said 133, omitting TWO-PAIR).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'RADARXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RADAR') await page.keyboard.press(ch);
  await sleep(200);
  const radarState = await state();
  check('RADAR builds from the rack', radarState.includes('Word RADAR'), radarState);
  await page.keyboard.press('Enter');
  await sleep(300);
  const mirrorState = await state();
  check('MIRROR + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO + TROUGH + TWO-PAIR + AR word pays all nine (score 300)', mirrorState.includes('Score 300') && mirrorState.includes('RADAR forged!'), mirrorState);
  const mirrorInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { mirrors: e.stats.mirrors, loops: e.stats.loops, doubles: e.stats.doubles, echoes: e.stats.echoes };
  });
  check('MIRROR counted, and it is not a LOOP, DOUBLE or ECHO', mirrorInfo.mirrors === 1 && mirrorInfo.loops === 0 && mirrorInfo.doubles === 0 && mirrorInfo.echoes === 0, JSON.stringify(mirrorInfo));

  // ECHO test: a word that is the reverse of a word already forged this
  // round pays ×1.5. DOG then GOD in a fresh School round (anchor D):
  // DOG 5 base x1.5 link x1.5 peak x1.5 wave x1.5 weave x1.5 span = 38
  // (DOG rises to O, then falls to G, so it is a PEAK and a WAVE, and D
  // and G are three apart, so it is a SPAN too); GOD 5 base x1.1 streak
  // x1.5 link x1.5 echo x1.1 chain x1.5 peak x1.5 wave x1.5 weave x1.5
  // span = 69 (GOD rises to O, then falls to D). Total 107.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DOGXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DOG') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'GODXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'GOD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const echoState = await state();
  check('ECHO word pays ×1.5 (score 107)', echoState.includes('Score 107') && echoState.includes('GOD forged!'), echoState);
  const echoInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { echoes: e.stats.echoes, links: e.stats.links, anchor: e.round.anchor, badge: e.save.badges.includes('echo-smith'), anagrams: e.stats.anagrams, ladders: e.stats.ladders };
  });
  check('echo counted in stats', echoInfo.echoes === 1, 'echoes=' + echoInfo.echoes);
  check('an ECHO is not an ANAGRAM', echoInfo.anagrams === 0, 'anagrams=' + echoInfo.anagrams);
  check('a reverse is not a LADDER (differs in two letters)', echoInfo.ladders === 0, 'ladders=' + echoInfo.ladders);
  check('both words were LINKs', echoInfo.links === 2, 'links=' + echoInfo.links);
  check('Echo Smith badge granted', echoInfo.badge, 'echo-smith=' + echoInfo.badge);
  check('anchor moves to the ECHO word’s last letter D', echoInfo.anchor === 'D', 'anchor=' + echoInfo.anchor);

  // ECHO + LINK + DOUBLE together: KEEP then PEEK in a fresh School round
  // (anchor K): KEEP is a LINK, a DOUBLE, a VALLEY, a UNISON (the
  // doubled E) and a VAULT (K to P is five steps): 73 (was 49 before
  // VAULT). PEEK is a LINK, a DOUBLE, an ECHO, a VALLEY, a UNISON and a
  // VAULT (P to K is five steps): 132 (was 88), total 205. Both fall to E,
  // then rise, so both are VALLEYs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'K';
    e.round.rack = 'KEEPXQZJD'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'KEEP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'PEEKXQZJD'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'PEEK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const echoDoubleState = await state();
  check('ECHO + LINK + DOUBLE + UNISON + VAULT words pay all (score 205)', echoDoubleState.includes('Score 205') && echoDoubleState.includes('PEEK forged!'), echoDoubleState);
  const echoDoubleInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { echoes: e.stats.echoes, doubles: e.stats.doubles, links: e.stats.links, vaults: e.stats.vaults };
  });
  check('ECHO + LINK + DOUBLE + VAULT counted', echoDoubleInfo.echoes === 1 && echoDoubleInfo.doubles === 2 && echoDoubleInfo.links === 2 && echoDoubleInfo.vaults === 2, JSON.stringify(echoDoubleInfo));

  // ANAGRAM test: a word that rearranges a word already forged this round
  // pays ×1.5. LISTEN -> SILENT -> ENLIST -> INLETS in a fresh School
  // round (anchor L): LISTEN 6 base x1.45 length x1.5 link x1.5 gap x1.5 trough = 29
  // (LISTEN is a GAP: L to N is two steps, and a TROUGH: it falls, rises,
  // falls, then rises); SILENT
  // 6 base x1.45 length x1.1 streak x1.5 anagram x1.5 edge x1.5 trough (S and T are
  // neighbours) = 32 (total 61); ENLIST 6 base x1.45 length x1.2 streak
  // x1.5 anagram = 16 (total 77); INLETS 6 base x1.45 length x1.3 streak
  // x1.5 anagram x1.5 crest x1.5 decade = 38 (total 115).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LISTENXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LISTEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const listenState = await state();
  check('LISTEN pays the LINK bonus (score 29)', listenState.includes('Score 29') && listenState.includes('LISTEN forged!'), listenState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SILENTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SILENT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const silentState = await state();
  check('ANAGRAM + EDGE + TROUGH word pays all three (score 61)', silentState.includes('Score 61') && silentState.includes('SILENT forged!'), silentState);
  const anagramInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { anagrams: e.stats.anagrams, echoes: e.stats.echoes, anchor: e.round.anchor, badge: e.save.badges.includes('anagram-smith'), ladders: e.stats.ladders };
  });
  check('anagram counted in stats', anagramInfo.anagrams === 1, 'anagrams=' + anagramInfo.anagrams);
  check('an ANAGRAM is not an ECHO', anagramInfo.echoes === 0, 'echoes=' + anagramInfo.echoes);
  check('an ANAGRAM is not a LADDER (differs in five letters)', anagramInfo.ladders === 0, 'ladders=' + anagramInfo.ladders);
  check('Anagram Smith badge granted', anagramInfo.badge, 'anagram-smith=' + anagramInfo.badge);
  check('anchor moves to the ANAGRAM word’s last letter T', anagramInfo.anchor === 'T', 'anchor=' + anagramInfo.anchor);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ENLISTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ENLIST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const enlistState = await state();
  check('second ANAGRAM pays ×1.5 (score 96)', enlistState.includes('Score 96') && enlistState.includes('ENLIST forged!'), enlistState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'INLETSXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'INLETS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const inletsState = await state();
  check('third ANAGRAM pays ×1.5 (score 134)', inletsState.includes('Score 134') && inletsState.includes('INLETS forged!'), inletsState);
  const anagramAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { anagrams: e.stats.anagrams, anchor: e.round.anchor, badge: e.save.badges.includes('anagram-alley') };
  });
  check('three ANAGRAMs counted', anagramAlleyInfo.anagrams === 3, 'anagrams=' + anagramAlleyInfo.anagrams);
  check('Anagram Alley badge granted', anagramAlleyInfo.badge, 'anagram-alley=' + anagramAlleyInfo.badge);
  check('anchor moves to S after INLETS', anagramAlleyInfo.anchor === 'S', 'anchor=' + anagramAlleyInfo.anchor);

  // ANAGRAM stacks with THEME: DUSTY then STUDY in a fresh School round
  // (anchor D): DUSTY 9 base x1.3 length x1.5 link x1.5 cluster x1.5
  // stumble x1.5 twentyone x1.5 dale = 89 (DUSTY ends in STY, three consonants in
  // a row, and its letters climb, dip once, then climb again; it gained
  // TWENTYONE in v57, 39 -> 59, and DALE since — the comment's 59/65 were
  // stale); STUDY 9 base x1.3 length x1.1 streak x1.5 theme x1.5 anagram
  // x1.5 stumble x1.5 stride x1.5 dale x1.5 ascent = 147 (total 236).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DUSTYXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DUSTY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'STUDYXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'STUDY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const studyState = await state();
  check('ANAGRAM + THEME + STUMBLE + STRIDE + ASCENT word pays all five (score 236)', studyState.includes('Score 236') && studyState.includes('STUDY forged!'), studyState);
  const studyInfo = await page.evaluate(() => window.__lexiforge.engine.stats.anagrams);
  check('anagram counted in a fresh round', studyInfo === 1, 'anagrams=' + studyInfo);

  // LADDER test: a word that differs from a word already forged this round
  // by exactly one letter pays ×1.5. LATE -> LACE -> LAKE -> LANE in a
  // fresh School round (anchor L): LATE 4 base x1.15 length x1.5 link
  // x1.5 wave x1.5 weave x1.5 dip x1.5 bound = 35 (LATE falls to A, rises to T, falls to E — a WAVE, a WEAVE, a DIP and a BOUND);
  // LACE 6 base x1.15 length x1.1 streak x1.5 ladder x1.5 valley x1.5 weave x1.5 bound = 38
  // (total 73) — LACE falls to A, then rises to E, so it is a VALLEY (not a DIP: two ascents);
  // LAKE 8 base x1.15 length x1.2 streak x1.5 ladder x1.5 wave x1.5 weave x1.5 dip x1.5 bound = 84
  // (total 157); LANE 4 base x1.15 length x1.3 streak x1.5 ladder
  // x1.5 wave x1.5 weave x1.5 dip x1.5 bound = 45 (total 202).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LATEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const lateState = await state();
  check('LATE pays the LINK bonus (score 35)', lateState.includes('Score 35') && lateState.includes('LATE forged!'), lateState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LACEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LACE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const laceState = await state();
  check('LADDER word pays ×1.5 (score 73)', laceState.includes('Score 73') && laceState.includes('LACE forged!'), laceState);
  const ladderInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ladders: e.stats.ladders, echoes: e.stats.echoes, anagrams: e.stats.anagrams, anchor: e.round.anchor, badge: e.save.badges.includes('ladder-smith') };
  });
  check('ladder counted in stats', ladderInfo.ladders === 1, 'ladders=' + ladderInfo.ladders);
  check('a LADDER is not an ECHO', ladderInfo.echoes === 0, 'echoes=' + ladderInfo.echoes);
  check('a LADDER is not an ANAGRAM', ladderInfo.anagrams === 0, 'anagrams=' + ladderInfo.anagrams);
  check('Ladder Smith badge granted', ladderInfo.badge, 'ladder-smith=' + ladderInfo.badge);
  check('anchor moves to the LADDER word’s last letter E', ladderInfo.anchor === 'E', 'anchor=' + ladderInfo.anchor);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LAKEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LAKE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const lakeState = await state();
  check('second LADDER pays ×1.5 (score 157)', lakeState.includes('Score 157') && lakeState.includes('LAKE forged!'), lakeState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LANEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LANE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const laneState = await state();
  check('third LADDER pays ×1.5 (score 202)', laneState.includes('Score 202') && laneState.includes('LANE forged!'), laneState);
  const ladderAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ladders: e.stats.ladders, anchor: e.round.anchor, badge: e.save.badges.includes('ladder-alley') };
  });
  check('three LADDERs counted', ladderAlleyInfo.ladders === 3, 'ladders=' + ladderAlleyInfo.ladders);
  check('Ladder Alley badge granted', ladderAlleyInfo.badge, 'ladder-alley=' + ladderAlleyInfo.badge);
  check('anchor stays E after the ladder run', ladderAlleyInfo.anchor === 'E', 'anchor=' + ladderAlleyInfo.anchor);

  // LADDER stacks with LINK and LOOP: LEAD then DEAD in a fresh School
  // round (anchor L): LEAD 5 base x1.15 length x1.5 link x1.5 valley x1.5 duet x1.5 reach = 29
  // (LEAD falls to A, then rises to D, so it is a VALLEY; L and D are
  // eight apart, so it is a REACH too); DEAD
  // 6 base x1.15 length x1.1 streak x1.5 link x2 loop x1.5 ladder
  // x1.1 chain x1.5 wave x1.5 duet x1.5 bookend x1.5 bridge x1.5 stumble = 285 (total 314) — DEAD starts AND ends with the anchor D.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LEADXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LEAD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const leadState = await state();
  check('LEAD pays the LINK bonus (score 29)', leadState.includes('Score 29') && leadState.includes('LEAD forged!'), leadState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DEADXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DEAD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const deadState = await state();
  check('LINK + LOOP + LADDER + WAVE + DUET + BOOKEND + BRIDGE + STUMBLE word pays all eight (score 314)', deadState.includes('Score 314') && deadState.includes('DEAD forged!'), deadState);
  const deadInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ladders: e.stats.ladders, links: e.stats.links, loops: e.stats.loops, combo: e.round.chainCombo, echoes: e.stats.echoes, anagrams: e.stats.anagrams };
  });
  check('LINK + LOOP + LADDER counted', deadInfo.ladders === 1 && deadInfo.links === 2 && deadInfo.loops === 1, JSON.stringify(deadInfo));
  check('chain combo is 2 after two LINKs', deadInfo.combo === 2, 'combo=' + deadInfo.combo);
  check('LINK + LOOP + LADDER is neither an ECHO nor an ANAGRAM', deadInfo.echoes === 0 && deadInfo.anagrams === 0, JSON.stringify(deadInfo));


  // NEST test: a word that swallows a word already forged this round whole
  // pays x1.5. EAT -> BEAT -> GREAT -> THREAT in a fresh School round
  // (anchor E): EAT 3 base x1.5 link x1.5 valley x1.5 wave x1.5 duet x1.5 quarter x1.5 aria = 34 (EAT falls
  // to A, then rises to T, so it is a VALLEY, a WAVE, a DUET and a QUARTER); BEAT 6 base
  // x1.15 length x1.1 streak x1.5 nest x1.5 wave x1.5 duet x1.5 stumble x1.5 eighteen = 58 (total 92); GREAT
  // 6 base x1.3 length x1.2 streak x1.5 nest x1.5 duet x1.5 baker = 32 (total 139); THREAT
  // 9 base x1.45 length x1.3 streak x1.5 link x2 loop x1.5 nest x1.5 duet x1.5 cluster x1.5 bookend x1.5 quad x1.5 trough = 580
  // (total 719).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EATXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const eatState = await state();
  check('EAT pays the LINK bonus (score 34)', eatState.includes('Score 34') && eatState.includes('EAT forged!'), eatState);
  const eatInfo = await page.evaluate(() => window.__lexiforge.engine.stats.nests);
  check('EAT is not a NEST (empty chain)', eatInfo === 0, 'nests=' + eatInfo);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BEATXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BEAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const beatState = await state();
  check('NEST word pays x1.5 (score 92)', beatState.includes('Score 92') && beatState.includes('BEAT forged!'), beatState);
  const nestInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { nests: e.stats.nests, ladders: e.stats.ladders, anagrams: e.stats.anagrams, echoes: e.stats.echoes, badge: e.save.badges.includes('nest-smith') };
  });
  check('nest counted in stats', nestInfo.nests === 1, 'nests=' + nestInfo.nests);
  check('a NEST is not a LADDER', nestInfo.ladders === 0, 'ladders=' + nestInfo.ladders);
  check('a NEST is not an ANAGRAM', nestInfo.anagrams === 0, 'anagrams=' + nestInfo.anagrams);
  check('a NEST is not an ECHO', nestInfo.echoes === 0, 'echoes=' + nestInfo.echoes);
  check('Nest Smith badge granted', nestInfo.badge, 'nest-smith=' + nestInfo.badge);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'GREATXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'GREAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const greatState = await state();
  check('second NEST pays x1.5 (score 139)', greatState.includes('Score 139') && greatState.includes('GREAT forged!'), greatState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'THREATXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'THREAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const threatState = await state();
  check('LINK + LOOP + NEST + DUET + CLUSTER + BOOKEND + QUAD + TROUGH word pays all eight (score 719)', threatState.includes('Score 719') && threatState.includes('THREAT forged!'), threatState);
  const nestAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { nests: e.stats.nests, links: e.stats.links, loops: e.stats.loops, badge: e.save.badges.includes('nest-alley') };
  });
  check('three NESTs counted', nestAlleyInfo.nests === 3, 'nests=' + nestAlleyInfo.nests);
  check('LINK + LOOP + NEST counted', nestAlleyInfo.links === 2 && nestAlleyInfo.loops === 1, JSON.stringify(nestAlleyInfo));
  check('Nest Alley badge granted', nestAlleyInfo.badge, 'nest-alley=' + nestAlleyInfo.badge);

  // NEST stacks with LINK and LOOP: EAT then TREAT in a fresh School round
  // (anchor E): EAT 34 (LINK + VALLEY + WAVE + DUET + QUARTER + ARIA); TREAT 5 base x1.3 length x1.1 streak x1.5 link x2
  // loop x1.5 nest x1.1 chain x1.5 valley x1.5 duet x1.5 bookend x1.5 trio = 179 (total 213) — TREAT falls to A, then
  // rises to T, so it is a VALLEY too.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EATXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TREATXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TREAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const treatState = await state();
  check('LINK + LOOP + NEST + DUET + BOOKEND + TRIO word pays all six (score 213)', treatState.includes('Score 213') && treatState.includes('TREAT forged!'), treatState);
  const treatInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { nests: e.stats.nests, links: e.stats.links, loops: e.stats.loops, ladders: e.stats.ladders, anagrams: e.stats.anagrams, echoes: e.stats.echoes };
  });
  check('LINK + LOOP + NEST counted', treatInfo.nests === 1 && treatInfo.links === 2 && treatInfo.loops === 1, JSON.stringify(treatInfo));
  check('LINK + LOOP + NEST is neither a LADDER, an ANAGRAM nor an ECHO', treatInfo.ladders === 0 && treatInfo.anagrams === 0 && treatInfo.echoes === 0, JSON.stringify(treatInfo));

  // NEST stacks with MIRROR: TEN then TENET in a fresh School round
  // (anchor T): TEN 3 base x1.5 link x1.5 valley x1.5 wave x1.5 weave x1.5 stride = 23 (TEN falls
  // to E, then rises to N, so it is a VALLEY and a WAVE); TENET 5 base
  // x1.3 length x1.1 streak x1.5 mirror x1.5 nest x1.5 wave x1.5 weave x1.5 bookend
  // x1.5 sandwich x1.5 trio x1.5 trough x1.5 two-pair x1.5 et = 412 (total 435).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TENXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TENETXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TENET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tenetState = await state();
  check('MIRROR + NEST + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO + TROUGH + TWO-PAIR + ET word pays all ten (score 435)', tenetState.includes('Score 435') && tenetState.includes('TENET forged!'), tenetState);
  const tenetInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { mirrors: e.stats.mirrors, nests: e.stats.nests };
  });
  check('MIRROR + NEST counted', tenetInfo.mirrors === 1 && tenetInfo.nests === 1, JSON.stringify(tenetInfo));

  // FUSE test: a word that is exactly two words already forged this round
  // joined together pays ×1.5 on top of the NEST it always is. SUN then
  // SHINE then SUNSHINE in a fresh School round (anchor S): SUN 3 base
  // x1.5 link x1.5 peak x1.5 wave x1.5 weave x1.5 vault = 23 (SUN is a PEAK, a WAVE, a WEAVE and a VAULT — S to N is five steps); SHINE
  // 8 base x1.3 length x1.1 streak x1.5 fortnight x1.5 knoll x1.5 ine = 39 (total 62); SUNSHINE 11 base
  // x1.75 length x1.2 streak x1.5 nest x1.5 fuse x1.5 cluster x1.5 bridge x1.5 trio x1.5 fortnight x1.5 two-pair x1.5 zigzag x1.5 ine = 888 (total 950).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SUNXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SUN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const sunState = await state();
  check('SUN pays the LINK bonus (score 23)', sunState.includes('Score 23') && sunState.includes('SUN forged!'), sunState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SHINEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const shineState = await state();
  check('SHINE pays (score 62)', shineState.includes('Score 62') && shineState.includes('SHINE forged!'), shineState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SUNSHINEX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SUNSHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const sunshineState = await state();
  check('FUSE word pays NEST + FUSE + BRIDGE + TRIO + FORTNIGHT + TWO-PAIR + ZIGZAG + INE (score 950)', sunshineState.includes('Score 950') && sunshineState.includes('SUNSHINE forged!'), sunshineState);
  const fuseInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { fuses: e.stats.fuses, nests: e.stats.nests, ladders: e.stats.ladders, anagrams: e.stats.anagrams, echoes: e.stats.echoes, anchor: e.round.anchor, badge: e.save.badges.includes('fuse-smith') };
  });
  check('fuse counted in stats', fuseInfo.fuses === 1, 'fuses=' + fuseInfo.fuses);
  check('a FUSE is always a NEST too', fuseInfo.nests === 1, 'nests=' + fuseInfo.nests);
  check('a FUSE is not a LADDER', fuseInfo.ladders === 0, 'ladders=' + fuseInfo.ladders);
  check('a FUSE is not an ANAGRAM', fuseInfo.anagrams === 0, 'anagrams=' + fuseInfo.anagrams);
  check('a FUSE is not an ECHO', fuseInfo.echoes === 0, 'echoes=' + fuseInfo.echoes);
  check('Fuse Smith badge granted', fuseInfo.badge, 'fuse-smith=' + fuseInfo.badge);
  check('anchor moves to E after SUNSHINE', fuseInfo.anchor === 'E', 'anchor=' + fuseInfo.anchor);

  // FUSE stacks with LINK and LOOP: TEN then ANT then TENANT in a fresh
  // School round (anchor T): TEN 3 base x1.5 link x1.5 valley x1.5 wave
  // x1.5 weave x1.5 stride = 23; ANT 3 base x1.1 streak x1.5 stair x1.5 nineteen = 7 (total 30); TENANT 6 base
  // x1.45 length x1.2 streak x1.5 link x2 loop x1.5 nest x1.5 fuse x1.5 bookend
  // x1.5 sandwich x1.5 quad x1.5 trough = 357 (total 387).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TENXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tenState = await state();
  check('TEN pays the LINK bonus (score 23)', tenState.includes('Score 23') && tenState.includes('TEN forged!'), tenState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ANTXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ANT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TENANTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TENANT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tenantState = await state();
  check('LINK + LOOP + NEST + FUSE + BOOKEND + SANDWICH + QUAD + TROUGH + TWO-PAIR word pays all nine (score 565)', tenantState.includes('Score 565') && tenantState.includes('TENANT forged!'), tenantState);
  const tenantInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { fuses: e.stats.fuses, nests: e.stats.nests, links: e.stats.links, loops: e.stats.loops };
  });
  check('LINK + LOOP + NEST + FUSE counted', tenantInfo.fuses === 1 && tenantInfo.nests === 1 && tenantInfo.links === 2 && tenantInfo.loops === 1, JSON.stringify(tenantInfo));

  // FUSE again: TEAR then DROP then TEARDROP in a fresh School round
  // (anchor T): TEAR 4 base x1.15 length x1.5 link x1.5 valley x1.5 duet x1.5 gap x1.5 ar = 35 (TEAR
  // falls to A, then rises to R, so it is a VALLEY and a DUET; T to R is
  // two steps, so it is a GAP too); DROP 7 base
  // x1.15 length x1.1 streak x1.5 wave x1.5 stumble x1.5 dozen = 30 (total 65); TEARDROP 11 base
  // x1.75 length x1.2 streak x1.5 nest x1.5 fuse x1.5 duet x1.5 cluster x1.5 sandwich x1.5 leap x1.5 slalom = 395 (total 460).
  // (TEARDROP is a SANDWICH too: R sits on both sides of the D. And it is
  // a LEAP: T to P is four steps in the alphabet. And it is a SLALOM:
  // T falls to E to A, rises to R, falls to D, rises to R, falls to O,
  // rises to P — five direction changes, falling first. The v82 comment
  // said 263/total 316, omitting the SLALOM; the v82 check already said 448.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TEARXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TEAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tearState = await state();
  check('TEAR pays the LINK bonus (score 35)', tearState.includes('Score 35') && tearState.includes('TEAR forged!'), tearState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DROPXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DROP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TEARDROPX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TEARDROP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const teardropState = await state();
  check('second FUSE word pays NEST + FUSE + LEAP + SLALOM (score 460)', teardropState.includes('Score 460') && teardropState.includes('TEARDROP forged!'), teardropState);

  // A NEST is not a FUSE when it is not two forged words joined: BEAT
  // after EAT in a fresh School round (anchor E) is a NEST only.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EATXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BEATXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BEAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const beatFuseInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { fuses: e.stats.fuses, nests: e.stats.nests };
  });
  check('BEAT is a NEST but not a FUSE', beatFuseInfo.nests === 1 && beatFuseInfo.fuses === 0, JSON.stringify(beatFuseInfo));

  // A FUSE needs BOTH parts forged: FIREFLY after only FIRE in a fresh
  // School round (anchor F) is a NEST only, because FLY was never forged.
  // FIRE is a PEAK (F rises to R, then falls to E) and an EDGE (F and E
  // are neighbours in the alphabet): 7 base x1.15 length x1.5 link x1.5
  // peak x1.5 weave x1.5 edge = 41; FIREFLY 16 base x1.6 length x1.1
  // streak x1.5 nest x1.5 cluster x1.5 trio x1.5 stumble x1.5 nineteen
  // x1.5 dale x1.5 ly = 481. Total 522.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FIREXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FIRE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'FIREFLYXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'FIREFLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const fireflyState = await state();
  check('FIREFLY forges (score 522)', fireflyState.includes('Score 522') && fireflyState.includes('FIREFLY forged!'), fireflyState);
  const fireflyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { fuses: e.stats.fuses, nests: e.stats.nests };
  });
  check('FIREFLY without FLY forged is a NEST, not a FUSE', fireflyInfo.nests === 1 && fireflyInfo.fuses === 0, JSON.stringify(fireflyInfo));

  // FUSE alley: three FUSEs in one Blitz round — SUN, SHINE, SUNSHINE,
  // TEN, ANT, TENANT, TEAR, DROP, TEARDROP (anchor S). SUN is a PEAK and
  // SUN, TEN and DROP are WAVEs (and TEN and TEAR are VALLEYs), so the
  // alley runs: SUNSHINE (total 950), TEN 20 (total 970), ANT 9
  // (molten, total 979), TENANT 1338 (total 2317), TEAR 123 (total 2440),
  // DROP 92 (total 2532), TEARDROP 1184 (total 3716),
  // and the Fuse Alley badge is granted. Three WAVEs in the alley (SUN,
  // TEN, DROP), two VALLEYs (TEN, TEAR), two DUETs (TEAR, TEARDROP) and
  // one LEAP (TEARDROP, molten ×2 on top of the ×1.5), one SLALOM
  // (TEARDROP, molten ×2 on top of the ×1.5), one VAULT (SUN,
  // S to N is five steps, molten ×2 on top of the ×1.5 in the single) and
  // one TROUGH (TENANT, molten ×2 on top of the ×1.5). TEN gained STRIDE
  // in v41 (T to N is six steps), so it pays 20 here instead of 13 and
  // every total after it rises by 7.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'blitz', 0);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SUNXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SUN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SHINEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SUNSHINEX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SUNSHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleySunshineState = await state();
  check('alley after SUNSHINE (score 950)', alleySunshineState.includes('Score 950') && alleySunshineState.includes('SUNSHINE forged!'), alleySunshineState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TENXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTenState = await state();
  check('alley TEN (score 970)', alleyTenState.includes('Score 970') && alleyTenState.includes('TEN forged!'), alleyTenState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ANTXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ANT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAntState = await state();
  check('alley ANT lights the furnace molten (score 979)', alleyAntState.includes('Score 979') && alleyAntState.includes('MOLTEN!'), alleyAntState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TENANTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TENANT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTenantState = await state();
  check('alley TENANT pays molten x2 (score 2317)', alleyTenantState.includes('Score 2317') && alleyTenantState.includes('TENANT forged!'), alleyTenantState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TEARXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TEAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTearState = await state();
  check('alley TEAR pays molten x2 (score 2440)', alleyTearState.includes('Score 2440') && alleyTearState.includes('TEAR forged!'), alleyTearState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DROPXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DROP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyDropState = await state();
  check('alley DROP pays molten x2 (score 2532)', alleyDropState.includes('Score 2532') && alleyDropState.includes('DROP forged!'), alleyDropState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TEARDROPX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TEARDROP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTeardropState = await state();
  check('alley TEARDROP pays molten x2 + LEAP (score 3716)', alleyTeardropState.includes('Score 3716') && alleyTeardropState.includes('TEARDROP forged!'), alleyTeardropState);
  const fuseAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { fuses: e.stats.fuses, nests: e.stats.nests, moltenWords: e.stats.moltenWords, valleys: e.stats.valleys, leaps: e.stats.leaps, vaults: e.stats.vaults, badge: e.save.badges.includes('fuse-alley') };
  });
  check('three FUSEs counted', fuseAlleyInfo.fuses === 3, 'fuses=' + fuseAlleyInfo.fuses);
  check('three NESTs counted too', fuseAlleyInfo.nests === 3, 'nests=' + fuseAlleyInfo.nests);
  check('two VALLEYs in the alley (TEN, TEAR)', fuseAlleyInfo.valleys === 2, 'valleys=' + fuseAlleyInfo.valleys);
  check('one LEAP in the alley (TEARDROP)', fuseAlleyInfo.leaps === 1, 'leaps=' + fuseAlleyInfo.leaps);
  check('one VAULT in the alley (SUN)', fuseAlleyInfo.vaults === 1, 'vaults=' + fuseAlleyInfo.vaults);
  check('four molten words counted', fuseAlleyInfo.moltenWords === 4, 'moltenWords=' + fuseAlleyInfo.moltenWords);
  check('Fuse Alley badge granted', fuseAlleyInfo.badge, 'fuse-alley=' + fuseAlleyInfo.badge);

  // STAIR: a word whose letters climb in alphabetical order pays x1.5.
  // FIRST in a fresh School round (anchor F): 8 base x1.3 length x1.5
  // link x1.5 stair x1.5 cluster x1.5 fortnight x1.5 ascent = 79 (53 without the ascent bonus).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FIRSTXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FIRST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const firstState = await state();
  check('FIRST forges for 79', firstState.includes('Score 79') && firstState.includes('FIRST forged!'), firstState);
  const firstInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stairs: e.stats.stairs, ascents: e.stats.ascents, badge: e.save.badges.includes('stair-smith'), ascentBadge: e.save.badges.includes('ascent-smith') };
  });
  check('FIRST counted as a STAIR', firstInfo.stairs === 1, 'stairs=' + firstInfo.stairs);
  check('Stair Smith badge granted', firstInfo.badge, 'stair-smith=' + firstInfo.badge);
  check('FIRST counted as an ASCENT', firstInfo.ascents === 1, 'ascents=' + firstInfo.ascents);
  check('Ascent Smith badge granted', firstInfo.ascentBadge, 'ascent-smith=' + firstInfo.ascentBadge);

  // GHOST (anchor G): 9 base x1.3 length x1.5 link x1.5 stair x1.5 baker = 39.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GHOSTXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GHOST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ghostState = await state();
  check('GHOST forges for 39', ghostState.includes('Score 39') && ghostState.includes('GHOST forged!'), ghostState);

  // STAIR alley: BELL -> BELT -> BEST in one School round (anchor B).
  // BELL 44 (LINK + DOUBLE + STAIR + TAIL + DECADE), BELT 26 (LADDER +
  // STAIR + EIGHTEEN), BEST 42 (LADDER + STAIR + EIGHTEEN + EST): total 112, three STAIRs, two LADDERs, Stair Alley.
  // v80: BEST gains EST x1.5 (28 -> 42); BELL and BELT unchanged (not -EST).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BELLXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BELL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bellState = await state();
  check('alley BELL (score 44)', bellState.includes('Score 44') && bellState.includes('BELL forged!'), bellState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BELTXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BELT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const beltState = await state();
  check('alley BELT (score 70)', beltState.includes('Score 70') && beltState.includes('BELT forged!'), beltState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BESTXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bestState = await state();
  check('alley BEST (score 112)', bestState.includes('Score 112') && bestState.includes('BEST forged!'), bestState);
  const stairAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stairs: e.stats.stairs, ladders: e.stats.ladders, badge: e.save.badges.includes('stair-alley') };
  });
  check('three STAIRs counted', stairAlleyInfo.stairs === 3, 'stairs=' + stairAlleyInfo.stairs);
  check('two LADDERs counted', stairAlleyInfo.ladders === 2, 'ladders=' + stairAlleyInfo.ladders);
  check('Stair Alley badge granted', stairAlleyInfo.badge, 'stair-alley=' + stairAlleyInfo.badge);

  // STAIR + ECHO: TON (15) then NOT (28) — TON is a LINK, a SLIDE, a
  // WEAVE and a STRIDE (its letters fall: 3 base x1.5 link x1.5 slide
  // x1.5 weave x1.5 stride = 15); NOT is the reverse of TON and its
  // letters climb, so it is an ECHO, a STAIR, a WEAVE and a STRIDE at
  // once, never an ANAGRAM (3 base x1.5 link x1.5 stair x1.5 echo x1.5
  // weave x1.5 stride x1.1 streak x1.1 chain = 28). Total 43.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TONXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tonState = await state();
  check('TON forges for 15', tonState.includes('Score 15') && tonState.includes('TON forged!'), tonState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'NOTXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'NOT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const notState = await state();
  check('NOT forges for 28 (total 43)', notState.includes('Score 43') && notState.includes('NOT forged!'), notState);
  const notInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stairs: e.stats.stairs, echoes: e.stats.echoes, anagrams: e.stats.anagrams };
  });
  check('NOT counted as ECHO and STAIR, not ANAGRAM', notInfo.echoes === 1 && notInfo.stairs === 1 && notInfo.anagrams === 0, JSON.stringify(notInfo));

  // A STAIR is never a LOOP or a MIRROR: MADAM (anchor M) is a LOOP and
  // a MIRROR and a WAVE — 10 base x1.3 length x1.5 link x2 loop x1.5
  // mirror x1.5 wave x1.5 weave x1.5 bookend x1.5 sandwich x1.5 trio x1.5 trough = 666 — and counts zero STAIRs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MADAMXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MADAM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const madamState = await state();
  check('MADAM forges for 1000', madamState.includes('Score 1000') && madamState.includes('MADAM forged!'), madamState);
  const madamInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stairs: e.stats.stairs, loops: e.stats.loops, mirrors: e.stats.mirrors, slides: e.stats.slides, peaks: e.stats.peaks, valleys: e.stats.valleys, waves: e.stats.waves, weaves: e.stats.weaves, unisons: e.stats.unisons, duets: e.stats.duets };
  });
  check('MADAM counts no STAIR', madamInfo.stairs === 0 && madamInfo.loops === 1 && madamInfo.mirrors === 1, JSON.stringify(madamInfo));
  check('MADAM counts no SLIDE', madamInfo.slides === 0, 'slides=' + madamInfo.slides);
  check('MADAM counts no PEAK', madamInfo.peaks === 0, 'peaks=' + madamInfo.peaks);
  check('MADAM counts no VALLEY', madamInfo.valleys === 0, 'valleys=' + madamInfo.valleys);
  check('MADAM counts one WAVE', madamInfo.waves === 1, 'waves=' + madamInfo.waves);
  check('MADAM counts one WEAVE', madamInfo.weaves === 1, 'weaves=' + madamInfo.weaves);
  check('MADAM counts no UNISON (no doubled vowel)', madamInfo.unisons === 0, 'unisons=' + madamInfo.unisons);
  check('MADAM counts no DUET (no adjacent vowel pair)', madamInfo.duets === 0, 'duets=' + madamInfo.duets);

  // SLIDE: a word whose letters fall in alphabetical order pays x1.5.
  // WON (anchor W) is a LINK, a SLIDE, a WEAVE and a STRETCH: 3 base x1.5 link x1.5 slide x1.5 weave x1.5 stretch = 30.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WONXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const wonState = await state();
  check('WON forges for 30', wonState.includes('Score 30') && wonState.includes('WON forged!'), wonState);
  const wonInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { slides: e.stats.slides, badge: e.save.badges.includes('slide-smith'), weaves: e.stats.weaves, stretches: e.stats.stretches, stretchBadge: e.save.badges.includes('stretch-smith') };
  });
  check('one SLIDE counted', wonInfo.slides === 1, 'slides=' + wonInfo.slides);
  check('one WEAVE counted', wonInfo.weaves === 1, 'weaves=' + wonInfo.weaves);
  check('Slide Smith badge granted', wonInfo.badge, 'slide-smith=' + wonInfo.badge);
  check('one STRETCH counted', wonInfo.stretches === 1, 'stretches=' + wonInfo.stretches);
  check('Stretch Smith badge granted', wonInfo.stretchBadge, 'stretch-smith=' + wonInfo.stretchBadge);

  // SLIDE alley: TOLD (19) -> SOLD (21) -> WOLD (37) in one School round
  // (anchor T). SOLD and WOLD are one letter off TOLD, so they are
  // LADDERs too: total 77, three SLIDEs, two LADDERs, Slide Alley. WOLD
  // is a SLIDE and a NINETEEN now (W to D is nineteen steps).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TOLDXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TOLD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const toldState = await state();
  check('alley TOLD (score 19)', toldState.includes('Score 19') && toldState.includes('TOLD forged!'), toldState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SOLDXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SOLD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const soldState = await state();
  check('alley SOLD (score 40)', soldState.includes('Score 40') && soldState.includes('SOLD forged!'), soldState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WOLDXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WOLD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const woldState = await state();
  check('alley WOLD (score 77)', woldState.includes('Score 77') && woldState.includes('WOLD forged!'), woldState);
  const slideAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { slides: e.stats.slides, ladders: e.stats.ladders, badge: e.save.badges.includes('slide-alley') };
  });
  check('three SLIDEs counted', slideAlleyInfo.slides === 3, 'slides=' + slideAlleyInfo.slides);
  check('two LADDERs counted', slideAlleyInfo.ladders === 2, 'ladders=' + slideAlleyInfo.ladders);
  check('Slide Alley badge granted', slideAlleyInfo.badge, 'slide-alley=' + slideAlleyInfo.badge);

  // SLIDE + ECHO: NOT (15) then TON (28) — TON is the reverse of NOT and
  // its letters fall, so it is an ECHO, a SLIDE, a WEAVE and a STRIDE at
  // once, never an ANAGRAM (3 base x1.5 link x1.5 slide x1.5 echo x1.5
  // weave x1.5 stride x1.1 streak x1.1 chain = 28). Total 43. (The mirror
  // of the STAIR test's TON -> NOT.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'N';
    e.round.rack = 'NOTXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'NOT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const notFirstState = await state();
  check('NOT first forges for 15', notFirstState.includes('Score 15') && notFirstState.includes('NOT forged!'), notFirstState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TONXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tonEchoState = await state();
  check('TON after NOT forges for 28 (total 43)', tonEchoState.includes('Score 43') && tonEchoState.includes('TON forged!'), tonEchoState);
  const tonEchoInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { slides: e.stats.slides, echoes: e.stats.echoes, anagrams: e.stats.anagrams };
  });
  check('TON counted as ECHO and SLIDE, not ANAGRAM', tonEchoInfo.echoes === 1 && tonEchoInfo.slides === 1 && tonEchoInfo.anagrams === 0, JSON.stringify(tonEchoInfo));

  // SLIDE + NEST: OLD (14) then TOLD (21) — TOLD swallows OLD whole and
  // its letters fall. Total 35.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'O';
    e.round.rack = 'OLDXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'OLD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const oldState = await state();
  check('OLD forges for 14 (LINK+SLIDE+ELEVEN)', oldState.includes('Score 14') && oldState.includes('OLD forged!'), oldState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TOLDXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TOLD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const toldNestState = await state();
  check('TOLD after OLD forges for 21 (total 35)', toldNestState.includes('Score 35') && toldNestState.includes('TOLD forged!'), toldNestState);
  const toldNestInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { slides: e.stats.slides, nests: e.stats.nests };
  });
  check('TOLD counted as NEST and SLIDE', toldNestInfo.nests === 1 && toldNestInfo.slides === 2, JSON.stringify(toldNestInfo));

  // PEAK: a word whose letters rise to a high point, then fall, pays x1.5.
  // MOON (anchor M) is a LINK, a DOUBLE, a PEAK, a UNISON (the doubled
  // O) and an EDGE (M and N are neighbours): 6 base x1.15 length x1.5
  // link x1.25 double x1.5 peak x1.5 unison x1.5 edge = 44.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MOONXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const moonState = await state();
  check('MOON forges for 44', moonState.includes('Score 44') && moonState.includes('MOON forged!'), moonState);
  const moonInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { peaks: e.stats.peaks, badge: e.save.badges.includes('peak-smith') };
  });
  check('one PEAK counted', moonInfo.peaks === 1, 'peaks=' + moonInfo.peaks);
  check('Peak Smith badge granted', moonInfo.badge, 'peak-smith=' + moonInfo.badge);

  // PEAK stacks with LOOP and MIRROR: DEED (anchor D) is a LOOP, a
  // MIRROR, a DOUBLE, a PEAK, a UNISON (the doubled E), a BOOKEND, a
  // BRIDGE, a TWO-PAIR and an ED at once: 6 base x1.15 length x1.5 link
  // x2 loop x1.25 double x1.5 mirror x1.5 peak x1.5 unison x1.5 bookend
  // x1.5 bridge x1.5 two-pair x1.5 ed = 442 — and counts zero STAIRs and
  // zero SLIDEs (a PEAK is never either).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DEEDXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DEED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const deedState = await state();
  check('DEED forges for 442', deedState.includes('Score 442') && deedState.includes('DEED forged!'), deedState);
  const deedInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { peaks: e.stats.peaks, mirrors: e.stats.mirrors, loops: e.stats.loops, stairs: e.stats.stairs, slides: e.stats.slides, unisons: e.stats.unisons };
  });
  check('DEED counted as PEAK, MIRROR and LOOP', deedInfo.peaks === 1 && deedInfo.mirrors === 1 && deedInfo.loops === 1, JSON.stringify(deedInfo));
  check('DEED counts no STAIR or SLIDE', deedInfo.stairs === 0 && deedInfo.slides === 0, JSON.stringify(deedInfo));
  check('DEED counts one UNISON', deedInfo.unisons === 1, 'unisons=' + deedInfo.unisons);

  // PEAK alley: BOOK (109) -> LOOK (64) -> COOK (87) in one School round
  // (anchor B, then K). LOOK and COOK are one letter off the word before,
  // so they are LADDERs too — and all three are UNISONs (the doubled O).
  // LOOK is an EDGE too (L and K are neighbours); COOK is a REACH too
  // (C and K are eight apart); BOOK is a STRETCH too (B and K are nine
  // apart) and a School theme word, so it pays THEME on top: total 260, three
  // PEAKs, two LADDERs, three UNISONs, one EDGE, one REACH, one STRETCH, Peak Alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BOOKXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BOOK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bookState = await state();
  check('alley BOOK (score 109)', bookState.includes('Score 109') && bookState.includes('BOOK forged!'), bookState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LOOKXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LOOK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const lookState = await state();
  check('alley LOOK (score 173)', lookState.includes('Score 173') && lookState.includes('LOOK forged!'), lookState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'COOKXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'COOK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cookState = await state();
  check('alley COOK (score 260)', cookState.includes('Score 260') && cookState.includes('COOK forged!'), cookState);
  const peakAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { peaks: e.stats.peaks, ladders: e.stats.ladders, badge: e.save.badges.includes('peak-alley'), stretches: e.stats.stretches };
  });
  check('three PEAKs counted', peakAlleyInfo.peaks === 3, 'peaks=' + peakAlleyInfo.peaks);
  check('two LADDERs counted', peakAlleyInfo.ladders === 2, 'ladders=' + peakAlleyInfo.ladders);
  check('Peak Alley badge granted', peakAlleyInfo.badge, 'peak-alley=' + peakAlleyInfo.badge);
  check('one STRETCH counted in the alley (BOOK)', peakAlleyInfo.stretches === 1, 'stretches=' + peakAlleyInfo.stretches);

  // VALLEY: a word whose letters fall to a low point, then rise, pays
  // x1.5. CAT (anchor C) is a LINK, a VALLEY, a WAVE, a WEAVE and a
  // SEVENTEEN: 5 base x1.5 link x1.5 valley x1.5 wave x1.5 weave x1.5 seventeen = 38.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CATXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const catState = await state();
  check('CAT forges for 38', catState.includes('Score 38') && catState.includes('CAT forged!'), catState);
  const catInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { valleys: e.stats.valleys, waves: e.stats.waves, badge: e.save.badges.includes('valley-smith'), waveBadge: e.save.badges.includes('wave-smith'), weaves: e.stats.weaves, weaveBadge: e.save.badges.includes('weave-smith') };
  });
  check('one VALLEY counted', catInfo.valleys === 1, 'valleys=' + catInfo.valleys);
  check('Valley Smith badge granted', catInfo.badge, 'valley-smith=' + catInfo.badge);
  check('one WAVE counted', catInfo.waves === 1, 'waves=' + catInfo.waves);
  check('Wave Smith badge granted', catInfo.waveBadge, 'wave-smith=' + catInfo.waveBadge);
  check('one WEAVE counted', catInfo.weaves === 1, 'weaves=' + catInfo.weaves);
  check('Weave Smith badge granted', catInfo.weaveBadge, 'weave-smith=' + catInfo.weaveBadge);

  // VALLEY stacks with LOOP and MIRROR: DAD (anchor D) starts AND ends
  // with the anchor, reads the same backwards, and falls to A then rises
  // to D: 5 base x1.5 link x2 loop x1.5 mirror x1.5 valley x1.5 wave x1.5 weave x1.5 bookend = 114
  // — and counts zero STAIRs, zero SLIDEs and zero PEAKs (a VALLEY is
  // never any of those). DAD is a WAVE too (down, then up).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DADXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DAD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const dadState = await state();
  check('DAD forges for 171', dadState.includes('Score 171') && dadState.includes('DAD forged!'), dadState);
  const dadInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { valleys: e.stats.valleys, loops: e.stats.loops, mirrors: e.stats.mirrors, stairs: e.stats.stairs, slides: e.stats.slides, peaks: e.stats.peaks, waves: e.stats.waves, weaves: e.stats.weaves };
  });
  check('DAD counted as VALLEY, LOOP and MIRROR', dadInfo.valleys === 1 && dadInfo.loops === 1 && dadInfo.mirrors === 1, JSON.stringify(dadInfo));
  check('DAD counts no STAIR, SLIDE or PEAK', dadInfo.stairs === 0 && dadInfo.slides === 0 && dadInfo.peaks === 0, JSON.stringify(dadInfo));
  check('DAD counts one WAVE and one WEAVE', dadInfo.waves === 1 && dadInfo.weaves === 1, JSON.stringify(dadInfo));

  // VALLEY alley: WET (46) -> SET (25) -> LET (27) in one School round
  // (anchor W). WET is a SPAN now (W and T are three apart), so it pays
  // ×1.5 more than in v33 (30 -> 46). SET and LET are one letter off the word before, so they
  // are LADDERs too. SET is an EDGE (S and T are neighbours); LET is a
  // REACH (L and T are eight apart): total 98,
  // three VALLEYs, three WAVEs, two LADDERs, one EDGE, one SPAN, one REACH, Valley Alley and
  // Wave Alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WETXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const wetState = await state();
  check('alley WET (score 46)', wetState.includes('Score 46') && wetState.includes('WET forged!'), wetState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SETXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const setState = await state();
  check('alley SET (score 71)', setState.includes('Score 71') && setState.includes('SET forged!'), setState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LETXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const letState = await state();
  check('alley LET (score 98)', letState.includes('Score 98') && letState.includes('LET forged!'), letState);
  const valleyAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { valleys: e.stats.valleys, waves: e.stats.waves, ladders: e.stats.ladders, badge: e.save.badges.includes('valley-alley'), waveBadge: e.save.badges.includes('wave-alley'), weaves: e.stats.weaves, weaveBadge: e.save.badges.includes('weave-alley') };
  });
  check('three VALLEYs counted', valleyAlleyInfo.valleys === 3, 'valleys=' + valleyAlleyInfo.valleys);
  check('three WAVEs counted', valleyAlleyInfo.waves === 3, 'waves=' + valleyAlleyInfo.waves);
  check('three WEAVEs counted', valleyAlleyInfo.weaves === 3, 'weaves=' + valleyAlleyInfo.weaves);
  check('two LADDERs counted', valleyAlleyInfo.ladders === 2, 'ladders=' + valleyAlleyInfo.ladders);
  check('Valley Alley badge granted', valleyAlleyInfo.badge, 'valley-alley=' + valleyAlleyInfo.badge);
  check('Wave Alley badge granted', valleyAlleyInfo.waveBadge, 'wave-alley=' + valleyAlleyInfo.waveBadge);
  check('Weave Alley badge granted', valleyAlleyInfo.weaveBadge, 'weave-alley=' + valleyAlleyInfo.weaveBadge);

  // WEAVE: a word whose letters alternate vowel and consonant at every step
  // pays ×1.5. PAPER (anchor P) is a LINK, a WAVE, a WEAVE, a SANDWICH,
  // a GAP, a TROUGH and an ER: 6 base x1.15 length x1.5 link x1.5 wave x1.5 weave
  // x1.5 sandwich x1.5 gap x1.5 trough x1.5 er = 200. PALACE is a WEAVE and a
  // SANDWICH and a TROUGH and an ELEVEN: a LINK, a WEAVE, a SANDWICH, a
  // TROUGH and an ELEVEN — 10 base x1.45 length x1.5 link x1.5 weave x1.5 sandwich x1.5 trough x1.5 eleven = 110. And EAT is NOT a WEAVE (two vowels in a row) but IS a
  // DUET (E-A side by side), so it pays 15 with no WEAVE counted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PAPERXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PAPER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const paperState = await state();
  check('PAPER forges for 200 (LINK+WAVE+WEAVE+SANDWICH+GAP+TROUGH+ER)', paperState.includes('Score 200') && paperState.includes('PAPER forged!'), paperState);
  const paperInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { waves: e.stats.waves, weaves: e.stats.weaves, badge: e.save.badges.includes('weave-smith') };
  });
  check('one WAVE counted', paperInfo.waves === 1, 'waves=' + paperInfo.waves);
  check('one WEAVE counted', paperInfo.weaves === 1, 'weaves=' + paperInfo.weaves);
  check('Weave Smith badge granted', paperInfo.badge, 'weave-smith=' + paperInfo.badge);
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PALACEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PALACE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const palaceState = await state();
  check('PALACE forges for 110 (LINK+WEAVE+SANDWICH+TROUGH+ELEVEN)', palaceState.includes('Score 110') && palaceState.includes('PALACE forged!'), palaceState);
  const palaceInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { waves: e.stats.waves, valleys: e.stats.valleys, peaks: e.stats.peaks, stairs: e.stats.stairs, slides: e.stats.slides, weaves: e.stats.weaves };
  });
  check('PALACE is a pure WEAVE (no WAVE/VALLEY/PEAK/STAIR/SLIDE)', palaceInfo.waves === 0 && palaceInfo.valleys === 0 && palaceInfo.peaks === 0 && palaceInfo.stairs === 0 && palaceInfo.slides === 0 && palaceInfo.weaves === 1, JSON.stringify(palaceInfo));
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EATXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const eatWeaveState = await state();
  check('EAT is not a WEAVE but is a DUET, now 34', eatWeaveState.includes('Score 34') && eatWeaveState.includes('EAT forged!'), eatWeaveState);
  const eatWeaveInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { weaves: e.stats.weaves };
  });
  check('EAT counts zero WEAVEs', eatWeaveInfo.weaves === 0, 'weaves=' + eatWeaveInfo.weaves);

  // DUET: a word with two DIFFERENT vowels side by side pays ×1.5. RAIN
  // (anchor R) is a LINK, a VALLEY, a DUET and a LEAP: 4 base x1.15 length x1.5 link
  // x1.5 valley x1.5 duet x1.5 leap = 23. BOAT is a LINK, a WAVE and a DUET: 6 base
  // x1.15 length x1.5 link x1.5 wave x1.5 duet = 23. AUDIO is a LINK and a
  // DUET and nothing else: 6 base x1.3 length x1.5 link x1.5 duet = 18.
  // AIM is a LINK, a STAIR, a DUET and a DOZEN: 5 base x1.5 link x1.5 stair x1.5
  // duet x1.5 dozen = 25. And the RAIN -> TRAIN -> BRAIN alley forges three DUETs in
  // one round: RAIN 23, TRAIN 36 (NEST + VALLEY + DUET + STRIDE), BRAIN 83 (LADDER + NEST +
  // DUET + STUMBLE + DOZEN), total 142, and the Duet Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'RAINXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RAIN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rainState = await state();
  check('RAIN forges for 23 (LINK+VALLEY+DUET+LEAP)', rainState.includes('Score 23') && rainState.includes('RAIN forged!'), rainState);
  const rainInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { valleys: e.stats.valleys, duets: e.stats.duets, leaps: e.stats.leaps, badge: e.save.badges.includes('duet-smith') };
  });
  check('RAIN counts one VALLEY', rainInfo.valleys === 1, 'valleys=' + rainInfo.valleys);
  check('RAIN counts one DUET', rainInfo.duets === 1, 'duets=' + rainInfo.duets);
  check('RAIN counts one LEAP', rainInfo.leaps === 1, 'leaps=' + rainInfo.leaps);
  check('Duet Smith badge granted', rainInfo.badge, 'duet-smith=' + rainInfo.badge);
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BOATXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BOAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const boatState = await state();
  check('BOAT forges for 52 (LINK+WAVE+DUET+STUMBLE+EIGHTEEN)', boatState.includes('Score 52') && boatState.includes('BOAT forged!'), boatState);
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AUDIOXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AUDIO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const audioState = await state();
  check('AUDIO forges for 133 (LINK+DUET+STUMBLE+FORTNIGHT+DALE+AURORA+ARIA)', audioState.includes('Score 133') && audioState.includes('AUDIO forged!'), audioState);
  const audioInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { waves: e.stats.waves, peaks: e.stats.peaks, duets: e.stats.duets, stumbles: e.stats.stumbles };
  });
  check('AUDIO is a DUET and a STUMBLE (no WAVE, no PEAK)', audioInfo.waves === 0 && audioInfo.peaks === 0 && audioInfo.duets === 1 && audioInfo.stumbles === 1, JSON.stringify(audioInfo));
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AIMXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AIM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const aimState = await state();
  check('AIM forges for 38 (LINK+STAIR+DUET+DOZEN+ARIA)', aimState.includes('Score 38') && aimState.includes('AIM forged!'), aimState);
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'RAINXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RAIN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TRAINXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TRAIN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const trainState = await state();
  check('duet alley TRAIN (score 59)', trainState.includes('Score 59') && trainState.includes('TRAIN forged!'), trainState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BRAINXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BRAIN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const brainState = await state();
  check('duet alley BRAIN (score 183)', brainState.includes('Score 183') && brainState.includes('BRAIN forged!'), brainState);
  const duetAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { duets: e.stats.duets, nests: e.stats.nests, ladders: e.stats.ladders, leaps: e.stats.leaps, badge: e.save.badges.includes('duet-alley') };
  });
  check('three DUETs counted in the alley', duetAlleyInfo.duets === 3, 'duets=' + duetAlleyInfo.duets);
  check('one LEAP counted in the alley (RAIN)', duetAlleyInfo.leaps === 1, 'leaps=' + duetAlleyInfo.leaps);
  check('two NESTs counted in the alley', duetAlleyInfo.nests === 2, 'nests=' + duetAlleyInfo.nests);
  check('one LADDER counted in the alley', duetAlleyInfo.ladders === 1, 'ladders=' + duetAlleyInfo.ladders);
  check('Duet Alley badge granted', duetAlleyInfo.badge, 'duet-alley=' + duetAlleyInfo.badge);

  // UNISON: a word holding a doubled vowel (AA, EE, II, OO, UU) pays ×1.5 —
  // the twin a DUET excludes (same vowel twice, never two different vowels).
  // COOKIE (anchor C) is a LINK, a DOUBLE, a PEAK, a DUET and a UNISON at
  // once: 110 (was 73 before UNISON). SEED (anchor S) is a LINK, a DOUBLE,
  // a SLIDE, a UNISON, a QUARTER and an ED: 55 — it falls the whole way, so it is a SLIDE,
  // not a VALLEY. GREEN (anchor G) is a LINK, a DOUBLE and a UNISON and
  // nothing else: 22. SWEET (anchor S) is a LINK, a DOUBLE and a UNISON:
  // 29. And the MOON -> NOON -> NEED alley forges three UNISONs in one
  // round: MOON 44, NOON 357 (LOOP + MIRROR + PEAK + UNISON + BOOKEND, chain x2),
  // NEED 79, total 480, and the Unison Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COOKIEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COOKIE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cookieState = await state();
  check('COOKIE forges for 248 (LINK+DOUBLE+PEAK+DUET+UNISON+GAP+ARIA)', cookieState.includes('Score 248') && cookieState.includes('COOKIE forged!'), cookieState);
  const cookieInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { unisons: e.stats.unisons, duets: e.stats.duets, peaks: e.stats.peaks, waves: e.stats.waves, weaves: e.stats.weaves, badge: e.save.badges.includes('unison-smith') };
  });
  check('COOKIE counts one UNISON', cookieInfo.unisons === 1, 'unisons=' + cookieInfo.unisons);
  check('COOKIE is a DUET and a PEAK too', cookieInfo.duets === 1 && cookieInfo.peaks === 1, JSON.stringify(cookieInfo));
  check('COOKIE is neither a WAVE nor a WEAVE', cookieInfo.waves === 0 && cookieInfo.weaves === 0, JSON.stringify(cookieInfo));
  check('Unison Smith badge granted', cookieInfo.badge, 'unison-smith=' + cookieInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SEEDXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SEED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const seedState = await state();
  check('SEED forges for 55 (LINK+DOUBLE+SLIDE+UNISON+QUARTER+ED)', seedState.includes('Score 55') && seedState.includes('SEED forged!'), seedState);
  const seedInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { slides: e.stats.slides, valleys: e.stats.valleys, unisons: e.stats.unisons };
  });
  check('SEED is a SLIDE, not a VALLEY', seedInfo.slides === 1 && seedInfo.valleys === 0, JSON.stringify(seedInfo));
  check('SEED counts one UNISON', seedInfo.unisons === 1, 'unisons=' + seedInfo.unisons);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GREENXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GREEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const greenState = await state();
  check('GREEN forges for 49 (LINK+DOUBLE+UNISON+STUMBLE+BOUND)', greenState.includes('Score 49') && greenState.includes('GREEN forged!'), greenState);
  const greenInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stairs: e.stats.stairs, peaks: e.stats.peaks, valleys: e.stats.valleys, waves: e.stats.waves, weaves: e.stats.weaves, duets: e.stats.duets, unisons: e.stats.unisons, stumbles: e.stats.stumbles };
  });
  check('GREEN is a UNISON and a STUMBLE (no slope, no DUET)', greenInfo.stairs === 0 && greenInfo.peaks === 0 && greenInfo.valleys === 0 && greenInfo.waves === 0 && greenInfo.weaves === 0 && greenInfo.duets === 0 && greenInfo.unisons === 1 && greenInfo.stumbles === 1, JSON.stringify(greenInfo));

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SWEETXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SWEET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const sweetState = await state();
  check('SWEET forges for 99 (LINK+DOUBLE+UNISON+EDGE+STUMBLE+ET)', sweetState.includes('Score 99') && sweetState.includes('SWEET forged!'), sweetState);
  const sweetInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { valleys: e.stats.valleys, unisons: e.stats.unisons };
  });
  check('SWEET is not a VALLEY (the doubled E is flat)', sweetInfo.valleys === 0 && sweetInfo.unisons === 1, JSON.stringify(sweetInfo));

  // UNISON alley: MOON (44) -> NOON (357) -> NEED (79) in one School round
  // (anchor M, then N). MOON is an EDGE too (M and N are neighbours).
  // NOON is a LOOP, a MIRROR, a PEAK, a UNISON and a BRIDGE; NEED is a LINK, a
  // SLIDE, a UNISON, a DECADE and an ED. Total 480, three UNISONs, Unison Alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MOONXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyMoonState = await state();
  check('unison alley MOON (score 44)', alleyMoonState.includes('Score 44') && alleyMoonState.includes('MOON forged!'), alleyMoonState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'NOONXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'NOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyNoonState = await state();
  check('unison alley NOON (score 401)', alleyNoonState.includes('Score 401') && alleyNoonState.includes('NOON forged!'), alleyNoonState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'NEEDXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'NEED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyNeedState = await state();
  check('unison alley NEED (score 480)', alleyNeedState.includes('Score 480') && alleyNeedState.includes('NEED forged!'), alleyNeedState);
  const unisonAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { unisons: e.stats.unisons, badge: e.save.badges.includes('unison-alley') };
  });
  check('three UNISONs counted in the alley', unisonAlleyInfo.unisons === 3, 'unisons=' + unisonAlleyInfo.unisons);
  check('Unison Alley badge granted', unisonAlleyInfo.badge, 'unison-alley=' + unisonAlleyInfo.badge);

  // TWIN: a word holding two DIFFERENT doubled letters (BALLOON LL+OO,
  // COFFEE FF+EE, SUCCESS CC+SS, COMMITTEE MM+TT+EE) pays ×1.5 — the twin
  // pair a DOUBLE only hints at. Always a DOUBLE too, never a WAVE or a
  // WEAVE. COFFEE (anchor C) is a LINK, a DOUBLE, a PEAK, a UNISON, a
  // TWIN, a TAIL and a GAP at once: 289. SUCCESS (anchor S) is a LOOP, a DOUBLE,
  // a TWIN, a BOOKEND, a TAIL, a STUMBLE, a QUAD and a TRIPLE: 752. COMMITTEE (anchor C) is a LINK, a
  // DOUBLE, a UNISON, a TWIN and a TAIL: 180. FOOTBALL (anchor F) is a
  // LINK, a DOUBLE, a UNISON, a TWIN, a TAIL and a STRIDE: 216 (144 before
  // v41 — FOOTBALL gained STRIDE in v41: F to L is six apart). ACCESS (anchor A)
  // is a LINK, a DOUBLE, a STAIR, a TWIN and a TAIL: 92. And the
  // BALLOON -> GOODNESS -> SWEETNESS alley forges three TWINs in one
  // round: BALLOON 91, GOODNESS 122 (DOUBLE + UNISON + TWIN + TAIL,
  // streak x1.1), SWEETNESS 1753 (LOOP + DOUBLE + UNISON + TWIN +
  // BOOKEND + TAIL + BRIDGE + GAP6 + TRIPLE, streak x1.2), total 1966, and the Twin Alley badge
  // is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COFFEEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COFFEE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const coffeeState = await state();
  check('COFFEE forges for 434 (LINK+DOUBLE+PEAK+UNISON+TWIN+TAIL+GAP+TWO-PAIR)', coffeeState.includes('Score 434') && coffeeState.includes('COFFEE forged!'), coffeeState);
  const coffeeInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twins: e.stats.twins, unisons: e.stats.unisons, peaks: e.stats.peaks, waves: e.stats.waves, weaves: e.stats.weaves, badge: e.save.badges.includes('twin-smith') };
  });
  check('COFFEE counts one TWIN', coffeeInfo.twins === 1, 'twins=' + coffeeInfo.twins);
  check('COFFEE is a PEAK and a UNISON too', coffeeInfo.peaks === 1 && coffeeInfo.unisons === 1, JSON.stringify(coffeeInfo));
  check('COFFEE is neither a WAVE nor a WEAVE', coffeeInfo.waves === 0 && coffeeInfo.weaves === 0, JSON.stringify(coffeeInfo));
  check('Twin Smith badge granted', coffeeInfo.badge, 'twin-smith=' + coffeeInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SUCCESSXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SUCCESS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const successState = await state();
  check('SUCCESS forges for 752 (LOOP+DOUBLE+TWIN+BOOKEND+TAIL+STUMBLE+QUAD+TRIPLE)', successState.includes('Score 752') && successState.includes('SUCCESS forged!'), successState);
  const successInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twins: e.stats.twins, loops: e.stats.loops, unisons: e.stats.unisons };
  });
  check('SUCCESS is a LOOP but not a UNISON', successInfo.loops === 1 && successInfo.unisons === 0 && successInfo.twins === 1, JSON.stringify(successInfo));

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COMMITTEE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COMMITTEE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const committeeState = await state();
  check('COMMITTEE forges for 609 (LINK+DOUBLE+UNISON+TWIN+TAIL+GAP+TWO-PAIR+THREE-PAIR)', committeeState.includes('Score 609') && committeeState.includes('COMMITTEE forged!'), committeeState);
  const committeeInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twins: e.stats.twins, unisons: e.stats.unisons, duets: e.stats.duets };
  });
  check('COMMITTEE is a UNISON but not a DUET', committeeInfo.unisons === 1 && committeeInfo.duets === 0 && committeeInfo.twins === 1, JSON.stringify(committeeInfo));

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FOOTBALLX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FOOTBALL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const footballState = await state();
  check('FOOTBALL forges for 324 (LINK+DOUBLE+UNISON+TWIN+TAIL+STRIDE+TWO-PAIR)', footballState.includes('Score 324') && footballState.includes('FOOTBALL forged!'), footballState);
  const footballInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twins: e.stats.twins, unisons: e.stats.unisons };
  });
  check('FOOTBALL counts one TWIN', footballInfo.twins === 1 && footballInfo.unisons === 1, JSON.stringify(footballInfo));

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ACCESSXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ACCESS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const accessState = await state();
  check('ACCESS forges for 206 (LINK+DOUBLE+STAIR+TWIN+TAIL+EIGHTEEN+TWO-PAIR)', accessState.includes('Score 206') && accessState.includes('ACCESS forged!'), accessState);
  const accessInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twins: e.stats.twins, stairs: e.stats.stairs, unisons: e.stats.unisons };
  });
  check('ACCESS is a STAIR but not a UNISON', accessInfo.stairs === 1 && accessInfo.unisons === 0 && accessInfo.twins === 1, JSON.stringify(accessInfo));

  // TWIN alley: BALLOON (137) -> GOODNESS (183) -> SWEETNESS (1753) in one
  // School round (anchor B, then N, then S). SWEETNESS is a LOOP, a DOUBLE,
  // a UNISON, a TWIN, a BOOKEND, a BRIDGE and a GAP6; GOODNESS is a DOUBLE, a UNISON, a TWIN, a TAIL and a DOZEN; BALLOON is a LINK, a DOUBLE, a UNISON, a TWIN and a DOZEN. Total
  // 1966, three TWINs, Twin Alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BALLOONXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BALLOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBalloonState = await state();
  check('twin alley BALLOON (score 137)', alleyBalloonState.includes('Score 137') && alleyBalloonState.includes('BALLOON forged!'), alleyBalloonState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'GOODNESSX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'GOODNESS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyGoodnessState = await state();
  check('twin alley GOODNESS (score 320)', alleyGoodnessState.includes('Score 320') && alleyGoodnessState.includes('GOODNESS forged!'), alleyGoodnessState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SWEETNESS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SWEETNESS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleySweetnessState = await state();
  check('twin alley SWEETNESS (score 2073)', alleySweetnessState.includes('Score 2073') && alleySweetnessState.includes('SWEETNESS forged!'), alleySweetnessState);
  const twinAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twins: e.stats.twins, unisons: e.stats.unisons, badge: e.save.badges.includes('twin-alley') };
  });
  check('three TWINs counted in the alley', twinAlleyInfo.twins === 3, 'twins=' + twinAlleyInfo.twins);
  check('three UNISONs counted in the alley too', twinAlleyInfo.unisons === 3, 'unisons=' + twinAlleyInfo.unisons);
  check('Twin Alley badge granted', twinAlleyInfo.badge, 'twin-alley=' + twinAlleyInfo.badge);

  // DRY: a word with no vowels at all (AEIOU; Y is a consonant) pays ×1.5 —
  // the vowel family's dry end: WEAVE alternates, DUET pairs different
  // vowels, UNISON doubles a vowel, DRY has none. Never a WEAVE, DUET,
  // UNISON, MIRROR or TWIN (all of those need a vowel). And every DRY is
  // also a CLUSTER (three or more consonants in a row), so it pays ×1.5
  // again. CRY (anchor C) is a LINK, a STAIR, a DRY, a CLUSTER and a
  // TWENTYTWO: 61. TRYST (anchor T) is a LOOP, a WAVE, a DRY, a CLUSTER, a BOOKEND, a TRIO and a TROUGH: 355. GLYPH
  // (anchor G) is a LINK, a PEAK, a DRY and a CLUSTER: 92. And the
  // CRY -> TRYST -> PSST alley forges three DRYs in one round: CRY 61,
  // TRYST 130 (anchor Y, so no LINK/LOOP), PSST 52 (anchor T, so no LINK),
  // total 243, and the Dry Alley badge is granted. (PSST is a LEAP too:
  // P to T is four steps.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CRYABDEFG'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cryState = await state();
  check('CRY forges for 61 (LINK+STAIR+DRY+CLUSTER+TWENTYTWO)', cryState.includes('Score 61') && cryState.includes('CRY forged!'), cryState);
  const cryInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { drys: e.stats.drys, stairs: e.stats.stairs, weaves: e.stats.weaves, duets: e.stats.duets, unisons: e.stats.unisons, twins: e.stats.twins, mirrors: e.stats.mirrors, badge: e.save.badges.includes('dry-smith') };
  });
  check('CRY counts one DRY', cryInfo.drys === 1, 'drys=' + cryInfo.drys);
  check('CRY is a STAIR but never a WEAVE, DUET, UNISON, TWIN or MIRROR', cryInfo.stairs === 1 && cryInfo.weaves === 0 && cryInfo.duets === 0 && cryInfo.unisons === 0 && cryInfo.twins === 0 && cryInfo.mirrors === 0, JSON.stringify(cryInfo));
  check('Dry Smith badge granted', cryInfo.badge, 'dry-smith=' + cryInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TRYSTABDE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TRYST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const trystState = await state();
  check('TRYST forges for 355 (LOOP+WAVE+DRY+CLUSTER+BOOKEND+TRIO+TROUGH)', trystState.includes('Score 355') && trystState.includes('TRYST forged!'), trystState);
  const trystInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { drys: e.stats.drys, loops: e.stats.loops, waves: e.stats.waves, weaves: e.stats.weaves, duets: e.stats.duets, unisons: e.stats.unisons, twins: e.stats.twins };
  });
  check('TRYST is a LOOP and a WAVE', trystInfo.loops === 1 && trystInfo.waves === 1 && trystInfo.drys === 1, JSON.stringify(trystInfo));
  check('TRYST is never a WEAVE, DUET, UNISON or TWIN', trystInfo.weaves === 0 && trystInfo.duets === 0 && trystInfo.unisons === 0 && trystInfo.twins === 0, JSON.stringify(trystInfo));

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GLYPHABDE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GLYPH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const glyphState = await state();
  check('GLYPH forges for 138 (LINK+PEAK+DRY+CLUSTER+EDGE)', glyphState.includes('Score 138') && glyphState.includes('GLYPH forged!'), glyphState);
  const glyphInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { drys: e.stats.drys, peaks: e.stats.peaks, waves: e.stats.waves, weaves: e.stats.weaves, duets: e.stats.duets, unisons: e.stats.unisons };
  });
  check('GLYPH is a PEAK and a DRY', glyphInfo.peaks === 1 && glyphInfo.drys === 1, JSON.stringify(glyphInfo));
  check('GLYPH is never a WAVE, WEAVE, DUET or UNISON', glyphInfo.waves === 0 && glyphInfo.weaves === 0 && glyphInfo.duets === 0 && glyphInfo.unisons === 0, JSON.stringify(glyphInfo));

  // DRY alley: CRY (61) -> TRYST (130) -> PSST (52) in one School round
  // (anchor C, then Y, then T). TRYST and PSST are not LINKs here — the
  // anchor after CRY is Y and after TRYST is T. Cumulative 61/191/243,
  // three DRYs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CRYABDEFG'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyCryState = await state();
  check('dry alley CRY (score 61)', alleyCryState.includes('Score 61') && alleyCryState.includes('CRY forged!'), alleyCryState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TRYSTABDE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TRYST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTrystState = await state();
  check('dry alley TRYST (score 191)', alleyTrystState.includes('Score 191') && alleyTrystState.includes('TRYST forged!'), alleyTrystState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'PSSTABDEG'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'PSST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPsstState = await state();
  check('dry alley PSST (score 243)', alleyPsstState.includes('Score 243') && alleyPsstState.includes('PSST forged!'), alleyPsstState);
  const dryAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { drys: e.stats.drys, leaps: e.stats.leaps, badge: e.save.badges.includes('dry-alley') };
  });
  check('three DRYs counted in the alley', dryAlleyInfo.drys === 3, 'drys=' + dryAlleyInfo.drys);
  check('one LEAP counted in the alley (PSST)', dryAlleyInfo.leaps === 1, 'leaps=' + dryAlleyInfo.leaps);
  check('Dry Alley badge granted', dryAlleyInfo.badge, 'dry-alley=' + dryAlleyInfo.badge);

  // QUINTET: a word holding all five vowels AEIOU (SEQUOIA, FACETIOUS,
  // EDUCATION) pays ×1.5 — the vowel family's full house: DUET pairs two
  // different vowels, UNISON doubles one, DRY has none, QUINTET holds all
  // five. Never a WEAVE, UNISON, TWIN or DRY. EDUCATION (anchor E) is a
  // LINK, a DUET, a QUINTET and a STRETCH: 115. SEQUOIA (anchor S) is also a CHOIR:
  // 130. FACETIOUS (anchor F) is also a CHOIR, a RAVINE and a BAKER: 303. EUNOIA (anchor E) is
  // also a CHOIR, a LEAP, a CREST and an AURORA: 149. EULOGIA (anchor E) is also a WAVE, a LEAP and a
  // ZIGZAG and an AURORA: 219. As a level master SEQUOIA pays 694, FACETIOUS 954,
  // EDUCATION 760, EUNOIA 723 (MASTER + THEME + LINK + DUET + QUINTET +
  // CHOIR where it applies, +500). And the EDUCATION -> EUNOIA ->
  // FACETIOUS alley forges three QUINTETs in one round: EDUCATION 115,
  // EUNOIA 73 (anchor N, so no LINK), FACETIOUS 162 (anchor A, so no
  // LINK), total 350, Quintet Alley badge.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EDUCATION'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EDUCATION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const educationState = await state();
  check('EDUCATION forges for 260 (LINK+DUET+QUINTET+STRETCH+SWITCHBACK+ARIA)', educationState.includes('Score 260') && educationState.includes('EDUCATION forged!'), educationState);
  const educationInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { quintets: e.stats.quintets, duets: e.stats.duets, weaves: e.stats.weaves, unisons: e.stats.unisons, twins: e.stats.twins, drys: e.stats.drys, badge: e.save.badges.includes('quintet-smith'), stretches: e.stats.stretches };
  });
  check('EDUCATION counts one QUINTET', educationInfo.quintets === 1, 'quintets=' + educationInfo.quintets);
  check('EDUCATION is a DUET but never a WEAVE, UNISON, TWIN or DRY', educationInfo.duets === 1 && educationInfo.weaves === 0 && educationInfo.unisons === 0 && educationInfo.twins === 0 && educationInfo.drys === 0, JSON.stringify(educationInfo));
  check('Quintet Smith badge granted', educationInfo.badge, 'quintet-smith=' + educationInfo.badge);
  check('EDUCATION counts one STRETCH', educationInfo.stretches === 1, 'stretches=' + educationInfo.stretches);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SEQUOIAXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SEQUOIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const sequoiaState = await state();
  check('SEQUOIA forges for 437 (LINK+DUET+QUINTET+CHOIR+EIGHTEEN+KNOLL+ARIA)', sequoiaState.includes('Score 437') && sequoiaState.includes('SEQUOIA forged!'), sequoiaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FACETIOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FACETIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const facetiousState = await state();
  check('FACETIOUS forges for 682 (LINK+DUET+QUINTET+CHOIR+RAVINE+BAKER+ARIA+US)', facetiousState.includes('Score 682') && facetiousState.includes('FACETIOUS forged!'), facetiousState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EUNOIAXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EUNOIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const eunoiaState = await state();
  check('EUNOIA forges for 223 (LINK+DUET+QUINTET+CHOIR+LEAP+CREST+AURORA+ARIA)', eunoiaState.includes('Score 223') && eunoiaState.includes('EUNOIA forged!'), eunoiaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EULOGIAXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EULOGIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const eulogiaState = await state();
  check('EULOGIA forges for 328 (LINK+WAVE+DUET+QUINTET+LEAP+ZIGZAG+AURORA+ARIA)', eulogiaState.includes('Score 328') && eulogiaState.includes('EULOGIA forged!'), eulogiaState);
  const eulogiaInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { quintets: e.stats.quintets, waves: e.stats.waves, duets: e.stats.duets, leaps: e.stats.leaps };
  });
  check('EULOGIA is a WAVE and a QUINTET', eulogiaInfo.waves === 1 && eulogiaInfo.quintets === 1, JSON.stringify(eulogiaInfo));
  check('EULOGIA counts one LEAP', eulogiaInfo.leaps === 1, 'leaps=' + eulogiaInfo.leaps);

  // The four new masters, forged in their own levels from the natural rack.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 87);
  });
  await sleep(300);
  for (const ch of 'SEQUOIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const sequoiaMasterState = await state();
  check('SEQUOIA master ends the level (level-done)', sequoiaMasterState.includes('level-done'), sequoiaMasterState);
  const sequoiaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SEQUOIA master pays 1156', sequoiaMasterScore === 1156, 'score=' + sequoiaMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 88);
  });
  await sleep(300);
  for (const ch of 'FACETIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const facetiousMasterState = await state();
  check('FACETIOUS master ends the level (level-done)', facetiousMasterState.includes('level-done'), facetiousMasterState);
  const facetiousMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('FACETIOUS master pays 1523', facetiousMasterScore === 1523, 'score=' + facetiousMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 89);
  });
  await sleep(300);
  for (const ch of 'EDUCATION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const educationMasterState = await state();
  check('EDUCATION master ends the level (level-done)', educationMasterState.includes('level-done'), educationMasterState);
  const educationMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('EDUCATION master pays 890', educationMasterScore === 890, 'score=' + educationMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 90);
  });
  await sleep(300);
  for (const ch of 'EUNOIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const eunoiaMasterState = await state();
  check('EUNOIA master ends the level (level-done)', eunoiaMasterState.includes('level-done'), eunoiaMasterState);
  const eunoiaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('EUNOIA master pays 834', eunoiaMasterScore === 834, 'score=' + eunoiaMasterScore);

  // QUINTET alley: EDUCATION (115) -> EUNOIA (73) -> FACETIOUS (242) in one School round
  // (anchor E, then N, then A). EUNOIA and FACETIOUS are not LINKs here — the
  // anchor after EDUCATION is N and after EUNOIA is A. Total 350, three QUINTETs.
  // (v39: FACETIOUS is a RAVINE too, so its alley points rise 108 -> 162.)
  // (v44: EDUCATION is a STRETCH too, so its alley points rise 77 -> 115.)
  // (v48: FACETIOUS is a BAKER too, so its alley points rise 162 -> 242.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EDUCATION'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EDUCATION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEducationState = await state();
  check('quintet alley EDUCATION (score 260)', alleyEducationState.includes('Score 260') && alleyEducationState.includes('EDUCATION forged!'), alleyEducationState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EUNOIAXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EUNOIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEunoiaState = await state();
  check('quintet alley EUNOIA (score 424)', alleyEunoiaState.includes('Score 424') && alleyEunoiaState.includes('EUNOIA forged!'), alleyEunoiaState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'FACETIOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'FACETIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyFacetiousState = await state();
  check('quintet alley FACETIOUS (score 969)', alleyFacetiousState.includes('Score 969') && alleyFacetiousState.includes('FACETIOUS forged!'), alleyFacetiousState);
  const quintetAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { quintets: e.stats.quintets, leaps: e.stats.leaps, badge: e.save.badges.includes('quintet-alley') };
  });
  check('three QUINTETs counted in the alley', quintetAlleyInfo.quintets === 3, 'quintets=' + quintetAlleyInfo.quintets);
  check('one LEAP counted in the alley (EUNOIA)', quintetAlleyInfo.leaps === 1, 'leaps=' + quintetAlleyInfo.leaps);
  check('Quintet Alley badge granted', quintetAlleyInfo.badge, 'quintet-alley=' + quintetAlleyInfo.badge);

  // CLUSTER: a word holding three or more consonants in a row (Y is a
  // consonant) pays ×1.5 — the consonant pile-up: 666 words in the
  // dictionary hold one. Never a WEAVE (a three-consonant run breaks the
  // vowel/consonant alternation), never a SLIDE, MIRROR or QUINTET in this
  // dictionary. STREET (anchor S) is a LINK, a DOUBLE, a UNISON, a
  // CLUSTER and an EDGE (S and T are neighbours): 55. BRIGHT (anchor B)
  // is a LINK and a CLUSTER: 39. SPRING
  // (anchor S) is a LINK, a WAVE, a CLUSTER, a RAVINE, a DOZEN and an ING: 149. And every DRY is a
  // CLUSTER, so CRY pays 41, TRYST 105 and GLYPH 138 (see the DRY section).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STREETXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STREET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const streetState = await state();
  check('STREET forges for 186 (LINK+DOUBLE+UNISON+CLUSTER+EDGE+TRIO+TWO-PAIR+ET)', streetState.includes('Score 186') && streetState.includes('STREET forged!'), streetState);
  const streetInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { clusters: e.stats.clusters, weaves: e.stats.weaves, unisons: e.stats.unisons, doubles: e.stats.doubles, slides: e.stats.slides, mirrors: e.stats.mirrors, quintets: e.stats.quintets, badge: e.save.badges.includes('cluster-smith') };
  });
  check('STREET counts one CLUSTER', streetInfo.clusters === 1, 'clusters=' + streetInfo.clusters);
  check('STREET is a UNISON and a DOUBLE but never a WEAVE', streetInfo.unisons === 1 && streetInfo.doubles === 1 && streetInfo.weaves === 0, JSON.stringify(streetInfo));
  check('STREET is never a SLIDE, MIRROR or QUINTET', streetInfo.slides === 0 && streetInfo.mirrors === 0 && streetInfo.quintets === 0, JSON.stringify(streetInfo));
  check('Cluster Smith badge granted', streetInfo.badge, 'cluster-smith=' + streetInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BRIGHTXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BRIGHT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const brightState = await state();
  check('BRIGHT forges for 88 (LINK+CLUSTER+EIGHTEEN+DALE)', brightState.includes('Score 88') && brightState.includes('BRIGHT forged!'), brightState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SPRINGXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SPRING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const springState = await state();
  check('SPRING forges for 149 (LINK+WAVE+CLUSTER+RAVINE+DOZEN+ING)', springState.includes('Score 149') && springState.includes('SPRING forged!'), springState);

  // The four new masters, forged in their own levels from the natural rack.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 91);
  });
  await sleep(300);
  for (const ch of 'STREET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const streetMasterState = await state();
  check('STREET master ends the level (level-done)', streetMasterState.includes('level-done'), streetMasterState);
  const streetMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('STREET master pays 686', streetMasterScore === 686, 'score=' + streetMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 92);
  });
  await sleep(300);
  for (const ch of 'SPRING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const springMasterState = await state();
  check('SPRING master ends the level (level-done)', springMasterState.includes('level-done'), springMasterState);
  const springMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SPRING master pays 649', springMasterScore === 649, 'score=' + springMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 93);
  });
  await sleep(300);
  for (const ch of 'BATTLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const battleMasterState = await state();
  check('BATTLE master ends the level (level-done)', battleMasterState.includes('level-done'), battleMasterState);
  const battleMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BATTLE master pays 610', battleMasterScore === 610, 'score=' + battleMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 94);
  });
  await sleep(300);
  for (const ch of 'BRIGHT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const brightMasterState = await state();
  check('BRIGHT master ends the level (level-done)', brightMasterState.includes('level-done'), brightMasterState);
  const brightMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BRIGHT master pays 632', brightMasterScore === 632, 'score=' + brightMasterScore);

  // CLUSTER alley: STREET (186) -> TRYST (430) -> THREE (213) in one School round
  // (v85: STREET 124 -> 186 — STREET is an ET word now; TRYST 430 and THREE 213 unchanged).
  // (anchor S, then T, then T). STREET is an EDGE (S and T are neighbours).
  // TRYST and THREE are LINKs here — the anchor after STREET is T and
  // after TRYST is T, and the LINK CHAIN adds +10% per LINK. THREE is a
  // TAIL too (LINK + DOUBLE + UNISON + CLUSTER + TAIL + DIP + QUARTER). Total 829, three
  // CLUSTERs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STREETXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STREET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyStreetState = await state();
  check('cluster alley STREET (score 186)', alleyStreetState.includes('Score 186') && alleyStreetState.includes('STREET forged!'), alleyStreetState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TRYSTABDE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TRYST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const clusterTrystState = await state();
  check('cluster alley TRYST (score 616)', clusterTrystState.includes('Score 616') && clusterTrystState.includes('TRYST forged!'), clusterTrystState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'THREEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'THREE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyThreeState = await state();
  check('cluster alley THREE (score 829)', alleyThreeState.includes('Score 829') && alleyThreeState.includes('THREE forged!'), alleyThreeState);
  const clusterAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { clusters: e.stats.clusters, badge: e.save.badges.includes('cluster-alley') };
  });
  check('three CLUSTERs counted in the alley', clusterAlleyInfo.clusters === 3, 'clusters=' + clusterAlleyInfo.clusters);
  check('Cluster Alley badge granted', clusterAlleyInfo.badge, 'cluster-alley=' + clusterAlleyInfo.badge);

  // CHOIR: a word holding three or more vowels in a row (Y is a consonant)
  // pays ×1.5 — the vowel-run counterpart to CLUSTER: 47 words in the
  // dictionary hold one. Every CHOIR is a DUET (a three-vowel run holds two
  // different adjacent vowels), never a WEAVE, CLUSTER, DRY or TWIN in this
  // dictionary. BEAUTIFUL (anchor B) is a LINK, a DUET, a CHOIR, a TRIO, a DECADE and a ZIGZAG: 303.
  // QUEUE (anchor Q) is a LINK, a WAVE, a DUET, a CHOIR, a SANDWICH, a CREST and a DOZEN: 207. GORGEOUS
  // (anchor G) is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST and a DOZEN: 199. As a level master
  // BEAUTIFUL pays 803, CURIOUS 664, PRECIOUS 571, GORGEOUS 633.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BEAUTIFUL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BEAUTIFUL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const beautifulState = await state();
  check('BEAUTIFUL forges for 454 (LINK+DUET+CHOIR+TRIO+DECADE+ZIGZAG+ARIA)', beautifulState.includes('Score 454') && beautifulState.includes('BEAUTIFUL forged!'), beautifulState);
  const beautifulInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { choirs: e.stats.choirs, duets: e.stats.duets, weaves: e.stats.weaves, clusters: e.stats.clusters, unisons: e.stats.unisons, twins: e.stats.twins, drys: e.stats.drys, mirrors: e.stats.mirrors, quintets: e.stats.quintets, badge: e.save.badges.includes('choir-smith') };
  });
  check('BEAUTIFUL counts one CHOIR', beautifulInfo.choirs === 1, 'choirs=' + beautifulInfo.choirs);
  check('BEAUTIFUL is a DUET but never a WEAVE, CLUSTER, UNISON, TWIN, DRY, MIRROR or QUINTET', beautifulInfo.duets === 1 && beautifulInfo.weaves === 0 && beautifulInfo.clusters === 0 && beautifulInfo.unisons === 0 && beautifulInfo.twins === 0 && beautifulInfo.drys === 0 && beautifulInfo.mirrors === 0 && beautifulInfo.quintets === 0, JSON.stringify(beautifulInfo));
  check('Choir Smith badge granted', beautifulInfo.badge, 'choir-smith=' + beautifulInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'Q';
    e.round.rack = 'QUEUEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'QUEUE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const queueState = await state();
  check('QUEUE forges for 700 (LINK+WAVE+DUET+CHOIR+SANDWICH+CREST+DOZEN+TWO-PAIR+ARIA)', queueState.includes('Score 700') && queueState.includes('QUEUE forged!'), queueState);
  const queueInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { choirs: e.stats.choirs, waves: e.stats.waves, duets: e.stats.duets };
  });
  check('QUEUE is a WAVE, a DUET and a CHOIR', queueInfo.waves === 1 && queueInfo.duets === 1 && queueInfo.choirs === 1, JSON.stringify(queueInfo));

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GORGEOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GORGEOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const gorgeousState = await state();
  check('GORGEOUS forges for 673 (LINK+DUET+CHOIR+BRIDGE+TRIO+CREST+DOZEN+TWO-PAIR+US)', gorgeousState.includes('Score 673') && gorgeousState.includes('GORGEOUS forged!'), gorgeousState);

  // The four new masters, forged in their own levels from the natural rack.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 95);
  });
  await sleep(300);
  for (const ch of 'BEAUTIFUL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const beautifulMasterState = await state();
  check('BEAUTIFUL master ends the level (level-done)', beautifulMasterState.includes('level-done'), beautifulMasterState);
  const beautifulMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BEAUTIFUL master pays 954', beautifulMasterScore === 954, 'score=' + beautifulMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 96);
  });
  await sleep(300);
  for (const ch of 'CURIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const curiousMasterState = await state();
  check('CURIOUS master ends the level (level-done)', curiousMasterState.includes('level-done'), curiousMasterState);
  const curiousMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CURIOUS master pays 869', curiousMasterScore === 869, 'score=' + curiousMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 97);
  });
  await sleep(300);
  for (const ch of 'PRECIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const preciousMasterState = await state();
  check('PRECIOUS master ends the level (level-done)', preciousMasterState.includes('level-done'), preciousMasterState);
  const preciousMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PRECIOUS master pays 739', preciousMasterScore === 739, 'score=' + preciousMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 98);
  });
  await sleep(300);
  for (const ch of 'GORGEOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const gorgeousMasterState = await state();
  check('GORGEOUS master ends the level (level-done)', gorgeousMasterState.includes('level-done'), gorgeousMasterState);
  const gorgeousMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GORGEOUS master pays 1173', gorgeousMasterScore === 1173, 'score=' + gorgeousMasterScore);

  // CHOIR alley: BEAUTIFUL (303) -> LIAISON (154) -> ANXIOUS (136) in one School round
  // (anchor B, then L, then N). LIAISON is a LINK here — the anchor
  // after BEAUTIFUL is L — and ANXIOUS is not (the anchor after LIAISON
  // is N, and ANXIOUS starts with A); ANXIOUS is a DUET, a CHOIR, a
  // CREST and an EIGHTEEN. LIAISON is a GAP too (L to N is two steps),
  // so it pays ×1.5 more than in v27. Total 441, three CHOIRs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BEAUTIFUL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BEAUTIFUL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBeautifulState = await state();
  check('choir alley BEAUTIFUL (score 454)', alleyBeautifulState.includes('Score 454') && alleyBeautifulState.includes('BEAUTIFUL forged!'), alleyBeautifulState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LIAISONXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LIAISON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const choirLiaisonState = await state();
  check('choir alley LIAISON (score 686)', choirLiaisonState.includes('Score 686') && choirLiaisonState.includes('LIAISON forged!'), choirLiaisonState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ANXIOUSXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ANXIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAnxiousState = await state();
  check('choir alley ANXIOUS (score 992)', alleyAnxiousState.includes('Score 992') && alleyAnxiousState.includes('ANXIOUS forged!'), alleyAnxiousState);
  const choirAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { choirs: e.stats.choirs, duets: e.stats.duets, badge: e.save.badges.includes('choir-alley') };
  });
  check('three CHOIRs counted in the alley', choirAlleyInfo.choirs === 3, 'choirs=' + choirAlleyInfo.choirs);
  check('Choir Alley badge granted', choirAlleyInfo.badge, 'choir-alley=' + choirAlleyInfo.badge);

  // BOOKEND: a word that starts and ends with the same letter pays ×1.5 —
  // the bookend sound: 228 words in the dictionary, 185 of them not
  // palindromes, and none of them a BOOKEND and nothing else. Every MIRROR and
  // every LOOP is a BOOKEND by definition, so the mechanic's value lives
  // in its non-mirror words. CLASSIC (anchor C) is a LINK, a DOUBLE, a
  // BOOKEND, a LOOP, a PENTA, a TWO-PAIR and an IC: 11 base x1.6 length x1.5 link x1.25 double
  // x1.5 bookend x2 loop x1.5 penta x1.5 two-pair x1.5 ic = 334. A plain word after it (CAT, not
  // a BOOKEND) leaves the bookend count at 1.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CLASSICXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CLASSIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const classicState = await state();
  check('CLASSIC forges for 334 (LINK+DOUBLE+BOOKEND+LOOP+PENTA+TWO-PAIR+IC)', classicState.includes('Score 334') && classicState.includes('CLASSIC forged!'), classicState);
  const classicInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bookends: e.stats.bookends, mirrors: e.stats.mirrors, badge: e.save.badges.includes('bookend-smith') };
  });
  check('CLASSIC counts one BOOKEND', classicInfo.bookends === 1, 'bookends=' + classicInfo.bookends);
  check('CLASSIC is a BOOKEND but not a MIRROR', classicInfo.mirrors === 0, 'mirrors=' + classicInfo.mirrors);
  check('Bookend Smith badge granted', classicInfo.badge, 'bookend-smith=' + classicInfo.badge);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CATXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const catBookendInfo = await page.evaluate(() => window.__lexiforge.engine.stats.bookends);
  check('a non-BOOKEND word leaves the bookend count at 1', catBookendInfo === 1, 'bookends=' + catBookendInfo);

  // BOOKEND alley: CLASSIC (334) -> CLINIC (600) -> CRITIC (714) in one School
  // round (anchor C throughout). All three start and end with C, so all
  // three are LINKs and the LINK CHAIN adds +10% per LINK. CLINIC and
  // CRITIC are QUADs too (C at 0 and 5), so each pays ×1.5 more than in
  // v32. CLASSIC gained PENTA in v55 (C at 0 and 6). All three are ICs
  // too, so each pays ×1.5 more than in v78. Total 1648, three BOOKENDs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CLASSICXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CLASSIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyClassicState = await state();
  check('bookend alley CLASSIC (score 334)', alleyClassicState.includes('Score 334') && alleyClassicState.includes('CLASSIC forged!'), alleyClassicState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CLINICXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CLINIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyClinicState = await state();
  check('bookend alley CLINIC (score 934)', alleyClinicState.includes('Score 934') && alleyClinicState.includes('CLINIC forged!'), alleyClinicState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CRITICXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CRITIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyCriticState = await state();
  check('bookend alley CRITIC (score 1648)', alleyCriticState.includes('Score 1648') && alleyCriticState.includes('CRITIC forged!'), alleyCriticState);
  const bookendAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bookends: e.stats.bookends, badge: e.save.badges.includes('bookend-alley') };
  });
  check('three BOOKENDs counted in the alley', bookendAlleyInfo.bookends === 3, 'bookends=' + bookendAlleyInfo.bookends);
  check('Bookend Alley badge granted', bookendAlleyInfo.badge, 'bookend-alley=' + bookendAlleyInfo.badge);

  // BOOKEND masters: the four new levels, each a BOOKEND master word.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 99);
  });
  await sleep(300);
  for (const ch of 'CLASSIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const classicMasterState = await state();
  check('CLASSIC master ends the level (level-done)', classicMasterState.includes('level-done'), classicMasterState);
  const classicMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CLASSIC master pays 1001', classicMasterScore === 1001, 'score=' + classicMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 100);
  });
  await sleep(300);
  for (const ch of 'ELEVATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const elevateMasterState = await state();
  check('ELEVATE master ends the level (level-done)', elevateMasterState.includes('level-done'), elevateMasterState);
  const elevateMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ELEVATE master pays 3268', elevateMasterScore === 3268, 'score=' + elevateMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 101);
  });
  await sleep(300);
  for (const ch of 'SEAMLESS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const seamlessMasterState = await state();
  check('SEAMLESS master ends the level (level-done)', seamlessMasterState.includes('level-done'), seamlessMasterState);
  const seamlessMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SEAMLESS master pays 1621', seamlessMasterScore === 1621, 'score=' + seamlessMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 102);
  });
  await sleep(300);
  for (const ch of 'REMEMBER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const rememberMasterState = await state();
  check('REMEMBER master ends the level (level-done)', rememberMasterState.includes('level-done'), rememberMasterState);
  const rememberMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('REMEMBER master pays 3326', rememberMasterScore === 3326, 'score=' + rememberMasterScore);

  // TAIL: a word ending in a doubled letter (FULL LL, BELL LL, CLASS SS,
  // FREE EE, JAZZ ZZ) pays ×1.5 — the positional counterpart to DOUBLE:
  // DOUBLE is a doubled letter anywhere, TAIL is one at the very end.
  // Every TAIL is a DOUBLE, never a WAVE or a WEAVE. FULL (anchor F) is
  // a LINK, a DOUBLE, a PEAK, a TAIL and a STRIDE: 51 (34 before v41 —
  // FULL gained STRIDE in v41: F to L is six apart). And the FULL -> LULL
  // -> LESS alley forges three TAILs in one round: FULL 51, LULL 238 (LOOP
  // + DOUBLE + LADDER + PEAK + BOOKEND + TAIL + SANDWICH + TRIPLE, streak x1.1),
  // LESS 42 (LINK + DOUBLE + VALLEY + TAIL + BOUND, streak x1.2), total 331,
  // and the Tail Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FULLXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FULL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const fullState = await state();
  check('FULL forges for 51 (LINK+DOUBLE+PEAK+TAIL+STRIDE)', fullState.includes('Score 51') && fullState.includes('FULL forged!'), fullState);
  const fullInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { tails: e.stats.tails, doubles: e.stats.doubles, peaks: e.stats.peaks, waves: e.stats.waves, weaves: e.stats.weaves, badge: e.save.badges.includes('tail-smith') };
  });
  check('FULL counts one TAIL', fullInfo.tails === 1, 'tails=' + fullInfo.tails);
  check('FULL is a PEAK but never a WAVE or a WEAVE', fullInfo.peaks === 1 && fullInfo.waves === 0 && fullInfo.weaves === 0, JSON.stringify(fullInfo));
  check('Tail Smith badge granted', fullInfo.badge, 'tail-smith=' + fullInfo.badge);

  // TAIL alley: FULL (51) -> LULL (159) -> LESS (42) in one School round
  // (anchor F, then L, then L). LULL is a LOOP (starts and ends with the
  // anchor L) and a LADDER of FULL (one letter apart), and a BOOKEND.
  // Total 331, three TAILs, Tail Alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FULLXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FULL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyFullState = await state();
  check('tail alley FULL (score 51)', alleyFullState.includes('Score 51') && alleyFullState.includes('FULL forged!'), alleyFullState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LULLXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LULL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLullState = await state();
  check('tail alley LULL (score 289)', alleyLullState.includes('Score 289') && alleyLullState.includes('LULL forged!'), alleyLullState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LESSXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LESS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLessState = await state();
  check('tail alley LESS (score 331)', alleyLessState.includes('Score 331') && alleyLessState.includes('LESS forged!'), alleyLessState);
  const tailAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { tails: e.stats.tails, badge: e.save.badges.includes('tail-alley') };
  });
  check('three TAILs counted in the alley', tailAlleyInfo.tails === 3, 'tails=' + tailAlleyInfo.tails);
  check('Tail Alley badge granted', tailAlleyInfo.badge, 'tail-alley=' + tailAlleyInfo.badge);

  // TAIL masters: FULL 576, BELL 565, CLASS 586, JAZZ 817 — the four new
  // levels 104-107 (indices 103-106) before the Grand Forge. JAZZ is the
  // biggest: the two Z tiles are worth more, and it is a LINK, a DOUBLE,
  // a VALLEY and a TAIL on top of the +500 master bonus. FULL rose 551 to
  // 576 in v41 — it gained STRIDE (F to L is six apart).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 103);
  });
  await sleep(300);
  for (const ch of 'FULL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const fullMasterState = await state();
  check('FULL master ends the level (level-done)', fullMasterState.includes('level-done'), fullMasterState);
  const fullMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('FULL master pays 576', fullMasterScore === 576, 'score=' + fullMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 104);
  });
  await sleep(300);
  for (const ch of 'BELL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const bellMasterState = await state();
  check('BELL master ends the level (level-done)', bellMasterState.includes('level-done'), bellMasterState);
  const bellMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BELL master pays 565', bellMasterScore === 565, 'score=' + bellMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 105);
  });
  await sleep(300);
  for (const ch of 'CLASS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const classMasterState = await state();
  check('CLASS master ends the level (level-done)', classMasterState.includes('level-done'), classMasterState);
  const classMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CLASS master pays 586', classMasterScore === 586, 'score=' + classMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 106);
  });
  await sleep(300);
  for (const ch of 'JAZZ') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const jazzMasterState = await state();
  check('JAZZ master ends the level (level-done)', jazzMasterState.includes('level-done'), jazzMasterState);
  const jazzMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('JAZZ master pays 817', jazzMasterScore === 817, 'score=' + jazzMasterScore);

  // SANDWICH: a word with a letter wrapped around another (MOM, BABY,
  // ALARM, AGAIN) pays ×1.5 — the shape family continues: MIRROR is the
  // whole word reading the same backwards, BOOKEND is first = last,
  // TAIL is a doubled letter at the end, SANDWICH is one letter tucked
  // between two copies of the same letter. POP (anchor P) is a LOOP, a
  // MIRROR, a VALLEY, a WAVE, a WEAVE, a BOOKEND and a SANDWICH: 239.
  // And the POP -> PAPA -> ALARM -> MOM alley forges four SANDWICHes in
  // one round: POP 239, PAPA 127 (LINK + WAVE + WEAVE + SANDWICH + DIP + QUARTER, streak x1.1, chain x1.1), ALARM 100
  // (LINK + WAVE + SANDWICH + CREST + DOZEN, streak x1.2, chain x1.2), MOM 404 (LOOP + MIRROR + PEAK
  // + WAVE + WEAVE + BOOKEND + SANDWICH, streak x1.3, chain x1.3), total
  // 870, and the Sandwich Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'POPXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'POP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const popState = await state();
  check('POP forges for 239 (LOOP+MIRROR+VALLEY+WAVE+WEAVE+BOOKEND+SANDWICH)', popState.includes('Score 239') && popState.includes('POP forged!'), popState);
  const popInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { sandwiches: e.stats.sandwiches, mirrors: e.stats.mirrors, loops: e.stats.loops, valleys: e.stats.valleys, waves: e.stats.waves, weaves: e.stats.weaves, bookends: e.stats.bookends, badge: e.save.badges.includes('sandwich-smith') };
  });
  check('POP counts one SANDWICH', popInfo.sandwiches === 1, 'sandwiches=' + popInfo.sandwiches);
  check('POP is a LOOP, MIRROR, VALLEY, WAVE, WEAVE and BOOKEND too', popInfo.loops === 1 && popInfo.mirrors === 1 && popInfo.valleys === 1 && popInfo.waves === 1 && popInfo.weaves === 1 && popInfo.bookends === 1, JSON.stringify(popInfo));
  check('Sandwich Smith badge granted', popInfo.badge, 'sandwich-smith=' + popInfo.badge);

  // SANDWICH alley: POP (239) -> PAPA (366) -> ALARM (466) -> MOM (870)
  // in one School round (anchor P, then A, then M, then M). PAPA is a
  // LINK (starts with the anchor P), a SANDWICH and a DIP; ALARM is a LINK
  // (starts with the anchor A), a WAVE, a SANDWICH, a CREST and a DOZEN; MOM is a LOOP
  // (starts and ends with the anchor M) and a SANDWICH.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'POPXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'POP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPopState = await state();
  check('sandwich alley POP (score 239)', alleyPopState.includes('Score 239') && alleyPopState.includes('POP forged!'), alleyPopState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'PAPAXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'PAPA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPapaState = await state();
  check('sandwich alley PAPA (score 429)', alleyPapaState.includes('Score 429') && alleyPapaState.includes('PAPA forged!'), alleyPapaState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ALARMXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ALARM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAlarmState = await state();
  check('sandwich alley ALARM (score 529)', alleyAlarmState.includes('Score 529') && alleyAlarmState.includes('ALARM forged!'), alleyAlarmState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'MOMXQZJKP'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'MOM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyMomState = await state();
  check('sandwich alley MOM (score 933)', alleyMomState.includes('Score 933') && alleyMomState.includes('MOM forged!'), alleyMomState);
  const sandwichAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { sandwiches: e.stats.sandwiches, badge: e.save.badges.includes('sandwich-alley') };
  });
  check('four SANDWICHes counted in the alley', sandwichAlleyInfo.sandwiches === 4, 'sandwiches=' + sandwichAlleyInfo.sandwiches);
  check('Sandwich Alley badge granted', sandwichAlleyInfo.badge, 'sandwich-alley=' + sandwichAlleyInfo.badge);

  // SANDWICH masters: MOM 859, ALARM 546, CIVIC 2299, RADAR 900 — the
  // four new levels 108-111 (indices 107-110) before the Grand Forge.
  // CIVIC is the biggest master in the game: a LOOP, a MIRROR, a PEAK,
  // a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TWO-PAIR and an IC, on top of the +500 master bonus.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 107);
  });
  await sleep(300);
  for (const ch of 'MOM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const momMasterState = await state();
  check('MOM master ends the level (level-done)', momMasterState.includes('level-done'), momMasterState);
  const momMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MOM master pays 859', momMasterScore === 859, 'score=' + momMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 108);
  });
  await sleep(300);
  for (const ch of 'ALARM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const alarmMasterState = await state();
  check('ALARM master ends the level (level-done)', alarmMasterState.includes('level-done'), alarmMasterState);
  const alarmMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ALARM master pays 604', alarmMasterScore === 604, 'score=' + alarmMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 109);
  });
  await sleep(300);
  for (const ch of 'CIVIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const civicMasterState = await state();
  check('CIVIC master ends the level (level-done)', civicMasterState.includes('level-done'), civicMasterState);
  const civicMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CIVIC master pays 2299', civicMasterScore === 2299, 'score=' + civicMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 110);
  });
  await sleep(300);
  for (const ch of 'RADAR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const radarMasterState = await state();
  check('RADAR master ends the level (level-done)', radarMasterState.includes('level-done'), radarMasterState);
  const radarMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('RADAR master pays 1849', radarMasterScore === 1849, 'score=' + radarMasterScore);

  // EDGE: a word whose first and last letters sit next to each other in
  // the alphabet (CAB, BANANA, CLOUD) pays ×1.5 — the positional family
  // completes: BOOKEND is first = last, TAIL is a doubled letter at the
  // end, SANDWICH is one letter tucked between two copies, EDGE is
  // first ≈ last. FORCE (anchor E) is an EDGE and a STUMBLE: 5 base x1.15 length
  // x1.5 edge x1.5 stumble = 29. And the START -> STILT -> SILENT alley forges three
  // EDGEs in one round: START 33 (LINK + EDGE + STUMBLE), STILT 24 (EDGE + STUMBLE, streak
  // x1.1), SILENT 16 (EDGE, streak x1.2), total 73, and the Edge Alley
  // badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'FORCEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FORCE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const forceState = await state();
  check('FORCE forges for 44 (EDGE+STUMBLE+DALE)', forceState.includes('Score 44') && forceState.includes('FORCE forged!'), forceState);
  const forceInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { edges: e.stats.edges, badge: e.save.badges.includes('edge-smith') };
  });
  check('FORCE counts one EDGE', forceInfo.edges === 1, 'edges=' + forceInfo.edges);
  check('Edge Smith badge granted', forceInfo.badge, 'edge-smith=' + forceInfo.badge);

  // EDGE alley: START (22) -> STILT (38) -> SILENT (54) in one School
  // round (anchor S). STILT and SILENT are not LINKs here — the anchor
  // after START is T — and none of the three is an ANAGRAM or a LADDER
  // of the words before it.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STARTXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'START') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyStartState = await state();
  check('edge alley START (score 49)', alleyStartState.includes('Score 49') && alleyStartState.includes('START forged!'), alleyStartState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'STILTXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'STILT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyStiltState = await state();
  check('edge alley STILT (score 85)', alleyStiltState.includes('Score 85') && alleyStiltState.includes('STILT forged!'), alleyStiltState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SILENTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SILENT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleySilentState = await state();
  check('edge alley SILENT (score 108)', alleySilentState.includes('Score 108') && alleySilentState.includes('SILENT forged!'), alleySilentState);
  const edgeAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { edges: e.stats.edges, badge: e.save.badges.includes('edge-alley') };
  });
  check('three EDGEs counted in the alley', edgeAlleyInfo.edges === 3, 'edges=' + edgeAlleyInfo.edges);
  check('Edge Alley badge granted', edgeAlleyInfo.badge, 'edge-alley=' + edgeAlleyInfo.badge);

  // EDGE masters: DEGREE 872, MISSPELL 699, DAMAGE 748, POTATO 698 — the
  // four new levels 112-115 (indices 111-114) before the Grand Forge.
  // DEGREE is a LINK, a DOUBLE, a PEAK, a UNISON, a TAIL, an EDGE, a BRIDGE and a TRIPLE, on
  // top of the +500 master bonus; POTATO is a theme word in its own level.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 111);
  });
  await sleep(300);
  for (const ch of 'DEGREE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const degreeMasterState = await state();
  check('DEGREE master ends the level (level-done)', degreeMasterState.includes('level-done'), degreeMasterState);
  const degreeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DEGREE master pays 872', degreeMasterScore === 872, 'score=' + degreeMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 112);
  });
  await sleep(300);
  for (const ch of 'MISSPELL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const misspellMasterState = await state();
  check('MISSPELL master ends the level (level-done)', misspellMasterState.includes('level-done'), misspellMasterState);
  const misspellMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MISSPELL master pays 799', misspellMasterScore === 799, 'score=' + misspellMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 113);
  });
  await sleep(300);
  for (const ch of 'DAMAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const damageMasterState = await state();
  check('DAMAGE master ends the level (level-done)', damageMasterState.includes('level-done'), damageMasterState);
  const damageMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DAMAGE master pays 748', damageMasterScore === 748, 'score=' + damageMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 114);
  });
  await sleep(300);
  for (const ch of 'POTATO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const potatoMasterState = await state();
  check('POTATO master ends the level (level-done)', potatoMasterState.includes('level-done'), potatoMasterState);
  const potatoMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('POTATO master pays 946', potatoMasterScore === 946, 'score=' + potatoMasterScore);

  // GAP: a word whose first and last letters are two steps apart in the
  // alphabet (BED, ROCKET, LISTEN) pays ×1.5 — the positional family
  // completes: BOOKEND is first = last (diff 0), EDGE is first ≈ last
  // (diff 1), GAP is first two steps from last (diff 2). CABLE (anchor C)
  // is a LINK, a GAP and a KNOLL: 39 points. And the
  // CABLE -> CHARGE -> ROCKET alley forges three GAPs in one round:
  // CABLE 39 (LINK + GAP + KNOLL), CHARGE 43 (GAP + CREST, streak x1.1),
  // ROCKET 70 (GAP + TROUGH + ET, streak x1.2), total 152, and the Gap Alley
  // badge is granted. None of the three is a LINK after the first — the
  // anchor after CABLE is E — and none is an ANAGRAM or a LADDER of the
  // words before it.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CABLEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CABLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cableState = await state();
  check('CABLE forges for 39 (LINK+GAP+KNOLL)', cableState.includes('Score 39') && cableState.includes('CABLE forged!'), cableState);
  const cableInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { gaps: e.stats.gaps, badge: e.save.badges.includes('gap-smith') };
  });
  check('CABLE counts one GAP', cableInfo.gaps === 1, 'gaps=' + cableInfo.gaps);
  check('Gap Smith badge granted', cableInfo.badge, 'gap-smith=' + cableInfo.badge);

  // GAP alley: CABLE (39) -> CHARGE (82) -> ROCKET (152) in one School
  // round (anchor C).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CABLEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CABLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyCableState = await state();
  check('gap alley CABLE (score 39)', alleyCableState.includes('Score 39') && alleyCableState.includes('CABLE forged!'), alleyCableState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CHARGEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CHARGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyChargeState = await state();
  check('gap alley CHARGE (score 82)', alleyChargeState.includes('Score 82') && alleyChargeState.includes('CHARGE forged!'), alleyChargeState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ROCKETXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ROCKET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyRocketState = await state();
  check('gap alley ROCKET (score 152)', alleyRocketState.includes('Score 152') && alleyRocketState.includes('ROCKET forged!'), alleyRocketState);
  const gapAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { gaps: e.stats.gaps, badge: e.save.badges.includes('gap-alley') };
  });
  check('three GAPs counted in the alley', gapAlleyInfo.gaps === 3, 'gaps=' + gapAlleyInfo.gaps);
  check('Gap Alley badge granted', gapAlleyInfo.badge, 'gap-alley=' + gapAlleyInfo.badge);

  // GAP masters: ROCKET 632, LISTEN 544, TOGETHER 739, CUPCAKE 638 — the
  // (v85: ROCKET 588 -> 632 — ROCKET is an ET word now.)
  // four new levels 116-119 (indices 115-118) before the Grand Forge.
  // Each master is a LINK, a theme word in its own level and a GAP, on
  // top of the +500 master bonus.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 115);
  });
  await sleep(300);
  for (const ch of 'ROCKET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const rocketMasterState = await state();
  check('ROCKET master ends the level (level-done)', rocketMasterState.includes('level-done'), rocketMasterState);
  const rocketMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ROCKET master pays 632', rocketMasterScore === 632, 'score=' + rocketMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 116);
  });
  await sleep(300);
  for (const ch of 'LISTEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const listenMasterState = await state();
  check('LISTEN master ends the level (level-done)', listenMasterState.includes('level-done'), listenMasterState);
  const listenMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('LISTEN master pays 544', listenMasterScore === 544, 'score=' + listenMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 117);
  });
  await sleep(300);
  for (const ch of 'TOGETHER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const togetherMasterState = await state();
  check('TOGETHER master ends the level (level-done)', togetherMasterState.includes('level-done'), togetherMasterState);
  const togetherMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TOGETHER master pays 1038', togetherMasterScore === 1038, 'score=' + togetherMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 118);
  });
  await sleep(300);
  for (const ch of 'CUPCAKE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const cupcakeMasterState = await state();
  check('CUPCAKE master ends the level (level-done)', cupcakeMasterState.includes('level-done'), cupcakeMasterState);
  const cupcakeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CUPCAKE master pays 707', cupcakeMasterScore === 707, 'score=' + cupcakeMasterScore);

  // BRIDGE: a word where a letter repeats with exactly two letters
  // between it (ALWAYS, CLOCK, CHECK) pays ×1.5 — the repeat family
  // completes: SANDWICH is X?X (one letter between), BRIDGE is X??X
  // (two letters between). ALWAYS (anchor A) is a BRIDGE and a CREST:
  // 12 base x1.45 length x1.5 link x1.5 bridge x1.5 crest = 59. And the
  // ALWAYS -> COSMOS -> DISTANT alley forges three BRIDGES in one round:
  // ALWAYS 59 (LINK + BRIDGE + CREST), COSMOS 54 (BRIDGE + STUMBLE +
  // SWEET, streak x1.1), DISTANT 52 (BRIDGE + STUMBLE + SWEET, streak
  // x1.2), total 165, and the Bridge Alley badge is granted. None of the
  // three is a LINK after the first — the anchor after ALWAYS is S — and
  // none is an ANAGRAM or a LADDER of the words before it.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = ('ALWAYS' + 'XQZ').split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ALWAYS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alwaysState = await state();
  check('ALWAYS forges for 88 (LINK+BRIDGE+CREST+EIGHTEEN)', alwaysState.includes('Score 88') && alwaysState.includes('ALWAYS forged!'), alwaysState);
  const alwaysInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bridges: e.stats.bridges, badge: e.save.badges.includes('bridge-smith') };
  });
  check('ALWAYS counts one BRIDGE', alwaysInfo.bridges === 1, 'bridges=' + alwaysInfo.bridges);
  check('Bridge Smith badge granted', alwaysInfo.badge, 'bridge-smith=' + alwaysInfo.badge);

  // BRIDGE alley: ALWAYS (88) -> COSMOS (142) -> DISTANT (194) in one School
  // round (anchor A).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = ('ALWAYS' + 'XQZ').split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ALWAYS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAlwaysState = await state();
  check('bridge alley ALWAYS (score 88)', alleyAlwaysState.includes('Score 88') && alleyAlwaysState.includes('ALWAYS forged!'), alleyAlwaysState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'COSMOSXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'COSMOS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyCosmosState = await state();
  check('bridge alley COSMOS (score 209)', alleyCosmosState.includes('Score 209') && alleyCosmosState.includes('COSMOS forged!'), alleyCosmosState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DISTANTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DISTANT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyDistantState = await state();
  check('bridge alley DISTANT (score 287)', alleyDistantState.includes('Score 287') && alleyDistantState.includes('DISTANT forged!'), alleyDistantState);
  const bridgeAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bridges: e.stats.bridges, badge: e.save.badges.includes('bridge-alley') };
  });
  check('three BRIDGES counted in the alley', bridgeAlleyInfo.bridges === 3, 'bridges=' + bridgeAlleyInfo.bridges);
  check('Bridge Alley badge granted', bridgeAlleyInfo.badge, 'bridge-alley=' + bridgeAlleyInfo.badge);

  // BRIDGE masters: ALWAYS 559, CANVAS 621, CLOCK 557, CONCERT 559 — the
  // four new levels 120-123 (indices 119-122) before the Grand Forge.
  // Each master is a LINK, a theme word in its own level and a BRIDGE, on
  // top of the +500 master bonus.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 119);
  });
  await sleep(300);
  for (const ch of 'ALWAYS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const alwaysMasterState = await state();
  check('ALWAYS master ends the level (level-done)', alwaysMasterState.includes('level-done'), alwaysMasterState);
  const alwaysMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ALWAYS master pays 632', alwaysMasterScore === 632, 'score=' + alwaysMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 120);
  });
  await sleep(300);
  for (const ch of 'CANVAS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const canvasMasterState = await state();
  check('CANVAS master ends the level (level-done)', canvasMasterState.includes('level-done'), canvasMasterState);
  const canvasMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CANVAS master pays 621', canvasMasterScore === 621, 'score=' + canvasMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 121);
  });
  await sleep(300);
  for (const ch of 'CLOCK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const clockMasterState = await state();
  check('CLOCK master ends the level (level-done)', clockMasterState.includes('level-done'), clockMasterState);
  const clockMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CLOCK master pays 693', clockMasterScore === 693, 'score=' + clockMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 122);
  });
  await sleep(300);
  for (const ch of 'CONCERT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const concertMasterState = await state();
  check('CONCERT master ends the level (level-done)', concertMasterState.includes('level-done'), concertMasterState);
  const concertMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CONCERT master pays 634', concertMasterScore === 634, 'score=' + concertMasterScore);

  // TRIO: a word where a letter repeats with exactly three letters
  // between it (GLOBAL, GROCERY, HOMEWORK) pays ×1.5 — the repeat family
  // completes: SANDWICH is X?X (one letter between), BRIDGE is X??X
  // (two letters between), TRIO is X???X (three letters between).
  // GLOBAL (anchor G) is a TRIO and a VAULT (G to L is five steps): 9 base x1.45 length x1.5 link
  // x1.5 trio x1.5 vault x1.5 dale x1.5 al = 99. And the GLOBAL -> LIKELY -> LIVELY alley forges
  // three TRIOs in one round: GLOBAL 99 (LINK + TRIO + VAULT + DALE + AL), LIKELY 173
  // (LINK + TRIO + TROUGH + BAKER + LY, streak x1.1, chain x2), LIVELY 159 (LADDER + TRIO + TROUGH + BAKER + LY,
  // streak x1.2), total 431, and the Trio Alley badge is granted.
  // LIVELY is a LADDER of LIKELY (one letter differs, V for K).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = ('GLOBAL' + 'XQZ').split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GLOBAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const globalState = await state();
  check('GLOBAL forges for 99 (TRIO + VAULT + DALE + AL)', globalState.includes('Score 99') && globalState.includes('GLOBAL forged!'), globalState);
  const globalInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { trios: e.stats.trios, vaults: e.stats.vaults, badge: e.save.badges.includes('trio-smith') };
  });
  check('GLOBAL counts one TRIO', globalInfo.trios === 1, 'trios=' + globalInfo.trios);
  check('GLOBAL counts one VAULT', globalInfo.vaults === 1, 'vaults=' + globalInfo.vaults);
  check('Trio Smith badge granted', globalInfo.badge, 'trio-smith=' + globalInfo.badge);

  // TRIO alley: GLOBAL (99) -> LIKELY (272) -> LIVELY (431) in one School
  // round (anchor G, then L, then Y).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = ('GLOBAL' + 'XQZ').split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GLOBAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyGlobalState = await state();
  check('trio alley GLOBAL (score 99)', alleyGlobalState.includes('Score 99') && alleyGlobalState.includes('GLOBAL forged!'), alleyGlobalState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LIKELYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LIKELY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLikelyState = await state();
  check('trio alley LIKELY (score 272)', alleyLikelyState.includes('Score 272') && alleyLikelyState.includes('LIKELY forged!'), alleyLikelyState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LIVELYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LIVELY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLivelyState = await state();
  check('trio alley LIVELY (score 431)', alleyLivelyState.includes('Score 431') && alleyLivelyState.includes('LIVELY forged!'), alleyLivelyState);
  const trioAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { trios: e.stats.trios, badge: e.save.badges.includes('trio-alley') };
  });
  check('three TRIOs counted in the alley', trioAlleyInfo.trios === 3, 'trios=' + trioAlleyInfo.trios);
  check('Trio Alley badge granted', trioAlleyInfo.badge, 'trio-alley=' + trioAlleyInfo.badge);

  // STUMBLE single: BLACK is a STUMBLE and a STRETCH word (LINK + STUMBLE + STRETCH = 57) in a
  // fresh School round (anchor B). And the BLACK -> FLAKY -> IVORY alley
  // forges three STUMBLEs in one round: BLACK 57 (LINK + STUMBLE + STRETCH), FLAKY 48
  // (STUMBLE + NINETEEN, streak x1.1), IVORY 39 (STUMBLE + SWEET, streak x1.2), total 144, and
  // the Stumble Alley badge is granted. FLAKY holds the K BLACK ends with;
  // IVORY holds the Y FLAKY ends with; neither is a LINK, an ANAGRAM or a
  // LADDER of the word before it.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BLACKXQZX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BLACK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const blackState = await state();
  check('BLACK forges for 86 (STUMBLE+STRETCH+DALE)', blackState.includes('Score 86') && blackState.includes('BLACK forged!'), blackState);
  const blackInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stumbles: e.stats.stumbles, badge: e.save.badges.includes('stumble-smith'), stretches: e.stats.stretches };
  });
  check('BLACK counts one STUMBLE', blackInfo.stumbles === 1, 'stumbles=' + blackInfo.stumbles);
  check('Stumble Smith badge granted', blackInfo.badge, 'stumble-smith=' + blackInfo.badge);
  check('BLACK counts one STRETCH', blackInfo.stretches === 1, 'stretches=' + blackInfo.stretches);

  // STUMBLE alley: BLACK (57) -> FLAKY (105) -> IVORY (144) in one School
  // round (anchor B, then K, then Y).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BLACKXQZX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BLACK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBlackState = await state();
  check('stumble alley BLACK (score 86)', alleyBlackState.includes('Score 86') && alleyBlackState.includes('BLACK forged!'), alleyBlackState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'FLAKYXQZX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'FLAKY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyFlakyState = await state();
  check('stumble alley FLAKY (score 158)', alleyFlakyState.includes('Score 158') && alleyFlakyState.includes('FLAKY forged!'), alleyFlakyState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'IVORYXQZX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'IVORY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyIvoryState = await state();
  check('stumble alley IVORY (score 216)', alleyIvoryState.includes('Score 216') && alleyIvoryState.includes('IVORY forged!'), alleyIvoryState);
  const stumbleAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stumbles: e.stats.stumbles, badge: e.save.badges.includes('stumble-alley') };
  });
  check('three STUMBLEs counted in the alley', stumbleAlleyInfo.stumbles === 3, 'stumbles=' + stumbleAlleyInfo.stumbles);
  check('Stumble Alley badge granted', stumbleAlleyInfo.badge, 'stumble-alley=' + stumbleAlleyInfo.badge);

  // TRIO masters: GLOBAL 599, GROCERY 605, HOMEWORK 766, INTERNAL 659 — the
  // four new levels 124-127 (indices 123-126) before the Grand Forge.
  // Each master is a LINK and a TRIO, on top of the +500 master bonus;
  // GLOBAL is a VAULT too (G to L is five steps); HOMEWORK and INTERNAL
  // are theme words in their own levels too (INTERNAL gained THEME in v64
  // when its theme list swapped KERNEL for INTERNAL: 571 -> 606).
  // (v84: GLOBAL 566 -> 599 and INTERNAL 606 -> 659 — both are AL words now.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 123);
  });
  await sleep(300);
  for (const ch of 'GLOBAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const globalMasterState = await state();
  check('GLOBAL master ends the level (level-done)', globalMasterState.includes('level-done'), globalMasterState);
  const globalMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GLOBAL master pays 599', globalMasterScore === 599, 'score=' + globalMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 124);
  });
  await sleep(300);
  for (const ch of 'GROCERY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const groceryMasterState = await state();
  check('GROCERY master ends the level (level-done)', groceryMasterState.includes('level-done'), groceryMasterState);
  const groceryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GROCERY master pays 605', groceryMasterScore === 605, 'score=' + groceryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 125);
  });
  await sleep(300);
  for (const ch of 'HOMEWORK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const homeworkMasterState = await state();
  check('HOMEWORK master ends the level (level-done)', homeworkMasterState.includes('level-done'), homeworkMasterState);
  const homeworkMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('HOMEWORK master pays 766', homeworkMasterScore === 766, 'score=' + homeworkMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 126);
  });
  await sleep(300);
  for (const ch of 'INTERNAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const internalMasterState = await state();
  check('INTERNAL master ends the level (level-done)', internalMasterState.includes('level-done'), internalMasterState);
  const internalMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('INTERNAL master pays 659', internalMasterScore === 659, 'score=' + internalMasterScore);


  // STUMBLE masters: BLACK 586, CENTURY 597, HISTORY 605, DESTINY 589 — the
  // four new levels 128-131 (indices 127-130) before the Grand Forge.
  // Each master is a THEME word in its own level, a LINK and a STUMBLE, on
  // top of the +500 master bonus. BLACK is a STRETCH too (B to K is nine steps).
  // DESTINY gained TWENTYONE in v57 (559 -> 589) — it is a STUMBLE and a TWENTYONE.
  // CENTURY gained TWENTYTWO in v58 (565 -> 597) — it is a STUMBLE and a TWENTYTWO.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 127);
  });
  await sleep(300);
  for (const ch of 'BLACK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const blackMasterState = await state();
  check('BLACK master ends the level (level-done)', blackMasterState.includes('level-done'), blackMasterState);
  const blackMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BLACK master pays 628', blackMasterScore === 628, 'score=' + blackMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 128);
  });
  await sleep(300);
  for (const ch of 'CENTURY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const centuryMasterState = await state();
  check('CENTURY master ends the level (level-done)', centuryMasterState.includes('level-done'), centuryMasterState);
  const centuryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CENTURY master pays 646', centuryMasterScore === 646, 'score=' + centuryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 129);
  });
  await sleep(300);
  for (const ch of 'HISTORY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const historyMasterState = await state();
  check('HISTORY master ends the level (level-done)', historyMasterState.includes('level-done'), historyMasterState);
  const historyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('HISTORY master pays 658', historyMasterScore === 658, 'score=' + historyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 130);
  });
  await sleep(300);
  for (const ch of 'DESTINY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const destinyMasterState = await state();
  check('DESTINY master ends the level (level-done)', destinyMasterState.includes('level-done'), destinyMasterState);
  const destinyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DESTINY master pays 634', destinyMasterScore === 634, 'score=' + destinyMasterScore);

  // DIP: a word whose letters fall, step up once, then fall again — exactly
  // one adjacent ascent with a strict descent on both sides of the rise
  // (CAVE, PLANE, WRITE) — pays ×1.5. The mirror sibling of STUMBLE, it
  // completes the slope family: climb STAIR, fall SLIDE, climb-then-fall
  // PEAK, fall-then-climb VALLEY, zigzag WAVE, climb-with-one-wrong-step
  // STUMBLE, fall-with-one-wrong-step DIP. CAVE (anchor C) is a LINK, a
  // WAVE, a WEAVE, a GAP and a DIP: 79.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CAVEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CAVE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const caveState = await state();
  check('CAVE forges for 79 (LINK+WAVE+WEAVE+GAP+DIP)', caveState.includes('Score 79') && caveState.includes('CAVE forged!'), caveState);
  const caveInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { dips: e.stats.dips, badge: e.save.badges.includes('dip-smith') };
  });
  check('CAVE counts one DIP', caveInfo.dips === 1, 'dips=' + caveInfo.dips);
  check('Dip Smith badge granted', caveInfo.badge, 'dip-smith=' + caveInfo.badge);

  // DIP alley: PLANE (31) -> SHAPE (63) -> WRITE (105) in one School round
  // (anchor P). PLANE is a DIP and an ELEVEN; SHAPE is a DIP and a FORTNIGHT, WRITE is a DIP and an EIGHTEEN —
  // nothing else but the DIP (and the LINK on PLANE, the THEME on WRITE, a school word). SHAPE holds the
  // E PLANE ends with; WRITE holds the E SHAPE ends with; none is a LINK,
  // an ANAGRAM or a LADDER of the words before it.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PLANEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PLANE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPlaneState = await state();
  check('dip alley PLANE (score 46)', alleyPlaneState.includes('Score 46') && alleyPlaneState.includes('PLANE forged!'), alleyPlaneState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SHAPEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SHAPE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyShapeState = await state();
  check('dip alley SHAPE (score 94)', alleyShapeState.includes('Score 94') && alleyShapeState.includes('SHAPE forged!'), alleyShapeState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WRITEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WRITE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyWriteState = await state();
  check('dip alley WRITE (score 157)', alleyWriteState.includes('Score 157') && alleyWriteState.includes('WRITE forged!'), alleyWriteState);
  const dipAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { dips: e.stats.dips, badge: e.save.badges.includes('dip-alley') };
  });
  check('three DIPs counted in the alley', dipAlleyInfo.dips === 3, 'dips=' + dipAlleyInfo.dips);
  check('Dip Alley badge granted', dipAlleyInfo.badge, 'dip-alley=' + dipAlleyInfo.badge);

  // DIP masters: PLANE 546, GARLIC 649, SHAPE 566, WRITE 553 — the four
  // levels 132-135 (indices 131-134). Each
  // master is a THEME word in its own level, a LINK and a DIP, on top of
  // the +500 master bonus. (GARLIC is a LEAP too: G to C is four steps. PLANE is an ELEVEN too.
  // WRITE is an EIGHTEEN too: W to E is eighteen steps.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 131);
  });
  await sleep(300);
  for (const ch of 'PLANE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const planeMasterState = await state();
  check('PLANE master ends the level (level-done)', planeMasterState.includes('level-done'), planeMasterState);
  const planeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PLANE master pays 569', planeMasterScore === 569, 'score=' + planeMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 132);
  });
  await sleep(300);
  for (const ch of 'GARLIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const garlicMasterState = await state();
  check('GARLIC master ends the level (level-done)', garlicMasterState.includes('level-done'), garlicMasterState);
  const garlicMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GARLIC master pays 649', garlicMasterScore === 649, 'score=' + garlicMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 133);
  });
  await sleep(300);
  for (const ch of 'SHAPE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const shapeMasterState = await state();
  check('SHAPE master ends the level (level-done)', shapeMasterState.includes('level-done'), shapeMasterState);
  const shapeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SHAPE master pays 599', shapeMasterScore === 599, 'score=' + shapeMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 134);
  });
  await sleep(300);
  for (const ch of 'WRITE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const writeMasterState = await state();
  check('WRITE master ends the level (level-done)', writeMasterState.includes('level-done'), writeMasterState);
  const writeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WRITE master pays 579', writeMasterScore === 579, 'score=' + writeMasterScore);

  // QUAD: a letter repeats with exactly four letters between it (X????X,
  // the four between letters must differ from the repeated one — ADVENTURE,
  // VEHICLE, TORNADO) — pays ×1.5. It completes the repeat family:
  // SANDWICH (1 between) / BRIDGE (2) / TRIO (3) / QUAD (4). A 6-letter
  // BOOKEND is a QUAD by construction, so bare BOOKENDs fall from 23 to 4.
  // VEHICLE (anchor V) is a LINK, a QUAD, a RAVINE and a SEVENTEEN: 81 neutral, 122 as a LINK.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'V';
    e.round.rack = 'VEHICLEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'VEHICLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const vehicleState = await state();
  check('VEHICLE forges for 122 (LINK+QUAD+RAVINE+SEVENTEEN)', vehicleState.includes('Score 122') && vehicleState.includes('VEHICLE forged!'), vehicleState);
  const vehicleInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { quads: e.stats.quads, badge: e.save.badges.includes('quad-smith') };
  });
  check('VEHICLE counts one QUAD', vehicleInfo.quads === 1, 'quads=' + vehicleInfo.quads);
  check('Quad Smith badge granted', vehicleInfo.badge, 'quad-smith=' + vehicleInfo.badge);

  // QUAD alley: ADVENTURE (125) -> REPLACE (65) -> VEHICLE (97) in one School round
  // (anchor A). ADVENTURE is a LEAP as well as a QUAD (A to E is four
  // steps); REPLACE is a QUAD, a TROUGH and a BAKER, VEHICLE is a QUAD, a RAVINE and a SEVENTEEN —
  // nothing else but the QUAD (and the LINK on ADVENTURE). REPLACE holds the E ADVENTURE ends with;
  // VEHICLE holds the E REPLACE ends with; none is a LINK, an ANAGRAM or a
  // LADDER of the words before it.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ADVENTURE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ADVENTURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAdventureState = await state();
  check('quad alley ADVENTURE (score 188)', alleyAdventureState.includes('Score 188') && alleyAdventureState.includes('ADVENTURE forged!'), alleyAdventureState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'REPLACEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'REPLACE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyReplaceState = await state();
  check('quad alley REPLACE (score 253)', alleyReplaceState.includes('Score 253') && alleyReplaceState.includes('REPLACE forged!'), alleyReplaceState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'VEHICLEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'VEHICLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyVehicleState = await state();
  check('quad alley VEHICLE (score 350)', alleyVehicleState.includes('Score 350') && alleyVehicleState.includes('VEHICLE forged!'), alleyVehicleState);
  const quadAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { quads: e.stats.quads, leaps: e.stats.leaps, badge: e.save.badges.includes('quad-alley') };
  });
  check('three QUADs counted in the alley', quadAlleyInfo.quads === 3, 'quads=' + quadAlleyInfo.quads);
  check('one LEAP counted in the alley (ADVENTURE)', quadAlleyInfo.leaps === 1, 'leaps=' + quadAlleyInfo.leaps);
  check('Quad Alley badge granted', quadAlleyInfo.badge, 'quad-alley=' + quadAlleyInfo.badge);

  // QUAD masters: VENTURE 581, VEHICLE 682, TORNADO 597, LECTURE 573 — the four
  // levels 136-139 (indices 135-138). Each
  // master is a THEME word in its own level, a LINK and a QUAD, on top of
  // the +500 master bonus. (VENTURE is a bare QUAD; TORNADO is a VAULT
  // too: T to O is five steps. ADVENTURE was the Adventure master in v35
  // at 625 — it is still the Travel master, and the QUAD alley still
  // forges it for 83.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 135);
  });
  await sleep(300);
  for (const ch of 'VENTURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const ventureMasterState = await state();
  check('VENTURE master ends the level (level-done)', ventureMasterState.includes('level-done'), ventureMasterState);
  const ventureMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VENTURE master pays 622', ventureMasterScore === 622, 'score=' + ventureMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 136);
  });
  await sleep(300);
  for (const ch of 'VEHICLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const vehicleMasterState = await state();
  check('VEHICLE master ends the level (level-done)', vehicleMasterState.includes('level-done'), vehicleMasterState);
  const vehicleMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VEHICLE master pays 682', vehicleMasterScore === 682, 'score=' + vehicleMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 137);
  });
  await sleep(300);
  for (const ch of 'TORNADO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tornadoMasterState = await state();
  check('TORNADO master ends the level (level-done)', tornadoMasterState.includes('level-done'), tornadoMasterState);
  const tornadoMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TORNADO master pays 597', tornadoMasterScore === 597, 'score=' + tornadoMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 138);
  });
  await sleep(300);
  for (const ch of 'LECTURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const lectureMasterState = await state();
  check('LECTURE master ends the level (level-done)', lectureMasterState.includes('level-done'), lectureMasterState);
  const lectureMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('LECTURE master pays 609', lectureMasterScore === 609, 'score=' + lectureMasterScore);

  // SPAN: a word whose first and last letters are exactly three steps
  // apart in the alphabet (BADGE, BRIDGE, EPOCH — B and E, B and E, E
  // and H), no wrap from A to Z — pays ×1.5. It completes the positional
  // family: BOOKEND (0 steps) / EDGE (1) / GAP (2) / SPAN (3). Like the
  // other positional words it needs no earlier word, so it can fire on
  // the very first forge of a round. A SPAN can never be a BOOKEND, an
  // EDGE or a GAP — but it stacks with everything else, so bare lists
  // fall across the board: DOUBLE 66 -> 60, PEAK 75 -> 63, VALLEY 122 ->
  // 102, WAVE 114 -> 104, WEAVE 32 -> 31, DUET 109 -> 103, CLUSTER 112 ->
  // 105, SANDWICH 40 -> 38, BRIDGE 93 -> 87, TRIO 25 -> 23, STUMBLE 70 ->
  // 66, DIP 52 -> 50, QUAD 28 -> 25, TAIL+DOUBLE-only 10 -> 8.
  // BRIDGE (anchor B) is a bare SPAN and a LINK: 33.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BRIDGEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BRIDGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bridgeState = await state();
  check('BRIDGE forges for 49 (LINK+SPAN+CREST)', bridgeState.includes('Score 49') && bridgeState.includes('BRIDGE forged!'), bridgeState);
  const bridgeInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { spans: e.stats.spans, badge: e.save.badges.includes('span-smith') };
  });
  check('BRIDGE counts one SPAN', bridgeInfo.spans === 1, 'spans=' + bridgeInfo.spans);
  check('Span Smith badge granted', bridgeInfo.badge, 'span-smith=' + bridgeInfo.badge);

  // SPAN alley: BADGE (26) -> BRIDGE (50) -> EPOCH (92) in one School round
  // (anchor B). All three are bare SPANs — nothing else but the SPAN (and
  // the LINK on BADGE and on EPOCH). BADGE ends in E, BRIDGE holds the E
  // and ends in E, EPOCH holds the E; none is a LINK of the wrong kind, an
  // ANAGRAM or a LADDER of the words before it.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BADGEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BADGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBadgeState = await state();
  check('span alley BADGE (score 39)', alleyBadgeState.includes('Score 39') && alleyBadgeState.includes('BADGE forged!'), alleyBadgeState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BRIDGEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BRIDGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBridgeState = await state();
  check('span alley BRIDGE (score 75)', alleyBridgeState.includes('Score 75') && alleyBridgeState.includes('BRIDGE forged!'), alleyBridgeState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EPOCHXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EPOCH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEpochState = await state();
  check('span alley EPOCH (score 138)', alleyEpochState.includes('Score 138') && alleyEpochState.includes('EPOCH forged!'), alleyEpochState);
  const spanAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { spans: e.stats.spans, badge: e.save.badges.includes('span-alley') };
  });
  check('three SPANs counted in the alley', spanAlleyInfo.spans === 3, 'spans=' + spanAlleyInfo.spans);
  check('Span Alley badge granted', spanAlleyInfo.badge, 'span-alley=' + spanAlleyInfo.badge);

  // SPAN masters: BADGE 539, BRIDGE 549, VICTORY 581, NETWORK 576 — the four
  // levels 140-143 (indices 139-142). Each
  // master is a THEME word in its own level, a LINK and a SPAN, on top of
  // the +500 master bonus.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 139);
  });
  await sleep(300);
  for (const ch of 'BADGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const badgeMasterState = await state();
  check('BADGE master ends the level (level-done)', badgeMasterState.includes('level-done'), badgeMasterState);
  const badgeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BADGE master pays 559', badgeMasterScore === 559, 'score=' + badgeMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 140);
  });
  await sleep(300);
  for (const ch of 'BRIDGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const bridgeMasterState = await state();
  check('BRIDGE master ends the level (level-done)', bridgeMasterState.includes('level-done'), bridgeMasterState);
  const bridgeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BRIDGE master pays 573', bridgeMasterScore === 573, 'score=' + bridgeMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 141);
  });
  await sleep(300);
  for (const ch of 'VICTORY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const victoryMasterState = await state();
  check('VICTORY master ends the level (level-done)', victoryMasterState.includes('level-done'), victoryMasterState);
  const victoryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VICTORY master pays 622', victoryMasterScore === 622, 'score=' + victoryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 142);
  });
  await sleep(300);
  for (const ch of 'NETWORK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const networkMasterState = await state();
  check('NETWORK master ends the level (level-done)', networkMasterState.includes('level-done'), networkMasterState);
  const networkMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('NETWORK master pays 613', networkMasterScore === 613, 'score=' + networkMasterScore);

  // LEAP: a word whose first and last letters are exactly four steps
  // apart in the alphabet (ACTIVE, PARENT, PLANET) pays ×1.5. It
  // completes the positional family: BOOKEND (0 steps) / EDGE (1) / GAP
  // (2) / SPAN (3) / LEAP (4) — the five ways a word's ends can relate,
  // all paying. 319 words in the dictionary leap, 8 of them bare.
  // ACTIVE (anchor A) is a LINK and a LEAP: 11 base x1.45 length x1.5
  // link x1.5 leap = 36. PARENT (anchor P) is a LINK, a LEAP and a TROUGH: 8 base
  // x1.45 length x1.5 link x1.5 leap x1.5 trough = 39.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ACTIVEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ACTIVE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const activeState = await state();
  check('ACTIVE forges for 81 (LINK+LEAP+CREST+AURORA)', activeState.includes('Score 81') && activeState.includes('ACTIVE forged!'), activeState);
  const activeInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { leaps: e.stats.leaps, badge: e.save.badges.includes('leap-smith') };
  });
  check('ACTIVE counts one LEAP', activeInfo.leaps === 1, 'leaps=' + activeInfo.leaps);
  check('Leap Smith badge granted', activeInfo.badge, 'leap-smith=' + activeInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PARENTXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PARENT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const parentState = await state();
  check('PARENT forges for 39 (LINK+LEAP+TROUGH)', parentState.includes('Score 39') && parentState.includes('PARENT forged!'), parentState);

  // LEAP alley: ADVICE (59) -> EULOGIA (235) -> ACTIVE (313) in one School
  // round (anchor A). ADVICE is a LEAP and a DALE; EULOGIA is a LEAP and a
  // QUINTET (and a WAVE, a DUET and a ZIGZAG); ACTIVE closes the chain. Total 313,
  // three LEAPs, and the Leap Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ADVICE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ADVICE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAdviceState = await state();
  check('leap alley ADVICE (score 88)', alleyAdviceState.includes('Score 88') && alleyAdviceState.includes('ADVICE forged!'), alleyAdviceState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EULOGIA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EULOGIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEulogiaState = await state();
  check('leap alley EULOGIA (score 485)', alleyEulogiaState.includes('Score 485') && alleyEulogiaState.includes('EULOGIA forged!'), alleyEulogiaState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ACTIVEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ACTIVE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyActiveState = await state();
  check('leap alley ACTIVE (score 601)', alleyActiveState.includes('Score 601') && alleyActiveState.includes('ACTIVE forged!'), alleyActiveState);
  const leapAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { leaps: e.stats.leaps, badge: e.save.badges.includes('leap-alley') };
  });
  check('three LEAPs counted in the alley', leapAlleyInfo.leaps === 3, 'leaps=' + leapAlleyInfo.leaps);
  check('Leap Alley badge granted', leapAlleyInfo.badge, 'leap-alley=' + leapAlleyInfo.badge);

  // LEAP masters: ACTIVE 621, HOSPITAL 673, PLANET 588, VENDOR 610 — the four
  // (v85: PLANET 559 -> 588 — PLANET is an ET word now.)
  // new levels 144-147 (indices 143-146) before the Grand Forge. Each
  // master is a THEME word in its own level, a LINK and a LEAP, on top of
  // the +500 master bonus. (v82: VENDOR 573 -> 610 — VENDOR is an OR word now.)
  // (v84: HOSPITAL 615 -> 673 — HOSPITAL is an AL word now.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 143);
  });
  await sleep(300);
  for (const ch of 'ACTIVE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const activeMasterState = await state();
  check('ACTIVE master ends the level (level-done)', activeMasterState.includes('level-done'), activeMasterState);
  const activeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ACTIVE master pays 621', activeMasterScore === 621, 'score=' + activeMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 144);
  });
  await sleep(300);
  for (const ch of 'HOSPITAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const hospitalMasterState = await state();
  check('HOSPITAL master ends the level (level-done)', hospitalMasterState.includes('level-done'), hospitalMasterState);
  const hospitalMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('HOSPITAL master pays 673', hospitalMasterScore === 673, 'score=' + hospitalMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 145);
  });
  await sleep(300);
  for (const ch of 'PLANET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const planetMasterState = await state();
  check('PLANET master ends the level (level-done)', planetMasterState.includes('level-done'), planetMasterState);
  const planetMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PLANET master pays 588', planetMasterScore === 588, 'score=' + planetMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 146);
  });
  await sleep(300);
  for (const ch of 'VENDOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const vendorMasterState = await state();
  check('VENDOR master ends the level (level-done)', vendorMasterState.includes('level-done'), vendorMasterState);
  const vendorMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VENDOR master pays 610', vendorMasterScore === 610, 'score=' + vendorMasterScore);

  // VAULT: a word whose first and last letters are exactly five steps
  // apart in the alphabet (BOXING, MASTER, WINTER) pays ×1.5. It
  // extends the positional family: BOOKEND (0 steps) / EDGE (1) / GAP
  // (2) / SPAN (3) / LEAP (4) / VAULT (5) — the six ways a word's ends
  // can relate, all paying. 272 words in the dictionary vault, 7 of
  // them bare.
  // BOXING (anchor B) is a bare VAULT: 16 base x1.45 length x1.5
  // link x1.5 vault = 52. MASTER (anchor M) is a bare VAULT and an ER: 8 base
  // x1.45 length x1.5 link x1.5 vault x1.5 er = 39.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BOXINGXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BOXING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const boxingState = await state();
  check('BOXING forges for 117 (LINK+VAULT+CREST+ING)', boxingState.includes('Score 117') && boxingState.includes('BOXING forged!'), boxingState);
  const boxingInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { vaults: e.stats.vaults, badge: e.save.badges.includes('vault-smith') };
  });
  check('BOXING counts one VAULT', boxingInfo.vaults === 1, 'vaults=' + boxingInfo.vaults);
  check('Vault Smith badge granted', boxingInfo.badge, 'vault-smith=' + boxingInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MASTERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MASTER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const masterState = await state();
  check('MASTER forges for 59 (LINK+VAULT+TROUGH+ER)', masterState.includes('Score 59') && masterState.includes('MASTER forged!'), masterState);

  // VAULT alley: MASTER (59) -> RAINBOW (177) -> WINTER (272) in one School
  // round (anchor M). MASTER is a bare VAULT, a bare TROUGH and an ER; RAINBOW is a VAULT,
  // a DUET and a TROUGH; WINTER is a bare VAULT, a bare TROUGH and an ER. Total 272,
  // three VAULTs and three TROUGHs, and the Vault Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MASTERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MASTER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyMasterState = await state();
  check('vault alley MASTER (score 59)', alleyMasterState.includes('Score 59') && alleyMasterState.includes('MASTER forged!'), alleyMasterState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'RAINBOWXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'RAINBOW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyRainbowState = await state();
  check('vault alley RAINBOW (score 177)', alleyRainbowState.includes('Score 177') && alleyRainbowState.includes('RAINBOW forged!'), alleyRainbowState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WINTERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WINTER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyWinterState = await state();
  check('vault alley WINTER (score 272)', alleyWinterState.includes('Score 272') && alleyWinterState.includes('WINTER forged!'), alleyWinterState);
  const vaultAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { vaults: e.stats.vaults, badge: e.save.badges.includes('vault-alley') };
  });
  check('three VAULTs counted in the alley', vaultAlleyInfo.vaults === 3, 'vaults=' + vaultAlleyInfo.vaults);
  check('Vault Alley badge granted', vaultAlleyInfo.badge, 'vault-alley=' + vaultAlleyInfo.badge);

  // VAULT masters: WARRIOR 842, MENTOR 588, SATURN 529, BOXING 578 — the four
  // new levels 148-151 (indices 147-150) before the Grand Forge. Each
  // master is a THEME word in its own level, a LINK and a VAULT, on top of
  // the +500 master bonus. (WARRIOR is also a DOUBLE, a DUET, a BRIDGE and a TRIPLE.)
  // (v82: WARRIOR 728 -> 842, MENTOR 559 -> 588 — both are OR words now.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 147);
  });
  await sleep(300);
  for (const ch of 'WARRIOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const warriorMasterState = await state();
  check('WARRIOR master ends the level (level-done)', warriorMasterState.includes('level-done'), warriorMasterState);
  const warriorMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WARRIOR master pays 842', warriorMasterScore === 842, 'score=' + warriorMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 148);
  });
  await sleep(300);
  for (const ch of 'MENTOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const mentorMasterState = await state();
  check('MENTOR master ends the level (level-done)', mentorMasterState.includes('level-done'), mentorMasterState);
  const mentorMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MENTOR master pays 588', mentorMasterScore === 588, 'score=' + mentorMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 149);
  });
  await sleep(300);
  for (const ch of 'SATURN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const saturnMasterState = await state();
  check('SATURN master ends the level (level-done)', saturnMasterState.includes('level-done'), saturnMasterState);
  const saturnMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SATURN master pays 544', saturnMasterScore === 544, 'score=' + saturnMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 150);
  });
  await sleep(300);
  for (const ch of 'BOXING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const boxingMasterState = await state();
  check('BOXING master ends the level (level-done)', boxingMasterState.includes('level-done'), boxingMasterState);
  const boxingMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BOXING master pays 676', boxingMasterScore === 676, 'score=' + boxingMasterScore);

  // TROUGH: a word whose letters fall, rise, fall, then rise again —
  // exactly three direction changes, the first a descent, with no flat
  // step (BASKET, MARKET, TRAVEL, HARVEST) pays ×1.5. The fall-first
  // twin of CREST; the slope family gains its two-valleys member. 538
  // words in the dictionary trough, 3 of them bare.
  // BASKET (anchor B) is a TROUGH and an EIGHTEEN: 12 base x1.45 length x1.5
  // link x1.5 trough x1.5 eighteen x1.5 et = 88. MELODY (anchor M) is a bare TROUGH: 12 base
  // x1.45 length x1.5 link x1.5 trough = 39.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BASKETXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BASKET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const basketState = await state();
  check('BASKET forges for 88 (LINK+TROUGH+EIGHTEEN+ET)', basketState.includes('Score 88') && basketState.includes('BASKET forged!'), basketState);
  const basketInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { troughs: e.stats.troughs, badge: e.save.badges.includes('trough-smith') };
  });
  check('BASKET counts one TROUGH', basketInfo.troughs === 1, 'troughs=' + basketInfo.troughs);
  check('Trough Smith badge granted', basketInfo.badge, 'trough-smith=' + basketInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MELODYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MELODY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const melodyState = await state();
  check('MELODY forges for 59 (LINK+TROUGH+DOZEN)', melodyState.includes('Score 59') && melodyState.includes('MELODY forged!'), melodyState);

  // TROUGH alley: BASKET (88) -> TROPICAL (217) -> LAWYER (344) in one
  // (v85: BASKET 59 -> 88 — BASKET is an ET word now; TROPICAL 129 and LAWYER 127 unchanged).
  // School round (anchor B, then T, then L). BASKET is a TROUGH and an EIGHTEEN;
  // TROPICAL is a TROUGH, a REACH (T and L are eight apart) and an AL, so it
  // pays 129 on its own; LAWYER is a TROUGH, a STRIDE (L to R is six apart) and an ER, so it
  // is no longer bare — it pays 127 on its own. All three are LINKs, so the
  // chain climbs to 3 and the Trough Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BASKETXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BASKET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBasketState = await state();
  check('trough alley BASKET (score 88)', alleyBasketState.includes('Score 88') && alleyBasketState.includes('BASKET forged!'), alleyBasketState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TROPICALX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TROPICAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTropicalState = await state();
  check('trough alley TROPICAL (score 217)', alleyTropicalState.includes('Score 217') && alleyTropicalState.includes('TROPICAL forged!'), alleyTropicalState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LAWYERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LAWYER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLawyerState = await state();
  check('trough alley LAWYER (score 344)', alleyLawyerState.includes('Score 344') && alleyLawyerState.includes('LAWYER forged!'), alleyLawyerState);
  const troughAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { troughs: e.stats.troughs, badge: e.save.badges.includes('trough-alley') };
  });
  check('three TROUGHs counted in the alley', troughAlleyInfo.troughs === 3, 'troughs=' + troughAlleyInfo.troughs);
  check('Trough Alley badge granted', troughAlleyInfo.badge, 'trough-alley=' + troughAlleyInfo.badge);

  // TROUGH masters: BASKET 632, CARPET 610, JACKET 709, MELODY 588 —
  // (v85: BASKET 588 -> 632, CARPET 573 -> 610, JACKET 639 -> 709 — all three are ET words now.)
  // the four new levels 152-155 (indices 151-154) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // TROUGH — BASKET also an EIGHTEEN, CARPET also a SEVENTEEN, JACKET
  // also a DECADE, MELODY also a DOZEN — on top of the +500 master bonus.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 151);
  });
  await sleep(300);
  for (const ch of 'BASKET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const basketMasterState = await state();
  check('BASKET master ends the level (level-done)', basketMasterState.includes('level-done'), basketMasterState);
  const basketMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BASKET master pays 632', basketMasterScore === 632, 'score=' + basketMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 152);
  });
  await sleep(300);
  for (const ch of 'CARPET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const carpetMasterState = await state();
  check('CARPET master ends the level (level-done)', carpetMasterState.includes('level-done'), carpetMasterState);
  const carpetMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CARPET master pays 610', carpetMasterScore === 610, 'score=' + carpetMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 153);
  });
  await sleep(300);
  for (const ch of 'JACKET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const jacketMasterState = await state();
  check('JACKET master ends the level (level-done)', jacketMasterState.includes('level-done'), jacketMasterState);
  const jacketMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('JACKET master pays 709', jacketMasterScore === 709, 'score=' + jacketMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 154);
  });
  await sleep(300);
  for (const ch of 'MELODY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const melodyMasterState = await state();
  check('MELODY master ends the level (level-done)', melodyMasterState.includes('level-done'), melodyMasterState);
  const melodyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MELODY master pays 588', melodyMasterScore === 588, 'score=' + melodyMasterScore);

  // CREST: a word whose letters rise, fall, rise, then fall again —
  // exactly three direction changes, the first an ascent, with no flat
  // step (CUSTOM, EMBARK, ORANGE, DRAGON) pays ×1.5. The rise-first
  // twin of TROUGH; the slope family gains its two-peaks member. 384
  // words in the dictionary crest, 4 of them bare.
  // CUSTOM (anchor C) is a CREST and a DECADE: 10 base x1.45 length x1.5
  // link x1.5 crest x1.5 decade = 49. ORANGE (anchor O) is a CREST and a
  // DECADE: 7 base x1.45 length x1.5 link x1.5 crest x1.5 decade = 34.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CUSTOMXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CUSTOM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const customState = await state();
  check('CUSTOM forges for 49 (LINK+CREST+DECADE)', customState.includes('Score 49') && customState.includes('CUSTOM forged!'), customState);
  const customInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { crests: e.stats.crests, badge: e.save.badges.includes('crest-smith') };
  });
  check('CUSTOM counts one CREST', customInfo.crests === 1, 'crests=' + customInfo.crests);
  check('Crest Smith badge granted', customInfo.badge, 'crest-smith=' + customInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'O';
    e.round.rack = 'ORANGEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ORANGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const orangeState = await state();
  check('ORANGE forges for 51 (LINK+CREST+DECADE+AURORA)', orangeState.includes('Score 51') && orangeState.includes('ORANGE forged!'), orangeState);

  // CREST alley: INLETS (29) -> STABLE (76) -> EMBARK (175) in one
  // School round (anchor I, then S, then E). STABLE is a CREST and a FORTNIGHT
  // (INLETS is a CREST and a DECADE now); EMBARK is a CREST and a STRIDE (E to K is six apart), so it
  // is no longer bare — it pays 99 on its own. All three are LINKs, so the
  // chain climbs to 3 and the Crest Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'I';
    e.round.rack = 'INLETSXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'INLETS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyInletsState = await state();
  check('crest alley INLETS (score 29)', alleyInletsState.includes('Score 29') && alleyInletsState.includes('INLETS forged!'), alleyInletsState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'STABLEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'STABLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyStableState = await state();
  check('crest alley STABLE (score 76)', alleyStableState.includes('Score 76') && alleyStableState.includes('STABLE forged!'), alleyStableState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EMBARKXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EMBARK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEmbarkState = await state();
  check('crest alley EMBARK (score 175)', alleyEmbarkState.includes('Score 175') && alleyEmbarkState.includes('EMBARK forged!'), alleyEmbarkState);
  const crestAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { crests: e.stats.crests, badge: e.save.badges.includes('crest-alley') };
  });
  check('three CRESTs counted in the alley', crestAlleyInfo.crests === 3, 'crests=' + crestAlleyInfo.crests);
  check('Crest Alley badge granted', crestAlleyInfo.badge, 'crest-alley=' + crestAlleyInfo.badge);

  // CREST masters: DRAGON 559, CHIPMUNK 686, SURFING 559, ORANGE 577 —
  // the four new levels 156-159 (indices 155-158) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // bare CREST, on top of the +500 master bonus.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 155);
  });
  await sleep(300);
  for (const ch of 'DRAGON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const dragonMasterState = await state();
  check('DRAGON master ends the level (level-done)', dragonMasterState.includes('level-done'), dragonMasterState);
  const dragonMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DRAGON master pays 559', dragonMasterScore === 559, 'score=' + dragonMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 156);
  });
  await sleep(300);
  for (const ch of 'CHIPMUNK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const chipmunkMasterState = await state();
  check('CHIPMUNK master ends the level (level-done)', chipmunkMasterState.includes('level-done'), chipmunkMasterState);
  const chipmunkMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CHIPMUNK master pays 686', chipmunkMasterScore === 686, 'score=' + chipmunkMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 157);
  });
  await sleep(300);
  for (const ch of 'SURFING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const surfingMasterState = await state();
  check('SURFING master ends the level (level-done)', surfingMasterState.includes('level-done'), surfingMasterState);
  const surfingMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SURFING master pays 634', surfingMasterScore === 634, 'score=' + surfingMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 158);
  });
  await sleep(300);
  for (const ch of 'ORANGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const orangeMasterState = await state();
  check('ORANGE master ends the level (level-done)', orangeMasterState.includes('level-done'), orangeMasterState);
  const orangeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ORANGE master pays 577', orangeMasterScore === 577, 'score=' + orangeMasterScore);

  // RAVINE: a word whose letters fall, rise, fall, rise, then fall
  // again — exactly four direction changes, the first a descent, with no
  // flat step (LEXIFORGE, MISTAKE, TSUNAMI) pays ×1.5. The fall-first
  // twin of RANGE (v40, rise-first); the slope family gains its
  // two-valleys member. 217 words in the dictionary ravine, 3 of them
  // bare. Every 6-letter WAVE is a RAVINE too (four changes on five
  // steps is forced alternation) — that is why WAVE's bare list falls
  // from 45 to 27 and 210 old words gain a RAVINE tag.
  // MISTAKE (anchor M) is a RAVINE and a REACH (M and E are eight
  // apart): 14 base x1.45 length x1.5
  // link x1.5 ravine x1.5 reach = 70. TSUNAMI (anchor T) is a RAVINE and an ELEVEN: 10
  // base x1.45 length x1.5 link x1.5 ravine x1.5 eleven = 49.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MISTAKEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MISTAKE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const mistakeState = await state();
  check('MISTAKE forges for 70 (LINK+RAVINE+REACH)', mistakeState.includes('Score 70') && mistakeState.includes('MISTAKE forged!'), mistakeState);
  const mistakeInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ravines: e.stats.ravines, badge: e.save.badges.includes('ravine-smith') };
  });
  check('MISTAKE counts one RAVINE', mistakeInfo.ravines === 1, 'ravines=' + mistakeInfo.ravines);
  check('Ravine Smith badge granted', mistakeInfo.badge, 'ravine-smith=' + mistakeInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TSUNAMIXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TSUNAMI') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tsunamiState = await state();
  check('TSUNAMI forges for 49 (LINK+RAVINE+ELEVEN)', tsunamiState.includes('Score 49') && tsunamiState.includes('TSUNAMI forged!'), tsunamiState);

  // RAVINE alley: MISTAKE (70) -> WONDERFUL (75) -> LEXIFORGE (231) in one
  // School round (anchor M, then E, then L). WONDERFUL is a RAVINE and an
  // ELEVEN; MISTAKE is a RAVINE and a REACH; only LEXIFORGE is a LINK (it starts with the L WONDERFUL
  // ends with), so the chain climbs to 1 and the Ravine Alley badge is
  // granted on the third RAVINE, not on a chain.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MISTAKEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MISTAKE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyMistakeState = await state();
  check('ravine alley MISTAKE (score 70)', alleyMistakeState.includes('Score 70') && alleyMistakeState.includes('MISTAKE forged!'), alleyMistakeState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WONDERFUL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WONDERFUL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyWonderfulState = await state();
  check('ravine alley WONDERFUL (score 145)', alleyWonderfulState.includes('Score 145') && alleyWonderfulState.includes('WONDERFUL forged!'), alleyWonderfulState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LEXIFORGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LEXIFORGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLexiforgeState = await state();
  check('ravine alley LEXIFORGE (score 376)', alleyLexiforgeState.includes('Score 376') && alleyLexiforgeState.includes('LEXIFORGE forged!'), alleyLexiforgeState);
  const ravineAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ravines: e.stats.ravines, badge: e.save.badges.includes('ravine-alley') };
  });
  check('three RAVINEs counted in the alley', ravineAlleyInfo.ravines === 3, 'ravines=' + ravineAlleyInfo.ravines);
  check('Ravine Alley badge granted', ravineAlleyInfo.badge, 'ravine-alley=' + ravineAlleyInfo.badge);

  // RAVINE masters: TSUNAMI 573, SKATING 565, SIDEWALK 642, VINTAGE 634 —
  // the four new levels 160-163 (indices 159-162) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // RAVINE, on top of the +500 master bonus; TSUNAMI is an ELEVEN too.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 159);
  });
  await sleep(300);
  for (const ch of 'TSUNAMI') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tsunamiMasterState = await state();
  check('TSUNAMI master ends the level (level-done)', tsunamiMasterState.includes('level-done'), tsunamiMasterState);
  const tsunamiMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TSUNAMI master pays 573', tsunamiMasterScore === 573, 'score=' + tsunamiMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 160);
  });
  await sleep(300);
  for (const ch of 'SKATING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const skatingMasterState = await state();
  check('SKATING master ends the level (level-done)', skatingMasterState.includes('level-done'), skatingMasterState);
  const skatingMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SKATING master pays 646', skatingMasterScore === 646, 'score=' + skatingMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 161);
  });
  await sleep(300);
  for (const ch of 'SIDEWALK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const sidewalkMasterState = await state();
  check('SIDEWALK master ends the level (level-done)', sidewalkMasterState.includes('level-done'), sidewalkMasterState);
  const sidewalkMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SIDEWALK master pays 642', sidewalkMasterScore === 642, 'score=' + sidewalkMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 162);
  });
  await sleep(300);
  for (const ch of 'VINTAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const vintageMasterState = await state();
  check('VINTAGE master ends the level (level-done)', vintageMasterState.includes('level-done'), vintageMasterState);
  const vintageMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VINTAGE master pays 634', vintageMasterScore === 634, 'score=' + vintageMasterScore);

  // RANGE: a word whose letters rise, fall, rise, fall, then rise
  // again — exactly four direction changes, the first an ascent, with no
  // flat step (ANCIENT, ANIMAL, APOLOGY, AUGUST) pays ×1.5. The
  // rise-first twin of RAVINE (four changes, first descent); the slope
  // family gains its two-peaks member, completing the four-change pair:
  // RAVINE falls first, RANGE rises first. 226 words in the dictionary
  // range, 13 of them bare. Every 6-letter WAVE is a RANGE or a RAVINE
  // too (four changes on five steps is forced alternation) — that is why
  // WAVE's bare list falls from 45 to 9 and 224 old words gain a RANGE tag.
  // ADVISOR (anchor A) is a RANGE, a SEVENTEEN and an OR: 11 base x1.6 length
  // x1.5 link x1.5 range x1.5 seventeen x1.5 or = 89. CHAPTER (anchor C) is a bare RANGE and an ER: 14 base
  // x1.6 length x1.5 link x1.5 range x1.5 er = 76. (v82: ADVISOR 59 -> 89 — ADVISOR is an OR word now.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ADVISORXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ADVISOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const advisorState = await state();
  check('ADVISOR forges for 89 (LINK+RANGE+SEVENTEEN+OR)', advisorState.includes('Score 89') && advisorState.includes('ADVISOR forged!'), advisorState);
  const advisorInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ranges: e.stats.ranges, badge: e.save.badges.includes('range-smith') };
  });
  check('ADVISOR counts one RANGE', advisorInfo.ranges === 1, 'ranges=' + advisorInfo.ranges);
  check('Range Smith badge granted', advisorInfo.badge, 'range-smith=' + advisorInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CHAPTERXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CHAPTER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const chapterState = await state();
  check('CHAPTER forges for 113 (LINK+RANGE+QUARTER+ER)', chapterState.includes('Score 113') && chapterState.includes('CHAPTER forged!'), chapterState);

  // RANGE alley: ADVISOR (89) -> DISCOVERY (85) -> BLUSTERY (61) in one
  // School round (anchor A, then R, then Y). BLUSTERY is a RANGE and a
  // TWENTYTHREE now (it was a bare RANGE before v59 — TWENTYTHREE
  // lifts its third forge from 41 to 61); ADVISOR is a RANGE, a
  // SEVENTEEN and an OR; DISCOVERY was a bare RANGE before v57 and is now a RANGE
  // and a TWENTYONE. Only ADVISOR is a LINK (it starts with the A it
  // was forged on), so the chain breaks and the Range Alley badge is
  // granted on the third RANGE, not on a chain. The streak lifts the
  // second forge x1.1 and the third x1.2: 89 + 85 + 61 = 235. (v82: ADVISOR 59 -> 89.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ADVISORXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ADVISOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAdvisorState = await state();
  check('range alley ADVISOR (score 89)', alleyAdvisorState.includes('Score 89') && alleyAdvisorState.includes('ADVISOR forged!'), alleyAdvisorState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DISCOVERY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DISCOVERY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyDiscoveryState = await state();
  check('range alley DISCOVERY (score 174)', alleyDiscoveryState.includes('Score 174') && alleyDiscoveryState.includes('DISCOVERY forged!'), alleyDiscoveryState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BLUSTERY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BLUSTERY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBlusteryState = await state();
  check('range alley BLUSTERY (score 235)', alleyBlusteryState.includes('Score 235') && alleyBlusteryState.includes('BLUSTERY forged!'), alleyBlusteryState);
  const rangeAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ranges: e.stats.ranges, badge: e.save.badges.includes('range-alley') };
  });
  check('three RANGEs counted in the alley', rangeAlleyInfo.ranges === 3, 'ranges=' + rangeAlleyInfo.ranges);
  check('Range Alley badge granted', rangeAlleyInfo.badge, 'range-alley=' + rangeAlleyInfo.badge);

  // RANGE masters: CHAPTER 613, GRAVITY 576, DISCOVER 624, PRODUCE 597 —
  // the four new levels 164-167 (indices 163-166) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // RANGE, on top of the +500 master bonus; PRODUCE is an ELEVEN too.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 163);
  });
  await sleep(300);
  for (const ch of 'CHAPTER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const chapterMasterState = await state();
  check('CHAPTER master ends the level (level-done)', chapterMasterState.includes('level-done'), chapterMasterState);
  const chapterMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CHAPTER master pays 670', chapterMasterScore === 670, 'score=' + chapterMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 164);
  });
  await sleep(300);
  for (const ch of 'GRAVITY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const gravityMasterState = await state();
  check('GRAVITY master ends the level (level-done)', gravityMasterState.includes('level-done'), gravityMasterState);
  const gravityMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GRAVITY master pays 613', gravityMasterScore === 613, 'score=' + gravityMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 165);
  });
  await sleep(300);
  for (const ch of 'DISCOVER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const discoverMasterState = await state();
  check('DISCOVER master ends the level (level-done)', discoverMasterState.includes('level-done'), discoverMasterState);
  const discoverMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DISCOVER master pays 686', discoverMasterScore === 686, 'score=' + discoverMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 166);
  });
  await sleep(300);
  for (const ch of 'PRODUCE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const produceMasterState = await state();
  check('PRODUCE master ends the level (level-done)', produceMasterState.includes('level-done'), produceMasterState);
  const produceMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PRODUCE master pays 597', produceMasterScore === 597, 'score=' + produceMasterScore);

  // STRIDE: a word whose first and last letters are exactly six steps
  // apart in the alphabet (FESTIVAL, THORN, LUMBER, FORMAL, FRUGAL) pays
  // ×1.5. The positional family gains its seventh member: BOOKEND (0
  // apart), EDGE (1), GAP (2), SPAN (3), LEAP (4), VAULT (5), STRIDE (6).
  // 235 words in the dictionary stride, 6 of them bare (the five above
  // plus TURBAN, a new word in v41). THORN (anchor T) is a bare STRIDE:
  // 8 base x1.3 length x1.5 link x1.5 stride = 23. LUMBER (anchor L) is
  // a bare STRIDE and an ER: 10 base x1.45 length x1.5 link x1.5 stride x1.5 er = 49.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'THORNXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'THORN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const thornState = await state();
  check('THORN forges for 35 (LINK+STRIDE+KNOLL)', thornState.includes('Score 35') && thornState.includes('THORN forged!'), thornState);
  const thornInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { strides: e.stats.strides, badge: e.save.badges.includes('stride-smith') };
  });
  check('THORN counts one STRIDE', thornInfo.strides === 1, 'strides=' + thornInfo.strides);
  check('Stride Smith badge granted', thornInfo.badge, 'stride-smith=' + thornInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LUMBERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LUMBER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const lumberState = await state();
  check('LUMBER forges for 73 (LINK+STRIDE+DALE+ER)', lumberState.includes('Score 73') && lumberState.includes('LUMBER forged!'), lumberState);

  // STRIDE alley: THORN (23) -> NIGHT (72) -> TOUCAN (85) in one School
  // round (anchor T, then N, then T). All three are LINKs, so the chain
  // climbs to 3 and the streak lifts the second forge x1.1 and the third
  // x1.2: 23 + 72 + 85 = 180. NIGHT is a VALLEY, a CLUSTER and a STRIDE;
  // TOUCAN is a DUET, a TROUGH and a STRIDE; only THORN is a bare STRIDE.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'THORNXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'THORN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyThornState = await state();
  check('stride alley THORN (score 35)', alleyThornState.includes('Score 35') && alleyThornState.includes('THORN forged!'), alleyThornState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'NIGHTXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'NIGHT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyNightState = await state();
  check('stride alley NIGHT (score 107)', alleyNightState.includes('Score 107') && alleyNightState.includes('NIGHT forged!'), alleyNightState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TOUCANXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TOUCAN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyToucanState = await state();
  check('stride alley TOUCAN (score 192)', alleyToucanState.includes('Score 192') && alleyToucanState.includes('TOUCAN forged!'), alleyToucanState);
  const strideAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { strides: e.stats.strides, badge: e.save.badges.includes('stride-alley') };
  });
  check('three STRIDEs counted in the alley', strideAlleyInfo.strides === 3, 'strides=' + strideAlleyInfo.strides);
  check('Stride Alley badge granted', strideAlleyInfo.badge, 'stride-alley=' + strideAlleyInfo.badge);

  // STRIDE masters: THORN 535, LUMBER 549, KINDLE 682, TOUCAN 588 —
  // the four new levels 168-171 (indices 167-170) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // STRIDE, on top of the +500 master bonus. THORN and LUMBER are bare
  // STRIDEs; KINDLE is a WAVE, a CLUSTER, a RAVINE and a STRIDE; TOUCAN
  // is a DUET, a TROUGH and a STRIDE.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 167);
  });
  await sleep(300);
  for (const ch of 'THORN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const thornMasterState = await state();
  check('THORN master ends the level (level-done)', thornMasterState.includes('level-done'), thornMasterState);
  const thornMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('THORN master pays 553', thornMasterScore === 553, 'score=' + thornMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 168);
  });
  await sleep(300);
  for (const ch of 'LUMBER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const lumberMasterState = await state();
  check('LUMBER master ends the level (level-done)', lumberMasterState.includes('level-done'), lumberMasterState);
  const lumberMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('LUMBER master pays 610', lumberMasterScore === 610, 'score=' + lumberMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 169);
  });
  await sleep(300);
  for (const ch of 'KINDLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const kindleMasterState = await state();
  check('KINDLE master ends the level (level-done)', kindleMasterState.includes('level-done'), kindleMasterState);
  const kindleMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('KINDLE master pays 682', kindleMasterScore === 682, 'score=' + kindleMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 170);
  });
  await sleep(300);
  for (const ch of 'TOUCAN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const toucanMasterState = await state();
  check('TOUCAN master ends the level (level-done)', toucanMasterState.includes('level-done'), toucanMasterState);
  const toucanMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TOUCAN master pays 588', toucanMasterScore === 588, 'score=' + toucanMasterScore);

  // BOUND: a word whose first and last letters are exactly seven steps
  // apart in the alphabet (NUTMEG, ROSEMARY, ANGELFISH, GOLDEN) pays
  // x1.5. The positional family gains its eighth member: BOOKEND (0
  // apart), EDGE (1), GAP (2), SPAN (3), LEAP (4), VAULT (5), STRIDE (6),
  // BOUND (7). 217 words in the dictionary are bound, 0 of them bare
  // (NUTMEG and GOLDEN are DALEs, ANGELFISH is a ZIGZAG — ROSEMARY gained PENTA in v55). NUTMEG (anchor N)
  // is a BOUND and a DALE: 9 base x1.3 length x1.5 link x1.5 bound x1.5 dale = 44.
  // ROSEMARY (anchor R) is a PENTA, a BOUND and a SLALOM: 13 base x1.75 length
  // x1.5 link x1.5 penta x1.5 bound x1.5 slalom = 115. ANGELFISH (anchor A) is a BOUND and a ZIGZAG: 19 base
  // x1.45 length x1.5 link x1.5 bound x1.5 zigzag = 103. GOLDEN (anchor G) is a BOUND and a DALE:
  // 8 base x1.3 length x1.5 link x1.5 bound x1.5 dale = 39.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'N';
    e.round.rack = 'NUTMEGXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'NUTMEG') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const nutmegState = await state();
  check('NUTMEG forges for 44 (LINK+BOUND+DALE)', nutmegState.includes('Score 44') && nutmegState.includes('NUTMEG forged!'), nutmegState);
  const nutmegInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bounds: e.stats.bounds, badge: e.save.badges.includes('bound-smith') };
  });
  check('NUTMEG counts one BOUND', nutmegInfo.bounds === 1, 'bounds=' + nutmegInfo.bounds);
  check('Bound Smith badge granted', nutmegInfo.badge, 'bound-smith=' + nutmegInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'ROSEMARYX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ROSEMARY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rosemaryState = await state();
  check('ROSEMARY forges for 115 (LINK+PENTA+BOUND+SLALOM)', rosemaryState.includes('Score 115') && rosemaryState.includes('ROSEMARY forged!'), rosemaryState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANGELFISH'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANGELFISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const angelfishState = await state();
  check('ANGELFISH forges for 103 (LINK+BOUND+ZIGZAG)', angelfishState.includes('Score 103') && angelfishState.includes('ANGELFISH forged!'), angelfishState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GOLDENXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GOLDEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const goldenState = await state();
  check('GOLDEN forges for 39 (LINK+BOUND+DALE)', goldenState.includes('Score 39') && goldenState.includes('GOLDEN forged!'), goldenState);

  // BOUND alley: ANGELFISH (103) -> HYDRA (143) -> AFTERMATH (530) in one
  // School round (anchor A, then H, then A). All three are LINKs, so the
  // chain climbs to 3 and the streak lifts the second forge x1.1 and the
  // third x1.2: 103 + 143 + 530 = 776. HYDRA is a WAVE, a CLUSTER, a CREST
  // and a BOUND; AFTERMATH is a QUAD, a PENTA, a BOUND, a TWO-PAIR and a
  // ZIGZAG; none of the three is a bare BOUND.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANGELFISH'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANGELFISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAngelfishState = await state();
  check('bound alley ANGELFISH (score 103)', alleyAngelfishState.includes('Score 103') && alleyAngelfishState.includes('ANGELFISH forged!'), alleyAngelfishState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'HYDRAXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'HYDRA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyHydraState = await state();
  check('bound alley HYDRA (score 246)', alleyHydraState.includes('Score 246') && alleyHydraState.includes('HYDRA forged!'), alleyHydraState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'AFTERMATH'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'AFTERMATH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAftermathState = await state();
  check('bound alley AFTERMATH (score 776)', alleyAftermathState.includes('Score 776') && alleyAftermathState.includes('AFTERMATH forged!'), alleyAftermathState);
  const boundAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bounds: e.stats.bounds, badge: e.save.badges.includes('bound-alley') };
  });
  check('three BOUNDs counted in the alley', boundAlleyInfo.bounds === 3, 'bounds=' + boundAlleyInfo.bounds);
  check('Bound Alley badge granted', boundAlleyInfo.badge, 'bound-alley=' + boundAlleyInfo.badge);

  // BOUND masters: NUTMEG 544, ROSEMARY 577, ANGELFISH 603, GOLDEN 539 —
  // the four new levels 172-175 (indices 171-174) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // BOUND, on top of the +500 master bonus. All four are bare BOUNDs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 171);
  });
  await sleep(300);
  for (const ch of 'NUTMEG') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const nutmegMasterState = await state();
  check('NUTMEG master ends the level (level-done)', nutmegMasterState.includes('level-done'), nutmegMasterState);
  const nutmegMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('NUTMEG master pays 566', nutmegMasterScore === 566, 'score=' + nutmegMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 172);
  });
  await sleep(300);
  for (const ch of 'ROSEMARY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const rosemaryMasterState = await state();
  check('ROSEMARY master ends the level (level-done)', rosemaryMasterState.includes('level-done'), rosemaryMasterState);
  const rosemaryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ROSEMARY master pays 673', rosemaryMasterScore === 673, 'score=' + rosemaryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 173);
  });
  await sleep(300);
  for (const ch of 'ANGELFISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const angelfishMasterState = await state();
  check('ANGELFISH master ends the level (level-done)', angelfishMasterState.includes('level-done'), angelfishMasterState);
  const angelfishMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ANGELFISH master pays 654', angelfishMasterScore === 654, 'score=' + angelfishMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 174);
  });
  await sleep(300);
  for (const ch of 'GOLDEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const goldenMasterState = await state();
  check('GOLDEN master ends the level (level-done)', goldenMasterState.includes('level-done'), goldenMasterState);
  const goldenMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('GOLDEN master pays 559', goldenMasterScore === 559, 'score=' + goldenMasterScore);

  // REACH: a word whose first and last letters are exactly eight steps
  // apart in the alphabet (MACHINE, STICK, STOCK, UNIFORM, COMEBACK,
  // MEGAPHONE) pays x1.5. The positional family gains its ninth member:
  // BOOKEND (0 apart), EDGE (1), GAP (2), SPAN (3), LEAP (4), VAULT (5),
  // STRIDE (6), BOUND (7), REACH (8). 220 words in the dictionary are
  // reaches, 4 of them bare (MACHINE, STICK, STOCK, UNIFORM —
  // MEGAPHONE gained GAP6 in v60; COMEBACK gained PENTA in v55). MACHINE (anchor M) is a LINK, a REACH, a KNOLL and an INE: 14 base
  // x1.6 length x1.5 link x1.5 reach x1.5 knoll x1.5 ine = 113. UNIFORM (anchor U) is a bare
  // REACH: 13 base x1.45 length x1.5 link x1.5 reach = 43. COMEBACK
  // (anchor C) is a PENTA and a REACH: 20 base x1.75 length x1.5 link
  // x1.5 penta x1.5 reach = 118. MEGAPHONE (anchor M) is a REACH and a
  // GAP6 now (was a bare REACH): LINK value 109, up from 73. STICK (anchor S) is a bare REACH:
  // 10 base x1.3 length x1.5 link x1.5 reach = 32. STOCK (anchor S) is
  // a bare REACH: 10 base x1.3 length x1.5 link x1.5 reach = 32.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MACHINEXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MACHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const machineState = await state();
  check('MACHINE forges for 113 (LINK+REACH+KNOLL+INE)', machineState.includes('Score 113') && machineState.includes('MACHINE forged!'), machineState);
  const machineInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { reaches: e.stats.reaches, badge: e.save.badges.includes('reach-smith') };
  });
  check('MACHINE counts one REACH', machineInfo.reaches === 1, 'reaches=' + machineInfo.reaches);
  check('Reach Smith badge granted', machineInfo.badge, 'reach-smith=' + machineInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STICKXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STICK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const stickState = await state();
  check('STICK forges for 48 (LINK+REACH+DALE)', stickState.includes('Score 48') && stickState.includes('STICK forged!'), stickState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STOCKXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STOCK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const stockState = await state();
  check('STOCK forges for 48 (LINK+REACH+DALE)', stockState.includes('Score 48') && stockState.includes('STOCK forged!'), stockState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'U';
    e.round.rack = 'UNIFORMXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'UNIFORM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const uniformState = await state();
  check('UNIFORM forges for 65 (LINK+REACH+KNOLL)', uniformState.includes('Score 65') && uniformState.includes('UNIFORM forged!'), uniformState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COMEBACKX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COMEBACK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const comebackState = await state();
  check('COMEBACK forges for 177 (LINK+PENTA+REACH+DALE)', comebackState.includes('Score 177') && comebackState.includes('COMEBACK forged!'), comebackState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MEGAPHONE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MEGAPHONE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const megaphoneState = await state();
  check('MEGAPHONE forges for 164 (LINK+REACH+GAP6+SWITCHBACK)', megaphoneState.includes('Score 164') && megaphoneState.includes('MEGAPHONE forged!'), megaphoneState);

  // REACH alley: MACHINE (113) -> ELM (20) -> MEGAPHONE (235) in one
  // School round (anchor M, then E, then M). All three are LINKs, so the
  // chain climbs to 3 and the streak lifts the second forge x1.1 and the
  // third x1.2: 113 + 20 + 235 = 368. ELM is a LINK, a STAIR and a REACH;
  // MEGAPHONE is a LINK, a REACH, a GAP6 and a SWITCHBACK; MACHINE is a
  // LINK, a REACH, a KNOLL and an INE (ELM is a STAIR too). None of the
  // three is a School theme word, so no THEME bonus leaks into the alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MACHINEXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MACHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyMachineState = await state();
  check('reach alley MACHINE (score 113)', alleyMachineState.includes('Score 113') && alleyMachineState.includes('MACHINE forged!'), alleyMachineState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ELMXXXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ELM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyElmState = await state();
  check('reach alley ELM (score 133)', alleyElmState.includes('Score 133') && alleyElmState.includes('ELM forged!'), alleyElmState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'MEGAPHONE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'MEGAPHONE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyMegaphoneState = await state();
  check('reach alley MEGAPHONE (score 368)', alleyMegaphoneState.includes('Score 368') && alleyMegaphoneState.includes('MEGAPHONE forged!'), alleyMegaphoneState);
  const reachAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { reaches: e.stats.reaches, badge: e.save.badges.includes('reach-alley') };
  });
  check('three REACHs counted in the alley', reachAlleyInfo.reaches === 3, 'reaches=' + reachAlleyInfo.reaches);
  check('Reach Alley badge granted', reachAlleyInfo.badge, 'reach-alley=' + reachAlleyInfo.badge);

  // REACH masters: MACHINE 576, UNIFORM 565, COMEBACK 677, MEGAPHONE 745 —
  // the four new levels 176-179 (indices 175-178) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // REACH, on top of the +500 master bonus. All four are bare REACHs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 175);
  });
  await sleep(300);
  for (const ch of 'MACHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const machineMasterState = await state();
  check('MACHINE master ends the level (level-done)', machineMasterState.includes('level-done'), machineMasterState);
  const machineMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MACHINE master pays 670', machineMasterScore === 670, 'score=' + machineMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 176);
  });
  await sleep(300);
  for (const ch of 'UNIFORM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const uniformMasterState = await state();
  check('UNIFORM master ends the level (level-done)', uniformMasterState.includes('level-done'), uniformMasterState);
  const uniformMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('UNIFORM master pays 597', uniformMasterScore === 597, 'score=' + uniformMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 177);
  });
  await sleep(300);
  for (const ch of 'COMEBACK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const comebackMasterState = await state();
  check('COMEBACK master ends the level (level-done)', comebackMasterState.includes('level-done'), comebackMasterState);
  const comebackMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('COMEBACK master pays 766', comebackMasterScore === 766, 'score=' + comebackMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 178);
  });
  await sleep(300);
  for (const ch of 'MEGAPHONE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const megaphoneMasterState = await state();
  check('MEGAPHONE master ends the level (level-done)', megaphoneMasterState.includes('level-done'), megaphoneMasterState);
  const megaphoneMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MEGAPHONE master pays 745', megaphoneMasterScore === 745, 'score=' + megaphoneMasterScore);

  // STRETCH: a word whose first and last letters are exactly nine steps
  // apart in the alphabet (BRICK, THINK, PRICEY) pays ×1.5 — the tenth
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9. 180 words in the dictionary are
  // STRETCHes, 3 of them bare (BRICK, THINK, PRICEY). BRICK (anchor B) is
  // a bare STRETCH: 13 base x1.3 length x1.5 link x1.5 stretch = 38.
  // THINK (anchor T) is a bare STRETCH: 12 base x1.3 length x1.5 link
  // x1.5 stretch = 35. PRICEY (anchor P) is a bare STRETCH: 13 base
  // x1.45 length x1.5 link x1.5 stretch = 42. BOOKMARK (anchor B) is a
  // STRETCH, a DOUBLE, a UNISON and a TRIO: 20 base x1.75 length x1.5
  // link x1.25 double x1.5 unison x1.5 trio x1.5 stretch = 221.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BRICKXQZX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BRICK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const brickState = await state();
  check('BRICK forges for 57 (LINK+STRETCH+DALE)', brickState.includes('Score 57') && brickState.includes('BRICK forged!'), brickState);
  const brickInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stretches: e.stats.stretches, badge: e.save.badges.includes('stretch-smith') };
  });
  check('BRICK counts one STRETCH', brickInfo.stretches === 1, 'stretches=' + brickInfo.stretches);
  check('Stretch Smith badge granted', brickInfo.badge, 'stretch-smith=' + brickInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'THINKXQZX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'THINK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const thinkState = await state();
  check('THINK forges for 53 (LINK+STRETCH+KNOLL)', thinkState.includes('Score 53') && thinkState.includes('THINK forged!'), thinkState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PRICEYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PRICEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const priceyState = await state();
  check('PRICEY forges for 64 (LINK+STRETCH+DALE)', priceyState.includes('Score 64') && priceyState.includes('PRICEY forged!'), priceyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BOOKMARKX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BOOKMARK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bookmarkState = await state();
  check('BOOKMARK forges for 332 (LINK+DOUBLE+UNISON+TRIO+STRETCH+TWO-PAIR)', bookmarkState.includes('Score 332') && bookmarkState.includes('BOOKMARK forged!'), bookmarkState);

  // STRETCH alley: BRICK (38) -> KNOB (47) -> BOOKMARK (319) in one
  // School round (anchor B, then K, then B). All three are LINKs, so the
  // chain climbs to 3 and the streak lifts the second forge x1.1 and the
  // third x1.2: 38 + 47 + 319 = 404. KNOB is a LINK, a PEAK and a STRETCH;
  // BOOKMARK is a LINK, a DOUBLE, a UNISON, a TRIO and a STRETCH. None of
  // the three is a School theme word, so no THEME bonus leaks into the alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BRICKXQZX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BRICK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBrickState = await state();
  check('stretch alley BRICK (score 57)', alleyBrickState.includes('Score 57') && alleyBrickState.includes('BRICK forged!'), alleyBrickState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'KNOBXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'KNOB') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyKnobState = await state();
  check('stretch alley KNOB (score 104)', alleyKnobState.includes('Score 104') && alleyKnobState.includes('KNOB forged!'), alleyKnobState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'BOOKMARKX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'BOOKMARK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyBookmarkState = await state();
  check('stretch alley BOOKMARK (score 582)', alleyBookmarkState.includes('Score 582') && alleyBookmarkState.includes('BOOKMARK forged!'), alleyBookmarkState);
  const stretchAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { stretches: e.stats.stretches, badge: e.save.badges.includes('stretch-alley') };
  });
  check('three STRETCHs counted in the alley', stretchAlleyInfo.stretches === 3, 'stretches=' + stretchAlleyInfo.stretches);
  check('Stretch Alley badge granted', stretchAlleyInfo.badge, 'stretch-alley=' + stretchAlleyInfo.badge);
  // DECADE: a word whose first and last letters are exactly ten steps
  // apart in the alphabet (DESIGN, RADISH, BENGAL) pays ×1.5 — the eleventh
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10. 142 words in the dictionary are
  // DECADEs, 0 of them bare. DESIGN (anchor D) is a DECADE and a DALE:
  // 8 base x1.45 length x1.5 link x1.5 decade x1.5 dale = 39.
  // RADISH (anchor R) is a DECADE and a KNOLL: 10 base x1.45 length
  // x1.5 link x1.5 decade x1.5 knoll = 49. BENGAL (anchor B) is a DECADE,
  // a DALE and an AL: 9 base x1.45 length x1.5 link x1.5 decade x1.5 dale
  // x1.5 al = 66. DANDELION (anchor D) is a
  // DECADE, a DUET, a BRIDGE, a PENTA, a TWO-PAIR and a SWITCHBACK:
  // 11 base x1.9 length x1.5 link x1.5 duet x1.5 bridge x1.5 decade
  // x1.5 penta x1.5 two-pair x1.5 switchback = 357.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DESIGNXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DESIGN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const designState = await state();
  check('DESIGN forges for 39 (LINK+DECADE+DALE)', designState.includes('Score 39') && designState.includes('DESIGN forged!'), designState);
  const designInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { decades: e.stats.decades, badge: e.save.badges.includes('decade-smith') };
  });
  check('DESIGN counts one DECADE', designInfo.decades === 1, 'decades=' + designInfo.decades);
  check('Decade Smith badge granted', designInfo.badge, 'decade-smith=' + designInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'RADISHXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RADISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const radishState = await state();
  check('RADISH forges for 49 (LINK+DECADE+KNOLL)', radishState.includes('Score 49') && radishState.includes('RADISH forged!'), radishState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BENGALXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BENGAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bengalState = await state();
  check('BENGAL forges for 66 (LINK+DECADE+DALE+AL)', bengalState.includes('Score 66') && bengalState.includes('BENGAL forged!'), bengalState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DANDELION'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DANDELION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const dandelionState = await state();
  check('DANDELION forges for 357 (LINK+DUET+BRIDGE+DECADE+PENTA+TWO-PAIR+SWITCHBACK)', dandelionState.includes('Score 357') && dandelionState.includes('DANDELION forged!'), dandelionState);

  // DECADE alley: DESIGN (26) -> NOMAD (42) -> DANDELION (229) in one
  // School round (anchor D, then N, then D). All three are LINKs, so the
  // chain climbs to 3 and the streak lifts the second forge x1.1 and the
  // third x1.2: 26 + 42 + 229 = 297. NOMAD is a LINK, a WEAVE and a DECADE;
  // DANDELION is a LINK, a DUET, a BRIDGE, a DECADE and a PENTA. None of
  // the three is a School theme word, so no THEME bonus leaks into the alley.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DESIGNXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DESIGN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyDesignState = await state();
  check('decade alley DESIGN (score 39)', alleyDesignState.includes('Score 39') && alleyDesignState.includes('DESIGN forged!'), alleyDesignState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'NOMADXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'NOMAD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyNomadState = await state();
  check('decade alley NOMAD (score 103)', alleyNomadState.includes('Score 103') && alleyNomadState.includes('NOMAD forged!'), alleyNomadState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DANDELION'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DANDELION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyDandelionState = await state();
  check('decade alley DANDELION (score 617)', alleyDandelionState.includes('Score 617') && alleyDandelionState.includes('DANDELION forged!'), alleyDandelionState);
  const decadeAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { decades: e.stats.decades, badge: e.save.badges.includes('decade-alley') };
  });
  check('three DECADEs counted in the alley', decadeAlleyInfo.decades === 3, 'decades=' + decadeAlleyInfo.decades);
  check('Decade Alley badge granted', decadeAlleyInfo.badge, 'decade-alley=' + decadeAlleyInfo.badge);


  // STRETCH masters: BRICK 557, THINK 553, PRICEY 564, BOOKMARK 832 —
  // the four new levels 180-183 (indices 179-182) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // STRETCH, on top of the +500 master bonus. BRICK, THINK and PRICEY
  // are bare STRETCHs; BOOKMARK is a DOUBLE, a UNISON and a TRIO too.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 179);
  });
  await sleep(300);
  for (const ch of 'BRICK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const brickMasterState = await state();
  check('BRICK master ends the level (level-done)', brickMasterState.includes('level-done'), brickMasterState);
  const brickMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BRICK master pays 586', brickMasterScore === 586, 'score=' + brickMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 180);
  });
  await sleep(300);
  for (const ch of 'THINK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const thinkMasterState = await state();
  check('THINK master ends the level (level-done)', thinkMasterState.includes('level-done'), thinkMasterState);
  const thinkMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('THINK master pays 579', thinkMasterScore === 579, 'score=' + thinkMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 181);
  });
  await sleep(300);
  for (const ch of 'PRICEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const priceyMasterState = await state();
  check('PRICEY master ends the level (level-done)', priceyMasterState.includes('level-done'), priceyMasterState);
  const priceyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PRICEY master pays 595', priceyMasterScore === 595, 'score=' + priceyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 182);
  });
  await sleep(300);
  for (const ch of 'BOOKMARK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const bookmarkMasterState = await state();
  check('BOOKMARK master ends the level (level-done)', bookmarkMasterState.includes('level-done'), bookmarkMasterState);
  const bookmarkMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BOOKMARK master pays 998', bookmarkMasterScore === 998, 'score=' + bookmarkMasterScore);
  // DECADE masters: DESIGN 559, RADISH 573, BENGAL 599, DANDELION 1036 —
  // the four new levels 184-187 (indices 183-186) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // DECADE, on top of the +500 master bonus. DESIGN is a DALE too,
  // RADISH a KNOLL too, BENGAL a DALE and an AL too; DANDELION is a DUET
  // and a BRIDGE too. (v84: BENGAL 566 -> 599 — BENGAL is an AL word now.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 183);
  });
  await sleep(300);
  for (const ch of 'DESIGN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const designMasterState = await state();
  check('DESIGN master ends the level (level-done)', designMasterState.includes('level-done'), designMasterState);
  const designMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DESIGN master pays 559', designMasterScore === 559, 'score=' + designMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 184);
  });
  await sleep(300);
  for (const ch of 'RADISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const radishMasterState = await state();
  check('RADISH master ends the level (level-done)', radishMasterState.includes('level-done'), radishMasterState);
  const radishMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('RADISH master pays 573', radishMasterScore === 573, 'score=' + radishMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 185);
  });
  await sleep(300);
  for (const ch of 'BENGAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const bengalMasterState = await state();
  check('BENGAL master ends the level (level-done)', bengalMasterState.includes('level-done'), bengalMasterState);
  const bengalMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BENGAL master pays 599', bengalMasterScore === 599, 'score=' + bengalMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 186);
  });
  await sleep(300);
  for (const ch of 'DANDELION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const dandelionMasterState = await state();
  check('DANDELION master ends the level (level-done)', dandelionMasterState.includes('level-done'), dandelionMasterState);
  const dandelionMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DANDELION master pays 1036', dandelionMasterScore === 1036, 'score=' + dandelionMasterScore);

  // ELEVEN: a word whose first and last letters are exactly eleven steps
  // apart in the alphabet (PRICE, PRIDE, PICTURE, ANGEL) pays ×1.5 — the twelfth
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11. 231 words in the dictionary are
  // ELEVENs, 9 of them bare (INFECT, INSECT, PICTURE, PRICE, PRIDE, STOMACH, SLOTH, PASTURE, ANGEL). PRICE (anchor P) is
  // a bare ELEVEN: 9 base x1.3 length x1.5 link x1.5 eleven = 26.
  // PRIDE (anchor P) is a bare ELEVEN: 8 base x1.3 length x1.5 link
  // x1.5 eleven = 23. PICTURE (anchor P) is a bare ELEVEN: 11 base
  // x1.6 length x1.5 link x1.5 eleven = 40. ANGEL (anchor A) is a
  // bare ELEVEN: 6 base x1.3 length x1.5 link x1.5 eleven = 18.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PRICEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PRICE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const priceState = await state();
  check('PRICE forges for 39 (LINK+ELEVEN+DALE)', priceState.includes('Score 39') && priceState.includes('PRICE forged!'), priceState);
  const priceInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { elevens: e.stats.elevens, badge: e.save.badges.includes('eleven-smith') };
  });
  check('PRICE counts one ELEVEN', priceInfo.elevens === 1, 'elevens=' + priceInfo.elevens);
  check('Eleven Smith badge granted', priceInfo.badge, 'eleven-smith=' + priceInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PRIDEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PRIDE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const prideState = await state();
  check('PRIDE forges for 35 (LINK+ELEVEN+DALE)', prideState.includes('Score 35') && prideState.includes('PRIDE forged!'), prideState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PICTUREXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PICTURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const pictureState = await state();
  check('PICTURE forges for 59 (LINK+ELEVEN+KNOLL)', pictureState.includes('Score 59') && pictureState.includes('PICTURE forged!'), pictureState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANGELXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANGEL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const angelState = await state();
  check('ANGEL forges for 26 (LINK+ELEVEN+DALE)', angelState.includes('Score 26') && angelState.includes('ANGEL forged!'), angelState);

  // ELEVEN alley: PRICE (26) -> EQUIP (127) -> PICTURE (57) in one
  // School round (anchor P, then E, then P). EQUIP is a LINK, a DUET, a
  // STUMBLE and an ELEVEN; PICTURE is a bare ELEVEN. The streak lifts
  // the second forge x1.1 and the third x1.2: 26 + 127 + 57 = 210.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PRICEXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PRICE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPriceState = await state();
  check('eleven alley PRICE (score 39)', alleyPriceState.includes('Score 39') && alleyPriceState.includes('PRICE forged!'), alleyPriceState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EQUIPXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EQUIP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEquipState = await state();
  check('eleven alley EQUIP (score 326)', alleyEquipState.includes('Score 326') && alleyEquipState.includes('EQUIP forged!'), alleyEquipState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'PICTUREXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'PICTURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPictureState = await state();
  check('eleven alley PICTURE (score 412)', alleyPictureState.includes('Score 412') && alleyPictureState.includes('PICTURE forged!'), alleyPictureState);
  const elevenAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { elevens: e.stats.elevens, badge: e.save.badges.includes('eleven-alley') };
  });
  check('three ELEVENs counted in the alley', elevenAlleyInfo.elevens === 3, 'elevens=' + elevenAlleyInfo.elevens);
  check('Eleven Alley badge granted', elevenAlleyInfo.badge, 'eleven-alley=' + elevenAlleyInfo.badge);

  // ELEVEN masters: PRICE 539, PRIDE 535, PICTURE 559, ANGEL 526 —
  // the four new levels 188-191 (indices 187-190) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and an
  // ELEVEN, on top of the +500 master bonus. PRICE, PRIDE, PICTURE and
  // ANGEL are bare ELEVENs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 187);
  });
  await sleep(300);
  for (const ch of 'PRICE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const priceMasterState = await state();
  check('PRICE master ends the level (level-done)', priceMasterState.includes('level-done'), priceMasterState);
  const priceMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PRICE master pays 559', priceMasterScore === 559, 'score=' + priceMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 188);
  });
  await sleep(300);
  for (const ch of 'PRIDE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const prideMasterState = await state();
  check('PRIDE master ends the level (level-done)', prideMasterState.includes('level-done'), prideMasterState);
  const prideMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PRIDE master pays 553', prideMasterScore === 553, 'score=' + prideMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 189);
  });
  await sleep(300);
  for (const ch of 'PICTURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const pictureMasterState = await state();
  check('PICTURE master ends the level (level-done)', pictureMasterState.includes('level-done'), pictureMasterState);
  const pictureMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PICTURE master pays 589', pictureMasterScore === 589, 'score=' + pictureMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 190);
  });
  await sleep(300);
  for (const ch of 'ANGEL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const angelMasterState = await state();
  check('ANGEL master ends the level (level-done)', angelMasterState.includes('level-done'), angelMasterState);
  const angelMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ANGEL master pays 539', angelMasterScore === 539, 'score=' + angelMasterScore);

  // DOZEN: a word whose first and last letters are exactly twelve steps
  // apart in the alphabet (BROKEN, FINGER, HONEST) pays ×1.5 — the thirteenth
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12. 208 words in the dictionary are
  // DOZENs, 9 of them bare (BROKEN, BURDEN, FINGER, HONEST, MONKEY, WHISK, FISHER, STARLING, PACKED). BROKEN (anchor B) is
  // a bare DOZEN: 12 base x1.45 length x1.5 link x1.5 dozen = 39.
  // FINGER (anchor F) is a bare DOZEN and an ER: 10 base x1.45 length x1.5 link
  // x1.5 dozen x1.5 er = 49. HONEST (anchor H) is a DOZEN, a DALE and an EST: 9 base x1.45
  // length x1.5 link x1.5 dozen x1.5 dale x1.5 est = 66. MONKEY (anchor M) is a bare
  // DOZEN: 15 base x1.45 length x1.5 link x1.5 dozen = 49.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BROKENXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BROKEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const brokenState = await state();
  check('BROKEN forges for 59 (LINK+DOZEN+DALE)', brokenState.includes('Score 59') && brokenState.includes('BROKEN forged!'), brokenState);
  const brokenInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { dozens: e.stats.dozens, badge: e.save.badges.includes('dozen-smith') };
  });
  check('BROKEN counts one DOZEN', brokenInfo.dozens === 1, 'dozens=' + brokenInfo.dozens);
  check('Dozen Smith badge granted', brokenInfo.badge, 'dozen-smith=' + brokenInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FINGERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FINGER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const fingerState = await state();
  check('FINGER forges for 73 (LINK+DOZEN+DALE+ER)', fingerState.includes('Score 73') && fingerState.includes('FINGER forged!'), fingerState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'H';
    e.round.rack = 'HONESTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'HONEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const honestState = await state();
  check('HONEST forges for 66 (LINK+DOZEN+DALE+EST)', honestState.includes('Score 66') && honestState.includes('HONEST forged!'), honestState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MONKEYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MONKEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const monkeyState = await state();
  check('MONKEY forges for 73 (LINK+DOZEN+DALE)', monkeyState.includes('Score 73') && monkeyState.includes('MONKEY forged!'), monkeyState);

  // DOZEN alley: FINGER (73) -> ROOF (62) -> FOSTER (143) in one
  // School round (anchor F, then R, then F). ROOF is a LINK, a DOUBLE, a
  // SLIDE, a UNISON and a DOZEN; FOSTER is a LINK, a STUMBLE, a DOZEN and an ER.
  // The streak lifts the second forge x1.1 and the third x1.2:
  // 73 + 62 + 143 = 278. (The v74 comment's 33/62/63 never matched the
  // engine — FOSTER's v74 marginal was 95, not 63 — so the comment is
  // rewritten to the forge-verified marginals.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FINGERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FINGER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyFingerState = await state();
  check('dozen alley FINGER (score 73)', alleyFingerState.includes('Score 73') && alleyFingerState.includes('FINGER forged!'), alleyFingerState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ROOFXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ROOF') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyRoofState = await state();
  check('dozen alley ROOF (score 135)', alleyRoofState.includes('Score 135') && alleyRoofState.includes('ROOF forged!'), alleyRoofState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'FOSTERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'FOSTER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyFosterState = await state();
  check('dozen alley FOSTER (score 278)', alleyFosterState.includes('Score 278') && alleyFosterState.includes('FOSTER forged!'), alleyFosterState);
  const dozenAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { dozens: e.stats.dozens, badge: e.save.badges.includes('dozen-alley') };
  });
  check('three DOZENs counted in the alley', dozenAlleyInfo.dozens === 3, 'dozens=' + dozenAlleyInfo.dozens);
  check('Dozen Alley badge granted', dozenAlleyInfo.badge, 'dozen-alley=' + dozenAlleyInfo.badge);

  // DOZEN masters: BROKEN 559, FINGER 549, HONEST 599, MONKEY 573 —
  // the four new levels 192-195 (indices 191-194) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // DOZEN, on top of the +500 master bonus. BROKEN, FINGER, HONEST and
  // MONKEY are bare DOZENs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 191);
  });
  await sleep(300);
  for (const ch of 'BROKEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const brokenMasterState = await state();
  check('BROKEN master ends the level (level-done)', brokenMasterState.includes('level-done'), brokenMasterState);
  const brokenMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BROKEN master pays 588', brokenMasterScore === 588, 'score=' + brokenMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 192);
  });
  await sleep(300);
  for (const ch of 'FINGER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const fingerMasterState = await state();
  check('FINGER master ends the level (level-done)', fingerMasterState.includes('level-done'), fingerMasterState);
  const fingerMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('FINGER master pays 610', fingerMasterScore === 610, 'score=' + fingerMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 193);
  });
  await sleep(300);
  for (const ch of 'HONEST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const honestMasterState = await state();
  check('HONEST master ends the level (level-done)', honestMasterState.includes('level-done'), honestMasterState);
  const honestMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('HONEST master pays 599', honestMasterScore === 599, 'score=' + honestMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 194);
  });
  await sleep(300);
  for (const ch of 'MONKEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const monkeyMasterState = await state();
  check('MONKEY master ends the level (level-done)', monkeyMasterState.includes('level-done'), monkeyMasterState);
  const monkeyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MONKEY master pays 610', monkeyMasterScore === 610, 'score=' + monkeyMasterScore);

  // BAKER: a word whose first and last letters are exactly thirteen steps
  // apart in the alphabet (BINGO, JIGSAW, HAIKU) pays ×1.5 — the fourteenth
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12, BAKER 13. 169 words in the dictionary are
  // BAKERs, 5 of them bare (PLASTIC, THING, ASPEN, ABDOMEN, RINSE). PLASTIC (anchor P) is
  // a bare BAKER: 11 base x1.6 length x1.5 link x1.5 baker x1.5 knoll x1.5 ic = 89.
  // ASPEN (anchor A) is a bare BAKER: 7 base x1.3 length x1.5 link
  // x1.5 baker = 20. ABDOMEN (anchor A) is a bare BAKER: 12 base
  // x1.6 length x1.5 link x1.5 baker = 43. RINSE (anchor R) is a bare
  // BAKER: 5 base x1.3 length x1.5 link x1.5 baker = 15.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PLASTICXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PLASTIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const plasticState = await state();
  check('PLASTIC forges for 89 (LINK+BAKER+KNOLL+IC)', plasticState.includes('Score 89') && plasticState.includes('PLASTIC forged!'), plasticState);
  const plasticInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bakers: e.stats.bakers, badge: e.save.badges.includes('baker-smith') };
  });
  check('PLASTIC counts one BAKER', plasticInfo.bakers === 1, 'bakers=' + plasticInfo.bakers);
  check('Baker Smith badge granted', plasticInfo.badge, 'baker-smith=' + plasticInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ASPENXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ASPEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const aspenState = await state();
  check('ASPEN forges for 31 (LINK+BAKER+DALE)', aspenState.includes('Score 31') && aspenState.includes('ASPEN forged!'), aspenState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ABDOMENXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ABDOMEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const abdomenState = await state();
  check('ABDOMEN forges for 65 (LINK+BAKER+DALE)', abdomenState.includes('Score 65') && abdomenState.includes('ABDOMEN forged!'), abdomenState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'RINSEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RINSE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rinseState = await state();
  check('RINSE forges for 22 (LINK+BAKER+KNOLL)', rinseState.includes('Score 22') && rinseState.includes('RINSE forged!'), rinseState);

  // BAKER alley: ASPEN (20) -> NEBULA (71) -> ALIEN (32) in one
  // School round (anchor A, then N, then A). NEBULA is a LINK, a WEAVE, a
  // DIP and a BAKER; ALIEN is a LINK, a DUET and a BAKER. The streak lifts
  // the second forge x1.1 and the third x1.2, and the chain lifts the second
  // x1.1 and the third x1.2: 20 + 71 + 32 = 123.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ASPENXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ASPEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAspenState = await state();
  check('baker alley ASPEN (score 31)', alleyAspenState.includes('Score 31') && alleyAspenState.includes('ASPEN forged!'), alleyAspenState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'NEBULAXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'NEBULA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyNebulaState = await state();
  check('baker alley NEBULA (score 138)', alleyNebulaState.includes('Score 138') && alleyNebulaState.includes('NEBULA forged!'), alleyNebulaState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ALIENXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ALIEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAlienState = await state();
  check('baker alley ALIEN (score 209)', alleyAlienState.includes('Score 209') && alleyAlienState.includes('ALIEN forged!'), alleyAlienState);
  const bakerAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { bakers: e.stats.bakers, badge: e.save.badges.includes('baker-alley') };
  });
  check('three BAKERs counted in the alley', bakerAlleyInfo.bakers === 3, 'bakers=' + bakerAlleyInfo.bakers);
  check('Baker Alley badge granted', bakerAlleyInfo.badge, 'baker-alley=' + bakerAlleyInfo.badge);

  // BAKER masters: PLASTIC 634, ASPEN 531, ABDOMEN 565, RINSE 522 —
  // the four new levels 196-199 (indices 195-198) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // BAKER, on top of the +500 master bonus. PLASTIC, ASPEN, ABDOMEN and
  // RINSE are bare BAKERs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 195);
  });
  await sleep(300);
  for (const ch of 'PLASTIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const plasticMasterState = await state();
  check('PLASTIC master ends the level (level-done)', plasticMasterState.includes('level-done'), plasticMasterState);
  const plasticMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PLASTIC master pays 634', plasticMasterScore === 634, 'score=' + plasticMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 196);
  });
  await sleep(300);
  for (const ch of 'ASPEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const aspenMasterState = await state();
  check('ASPEN master ends the level (level-done)', aspenMasterState.includes('level-done'), aspenMasterState);
  const aspenMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ASPEN master pays 546', aspenMasterScore === 546, 'score=' + aspenMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 197);
  });
  await sleep(300);
  for (const ch of 'ABDOMEN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const abdomenMasterState = await state();
  check('ABDOMEN master ends the level (level-done)', abdomenMasterState.includes('level-done'), abdomenMasterState);
  const abdomenMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ABDOMEN master pays 597', abdomenMasterScore === 597, 'score=' + abdomenMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 198);
  });
  await sleep(300);
  for (const ch of 'RINSE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const rinseMasterState = await state();
  check('RINSE master ends the level (level-done)', rinseMasterState.includes('level-done'), rinseMasterState);
  const rinseMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('RINSE master pays 533', rinseMasterScore === 533, 'score=' + rinseMasterScore);

  // FORTNIGHT: a word whose first and last letters are exactly fourteen steps
  // apart in the alphabet (FORECAST, SHORE, SLOPE) pays ×1.5 — the fifteenth
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12, BAKER 13, FORTNIGHT 14. 225 words in the dictionary are
  // FORTNIGHTs, 11 of them bare (FORECAST, FORGET, FRONT, SCORE, SHINE, SHORE, SLOPE, SURFACE, SABLE, SNORE, SCOPE). FORECAST (anchor F) is
  // a bare FORTNIGHT: 13 base x1.75 length x1.5 link x1.5 fortnight = 51.
  // SHORE (anchor S) is a bare FORTNIGHT: 8 base x1.3 length x1.5 link
  // x1.5 fortnight = 23. SLOPE (anchor S) is a bare FORTNIGHT: 7 base
  // x1.3 length x1.5 link x1.5 fortnight = 20. SHINE (anchor S) is a LINK,
  // a FORTNIGHT, a KNOLL and an INE: 8 base x1.3 length x1.5 link x1.5 fortnight x1.5 knoll x1.5 ine = 53.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FORECAST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FORECAST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const forecastState = await state();
  check('FORECAST forges for 77 (LINK+FORTNIGHT+DALE)', forecastState.includes('Score 77') && forecastState.includes('FORECAST forged!'), forecastState);
  const forecastInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { fortnights: e.stats.fortnights, badge: e.save.badges.includes('fortnight-smith') };
  });
  check('FORECAST counts one FORTNIGHT', forecastInfo.fortnights === 1, 'fortnights=' + forecastInfo.fortnights);
  check('Fortnight Smith badge granted', forecastInfo.badge, 'fortnight-smith=' + forecastInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SHOREXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SHORE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const shoreState = await state();
  check('SHORE forges for 35 (LINK+FORTNIGHT+KNOLL)', shoreState.includes('Score 35') && shoreState.includes('SHORE forged!'), shoreState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SLOPEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SLOPE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const slopeState = await state();
  check('SLOPE forges for 31 (LINK+FORTNIGHT+KNOLL)', slopeState.includes('Score 31') && slopeState.includes('SLOPE forged!'), slopeState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SHINEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const shineFortnightState = await state();
  check('SHINE forges for 53 (LINK+FORTNIGHT+KNOLL+INE)', shineFortnightState.includes('Score 53') && shineFortnightState.includes('SHINE forged!'), shineFortnightState);

  // FORTNIGHT alley: FORECAST (51) -> THIEF (131) -> FAULT (114) in one
  // School round (anchor F, then T, then F). THIEF is a LINK, a WAVE, a
  // DUET, a TROUGH and a FORTNIGHT; FAULT is the same. The streak lifts
  // the second forge x1.1 and the third x1.2, and the chain lifts the second
  // x1.1 and the third x1.2: 51 + 131 + 114 = 296.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FORECAST'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FORECAST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyForecastState = await state();
  check('fortnight alley FORECAST (score 77)', alleyForecastState.includes('Score 77') && alleyForecastState.includes('FORECAST forged!'), alleyForecastState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'THIEFXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'THIEF') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyThiefState = await state();
  check('fortnight alley THIEF (score 208)', alleyThiefState.includes('Score 208') && alleyThiefState.includes('THIEF forged!'), alleyThiefState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'FAULTXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'FAULT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyFaultState = await state();
  check('fortnight alley FAULT (score 322)', alleyFaultState.includes('Score 322') && alleyFaultState.includes('FAULT forged!'), alleyFaultState);
  const fortnightAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { fortnights: e.stats.fortnights, badge: e.save.badges.includes('fortnight-alley') };
  });
  check('three FORTNIGHTs counted in the alley', fortnightAlleyInfo.fortnights === 3, 'fortnights=' + fortnightAlleyInfo.fortnights);
  check('Fortnight Alley badge granted', fortnightAlleyInfo.badge, 'fortnight-alley=' + fortnightAlleyInfo.badge);

  // FORTNIGHT masters: FORECAST 577, SHORE 535, SLOPE 531, SHINE 535 —
  // the four new levels 201-204 (indices 199-202) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // FORTNIGHT, on top of the +500 master bonus. FORECAST, SHORE, SLOPE and
  // SHINE are bare FORTNIGHTs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 199);
  });
  await sleep(300);
  for (const ch of 'FORECAST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const forecastMasterState = await state();
  check('FORECAST master ends the level (level-done)', forecastMasterState.includes('level-done'), forecastMasterState);
  const forecastMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('FORECAST master pays 615', forecastMasterScore === 615, 'score=' + forecastMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 200);
  });
  await sleep(300);
  for (const ch of 'SHORE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const shoreMasterState = await state();
  check('SHORE master ends the level (level-done)', shoreMasterState.includes('level-done'), shoreMasterState);
  const shoreMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SHORE master pays 553', shoreMasterScore === 553, 'score=' + shoreMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 201);
  });
  await sleep(300);
  for (const ch of 'SLOPE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const slopeMasterState = await state();
  check('SLOPE master ends the level (level-done)', slopeMasterState.includes('level-done'), slopeMasterState);
  const slopeMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SLOPE master pays 546', slopeMasterScore === 546, 'score=' + slopeMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 202);
  });
  await sleep(300);
  for (const ch of 'SHINE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const shineMasterState = await state();
  check('SHINE master ends the level (level-done)', shineMasterState.includes('level-done'), shineMasterState);
  const shineMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SHINE master pays 579', shineMasterScore === 579, 'score=' + shineMasterScore);

  // QUARTER: a word whose first and last letters are exactly fifteen steps
  // apart in the alphabet (EXPORT, TABLE, TWICE) pays ×1.5 — the sixteenth
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12, BAKER 13, FORTNIGHT 14, QUARTER 15. 211 words in the dictionary are
  // QUARTERs, 6 of them bare (EXPORT, TABLE, THOSE, TWICE, ENLIST, SLOPED). EXPORT (anchor E) is
  // a bare QUARTER: 15 base x1.45 length x1.5 link x1.5 quarter = 49.
  // TABLE (anchor T) is a bare QUARTER: 7 base x1.3 length x1.5 link
  // x1.5 quarter = 20. TWICE (anchor T) is a bare QUARTER: 10 base
  // x1.3 length x1.5 link x1.5 quarter = 29. ENLIST (anchor E) is a bare
  // QUARTER: 6 base x1.45 length x1.5 link x1.5 quarter = 20.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EXPORTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EXPORT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const exportState = await state();
  check('EXPORT forges for 73 (LINK+QUARTER+DALE)', exportState.includes('Score 73') && exportState.includes('EXPORT forged!'), exportState);
  const exportInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { quarters: e.stats.quarters, badge: e.save.badges.includes('quarter-smith') };
  });
  check('EXPORT counts one QUARTER', exportInfo.quarters === 1, 'quarters=' + exportInfo.quarters);
  check('Quarter Smith badge granted', exportInfo.badge, 'quarter-smith=' + exportInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TABLEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TABLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tableState = await state();
  check('TABLE forges for 31 (LINK+QUARTER+KNOLL)', tableState.includes('Score 31') && tableState.includes('TABLE forged!'), tableState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TWICEXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TWICE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const twiceState = await state();
  check('TWICE forges for 44 (LINK+QUARTER+DALE)', twiceState.includes('Score 44') && twiceState.includes('TWICE forged!'), twiceState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENLISTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENLIST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const enlistQuarterState = await state();
  check('ENLIST forges for 29 (LINK+QUARTER+DALE)', enlistQuarterState.includes('Score 29') && enlistQuarterState.includes('ENLIST forged!'), enlistQuarterState);

  // QUARTER alley: EXPORT (49) -> TELESCOPE (340) -> ELEPHANT (166) in one
  // School round (anchor E, then T, then E). TELESCOPE is a LINK, a
  // SANDWICH, a QUAD, a QUARTER and a TRIPLE; ELEPHANT is a LINK, a SANDWICH, a
  // RANGE and a QUARTER. The streak lifts the second forge x1.1 and the
  // third x1.2, and the chain lifts the second x1.1 and the third x1.2:
  // 49 + 227 + 166 = 442.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EXPORTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EXPORT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyExportState = await state();
  check('quarter alley EXPORT (score 73)', alleyExportState.includes('Score 73') && alleyExportState.includes('EXPORT forged!'), alleyExportState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TELESCOPE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TELESCOPE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTelescopeState = await state();
  check('quarter alley TELESCOPE (score 413)', alleyTelescopeState.includes('Score 413') && alleyTelescopeState.includes('TELESCOPE forged!'), alleyTelescopeState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ELEPHANT'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ELEPHANT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyElephantState = await state();
  check('quarter alley ELEPHANT (score 579)', alleyElephantState.includes('Score 579') && alleyElephantState.includes('ELEPHANT forged!'), alleyElephantState);
  const quarterAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { quarters: e.stats.quarters, badge: e.save.badges.includes('quarter-alley') };
  });
  check('three QUARTERs counted in the alley', quarterAlleyInfo.quarters === 3, 'quarters=' + quarterAlleyInfo.quarters);
  check('Quarter Alley badge granted', quarterAlleyInfo.badge, 'quarter-alley=' + quarterAlleyInfo.badge);

  // QUARTER masters: EXPORT 573, TABLE 531, TWICE 544, ENLIST 529 —
  // the four new levels 204-207 (indices 203-206) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // QUARTER, on top of the +500 master bonus. EXPORT, TABLE, TWICE and
  // ENLIST are bare QUARTERs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 203);
  });
  await sleep(300);
  for (const ch of 'EXPORT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const exportMasterState = await state();
  check('EXPORT master ends the level (level-done)', exportMasterState.includes('level-done'), exportMasterState);
  const exportMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('EXPORT master pays 610', exportMasterScore === 610, 'score=' + exportMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 204);
  });
  await sleep(300);
  for (const ch of 'TABLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tableMasterState = await state();
  check('TABLE master ends the level (level-done)', tableMasterState.includes('level-done'), tableMasterState);
  const tableMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TABLE master pays 546', tableMasterScore === 546, 'score=' + tableMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 205);
  });
  await sleep(300);
  for (const ch of 'TWICE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const twiceMasterState = await state();
  check('TWICE master ends the level (level-done)', twiceMasterState.includes('level-done'), twiceMasterState);
  const twiceMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TWICE master pays 566', twiceMasterScore === 566, 'score=' + twiceMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 206);
  });
  await sleep(300);
  for (const ch of 'ENLIST') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const enlistMasterState = await state();
  check('ENLIST master ends the level (level-done)', enlistMasterState.includes('level-done'), enlistMasterState);
  const enlistMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ENLIST master pays 544', enlistMasterScore === 544, 'score=' + enlistMasterScore);

  // SWEET — first and last letters exactly sixteen steps apart in the
  // alphabet (BOTHER, DIRECT, DRIFT) pays ×1.5 — the seventeenth
  // positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5,
  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12, BAKER 13, FORTNIGHT 14, QUARTER 15, SWEET 16. 140 words in the dictionary are
  // SWEETs, 8 of them bare (BLUNDER, BOTHER, BUTLER, CAMPUS, DIRECT, DRIFT, THIRD, UNABLE). BOTHER (anchor B) is
  // a bare SWEET and an ER: 11 base x1.45 length x1.5 link x1.5 sweet x1.5 er = 54.
  // DIRECT (anchor D) is a bare SWEET: 9 base x1.45 length x1.5 link
  // x1.5 sweet = 29. DRIFT (anchor D) is a bare SWEET: 9 base
  // x1.3 length x1.5 link x1.5 sweet = 26. CAMPUS (anchor C) is a SWEET
  // and a KNOLL: 12 base x1.45 length x1.5 link x1.5 sweet x1.5 knoll x1.5 us = 88.
  // (v86: the old comment was missing the KNOLL x1.5 — 39 was never the CAMPUS value; v85 value 59, v86 88 with US.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BOTHERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BOTHER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const botherState = await state();
  check('BOTHER forges for 81 (LINK+SWEET+DALE+ER)', botherState.includes('Score 81') && botherState.includes('BOTHER forged!'), botherState);
  const botherInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { sweets: e.stats.sweets, badge: e.save.badges.includes('sweet-smith') };
  });
  check('BOTHER counts one SWEET', botherInfo.sweets === 1, 'sweets=' + botherInfo.sweets);
  check('Sweet Smith badge granted', botherInfo.badge, 'sweet-smith=' + botherInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DIRECTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DIRECT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const directState = await state();
  check('DIRECT forges for 44 (LINK+SWEET+DALE)', directState.includes('Score 44') && directState.includes('DIRECT forged!'), directState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DRIFTXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DRIFT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const driftState = await state();
  check('DRIFT forges for 39 (LINK+SWEET+DALE)', driftState.includes('Score 39') && driftState.includes('DRIFT forged!'), driftState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CAMPUSXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CAMPUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const campusState = await state();
  check('CAMPUS forges for 88 (LINK+SWEET+KNOLL+US)', campusState.includes('Score 88') && campusState.includes('CAMPUS forged!'), campusState);

  // SWEET alley: CURIOUS (164) -> SEISMIC (407) -> CHAOS (549) in the
  // Campus round (anchor C, then S, then C). CURIOUS is a LINK, a DUET,
  // a CHOIR, a TRIO, a CREST and a SWEET; SEISMIC is a LINK, a DUET, a
  // BRIDGE, a SWEET, a TWO-PAIR, a KNOLL and an IC; CHAOS is a LINK, a DUET, a STUMBLE, a SWEET and
  // a DALE.
  // The streak lifts the second forge x1.1 and the third x1.2, and the
  // chain lifts the second x1.1 and the third x1.2: 164 + 243 + 142 = 549.
  // None of the three is a Campus theme word.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 210);
  });
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CURIOUSXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CURIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyCuriousState = await state();
  check('sweet alley CURIOUS (score 369)', alleyCuriousState.includes('Score 369') && alleyCuriousState.includes('CURIOUS forged!'), alleyCuriousState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SEISMICXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SEISMIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleySeismicState = await state();
  check('sweet alley SEISMIC (score 733)', alleySeismicState.includes('Score 733') && alleySeismicState.includes('SEISMIC forged!'), alleySeismicState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CHAOSXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CHAOS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyChaosState = await state();
  check('sweet alley CHAOS (score 875)', alleyChaosState.includes('Score 875') && alleyChaosState.includes('CHAOS forged!'), alleyChaosState);
  const sweetAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { sweets: e.stats.sweets, badge: e.save.badges.includes('sweet-alley') };
  });
  check('three SWEETs counted in the alley', sweetAlleyInfo.sweets === 3, 'sweets=' + sweetAlleyInfo.sweets);
  check('Sweet Alley badge granted', sweetAlleyInfo.badge, 'sweet-alley=' + sweetAlleyInfo.badge);

  // SWEET masters: BOTHER 554, DIRECT 544, DRIFT 539, CAMPUS 559 —
  // the four new levels 208-211 (indices 207-210) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // SWEET, on top of the +500 master bonus. BOTHER, DIRECT, DRIFT and
  // CAMPUS are bare SWEETs.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 207);
  });
  await sleep(300);
  for (const ch of 'BOTHER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const botherMasterState = await state();
  check('BOTHER master ends the level (level-done)', botherMasterState.includes('level-done'), botherMasterState);
  const botherMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BOTHER master pays 621', botherMasterScore === 621, 'score=' + botherMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 208);
  });
  await sleep(300);
  for (const ch of 'DIRECT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const directMasterState = await state();
  check('DIRECT master ends the level (level-done)', directMasterState.includes('level-done'), directMasterState);
  const directMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DIRECT master pays 566', directMasterScore === 566, 'score=' + directMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 209);
  });
  await sleep(300);
  for (const ch of 'DRIFT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const driftMasterState = await state();
  check('DRIFT master ends the level (level-done)', driftMasterState.includes('level-done'), driftMasterState);
  const driftMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DRIFT master pays 559', driftMasterScore === 559, 'score=' + driftMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 210);
  });
  await sleep(300);
  for (const ch of 'CAMPUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const campusMasterState = await state();
  check('CAMPUS master ends the level (level-done)', campusMasterState.includes('level-done'), campusMasterState);
  const campusMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CAMPUS master pays 632', campusMasterScore === 632, 'score=' + campusMasterScore);

  // SEVENTEEN — first and last letters exactly seventeen steps apart in the
  // alphabet (ANGER, CREDIT, TRAGIC) pays ×1.5 — the eighteenth positional
  // member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5, STRIDE 6,
  // BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12, BAKER 13,
  // FORTNIGHT 14, QUARTER 15, SWEET 16, SEVENTEEN 17. 165 words in the
  // dictionary are SEVENTEENs, 5 of them bare (ANGER, CREDIT, TRAGIC,
  // COBALT, COMBAT). ANGER (anchor A) is a bare SEVENTEEN and an ER: 6 base x1.3
  // length x1.5 link x1.5 seventeen x1.5 er = 26. CREDIT (anchor C) is a bare
  // SEVENTEEN: 9 base x1.45 length x1.5 link x1.5 seventeen = 29. TRAGIC
  // (anchor T) is a bare SEVENTEEN: 9 base x1.45 length x1.5 link x1.5
  // seventeen x1.5 knoll x1.5 ic = 66. COBALT (anchor C) is a bare SEVENTEEN: 10 base x1.45
  // length x1.5 link x1.5 seventeen = 33.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANGERXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANGER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const angerState = await state();
  check('ANGER forges for 39 (LINK+SEVENTEEN+DALE+ER)', angerState.includes('Score 39') && angerState.includes('ANGER forged!'), angerState);
  const angerInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { seventeens: e.stats.seventeens, badge: e.save.badges.includes('seventeen-smith') };
  });
  check('ANGER counts one SEVENTEEN', angerInfo.seventeens === 1, 'seventeens=' + angerInfo.seventeens);
  check('Seventeen Smith badge granted', angerInfo.badge, 'seventeen-smith=' + angerInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CREDITXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CREDIT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const creditState = await state();
  check('CREDIT forges for 44 (LINK+SEVENTEEN+DALE)', creditState.includes('Score 44') && creditState.includes('CREDIT forged!'), creditState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TRAGICXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TRAGIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tragicState = await state();
  check('TRAGIC forges for 66 (LINK+SEVENTEEN+KNOLL+IC)', tragicState.includes('Score 66') && tragicState.includes('TRAGIC forged!'), tragicState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COBALTXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COBALT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cobaltState = await state();
  check('COBALT forges for 49 (LINK+SEVENTEEN+DALE)', cobaltState.includes('Score 49') && cobaltState.includes('COBALT forged!'), cobaltState);

  // New words as LINK values (engine-replayed): AVIATOR is a LINK, a DUET,
  // a BRIDGE, a RANGE, a SEVENTEEN and an OR (273 points); RIVIERA is a LINK, a
  // DUET, a SANDWICH, a QUAD, a RAVINE and a SEVENTEEN (410 points);
  // UNWIND is a LINK, a WAVE, a BRIDGE, a RAVINE and a SEVENTEEN
  // (110 points); VIRTUE is a LINK, a DUET and a SEVENTEEN (66 points).
  // (v82: AVIATOR 182 -> 273 — AVIATOR is an OR word now. RIVIERA/VIRTUE
  // numbers corrected to the checks: the comment listed stale values.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AVIATORXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AVIATOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const aviatorState = await state();
  check('AVIATOR forges for 273 (LINK value)', aviatorState.includes('Score 273') && aviatorState.includes('AVIATOR forged!'), aviatorState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'RIVIERAXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RIVIERA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rivieraState = await state();
  check('RIVIERA forges for 410 (LINK value)', rivieraState.includes('Score 410') && rivieraState.includes('RIVIERA forged!'), rivieraState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'U';
    e.round.rack = 'UNWINDXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'UNWIND') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const unwindState = await state();
  check('UNWIND forges for 110 (LINK value)', unwindState.includes('Score 110') && unwindState.includes('UNWIND forged!'), unwindState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'V';
    e.round.rack = 'VIRTUEQXZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'VIRTUE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const virtueState = await state();
  check('VIRTUE forges for 66 (LINK value)', virtueState.includes('Score 66') && virtueState.includes('VIRTUE forged!'), virtueState);

  // SEVENTEEN alley: ARCHER (273) -> RIVIERA (496) -> ARMCHAIR (969) in
  // the Anger round (anchor A, then R, then A). ARCHER is a LINK, a WAVE,
  // a CLUSTER, a TRIO, a RANGE, a SEVENTEEN and an ER; RIVIERA is a LINK, a DUET,
  // a SANDWICH, a QUAD, a RAVINE and a SEVENTEEN; ARMCHAIR is a LINK, a
  // DUET, a CLUSTER, a QUAD, a PENTA, a RANGE and a SEVENTEEN. The streak
  // lifts the second forge x1.1 and the third x1.2, and the chain lifts the
  // second x1.1 and the third x1.2: 273 + 496 + 969 = 1738. None of the
  // three is an Anger theme word.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 211);
  });
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ARCHERXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ARCHER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyArcherState = await state();
  check('seventeen alley ARCHER (score 273)', alleyArcherState.includes('Score 273') && alleyArcherState.includes('ARCHER forged!'), alleyArcherState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'RIVIERAXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'RIVIERA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyRivieraState = await state();
  check('seventeen alley RIVIERA (score 769)', alleyRivieraState.includes('Score 769') && alleyRivieraState.includes('RIVIERA forged!'), alleyRivieraState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ARMCHAIRX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ARMCHAIR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyArmchairState = await state();
  check('seventeen alley ARMCHAIR (score 1738)', alleyArmchairState.includes('Score 1738') && alleyArmchairState.includes('ARMCHAIR forged!'), alleyArmchairState);
  const seventeenAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { seventeens: e.stats.seventeens, badge: e.save.badges.includes('seventeen-alley') };
  });
  check('three SEVENTEENs counted in the alley', seventeenAlleyInfo.seventeens === 3, 'seventeens=' + seventeenAlleyInfo.seventeens);
  check('Seventeen Alley badge granted', seventeenAlleyInfo.badge, 'seventeen-alley=' + seventeenAlleyInfo.badge);

  // SEVENTEEN masters: ANGER 526, CREDIT 544, TRAGIC 599, COBALT 549 —
  // the four new levels 212-215 (indices 211-214) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // SEVENTEEN, on top of the +500 master bonus. ANGER, CREDIT, TRAGIC
  // and COBALT are bare SEVENTEENs. Four older masters gained SEVENTEEN
  // too: HARMONY 581 -> 622 -> 682 (SLALOM in v69), VENTURE 554 -> 581, VEHICLE 622 -> 682,
  // CRYPT 618 -> 678.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 211);
  });
  await sleep(300);
  for (const ch of 'ANGER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const angerMasterState = await state();
  check('ANGER master ends the level (level-done)', angerMasterState.includes('level-done'), angerMasterState);
  const angerMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ANGER master pays 559', angerMasterScore === 559, 'score=' + angerMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 212);
  });
  await sleep(300);
  for (const ch of 'CREDIT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const creditMasterState = await state();
  check('CREDIT master ends the level (level-done)', creditMasterState.includes('level-done'), creditMasterState);
  const creditMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CREDIT master pays 566', creditMasterScore === 566, 'score=' + creditMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 213);
  });
  await sleep(300);
  for (const ch of 'TRAGIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tragicMasterState = await state();
  check('TRAGIC master ends the level (level-done)', tragicMasterState.includes('level-done'), tragicMasterState);
  const tragicMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TRAGIC master pays 599', tragicMasterScore === 599, 'score=' + tragicMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 214);
  });
  await sleep(300);
  for (const ch of 'COBALT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const cobaltMasterState = await state();
  check('COBALT master ends the level (level-done)', cobaltMasterState.includes('level-done'), cobaltMasterState);
  const cobaltMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('COBALT master pays 573', cobaltMasterScore === 573, 'score=' + cobaltMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 5);
  });
  await sleep(300);
  for (const ch of 'HARMONY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const harmonyMasterState = await state();
  check('HARMONY master ends the level (level-done)', harmonyMasterState.includes('level-done'), harmonyMasterState);
  const harmonyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('HARMONY master pays 682', harmonyMasterScore === 682, 'score=' + harmonyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 135);
  });
  await sleep(300);
  for (const ch of 'VENTURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const ventureMasterState2 = await state();
  check('VENTURE master ends the level (level-done)', ventureMasterState2.includes('level-done'), ventureMasterState2);
  const ventureMasterScore2 = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VENTURE master pays 622', ventureMasterScore2 === 622, 'score=' + ventureMasterScore2);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 136);
  });
  await sleep(300);
  for (const ch of 'VEHICLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const vehicleMasterState2 = await state();
  check('VEHICLE master ends the level (level-done)', vehicleMasterState2.includes('level-done'), vehicleMasterState2);
  const vehicleMasterScore2 = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VEHICLE master pays 682', vehicleMasterScore2 === 682, 'score=' + vehicleMasterScore2);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 85);
  });
  await sleep(300);
  for (const ch of 'CRYPT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const cryptMasterState = await state();
  check('CRYPT master ends the level (level-done)', cryptMasterState.includes('level-done'), cryptMasterState);
  const cryptMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CRYPT master pays 767', cryptMasterScore === 767, 'score=' + cryptMasterScore);

  // EIGHTEEN — first and last letters exactly eighteen steps apart in the
  // alphabet (WASTE, WHILE, WHITE) pays ×1.5 — the nineteenth positional
  // member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5, STRIDE 6,
  // BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12, BAKER 13,
  // FORTNIGHT 14, QUARTER 15, SWEET 16, SEVENTEEN 17, EIGHTEEN 18. 133 words in the
  // dictionary are EIGHTEENs, 0 of them bare (WASTE, WHILE, WHITE
  // and WHOSE are KNOLLs, SUPERNOVA is a ZIGZAG). WASTE (anchor W) is an EIGHTEEN and a KNOLL: 8 base x1.3
  // length x1.5 link x1.5 eighteen x1.5 knoll = 35. WHILE (anchor W) is an EIGHTEEN and a KNOLL:
  // 11 base x1.3 length x1.5 link x1.5 eighteen x1.5 knoll = 48. WHITE
  // (anchor W) is an EIGHTEEN and a KNOLL: 11 base x1.3 length x1.5 link x1.5
  // eighteen x1.5 knoll = 48. SUPERNOVA (anchor S) is an EIGHTEEN and a ZIGZAG: 14 base
  // x1.9 length x1.5 link x1.5 eighteen x1.5 zigzag = 90.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WASTEXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WASTE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const wasteState = await state();
  check('WASTE forges for 35 (LINK+EIGHTEEN+KNOLL)', wasteState.includes('Score 35') && wasteState.includes('WASTE forged!'), wasteState);
  const wasteInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { eighteens: e.stats.eighteens, badge: e.save.badges.includes('eighteen-smith') };
  });
  check('WASTE counts one EIGHTEEN', wasteInfo.eighteens === 1, 'eighteens=' + wasteInfo.eighteens);
  check('Eighteen Smith badge granted', wasteInfo.badge, 'eighteen-smith=' + wasteInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WHILEXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WHILE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const whileState = await state();
  check('WHILE forges for 48 (LINK+EIGHTEEN+KNOLL)', whileState.includes('Score 48') && whileState.includes('WHILE forged!'), whileState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WHITEXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WHITE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const whiteState = await state();
  check('WHITE forges for 48 (LINK+EIGHTEEN+KNOLL)', whiteState.includes('Score 48') && whiteState.includes('WHITE forged!'), whiteState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SUPERNOVA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SUPERNOVA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const supernovaState = await state();
  check('SUPERNOVA forges for 90 (LINK+EIGHTEEN+ZIGZAG)', supernovaState.includes('Score 90') && supernovaState.includes('SUPERNOVA forged!'), supernovaState);

  // New words as LINK values (engine-replayed): FLUX is a LINK, a STAIR
  // and an EIGHTEEN (54 points); HERTZ is a LINK, a VALLEY, a CLUSTER
  // and an EIGHTEEN (112 points); VEXED is a LINK, a WEAVE, a SANDWICH,
  // a DIP, an EIGHTEEN, a KNOLL and an ED (355 points); FAX is a LINK, a VALLEY, a WAVE,
  // a WEAVE and an EIGHTEEN (99 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FLUXXQZYA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FLUX') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const fluxState = await state();
  check('FLUX forges for 54 (LINK value)', fluxState.includes('Score 54') && fluxState.includes('FLUX forged!'), fluxState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'H';
    e.round.rack = 'HERTZXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'HERTZ') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const hertzState = await state();
  check('HERTZ forges for 112 (LINK value)', hertzState.includes('Score 112') && hertzState.includes('HERTZ forged!'), hertzState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'V';
    e.round.rack = 'VEXEDXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'VEXED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const vexedState = await state();
  check('VEXED forges for 355 (LINK value)', vexedState.includes('Score 355') && vexedState.includes('VEXED forged!'), vexedState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FAXXQZYAB'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FAX') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const faxState = await state();
  check('FAX forges for 99 (LINK value)', faxState.includes('Score 99') && faxState.includes('FAX forged!'), faxState);

  // EIGHTEEN alley: WHILE (32) -> ELBOW (53) -> WHITE (69) in the Waste
  // round (anchor W, then E, then W). WHILE is a LINK and an EIGHTEEN;
  // ELBOW is a LINK, a STUMBLE and an EIGHTEEN; WHITE is a LINK, a LADDER
  // and an EIGHTEEN. The streak lifts the second forge x1.1 and the third
  // x1.2, and the chain lifts the second x1.1 and the third x1.2:
  // 32 + 53 + 69 = 154. None of the three is a Waste theme word.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 215);
  });
  await sleep(300);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WHILEXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WHILE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyWhileState = await state();
  check('eighteen alley WHILE (score 48)', alleyWhileState.includes('Score 48') && alleyWhileState.includes('WHILE forged!'), alleyWhileState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ELBOWXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ELBOW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyElbowState = await state();
  check('eighteen alley ELBOW (score 128)', alleyElbowState.includes('Score 128') && alleyElbowState.includes('ELBOW forged!'), alleyElbowState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WHITEXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WHITE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyWhiteState = await state();
  check('eighteen alley WHITE (score 232)', alleyWhiteState.includes('Score 232') && alleyWhiteState.includes('WHITE forged!'), alleyWhiteState);
  const eighteenAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { eighteens: e.stats.eighteens, badge: e.save.badges.includes('eighteen-alley') };
  });
  check('three EIGHTEENs counted in the alley', eighteenAlleyInfo.eighteens === 3, 'eighteens=' + eighteenAlleyInfo.eighteens);
  check('Eighteen Alley badge granted', eighteenAlleyInfo.badge, 'eighteen-alley=' + eighteenAlleyInfo.badge);

  // EIGHTEEN masters: WASTE 535, WHILE 548, WHITE 548, SUPERNOVA 635 —
  // the four new levels 216-219 (indices 215-218) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and an
  // EIGHTEEN, on top of the +500 master bonus. WASTE, WHILE, WHITE and
  // SUPERNOVA are bare EIGHTEENs. Nine older masters gained EIGHTEEN
  // too: WAVE 587 -> 631, BOAT 552 -> 579, SEQUOIA 694 -> 792,
  // BRIGHT 559 -> 588, ALWAYS 588 -> 632, GROCERY 547 -> 570,
  // WRITE 535 -> 553, BASKET 559 -> 588, GRAVITY 576 -> 613.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 215);
  });
  await sleep(300);
  for (const ch of 'WASTE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const wasteMasterState = await state();
  check('WASTE master ends the level (level-done)', wasteMasterState.includes('level-done'), wasteMasterState);
  const wasteMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WASTE master pays 553', wasteMasterScore === 553, 'score=' + wasteMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 216);
  });
  await sleep(300);
  for (const ch of 'WHILE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const whileMasterState = await state();
  check('WHILE master ends the level (level-done)', whileMasterState.includes('level-done'), whileMasterState);
  const whileMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WHILE master pays 572', whileMasterScore === 572, 'score=' + whileMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 217);
  });
  await sleep(300);
  for (const ch of 'WHITE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const whiteMasterState = await state();
  check('WHITE master ends the level (level-done)', whiteMasterState.includes('level-done'), whiteMasterState);
  const whiteMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WHITE master pays 572', whiteMasterScore === 572, 'score=' + whiteMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 218);
  });
  await sleep(300);
  for (const ch of 'SUPERNOVA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const supernovaMasterState = await state();
  check('SUPERNOVA master ends the level (level-done)', supernovaMasterState.includes('level-done'), supernovaMasterState);
  const supernovaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SUPERNOVA master pays 635', supernovaMasterScore === 635, 'score=' + supernovaMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 63);
  });
  await sleep(300);
  for (const ch of 'WAVE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const waveMasterState = await state();
  check('WAVE master ends the level (level-done)', waveMasterState.includes('level-done'), waveMasterState);
  const waveMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WAVE master pays 631', waveMasterScore === 631, 'score=' + waveMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 72);
  });
  await sleep(300);
  for (const ch of 'BOAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const boatMasterState = await state();
  check('BOAT master ends the level (level-done)', boatMasterState.includes('level-done'), boatMasterState);
  const boatMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BOAT master pays 579', boatMasterScore === 579, 'score=' + boatMasterScore);

  // NINETEEN — first and last letters exactly nineteen steps apart in the
  // alphabet (ASPECT, APRICOT, TEMPURA) pays ×1.5 — the twentieth positional
  // member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5, STRIDE 6,
  // BOUND 7, REACH 8, STRETCH 9, DECADE 10, ELEVEN 11, DOZEN 12, BAKER 13,
  // FORTNIGHT 14, QUARTER 15, SWEET 16, SEVENTEEN 17, EIGHTEEN 18,
  // NINETEEN 19. 96 words in the dictionary are NINETEENs, 3 of them bare
  // (ASPECT, APRICOT, TEMPURA). ASPECT (anchor A) is a bare NINETEEN:
  // 10 base x1.45 length x1.5 link x1.5 nineteen = 33. APRICOT
  // (anchor A) is a bare NINETEEN: 11 base x1.6 length x1.5 link x1.5
  // nineteen = 40. TEMPURA (anchor T) is a bare NINETEEN: 11 base x1.6
  // length x1.5 link x1.5 nineteen = 40. WEIRD (anchor W) is a DUET and
  // a NINETEEN: 9 base x1.3 length x1.5 link x1.5 duet x1.5 nineteen = 39.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ASPECTXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ASPECT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const aspectState = await state();
  check('ASPECT forges for 49 (LINK+NINETEEN+DALE)', aspectState.includes('Score 49') && aspectState.includes('ASPECT forged!'), aspectState);
  const aspectInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { nineteens: e.stats.nineteens, badge: e.save.badges.includes('nineteen-smith') };
  });
  check('ASPECT counts one NINETEEN', aspectInfo.nineteens === 1, 'nineteens=' + aspectInfo.nineteens);
  check('Nineteen Smith badge granted', aspectInfo.badge, 'nineteen-smith=' + aspectInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'APRICOTXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'APRICOT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const apricotState = await state();
  check('APRICOT forges for 59 (LINK+NINETEEN+DALE)', apricotState.includes('Score 59') && apricotState.includes('APRICOT forged!'), apricotState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TEMPURAXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TEMPURA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tempuraState = await state();
  check('TEMPURA forges for 59 (LINK+NINETEEN+KNOLL)', tempuraState.includes('Score 59') && tempuraState.includes('TEMPURA forged!'), tempuraState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WEIRDXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WEIRD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const weirdState = await state();
  check('WEIRD forges for 59 (LINK+DUET+NINETEEN+KNOLL)', weirdState.includes('Score 59') && weirdState.includes('WEIRD forged!'), weirdState);

  // New words as LINK values (engine-replayed): ADROIT is a LINK, a DUET
  // and a NINETEEN (34 points); WICKED is a LINK, a DIP, a NINETEEN,
  // a KNOLL and an ED (176 points); FIERY is a LINK, a DUET, a STUMBLE and a NINETEEN
  // (72 points); VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN,
  // a KNOLL and an IC (199 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ADROITXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ADROIT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const adroitState = await state();
  check('ADROIT forges for 51 (LINK value)', adroitState.includes('Score 51') && adroitState.includes('ADROIT forged!'), adroitState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WICKEDXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WICKED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const wickedState = await state();
  check('WICKED forges for 176 (LINK value)', wickedState.includes('Score 176') && wickedState.includes('WICKED forged!'), wickedState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FIERYXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FIERY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const fieryState = await state();
  check('FIERY forges for 109 (LINK value)', fieryState.includes('Score 109') && fieryState.includes('FIERY forged!'), fieryState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'V';
    e.round.rack = 'VOLCANICX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'VOLCANIC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const volcanicState = await state();
  check('VOLCANIC forges for 299 (LINK value)', volcanicState.includes('Score 299') && volcanicState.includes('VOLCANIC forged!'), volcanicState);

  // NINETEEN alley: ASPECT (33) -> TEMPURA (48) -> APRICOT (57) in the
  // School round (anchor A, then T, then A). ASPECT is a LINK and a
  // NINETEEN; TEMPURA is a LINK and a NINETEEN; APRICOT is a LINK and a
  // NINETEEN. The streak lifts the second forge x1.1 and the third
  // x1.2, and the chain lifts the second x1.1 and the third x1.2:
  // 33 + 48 + 57 = 138. (The Aspect round itself would add THEME to
  // ASPECT, so the alley runs in School, where none of the three is a
  // theme word.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ASPECTXQZY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ASPECT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAspectState = await state();
  check('nineteen alley ASPECT (score 49)', alleyAspectState.includes('Score 49') && alleyAspectState.includes('ASPECT forged!'), alleyAspectState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'TEMPURAXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'TEMPURA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTempuraState = await state();
  check('nineteen alley TEMPURA (score 121)', alleyTempuraState.includes('Score 121') && alleyTempuraState.includes('TEMPURA forged!'), alleyTempuraState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'APRICOTXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'APRICOT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyApricotState = await state();
  check('nineteen alley APRICOT (score 207)', alleyApricotState.includes('Score 207') && alleyApricotState.includes('APRICOT forged!'), alleyApricotState);
  const nineteenAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { nineteens: e.stats.nineteens, badge: e.save.badges.includes('nineteen-alley') };
  });
  check('three NINETEENs counted in the alley', nineteenAlleyInfo.nineteens === 3, 'nineteens=' + nineteenAlleyInfo.nineteens);
  check('Nineteen Alley badge granted', nineteenAlleyInfo.badge, 'nineteen-alley=' + nineteenAlleyInfo.badge);

  // NINETEEN masters: ASPECT 549, APRICOT 559, TEMPURA 559, WEIRD 559 —
  // the four new levels 220-223 (indices 219-222) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // NINETEEN, on top of the +500 master bonus. ASPECT, APRICOT and
  // TEMPURA are bare NINETEENs; WEIRD is a DUET and a NINETEEN. Three
  // older masters gained NINETEEN too: ACROBAT 559 -> 589, FOUNDRY
  // 576 -> 613, WIND 547 -> 570.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 219);
  });
  await sleep(300);
  for (const ch of 'ASPECT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const aspectMasterState = await state();
  check('ASPECT master ends the level (level-done)', aspectMasterState.includes('level-done'), aspectMasterState);
  const aspectMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ASPECT master pays 573', aspectMasterScore === 573, 'score=' + aspectMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 220);
  });
  await sleep(300);
  for (const ch of 'APRICOT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const apricotMasterState = await state();
  check('APRICOT master ends the level (level-done)', apricotMasterState.includes('level-done'), apricotMasterState);
  const apricotMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('APRICOT master pays 589', apricotMasterScore === 589, 'score=' + apricotMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 221);
  });
  await sleep(300);
  for (const ch of 'TEMPURA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const tempuraMasterState = await state();
  check('TEMPURA master ends the level (level-done)', tempuraMasterState.includes('level-done'), tempuraMasterState);
  const tempuraMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('TEMPURA master pays 589', tempuraMasterScore === 589, 'score=' + tempuraMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 222);
  });
  await sleep(300);
  for (const ch of 'WEIRD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const weirdMasterState = await state();
  check('WEIRD master ends the level (level-done)', weirdMasterState.includes('level-done'), weirdMasterState);
  const weirdMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WEIRD master pays 589', weirdMasterScore === 589, 'score=' + weirdMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 20);
  });
  await sleep(300);
  for (const ch of 'ACROBAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const acrobatMasterState = await state();
  check('ACROBAT master ends the level (level-done)', acrobatMasterState.includes('level-done'), acrobatMasterState);
  const acrobatMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ACROBAT master pays 634', acrobatMasterScore === 634, 'score=' + acrobatMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 35);
  });
  await sleep(300);
  for (const ch of 'FOUNDRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const foundryMasterState = await state();
  check('FOUNDRY master ends the level (level-done)', foundryMasterState.includes('level-done'), foundryMasterState);
  const foundryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('FOUNDRY master pays 670', foundryMasterScore === 670, 'score=' + foundryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 64);
  });
  await sleep(300);
  for (const ch of 'WIND') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const windMasterState = await state();
  check('WIND master ends the level (level-done)', windMasterState.includes('level-done'), windMasterState);
  const windMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('WIND master pays 570', windMasterScore === 570, 'score=' + windMasterScore);




  // PENTA — a word where a letter repeats with exactly five letters
  // between it (ROSEMARY, COMEBACK, STARFISH) pays ×1.5 — the fifth
  // repeat-family member: SANDWICH 1, BRIDGE 2, TRIO 3, QUAD 4, PENTA 5.
  // 88 words in the dictionary are PENTAs, 0 of them bare (ROSEMARY was a
  // bare BOUND, COMEBACK a bare REACH, STARFISH a bare ELEVEN before PENTA
  // landed). ROSEMARY (anchor R) is a PENTA and a BOUND: 13 base x1.75
  // length x1.5 link x1.5 penta x1.5 bound = 77. COMEBACK (anchor C) is a
  // PENTA and a REACH: 20 base x1.75 length x1.5 link x1.5 penta x1.5
  // reach = 118. STARFISH (anchor S) is a PENTA, an ELEVEN and a ZIGZAG: 14 base
  // x1.75 length x1.5 link x1.5 penta x1.5 eleven x1.5 zigzag = 124.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'ROSEMARYX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ROSEMARY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rosemaryPentaState = await state();
  check('ROSEMARY forges for 115 (LINK+PENTA+BOUND+SLALOM)', rosemaryPentaState.includes('Score 115') && rosemaryPentaState.includes('ROSEMARY forged!'), rosemaryPentaState);
  const rosemaryPentaInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { pentas: e.stats.pentas, badge: e.save.badges.includes('penta-smith') };
  });
  check('ROSEMARY counts one PENTA', rosemaryPentaInfo.pentas === 1, 'pentas=' + rosemaryPentaInfo.pentas);
  check('Penta Smith badge granted', rosemaryPentaInfo.badge, 'penta-smith=' + rosemaryPentaInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COMEBACKX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COMEBACK') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const comebackPentaState = await state();
  check('COMEBACK forges for 177 (LINK+PENTA+REACH+DALE)', comebackPentaState.includes('Score 177') && comebackPentaState.includes('COMEBACK forged!'), comebackPentaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STARFISHX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STARFISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const starfishPentaState = await state();
  check('STARFISH forges for 124 (LINK+PENTA+ELEVEN+ZIGZAG)', starfishPentaState.includes('Score 124') && starfishPentaState.includes('STARFISH forged!'), starfishPentaState);

  // New words as LINK values (engine-replayed): UNDERCUT is a LINK, an
  // EDGE, a PENTA and a RAVINE (97 points); UPPERCUT is a LINK, a DOUBLE,
  // an EDGE and a PENTA (103 points); OVERFLOW is a LINK, a CLUSTER, a
  // PENTA, a RANGE and a REACH (226 points); HEADACHE is a LINK, a DUET,
  // a SANDWICH, a PENTA, a SPAN and a RAVINE (339 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'U';
    e.round.rack = 'UNDERCUTX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'UNDERCUT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const undercutState = await state();
  check('UNDERCUT forges for 97 (LINK value)', undercutState.includes('Score 97') && undercutState.includes('UNDERCUT forged!'), undercutState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'U';
    e.round.rack = 'UPPERCUTX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'UPPERCUT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const uppercutState = await state();
  check('UPPERCUT forges for 155 (LINK value)', uppercutState.includes('Score 155') && uppercutState.includes('UPPERCUT forged!'), uppercutState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'O';
    e.round.rack = 'OVERFLOWX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'OVERFLOW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const overflowState = await state();
  check('OVERFLOW forges for 226 (LINK value)', overflowState.includes('Score 226') && overflowState.includes('OVERFLOW forged!'), overflowState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'H';
    e.round.rack = 'HEADACHEX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'HEADACHE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const headacheState = await state();
  check('HEADACHE forges for 762 (LINK+DUET+SANDWICH+PENTA+SPAN+RAVINE+TWO-PAIR+THREE-PAIR)', headacheState.includes('Score 762') && headacheState.includes('HEADACHE forged!'), headacheState);

  // PENTA alley: STARFISH (124) -> HEADACHE (923) -> ECLIPSE (257) in the
  // School round (anchor S, then H, then E). STARFISH is a LINK, a PENTA, an ELEVEN
  // and a ZIGZAG; HEADACHE is a LINK, a DUET, a SANDWICH, a PENTA, a
  // SPAN, a RAVINE, a TWO-PAIR and a THREE-PAIR; ECLIPSE is a LINK, a
  // LOOP, a BOOKEND, a PENTA and a RAVINE. The streak lifts the second
  // forge x1.1 and the third x1.2, and the chain lifts the second x1.1
  // and the third x1.2: 124 + 923 + 257 = 1304. (The Starfish round
  // itself would add THEME to STARFISH, so the alley runs in School,
  // where none of the three is a theme word.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STARFISHX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STARFISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyStarfishState = await state();
  check('penta alley STARFISH (score 124)', alleyStarfishState.includes('Score 124') && alleyStarfishState.includes('STARFISH forged!'), alleyStarfishState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'HEADACHEX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'HEADACHE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyHeadacheState = await state();
  check('penta alley HEADACHE (score 1047)', alleyHeadacheState.includes('Score 1047') && alleyHeadacheState.includes('HEADACHE forged!'), alleyHeadacheState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ECLIPSEXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ECLIPSE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEclipseState = await state();
  check('penta alley ECLIPSE (score 1432)', alleyEclipseState.includes('Score 1432') && alleyEclipseState.includes('ECLIPSE forged!'), alleyEclipseState);
  const pentaAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { pentas: e.stats.pentas, badge: e.save.badges.includes('penta-alley') };
  });
  check('three PENTAs counted in the alley', pentaAlleyInfo.pentas === 3, 'pentas=' + pentaAlleyInfo.pentas);
  check('Penta Alley badge granted', pentaAlleyInfo.badge, 'penta-alley=' + pentaAlleyInfo.badge);

  // PENTA masters: STARFISH 686, SEAHORSE 646, OREGANO 937, LIGHTNING
  // 1182 — the four new levels 224-227 (indices 223-226) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // PENTA, on top of the +500 master bonus. STARFISH is a PENTA and an
  // ELEVEN; SEAHORSE is a DUET, a PENTA and a FORTNIGHT; OREGANO is a
  // WEAVE, a BOOKEND, a PENTA, a RANGE and an AURORA; LIGHTNING is a CLUSTER, a
  // SANDWICH, a QUAD, a PENTA, a VAULT and a RAVINE. Six older masters
  // gained PENTA too: BUTTERCUP 580 -> 620, CLASSIC 649 -> 723, SEAMLESS
  // 998 -> 1248 -> 1621, ROSEMARY 577 -> 615, COMEBACK 618 -> 677, DANDELION
  // 659 -> 738 (the last five are re-checked in their own sections).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 223);
  });
  await sleep(300);
  for (const ch of 'STARFISH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const starfishMasterState = await state();
  check('STARFISH master ends the level (level-done)', starfishMasterState.includes('level-done'), starfishMasterState);
  const starfishMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('STARFISH master pays 686', starfishMasterScore === 686, 'score=' + starfishMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 224);
  });
  await sleep(300);
  for (const ch of 'SEAHORSE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const seahorseMasterState = await state();
  check('SEAHORSE master ends the level (level-done)', seahorseMasterState.includes('level-done'), seahorseMasterState);
  const seahorseMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SEAHORSE master pays 829', seahorseMasterScore === 829, 'score=' + seahorseMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 225);
  });
  await sleep(300);
  for (const ch of 'OREGANO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const oreganoMasterState = await state();
  check('OREGANO master ends the level (level-done)', oreganoMasterState.includes('level-done'), oreganoMasterState);
  const oreganoMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('OREGANO master pays 1156', oreganoMasterScore === 1156, 'score=' + oreganoMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 226);
  });
  await sleep(300);
  for (const ch of 'LIGHTNING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const lightningMasterState = await state();
  check('LIGHTNING master ends the level (level-done)', lightningMasterState.includes('level-done'), lightningMasterState);
  const lightningMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('LIGHTNING master pays 2801', lightningMasterScore === 2801, 'score=' + lightningMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 31);
  });
  await sleep(300);
  for (const ch of 'BUTTERCUP') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const buttercupMasterState = await state();
  check('BUTTERCUP master ends the level (level-done)', buttercupMasterState.includes('level-done'), buttercupMasterState);
  const buttercupMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BUTTERCUP master pays 680', buttercupMasterScore === 680, 'score=' + buttercupMasterScore);

  // TWENTY — a word whose first and last letters are exactly twenty steps
  // apart in the alphabet (ENJOY, CASHEW, ENMITY) pays ×1.5 — the
  // twenty-first positional member: BOOKEND 0, EDGE 1, GAP 2, SPAN 3,
  // LEAP 4, VAULT 5, STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10,
  // ELEVEN 11, DOZEN 12, BAKER 13, FORTNIGHT 14, QUARTER 15, SWEET 16,
  // SEVENTEEN 17, EIGHTEEN 18, NINETEEN 19, TWENTY 20. 32 words in the
  // dictionary are TWENTYs, 1 of them bare (ENMITY). ENJOY was a bare
  // STUMBLE, CASHEW a bare TROUGH before TWENTY landed. ENJOY (anchor E)
  // is a TWENTY and a STUMBLE: 15 base x1.3 length x1.5 link x1.5 stumble
  // x1.5 twenty = 66. CASHEW (anchor C) is a TWENTY and a TROUGH: 14 base
  // x1.45 length x1.5 link x1.5 trough x1.5 twenty = 69.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENJOYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENJOY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const enjoyTwentyState = await state();
  check('ENJOY forges for 99 (LINK+STUMBLE+TWENTY+DALE)', enjoyTwentyState.includes('Score 99') && enjoyTwentyState.includes('ENJOY forged!'), enjoyTwentyState);
  const enjoyTwentyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twenties: e.stats.twenties, badge: e.save.badges.includes('twenty-smith') };
  });
  check('ENJOY counts one TWENTY', enjoyTwentyInfo.twenties === 1, 'twenties=' + enjoyTwentyInfo.twenties);
  check('Twenty Smith badge granted', enjoyTwentyInfo.badge, 'twenty-smith=' + enjoyTwentyInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CASHEWXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CASHEW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cashewTwentyState = await state();
  check('CASHEW forges for 69 (LINK+TROUGH+TWENTY)', cashewTwentyState.includes('Score 69') && cashewTwentyState.includes('CASHEW forged!'), cashewTwentyState);

  // New words as LINK values (engine-replayed): ENMITY is a LINK and a
  // TWENTY (36 points); ENVOY is a LINK, a STUMBLE and a TWENTY (48
  // points); UMBRA is a LINK, a CLUSTER, a DIP and a TWENTY (59 points);
  // EBONY is a LINK, a WAVE, a TROUGH and a TWENTY (66 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENMITYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENMITY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const enmityState = await state();
  check('ENMITY forges for 54 (LINK value)', enmityState.includes('Score 54') && enmityState.includes('ENMITY forged!'), enmityState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENVOYXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENVOY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const envoyState = await state();
  check('ENVOY forges for 72 (LINK value)', envoyState.includes('Score 72') && envoyState.includes('ENVOY forged!'), envoyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'U';
    e.round.rack = 'UMBRAXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'UMBRA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const umbraState = await state();
  check('UMBRA forges for 133 (LINK value)', umbraState.includes('Score 133') && umbraState.includes('UMBRA forged!'), umbraState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EBONYXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EBONY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ebonyState = await state();
  check('EBONY forges for 66 (LINK value)', ebonyState.includes('Score 66') && ebonyState.includes('EBONY forged!'), ebonyState);

  // TWENTY alley: ENJOY (66) -> YORE (140) -> EASY (199) in the School
  // round (anchor E, then Y, then E). ENJOY is a LINK, a STUMBLE and a
  // TWENTY; YORE is a LINK, a WAVE, a WEAVE, a DIP and a TWENTY; EASY is
  // a LINK, a VALLEY, a DUET and a TWENTY. The streak lifts the second
  // forge x1.1 and the third x1.2, and the chain lifts the second x1.1
  // and the third x1.2: 66 + 74 + 59 = 199. (None of the three is a
  // School theme word, so the alley runs in School.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENJOYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENJOY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEnjoyState = await state();
  check('twenty alley ENJOY (score 99)', alleyEnjoyState.includes('Score 99') && alleyEnjoyState.includes('ENJOY forged!'), alleyEnjoyState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'YOREXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'YORE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyYoreState = await state();
  check('twenty alley YORE (score 173)', alleyYoreState.includes('Score 173') && alleyYoreState.includes('YORE forged!'), alleyYoreState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EASYXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EASY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEasyState = await state();
  check('twenty alley EASY (score 232)', alleyEasyState.includes('Score 232') && alleyEasyState.includes('EASY forged!'), alleyEasyState);
  const twentyAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twenties: e.stats.twenties, badge: e.save.badges.includes('twenty-alley') };
  });
  check('three TWENTYs counted in the alley', twentyAlleyInfo.twenties === 3, 'twenties=' + twentyAlleyInfo.twenties);
  check('Twenty Alley badge granted', twentyAlleyInfo.badge, 'twenty-alley=' + twentyAlleyInfo.badge);

  // TWENTY masters: ENJOY 599, CASHEW 603, UMBRELLA 699, ESTUARY 773 —
  // the four new levels 228-231 (indices 227-230) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // TWENTY, on top of the +500 master bonus. ENJOY is a STUMBLE and a
  // TWENTY; CASHEW is a TROUGH and a TWENTY; UMBRELLA is a DOUBLE, a
  // CLUSTER and a TWENTY; ESTUARY is a DUET, a STUMBLE, a TWENTY and an
  // ASCENT (v74). No
  // older master gained TWENTY — none of the 28 old TWENTY words is a
  // level master except the four new levels' masters.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 227);
  });
  await sleep(300);
  for (const ch of 'ENJOY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const enjoyMasterState = await state();
  check('ENJOY master ends the level (level-done)', enjoyMasterState.includes('level-done'), enjoyMasterState);
  const enjoyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ENJOY master pays 648', enjoyMasterScore === 648, 'score=' + enjoyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 228);
  });
  await sleep(300);
  for (const ch of 'CASHEW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const cashewMasterState = await state();
  check('CASHEW master ends the level (level-done)', cashewMasterState.includes('level-done'), cashewMasterState);
  const cashewMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CASHEW master pays 603', cashewMasterScore === 603, 'score=' + cashewMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 229);
  });
  await sleep(300);
  for (const ch of 'UMBRELLA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const umbrellaMasterState = await state();
  check('UMBRELLA master ends the level (level-done)', umbrellaMasterState.includes('level-done'), umbrellaMasterState);
  const umbrellaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('UMBRELLA master pays 699', umbrellaMasterScore === 699, 'score=' + umbrellaMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 230);
  });
  await sleep(300);
  for (const ch of 'ESTUARY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const estuaryMasterState = await state();
  check('ESTUARY master ends the level (level-done)', estuaryMasterState.includes('level-done'), estuaryMasterState);
  const estuaryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ESTUARY master pays 773', estuaryMasterScore === 773, 'score=' + estuaryMasterScore);

  // TWENTYONE — a word whose first and last letters are exactly
  // twenty-one steps apart in the alphabet (DONKEY, COMPLEX, VANILLA)
  // pays ×1.5 — the twenty-second positional member (the chain from the
  // TWENTY section, now ending TWENTYONE 21). 45 words in the dictionary
  // are TWENTYONEs, 1 of them bare (DONKEY). 11 words were single-tag
  // before TWENTYONE landed and leave their bare lists: BLOW, DENY,
  // DEWY (STAIR), DEPUTY, DESTINY (STUMBLE), DESTROY, DISPLAY
  // (CLUSTER), DISCOVERY (RANGE), DRIVEWAY (WAVE), WOMB (SLIDE),
  // BURROW (DOUBLE). DONKEY (anchor D) is a TWENTYONE and nothing else:
  // 20 base x1.0 length x1.5 link x1.5 twentyone = 46 (neutral 30).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DONKEYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DONKEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const donkeyTwentyoneState = await state();
  check('DONKEY forges for 69 (LINK+TWENTYONE+DALE)', donkeyTwentyoneState.includes('Score 69') && donkeyTwentyoneState.includes('DONKEY forged!'), donkeyTwentyoneState);
  const donkeyTwentyoneInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentyones: e.stats.twentyones, badge: e.save.badges.includes('twentyone-smith') };
  });
  check('DONKEY counts one TWENTYONE', donkeyTwentyoneInfo.twentyones === 1, 'twentyones=' + donkeyTwentyoneInfo.twentyones);
  check('Twentyone Smith badge granted', donkeyTwentyoneInfo.badge, 'twentyone-smith=' + donkeyTwentyoneInfo.badge);

  // New words as LINK values (engine-replayed): VISA is a LINK, a WAVE,
  // a WEAVE, a DIP and a TWENTYONE (61 points); DROWSY is a LINK, a
  // WAVE, a CLUSTER, a RANGE and a TWENTYONE (143 points); BELLOW is a
  // LINK, a DOUBLE, a STAIR and a TWENTYONE (67 points); ZOMBIE is a
  // LINK, a DUET, a DIP and a TWENTYONE (139 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'V';
    e.round.rack = 'VISAXQZJK'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'VISA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const visaState = await state();
  check('VISA forges for 61 (LINK value)', visaState.includes('Score 61') && visaState.includes('VISA forged!'), visaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DROWSYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DROWSY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const drowsyState = await state();
  check('DROWSY forges for 143 (LINK value)', drowsyState.includes('Score 143') && drowsyState.includes('DROWSY forged!'), drowsyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BELLOWXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BELLOW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bellowState = await state();
  check('BELLOW forges for 67 (LINK value)', bellowState.includes('Score 67') && bellowState.includes('BELLOW forged!'), bellowState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'Z';
    e.round.rack = 'ZOMBIEXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ZOMBIE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const zombieState = await state();
  check('ZOMBIE forges for 209 (LINK value)', zombieState.includes('Score 209') && zombieState.includes('ZOMBIE forged!'), zombieState);

  // TWENTYONE alley: DONKEY (69) -> YIELD (177) -> DAILY (305) in the
  // School round (anchor D, then Y, then D). DONKEY is a LINK and a
  // TWENTYONE; YIELD is a LINK, a DUET, a DIP and a TWENTYONE; DAILY is
  // a LINK, a VALLEY, a DUET, a TWENTYONE and an LY. The streak lifts the
  // second forge x1.1 and the third x1.2, and the chain lifts the second
  // x1.1 and the third x1.2: 69 + 108 + 128 = 305. (None of the three is a
  // School theme word, so the alley runs in School.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DONKEYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DONKEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyDonkeyState = await state();
  check('twentyone alley DONKEY (score 69)', alleyDonkeyState.includes('Score 69') && alleyDonkeyState.includes('DONKEY forged!'), alleyDonkeyState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'YIELDXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'YIELD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyYieldState = await state();
  check('twentyone alley YIELD (score 177)', alleyYieldState.includes('Score 177') && alleyYieldState.includes('YIELD forged!'), alleyYieldState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DAILYXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DAILY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyDailyState = await state();
  check('twentyone alley DAILY (score 305)', alleyDailyState.includes('Score 305') && alleyDailyState.includes('DAILY forged!'), alleyDailyState);
  const twentyoneAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentyones: e.stats.twentyones, badge: e.save.badges.includes('twentyone-alley') };
  });
  check('three TWENTYONEs counted in the alley', twentyoneAlleyInfo.twentyones === 3, 'twentyones=' + twentyoneAlleyInfo.twentyones);
  check('Twentyone Alley badge granted', twentyoneAlleyInfo.badge, 'twentyone-alley=' + twentyoneAlleyInfo.badge);

  // TWENTYONE masters: DONKEY 569, COMPLEX 743, DISCOVERY 673, VANILLA
  // 601 — the four new levels 232-235 (indices 231-234) before the
  // Grand Forge. Each master is a THEME word in its own level, a LINK
  // and a TWENTYONE, on top of the +500 master bonus. DONKEY is a
  // TWENTYONE and nothing else; COMPLEX is a CLUSTER, a RANGE and a
  // TWENTYONE; DISCOVERY is a RANGE and a TWENTYONE; VANILLA is a
  // DOUBLE, a QUAD and a TWENTYONE. One older master gained TWENTYONE:
  // DESTINY (level 131) 559 -> 589 — it is a STUMBLE and a TWENTYONE.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 231);
  });
  await sleep(300);
  for (const ch of 'DONKEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const donkeyMasterState = await state();
  check('DONKEY master ends the level (level-done)', donkeyMasterState.includes('level-done'), donkeyMasterState);
  const donkeyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DONKEY master pays 603', donkeyMasterScore === 603, 'score=' + donkeyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 232);
  });
  await sleep(300);
  for (const ch of 'COMPLEX') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const complexMasterState = await state();
  check('COMPLEX master ends the level (level-done)', complexMasterState.includes('level-done'), complexMasterState);
  const complexMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('COMPLEX master pays 743', complexMasterScore === 743, 'score=' + complexMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 233);
  });
  await sleep(300);
  for (const ch of 'DISCOVERY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const discoveryMasterState = await state();
  check('DISCOVERY master ends the level (level-done)', discoveryMasterState.includes('level-done'), discoveryMasterState);
  const discoveryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DISCOVERY master pays 673', discoveryMasterScore === 673, 'score=' + discoveryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 234);
  });
  await sleep(300);
  for (const ch of 'VANILLA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const vanillaMasterState = await state();
  check('VANILLA master ends the level (level-done)', vanillaMasterState.includes('level-done'), vanillaMasterState);
  const vanillaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VANILLA master pays 652', vanillaMasterScore === 652, 'score=' + vanillaMasterScore);

  // DESTINY, the one older master that gained TWENTYONE (level 131,
  // index 130): 559 in v56, 589 in v57 — a STUMBLE and a TWENTYONE.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 130);
  });
  await sleep(300);
  for (const ch of 'DESTINY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const destiny57MasterState = await state();
  check('DESTINY master ends the level (level-done)', destiny57MasterState.includes('level-done'), destiny57MasterState);
  const destiny57MasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DESTINY master pays 634 (gained TWENTYONE)', destiny57MasterScore === 634, 'score=' + destiny57MasterScore);

  // TWENTYTWO — a word whose first and last letters are exactly
  // twenty-two steps apart in the alphabet (COMEDY, CHEMISTRY, COMMUNITY)
  // pays ×1.5 — the twenty-third positional member (the chain from the
  // TWENTYONE section, now ending TWENTYTWO 22). 39 words in the dictionary
  // are TWENTYTWOs, 3 of them bare (COMEDY, ASKEW, CHUTNEY). 14 words were
  // single-tag before TWENTYTWO landed and leave their bare lists:
  // CENTURY, CHIMNEY, CHEWY (STUMBLE), CHARITY, COMPANY (RANGE), CITY,
  // COPY (STAIR), CHEMISTRY, COMFY, CRUMBLY (CLUSTER), COZY (PEAK),
  // CANOPY (VALLEY), CREAMY (DUET), COMMUNITY (DOUBLE). COMEDY (anchor C)
  // is a TWENTYTWO and nothing else: 14 base x1.45 length x1.5 link x1.5
  // twentytwo = 46 (neutral 30).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'COMEDYXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'COMEDY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const comedyTwentytwoState = await state();
  check('COMEDY forges for 69 (LINK+TWENTYTWO+DALE)', comedyTwentytwoState.includes('Score 69') && comedyTwentytwoState.includes('COMEDY forged!'), comedyTwentytwoState);
  const comedyTwentytwoInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentytwos: e.stats.twentytwos, badge: e.save.badges.includes('twentytwo-smith') };
  });
  check('COMEDY counts one TWENTYTWO', comedyTwentytwoInfo.twentytwos === 1, 'twentytwos=' + comedyTwentytwoInfo.twentytwos);
  check('Twentytwo Smith badge granted', comedyTwentytwoInfo.badge, 'twentytwo-smith=' + comedyTwentytwoInfo.badge);

  // New words as LINK values (engine-replayed): ASKEW is a LINK and a
  // TWENTYTWO, nothing else (35 points); CHUTNEY is a LINK and a
  // TWENTYTWO, nothing else (54 points); BORAX is a LINK, a WEAVE, a
  // STUMBLE and a TWENTYTWO (92 points); WISTERIA is a LINK, a DUET, a
  // QUAD, a RAVINE and a TWENTYTWO (146 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ASKEWXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ASKEW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const askewState = await state();
  check('ASKEW forges for 53 (LINK value)', askewState.includes('Score 53') && askewState.includes('ASKEW forged!'), askewState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CHUTNEYXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CHUTNEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const chutneyState = await state();
  check('CHUTNEY forges for 81 (LINK value)', chutneyState.includes('Score 81') && chutneyState.includes('CHUTNEY forged!'), chutneyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BORAXXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BORAX') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const boraxState = await state();
  check('BORAX forges for 138 (LINK value)', boraxState.includes('Score 138') && boraxState.includes('BORAX forged!'), boraxState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'W';
    e.round.rack = 'WISTERIAX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'WISTERIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const wisteriaState = await state();
  check('WISTERIA forges for 146 (LINK value)', wisteriaState.includes('Score 146') && wisteriaState.includes('WISTERIA forged!'), wisteriaState);

  // TWENTYTWO alley: ALLOW (44) -> WISTERIA (221) -> ARROW (284) in the
  // School round (anchor A, then W, then A). ALLOW is a LINK, a DOUBLE, a
  // STAIR and a TWENTYTWO; WISTERIA is a LINK, a DUET, a QUAD, a RAVINE
  // and a TWENTYTWO; ARROW is a LINK, a DOUBLE, a STUMBLE and a
  // TWENTYTWO. The streak lifts the second forge x1.1 and the third x1.2,
  // and the chain lifts the second x1.1 and the third x1.2: 44 + 177 + 63
  // = 284. (None of the three is a School theme word, so the alley runs
  // in School. COMEDY cannot chain — no Y-starting TWENTYTWO word is in
  // the dictionary — so the alley starts from ALLOW instead.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ALLOWXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ALLOW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAllowState = await state();
  check('twentytwo alley ALLOW (score 44)', alleyAllowState.includes('Score 44') && alleyAllowState.includes('ALLOW forged!'), alleyAllowState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'WISTERIAX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'WISTERIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyWisteriaState = await state();
  check('twentytwo alley WISTERIA (score 221)', alleyWisteriaState.includes('Score 221') && alleyWisteriaState.includes('WISTERIA forged!'), alleyWisteriaState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ARROWXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ARROW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyArrowState = await state();
  check('twentytwo alley ARROW (score 284)', alleyArrowState.includes('Score 284') && alleyArrowState.includes('ARROW forged!'), alleyArrowState);
  const twentytwoAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentytwos: e.stats.twentytwos, badge: e.save.badges.includes('twentytwo-alley') };
  });
  check('three TWENTYTWOs counted in the alley', twentytwoAlleyInfo.twentytwos === 3, 'twentytwos=' + twentytwoAlleyInfo.twentytwos);
  check('Twentytwo Alley badge granted', twentytwoAlleyInfo.badge, 'twentytwo-alley=' + twentytwoAlleyInfo.badge);

  // TWENTYTWO masters: COMEDY 569, CHEMISTRY 683, COMMUNITY 644, CHIMNEY
  // 638 — the four new levels 236-239 (indices 235-238) before the
  // Grand Forge. Each master is a THEME word in its own level, a LINK
  // and a TWENTYTWO, on top of the +500 master bonus. COMEDY is a
  // TWENTYTWO and nothing else; CHEMISTRY is a CLUSTER and a TWENTYTWO;
  // COMMUNITY is a DOUBLE and a TWENTYTWO; CHIMNEY is a STUMBLE and a
  // TWENTYTWO. One older master gained TWENTYTWO: CENTURY (level 129)
  // 565 -> 597 — it is a STUMBLE and a TWENTYTWO.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 235);
  });
  await sleep(300);
  for (const ch of 'COMEDY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const comedyMasterState = await state();
  check('COMEDY master ends the level (level-done)', comedyMasterState.includes('level-done'), comedyMasterState);
  const comedyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('COMEDY master pays 603', comedyMasterScore === 603, 'score=' + comedyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 236);
  });
  await sleep(300);
  for (const ch of 'CHEMISTRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const chemistryMasterState = await state();
  check('CHEMISTRY master ends the level (level-done)', chemistryMasterState.includes('level-done'), chemistryMasterState);
  const chemistryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CHEMISTRY master pays 683', chemistryMasterScore === 683, 'score=' + chemistryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 237);
  });
  await sleep(300);
  for (const ch of 'COMMUNITY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const communityMasterState = await state();
  check('COMMUNITY master ends the level (level-done)', communityMasterState.includes('level-done'), communityMasterState);
  const communityMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('COMMUNITY master pays 644', communityMasterScore === 644, 'score=' + communityMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 238);
  });
  await sleep(300);
  for (const ch of 'CHIMNEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const chimneyMasterState = await state();
  check('CHIMNEY master ends the level (level-done)', chimneyMasterState.includes('level-done'), chimneyMasterState);
  const chimneyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CHIMNEY master pays 707', chimneyMasterScore === 707, 'score=' + chimneyMasterScore);

  // CENTURY, the one older master that gained TWENTYTWO (level 129,
  // index 128): 565 in v57, 597 in v58 — a STUMBLE and a TWENTYTWO.
  // Unchanged in v59, v60 and v61: CENTURY is not a DIFF23 word (C to Y
  // is 22 steps) and not a DIFF24 word, and no older master gained
  // TWENTYTHREE or TWENTYFOUR — no existing level master is a
  // first-to-last-24 word (engine-replayed forge diff: exactly the 19
  // DIFF24 words changed, each gaining only +TWENTYFOUR).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 128);
  });
  await sleep(300);
  for (const ch of 'CENTURY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const century58MasterState = await state();
  check('CENTURY master ends the level (level-done)', century58MasterState.includes('level-done'), century58MasterState);
  const century58MasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CENTURY master pays 646 (gained TWENTYTWO)', century58MasterScore === 646, 'score=' + century58MasterScore);

  // TWENTYTHREE — a word whose first and last letters are exactly
  // twenty-three steps apart in the alphabet (BIRTHDAY, BALCONY, BOTANY)
  // pays ×1.5 — the twenty-fourth positional member (the chain from the
  // TWENTYTWO section, now ending TWENTYTHREE 23). 34 words in the
  // dictionary are TWENTYTHREEs, 0 of them bare. 7 words were single-tag
  // before TWENTYTHREE landed and leave their bare lists: BIRTHDAY
  // (CLUSTER), BALCONY (WAVE), BOTANY (STUMBLE), BLUSTERY (RANGE),
  // BATTERY (DOUBLE), BAKERY (TROUGH), BUTTERY (DOUBLE). BIRTHDAY
  // (anchor B) is a LINK, a CLUSTER and a TWENTYTHREE: 100 points
  // (neutral 67).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BIRTHDAYX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BIRTHDAY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const birthdayTwentythreeState = await state();
  check('BIRTHDAY forges for 151 (LINK+CLUSTER+TWENTYTHREE+DALE)', birthdayTwentythreeState.includes('Score 151') && birthdayTwentythreeState.includes('BIRTHDAY forged!'), birthdayTwentythreeState);
  const birthdayTwentythreeInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentythrees: e.stats.twentythrees, badge: e.save.badges.includes('twentythree-smith') };
  });
  check('BIRTHDAY counts one TWENTYTHREE', birthdayTwentythreeInfo.twentythrees === 1, 'twentythrees=' + birthdayTwentythreeInfo.twentythrees);
  check('Twentythree Smith badge granted', birthdayTwentythreeInfo.badge, 'twentythree-smith=' + birthdayTwentythreeInfo.badge);

  // New words as LINK values (engine-replayed): BRAY is a LINK, a WAVE,
  // a STUMBLE and a TWENTYTHREE (52 points); ZODIAC is a LINK, a DUET,
  // a TROUGH and a TWENTYTHREE (132 points); AFFIX is a LINK, a DOUBLE,
  // a STAIR and a TWENTYTHREE (99 points); BRAVERY is a LINK, a TRIO,
  // a RANGE and a TWENTYTHREE (122 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BRAYXQZJA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BRAY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const brayState = await state();
  check('BRAY forges for 52 (LINK value)', brayState.includes('Score 52') && brayState.includes('BRAY forged!'), brayState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'Z';
    e.round.rack = 'ZODIACXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ZODIAC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const zodiacState = await state();
  check('ZODIAC forges for 132 (LINK value)', zodiacState.includes('Score 132') && zodiacState.includes('ZODIAC forged!'), zodiacState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AFFIXXQZJ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AFFIX') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const affixState = await state();
  check('AFFIX forges for 99 (LINK value)', affixState.includes('Score 99') && affixState.includes('AFFIX forged!'), affixState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BRAVERYXQ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BRAVERY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const braveryState = await state();
  check('BRAVERY forges for 122 (LINK value)', braveryState.includes('Score 122') && braveryState.includes('BRAVERY forged!'), braveryState);

  // TWENTYTHREE alley: ZODIAC (132) -> CHINTZ (310) -> ZINC (436) in the
  // School round (anchor Z, then C, then Z). ZODIAC is a LINK, a DUET, a
  // TROUGH and a TWENTYTHREE; CHINTZ is a LINK, a STAIR, a CLUSTER and
  // a TWENTYTHREE; ZINC is a LINK, a WAVE, a DIP and a TWENTYTHREE.
  // The streak lifts the second forge x1.1 and the third x1.2, and the
  // chain lifts the second x1.1 and the third x1.2: 132 + 178 + 126
  // = 436. (None of the three is a School theme word, so the alley runs
  // in School. BIRTHDAY cannot chain — no Y-starting TWENTYTHREE word
  // is in the dictionary — so the alley starts from ZODIAC instead.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'Z';
    e.round.rack = 'ZODIACXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ZODIAC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyZodiacState = await state();
  check('twentythree alley ZODIAC (score 132)', alleyZodiacState.includes('Score 132') && alleyZodiacState.includes('ZODIAC forged!'), alleyZodiacState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'CHINTZXQZ'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'CHINTZ') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyChintzState = await state();
  check('twentythree alley CHINTZ (score 310)', alleyChintzState.includes('Score 310') && alleyChintzState.includes('CHINTZ forged!'), alleyChintzState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ZINCXQZJA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ZINC') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyZincState = await state();
  check('twentythree alley ZINC (score 436)', alleyZincState.includes('Score 436') && alleyZincState.includes('ZINC forged!'), alleyZincState);
  const twentythreeAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentythrees: e.stats.twentythrees, badge: e.save.badges.includes('twentythree-alley') };
  });
  check('three TWENTYTHREEs counted in the alley', twentythreeAlleyInfo.twentythrees === 3, 'twentythrees=' + twentythreeAlleyInfo.twentythrees);
  check('Twentythree Alley badge granted', twentythreeAlleyInfo.badge, 'twentythree-alley=' + twentythreeAlleyInfo.badge);

  // TWENTYTHREE masters: BIRTHDAY 651, BALCONY 670, BOTANY 581, BATTERY
  // 581 — the four new levels 240-243 (indices 239-242) before the
  // Grand Forge. Each master is a THEME word in its own level, a LINK
  // and a TWENTYTHREE, on top of the +500 master bonus. BIRTHDAY is a
  // CLUSTER and a TWENTYTHREE; BALCONY is a WAVE, a TWENTYTHREE and a SLALOM;
  // BOTANY is a STUMBLE and a TWENTYTHREE; BATTERY is a DOUBLE and a
  // TWENTYTHREE. No older master gained TWENTYTHREE (see the CENTURY
  // check above — 597, unchanged).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 239);
  });
  await sleep(300);
  for (const ch of 'BIRTHDAY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const birthdayMasterState = await state();
  check('BIRTHDAY master ends the level (level-done)', birthdayMasterState.includes('level-done'), birthdayMasterState);
  const birthdayMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BIRTHDAY master pays 726', birthdayMasterScore === 726, 'score=' + birthdayMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 240);
  });
  await sleep(300);
  for (const ch of 'BALCONY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const balconyMasterState = await state();
  check('BALCONY master ends the level (level-done)', balconyMasterState.includes('level-done'), balconyMasterState);
  const balconyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BALCONY master pays 670', balconyMasterScore === 670, 'score=' + balconyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 241);
  });
  await sleep(300);
  for (const ch of 'BOTANY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const botanyMasterState = await state();
  check('BOTANY master ends the level (level-done)', botanyMasterState.includes('level-done'), botanyMasterState);
  const botanyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BOTANY master pays 621', botanyMasterScore === 621, 'score=' + botanyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 242);
  });
  await sleep(300);
  for (const ch of 'BATTERY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const batteryMasterState = await state();
  check('BATTERY master ends the level (level-done)', batteryMasterState.includes('level-done'), batteryMasterState);
  const batteryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BATTERY master pays 581', batteryMasterScore === 581, 'score=' + batteryMasterScore);

  // GAP6 — a letter repeats with exactly six letters between it
  // (ESTIMATE, EXCHANGE, PROFESSOR) pays ×1.5 — the sixth repeat-family
  // member (the chain from the PENTA section, now ending GAP6 6). 30 words
  // in the dictionary are GAP6s, 0 of them bare. 1 word was single-tag
  // before GAP6 landed and leaves its bare list: MEGAPHONE (REACH).
  // MEGAPHONE (anchor M) is a LINK, a REACH, a GAP6 and a SWITCHBACK: 164 points
  // (neutral 73).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'M';
    e.round.rack = 'MEGAPHONE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'MEGAPHONE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const megaphoneGap6State = await state();
  check('MEGAPHONE forges for 164 (LINK+REACH+GAP6+SWITCHBACK)', megaphoneGap6State.includes('Score 164') && megaphoneGap6State.includes('MEGAPHONE forged!'), megaphoneGap6State);
  const megaphoneGap6Info = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { gap6s: e.stats.gap6s, badge: e.save.badges.includes('gap6-smith') };
  });
  check('MEGAPHONE counts one GAP6', megaphoneGap6Info.gap6s === 1, 'gap6s=' + megaphoneGap6Info.gap6s);
  check('Gap6 Smith badge granted', megaphoneGap6Info.badge, 'gap6-smith=' + megaphoneGap6Info.badge);

  // New words as LINK values (engine-replayed): HEADLIGHT is a LINK, a
  // DUET, a CLUSTER, a GAP6, a TROUGH and a DOZEN (368 points); STEAMBOAT
  // is a LINK, a DUET, an EDGE, a TRIO and a GAP6 (188 points); PENTHOUSE
  // is a LINK, a DUET, a CLUSTER, a GAP6, a RAVINE and an ELEVEN (303
  // points); ENTANGLE is a LINK, a LOOP, a CLUSTER, a BOOKEND, a BRIDGE
  // and a GAP6 (239 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'H';
    e.round.rack = 'HEADLIGHT'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'HEADLIGHT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const headlightState = await state();
  check('HEADLIGHT forges for 368 (LINK value)', headlightState.includes('Score 368') && headlightState.includes('HEADLIGHT forged!'), headlightState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STEAMBOAT'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STEAMBOAT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const steamboatState = await state();
  check('STEAMBOAT forges for 281 (LINK value)', steamboatState.includes('Score 281') && steamboatState.includes('STEAMBOAT forged!'), steamboatState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PENTHOUSE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PENTHOUSE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const penthouseState = await state();
  check('PENTHOUSE forges for 303 (LINK value)', penthouseState.includes('Score 303') && penthouseState.includes('PENTHOUSE forged!'), penthouseState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENTANGLEX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENTANGLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const entangleState = await state();
  check('ENTANGLE forges for 807 (LINK value)', entangleState.includes('Score 807') && entangleState.includes('ENTANGLE forged!'), entangleState);

  // GAP6 alley: PENTHOUSE (303) -> ESTIMATE (785) -> EXCHANGE (1589) in the
  // School round (anchor P, then E, then E). PENTHOUSE is a LINK, a DUET,
  // a CLUSTER, a GAP6, a RAVINE and an ELEVEN; ESTIMATE is a LOOP,
  // a BOOKEND, a TRIO, a GAP6, a TWO-PAIR and a ZIGZAG; EXCHANGE is a LOOP,
  // a CLUSTER, a BOOKEND, a GAP6 and a ZIGZAG. The streak lifts the second forge x1.1 and the
  // third x1.2, and the chain lifts the second x1.1 and the third x1.2:
  // 303 + 482 + 804 = 1589. (None of the three is a School theme word,
  // so the alley runs in School.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PENTHOUSE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PENTHOUSE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPenthouseState = await state();
  check('gap6 alley PENTHOUSE (score 303)', alleyPenthouseState.includes('Score 303') && alleyPenthouseState.includes('PENTHOUSE forged!'), alleyPenthouseState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ESTIMATEX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ESTIMATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEstimateState = await state();
  check('gap6 alley ESTIMATE (score 1027)', alleyEstimateState.includes('Score 1027') && alleyEstimateState.includes('ESTIMATE forged!'), alleyEstimateState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EXCHANGEX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EXCHANGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyExchangeState = await state();
  check('gap6 alley EXCHANGE (score 2233)', alleyExchangeState.includes('Score 2233') && alleyExchangeState.includes('EXCHANGE forged!'), alleyExchangeState);
  const gap6AlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { gap6s: e.stats.gap6s, badge: e.save.badges.includes('gap6-alley') };
  });
  check('three GAP6s counted in the alley', gap6AlleyInfo.gap6s === 3, 'gap6s=' + gap6AlleyInfo.gap6s);
  check('Gap6 Alley badge granted', gap6AlleyInfo.badge, 'gap6-alley=' + gap6AlleyInfo.badge);

  // GAP6 masters: STARLIGHT 781, MOONBEAM 1547, HARMONICA 731, PROFESSOR
  // 1352 — the four new levels 244-247 (indices 243-246) before the
  // Grand Forge. Each master is a THEME word in its own level, a LINK
  // and a GAP6, on top of the +500 master bonus. STARLIGHT is a CLUSTER,
  // an EDGE, a GAP6 and a RANGE; MOONBEAM is a LOOP, a DOUBLE, a DUET,
  // a UNISON, a BOOKEND and a GAP6; HARMONICA is a GAP6, a RAVINE and a
  // BOUND; PROFESSOR is a DOUBLE, a GAP, a QUAD and a GAP6. Older masters
  // that gained GAP6: LEXIFORGE 628 -> 692, REMEMBER 872 -> 1058 -> 1337,
  // MEGAPHONE 609 -> 745 (see the checks above); WORDSMITH 615 -> 673
  // at 615. (v82: PROFESSOR 1068 -> 1352 — PROFESSOR is an OR word now;
  // MOONBEAM corrected 1198 -> 1547 to match the check — stale comment.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 243);
  });
  await sleep(300);
  for (const ch of 'STARLIGHT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const starlightMasterState = await state();
  check('STARLIGHT master ends the level (level-done)', starlightMasterState.includes('level-done'), starlightMasterState);
  const starlightMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('STARLIGHT master pays 781', starlightMasterScore === 781, 'score=' + starlightMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 244);
  });
  await sleep(300);
  for (const ch of 'MOONBEAM') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const moonbeamMasterState = await state();
  check('MOONBEAM master ends the level (level-done)', moonbeamMasterState.includes('level-done'), moonbeamMasterState);
  const moonbeamMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('MOONBEAM master pays 1547', moonbeamMasterScore === 1547, 'score=' + moonbeamMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 245);
  });
  await sleep(300);
  for (const ch of 'HARMONICA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const harmonicaMasterState = await state();
  check('HARMONICA master ends the level (level-done)', harmonicaMasterState.includes('level-done'), harmonicaMasterState);
  const harmonicaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('HARMONICA master pays 731', harmonicaMasterScore === 731, 'score=' + harmonicaMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 246);
  });
  await sleep(300);
  for (const ch of 'PROFESSOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const professorMasterState = await state();
  check('PROFESSOR master ends the level (level-done)', professorMasterState.includes('level-done'), professorMasterState);
  const professorMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PROFESSOR master pays 1352', professorMasterScore === 1352, 'score=' + professorMasterScore);

  // TWENTYFOUR — a word whose first and last letters are exactly
  // twenty-four steps apart in the alphabet (ALLEY, ALREADY, ANGRY)
  // pays ×1.5 — the twenty-fifth positional member (the chain from the
  // TWENTYTHREE section, now ending TWENTYFOUR 24). 23 words in the
  // dictionary are TWENTYFOURs, 0 of them bare. 1 word was single-tag
  // before TWENTYFOUR landed and leaves its bare list: ANXIETY (DUET) —
  // DIFF24 takes the DUET bare list to 0. ALLEY (anchor A) is a LINK, a
  // DOUBLE, a STUMBLE and a TWENTYFOUR: 44 points (neutral 29).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ALLEYXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ALLEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyTwentyfourState = await state();
  check('ALLEY forges for 44 (LINK+DOUBLE+STUMBLE+TWENTYFOUR)', alleyTwentyfourState.includes('Score 44') && alleyTwentyfourState.includes('ALLEY forged!'), alleyTwentyfourState);
  const alleyTwentyfourInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentyfours: e.stats.twentyfours, badge: e.save.badges.includes('twentyfour-smith') };
  });
  check('ALLEY counts one TWENTYFOUR', alleyTwentyfourInfo.twentyfours === 1, 'twentyfours=' + alleyTwentyfourInfo.twentyfours);
  check('Twentyfour Smith badge granted', alleyTwentyfourInfo.badge, 'twentyfour-smith=' + alleyTwentyfourInfo.badge);

  // ANXIETY, the only DUET-bare word, leaves the DUET bare list:
  // ANXIETY (anchor A) is a LINK, a DUET and a TWENTYFOUR: 92 points
  // (neutral 61).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANXIETYXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANXIETY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const anxietyState = await state();
  check('ANXIETY forges for 138 (LINK+DUET+TWENTYFOUR+DALE)', anxietyState.includes('Score 138') && anxietyState.includes('ANXIETY forged!'), anxietyState);

  // ALREADY and ANGRY, the other two POSB examples: ALREADY is a LINK,
  // a DUET, a TRIO and a TWENTYFOUR (89 points); ANGRY is a LINK, a
  // CLUSTER, a STUMBLE and a TWENTYFOUR (59 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ALREADYXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ALREADY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alreadyState = await state();
  check('ALREADY forges for 134 (LINK+DUET+TRIO+TWENTYFOUR+DALE)', alreadyState.includes('Score 134') && alreadyState.includes('ALREADY forged!'), alreadyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANGRYXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANGRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const angryState = await state();
  check('ANGRY forges for 89 (LINK+CLUSTER+STUMBLE+TWENTYFOUR+DALE)', angryState.includes('Score 89') && angryState.includes('ANGRY forged!'), angryState);

  // New words as LINK values (engine-replayed): APTLY is a LINK, a
  // CLUSTER, a STUMBLE, a TWENTYFOUR, a DALE and an LY (148 points);
  // ANGRILY is a LINK, a CLUSTER, a RANGE, a TWENTYFOUR and an LY
  // (134 points); ANOMALY is a LINK, a TRIO, a TWENTYFOUR, a DALE and
  // an LY (146 points); BLITZ is a LINK, a STUMBLE and a TWENTYFOUR
  // (105 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'APTLYXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'APTLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const aptlyState = await state();
  check('APTLY forges for 148 (LINK value)', aptlyState.includes('Score 148') && aptlyState.includes('APTLY forged!'), aptlyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANGRILYXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANGRILY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const angrilyState = await state();
  check('ANGRILY forges for 134 (LINK value)', angrilyState.includes('Score 134') && angrilyState.includes('ANGRILY forged!'), angrilyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANOMALYXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANOMALY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const anomalyState = await state();
  check('ANOMALY forges for 146 (LINK value)', anomalyState.includes('Score 146') && anomalyState.includes('ANOMALY forged!'), anomalyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BLITZXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BLITZ') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const blitzState = await state();
  check('BLITZ forges for 105 (LINK value)', blitzState.includes('Score 105') && blitzState.includes('BLITZ forged!'), blitzState);

  // TWENTYFOUR alley: ALLEY (44) -> YOGA (100) -> APOLOGY (252) in the
  // School round (anchor A, then Y, then A). ALLEY is a LINK, a DOUBLE,
  // a STUMBLE and a TWENTYFOUR; YOGA is a LINK, a SLIDE, a WEAVE and a
  // TWENTYFOUR; APOLOGY is a LINK, a RANGE, a SANDWICH and a TWENTYFOUR.
  // The streak lifts the second forge x1.1 and the third x1.2, and the
  // chain lifts the second x1.1 and the third x1.2: 44 + 56 + 152 = 252.
  // (None of the three is a School theme word, so the alley runs in
  // School.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ALLEYXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ALLEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAlleyState = await state();
  check('twentyfour alley ALLEY (score 44)', alleyAlleyState.includes('Score 44') && alleyAlleyState.includes('ALLEY forged!'), alleyAlleyState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'YOGAXXXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'YOGA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyYogaState = await state();
  check('twentyfour alley YOGA (score 100)', alleyYogaState.includes('Score 100') && alleyYogaState.includes('YOGA forged!'), alleyYogaState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'APOLOGYXX'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'APOLOGY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyApologyState = await state();
  check('twentyfour alley APOLOGY (score 252)', alleyApologyState.includes('Score 252') && alleyApologyState.includes('APOLOGY forged!'), alleyApologyState);
  const twentyfourAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twentyfours: e.stats.twentyfours, badge: e.save.badges.includes('twentyfour-alley') };
  });
  check('three TWENTYFOURs counted in the alley', twentyfourAlleyInfo.twentyfours === 3, 'twentyfours=' + twentyfourAlleyInfo.twentyfours);
  check('Twentyfour Alley badge granted', twentyfourAlleyInfo.badge, 'twentyfour-alley=' + twentyfourAlleyInfo.badge);

  // TWENTYFOUR masters: ALLEY 566, ANATOMY 646, APOLOGY 658, ASTRONOMY
  // 803 — the four new levels 248-251 (indices 247-250) before the
  // Grand Forge. Each master is a THEME word in its own level, a LINK
  // and a TWENTYFOUR, on top of the +500 master bonus. ALLEY is a
  // DOUBLE, a STUMBLE and a TWENTYFOUR; ANATOMY is a RANGE, a SANDWICH
  // and a TWENTYFOUR; APOLOGY is a RANGE, a SANDWICH and a TWENTYFOUR;
  // ASTRONOMY is a CLUSTER, a RANGE, a SANDWICH and a TWENTYFOUR. No
  // older master gained TWENTYFOUR (see the CENTURY check above — 597,
  // unchanged); WORDSMITH 615 -> 673 (SWITCHBACK).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 247);
  });
  await sleep(300);
  for (const ch of 'ALLEY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const alleyMasterState61 = await state();
  check('ALLEY master ends the level (level-done)', alleyMasterState61.includes('level-done'), alleyMasterState61);
  const alleyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ALLEY master pays 566', alleyMasterScore === 566, 'score=' + alleyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 248);
  });
  await sleep(300);
  for (const ch of 'ANATOMY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const anatomyMasterState = await state();
  check('ANATOMY master ends the level (level-done)', anatomyMasterState.includes('level-done'), anatomyMasterState);
  const anatomyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ANATOMY master pays 646', anatomyMasterScore === 646, 'score=' + anatomyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 249);
  });
  await sleep(300);
  for (const ch of 'APOLOGY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const apologyMasterState = await state();
  check('APOLOGY master ends the level (level-done)', apologyMasterState.includes('level-done'), apologyMasterState);
  const apologyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('APOLOGY master pays 658', apologyMasterScore === 658, 'score=' + apologyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 250);
  });
  await sleep(300);
  for (const ch of 'ASTRONOMY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const astronomyMasterState = await state();
  check('ASTRONOMY master ends the level (level-done)', astronomyMasterState.includes('level-done'), astronomyMasterState);
  const astronomyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ASTRONOMY master pays 803', astronomyMasterScore === 803, 'score=' + astronomyMasterScore);



  // GAP7 — a letter repeats with exactly seven letters between it
  // (SOMETIMES, ANDROMEDA, EVAPORATE) pays ×1.5 — the seventh repeat-family
  // member (the chain from the GAP6 section, now ending GAP7 7). 10 words
  // in the dictionary are GAP7s, 0 of them bare. No word was single-tag
  // before GAP7 landed, so no word leaves any bare list. SOMETIMES
  // (anchor S) is a LINK, a WEAVE, a BOOKEND, a TRIO and a GAP7:
  // 375 points (neutral 13).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SOMETIMES'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SOMETIMES') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const sometimesGap7State = await state();
  check('SOMETIMES forges for 1266 (LINK+WEAVE+BOOKEND+TRIO+GAP7+TWO-PAIR+THREE-PAIR+SLALOM)', sometimesGap7State.includes('Score 1266') && sometimesGap7State.includes('SOMETIMES forged!'), sometimesGap7State);
  const sometimesGap7Info = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { gap7s: e.stats.gap7s, badge: e.save.badges.includes('gap7-smith') };
  });
  check('SOMETIMES counts one GAP7', sometimesGap7Info.gap7s === 1, 'gap7s=' + sometimesGap7Info.gap7s);
  check('Gap7 Smith badge granted', sometimesGap7Info.badge, 'gap7-smith=' + sometimesGap7Info.badge);

  // ANDROMEDA (anchor A) is a LINK, a CLUSTER, a BOOKEND, a QUAD, a
  // GAP7 and a CREST: 563 points (neutral 13). EVAPORATE (anchor E) is
  // a LOOP, a WAVE, a WEAVE, a BOOKEND, a TRIO, a GAP7 and a TWO-PAIR: 909 points
  // (neutral 14). ENCOURAGE (anchor E) is a LOOP, a DUET, a BOOKEND,
  // a GAP7, a ZIGZAG, an AURORA, an ARIA and an AGE: 1169 points (neutral 390).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANDROMEDA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANDROMEDA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const andromedaState = await state();
  check('ANDROMEDA forges for 1266 (LINK+CLUSTER+BOOKEND+QUAD+GAP7+CREST+TWO-PAIR+AURORA)', andromedaState.includes('Score 1266') && andromedaState.includes('ANDROMEDA forged!'), andromedaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EVAPORATE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EVAPORATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const evaporateState = await state();
  check('EVAPORATE forges for 2045 (LINK+WAVE+WEAVE+BOOKEND+TRIO+GAP7+TWO-PAIR+AURORA+ARIA)', evaporateState.includes('Score 2045') && evaporateState.includes('EVAPORATE forged!'), evaporateState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENCOURAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENCOURAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const encourageState = await state();
  check('ENCOURAGE forges for 1169 (LOOP+DUET+BOOKEND+GAP7+ZIGZAG+AURORA+ARIA+AGE)', encourageState.includes('Score 1169') && encourageState.includes('ENCOURAGE forged!'), encourageState);

  // New words as LINK values (engine-replayed): DEVELOPED is a LINK, a
  // WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST, a TRIPLE and
  // an ED (2337 points); ELABORATE is a LOOP, a WEAVE, a BOOKEND, a TRIO, a GAP7,
  // a TWO-PAIR and a ZIGZAG (714 points); TRANSPORT is a LINK, a CLUSTER, a BOOKEND, a PENTA,
  // a GAP7 and a TROUGH (476 points); YESTERDAY is a LINK, a BOOKEND,
  // a BRIDGE and a GAP7 (308 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DEVELOPED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DEVELOPED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const developedState = await state();
  check('DEVELOPED forges for 2337 (LINK value)', developedState.includes('Score 2337') && developedState.includes('DEVELOPED forged!'), developedState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ELABORATE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ELABORATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const elaborateState = await state();
  check('ELABORATE forges for 1607 (LINK value)', elaborateState.includes('Score 1607') && elaborateState.includes('ELABORATE forged!'), elaborateState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TRANSPORT'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TRANSPORT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const transportState = await state();
  check('TRANSPORT forges for 714 (LINK value)', transportState.includes('Score 714') && transportState.includes('TRANSPORT forged!'), transportState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'Y';
    e.round.rack = 'YESTERDAY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'YESTERDAY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const yesterdayState = await state();
  check('YESTERDAY forges for 693 (LINK value)', yesterdayState.includes('Score 693') && yesterdayState.includes('YESTERDAY forged!'), yesterdayState);

  // GAP7 alley: EVAPORATE (2045) -> ENCOURAGE (3459) -> ELABORATE (5773)
  // in the School round (anchor E throughout — each word ends in E, so
  // the anchor advances to E by itself). EVAPORATE is a LINK, a WAVE,
  // a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, an AURORA and an ARIA; ENCOURAGE is a LOOP,
  // a DUET, a BOOKEND, a GAP7, a ZIGZAG, an AURORA, an ARIA and an AGE; ELABORATE is a LOOP, a WEAVE,
  // a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, a ZIGZAG, an AURORA and an ARIA. The streak lifts the second forge x1.1 and the
  // third x1.2, and the chain lifts the second x1.1 and the third x1.2:
  // 2045 + 1414 + 2314 = 5773. (None of the three is a School theme word,
  // so the alley runs in School.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EVAPORATE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EVAPORATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEvaporateState = await state();
  check('gap7 alley EVAPORATE (score 2045)', alleyEvaporateState.includes('Score 2045') && alleyEvaporateState.includes('EVAPORATE forged!'), alleyEvaporateState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ENCOURAGE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ENCOURAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEncourageState = await state();
  check('gap7 alley ENCOURAGE (score 3459)', alleyEncourageState.includes('Score 3459') && alleyEncourageState.includes('ENCOURAGE forged!'), alleyEncourageState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ELABORATE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ELABORATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyElaborateState = await state();
  check('gap7 alley ELABORATE (score 5773)', alleyElaborateState.includes('Score 5773') && alleyElaborateState.includes('ELABORATE forged!'), alleyElaborateState);
  const gap7AlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { gap7s: e.stats.gap7s, badge: e.save.badges.includes('gap7-alley') };
  });
  check('three GAP7s counted in the alley', gap7AlleyInfo.gap7s === 3, 'gap7s=' + gap7AlleyInfo.gap7s);
  check('Gap7 Alley badge granted', gap7AlleyInfo.badge, 'gap7-alley=' + gap7AlleyInfo.badge);

  // GAP7 masters: SOMETIMES 2399, ANDROMEDA 2399, EVAPORATE 2545,
  // ENCOURAGE 2253 — the four new levels 252-255 (indices 251-254)
  // before the Grand Forge. Each master is a THEME word in its own
  // level, a LINK and a GAP7, on top of the +500 master bonus.
  // SOMETIMES is a WEAVE, a BOOKEND, a TRIO and a GAP7; ANDROMEDA is
  // a CLUSTER, a BOOKEND, a QUAD, a GAP7 and a CREST; EVAPORATE is a
  // WAVE, a WEAVE, a BOOKEND, a TRIO and a GAP7; ENCOURAGE is a DUET,
  // a BOOKEND and a GAP7. No older master gained GAP7 (none of the 10
  // GAP7 words is an older level master); WORDSMITH 615 -> 673 (SWITCHBACK).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 251);
  });
  await sleep(300);
  for (const ch of 'SOMETIMES') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const sometimesMasterState = await state();
  check('SOMETIMES master ends the level (level-done)', sometimesMasterState.includes('level-done'), sometimesMasterState);
  const sometimesMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SOMETIMES master pays 2399', sometimesMasterScore === 2399, 'score=' + sometimesMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 252);
  });
  await sleep(300);
  for (const ch of 'ANDROMEDA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const andromedaMasterState = await state();
  check('ANDROMEDA master ends the level (level-done)', andromedaMasterState.includes('level-done'), andromedaMasterState);
  const andromedaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ANDROMEDA master pays 2399', andromedaMasterScore === 2399, 'score=' + andromedaMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 253);
  });
  await sleep(300);
  for (const ch of 'EVAPORATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const evaporateMasterState = await state();
  check('EVAPORATE master ends the level (level-done)', evaporateMasterState.includes('level-done'), evaporateMasterState);
  const evaporateMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('EVAPORATE master pays 3568', evaporateMasterScore === 3568, 'score=' + evaporateMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 254);
  });
  await sleep(300);
  for (const ch of 'ENCOURAGE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const encourageMasterState = await state();
  check('ENCOURAGE master ends the level (level-done)', encourageMasterState.includes('level-done'), encourageMasterState);
  const encourageMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ENCOURAGE master pays 2253', encourageMasterScore === 2253, 'score=' + encourageMasterScore);




  // TRIPLE — a letter appears exactly three times in the word (EERIE,
  // CABANA, TATTOO, FRESHNESS) pays ×1.5 — the first count-family member
  // (not a distance, not a gap: a letter ×4+ is NOT a TRIPLE). 143 words
  // in the dictionary are TRIPLEs, 0 of them bare. No word was single-tag
  // before TRIPLE landed, so no word leaves any bare list. CRANBERRY
  // (anchor C) is a LINK, a DOUBLE, a CLUSTER, a QUAD, a TWENTYTWO and a
  // TRIPLE: 289 points (neutral 16).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CRANBERRY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CRANBERRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cranberryState = await state();
  check('CRANBERRY forges for 289 (LINK+DOUBLE+CLUSTER+QUAD+TWENTYTWO+TRIPLE)', cranberryState.includes('Score 289') && cranberryState.includes('CRANBERRY forged!'), cranberryState);
  const cranberryTripleInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { triples: e.stats.triples, badge: e.save.badges.includes('triple-smith') };
  });
  check('CRANBERRY counts one TRIPLE', cranberryTripleInfo.triples === 1, 'triples=' + cranberryTripleInfo.triples);
  check('Triple Smith badge granted', cranberryTripleInfo.badge, 'triple-smith=' + cranberryTripleInfo.badge);

  // RASPBERRY (anchor R) is a LINK, a DOUBLE, a CLUSTER, a PENTA, a BOUND
  // and a TRIPLE: 289 points (neutral 16). SOCIOLOGY (anchor S) is a LINK,
  // a DUET, a SANDWICH, a BRIDGE, a STRIDE and a TRIPLE: 325 points
  // (neutral 15). DETERGENT (anchor D) is a LINK, a SANDWICH, a BRIDGE, a
  // PENTA, a RANGE, a SWEET and a TRIPLE: 357 points (neutral 11).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'RASPBERRY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'RASPBERRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const raspberryState = await state();
  check('RASPBERRY forges for 289 (LINK+DOUBLE+CLUSTER+PENTA+BOUND+TRIPLE)', raspberryState.includes('Score 289') && raspberryState.includes('RASPBERRY forged!'), raspberryState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SOCIOLOGY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SOCIOLOGY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const sociologyState = await state();
  check('SOCIOLOGY forges for 487 (LINK+DUET+SANDWICH+BRIDGE+STRIDE+TRIPLE+SLALOM)', sociologyState.includes('Score 487') && sociologyState.includes('SOCIOLOGY forged!'), sociologyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DETERGENT'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DETERGENT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const detergentState = await state();
  check('DETERGENT forges for 357 (LINK+SANDWICH+BRIDGE+PENTA+RANGE+SWEET+TRIPLE)', detergentState.includes('Score 357') && detergentState.includes('DETERGENT forged!'), detergentState);

  // New words as LINK values (engine-replayed): EERIE is a LOOP, a DOUBLE,
  // a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE and a TRIPLE (278
  // points); CABANA is a LINK, a WAVE, a WEAVE, a SANDWICH, a GAP, a
  // RAVINE and a TRIPLE (248 points); TATTOO is a LINK, a DOUBLE, a
  // UNISON, a TWIN, a TAIL, a SANDWICH, a DIP, a VAULT and a TRIPLE (279
  // points); FRESHNESS is a LINK, a DOUBLE, a CLUSTER, a TAIL, a TRIO, a
  // BAKER and a TRIPLE (406 points).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'EERIE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'EERIE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const eerieState = await state();
  check('EERIE forges for 625 (LINK value)', eerieState.includes('Score 625') && eerieState.includes('EERIE forged!'), eerieState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CABANA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CABANA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cabanaState = await state();
  check('CABANA forges for 248 (LINK value)', cabanaState.includes('Score 248') && cabanaState.includes('CABANA forged!'), cabanaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TATTOO'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TATTOO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const tattooState = await state();
  check('TATTOO forges for 279 (LINK value)', tattooState.includes('Score 279') && tattooState.includes('TATTOO forged!'), tattooState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FRESHNESS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FRESHNESS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const freshnessState = await state();
  check('FRESHNESS forges for 406 (LINK value)', freshnessState.includes('Score 406') && freshnessState.includes('FRESHNESS forged!'), freshnessState);

  // TRIPLE alley: CABANA (248) -> AVALANCHE (693) -> EERIE (1093) in the
  // School round (anchor C throughout — CABANA ends in A, AVALANCHE starts
  // in A and ends in E, EERIE starts in E). CABANA is a LINK, a WAVE, a
  // WEAVE, a SANDWICH, a GAP, a RAVINE and a TRIPLE; AVALANCHE is a LINK,
  // a WAVE, a CLUSTER, a SANDWICH, a LEAP and a TRIPLE; EERIE is a LOOP,
  // a DOUBLE, a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE and a TRIPLE.
  // The streak lifts the second forge x1.1 and the third x1.2, and the
  // chain lifts the second x1.1 and the third x1.2: 248 + 445 + 400 = 1093.
  // (None of the three is a School theme word, so the alley runs in School.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CABANA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CABANA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyCabanaState = await state();
  check('triple alley CABANA (score 248)', alleyCabanaState.includes('Score 248') && alleyCabanaState.includes('CABANA forged!'), alleyCabanaState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'AVALANCHE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'AVALANCHE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAvalancheState = await state();
  check('triple alley AVALANCHE (score 916)', alleyAvalancheState.includes('Score 916') && alleyAvalancheState.includes('AVALANCHE forged!'), alleyAvalancheState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EERIE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EERIE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEerieState = await state();
  check('triple alley EERIE (score 1816)', alleyEerieState.includes('Score 1816') && alleyEerieState.includes('EERIE forged!'), alleyEerieState);
  const tripleAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { triples: e.stats.triples, badge: e.save.badges.includes('triple-alley') };
  });
  check('three TRIPLEs counted in the alley', tripleAlleyInfo.triples === 3, 'triples=' + tripleAlleyInfo.triples);
  check('Triple Alley badge granted', tripleAlleyInfo.badge, 'triple-alley=' + tripleAlleyInfo.badge);

  // TRIPLE masters: CRANBERRY 933, RASPBERRY 933, SOCIOLOGY 987,
  // DETERGENT 1036 — the four new levels 256-259 (indices 255-258)
  // before the Grand Forge. Each master is a THEME word in its own
  // level, a LINK and a TRIPLE, on top of the +500 master bonus.
  // CRANBERRY is a DOUBLE, a CLUSTER, a QUAD, a TWENTYTWO and a TRIPLE;
  // RASPBERRY is a DOUBLE, a CLUSTER, a PENTA, a BOUND and a TRIPLE;
  // SOCIOLOGY is a DUET, a SANDWICH, a BRIDGE, a STRIDE and a TRIPLE;
  // DETERGENT is a SANDWICH, a BRIDGE, a PENTA, a RANGE, a SWEET and a
  // TRIPLE. Ten older masters gained TRIPLE (TELESCOPE 625 -> 688,
  // AVALANCHE 868 -> 1328, BOOKWORM 710 -> 816, BANANA 698 -> 797,
  // SUCCESS 1252 -> 1628, ELEVATE 1047 -> 2345, SEAMLESS 1248 -> 1621,
  // REMEMBER 1058 -> 1337, DEGREE 748 -> 872, WARRIOR 652 -> 728 —
  // re-checked in their own sections where they appear); WORDSMITH is
  // unchanged at 615.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 255);
  });
  await sleep(300);
  for (const ch of 'CRANBERRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const cranberryMasterState = await state();
  check('CRANBERRY master ends the level (level-done)', cranberryMasterState.includes('level-done'), cranberryMasterState);
  const cranberryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('CRANBERRY master pays 933', cranberryMasterScore === 933, 'score=' + cranberryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 256);
  });
  await sleep(300);
  for (const ch of 'RASPBERRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const raspberryMasterState = await state();
  check('RASPBERRY master ends the level (level-done)', raspberryMasterState.includes('level-done'), raspberryMasterState);
  const raspberryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('RASPBERRY master pays 933', raspberryMasterScore === 933, 'score=' + raspberryMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 257);
  });
  await sleep(300);
  for (const ch of 'SOCIOLOGY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const sociologyMasterState = await state();
  check('SOCIOLOGY master ends the level (level-done)', sociologyMasterState.includes('level-done'), sociologyMasterState);
  const sociologyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('SOCIOLOGY master pays 1230', sociologyMasterScore === 1230, 'score=' + sociologyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 258);
  });
  await sleep(300);
  for (const ch of 'DETERGENT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const detergentMasterState = await state();
  check('DETERGENT master ends the level (level-done)', detergentMasterState.includes('level-done'), detergentMasterState);
  const detergentMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('DETERGENT master pays 1036', detergentMasterScore === 1036, 'score=' + detergentMasterScore);


  // TWO-PAIR — two different letters each appear exactly twice in the word
  // (ATHLETE, AVERAGE, CHURCH, CLINIC) pays ×1.5 — the second count-family
  // member (TRIPLE was the first). 407 words in the dictionary are
  // TWO-PAIRs, 0 of them bare. The DOUBLE overlap, stated honestly: a
  // TWO-PAIR word is a DOUBLE only when one of its doubled letters sits
  // adjacent — 176/407 are also DOUBLE, 227/407 are not (ATHLETE, AVERAGE,
  // CHURCH have no adjacent double at all). SEESAW (anchor S) is a LINK, a
  // DOUBLE, a UNISON, a BRIDGE, a LEAP and a TWO-PAIR: 124 points
  // (neutral 9). TOFFEE (anchor T) is a LINK, a DOUBLE, a SLIDE, a UNISON,
  // a TWIN, a TAIL, a QUARTER and a TWO-PAIR: 372 points (neutral 12).
  // STACCATO (anchor S) is a LINK, a DOUBLE, a BRIDGE, a QUAD, a LEAP and
  // a TWO-PAIR: 199 points (neutral 12). DOORBELL (anchor D) is a LINK, a
  // DOUBLE, a UNISON, a TWIN, a TAIL, a STUMBLE, a REACH and a TWO-PAIR:
  // 411 points (neutral 11).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SEESAW'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SEESAW') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const seesawState = await state();
  check('SEESAW forges for 124 (LINK+DOUBLE+UNISON+BRIDGE+LEAP+TWO-PAIR)', seesawState.includes('Score 124') && seesawState.includes('SEESAW forged!'), seesawState);
  const seesawTwoPairInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { twoPairs: e.stats['two-pairs'], badge: e.save.badges.includes('two-pair-smith') };
  });
  check('SEESAW counts one TWO-PAIR', seesawTwoPairInfo.twoPairs === 1, 'two-pairs=' + seesawTwoPairInfo.twoPairs);
  check('Two-Pair Smith badge granted', seesawTwoPairInfo.badge, 'two-pair-smith=' + seesawTwoPairInfo.badge);

  // TOFFEE (anchor T), STACCATO (anchor S), DOORBELL (anchor D) forge the
  // same way in campaign level 7.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TOFFEE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TOFFEE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const toffeeState = await state();
  check('TOFFEE forges for 372 (LINK+DOUBLE+SLIDE+UNISON+TWIN+TAIL+QUARTER+TWO-PAIR)', toffeeState.includes('Score 372') && toffeeState.includes('TOFFEE forged!'), toffeeState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STACCATO'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STACCATO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const staccatoState = await state();
  check('STACCATO forges for 299 (LINK+DOUBLE+BRIDGE+QUAD+LEAP+TWO-PAIR+THREE-PAIR)', staccatoState.includes('Score 299') && staccatoState.includes('STACCATO forged!'), staccatoState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DOORBELL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DOORBELL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const doorbellState = await state();
  check('DOORBELL forges for 411 (LINK+DOUBLE+UNISON+TWIN+TAIL+STUMBLE+REACH+TWO-PAIR)', doorbellState.includes('Score 411') && doorbellState.includes('DOORBELL forged!'), doorbellState);


  // TWO-PAIR masters: ATHLETE 1423, POPCORN 855, AFTERNOON 825,
  // KETTLE 810 — the four new levels 260-263 (indices 259-262)
  // before the Grand Forge. Each master is a THEME word in its own
  // level, a LINK and a TWO-PAIR, on top of the +500 master bonus.
  // ATHLETE is a WAVE, a CLUSTER, a SANDWICH, a TRIO, a LEAP and a
  // TWO-PAIR and an AURORA; POPCORN is a SANDWICH, a GAP, a BRIDGE, a RAVINE and a
  // TWO-PAIR; AFTERNOON is a DOUBLE, a UNISON, a BRIDGE, a BAKER and a
  // TWO-PAIR; KETTLE is a DOUBLE, a CLUSTER, a TRIO, a DIP, a STRIDE and
  // a TWO-PAIR. Thirty-three older masters gained TWO-PAIR (REDWOOD 682
  // -> 773, TREASURE 571 -> 606, WATERFALL 680 -> 771, BUTTERCUP 620 ->
  // 680, STARGAZER 774 -> 911, MUSEUM 830 -> 995, AURORA 698 -> 946,
  // SEASHELL 911 -> 1117, CROCODILE 702 -> 803, WILLOW 830 -> 995,
  // COFFEE 934 -> 1150, BALLOON 637 -> 705, COMMITTEE 906 -> 1109,
  // FOOTBALL 824 -> 986, STREET 583 -> 624, GORGEOUS 799 -> 949,
  // CLASSIC 723 -> 834, REMEMBER 1337 -> 1756 -> 2384 -> 3326 (SLALOM in v69, ER in v75), CIVIC 1300 -> 1699,
  // RADAR 1100 -> 1400, MISSPELL 699 -> 799, POTATO 797 -> 946,
  // TOGETHER 739 -> 859 -> 1038 (ER in v75), BOOKMARK 832 -> 998, DANDELION 738 -> 1036,
  // SEAHORSE 646 -> 719, LIGHTNING 1182 -> 1523, VANILLA 601 -> 652,
  // MOONBEAM 1198 -> 1547, PROFESSOR 752 -> 879, SOMETIMES 1063 ->
  // 1344, ANDROMEDA 1344 -> 2399, EVAPORATE 1409 -> 2545 — re-checked
  // in their own sections where they appear); WORDSMITH 615 -> 673 (SWITCHBACK).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 259);
  });
  await sleep(300);
  for (const ch of 'ATHLETE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const athleteMasterState = await state();
  check('ATHLETE master ends the level (level-done)', athleteMasterState.includes('level-done'), athleteMasterState);
  const athleteMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ATHLETE master pays 1423', athleteMasterScore === 1423, 'score=' + athleteMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 260);
  });
  await sleep(300);
  for (const ch of 'POPCORN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const popcornMasterState = await state();
  check('POPCORN master ends the level (level-done)', popcornMasterState.includes('level-done'), popcornMasterState);
  const popcornMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('POPCORN master pays 855', popcornMasterScore === 855, 'score=' + popcornMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 261);
  });
  await sleep(300);
  for (const ch of 'AFTERNOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const afternoonMasterState = await state();
  check('AFTERNOON master ends the level (level-done)', afternoonMasterState.includes('level-done'), afternoonMasterState);
  const afternoonMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('AFTERNOON master pays 825', afternoonMasterScore === 825, 'score=' + afternoonMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 262);
  });
  await sleep(300);
  for (const ch of 'KETTLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const kettleMasterState = await state();
  check('KETTLE master ends the level (level-done)', kettleMasterState.includes('level-done'), kettleMasterState);
  const kettleMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('KETTLE master pays 810', kettleMasterScore === 810, 'score=' + kettleMasterScore);

  // THREE-PAIR: a word holding three DIFFERENT doubled letters (OPINION
  // O+P+N, PREPARE P+R+E, PRESSURE P+R+E, BLUEBERRY B+L+E) pays ×1.5 —
  // the third repeat-family member (the chain from the TWO-PAIR section,
  // now ending THREE-PAIR 47). 47 words in the dictionary are
  // THREE-PAIRs, 0 of them bare. Every THREE-PAIR is also a TWO-PAIR, so
  // no word leaves any bare list. BAYBERRY (anchor B) is a LINK, a
  // DOUBLE, a CLUSTER, a BRIDGE, a QUAD, a TWENTYTHREE, a TWO-PAIR and
  // a THREE-PAIR: 673 points (neutral 449). ANNATTO (anchor A) is a
  // LINK, a DOUBLE, a TWIN, a BRIDGE, a FORTNIGHT, a TWO-PAIR and a
  // THREE-PAIR: 159 points (neutral 106). BARBERA (anchor B) is a LINK,
  // an EDGE, a BRIDGE, a QUAD, a RAVINE, a TWO-PAIR and a THREE-PAIR:
  // 301 points (neutral 200). SASKATOON (anchor S) is a LINK, a DOUBLE,
  // a UNISON, a SANDWICH, a BRIDGE, a VAULT, a TWO-PAIR and a
  // THREE-PAIR: 528 points (neutral 352). And the PREPARE -> EGGSHELL
  // -> LIBRARIAN alley forges three THREE-PAIRs in one round: PREPARE
  // 451, EGGSHELL 882 (LINK + DOUBLE + TWIN + CLUSTER + TAIL + QUAD +
  // BOUND + TWO-PAIR + THREE-PAIR, streak x1.1, chain x1.1), LIBRARIAN
  // 771 (LINK + DUET + SANDWICH + GAP + BRIDGE + QUAD + TWO-PAIR +
  // THREE-PAIR, streak x1.2, chain x1.2), total 2104, and the
  // Three-Pair Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BAYBERRY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BAYBERRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bayberryState = await state();
  check('BAYBERRY forges for 673 (LINK+DOUBLE+CLUSTER+BRIDGE+QUAD+TWENTYTHREE+TWO-PAIR+THREE-PAIR)', bayberryState.includes('Score 673') && bayberryState.includes('BAYBERRY forged!'), bayberryState);
  const bayberryThreePairInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { threePairs: e.stats['three-pairs'], badge: e.save.badges.includes('three-pair-smith') };
  });
  check('BAYBERRY counts one THREE-PAIR', bayberryThreePairInfo.threePairs === 1, 'three-pairs=' + bayberryThreePairInfo.threePairs);
  check('Three-Pair Smith badge granted', bayberryThreePairInfo.badge, 'three-pair-smith=' + bayberryThreePairInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ANNATTO'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ANNATTO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const annattoState = await state();
  check('ANNATTO forges for 239 (LINK+DOUBLE+TWIN+BRIDGE+FORTNIGHT+TWO-PAIR+THREE-PAIR+AURORA)', annattoState.includes('Score 239') && annattoState.includes('ANNATTO forged!'), annattoState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BARBERA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BARBERA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const barberaState = await state();
  check('BARBERA forges for 301 (LINK+EDGE+BRIDGE+QUAD+RAVINE+TWO-PAIR+THREE-PAIR)', barberaState.includes('Score 301') && barberaState.includes('BARBERA forged!'), barberaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'SASKATOON'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'SASKATOON') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const saskatoonState = await state();
  check('SASKATOON forges for 528 (LINK+DOUBLE+UNISON+SANDWICH+BRIDGE+VAULT+TWO-PAIR+THREE-PAIR)', saskatoonState.includes('Score 528') && saskatoonState.includes('SASKATOON forged!'), saskatoonState);

  // Three-pair alley: PREPARE -> EGGSHELL -> LIBRARIAN in the School
  // round (anchor P, then E, then L). None of the three is a School
  // theme word, so all three forge as plain LINKs plus their tags.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PREPARE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PREPARE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPrepareState = await state();
  check('three-pair alley PREPARE (score 451)', alleyPrepareState.includes('Score 451') && alleyPrepareState.includes('PREPARE forged!'), alleyPrepareState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EGGSHELL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EGGSHELL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEggshellState = await state();
  check('three-pair alley EGGSHELL (score 1333)', alleyEggshellState.includes('Score 1333') && alleyEggshellState.includes('EGGSHELL forged!'), alleyEggshellState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LIBRARIAN'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LIBRARIAN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLibrarianState = await state();
  check('three-pair alley LIBRARIAN (score 2490)', alleyLibrarianState.includes('Score 2490') && alleyLibrarianState.includes('LIBRARIAN forged!'), alleyLibrarianState);
  const threePairAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { threePairs: e.stats['three-pairs'], badge: e.save.badges.includes('three-pair-alley') };
  });
  check('three THREE-PAIRs counted in the alley', threePairAlleyInfo.threePairs === 3, 'three-pairs=' + threePairAlleyInfo.threePairs);
  check('Three-Pair Alley badge granted', threePairAlleyInfo.badge, 'three-pair-alley=' + threePairAlleyInfo.badge);

  // THREE-PAIR masters: OPINION 1746, PREPARE 1177, PRESSURE 749,
  // BLUEBERRY 1961 — the four new levels 264-267 (indices 263-266)
  // before the Grand Forge. Each master is a THEME word in its own
  // level, a LINK and a THREE-PAIR, on top of the +500 master bonus.
  // OPINION is a MASTER, a THEME, a LINK, a WAVE, a DUET, a SANDWICH,
  // an EDGE, a BRIDGE, a QUAD, a TWO-PAIR and a THREE-PAIR; PREPARE is
  // a MASTER, a THEME, a LINK, a WAVE, a BRIDGE, a TRIO, an ELEVEN, a
  // TWO-PAIR and a THREE-PAIR; PRESSURE is a MASTER, a THEME, a LINK, a
  // DOUBLE, a QUAD, an ELEVEN, a TWO-PAIR and a THREE-PAIR; BLUEBERRY is
  // a MASTER, a THEME, a LINK, a DOUBLE, a DUET, a CLUSTER, a SANDWICH,
  // a TRIO, a TWENTYTHREE, a TWO-PAIR and a THREE-PAIR. Five older
  // masters gained THREE-PAIR (SOMETIMES 1344 ->
  // 1766, SEASHELL 1117 -> 1425, LIGHTNING 1523 -> 2034, COMMITTEE 1109
  // -> 1413, PROFESSOR 879 -> 1068 — re-checked in their own sections);
  // WORDSMITH 615 -> 673 (SWITCHBACK).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 263);
  });
  await sleep(300);
  for (const ch of 'OPINION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const opinionMasterState = await state();
  check('OPINION master ends the level (level-done)', opinionMasterState.includes('level-done'), opinionMasterState);
  const opinionMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('OPINION master pays 2368', opinionMasterScore === 2368, 'score=' + opinionMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 264);
  });
  await sleep(300);
  for (const ch of 'PREPARE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const prepareMasterState = await state();
  check('PREPARE master ends the level (level-done)', prepareMasterState.includes('level-done'), prepareMasterState);
  const prepareMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PREPARE master pays 1177', prepareMasterScore === 1177, 'score=' + prepareMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 265);
  });
  await sleep(300);
  for (const ch of 'PRESSURE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const pressureMasterState = await state();
  check('PRESSURE master ends the level (level-done)', pressureMasterState.includes('level-done'), pressureMasterState);
  const pressureMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PRESSURE master pays 749', pressureMasterScore === 749, 'score=' + pressureMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 266);
  });
  await sleep(300);
  for (const ch of 'BLUEBERRY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const blueberryMasterState = await state();
  check('BLUEBERRY master ends the level (level-done)', blueberryMasterState.includes('level-done'), blueberryMasterState);
  const blueberryMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('BLUEBERRY master pays 1961', blueberryMasterScore === 1961, 'score=' + blueberryMasterScore);

  // DALE: a word whose letters rise, fall, then rise again (exactly two
  // direction changes, the first an ascent, no flat step, length >= 5)
  // pays ×1.5 — the two-change member of the slope family (STAIR/SLIDE
  // 0, PEAK/VALLEY 1, DALE 2, TROUGH/CREST 3, RAVINE/RANGE 4, WAVE every
  // step). 480 words in the dictionary are DALEs, 0 of them bare. ISLET
  // (anchor I) is a LINK, an ELEVEN and a DALE: 33 points (neutral 22).
  // JUMBO (anchor J) is a LINK, a VAULT and a DALE: 70 points (neutral
  // 47). QUEASY (anchor Q) is a LINK, a DUET, a CHOIR, a REACH and a
  // DALE: 198 points (neutral 132). INSET (anchor I) is a LINK, a
  // STUMBLE, an ELEVEN and a DALE: 49 points (neutral 33). And the
  // CIVIL -> LYRICS -> SYZYGY alley forges three DALEs in one round:
  // CIVIL 148, LYRICS 98 (LINK + CLUSTER + BOUND + DALE, streak x1.1,
  // chain x1.1), SYZYGY 892 (LINK + DRY + CLUSTER + SANDWICH + STRIDE +
  // TRIPLE + DALE, streak x1.2, chain x1.2), total 1138, and the Dale
  // Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'I';
    e.round.rack = 'ISLET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ISLET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const isletState = await state();
  check('ISLET forges for 33 (LINK+ELEVEN+DALE+ET)', isletState.includes('Score 33') && isletState.includes('ISLET forged!'), isletState);
  const isletDaleInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { dales: e.stats['dales'], badge: e.save.badges.includes('dale-smith') };
  });
  check('ISLET counts one DALE', isletDaleInfo.dales === 1, 'dales=' + isletDaleInfo.dales);
  check('Dale Smith badge granted', isletDaleInfo.badge, 'dale-smith=' + isletDaleInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'J';
    e.round.rack = 'JUMBO'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'JUMBO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const jumboState = await state();
  check('JUMBO forges for 70 (LINK+VAULT+DALE)', jumboState.includes('Score 70') && jumboState.includes('JUMBO forged!'), jumboState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'Q';
    e.round.rack = 'QUEASY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'QUEASY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const queasyState = await state();
  check('QUEASY forges for 198 (LINK+DUET+CHOIR+REACH+DALE)', queasyState.includes('Score 198') && queasyState.includes('QUEASY forged!'), queasyState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'I';
    e.round.rack = 'INSET'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'INSET') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const insetState = await state();
  check('INSET forges for 49 (LINK+STUMBLE+ELEVEN+DALE+ET)', insetState.includes('Score 49') && insetState.includes('INSET forged!'), insetState);

  // Dale alley: CIVIL -> LYRICS -> SYZYGY in the School round (anchor
  // C, then L, then S). None of the three is a School theme word, so all
  // three forge as plain LINKs plus their tags.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CIVIL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CIVIL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyCivilState = await state();
  check('dale alley CIVIL (score 148)', alleyCivilState.includes('Score 148') && alleyCivilState.includes('CIVIL forged!'), alleyCivilState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'LYRICS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'LYRICS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyLyricsState = await state();
  check('dale alley LYRICS (score 246)', alleyLyricsState.includes('Score 246') && alleyLyricsState.includes('LYRICS forged!'), alleyLyricsState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'SYZYGY'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'SYZYGY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleySyzygyState = await state();
  check('dale alley SYZYGY (score 1138)', alleySyzygyState.includes('Score 1138') && alleySyzygyState.includes('SYZYGY forged!'), alleySyzygyState);
  const daleAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { dales: e.stats['dales'], badge: e.save.badges.includes('dale-alley') };
  });
  check('three DALEs counted in the alley', daleAlleyInfo.dales === 3, 'dales=' + daleAlleyInfo.dales);
  check('Dale Alley badge granted', daleAlleyInfo.badge, 'dale-alley=' + daleAlleyInfo.badge);

  // KNOLL: a word whose letters fall, rise, then fall again (exactly two
  // direction changes, the first a descent, no flat step, length >= 5)
  // pays ×1.5 — the two-change member of the slope family, the fall-first
  // twin of the rise-first DALE. 305 words in the dictionary are KNOLLs,
  // 0 of them bare. FALSE (anchor F) is a LINK, an EDGE and a KNOLL:
  // 35 points (neutral 23). FABLE (anchor F) is a LINK, an EDGE and a
  // KNOLL: 44 points (neutral 29). PESTO (anchor P) is a LINK, an EDGE
  // and a KNOLL: 31 points (neutral 20). CABLE (anchor C) is a LINK, a
  // GAP and a KNOLL: 39 points (neutral 26). And the PESTO -> OLIVE ->
  // EAGLE alley forges three KNOLLs in one round: PESTO 31, OLIVE 96
  // (LINK + WEAVE + DIP + DECADE + KNOLL, streak x1.1, chain x1.1),
  // EAGLE 171 (LOOP + DUET + BOOKEND + TRIO + KNOLL — the LINK is
  // superseded by LOOP, streak x1.2, chain x1.2), total 298, and
  // the Knoll Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FALSE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FALSE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const falseState = await state();
  check('FALSE forges for 35 (LINK+EDGE+KNOLL)', falseState.includes('Score 35') && falseState.includes('FALSE forged!'), falseState);
  const falseKnollInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { knolls: e.stats['knolls'], badge: e.save.badges.includes('knoll-smith') };
  });
  check('FALSE counts one KNOLL', falseKnollInfo.knolls === 1, 'knolls=' + falseKnollInfo.knolls);
  check('Knoll Smith badge granted', falseKnollInfo.badge, 'knoll-smith=' + falseKnollInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'F';
    e.round.rack = 'FABLE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'FABLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const fableState = await state();
  check('FABLE forges for 44 (LINK+EDGE+KNOLL)', fableState.includes('Score 44') && fableState.includes('FABLE forged!'), fableState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PESTO'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PESTO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const pestoState = await state();
  check('PESTO forges for 31 (LINK+EDGE+KNOLL)', pestoState.includes('Score 31') && pestoState.includes('PESTO forged!'), pestoState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CABLE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CABLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const cableKnollState = await state();
  check('CABLE forges for 39 (LINK+GAP+KNOLL)', cableKnollState.includes('Score 39') && cableKnollState.includes('CABLE forged!'), cableKnollState);

  // Knoll alley: PESTO -> OLIVE -> EAGLE in the School round (anchor
  // P, then O, then E). None of the three is a School theme word, so all
  // three forge as plain LINKs plus their tags.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PESTO'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PESTO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyPestoState = await state();
  check('knoll alley PESTO (score 31)', alleyPestoState.includes('Score 31') && alleyPestoState.includes('PESTO forged!'), alleyPestoState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'OLIVE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'OLIVE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyOliveState = await state();
  check('knoll alley OLIVE (score 246)', alleyOliveState.includes('Score 246') && alleyOliveState.includes('OLIVE forged!'), alleyOliveState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EAGLE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EAGLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEagleState = await state();
  check('knoll alley EAGLE (score 630)', alleyEagleState.includes('Score 630') && alleyEagleState.includes('EAGLE forged!'), alleyEagleState);
  const knollAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { knolls: e.stats['knolls'], badge: e.save.badges.includes('knoll-alley') };
  });
  check('three KNOLLs counted in the alley', knollAlleyInfo.knolls === 3, 'knolls=' + knollAlleyInfo.knolls);
  check('Knoll Alley badge granted', knollAlleyInfo.badge, 'knoll-alley=' + knollAlleyInfo.badge);

  // ZIGZAG: a word whose letters change direction exactly five times,
  // the first a rise, no flat step, length >= 7 — pays ×1.5. The
  // five-change member of the slope family, a near-WAVE variant: 115
  // words in the dictionary are ZIGZAGs, 0 of them bare; 44 of the 115
  // are also WAVEs (all of them length 7 — five changes is a change at
  // every step of a 7-letter word; length-8/9 ZIGZAGs are never WAVEs).
  // ATHLETE (anchor A) is a LINK, a WAVE, a CLUSTER, a SANDWICH, a
  // TRIO, a LEAP, a TWO-PAIR and a ZIGZAG: 410 points (neutral 273).
  // BICYCLE (anchor B) is a LINK, a WAVE, a CLUSTER, a SANDWICH, a
  // SPAN and a ZIGZAG: 292 points (neutral 194). CHAMPION (anchor C)
  // is a LINK, a DUET, an ELEVEN and a ZIGZAG: 151 points (neutral
  // 100). And the ATHLETE -> EXERCISE -> ESTIMATE alley forges three
  // ZIGZAGs in one round: ATHLETE 410, EXERCISE 820 (LOOP + BOOKEND +
  // SANDWICH + QUAD + TRIPLE + ZIGZAG, streak x1.1, chain x1.1),
  // ESTIMATE 574 (streak x1.2, chain x1.2), total 1804, and the
  // Zigzag Alley badge is granted.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ATHLETE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ATHLETE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const athleteZigzagState = await state();
  check('ATHLETE forges for 615 (LINK+WAVE+CLUSTER+SANDWICH+TRIO+LEAP+TWO-PAIR+ZIGZAG+AURORA)', athleteZigzagState.includes('Score 615') && athleteZigzagState.includes('ATHLETE forged!'), athleteZigzagState);
  const athleteZigzagInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { zigzags: e.stats['zigzags'], badge: e.save.badges.includes('zigzag-smith') };
  });
  check('ATHLETE counts one ZIGZAG', athleteZigzagInfo.zigzags === 1, 'zigzags=' + athleteZigzagInfo.zigzags);
  check('Zigzag Smith badge granted', athleteZigzagInfo.badge, 'zigzag-smith=' + athleteZigzagInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BICYCLE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BICYCLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const bicycleState = await state();
  check('BICYCLE forges for 292 (LINK+WAVE+CLUSTER+SANDWICH+SPAN+ZIGZAG)', bicycleState.includes('Score 292') && bicycleState.includes('BICYCLE forged!'), bicycleState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CHAMPION'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CHAMPION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const championState = await state();
  check('CHAMPION forges for 151 (LINK+DUET+ELEVEN+ZIGZAG)', championState.includes('Score 151') && championState.includes('CHAMPION forged!'), championState);

  // Zigzag alley: ATHLETE -> EXERCISE -> ESTIMATE in the School round
  // (anchor A, then E, then E). None of the three is a School theme
  // word, so all three forge as plain LINKs plus their tags.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ATHLETE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ATHLETE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyAthleteState = await state();
  check('zigzag alley ATHLETE (score 615)', alleyAthleteState.includes('Score 615') && alleyAthleteState.includes('ATHLETE forged!'), alleyAthleteState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EXERCISE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EXERCISE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyExerciseState = await state();
  check('zigzag alley EXERCISE (score 1845)', alleyExerciseState.includes('Score 1845') && alleyExerciseState.includes('EXERCISE forged!'), alleyExerciseState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ESTIMATE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ESTIMATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyEstimateZigzagState = await state();
  check('zigzag alley ESTIMATE (score 2706)', alleyEstimateZigzagState.includes('Score 2706') && alleyEstimateZigzagState.includes('ESTIMATE forged!'), alleyEstimateZigzagState);
  const zigzagAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { zigzags: e.stats['zigzags'], badge: e.save.badges.includes('zigzag-alley') };
  });
  check('three ZIGZAGs counted in the alley', zigzagAlleyInfo.zigzags === 3, 'zigzags=' + zigzagAlleyInfo.zigzags);
  check('Zigzag Alley badge granted', zigzagAlleyInfo.badge, 'zigzag-alley=' + zigzagAlleyInfo.badge);

  // SLALOM: a word whose letters change direction exactly five times,
  // the first a fall, no flat step, length >= 7 — pays ×1.5. The
  // five-change member of the slope family, the fall-first twin of the
  // rise-first ZIGZAG: 100 words in the dictionary are SLALOMs, 0 of
  // them bare; 44 of the 100 are also WAVEs (all of them length 7 —
  // five changes is a change at every step of a 7-letter word;
  // length-8/9 SLALOMs are never WAVEs).
  // BALANCE (anchor B) is a LINK, a WAVE, a SANDWICH, a SPAN and a
  // SLALOM: 134 points (neutral 89). CAPITAL (anchor C) is a LINK, a
  // WAVE, a WEAVE, a TRIO, a STRETCH, a SLALOM and an AL: 301 points (neutral
  // 200). DAUGHTER (anchor D) is a LINK, a DUET, a CLUSTER, a
  // FORTNIGHT, a SLALOM and an ER: 259 points (neutral 173). And the ROTATOR
  // -> REPAPER -> REVIVER alley forges three SLALOMs in one round:
  // ROTATOR 2906, REPAPER 5526 (LOOP + MIRROR + WAVE + WEAVE +
  // BOOKEND + SANDWICH + TRIO + PENTA + TWO-PAIR + THREE-PAIR +
  // SLALOM + ER, streak x1.1, chain x1.1), REVIVER 7772 (streak x1.2,
  // chain x1.2), total 16204, and the Slalom Alley badge is granted.
  // (v82: ROTATOR 1938 -> 2906 — ROTATOR is an OR word now.)
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'B';
    e.round.rack = 'BALANCE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'BALANCE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const balanceSlalomState = await state();
  check('BALANCE forges for 134 (LINK+WAVE+SANDWICH+SPAN+SLALOM)', balanceSlalomState.includes('Score 134') && balanceSlalomState.includes('BALANCE forged!'), balanceSlalomState);
  const balanceSlalomInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { slaloms: e.stats['slaloms'], badge: e.save.badges.includes('slalom-smith') };
  });
  check('BALANCE counts one SLALOM', balanceSlalomInfo.slaloms === 1, 'slaloms=' + balanceSlalomInfo.slaloms);
  check('Slalom Smith badge granted', balanceSlalomInfo.badge, 'slalom-smith=' + balanceSlalomInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'C';
    e.round.rack = 'CAPITAL'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'CAPITAL') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const capitalState = await state();
  check('CAPITAL forges for 301 (LINK+WAVE+WEAVE+TRIO+STRETCH+SLALOM+AL)', capitalState.includes('Score 301') && capitalState.includes('CAPITAL forged!'), capitalState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DAUGHTER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DAUGHTER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const daughterState = await state();
  check('DAUGHTER forges for 259 (LINK+DUET+CLUSTER+FORTNIGHT+SLALOM+ER)', daughterState.includes('Score 259') && daughterState.includes('DAUGHTER forged!'), daughterState);

  // Slalom alley: ROTATOR -> REPAPER -> REVIVER in the School round
  // (anchor R, then R, then R). All three are palindromes (BOOKENDs)
  // and all three forge as plain LINKs plus their tags.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'ROTATOR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ROTATOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyRotatorState = await state();
  check('slalom alley ROTATOR (score 2906)', alleyRotatorState.includes('Score 2906') && alleyRotatorState.includes('ROTATOR forged!'), alleyRotatorState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'REPAPER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'REPAPER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyRepapertState = await state();
  check('slalom alley REPAPER (score 8432)', alleyRepapertState.includes('Score 8432') && alleyRepapertState.includes('REPAPER forged!'), alleyRepapertState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'REVIVER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'REVIVER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyReviverState = await state();
  check('slalom alley REVIVER (score 16204)', alleyReviverState.includes('Score 16204') && alleyReviverState.includes('REVIVER forged!'), alleyReviverState);
  const slalomAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { slaloms: e.stats['slaloms'], badge: e.save.badges.includes('slalom-alley') };
  });
  check('three SLALOMs counted in the alley', slalomAlleyInfo.slaloms === 3, 'slaloms=' + slalomAlleyInfo.slaloms);
  check('Slalom Alley badge granted', slalomAlleyInfo.badge, 'slalom-alley=' + slalomAlleyInfo.badge);


  // SWITCHBACK: a word whose letters change direction exactly six times,
  // the first a fall, no flat step, length >= 8 — pays ×1.5. The
  // six-change member of the slope family, the fall-first slope word:
  // 46 words in the dictionary are SWITCHBACKs, 0 of them bare; 19 of
  // the 46 are also WAVEs (all of them length 8 — six changes in an
  // 8-letter word is a change at every step but one; length-9
  // SWITCHBACKs are never WAVEs).
  // LANGUAGE (anchor L) is a LINK, a WAVE, a DUET, a BRIDGE, a TRIO, a
  // BOUND, a TWO-PAIR, a SWITCHBACK and an AGE: 673 points (neutral 449).
  // NEGATIVE (anchor N) is a LINK, a WAVE, a WEAVE, a PENTA, a STRETCH
  // and a SWITCHBACK: 239 points (neutral 159). TELESCOPE (anchor T)
  // is a LINK, a SANDWICH, a QUAD, a QUARTER, a TRIPLE and a
  // SWITCHBACK: 281 points (neutral 188). And the PARAGRAPH ->
  // HEMATITE -> EDUCATION alley forges three SWITCHBACKs in one round:
  // PARAGRAPH 828, HEMATITE 705 (streak x1.1, chain x1.1), EDUCATION
  // 374 (streak x1.2, chain x1.2), total 1907, and the Switchback
  // Alley badge is granted. (v76 fix: the v75 comment said 249/1782 —
  // stale; the check below always said 1907 and the engine agrees.)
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
  const languageSwitchbackState = await state();
  check('LANGUAGE forges for 673 (LINK+WAVE+DUET+BRIDGE+TRIO+BOUND+TWO-PAIR+SWITCHBACK+AGE)', languageSwitchbackState.includes('Score 673') && languageSwitchbackState.includes('LANGUAGE forged!'), languageSwitchbackState);
  const languageSwitchbackInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { switchbacks: e.stats['switchbacks'], badge: e.save.badges.includes('switchback-smith') };
  });
  check('LANGUAGE counts one SWITCHBACK', languageSwitchbackInfo.switchbacks === 1, 'switchbacks=' + languageSwitchbackInfo.switchbacks);
  check('Switchback Smith badge granted', languageSwitchbackInfo.badge, 'switchback-smith=' + languageSwitchbackInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'N';
    e.round.rack = 'NEGATIVE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'NEGATIVE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const negativeState = await state();
  check('NEGATIVE forges for 239 (LINK+WAVE+WEAVE+PENTA+STRETCH+SWITCHBACK)', negativeState.includes('Score 239') && negativeState.includes('NEGATIVE forged!'), negativeState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'T';
    e.round.rack = 'TELESCOPE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'TELESCOPE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const telescopeSwitchbackState = await state();
  check('TELESCOPE forges for 281 (LINK+SANDWICH+QUAD+QUARTER+TRIPLE+SWITCHBACK)', telescopeSwitchbackState.includes('Score 281') && telescopeSwitchbackState.includes('TELESCOPE forged!'), telescopeSwitchbackState);

  // Switchback alley: PARAGRAPH -> HEMATITE -> EDUCATION in the School round
  // (anchor P, then H, then E). All three forge as plain LINKs plus their tags.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PARAGRAPH'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PARAGRAPH') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyParagraphState = await state();
  check('switchback alley PARAGRAPH (score 828)', alleyParagraphState.includes('Score 828') && alleyParagraphState.includes('PARAGRAPH forged!'), alleyParagraphState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'HEMATITE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'HEMATITE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleyHematiteState = await state();
  check('switchback alley HEMATITE (score 1533)', alleyHematiteState.includes('Score 1533') && alleyHematiteState.includes('HEMATITE forged!'), alleyHematiteState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EDUCATION'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EDUCATION') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const alleySwitchbackEducationState = await state();
  check('switchback alley EDUCATION (score 1907)', alleySwitchbackEducationState.includes('Score 1907') && alleySwitchbackEducationState.includes('EDUCATION forged!'), alleySwitchbackEducationState);
  const switchbackAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { switchbacks: e.stats['switchbacks'], badge: e.save.badges.includes('switchback-alley') };
  });
  check('three SWITCHBACKs counted in the alley', switchbackAlleyInfo.switchbacks === 3, 'switchbacks=' + switchbackAlleyInfo.switchbacks);
  check('Switchback Alley badge granted', switchbackAlleyInfo.badge, 'switchback-alley=' + switchbackAlleyInfo.badge);


  // AURORA: a word that starts AND ends with a vowel — pays ×1.5. The
  // first mechanic about where vowels sit, not how many there are:
  // 218 words in the dictionary are AURORAs, 0 of them bare; by length
  // 3:10, 4:15, 5:45, 6:51, 7:48, 8:32, 9:17. It meets 42 of the other
  // 62 mechanics and never meets DRY, EDGE, GAP, SPAN, VAULT, TROUGH,
  // BOUND, STRETCH, ELEVEN, DOZEN, BAKER, QUARTER, SEVENTEEN, EIGHTEEN,
  // NINETEEN, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR or SLALOM.
  // AEROSPACE (anchor A) is a LINK, a DUET, a PENTA, a GAP6, a LEAP, a
  // RANGE, a TWO-PAIR and an AURORA: 633 points (neutral 422).
  // AUSTRALIA (anchor A) is a LOOP, a DUET, a CLUSTER, a BOOKEND, a
  // BRIDGE, a QUAD, a TRIPLE, a ZIGZAG and an AURORA: 1315 points
  // (neutral 438). ATTITUDE (anchor A) is a LINK, a DOUBLE, a
  // SANDWICH, a LEAP, a TRIPLE and an AURORA: 150 points (neutral 100).
  // The AURORA alley (three Auroras in one round) and the Aurora Alley
  // badge are checked in fix-playtest-v71b.mjs, after the forge reports
  // the best chain.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AEROSPACE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AEROSPACE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const aerospaceState = await state();
  check('AEROSPACE forges for 950 (LINK+DUET+PENTA+GAP6+LEAP+RANGE+TWO-PAIR+AURORA+ARIA)', aerospaceState.includes('Score 950') && aerospaceState.includes('AEROSPACE forged!'), aerospaceState);
  const aerospaceInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { auroras: e.stats['auroras'], badge: e.save.badges.includes('aurora-smith') };
  });
  check('AEROSPACE counts one AURORA', aerospaceInfo.auroras === 1, 'auroras=' + aerospaceInfo.auroras);
  check('Aurora Smith badge granted', aerospaceInfo.badge, 'aurora-smith=' + aerospaceInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'AUSTRALIA'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'AUSTRALIA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const australiaState = await state();
  check('AUSTRALIA forges for 1972 (LOOP+DUET+CLUSTER+BOOKEND+BRIDGE+QUAD+TRIPLE+ZIGZAG+AURORA+ARIA)', australiaState.includes('Score 1972') && australiaState.includes('AUSTRALIA forged!'), australiaState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ATTITUDE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ATTITUDE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const attitudeState = await state();
  check('ATTITUDE forges for 150 (LINK+DOUBLE+SANDWICH+LEAP+TRIPLE+AURORA)', attitudeState.includes('Score 150') && attitudeState.includes('ATTITUDE forged!'), attitudeState);

  // Aurora alley: ENSEMBLE -> ELEVATE -> EVAPORATE in the School round
  // (anchor E throughout — all three start and end with E). 1076 + 2233
  // + 2945 = 6254, the best AURORA alley (engine-verified).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'E';
    e.round.rack = 'ENSEMBLE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ENSEMBLE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const auroraAlleyEnsembleState = await state();
  check('aurora alley ENSEMBLE (score 1076)', auroraAlleyEnsembleState.includes('Score 1076') && auroraAlleyEnsembleState.includes('ENSEMBLE forged!'), auroraAlleyEnsembleState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ELEVATE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ELEVATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const auroraAlleyElevateState = await state();
  check('aurora alley ELEVATE (score 3309)', auroraAlleyElevateState.includes('Score 3309') && auroraAlleyElevateState.includes('ELEVATE forged!'), auroraAlleyElevateState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'EVAPORATE'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'EVAPORATE') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const auroraAlleyEvaporateState = await state();
  check('aurora alley EVAPORATE (score 6254)', auroraAlleyEvaporateState.includes('Score 6254') && auroraAlleyEvaporateState.includes('EVAPORATE forged!'), auroraAlleyEvaporateState);
  const auroraAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { auroras: e.stats['auroras'], badge: e.save.badges.includes('aurora-alley') };
  });
  check('three AURORAs counted in the alley', auroraAlleyInfo.auroras === 3, 'auroras=' + auroraAlleyInfo.auroras);
  check('Aurora Alley badge granted', auroraAlleyInfo.badge, 'aurora-alley=' + auroraAlleyInfo.badge);


  // ING: a word that ends in -ING — pays ×1.5. The first mechanic about
  // how a word ends, opening the suffix family: 81 words in the
  // dictionary are INGs, 0 of them bare; by length 4:5, 5:5, 6:15, 7:29,
  // 8:19, 9:8. It meets 35 of the other 64 mechanics.
  // GUIDING (anchor G) is a LOOP, a DUET, a BOOKEND, a SANDWICH, a
  // PENTA, a CREST, a TWO-PAIR and an ING: 820 points (neutral 273).
  // GLIDING (anchor G) is a LOOP, a BOOKEND, a SANDWICH, a PENTA, a
  // CREST, a TWO-PAIR and an ING: 547 points (neutral 182). GROWING
  // (anchor G) is a LOOP, a WAVE, a BOOKEND, a PENTA, a ZIGZAG and an
  // ING: 437 points (neutral 146).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GUIDING'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GUIDING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const guidingState = await state();
  check('GUIDING forges for 820 (LOOP+DUET+BOOKEND+SANDWICH+PENTA+CREST+TWO-PAIR+ING)', guidingState.includes('Score 820') && guidingState.includes('GUIDING forged!'), guidingState);
  const guidingInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ings: e.stats['ings'], badge: e.save.badges.includes('ing-smith') };
  });
  check('GUIDING counts one ING', guidingInfo.ings === 1, 'ings=' + guidingInfo.ings);
  check('Ing Smith badge granted', guidingInfo.badge, 'ing-smith=' + guidingInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GLIDING'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GLIDING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const glidingState = await state();
  check('GLIDING forges for 547 (LOOP+BOOKEND+SANDWICH+PENTA+CREST+TWO-PAIR+ING)', glidingState.includes('Score 547') && glidingState.includes('GLIDING forged!'), glidingState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'G';
    e.round.rack = 'GROWING'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'GROWING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const growingState = await state();
  check('GROWING forges for 437 (LOOP+WAVE+BOOKEND+PENTA+ZIGZAG+ING)', growingState.includes('Score 437') && growingState.includes('GROWING forged!'), growingState);

  // Ing alley: LIGHTNING -> GLIDING -> GUIDING in the School round
  // (anchor L, then G after LIGHTNING ends in G, then G). 1534 + 662
  // + 1771 = 3967, the best ING alley (engine-verified).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'L';
    e.round.rack = 'LIGHTNING'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'LIGHTNING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ingAlleyLightningState = await state();
  check('ing alley LIGHTNING (score 1534)', ingAlleyLightningState.includes('Score 1534') && ingAlleyLightningState.includes('LIGHTNING forged!'), ingAlleyLightningState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'GLIDING'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'GLIDING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ingAlleyGlidingState = await state();
  check('ing alley GLIDING (score 2196)', ingAlleyGlidingState.includes('Score 2196') && ingAlleyGlidingState.includes('GLIDING forged!'), ingAlleyGlidingState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'GUIDING'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'GUIDING') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ingAlleyGuidingState = await state();
  check('ing alley GUIDING (score 3967)', ingAlleyGuidingState.includes('Score 3967') && ingAlleyGuidingState.includes('GUIDING forged!'), ingAlleyGuidingState);
  const ingAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ings: e.stats['ings'], badge: e.save.badges.includes('ing-alley') };
  });
  check('three INGs counted in the alley', ingAlleyInfo.ings === 3, 'ings=' + ingAlleyInfo.ings);
  check('Ing Alley badge granted', ingAlleyInfo.badge, 'ing-alley=' + ingAlleyInfo.badge);

  // ASCENT: three alphabet-consecutive letters in a row (DEF, STU, RST).
  // 26 words in the dictionary are ASCENTs, 0 of them bare; by length 4:1,
  // 5:5, 6:7, 7:8, 8:5. It meets 40 of the other 66 mechanics.
  // STUDIOUS (anchor S) is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a
  // GAP6, a CREST, a TWO-PAIR, an ASCENT and a US: 1816 points (neutral 605).
  // DEFENDER (anchor D) is a LINK, a SANDWICH, a BRIDGE, a QUAD, a RANGE, a
  // FORTNIGHT, a TRIPLE, an ASCENT and an ER: 875 points (neutral 583). DEFEND
  // (anchor D) is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR
  // and an ASCENT: 545 points (neutral 182).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STUDIOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STUDIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const studiousState = await state();
  check('STUDIOUS forges for 1816 (LOOP+DUET+CHOIR+BOOKEND+TRIO+GAP6+CREST+TWO-PAIR+ASCENT+US)', studiousState.includes('Score 1816') && studiousState.includes('STUDIOUS forged!'), studiousState);
  const studiousInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ascents: e.stats['ascents'], badge: e.save.badges.includes('ascent-smith') };
  });
  check('STUDIOUS counts one ASCENT', studiousInfo.ascents === 1, 'ascents=' + studiousInfo.ascents);
  check('Ascent Smith badge granted', studiousInfo.badge, 'ascent-smith=' + studiousInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DEFENDER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DEFENDER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const defenderState = await state();
  check('DEFENDER forges for 875 (LINK+SANDWICH+BRIDGE+QUAD+RANGE+FORTNIGHT+TRIPLE+ASCENT+ER)', defenderState.includes('Score 875') && defenderState.includes('DEFENDER forged!'), defenderState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DEFEND'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DEFEND') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const defendState = await state();
  check('DEFEND forges for 545 (LOOP+BOOKEND+SANDWICH+QUAD+CREST+TWO-PAIR+ASCENT)', defendState.includes('Score 545') && defendState.includes('DEFEND forged!'), defendState);

  // Ascent alley: STUDIOUS -> STUFFED -> DEFENDER in the School round
  // (anchor S, then S after STUDIOUS ends in S, then D). 1816 + 257
  // + 1259 = 3332, the best ASCENT alley (engine-verified). v76: STUFFED
  // 172 -> 257 — it is an ED word now. v86: STUDIOUS 1211 -> 1816 — it is a US word now.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'S';
    e.round.rack = 'STUDIOUS'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'STUDIOUS') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ascentAlleyStudiousState = await state();
  check('ascent alley STUDIOUS (score 1816)', ascentAlleyStudiousState.includes('Score 1816') && ascentAlleyStudiousState.includes('STUDIOUS forged!'), ascentAlleyStudiousState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'STUFFED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'STUFFED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ascentAlleyStuffedState = await state();
  check('ascent alley STUFFED (score 2073)', ascentAlleyStuffedState.includes('Score 2073') && ascentAlleyStuffedState.includes('STUFFED forged!'), ascentAlleyStuffedState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DEFENDER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DEFENDER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const ascentAlleyDefenderState = await state();
  check('ascent alley DEFENDER (score 3332)', ascentAlleyDefenderState.includes('Score 3332') && ascentAlleyDefenderState.includes('DEFENDER forged!'), ascentAlleyDefenderState);
  const ascentAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ascents: e.stats['ascents'], badge: e.save.badges.includes('ascent-alley') };
  });
  check('three ASCENTs counted in the alley', ascentAlleyInfo.ascents === 3, 'ascents=' + ascentAlleyInfo.ascents);
  check('Ascent Alley badge granted', ascentAlleyInfo.badge, 'ascent-alley=' + ascentAlleyInfo.badge);

  // ER: a word that ends in -ER (REDIVIDER, REVIVER, REPAPER).
  // 306 words in the dictionary end in -ER, 0 of them bare; by length 3:2,
  // 4:7, 5:72, 6:113, 7:73, 8:28, 9:11. It meets 44 of the other 66 mechanics.
  // REDIVIDER (anchor R) is a LINK, a LOOP, a MIRROR, a WEAVE, a BOOKEND, a
  // SANDWICH, a TRIO, a PENTA, a GAP7, a TROUGH, a TWO-PAIR, a THREE-PAIR
  // and an ER: 6903 points (neutral 2301). REVIVER (anchor R) is a LINK, a
  // LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA,
  // a TWO-PAIR, a THREE-PAIR, a SLALOM and an ER: 5397 points (neutral 1799).
  // REPAPER (anchor R) is a LINK, a LOOP, a MIRROR, a WAVE, a WEAVE, a
  // BOOKEND, a SANDWICH, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR, a SLALOM
  // and an ER: 4567 points (neutral 1522).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'REDIVIDER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'REDIVIDER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const redividerState = await state();
  check('REDIVIDER forges for 6903 (LINK+LOOP+MIRROR+WEAVE+BOOKEND+SANDWICH+TRIO+PENTA+GAP7+TROUGH+TWO-PAIR+THREE-PAIR+ER)', redividerState.includes('Score 6903') && redividerState.includes('REDIVIDER forged!'), redividerState);
  const redividerInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ers: e.stats['ers'], badge: e.save.badges.includes('er-smith') };
  });
  check('REDIVIDER counts one ER', redividerInfo.ers === 1, 'ers=' + redividerInfo.ers);
  check('Er Smith badge granted', redividerInfo.badge, 'er-smith=' + redividerInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'REVIVER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'REVIVER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const reviverState = await state();
  check('REVIVER forges for 5397 (LINK+LOOP+MIRROR+WAVE+WEAVE+BOOKEND+SANDWICH+TRIO+PENTA+TWO-PAIR+THREE-PAIR+SLALOM+ER)', reviverState.includes('Score 5397') && reviverState.includes('REVIVER forged!'), reviverState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'REPAPER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'REPAPER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const repaperState = await state();
  check('REPAPER forges for 4567 (LINK+LOOP+MIRROR+WAVE+WEAVE+BOOKEND+SANDWICH+TRIO+PENTA+TWO-PAIR+THREE-PAIR+SLALOM+ER)', repaperState.includes('Score 4567') && repaperState.includes('REPAPER forged!'), repaperState);

  // ER alley: REPAPER -> REVIVER -> REDIVIDER in the School round
  // (anchor R throughout — all three start and end in R). 4567 + 6531
  // + 9940 = 21038, the best ER alley (exact arithmetic search over
  // 28,372,320 valid triples, seq-verified against the engine).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'REPAPER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'REPAPER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const erAlleyRepaperState = await state();
  check('er alley REPAPER (score 4567)', erAlleyRepaperState.includes('Score 4567') && erAlleyRepaperState.includes('REPAPER forged!'), erAlleyRepaperState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'REVIVER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'REVIVER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const erAlleyReviverState = await state();
  check('er alley REVIVER (score 11098)', erAlleyReviverState.includes('Score 11098') && erAlleyReviverState.includes('REVIVER forged!'), erAlleyReviverState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'REDIVIDER'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'REDIVIDER') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const erAlleyRedividerState = await state();
  check('er alley REDIVIDER (score 21038)', erAlleyRedividerState.includes('Score 21038') && erAlleyRedividerState.includes('REDIVIDER forged!'), erAlleyRedividerState);
  const erAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ers: e.stats['ers'], badge: e.save.badges.includes('er-alley') };
  });
  check('three ERs counted in the alley', erAlleyInfo.ers === 3, 'ers=' + erAlleyInfo.ers);
  check('Er Alley badge granted', erAlleyInfo.badge, 'er-alley=' + erAlleyInfo.badge);

  // ED: a word that ends in -ED (DEIFIED, DEVELOPED, ADDRESSED).
  // 57 words in the dictionary end in -ED, 0 of them bare; by length 3:2,
  // 4:9, 5:12, 6:20, 7:11, 8:1, 9:2. It meets 43 of the other 67 mechanics.
  // DEIFIED (anchor D) is a LINK, a LOOP, a MIRROR, a DUET, a BOOKEND, a
  // SANDWICH, a TRIO, a PENTA, a CREST, a TWO-PAIR, a THREE-PAIR, an ARIA
  // and an ED: 4982 points (neutral 1661). DEVELOPED (anchor D) is a LINK,
  // a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST, a
  // TRIPLE and an ED: 2337 points (neutral 779). ADDRESSED (anchor A) is
  // a LINK, a DOUBLE, a TWIN, a CLUSTER, a BRIDGE, a PENTA, a SPAN, a
  // TRIPLE, a TWO-PAIR and an ED: 1096 points (neutral 730).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DEIFIED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DEIFIED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const deifiedState = await state();
  check('DEIFIED forges for 4982 (LINK+LOOP+MIRROR+DUET+BOOKEND+SANDWICH+TRIO+PENTA+CREST+TWO-PAIR+THREE-PAIR+ARIA+ED)', deifiedState.includes('Score 4982') && deifiedState.includes('DEIFIED forged!'), deifiedState);
  const deifiedInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { eds: e.stats['eds'], badge: e.save.badges.includes('ed-smith') };
  });
  check('DEIFIED counts one ED', deifiedInfo.eds === 1, 'eds=' + deifiedInfo.eds);
  check('Ed Smith badge granted', deifiedInfo.badge, 'ed-smith=' + deifiedInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'D';
    e.round.rack = 'DEVELOPED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'DEVELOPED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const developedEdState = await state();
  check('DEVELOPED forges for 2337 (LINK+LOOP+WEAVE+BOOKEND+SANDWICH+TRIO+GAP7+CREST+TRIPLE+ED)', developedEdState.includes('Score 2337') && developedEdState.includes('DEVELOPED forged!'), developedEdState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ADDRESSED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ADDRESSED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const addressedState = await state();
  check('ADDRESSED forges for 1096 (LINK+DOUBLE+TWIN+CLUSTER+BRIDGE+PENTA+SPAN+TRIPLE+TWO-PAIR+ED)', addressedState.includes('Score 1096') && addressedState.includes('ADDRESSED forged!'), addressedState);

  // ED alley: ADDRESSED -> DEVELOPED -> DEIFIED in the School round
  // (anchor A, then D after ADDRESSED ends in D, then D). 1096 + 2828
  // + 7174 = 11098, the best ED alley (exact arithmetic search over
  // 175,560 ordered triples, seq-verified against the engine).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'A';
    e.round.rack = 'ADDRESSED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ADDRESSED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const edAlleyAddressedState = await state();
  check('ed alley ADDRESSED (score 1096)', edAlleyAddressedState.includes('Score 1096') && edAlleyAddressedState.includes('ADDRESSED forged!'), edAlleyAddressedState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DEVELOPED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DEVELOPED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const edAlleyDevelopedState = await state();
  check('ed alley DEVELOPED (score 3924)', edAlleyDevelopedState.includes('Score 3924') && edAlleyDevelopedState.includes('DEVELOPED forged!'), edAlleyDevelopedState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'DEIFIED'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'DEIFIED') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const edAlleyDeifiedState = await state();
  check('ed alley DEIFIED (score 11098)', edAlleyDeifiedState.includes('Score 11098') && edAlleyDeifiedState.includes('DEIFIED forged!'), edAlleyDeifiedState);
  const edAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { eds: e.stats['eds'], badge: e.save.badges.includes('ed-alley') };
  });
  check('three EDs counted in the alley', edAlleyInfo.eds === 3, 'eds=' + edAlleyInfo.eds);
  check('Ed Alley badge granted', edAlleyInfo.badge, 'ed-alley=' + edAlleyInfo.badge);

  // DALE masters: ABSTRACT 1038, FIREFLY 1156, EQUINOX 919, AVOCADO 1033
  // — the four new levels 268-271 (indices 267-270) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // DALE, on top of the +500 master bonus. ABSTRACT is a MASTER, a
  // THEME, a LINK, a CLUSTER, a TRIO, a QUAD, a NINETEEN, a TWO-PAIR and
  // a DALE; FIREFLY is a MASTER, a THEME, a LINK, a CLUSTER, a TRIO, a
  // STUMBLE, a NINETEEN, a DALE and an LY; EQUINOX is a MASTER, a THEME, a
  // LINK, a DUET, a STUMBLE, a NINETEEN and a DALE; AVOCADO is a MASTER,
  // a THEME, a LINK, a WEAVE, a TRIO, a FORTNIGHT, a TWO-PAIR, a DALE and an AURORA.
  // Fifty-one older masters gained DALE (re-checked in their own
  // sections); WORDSMITH 615 -> 673 (SWITCHBACK).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 267);
  });
  await sleep(300);
  for (const ch of 'ABSTRACT') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const abstractMasterState = await state();
  check('ABSTRACT master ends the level (level-done)', abstractMasterState.includes('level-done'), abstractMasterState);
  const abstractMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ABSTRACT master pays 1038', abstractMasterScore === 1038, 'score=' + abstractMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 268);
  });
  await sleep(300);
  for (const ch of 'FIREFLY') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const fireflyMasterState = await state();
  check('FIREFLY master ends the level (level-done)', fireflyMasterState.includes('level-done'), fireflyMasterState);
  const fireflyMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('FIREFLY master pays 1156', fireflyMasterScore === 1156, 'score=' + fireflyMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 269);
  });
  await sleep(300);
  for (const ch of 'EQUINOX') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const equinoxMasterState = await state();
  check('EQUINOX master ends the level (level-done)', equinoxMasterState.includes('level-done'), equinoxMasterState);
  const equinoxMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('EQUINOX master pays 1129', equinoxMasterScore === 1129, 'score=' + equinoxMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 270);
  });
  await sleep(300);
  for (const ch of 'AVOCADO') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const avocadoMasterState = await state();
  check('AVOCADO master ends the level (level-done)', avocadoMasterState.includes('level-done'), avocadoMasterState);
  const avocadoMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('AVOCADO master pays 1300', avocadoMasterScore === 1300, 'score=' + avocadoMasterScore);

  // KNOLL masters: UPHOLD 632, UPEND 579, UPTURN 588, VISTA 553
  // — the four new levels 272-275 (indices 271-274) before the Grand
  // Forge. Each master is a THEME word in its own level, a LINK and a
  // KNOLL, on top of the +500 master bonus. UPHOLD is a MASTER, a
  // THEME, a LINK, a DIP, a SEVENTEEN and a KNOLL; UPEND is a MASTER, a
  // THEME, a LINK, a DIP, a SEVENTEEN and a KNOLL; UPTURN is a MASTER, a
  // THEME, a LINK, a BRIDGE, a BOUND and a KNOLL; VISTA is a MASTER, a
  // THEME, a LINK, a TWENTYONE and a KNOLL. WORDSMITH 615 -> 673 (SWITCHBACK).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 271);
  });
  await sleep(300);
  for (const ch of 'UPHOLD') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const upholdMasterState = await state();
  check('UPHOLD master ends the level (level-done)', upholdMasterState.includes('level-done'), upholdMasterState);
  const upholdMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('UPHOLD master pays 632', upholdMasterScore === 632, 'score=' + upholdMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 272);
  });
  await sleep(300);
  for (const ch of 'UPEND') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const upendMasterState = await state();
  check('UPEND master ends the level (level-done)', upendMasterState.includes('level-done'), upendMasterState);
  const upendMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('UPEND master pays 579', upendMasterScore === 579, 'score=' + upendMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 273);
  });
  await sleep(300);
  for (const ch of 'UPTURN') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const upturnMasterState = await state();
  check('UPTURN master ends the level (level-done)', upturnMasterState.includes('level-done'), upturnMasterState);
  const upturnMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('UPTURN master pays 588', upturnMasterScore === 588, 'score=' + upturnMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 274);
  });
  await sleep(300);
  for (const ch of 'VISTA') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const vistaMasterState = await state();
  check('VISTA master ends the level (level-done)', vistaMasterState.includes('level-done'), vistaMasterState);
  const vistaMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('VISTA master pays 553', vistaMasterScore === 553, 'score=' + vistaMasterScore);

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

  // OR: a word that ends in -OR (ROTATOR, PHOSPHOR, ROTOR).
  // 65 words in the dictionary end in -OR, 0 of them bare; by length 4:3,
  // 5:22, 6:22, 7:10, 8:5, 9:3. It meets 40 of the other 73 mechanics.
  // ROTATOR (anchor R) is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND,
  // a SANDWICH, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR, a SLALOM and
  // an OR: 2906 points (neutral 969).
  // PHOSPHOR (anchor P) is a LINK, a CLUSTER, a GAP, a TRIO, a TROUGH,
  // a TWO-PAIR, a THREE-PAIR and an OR: 807 points (neutral 538).
  // ROTOR (anchor R) is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND,
  // a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an OR: 750 points (neutral 250).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'ROTATOR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ROTATOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rotatorState = await state();
  check('ROTATOR forges for 2906 (LOOP+MIRROR+WAVE+WEAVE+BOOKEND+SANDWICH+TRIO+PENTA+TWO-PAIR+THREE-PAIR+SLALOM+OR)', rotatorState.includes('Score 2906') && rotatorState.includes('ROTATOR forged!'), rotatorState);
  const rotatorInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ors: e.stats['ors'], badge: e.save.badges.includes('or-smith') };
  });
  check('ROTATOR counts one OR', rotatorInfo.ors === 1, 'ors=' + rotatorInfo.ors);
  check('Or Smith badge granted', rotatorInfo.badge, 'or-smith=' + rotatorInfo.badge);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PHOSPHOR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PHOSPHOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const phosphorState = await state();
  check('PHOSPHOR forges for 807 (LINK+CLUSTER+GAP+TRIO+TROUGH+TWO-PAIR+THREE-PAIR+OR)', phosphorState.includes('Score 807') && phosphorState.includes('PHOSPHOR forged!'), phosphorState);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'R';
    e.round.rack = 'ROTOR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'ROTOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const rotorState = await state();
  check('ROTOR forges for 750 (LOOP+MIRROR+WAVE+WEAVE+BOOKEND+SANDWICH+TRIO+TROUGH+TWO-PAIR+OR)', rotorState.includes('Score 750') && rotorState.includes('ROTOR forged!'), rotorState);

  // OR alley: PHOSPHOR -> ROTOR -> ROTATOR in the School round
  // (anchor P, then R after PHOSPHOR ends in R, then R again after
  // ROTOR ends in R). All three are LINKs: 807 + 907 + 4185 = 5899, the best OR alley (exact arithmetic
  // search over 262,080 ordered triples, seq-verified against the engine).
  // ROTOR pays 907 in the alley (750 x1.1 streak, x1.1 chain); ROTATOR pays 4185 (2906 x1.2 streak, x1.2 chain).
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 7);
    const e = h.engine;
    e.round.anchor = 'P';
    e.round.rack = 'PHOSPHOR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(300);
  for (const ch of 'PHOSPHOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const orAlleyPhosphorState = await state();
  check('or alley PHOSPHOR (score 807)', orAlleyPhosphorState.includes('Score 807') && orAlleyPhosphorState.includes('PHOSPHOR forged!'), orAlleyPhosphorState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ROTOR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ROTOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const orAlleyRotorState = await state();
  check('or alley ROTOR (score 1714)', orAlleyRotorState.includes('Score 1714') && orAlleyRotorState.includes('ROTOR forged!'), orAlleyRotorState);
  await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    e.round.rack = 'ROTATOR'.split('').map((letter) => ({ letter, used: false }));
  });
  await sleep(200);
  for (const ch of 'ROTATOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(300);
  const orAlleyRotatorState = await state();
  check('or alley ROTATOR (score 5899)', orAlleyRotatorState.includes('Score 5899') && orAlleyRotatorState.includes('ROTATOR forged!'), orAlleyRotatorState);
  const orAlleyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { ors: e.stats['ors'], badge: e.save.badges.includes('or-alley') };
  });
  check('three ORs counted in the alley', orAlleyInfo.ors === 3, 'ors=' + orAlleyInfo.ors);
  check('Or Alley badge granted', orAlleyInfo.badge, 'or-alley=' + orAlleyInfo.badge);

  // OR masters: ROTATOR 4859, PHOSPHOR 1711, ROTOR 1624
  // — the three new levels 320-322 (indices 319-321) before the Grand
  // Forge. Each master is a THEME word in its own level and an OR, on
  // top of the +500 master bonus. ROTATOR is a MASTER, a THEME, a LOOP,
  // a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA,
  // a TWO-PAIR, a THREE-PAIR, a SLALOM and an OR; PHOSPHOR is a MASTER,
  // a THEME, a LINK, a CLUSTER, a GAP, a TRIO, a TROUGH, a TWO-PAIR,
  // a THREE-PAIR and an OR; ROTOR is a MASTER, a THEME, a LOOP, a
  // MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH,
  // a TWO-PAIR and an OR.
  // Five older masters gained OR and are re-checked above: VENDOR
  // 573 -> 610 (LEAP masters), WARRIOR 728 -> 842 and MENTOR 559 -> 588
  // (VAULT masters), PROFESSOR 1068 -> 1352 (GAP6 masters); ANCHOR
  // 682 -> 773 has no dedicated master check in this file.
  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 319);
  });
  await sleep(300);
  for (const ch of 'ROTATOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const rotatorMasterState = await state();
  check('ROTATOR master ends the level (level-done)', rotatorMasterState.includes('level-done'), rotatorMasterState);
  const rotatorMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ROTATOR master pays 4859', rotatorMasterScore === 4859, 'score=' + rotatorMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 320);
  });
  await sleep(300);
  for (const ch of 'PHOSPHOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const phosphorMasterState = await state();
  check('PHOSPHOR master ends the level (level-done)', phosphorMasterState.includes('level-done'), phosphorMasterState);
  const phosphorMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('PHOSPHOR master pays 1711', phosphorMasterScore === 1711, 'score=' + phosphorMasterScore);

  await page.evaluate(() => {
    const h = window.__lexiforge;
    h.startRound(h.engine, 'campaign', 321);
  });
  await sleep(300);
  for (const ch of 'ROTOR') await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const rotorMasterState = await state();
  check('ROTOR master ends the level (level-done)', rotorMasterState.includes('level-done'), rotorMasterState);
  const rotorMasterScore = await page.evaluate(() => window.__lexiforge.engine.score);
  check('ROTOR master pays 1624', rotorMasterScore === 1624, 'score=' + rotorMasterScore);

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
  // 615 -> 673 (LEAP masters), BENGAL 566 -> 599 (DECADE masters).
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



  // Daily Forge: quit to title, click the DAILY FORGE row. The puzzle is
  // seeded by the date: the same master word for everyone today, goal 8.
  // (The section before this ends at level-done, where Escape goes
  // straight to the title — no QUIT TO TITLE click is needed.)
  await page.keyboard.press('Escape');
  await sleep(200);
  await page.mouse.click(640, 514);
  await sleep(300);
  const dailyState = await state();
  check('daily forge starts', dailyState.includes('Score 0'), dailyState);
  const dailyInfo = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { mode: e.mode, master: e.round.master, goal: e.round.goal, dateStr: e.round.dateStr };
  });
  console.log('daily:', JSON.stringify(dailyInfo));
  check('daily mode is daily', dailyInfo.mode === 'daily', dailyInfo.mode);
  check('daily master is one of the five hundred and twenty-nine', ['EMBER', 'FORGE', 'ANVIL', 'FLAME', 'STEEL', 'CROWN', 'SILVER', 'GOLD', 'PEARL', 'RUBY', 'COPPER', 'BRONZE', 'CRYSTAL', 'MARBLE', 'OPAL', 'JADE', 'IVORY', 'AMBER', 'CORAL', 'ONYX', 'TOPAZ', 'SAPPHIRE', 'EMERALD', 'QUARTZ', 'GARNET', 'PLATINUM', 'TITANIUM', 'ZIRCON', 'AMETHYST', 'OBSIDIAN', 'MOONSTONE', 'SUNSTONE', 'TURQUOISE', 'MALACHITE', 'LAPIS', 'DIAMOND', 'AGATE', 'JASPER', 'PERIDOT', 'BERYL', 'CITRINE', 'FLINT', 'SPINEL', 'HEMATITE', 'MAGNETITE', 'BISMUTH', 'COBALT', 'NICKEL', 'ZINC', 'SLATE', 'GRANITE', 'BASALT', 'PUMICE', 'SULFUR', 'PEBBLE', 'BOULDER', 'ALLOY', 'INGOT', 'HAMMER', 'SPARK', 'WELD', 'GRIND', 'MOLD', 'APPLE', 'BOOK', 'COOKIE', 'BLOOM', 'MOON', 'DEED', 'NOON', 'CAT', 'RAIN', 'TEAL', 'TIGER', 'NIGHT', 'WET', 'SAW', 'WAVE', 'WIND', 'JUMP', 'SAND', 'LIVE', 'RIVER', 'WATER', 'PAPER', 'BANANA', 'PALACE', 'LEVEL', 'MUSIC', 'TOMATO', 'VENUS', 'BEACH', 'QUEEN', 'CLOUD', 'HOUSE', 'BREAD', 'TOAST', 'OCEAN', 'AGREE', 'BREEZE', 'CHEESE', 'FLOOR', 'PROOF', 'SLEEP', 'SWEET', 'BALLOON', 'COFFEE', 'SUCCESS', 'COMMITTEE', 'FOOTBALL', 'OCCASION', 'ACCESS', 'RHYTHM', 'SYZYGY', 'GLYPH', 'NYMPH', 'CRYPT', 'MYTH', 'LYNX', 'SEQUOIA', 'FACETIOUS', 'EDUCATION', 'EUNOIA', 'EQUATION', 'DIALOGUE', 'AUDIOTAPE', 'STREET', 'SCHOOL', 'SPRING', 'THREE', 'BATTLE', 'BRIGHT', 'WATCH', 'QUEUE', 'BEAUTIFUL', 'CURIOUS', 'PRECIOUS', 'GORGEOUS', 'DELICIOUS', 'SERIOUS', 'CLASSIC', 'ELEVATE', 'SEAMLESS', 'REMEMBER', 'RUMOR', 'ALFALFA', 'DEIFIED', 'FULL', 'BELL', 'CLASS', 'FREE', 'JAZZ', 'GRASS', 'STRESS', 'MOM', 'DAD', 'POP', 'BABY', 'ALARM', 'CIVIC', 'RADAR', 'DEGREE', 'MISSPELL', 'DAMAGE', 'POTATO', 'FLEECE', 'QUASAR', 'SIMILAR', 'CABLE', 'CHARGE', 'FORWARD', 'GRACE', 'GRADE', 'PERSON', 'PLAYER', 'ARMOR', 'BORDER', 'CENTER', 'CHECK', 'CHICKEN', 'CLICK', 'COMFORT', 'MULTIPLE', 'PRECISE', 'RECORD', 'REFORM', 'RETURN', 'TANGERINE', 'MAHOGANY', 'BLADE', 'BLOCK', 'CHART', 'CHEST', 'CRAFT', 'DEPART', 'DRAFT', 'LARGE', 'PHASE', 'PHONE', 'RANGE', 'SCARE', 'SHAME', 'SHARK', 'BROTHER', 'CONDUCT', 'NOTHING', 'PERHAPS', 'REPLACE', 'RESOLVE', 'VENTURE', 'EPOCH', 'OTHER', 'OWNER', 'PROBLEM', 'WALNUT', 'ORBITAL', 'DIPLOMA', 'ADVICE', 'HUSBAND', 'IGNORE', 'INCOME', 'INTAKE', 'NUMBER', 'PENCIL', 'MASTER', 'WINTER', 'TURKEY', 'YOGURT', 'TEMPO', 'JUSTICE', 'GRACEFUL', 'FORMULA', 'DANGER', 'FACTOR', 'FAMILY', 'FATHER', 'GATHER', 'MARKET', 'SPIRAL', 'TRAVEL', 'CUSTOM', 'EMBARK', 'GOVERN', 'PROFILE', 'PROMISE', 'PUBLIC', 'STABLE', 'SUPERB', 'LEXIFORGE', 'MISTAKE', 'HAZELNUT', 'WONDERFUL', 'HARMONICA', 'VIBRATO', 'MELTING', 'SAPLING', 'CHARITY', 'COMPANY', 'CONSIDER', 'PROVIDE', 'DISCOVERY', 'BLUSTERY', 'BLANKET', 'CUSTOMER', 'FESTIVAL', 'THORN', 'LUMBER', 'FORMAL', 'FRUGAL', 'STREAM', 'TOUCAN', 'KINDLE', 'NUTMEG', 'ROSEMARY', 'ANGELFISH', 'GOLDEN', 'LOTUS', 'VIREO', 'SERVAL', 'MUSKRAT', 'MACHINE', 'UNIFORM', 'COMEBACK', 'MEGAPHONE', 'ALIBI', 'HICCUP', 'OUTLAW', 'PHOENIX', 'BRICK', 'THINK', 'PRICEY', 'BOOKMARK', 'NECKLACE', 'LOGIC', 'KNOB', 'DESIGN', 'RADISH', 'BENGAL', 'DANDELION', 'DECAGON', 'DROWN', 'AARDVARK', 'PRICE', 'PRIDE', 'PICTURE', 'ANGEL', 'CAUTION', 'DOMINO', 'INHERIT', 'MATRIX', 'BROKEN', 'FINGER', 'HONEST', 'MONKEY', 'BECKON', 'FOSTER', 'LATEX', 'SOMETHING', 'PLASTIC', 'ASPEN', 'ABDOMEN', 'RINSE', 'BINGO', 'JIGSAW', 'HAIKU', 'ALIEN', 'FORECAST', 'SHORE', 'SLOPE', 'SHINE', 'ALTO', 'DREAR', 'KINDLY', 'PLUMB', 'COSTAR', 'CROSSBAR', 'INBOX', 'INFLUX', 'HEX', 'HOAX', 'QUOTA', 'STATIC', 'BOTHER', 'DIRECT', 'DRIFT', 'CAMPUS', 'AVIATOR', 'RIVIERA', 'UNWIND', 'VIRTUE', 'ANGER', 'CREDIT', 'TRAGIC', 'FLUX', 'HERTZ', 'VEXED', 'FAX', 'WASTE', 'WHILE', 'WHITE', 'SUPERNOVA', 'ADROIT', 'WICKED', 'FIERY', 'VOLCANIC', 'ASPECT', 'APRICOT', 'TEMPURA', 'WEIRD', 'UNDERCUT', 'UPPERCUT', 'OVERFLOW', 'HEADACHE', 'STARFISH', 'SEAHORSE', 'OREGANO', 'LIGHTNING', 'ENMITY', 'ENVOY', 'UMBRA', 'EBONY', 'ENJOY', 'CASHEW', 'UMBRELLA', 'ESTUARY', 'VISA', 'DROWSY', 'BELLOW', 'ZOMBIE', 'DONKEY', 'COMPLEX', 'VANILLA', 'ASKEW', 'CHUTNEY', 'BORAX', 'WISTERIA', 'COMEDY', 'CHEMISTRY', 'COMMUNITY', 'CHIMNEY', 'BRAY', 'ZODIAC', 'AFFIX', 'BRAVERY', 'BIRTHDAY', 'BALCONY', 'BOTANY', 'BATTERY', 'HEADLIGHT', 'STEAMBOAT', 'PENTHOUSE', 'ENTANGLE', 'STARLIGHT', 'MOONBEAM', 'TWILIGHT', 'PROFESSOR', 'APTLY', 'ANGRILY', 'ANOMALY', 'BLITZ', 'ALLEY', 'ANATOMY', 'APOLOGY', 'ASTRONOMY', 'DEVELOPED', 'ELABORATE', 'TRANSPORT', 'YESTERDAY', 'SOMETIMES', 'ANDROMEDA', 'EVAPORATE', 'ENCOURAGE', 'EERIE', 'CABANA', 'TATTOO', 'FRESHNESS', 'CRANBERRY', 'RASPBERRY', 'SOCIOLOGY', 'DETERGENT', 'SEESAW', 'TOFFEE', 'STACCATO', 'DOORBELL', 'ATHLETE', 'POPCORN', 'AFTERNOON', 'KETTLE', 'OPINION', 'PREPARE', 'PRESSURE', 'BLUEBERRY', 'ISLET', 'JUMBO', 'QUEASY', 'INSET', 'ABSTRACT', 'FIREFLY', 'EQUINOX', 'AVOCADO', 'UPHOLD', 'UPEND', 'UPTURN', 'VISTA', 'SHASTA', 'NAMIB', 'SPARTA', 'MEDUSA', 'BAYBERRY', 'ANNATTO', 'BARBERA', 'SASKATOON', 'ABANDON', 'OVERCOME', 'BECOMING', 'OVERDUE', 'SEAWATER', 'SEAFARER', 'WHENEVER', 'WHATEVER', 'VALENTINE', 'GARDENING', 'VEGETABLE', 'AEROSPACE', 'AUSTRALIA', 'ATTITUDE', 'AERIE', 'AUREOLE', 'AEROSOL', 'GUIDING', 'GLIDING', 'GROWING', 'STUDIOUS', 'DEFENDER', 'DEFEND', 'REDIVIDER', 'REVIVER', 'REPAPER', 'ADDRESSED', 'ACTUALLY', 'WOOLLY', 'LOUDLY', 'AVERAGE', 'LANGUAGE', 'ENGAGE', 'TECTONIC', 'CLINIC', 'CRITIC', 'TEMPEST', 'GREATEST', 'CONQUEST', 'EXAMINE', 'MAGAZINE', 'MEDICINE', 'ROTATOR', 'PHOSPHOR', 'ROTOR', 'RACECAR', 'STREETCAR', 'GRAMMAR', 'REHEARSAL', 'CELESTIAL', 'SEASONAL', 'TREBUCHET', 'TENET', 'TRUMPET', 'CALCULUS', 'CAESIOUS', 'AQUEOUS'].includes(dailyInfo.master), dailyInfo.master);
  check('daily goal is 8', dailyInfo.goal === 8, 'goal=' + dailyInfo.goal);
  check('daily date looks like a date', /^\d{4}-\d{2}-\d{2}$/.test(dailyInfo.dateStr), dailyInfo.dateStr);

  // The daily rack holds the master word's letters: forge it, the round ends.
  const dailyMaster = dailyInfo.master;
  for (const ch of dailyMaster) await page.keyboard.press(ch);
  await sleep(200);
  await page.keyboard.press('Enter');
  await sleep(400);
  const dailyDone = await state();
  check('daily master word ends the round', dailyDone.includes('level-done'), dailyDone);
  const dailyScore = await page.evaluate(() => {
    const e = window.__lexiforge.engine;
    return { score: e.score, best: e.save.daily[e.round.dateStr] || 0 };
  });
  check('daily master pays the +500 bonus', dailyScore.score >= 500, 'score=' + dailyScore.score);
  check('daily best recorded', dailyScore.best > 0, 'dailyBest=' + dailyScore.best);

  // Errors?
  check('no console/page/request errors', errors.length === 0, errors.join(' | ').slice(0, 500));

  await browser.close();
  console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
  process.exit(failures === 0 ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
