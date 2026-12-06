// All drawing, one 1280x800 canvas.
import { BADGES, COLORS, LEVELS, MODES, VIEW } from './config.js';
import { letterValue } from './letters.js';
import {
  SCREEN_CAMPAIGN_DONE, SCREEN_HOWTO, SCREEN_LEVELS, SCREEN_LEVEL_DONE,
  SCREEN_PAUSE, SCREEN_PLAY, SCREEN_ROUND_OVER, SCREEN_TITLE,
} from './engine.js';
import * as det from './detectors.js';

const W = VIEW.width;
const H = VIEW.height;

let rects = [];
let rackRects = [];
let wordRects = [];

// Shared word-shape helpers (v57 lever: sortedKey/differsByOne were defined
// 3x — drawPlay preview, chain panel, previewScore; one module-scope copy
// replaces all three. Pure functions, no closure over locals.)
const sortedKey = (w) => w.split('').sort().join('');
const differsByOne = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, align = 'left', weight = '', font = 'Arial, sans-serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y);
}

function button(ctx, x, y, w, h, label, sub, opts = {}) {
  const hot = opts.hot || false;
  ctx.fillStyle = opts.bg || (hot ? COLORS.ember : '#2e251d');
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = opts.edge || (hot ? COLORS.gold : COLORS.panelEdge);
  ctx.lineWidth = hot ? 2.5 : 1.5;
  ctx.stroke();
  text(ctx, label, x + w / 2, y + (sub ? h / 2 - 2 : h / 2 + 7), opts.size || 20, opts.ink || COLORS.ink, 'center', 'bold');
  if (sub) text(ctx, sub, x + w / 2, y + h / 2 + 20, 13, hot ? '#5a3208' : COLORS.dim, 'center');
  rects.push({ x, y, w, h, action: opts.action });
  return { x, y, w, h };
}

function tile(ctx, x, y, size, letter, opts = {}) {
  const molten = opts.molten || false;
  const used = opts.used || false;
  const gold = opts.gold || false;
  ctx.fillStyle = used ? '#3a2f24' : molten || gold ? COLORS.molten : COLORS.tile;
  roundRect(ctx, x, y, size, size, 9);
  ctx.fill();
  ctx.strokeStyle = used ? '#4a3d2c' : molten || gold ? '#ff9d2e' : COLORS.tileEdge;
  ctx.lineWidth = gold || molten ? 3 : 1.5;
  ctx.stroke();
  if (!used) {
    text(ctx, letter, x + size / 2, y + size / 2 + 16, 34, COLORS.tileInk, 'center', 'bold');
    text(ctx, String(letterValue(letter)), x + size - 9, y + size - 8, 13, '#8a6f45', 'right', 'bold');
  }
  return { x, y, w: size, h: size };
}

function drawEmbers(ctx, engine) {
  for (const e of engine.embers) {
    ctx.globalAlpha = 0.25 + 0.45 * Math.sin(e.y / 60 + e.s * 5);
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawAnvil(ctx, x, y, scale, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#241d18';
  ctx.beginPath();
  ctx.moveTo(-90, -18);
  ctx.lineTo(70, -18);
  ctx.quadraticCurveTo(95, -18, 95, -6);
  ctx.lineTo(60, 6);
  ctx.lineTo(30, 6);
  ctx.lineTo(22, 34);
  ctx.lineTo(-22, 34);
  ctx.lineTo(-30, 6);
  ctx.lineTo(-70, 6);
  ctx.quadraticCurveTo(-95, 6, -90, -18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function fmtTime(seconds) {
  if (!Number.isFinite(seconds)) return '∞';
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}


export function drawFrame(ctx, engine) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, COLORS.bg2);
  g.addColorStop(1, COLORS.bg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  drawEmbers(ctx, engine);
}


function drawTitle(ctx, engine) {
  drawFrame(ctx, engine);
  drawAnvil(ctx, W / 2, 700, 1.2, 0.9);
  const g = ctx.createLinearGradient(W / 2 - 320, 0, W / 2 + 320, 0);
  g.addColorStop(0, COLORS.gold);
  g.addColorStop(0.5, COLORS.ember);
  g.addColorStop(1, COLORS.goldDeep);
  ctx.fillStyle = g;
  ctx.font = 'bold 96px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LEXIFORGE', W / 2, 170);
  text(ctx, 'Forge words. Feed the furnace. Chain the letters.', W / 2, 215, 24, COLORS.ink, 'center');
  text(ctx, 'Every word must carry the Anchor — and hands its last letter on to the next word.', W / 2, 248, 17, COLORS.dim, 'center');

  const items = [
    { label: 'CAMPAIGN', sub: '335 themed levels — forge the goal before time runs out', action: 'menu-campaign' },
    { label: 'BLITZ', sub: '90 seconds, endless rack — how much can you forge?', action: 'menu-blitz' },
    { label: 'ZEN', sub: 'No timer — forge 15 words at your own pace', action: 'menu-zen' },
    { label: 'DAILY FORGE', sub: "Today's puzzle — one master word, same for everyone", action: 'menu-daily' },
    { label: 'HOW TO PLAY', sub: 'Rules, controls and scoring', action: 'menu-howto' },
  ];
  items.forEach((item, i) => {
    const y = 292 + i * 64;
    const hot = engine.titleChoice === i;
    button(ctx, W / 2 - 300, y, 600, 60, item.label, item.sub, { hot, action: item.action, size: 22 });
  });

  const save = engine.save;
  const best = Math.max(0, ...Object.values(save.best), save.blitzBest, save.zenBest, ...Object.values(save.daily || {}));
  text(ctx, `Best score ${best}   ·   Badges ${save.badges.length} / ${BADGES.length}   ·   Levels unlocked ${save.unlocked} / ${LEVELS.length}`, W / 2, 630, 16, COLORS.dim, 'center');
  text(ctx, 'ENTER start   ·   ↑ ↓ choose   ·   Ctrl+M mute', W / 2, 765, 15, COLORS.faint, 'center');
}


// (Dossier lever v52: the 10 long-form positional bullets SPAN..DOZEN and the
// 5 short-form bullets BAKER..SEVENTEEN are table-driven; the shared generator
// reproduces each line verbatim. The long-form flavour tails ("; the ends span
// three letters." etc.) were dropped — they only restated the mechanic name,
// and dropping them also buys how-to JPEG bytes.)
const POSNUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four'];
// (Dossier lever v58: the diff numbers are derived from the row index —
// POSA rows are diffs 3–12, POSB rows 13–24 — so a new positional member
// is one row. Verified the 19 generated lines match the v57 literals
// verbatim in node, including the curly apostrophe in "baker’s dozen".)
// v59: POSB rows are diffs 13–23 (TWENTYTHREE joins). v61: rows are
// diffs 13–24 (TWENTYFOUR joins).
const POSA = [['SPAN', 'BADGE, BRIDGE, EPOCH'], ['LEAP', 'ACTIVE, PARENT, PLANET'], ['VAULT', 'BOXING, MASTER, WINTER'], ['STRIDE', 'FESTIVAL, THORN, LUMBER'], ['BOUND', 'NUTMEG, ROSEMARY, ANGELFISH'], ['REACH', 'MACHINE, STICK, STOCK'], ['STRETCH', 'BRICK, THINK, PRICEY'], ['DECADE', 'DESIGN, RADISH, BENGAL'], ['ELEVEN', 'PRICE, PRIDE, PICTURE'], ['DOZEN', 'BROKEN, FINGER, HONEST']];
const POSB = [['BAKER', 'BINGO, JIGSAW, HAIKU', '; a baker’s dozen'], ['FORTNIGHT', 'FORECAST, SHORE, SLOPE', '; a fortnight is fourteen nights'], ['QUARTER', 'EXPORT, TABLE, TWICE', '; a quarter-hour is fifteen minutes'], ['SWEET', 'BOTHER, DIRECT, DRIFT', ''], ['SEVENTEEN', 'ANGER, CREDIT, TRAGIC', ''], ['EIGHTEEN', 'WASTE, WHILE, WHITE', ''], ['NINETEEN', 'ASPECT, APRICOT, TEMPURA', ''], ['TWENTY', 'ENJOY, CASHEW, ENMITY', ''], ['TWENTYONE', 'DONKEY, COMPLEX, VANILLA', ''], ['TWENTYTWO', 'COMEDY, CHEMISTRY, COMMUNITY', ''], ['TWENTYTHREE', 'BIRTHDAY, BALCONY, BOTANY', ''], ['TWENTYFOUR', 'ALLEY, ALREADY, ANGRY', '']];
// Mechanic bullets as pipe rows (name|description|examples|tail?); the
// generator reproduces each line verbatim, same order — the how-to line
// indices and the DAILY baseline do not move. (Dossier lever v75: the
// v59 history above is trimmed; the rule is unchanged.)
const MECHA = `MIRROR|that reads the same forwards and backwards|LEVEL, NOON, MADAM
ECHO|that is the reverse of a word you already forged this round|LIVE, then EVIL
ANAGRAM|that rearranges a word you already forged this round|LISTEN, then SILENT
LADDER|that differs from a forged word by exactly one letter|CAT, COT, CUT|; change one letter at a time — never an ECHO or an ANAGRAM.
NEST|that swallows a word you forged this round|EAT, then BEAT, GREAT or TREAT|; spot the word inside the word — never a LADDER, ANAGRAM or ECHO.
FUSE|that is two words you forged this round joined together|SUN, SHINE, SUNSHINE|; it also counts as a NEST, never a LADDER, ANAGRAM or ECHO.
STAIR / ASCENT|whose letters climb in alphabetical order, or hold three alphabet-consecutive letters in a row|BELL, BEST, FIRST / DEFEND, STUDENT, STUDIOUS
SLIDE|whose letters fall in alphabetical order|WON, POND, ROOF, WOLF
PEAK|whose letters rise to a high point, then fall|BOOK, MOON, APPLE, COOKIE
VALLEY|whose letters fall to a low point, then rise|CAT, BAG, WET, SAW
WAVE|whose letters zigzag up and down|WAVE, WIND, JUMP, SAND
WEAVE|whose letters alternate vowel and consonant at every step|CAT, DOG, BANANA, PAPER
DUET|with two DIFFERENT vowels side by side|BEACH, RAIN, BOAT, READ, TOAD|; a doubled vowel (OO, EE) is not a duet.
UNISON|with a doubled vowel|MOON, SEED, BOOK, COOKIE, GREEN|; the twin a DUET excludes.
TWIN|with two DIFFERENT doubled letters|BALLOON, COFFEE, SUCCESS, COMMITTEE
DRY|with no vowels at all|CRY, DRY, RHYTHM, SYZYGY|; Y is a consonant.
QUINTET|holding all five vowels|SEQUOIA, FACETIOUS, EDUCATION
CLUSTER|with three or more consonants in a row|STREET, SPRING, TRYST|; Y is a consonant, so TRYST counts.
CHOIR|with three or more vowels in a row|BEAUTIFUL, PRECIOUS, QUEUE
BOOKEND|that starts and ends with the same letter|TENANT, CLASSIC, SUCCESS|; a LOOP is always a BOOKEND too.
AURORA|that starts and ends with a vowel|ABLE, ABOVE, AURORA
ARIA|with more vowels than consonants|AERIE, AUREOLE, AEROSOL
ING / ER / ED / LY / AGE / IC|that ends in -ING, -ER, -ED, -LY, -AGE or -IC|GUIDING / REDIVIDER / DEIFIED / ACTUALLY / AVERAGE / TECTONIC
EST / INE / OR / AR|that ends in -EST, -INE, -OR or -AR|TEMPEST / EXAMINE / ROTATOR / RACECAR
AL / ET / US|that ends in -AL, -ET or -US|REHEARSAL / TREBUCHET / CALCULUS
TAIL|that ends in a doubled letter|FULL, BELL, CLASS, FREE, JAZZ
SANDWICH|with a letter wrapped around another|MOM, BABY, ALARM
EDGE|whose first and last letters sit next to each other in the alphabet|CAB, BANANA, CLOUD
GAP|whose first and last letters are two steps apart in the alphabet|BED, ROCKET, LISTEN
BRIDGE|where a letter repeats with exactly two letters between|ALWAYS, CLOCK, CHECK
TRIO|where a letter repeats with exactly three letters between|GLOBAL, GROCERY, HOMEWORK
STUMBLE|whose letters climb, dip once, then climb again|BLACK, BLADE, BLOCK
DIP|whose letters fall, step up once, then fall again|CAVE, PLANE, WRITE
QUAD|where a letter repeats with exactly four letters between|ADVENTURE, VEHICLE, TORNADO
PENTA|where a letter repeats with exactly five letters between|ROSEMARY, COMEBACK, STARFISH
GAP6|where a letter repeats with exactly six letters between|ESTIMATE, EXCHANGE, PROFESSOR
GAP7|where a letter repeats with exactly seven letters between|SOMETIMES, ANDROMEDA, EVAPORATE
TRIPLE|where one letter appears exactly three times in the word|EERIE, CABANA, TATTOO, FRESHNESS
TWO-PAIR / THREE-PAIR|where two (or three) different letters each appear exactly twice in the word|ATHLETE, CHURCH / OPINION, PRESSURE`; 
const MECHB = `TROUGH / CREST|whose letters change direction three times, falling first (TROUGH) or rising first (CREST)|BASKET, MARKET / CUSTOM, EMBARK
RAVINE|whose letters fall, rise, fall, rise, then fall again|LEXIFORGE, MISTAKE, TSUNAMI, VINTAGE
RANGE|whose letters rise, fall, rise, fall, then rise again|ANCIENT, ANIMAL, APOLOGY, AUGUST
DALE / KNOLL|whose letters change direction twice, rising first (DALE) or falling first (KNOLL)|ABSENT, ADAPT / FALSE, FABLE
ZIGZAG / SLALOM|whose letters change direction five times, rising first (ZIGZAG) or falling first (SLALOM)|ATHLETE, BICYCLE / BALANCE, CAPITAL
SWITCHBACK|whose letters change direction six times, falling first|LANGUAGE, NEGATIVE, TELESCOPE, ULTIMATE`;
const mechLines = (s) => s.split('\n').map((r) => { const [n, d, ex, t] = r.split('|'); return `• ${n} — a word ${d} (${ex}) pays ×1.5${t || '.'}`; });
export const posLines = () => [
  ...POSA.map(([n, ex], i) => `• ${n} — a word whose first and last letters are exactly ${POSNUM[i + 3]} steps apart in the alphabet (${ex}) pays ×1.5.`),
  ...POSB.map(([n, ex, t], i) => `• ${n} — first and last letters exactly ${POSNUM[i + 13]} steps apart (${ex}) pays ×1.5${t}.`),
];

// Scoring lines as one short summary line (v64: the three name-listing
// lines ran off the right edge at 12px — the names are already listed in
// the bullets above; the summary keeps every rule and drops the line
// count by one). (Dossier lever v75: the v66/v68 merge history is trimmed.)
const scoreLines = () => [
  'a LOOP pays ×2; a DOUBLE pays +25%; every other mechanic above pays ×1.5; Master Word +500, ends the level.',
];

function drawHowto(ctx, engine) {
  drawFrame(ctx, engine);
  text(ctx, 'HOW TO PLAY', W / 2, 78, 44, COLORS.gold, 'center', 'bold', 'Georgia, serif');
  text(ctx, 'The twist: THE ANCHOR CHAIN', 90, 122, 24, COLORS.ember, 'left', 'bold');
  const lines = [
    '• You have a rack of 9 letter tiles. Type letters or click tiles to build a word — every word must contain the ANCHOR letter, the big gold tile.',
    '• When you forge a word, the anchor becomes that word’s LAST letter — each word hands its final letter to the next: CAT ends in T, TIGER ends in R.',
    '• THE LINK — if your word STARTS with the anchor, it is a LINK and pays +50%; link words on purpose.',
    '• THE LOOP — if your word STARTS and ENDS with the anchor, it is a LOOP and pays ×2. It also counts as a LINK, and it keeps the anchor.',
    '• LINK CHAIN — LINKs in a row build a chain: each one adds +10%, up to +50%; a non-LINK or a miss breaks it.',
    '• DOUBLE — a word with a doubled letter (LETTER, COFFEE, APPLE) pays +25%; twin letters are everywhere.',
    ...mechLines(MECHA),
    ...posLines(),
    ...mechLines(MECHB),
    'THE FURNACE — every forged word adds heat; at full heat the forge goes MOLTEN: points double, tiles glow gold, forging adds +5s.',
    'SCORING — letters pay their value; longer words pay more; a streak raises your multiplier up to ×2.0; theme words and LINKs pay +50%.',
    ...scoreLines(),
    'CONTROLS — type or click tiles to build · ENTER forge · BACKSPACE undo a letter',
    'Ctrl+S shuffle · Ctrl+N new letters (−15 pts, breaks streak) · Ctrl+H hint (−10 pts, 3 per round) · Esc pause · Ctrl+M mute · click a tile to undo · CLEAR empties the word',
    'DAILY FORGE — one puzzle a day, the same master word for everyone. Come back tomorrow for a new one.',
  ];
  lines.forEach((line, i) => {
    // (How-to leading: 79 lines at 7.7px, DAILY baseline 130 + 78 x 7.7 =
    // 730.6, BACK top 744 — ~4px clear, pixel-measured on the saved JPEG.
    // Step lever: 8.35→8.2 (v68), 8.2→8.1 (v71), 8.1→8.0 (v72), 8.0→7.9
    // (v73), 7.9→7.8 (v82), 7.8→7.7 (v86 — suffix row splits in two, +1 line; 79 x 7.7 keeps DAILY at 730.6) — each new bullet costs 0.1px; merged bullets
    // (DALE/KNOLL, ZIGZAG/SLALOM, TROUGH/CREST) cost nothing. v82 splits
    // the suffix row in two (ING–IC / EST–OR): the single row would have
    // clipped ROTATOR mid-word — v81's row already clipped its "pays ×1.5."
    // tail at the right edge. v86 splits the EST–ET row in two (EST/INE/OR/AR + AL/ET/US): the single row would have ended x=1242.7, 52.7px past the ~1190 margin. Count the lines array (79 entries), never a
    // claimed count: the header is a separate fillText, not in the array.)
    const big = line.startsWith('•') || line.startsWith('THE') || line.startsWith('SCORING') || line.startsWith('CONTROLS') || line.startsWith('DAILY');
    text(ctx, line, 90, 130 + i * 7.7, big ? 12.5 : 12, COLORS.ink, 'left', big ? 'bold' : '');
  });


  const chain = [['C', 'A', 'T'], ['T', 'I', 'G', 'E', 'R'], ['R', 'A', 'I', 'N']];
  let x = 90;
  const y = 694;
  chain.forEach((word, wi) => {
    word.forEach((letter, li) => {
      const link = (wi === 0 && li === word.length - 1) || (wi > 0 && li === 0);
      tile(ctx, x, y, 44, letter, { gold: link });
      x += 52;
    });
    if (wi < chain.length - 1) {
      text(ctx, '→', x - 2, y + 32, 26, COLORS.ember, 'center', 'bold');
      x += 44;
    }
  });
  text(ctx, 'gold = the linking letter', x + 16, y + 32, 16, COLORS.dim, 'left');
  button(ctx, W / 2 - 130, 745, 260, 44, 'BACK  (ESC)', '', { action: 'howto-back', size: 18 });
}


function drawLevels(ctx, engine) {
  drawFrame(ctx, engine);
  text(ctx, 'CHOOSE A LEVEL', W / 2, 62, 40, COLORS.gold, 'center', 'bold', 'Georgia, serif');
  text(ctx, 'Forge the goal words before time runs out — or forge the Master Word to finish at once.', W / 2, 88, 17, COLORS.dim, 'center');
  const cols = 11;
  const cw = 110;
  const ch = 20; // v85 reflow: 11 cols x 110px, x0 5, 31 rows for 335 levels: last row 5 cards (331-335), bottoms 714, BACK top 769 (55px clear, pixel-measured); capacity 34 rows = 374 levels. 33 rows for 329 levels (v84): last row 9 cards (321-329), bottoms 754, BACK top 769 (15px clear); v82's "324th level needs a reflow" warning was a miscount — 33 rows hold up to 330 levels, the 34th row starts at level 331; ch history in VERIFICATION.md.
  const gapX = 6;
  const gapY = 0;
  const x0 = (W - (cols * cw + (cols - 1) * gapX)) / 2;
  const y0 = 94;
  LEVELS.forEach((level, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = x0 + col * (cw + gapX);
    const y = y0 + row * (ch + gapY);
    const locked = i + 1 > engine.save.unlocked;
    const best = engine.save.best[i] || 0;
    const hot = engine.levelChoice === i;
    ctx.fillStyle = locked ? '#1d1815' : '#241d18';
    roundRect(ctx, x, y, cw, ch, 12);
    ctx.fill();
    ctx.strokeStyle = hot ? COLORS.gold : COLORS.panelEdge;
    ctx.lineWidth = hot ? 3 : 1.5;
    ctx.stroke();
    text(ctx, `${i + 1}. ${level.name}`, x + 14, y + 5, 11, locked ? COLORS.faint : COLORS.ink, 'left', 'bold');
    text(ctx, locked ? 'Locked' : `Theme: ${level.theme}`, x + 14, y + 10, 9, COLORS.dim, 'left');
    text(ctx, `Goal ${level.goal} · ${fmtTime(level.seconds)}`, x + 14, y + 15, 10, locked ? COLORS.faint : COLORS.ink, 'left');
    text(ctx, masterHint(level.master), x + 14, y + 20, 9, locked ? COLORS.faint : COLORS.gold, 'left');
    text(ctx, best > 0 ? `Best ${best}` : 'Not played yet', x + 14, y + 25, 9, COLORS.dim, 'left');
    rects.push({ x, y, w: cw, h: ch, action: `level-${i}` });
  });
  button(ctx, W / 2 - 130, 770, 260, 28, 'BACK  (ESC)', '', { action: 'levels-back', size: 18 });
}


function drawPlay(ctx, engine) {
  const round = engine.round;
  const molten = round.moltenLeft > 0;
  drawFrame(ctx, engine);

  const levelName = round.mode === 'campaign' ? `LEVEL ${round.levelIndex + 1} — ${round.level.name}` : round.mode === 'blitz' ? 'BLITZ' : round.mode === 'daily' ? `DAILY FORGE — ${round.dateStr}` : 'ZEN';
  text(ctx, levelName, 40, 44, 22, COLORS.ink, 'left', 'bold');
  text(ctx, round.mode === 'campaign' ? `Theme: ${round.level.theme}` : round.mode === 'blitz' ? 'Score attack — 90 seconds' : round.mode === 'daily' ? "Today's puzzle — same for everyone" : 'Forge 15 words, no timer', 40, 68, 15, COLORS.dim, 'left');
  text(ctx, `SCORE ${engine.score}`, W / 2, 46, 30, molten ? COLORS.molten : COLORS.gold, 'center', 'bold');
  const best = engine.mode === 'campaign' ? (engine.save.best[engine.levelIndex] || 0) : engine.mode === 'blitz' ? engine.save.blitzBest : engine.mode === 'daily' ? (engine.save.daily[engine.round.dateStr] || 0) : engine.save.zenBest;
  text(ctx, `Best ${best}`, W / 2, 70, 14, COLORS.dim, 'center');
  const timeText = fmtTime(round.timeLeft);
  const lowTime = Number.isFinite(round.timeLeft) && round.timeLeft <= 10;
  text(ctx, timeText, W - 40, 46, 30, lowTime ? COLORS.red : COLORS.ink, 'right', 'bold');
  text(ctx, `Goal ${engine.stats.forged}/${round.goal === Infinity ? '∞' : round.goal} words`, W - 40, 70, 14, COLORS.dim, 'right');
  const gp = round.goal === Infinity ? 0 : Math.min(1, engine.stats.forged / round.goal);
  ctx.fillStyle = '#33291f';
  roundRect(ctx, W - 240, 78, 200, 8, 4);
  ctx.fill();
  ctx.fillStyle = COLORS.green;
  roundRect(ctx, W - 240, 78, 200 * gp, 8, 4);
  ctx.fill();


  text(ctx, 'ANCHOR', 40, 130, 15, COLORS.dim, 'left', 'bold');
  tile(ctx, 40, 140, 96, round.anchor, { gold: true, molten });
  text(ctx, 'hands its last', 40, 262, 13, COLORS.dim, 'left');
  text(ctx, 'letter to the', 40, 280, 13, COLORS.dim, 'left');
  text(ctx, 'next word', 40, 298, 13, COLORS.dim, 'left');


  const word = round.word.map((i) => round.rack[i].letter).join('');
  text(ctx, 'YOUR WORD', 170, 130, 15, COLORS.dim, 'left', 'bold');
  const tileSize = 64;
  const gap = 8;
  wordRects = [];
  const startX = 170;
  for (let i = 0; i < round.word.length; i += 1) {
    const r = tile(ctx, startX + i * (tileSize + gap), 140, tileSize, round.rack[round.word[i]].letter, { molten, gold: round.rack[round.word[i]].letter === round.anchor });
    wordRects.push({ ...r, action: 'unpick' });
  }

  for (let i = round.word.length; i < 9; i += 1) {
    ctx.strokeStyle = '#3a2d22';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    roundRect(ctx, startX + i * (tileSize + gap), 140, tileSize, tileSize, 9);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (word.length > 0) {
    const preview = previewScore(engine, word);
    const isLink = word[0] === round.anchor;
    const isLoop = isLink && word[word.length - 1] === round.anchor;
    const isMirror = det.isMirrorWord(word);
    const isEcho = !isMirror && round.chain.some((w) => w === word.split('').reverse().join(''));
    const isAnagram = !isMirror && !isEcho && round.chain.some((w) => sortedKey(w) === sortedKey(word));
    const isLadder = round.chain.some((w) => differsByOne(w, word));
    const isNest = round.chain.some((w) => word.length > w.length && word.includes(w));
    let isFuse = false;
    for (let i = 0; i < round.chain.length && !isFuse; i += 1) {
      for (let j = 0; j < round.chain.length; j += 1) {
        if (i !== j && round.chain[i] + round.chain[j] === word) { isFuse = true; break; }
      }
    }
    const chainNext = isLink ? (round.chainCombo || 0) + 1 : 0;
    // Display order is the old one: LOOP/LINK, DOUBLE, MIRROR, ECHO, ANAGRAM,
    // LADDER, NEST, FUSE, then the rest of the intrinsic tags in order.
    const it = det.intrinsicTags(word);
    const tagList = [...(isLoop ? ['LOOP!'] : isLink ? ['LINK!'] : []), ...it.filter((t) => t === 'DOUBLE' || t === 'MIRROR').map((t) => `${t}!`), ...(isEcho ? ['ECHO!'] : []), ...(isAnagram ? ['ANAGRAM!'] : []), ...(isLadder ? ['LADDER!'] : []), ...(isNest ? ['NEST!'] : []), ...(isFuse ? ['FUSE!'] : []), ...it.filter((t) => t !== 'DOUBLE' && t !== 'MIRROR').map((t) => `${t}!`), ...(chainNext >= 2 ? [`CHAIN x${chainNext}`] : [])];
    const suffix = tagList.length ? `  ·  ${tagList.join('  ·  ')}` : '';
    // The chain panel starts at x=860, so the worth line has 678 px; a
    // many-tag word (TENANT: 8 tags in v37) overflows at 16px — shrink the
    // font to fit, 12px floor, instead of letting the panel clip the tags.
    const worthStr = `worth ~${preview} pts${suffix}`;
    let worthSize = 16;
    if (tagList.length) {
      ctx.font = `16px Arial, sans-serif`;
      const worthW = ctx.measureText(worthStr).width;
      if (worthW > 678) worthSize = Math.max(12, Math.floor(16 * 678 / worthW));
    }
    text(ctx, worthStr, 170, 236, worthSize, tagList.length ? COLORS.gold : COLORS.dim, 'left');
  }
  if (engine.message) {
    text(ctx, engine.message, 170, 268, 19, engine.messageKind === 'bad' ? COLORS.red : COLORS.green, 'left', 'bold');
  }
  if (round.hintWord) {
    text(ctx, `Hint: ${round.hintWord}  (contains the anchor ${round.anchor})`, 170, 296, 17, COLORS.gold, 'left');
  }
  if (molten) {
    ctx.fillStyle = '#4a2c08';
    roundRect(ctx, 170, 308, 560, 40, 10);
    ctx.fill();
    ctx.strokeStyle = COLORS.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    text(ctx, `MOLTEN — double points! ${Math.ceil(round.moltenLeft)}s left`, 450, 335, 20, COLORS.molten, 'center', 'bold');
  }


  text(ctx, 'YOUR RACK — click a tile or type its letter', 40, 420, 15, COLORS.dim, 'left', 'bold');
  rackRects = [];
  const rackSize = 72;
  const rackGap = 10;
  round.rack.forEach((t, i) => {
    const r = tile(ctx, 40 + i * (rackSize + rackGap), 436, rackSize, t.letter, { used: t.used, molten, gold: t.letter === round.anchor && !t.used });
    rackRects.push({ ...r, action: `rack-${i}` });
  });

  const by = 540;
  button(ctx, 40, by, 180, 56, 'FORGE  (Enter)', '', { hot: true, action: 'forge', size: 20 });
  button(ctx, 236, by, 140, 56, 'Shuffle', 'Ctrl+S · free', { action: 'shuffle', size: 17 });
  button(ctx, 392, by, 170, 56, 'New letters', 'Ctrl+N · −15 pts', { action: 'redraw', size: 17 });
  button(ctx, 578, by, 130, 56, 'Hint', `Ctrl+H · ${round.hintsLeft} left`, { action: 'hint', size: 17 });
  button(ctx, 724, by, 120, 56, 'Clear', 'empty the word', { action: 'clear-word', size: 17 });
  text(ctx, 'Esc pause · Ctrl+M mute · click a word tile to undo a letter', 40, by + 84, 14, COLORS.faint, 'left');
  text(ctx, 'Streak ×' + streakMult(engine).toFixed(1), 724, by + 84, 15, COLORS.gold, 'left', 'bold');
  if (round.chainCombo >= 2) text(ctx, `Link chain ×${round.chainCombo} — next LINK pays +${Math.min(10 * round.chainCombo, 50)}% more`, 40, by + 110, 15, COLORS.gold, 'left', 'bold');
  button(ctx, 1060, 742, 180, 36, engine.muted ? 'SOUND: OFF' : 'SOUND: ON', '', { action: 'toggle-mute', size: 15 });

  for (const f of engine.floats) {
    const age = Date.now() - f.at;
    const alpha = Math.max(0, 1 - age / 1800);
    ctx.globalAlpha = alpha;
    text(ctx, `${f.text}  ${f.tags.join('  ')}`, 450, 380 - age / 18, 24, COLORS.gold, 'center', 'bold');
    ctx.globalAlpha = 1;
  }


  const px = 860;
  const pw = 380;
  ctx.fillStyle = COLORS.panel;
  roundRect(ctx, px, 100, pw, 620, 14);
  ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  text(ctx, 'THE CHAIN', px + 24, 136, 18, COLORS.ink, 'left', 'bold');
  text(ctx, `${round.chain.length} forged`, px + pw - 24, 136, 14, COLORS.dim, 'right');
  const shown = round.chain.slice(-9);
  shown.forEach((w, i) => {
    const y = 168 + i * 30;
    const prev = round.chain[round.chain.length - shown.length + i - 1];
    const link = prev ? prev[prev.length - 1] : null;
    const isLinkWord = link && w[0] === link;
    const isLoopWord = isLinkWord && w[w.length - 1] === link;
    let x = px + 24;
    let linked = false;
    for (let ci = 0; ci < w.length; ci += 1) {
      const ch = w[ci];
      const isLinkLetter = link && ch === link && !linked;
      if (isLinkLetter) linked = true;
      const isLoopLetter = isLoopWord && ci === w.length - 1;
      const gold = isLinkLetter || isLoopLetter;
      text(ctx, ch, x, y, 19, gold ? COLORS.gold : COLORS.ink, 'left', gold ? 'bold' : '');
      x += ctx.measureText(ch).width + 1;
    }

    const isDouble = det.isDoubleWord(w);
    const isMirror = det.isMirrorWord(w);
    const globalIdx = round.chain.length - shown.length + i;
    const isEchoWord = !isMirror && round.chain.slice(0, globalIdx).some((prev) => prev === w.split('').reverse().join(''));
    const isAnagramWord = !isMirror && !isEchoWord && round.chain.slice(0, globalIdx).some((prev) => sortedKey(prev) === sortedKey(w));
    const isLadderWord = round.chain.slice(0, globalIdx).some((prev) => differsByOne(prev, w));
    const isNestWord = round.chain.slice(0, globalIdx).some((prev) => w.length > prev.length && w.includes(prev));
    let isFuseWord = false;
    for (let i = 0; i < globalIdx && !isFuseWord; i += 1) {
      for (let j = 0; j < globalIdx; j += 1) {
        if (i !== j && round.chain[i] + round.chain[j] === w) { isFuseWord = true; break; }
      }
    }
    const tagParts = [];
    if (isLoopWord) tagParts.push('LOOP');
    else if (isLinkWord) tagParts.push('LINK');
    if (isDouble) tagParts.push('DOUBLE');
    if (isMirror) tagParts.push('MIRROR');
    if (isEchoWord) tagParts.push('ECHO');
    if (isAnagramWord) tagParts.push('ANAGRAM');
    if (isLadderWord) tagParts.push('LADDER');
    if (isNestWord) tagParts.push('NEST');
    if (isFuseWord) tagParts.push('FUSE');
    tagParts.push(...det.intrinsicTags(w).filter((t) => t !== 'DOUBLE' && t !== 'MIRROR'));
    const tag = tagParts.join(' ');
    // Tag font 10px (was 11px in v27): GAP lengthened the longest tags and
    // COMMITTEE's row overlapped its +29 score by ~3px at 11px. 10px restores
    // a clear gap on every staged row without moving any layout.
    // Floor 6px (was 8px in v70): SWITCHBACK lengthened EDUCATION's row to
    // six tags, which still overflowed its +23 score at 8px (200px vs 168px
    // available); 6px fits it with ~17px spare. Eleven-tag words
    // (REDIVIDER-class) still overflow at any readable size — a pre-existing
    // panel limit, not a staged-row defect.
    const scoreText = `+${wordScore(engine, w)}`;
    if (tag) {
      let tagSize = 10;
      ctx.font = '15px Arial, sans-serif';
      const limit = px + pw - 24 - ctx.measureText(scoreText).width - 8;
      while (tagSize > 6) {
        ctx.font = `bold ${tagSize}px Arial, sans-serif`;
        if (x + 10 + ctx.measureText(tag).width <= limit) break;
        tagSize -= 1;
      }
      text(ctx, tag, x + 10, y, tagSize, COLORS.gold, 'left', 'bold');
    }
    text(ctx, scoreText, px + pw - 24, y, 15, COLORS.dim, 'right');
  });
  if (round.chain.length === 0) text(ctx, 'Forge your first word to start the chain.', px + 24, 168, 15, COLORS.faint, 'left');

  const fy = 470;
  text(ctx, 'FURNACE', px + 24, fy, 18, COLORS.ink, 'left', 'bold');
  text(ctx, molten ? 'MOLTEN!' : `${Math.round(round.heat)}%`, px + pw - 24, fy, 16, molten ? COLORS.molten : COLORS.dim, 'right');
  ctx.fillStyle = '#33291f';
  roundRect(ctx, px + 24, fy + 14, pw - 48, 22, 8);
  ctx.fill();
  const fillW = (pw - 48) * (molten ? 1 : round.heat / 100);
  const fg = ctx.createLinearGradient(px + 24, 0, px + pw - 24, 0);
  fg.addColorStop(0, COLORS.emberDeep);
  fg.addColorStop(1, COLORS.gold);
  ctx.fillStyle = fg;
  if (fillW > 0) { roundRect(ctx, px + 24, fy + 14, fillW, 22, 8); ctx.fill(); }
  text(ctx, '5 forged words fill the furnace — then 20s of double points.', px + 24, fy + 56, 13, COLORS.dim, 'left');

  const my = 580;
  text(ctx, 'MASTER WORD', px + 24, my, 18, COLORS.ink, 'left', 'bold');
  if (round.level) {
    text(ctx, `+${500} and the level ends at once`, px + pw - 24, my, 13, COLORS.dim, 'right');
    text(ctx, masterHint(round.level.master), px + 24, my + 32, 24, COLORS.gold, 'left', 'bold');
    text(ctx, `(${round.master.length} letters)`, px + 24, my + 60, 14, COLORS.dim, 'left');
  } else {
    text(ctx, 'No Master Word in this mode —', px + 24, my + 32, 16, COLORS.dim, 'left');
    text(ctx, 'forge freely and chase the score.', px + 24, my + 58, 16, COLORS.dim, 'left');
  }
  text(ctx, `Badges ${engine.save.badges.length} / ${BADGES.length}`, px + 24, 690, 14, COLORS.dim, 'left');
}

function streakMult(engine) {
  const round = engine.round;
  if (!round) return 1;
  return Math.min(1 + Math.min(round.streak, 10) * 0.1, 2.0);
}



export function previewScore(engine, word) {
  const round = engine.round;
  let pts = 0;
  for (const ch of word) pts += letterValue(ch);
  pts *= 1 + 0.15 * Math.max(0, word.length - 3);
  pts *= streakMult(engine);
  if (round.themeSet.has(word)) pts *= 1.5;
  const isLink = word[0] === round.anchor;
  if (isLink) pts *= 1.5;
  if (isLink && word[word.length - 1] === round.anchor) pts *= 2;
  if (det.isDoubleWord(word)) pts *= 1.25;
  const isMirror = word === word.split('').reverse().join('');
  if (isMirror) pts *= 1.5;
  const isEcho = !isMirror && round.chain.some((w) => w === word.split('').reverse().join(''));
  if (isEcho) pts *= 1.5;
  if (!isMirror && !isEcho && round.chain.some((w) => sortedKey(w) === sortedKey(word))) pts *= 1.5;
  if (round.chain.some((w) => differsByOne(w, word))) pts *= 1.5;
  if (round.chain.some((w) => word.length > w.length && word.includes(w))) pts *= 1.5;
  let isFuse = false;
  for (let i = 0; i < round.chain.length && !isFuse; i += 1) {
    for (let j = 0; j < round.chain.length; j += 1) {
      if (i !== j && round.chain[i] + round.chain[j] === word) { isFuse = true; break; }
    }
  }
  if (isFuse) pts *= 1.5;
  // Intrinsic multipliers, off the shared detector list (DOUBLE and MIRROR
  // are already paid above). Lever: the 21-function list cost ~360 B.
  for (const t of det.intrinsicTags(word)) if (t !== 'DOUBLE' && t !== 'MIRROR') pts *= 1.5;
  if (isLink) pts *= Math.min(1 + 0.1 * (round.chainCombo || 0), 1.5);
  if (round.moltenLeft > 0) pts *= 2;
  return Math.round(pts);
}

function wordScore(engine, w) {
  let pts = 0;
  for (const ch of w) pts += letterValue(ch);
  return Math.round(pts * (1 + 0.15 * Math.max(0, w.length - 3)));
}


function masterHint(master) {
  return [master[0], ...master.slice(1, -1).split('').map(() => '_'), master[master.length - 1]].join(' ');
}

function drawStats(ctx, engine, title, lines, buttons) {
  drawFrame(ctx, engine);
  text(ctx, title, W / 2, 130, 44, COLORS.gold, 'center', 'bold', 'Georgia, serif');
  lines.forEach((line, i) => {
    // Stat lines at 9px (was 10px, 11px, 12px): with 84+ keys the three lines
    // total ~3920px at 12px; 9px keeps the margins. v70 lever; full history
    // (margins per version, moves per version) lives in VERIFICATION.md.
    text(ctx, line, W / 2, 200 + i * 28, i >= 2 ? 9 : 20, i === 0 ? COLORS.ink : COLORS.dim, 'center', i === 0 ? 'bold' : '');
  });
  let badgeRows = 0;
  if (engine.newBadges.length > 0) {
    text(ctx, 'BADGES EARNED', W / 2, 200 + lines.length * 28 + 20, 18, COLORS.ember, 'center', 'bold');
    const n = engine.newBadges.length;

    const twoCol = n > 8;
    badgeRows = twoCol ? Math.ceil(n / 2) : n;
    const rowH = twoCol && n > 38 ? 13 : twoCol && n > 32 ? 14 : twoCol && n > 24 ? 16 : twoCol && n > 22 ? 18 : twoCol && n > 20 ? 20 : twoCol && n > 16 ? 22 : 28;
    engine.newBadges.forEach((id, i) => {
      const badge = BADGES.find((b) => b.id === id);
      if (!badge) return;
      const row = twoCol ? Math.floor(i / 2) : i;
      const y = 200 + lines.length * 28 + 48 + row * rowH;
      if (twoCol) {
        const left = i % 2 === 0;
        text(ctx, `★ ${badge.name} — ${badge.desc}`, W / 2 + (left ? -12 : 12), y, n > 38 ? 12 : n > 32 ? 13 : n > 24 ? 15 : 17, COLORS.gold, left ? 'right' : 'left');
      } else {
        text(ctx, `★ ${badge.name} — ${badge.desc}`, W / 2, y, n > 24 ? 15 : 17, COLORS.gold, 'center');
      }
    });
  }
  const totalH = 200 + lines.length * 28 + (engine.newBadges.length > 0 ? 52 + badgeRows * (engine.newBadges.length > 38 ? 13 : engine.newBadges.length > 32 ? 14 : engine.newBadges.length > 24 ? 16 : engine.newBadges.length > 22 ? 18 : engine.newBadges.length > 20 ? 20 : engine.newBadges.length > 16 ? 22 : 28) : 0);
  buttons.forEach((b, i) => {
    button(ctx, W / 2 - 300 + i * 210, totalH + 40, 190, 52, b.label, '', { hot: i === 0, action: b.action, size: 18 });
  });
}

// The two long stats lines, shared by the level-done and round-over screens
// so the two can never drift apart. (Dossier lever: the lines were copied,
// then table-driven — every label's key is its lowercase, except Theme.)
const STATGROUPS = [
  'Theme Links Loops Doubles Mirrors Unisons Twins Quintets Clusters Choirs Crests Ravines Ranges Misses Ladders Dozens Fuses Leaps Vaults Nests Twentyfours Triples Drys Three-Pairs Dales Knolls Ings Two-Pairs', // line A — v77: Two-Pairs moves here from C to make room for Lys (line C margins were 9px); earlier moves (Drys, Three-Pairs, Dales, Knolls, Ings) in VERIFICATION.md
  'Fortnights Quarters Sweets Seventeens Eighteens Nineteens Bakers Bookends Tails Sandwiches Edges Gaps Bridges Trios Stumbles Dips Quads Pentas Gap6s Gap7s Spans Troughs Ages Ics Ests Ines Ors Ars Als Ets', // line B — v85: Ets joins after Als (B margins were 23/23 in v84, room to spare); v84: Als joins after Ars (B margins were 37/37 in v83, room to spare); v83: Ars joins after Ors (B margins were 52/52 in v82, room to spare); v82: Ors joins after Ines (B margins were 67/67 in v81, room to spare); v81: Ines joins after Ests (B margins were 83/83 in v80, room to spare); v80: Ests joins after Ics (B margins were 100/99 in v79, room to spare); v79: Ics joins after Ages (B margins were 113px in v78, room to spare); v78: Ages joins after Troughs, moved from C (C margins were 5px with Ages here); v67: Troughs moves here from C
  'Stairs Slides Peaks Valleys Waves Weaves Duets Echoes Anagrams Strides Bounds Reaches Stretches Decades Elevens Twenties Twentyones Twentytwos Zigzags Slaloms Switchbacks Auroras Arias Ascents Ers Eds Lys Uss', // line C — v86: Uss joins after Lys (C margins were 23/22 in v85; B at 9/9 cannot take it — measured -6.5px CLIPPED; C goes to ~7/7; C already carries the ER/ED/LY suffix labels); v78: Ages moves to line B (C margins 5/4px with it, v77 was 23/22); earlier history in VERIFICATION.md
];
function statLines(s) {
  return STATGROUPS.map((g) => g.split(' ').map((l) => `${l} ${s[l === 'Theme' ? 'themeWords' : l.toLowerCase()]}`).join(' · '));
}

function drawLevelDone(ctx, engine) {
  const s = engine.stats;
  const modeName = engine.mode === 'campaign' ? `LEVEL ${engine.levelIndex + 1} — ${engine.round.level.name}` : engine.mode === 'zen' ? 'ZEN ROUND' : engine.mode === 'daily' ? 'DAILY FORGE' : 'BLITZ';
  drawStats(ctx, engine, `${modeName} COMPLETE!`, [
    `Score ${engine.score}`,
    `Words forged ${s.forged} · Best word ${s.bestWord || '—'} (+${s.bestWordScore}) · Chain ×${s.maxChainCombo}`,
    ...statLines(s),
    engine.mode === 'campaign' ? `Time left ${fmtTime(engine.round.timeLeft)}` : '',
  ].filter(Boolean), engine.mode === 'campaign' && engine.levelIndex < LEVELS.length - 1
    ? [{ label: 'NEXT LEVEL', action: 'next-level' }, { label: 'REPLAY', action: 'replay' }, { label: 'LEVELS', action: 'to-levels' }]
    : [{ label: 'PLAY AGAIN', action: 'replay' }, { label: 'LEVELS', action: 'to-levels' }, { label: 'TITLE', action: 'to-title' }]);
}

function drawRoundOver(ctx, engine) {
  const s = engine.stats;
  const goal = engine.round.goal;
  drawStats(ctx, engine, 'TIME UP!', [
    `Score ${engine.score}`,
    `Words forged ${s.forged} of ${goal === Infinity ? '∞' : goal} · Best word ${s.bestWord || '—'} (+${s.bestWordScore}) · Chain ×${s.maxChainCombo}`,
    ...statLines(s),
    'The goal was close — forge faster, or use a hint.',
  ], [{ label: 'TRY AGAIN', action: 'replay' }, { label: 'LEVELS', action: 'to-levels' }, { label: 'TITLE', action: 'to-title' }]);
}

function drawCampaignDone(ctx, engine) {
  const total = Object.values(engine.save.best).reduce((a, b) => a + b, 0);
  drawStats(ctx, engine, 'MASTER OF THE FORGE!', [
    `You finished all ${LEVELS.length} levels of LEXIFORGE.`,
    `Total best score across levels: ${total}`,
    `Badges ${engine.save.badges.length} / ${BADGES.length}`,
    'Play Blitz for a score attack, or replay any level to beat its best.',
  ], [{ label: 'PLAY BLITZ', action: 'menu-blitz' }, { label: 'LEVELS', action: 'to-levels' }, { label: 'TITLE', action: 'to-title' }]);
}

function drawPause(ctx, engine) {
  drawPlay(ctx, engine);
  ctx.fillStyle = 'rgba(10, 8, 6, 0.78)';
  ctx.fillRect(0, 0, W, H);
  text(ctx, 'PAUSED', W / 2, 300, 52, COLORS.gold, 'center', 'bold', 'Georgia, serif');
  text(ctx, 'Take a breath — the furnace keeps glowing.', W / 2, 340, 18, COLORS.dim, 'center');
  button(ctx, W / 2 - 300, 420, 190, 52, 'RESUME  (Esc)', '', { action: 'resume', size: 18 });
  button(ctx, W / 2 - 90, 420, 190, 52, 'RESTART', '', { action: 'replay', size: 18 });
  button(ctx, W / 2 + 120, 420, 190, 52, 'QUIT TO TITLE', '', { action: 'to-title', size: 18 });
}


export function draw(ctx, engine) {
  rects = [];
  switch (engine.screen) {
    case SCREEN_TITLE: drawTitle(ctx, engine); break;
    case SCREEN_HOWTO: drawHowto(ctx, engine); break;
    case SCREEN_LEVELS: drawLevels(ctx, engine); break;
    case SCREEN_PLAY: drawPlay(ctx, engine); break;
    case SCREEN_PAUSE: drawPause(ctx, engine); break;
    case SCREEN_LEVEL_DONE: drawLevelDone(ctx, engine); break;
    case SCREEN_ROUND_OVER: drawRoundOver(ctx, engine); break;
    case SCREEN_CAMPAIGN_DONE: drawCampaignDone(ctx, engine); break;
    default: drawTitle(ctx, engine);
  }
}


export function clickAction(engine, x, y) {
  for (const r of rects) {
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.action;
  }
  if (engine.screen === SCREEN_PLAY) {
    for (const r of wordRects) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return 'unpick';
    }
    for (const r of rackRects) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.action;
    }
  }
  return '';
}
