// All drawing: every screen of LEXIFORGE on one 1280x800 canvas; clickAction() answers main.js with what the player clicked.
import { BADGES, COLORS, LEVELS, MODES, VIEW } from './config.js';
import { letterValue } from './letters.js';
import {
  SCREEN_CAMPAIGN_DONE, SCREEN_HOWTO, SCREEN_LEVELS, SCREEN_LEVEL_DONE,
  SCREEN_PAUSE, SCREEN_PLAY, SCREEN_ROUND_OVER, SCREEN_TITLE,
} from './engine.js';

const W = VIEW.width;
const H = VIEW.height;

// Interactive rects rebuilt on every draw; clickAction reads them.
let rects = [];
let rackRects = [];
let wordRects = [];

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

/** The frame every screen shares: dark forge background, embers, vignette. */
export function drawFrame(ctx, engine) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, COLORS.bg2);
  g.addColorStop(1, COLORS.bg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  drawEmbers(ctx, engine);
}

// ---- Title screen ----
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
    { label: 'CAMPAIGN', sub: '88 themed levels — forge the goal before time runs out', action: 'menu-campaign' },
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

// ---- How to play ----
function drawHowto(ctx, engine) {
  drawFrame(ctx, engine);
  text(ctx, 'HOW TO PLAY', W / 2, 78, 44, COLORS.gold, 'center', 'bold', 'Georgia, serif');
  text(ctx, 'The twist: THE ANCHOR CHAIN', 90, 122, 24, COLORS.ember, 'left', 'bold');
  const lines = [
    '• You have a rack of 9 letter tiles. Type letters or click tiles to build a word.',
    '• Every word you forge must contain the ANCHOR letter — the big gold tile.',
    '• When you forge a word, the anchor becomes that word’s LAST letter.',
    '  So each word hands its final letter to the next: a chain of words, linked letter to letter.',
    '• Example chain:  CAT  →  TIGER  →  RAIN  —  CAT ends in T, TIGER ends in R, RAIN follows.',
    '• THE LINK — if your word STARTS with the anchor, it is a LINK and pays +50%.',
    '  Link words on purpose: the chain is not just a rule, it is how you score big.',
    '• THE LOOP — if your word STARTS and ENDS with the anchor, it is a LOOP and pays ×2.',
    '  A LOOP also counts as a LINK, and it keeps the anchor — the next word starts from the same letter.',
    '• LINK CHAIN — LINKs in a row build a chain: each one adds +10%, up to +50%; a non-LINK or a miss breaks it.',
    '• DOUBLE — a word with a doubled letter (LETTER, COFFEE, APPLE) pays +25%.',
    '  Twin letters are everywhere — spot them in your rack and cash them in.',
    '• MIRROR — a word that reads the same forwards and backwards (LEVEL, NOON, MADAM) pays ×1.5.',
    '  Palindromes are rare — the rack rarely hides one, so spotting it is a find.',
    '• ECHO — a word that is the reverse of a word you already forged this round (LIVE, then EVIL) pays ×1.5.',
    '  The mirror’s twin: the reverse is usually a LINK too, since it starts with the letter the word it echoes ended on.',
    '• ANAGRAM — a word that rearranges a word you already forged this round (LISTEN, then SILENT) pays ×1.5.',
    '  Same letters, new word: the dictionary hides hundreds of these pairs, and every word you forge invites its anagrams.',
    '• LADDER — a word that differs from a word you already forged this round by exactly one letter (CAT, then COT, then CUT) pays ×1.5.',
    '  A word ladder is a classic puzzle — change one letter at a time and climb. A LADDER is never an ECHO or an ANAGRAM.',
    '• NEST — a word that swallows a word you already forged this round whole (EAT, then BEAT, GREAT or TREAT) pays ×1.5.',
    '  Longer words hide shorter ones inside them — spot the word inside the word and cash it in. A NEST is never a LADDER, an ANAGRAM or an ECHO.',
    '• FUSE — a word that is exactly two words you already forged this round joined together (SUN, then SHINE, then SUNSHINE) pays ×1.5.',
    '  Two pieces fused into one — it also counts as a NEST, since it swallows both parts whole. A FUSE is never a LADDER, an ANAGRAM or an ECHO.',
    '• STAIR — a word whose letters climb in alphabetical order (BELL, BEST, FIRST, GHOST) pays ×1.5; it is never a LOOP or a MIRROR.',
    '• SLIDE — a word whose letters fall in alphabetical order (WON, POND, ROOF, WOLF) pays ×1.5; it is never a LOOP, a MIRROR or a STAIR.',
    '• PEAK — a word whose letters rise to a high point, then fall (BOOK, MOON, APPLE, COOKIE) pays ×1.5; it is never a STAIR or a SLIDE.',
    '• VALLEY — a word whose letters fall to a low point, then rise (CAT, BAG, WET, SAW) pays ×1.5; it is never a STAIR, a SLIDE or a PEAK.',
    '• WAVE — a word whose letters zigzag up and down (WAVE, WIND, JUMP, SAND) pays ×1.5; it is never a STAIR, a SLIDE or a DOUBLE.',
    '• WEAVE — a word whose letters alternate vowel and consonant at every step (CAT, DOG, BANANA, PAPER) pays ×1.5; it is never a DOUBLE.',
    '• DUET — a word with two DIFFERENT vowels side by side (BEACH, RAIN, BOAT, READ, TOAD) pays ×1.5; a doubled vowel (OO, EE) is not a duet.',
    '• UNISON — a word with a doubled vowel (MOON, SEED, BOOK, COOKIE, GREEN) pays ×1.5; the twin a DUET excludes — same vowel twice, singing in unison.',
    '• TWIN — a word with two DIFFERENT doubled letters (BALLOON, COFFEE, SUCCESS, COMMITTEE) pays ×1.5 — two pairs, one word.',
    '• DRY — a word with no vowels at all (CRY, DRY, RHYTHM, SYZYGY) pays ×1.5; Y is a consonant, so a word of consonants and Ys is dry.',
    'THE FURNACE — every forged word adds heat. At full heat the forge goes MOLTEN for 20 seconds:',
    'all points double and tiles glow gold. Forging while molten adds +5 seconds.',
    'SCORING — letters pay their value (rare letters pay more); longer words pay more;',
    'a streak of good forges raises your multiplier up to ×2.0; a theme word pays +50%; a LINK pays +50%;',
    'a LOOP pays ×2; a DOUBLE pays +25%; a MIRROR pays ×1.5; an ECHO pays ×1.5; an ANAGRAM pays ×1.5; a LADDER pays ×1.5;',
    'a NEST pays ×1.5; a FUSE pays ×1.5; a STAIR pays ×1.5; a SLIDE pays ×1.5; a PEAK pays ×1.5; a VALLEY pays ×1.5; a WAVE pays ×1.5;',
    'a WEAVE pays ×1.5; a DUET pays ×1.5; a UNISON pays ×1.5; a TWIN pays ×1.5; a DRY pays ×1.5; the level’s Master Word pays +500 and finishes the level at once.',
    'CONTROLS — type or click tiles to build · ENTER forge · BACKSPACE undo a letter',
    'Ctrl+S shuffle · Ctrl+N new letters (−15 pts, breaks streak) · Ctrl+H hint (−10 pts, 3 per round) · Esc pause · Ctrl+M mute · click a tile to undo · CLEAR empties the word',
    'DAILY FORGE — one puzzle a day, the same master word for everyone. Come back tomorrow for a new one.',
  ];
  lines.forEach((line, i) => {
    text(ctx, line, 90, 138 + i * 12.8, line.startsWith('•') || line.startsWith('THE') || line.startsWith('SCORING') || line.startsWith('CONTROLS') || line.startsWith('DAILY') ? 13 : 12, line === '' ? COLORS.ink : COLORS.ink, 'left', line.startsWith('•') || line.startsWith('THE') || line.startsWith('SCORING') || line.startsWith('CONTROLS') || line.startsWith('DAILY') ? 'bold' : '');
  });

  // The example chain, drawn as tiles.
  const chain = [['C', 'A', 'T'], ['T', 'I', 'G', 'E', 'R'], ['R', 'A', 'I', 'N']];
  let x = 90;
  const y = 690;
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

// ---- Level select ----
function drawLevels(ctx, engine) {
  drawFrame(ctx, engine);
  text(ctx, 'CHOOSE A LEVEL', W / 2, 80, 40, COLORS.gold, 'center', 'bold', 'Georgia, serif');
  text(ctx, 'Forge the goal words before time runs out — or forge the Master Word to finish at once.', W / 2, 112, 17, COLORS.dim, 'center');
  const cols = 10;
  const cw = 118;
  const ch = 63;
  const gapX = 6;
  const gapY = 4;
  const x0 = (W - (cols * cw + (cols - 1) * gapX)) / 2;
  const y0 = 124;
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
    text(ctx, `${i + 1}. ${level.name}`, x + 14, y + 13, 12, locked ? COLORS.faint : COLORS.ink, 'left', 'bold');
    text(ctx, locked ? 'Locked' : `Theme: ${level.theme}`, x + 14, y + 24, 10, COLORS.dim, 'left');
    text(ctx, `Goal ${level.goal} · ${fmtTime(level.seconds)}`, x + 14, y + 35, 11, locked ? COLORS.faint : COLORS.ink, 'left');
    text(ctx, level.hint, x + 14, y + 46, 10, locked ? COLORS.faint : COLORS.gold, 'left');
    text(ctx, best > 0 ? `Best ${best}` : 'Not played yet', x + 14, y + 57, 10, COLORS.dim, 'left');
    rects.push({ x, y, w: cw, h: ch, action: `level-${i}` });
  });
  button(ctx, W / 2 - 130, 730, 260, 44, 'BACK  (ESC)', '', { action: 'levels-back', size: 18 });
}

// ---- Play screen ----
function drawPlay(ctx, engine) {
  const round = engine.round;
  const molten = round.moltenLeft > 0;
  drawFrame(ctx, engine);

  // Header: level/theme, score, timer, goal.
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
  // Goal progress bar.
  const gp = round.goal === Infinity ? 0 : Math.min(1, engine.stats.forged / round.goal);
  ctx.fillStyle = '#33291f';
  roundRect(ctx, W - 240, 78, 200, 8, 4);
  ctx.fill();
  ctx.fillStyle = COLORS.green;
  roundRect(ctx, W - 240, 78, 200 * gp, 8, 4);
  ctx.fill();

  // Anchor tile: the big gold tile the whole game turns on.
  text(ctx, 'ANCHOR', 40, 130, 15, COLORS.dim, 'left', 'bold');
  tile(ctx, 40, 140, 96, round.anchor, { gold: true, molten });
  text(ctx, 'hands its last', 40, 262, 13, COLORS.dim, 'left');
  text(ctx, 'letter to the', 40, 280, 13, COLORS.dim, 'left');
  text(ctx, 'next word', 40, 298, 13, COLORS.dim, 'left');

  // Forge area: the current word as big tiles.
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
  // Empty slots show where the word can grow.
  for (let i = round.word.length; i < 9; i += 1) {
    ctx.strokeStyle = '#3a2d22';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    roundRect(ctx, startX + i * (tileSize + gap), 140, tileSize, tileSize, 9);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Word value preview.
  if (word.length > 0) {
    const preview = previewScore(engine, word);
    const isLink = word[0] === round.anchor;
    const isLoop = isLink && word[word.length - 1] === round.anchor;
    const isDouble = /(.)\1/.test(word);
    const isMirror = word === word.split('').reverse().join('');
    const isEcho = !isMirror && round.chain.some((w) => w === word.split('').reverse().join(''));
    const sortedKey = (w) => w.split('').sort().join('');
    const isAnagram = !isMirror && !isEcho && round.chain.some((w) => sortedKey(w) === sortedKey(word));
    const differsByOne = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;
    const isLadder = round.chain.some((w) => differsByOne(w, word));
    const isNest = round.chain.some((w) => word.length > w.length && word.includes(w));
    let isFuse = false;
    for (let i = 0; i < round.chain.length && !isFuse; i += 1) {
      for (let j = 0; j < round.chain.length; j += 1) {
        if (i !== j && round.chain[i] + round.chain[j] === word) { isFuse = true; break; }
      }
    }
    const isStair = word === [...word].sort().join('');
    const isSlide = word === [...word].sort().reverse().join('');
    const isPeak = isPeakWord(word);
    const isValley = isValleyWord(word);
    const isWave = isWaveWord(word);
    const isWeave = isWeaveWord(word);
    const isDuet = isDuetWord(word);
    const isUnison = isUnisonWord(word);
    const isTwin = isTwinWord(word);
    const isDry = isDryWord(word);
    const chainNext = isLink ? (round.chainCombo || 0) + 1 : 0;
    const suffix = (isLoop ? '  ·  LOOP!' : isLink ? '  ·  LINK!' : '') + (isDouble ? '  ·  DOUBLE!' : '') + (isMirror ? '  ·  MIRROR!' : '') + (isEcho ? '  ·  ECHO!' : '') + (isAnagram ? '  ·  ANAGRAM!' : '') + (isLadder ? '  ·  LADDER!' : '') + (isNest ? '  ·  NEST!' : '') + (isFuse ? '  ·  FUSE!' : '') + (isStair ? '  ·  STAIR!' : '') + (isSlide ? '  ·  SLIDE!' : '') + (isPeak ? '  ·  PEAK!' : '') + (isValley ? '  ·  VALLEY!' : '') + (isWave ? '  ·  WAVE!' : '') + (isWeave ? '  ·  WEAVE!' : '') + (isDuet ? '  ·  DUET!' : '') + (isUnison ? '  ·  UNISON!' : '') + (isTwin ? '  ·  TWIN!' : '') + (isDry ? '  ·  DRY!' : '') + (chainNext >= 2 ? `  ·  CHAIN x${chainNext}` : '');
    text(ctx, `worth ~${preview} pts${suffix}`, 170, 236, 16, isLink || isDouble || isMirror || isEcho || isAnagram || isLadder || isNest || isFuse || isStair || isSlide || isPeak || isValley || isWave || isWeave || isDuet || isUnison || isTwin || isDry ? COLORS.gold : COLORS.dim, 'left');
  }
  // Message line: feedback on the last forge or miss.
  if (engine.message) {
    text(ctx, engine.message, 170, 268, 19, engine.messageKind === 'bad' ? COLORS.red : COLORS.green, 'left', 'bold');
  }
  // Hint line.
  if (round.hintWord) {
    text(ctx, `Hint: ${round.hintWord}  (contains the anchor ${round.anchor})`, 170, 296, 17, COLORS.gold, 'left');
  }
  // Molten banner.
  if (molten) {
    ctx.fillStyle = '#4a2c08';
    roundRect(ctx, 170, 308, 560, 40, 10);
    ctx.fill();
    ctx.strokeStyle = COLORS.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    text(ctx, `MOLTEN — double points! ${Math.ceil(round.moltenLeft)}s left`, 450, 335, 20, COLORS.molten, 'center', 'bold');
  }

  // Rack: 9 tiles along the bottom of the main area.
  text(ctx, 'YOUR RACK — click a tile or type its letter', 40, 420, 15, COLORS.dim, 'left', 'bold');
  rackRects = [];
  const rackSize = 72;
  const rackGap = 10;
  round.rack.forEach((t, i) => {
    const r = tile(ctx, 40 + i * (rackSize + rackGap), 436, rackSize, t.letter, { used: t.used, molten, gold: t.letter === round.anchor && !t.used });
    rackRects.push({ ...r, action: `rack-${i}` });
  });

  // Buttons.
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

  // Floating scores.
  for (const f of engine.floats) {
    const age = Date.now() - f.at;
    const alpha = Math.max(0, 1 - age / 1800);
    ctx.globalAlpha = alpha;
    text(ctx, `${f.text}  ${f.tags.join('  ')}`, 450, 380 - age / 18, 24, COLORS.gold, 'center', 'bold');
    ctx.globalAlpha = 1;
  }

  // Right panel: chain, furnace, master word.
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
    // Highlight the anchor letter this word had to carry (the previous word's last letter).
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
    // Tag the word with every mechanic it is: LINK/LOOP first, then the rest.
    const isDoubleWord = /(.)\1/.test(w);
    const isMirrorWord = w === w.split('').reverse().join('');
    const globalIdx = round.chain.length - shown.length + i;
    const isEchoWord = !isMirrorWord && round.chain.slice(0, globalIdx).some((prev) => prev === w.split('').reverse().join(''));
    const sortedKey = (s) => s.split('').sort().join('');
    const isAnagramWord = !isMirrorWord && !isEchoWord && round.chain.slice(0, globalIdx).some((prev) => sortedKey(prev) === sortedKey(w));
    const differsByOne = (a, b) => a.length === b.length && [...a].filter((c, j) => c !== b[j]).length === 1;
    const isLadderWord = round.chain.slice(0, globalIdx).some((prev) => differsByOne(prev, w));
    const isNestWord = round.chain.slice(0, globalIdx).some((prev) => w.length > prev.length && w.includes(prev));
    let isFuseWord = false;
    for (let i = 0; i < globalIdx && !isFuseWord; i += 1) {
      for (let j = 0; j < globalIdx; j += 1) {
        if (i !== j && round.chain[i] + round.chain[j] === w) { isFuseWord = true; break; }
      }
    }
    const isStairWord = w === [...w].sort().join('');
    const isSlideWord = w === [...w].sort().reverse().join('');
    const isPeakHere = isPeakWord(w);
    const isValleyHere = isValleyWord(w);
    const isWaveHere = isWaveWord(w);
    const isWeaveHere = isWeaveWord(w);
    const isDuetHere = isDuetWord(w);
    const isUnisonHere = isUnisonWord(w);
    const isTwinHere = isTwinWord(w);
    const isDryHere = isDryWord(w);
    let tag = '';
    if (isLoopWord) tag = 'LOOP';
    else if (isLinkWord) tag = 'LINK';
    if (isDoubleWord) tag = tag ? `${tag} DOUBLE` : 'DOUBLE';
    if (isMirrorWord) tag = tag ? `${tag} MIRROR` : 'MIRROR';
    if (isEchoWord) tag = tag ? `${tag} ECHO` : 'ECHO';
    if (isAnagramWord) tag = tag ? `${tag} ANAGRAM` : 'ANAGRAM';
    if (isLadderWord) tag = tag ? `${tag} LADDER` : 'LADDER';
    if (isNestWord) tag = tag ? `${tag} NEST` : 'NEST';
    if (isFuseWord) tag = tag ? `${tag} FUSE` : 'FUSE';
    if (isStairWord) tag = tag ? `${tag} STAIR` : 'STAIR';
    if (isSlideWord) tag = tag ? `${tag} SLIDE` : 'SLIDE';
    if (isPeakHere) tag = tag ? `${tag} PEAK` : 'PEAK';
    if (isValleyHere) tag = tag ? `${tag} VALLEY` : 'VALLEY';
    if (isWaveHere) tag = tag ? `${tag} WAVE` : 'WAVE';
    if (isWeaveHere) tag = tag ? `${tag} WEAVE` : 'WEAVE';
    if (isDuetHere) tag = tag ? `${tag} DUET` : 'DUET';
    if (isUnisonHere) tag = tag ? `${tag} UNISON` : 'UNISON';
    if (isTwinHere) tag = tag ? `${tag} TWIN` : 'TWIN';
    if (isDryHere) tag = tag ? `${tag} DRY` : 'DRY';
    if (tag) text(ctx, tag, x + 10, y, 13, COLORS.gold, 'left', 'bold');
    text(ctx, `+${wordScore(engine, w)}`, px + pw - 24, y, 15, COLORS.dim, 'right');
  });
  if (round.chain.length === 0) text(ctx, 'Forge your first word to start the chain.', px + 24, 168, 15, COLORS.faint, 'left');

  // Furnace gauge.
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

  // Master word hint (campaign only).
  const my = 580;
  text(ctx, 'MASTER WORD', px + 24, my, 18, COLORS.ink, 'left', 'bold');
  if (round.level) {
    text(ctx, `+${500} and the level ends at once`, px + pw - 24, my, 13, COLORS.dim, 'right');
    text(ctx, round.level.hint, px + 24, my + 32, 24, COLORS.gold, 'left', 'bold');
    text(ctx, `(${round.master.length} letters)`, px + 24, my + 60, 14, COLORS.dim, 'left');
  } else {
    text(ctx, 'No Master Word in this mode —', px + 24, my + 32, 16, COLORS.dim, 'left');
    text(ctx, 'forge freely and chase the score.', px + 24, my + 58, 16, COLORS.dim, 'left');
  }
  // Badges earned so far.
  text(ctx, `Badges ${engine.save.badges.length} / ${BADGES.length}`, px + 24, 690, 14, COLORS.dim, 'left');
}

function streakMult(engine) {
  const round = engine.round;
  if (!round) return 1;
  return Math.min(1 + Math.min(round.streak, 10) * 0.1, 2.0);
}

/** A PEAK word's letters rise to a single high point, then fall: non-decreasing up to the first max letter, non-increasing after, with a strict rise before the peak and a strict fall after it. Never a STAIR (a STAIR never falls) or a SLIDE (a SLIDE never rises). */
function isPeakWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const max = Math.max(...letters.map((c) => c.charCodeAt(0)));
  const p = letters.findIndex((c) => c.charCodeAt(0) === max);
  if (p === 0 || p === letters.length - 1) return false;
  for (let i = 1; i <= p; i += 1) if (letters[i] < letters[i - 1]) return false;
  for (let i = p + 1; i < letters.length; i += 1) if (letters[i] > letters[i - 1]) return false;
  const rose = letters.slice(1, p + 1).some((c, i) => c > letters[i]);
  const fell = letters.slice(p + 1).some((c, i) => c < letters[p + i]);
  return rose && fell;
}

/** A VALLEY word's letters fall to a single low point, then rise: non-increasing up to the first min letter, non-decreasing after, with a strict fall before the valley and a strict rise after it. Never a STAIR (a STAIR never falls), a SLIDE (a SLIDE never rises) or a PEAK (a PEAK rises then falls). */
function isValleyWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const min = Math.min(...letters.map((c) => c.charCodeAt(0)));
  const p = letters.findIndex((c) => c.charCodeAt(0) === min);
  if (p === 0 || p === letters.length - 1) return false;
  for (let i = 1; i <= p; i += 1) if (letters[i] > letters[i - 1]) return false;
  for (let i = p + 1; i < letters.length; i += 1) if (letters[i] < letters[i - 1]) return false;
  const fell = letters.slice(1, p + 1).some((c, i) => c < letters[i]);
  const rose = letters.slice(p + 1).some((c, i) => c > letters[p + i]);
  return fell && rose;
}

/** A WAVE word's letters zigzag up and down at every step: strictly alternating up/down, no flat step. For 3 letters a WAVE is a PEAK or a VALLEY; for 4+ letters it is never a STAIR, a SLIDE, a PEAK or a VALLEY, and never a DOUBLE. */
function isWaveWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  let prevDir = 0;
  for (let i = 1; i < letters.length; i += 1) {
    const d = Math.sign(letters[i].charCodeAt(0) - letters[i - 1].charCodeAt(0));
    if (d === 0) return false;
    if (prevDir !== 0 && d === prevDir) return false;
    prevDir = d;
  }
  return true;
}

/** A WEAVE word's letters alternate vowel and consonant at every step: no two vowels and no two consonants side by side. Y counts as a consonant, so a doubled letter can never be a WEAVE. */
function isWeaveWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const isVowel = (c) => 'AEIOU'.includes(c);
  for (let i = 1; i < letters.length; i += 1) {
    if (isVowel(letters[i]) === isVowel(letters[i - 1])) return false;
  }
  return true;
}

/** A DUET word holds two DIFFERENT vowels side by side. Y is a consonant, so AY/OY/EY do not count; a doubled vowel (OO, EE) is not a duet. */
function isDuetWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const isVowel = (c) => 'AEIOU'.includes(c);
  for (let i = 1; i < letters.length; i += 1) {
    if (isVowel(letters[i]) && isVowel(letters[i - 1]) && letters[i] !== letters[i - 1]) return true;
  }
  return false;
}

/** A UNISON word holds a doubled vowel (AA, EE, II, OO, UU) — the twin a DUET excludes. Always a DOUBLE too, never a WAVE or a WEAVE. */
function isUnisonWord(word) {
  return /(AA|EE|II|OO|UU)/.test(word);
}

/** A TWIN word holds two DIFFERENT doubled letters (BALLOON, COFFEE, SUCCESS, COMMITTEE). Always a DOUBLE too, never a WAVE or a WEAVE. */
function isTwinWord(word) {
  const seen = new Set();
  for (let i = 1; i < word.length; i += 1) if (word[i] === word[i - 1]) seen.add(word[i]);
  return seen.size >= 2;
}

/** A DRY word holds no vowels at all (AEIOU; Y is a consonant) — a word of consonants and Ys. Never a WEAVE, DUET, UNISON, MIRROR or TWIN. */
function isDryWord(word) {
  return ![...word].some((c) => 'AEIOU'.includes(c));
}

function previewScore(engine, word) {
  const round = engine.round;
  let pts = 0;
  for (const ch of word) pts += letterValue(ch);
  pts *= 1 + 0.15 * Math.max(0, word.length - 3);
  pts *= streakMult(engine);
  if (round.themeSet.has(word)) pts *= 1.5;
  const isLink = word[0] === round.anchor;
  if (isLink) pts *= 1.5;
  if (isLink && word[word.length - 1] === round.anchor) pts *= 2;
  if (/(.)\1/.test(word)) pts *= 1.25;
  const isMirror = word === word.split('').reverse().join('');
  if (isMirror) pts *= 1.5;
  const isEcho = !isMirror && round.chain.some((w) => w === word.split('').reverse().join(''));
  if (isEcho) pts *= 1.5;
  const sortedKey = (w) => w.split('').sort().join('');
  if (!isMirror && !isEcho && round.chain.some((w) => sortedKey(w) === sortedKey(word))) pts *= 1.5;
  const differsByOne = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;
  if (round.chain.some((w) => differsByOne(w, word))) pts *= 1.5;
  if (round.chain.some((w) => word.length > w.length && word.includes(w))) pts *= 1.5;
  let isFuse = false;
  for (let i = 0; i < round.chain.length && !isFuse; i += 1) {
    for (let j = 0; j < round.chain.length; j += 1) {
      if (i !== j && round.chain[i] + round.chain[j] === word) { isFuse = true; break; }
    }
  }
  if (isFuse) pts *= 1.5;
  if (word === [...word].sort().join('')) pts *= 1.5;
  if (word === [...word].sort().reverse().join('')) pts *= 1.5;
  if (isPeakWord(word)) pts *= 1.5;
  if (isValleyWord(word)) pts *= 1.5;
  if (isWaveWord(word)) pts *= 1.5;
  if (isWeaveWord(word)) pts *= 1.5;
  if (isDuetWord(word)) pts *= 1.5;
  if (isUnisonWord(word)) pts *= 1.5;
  if (isTwinWord(word)) pts *= 1.5;
  if (isDryWord(word)) pts *= 1.5;
  if (isLink) pts *= Math.min(1 + 0.1 * (round.chainCombo || 0), 1.5);
  if (round.moltenLeft > 0) pts *= 2;
  return Math.round(pts);
}

function wordScore(engine, w) {
  let pts = 0;
  for (const ch of w) pts += letterValue(ch);
  return Math.round(pts * (1 + 0.15 * Math.max(0, w.length - 3)));
}

// ---- End screens ----
function drawStats(ctx, engine, title, lines, buttons) {
  drawFrame(ctx, engine);
  text(ctx, title, W / 2, 130, 44, COLORS.gold, 'center', 'bold', 'Georgia, serif');
  lines.forEach((line, i) => {
    text(ctx, line, W / 2, 210 + i * 34, 20, i === 0 ? COLORS.ink : COLORS.dim, 'center', i === 0 ? 'bold' : '');
  });
  let badgeRows = 0;
  if (engine.newBadges.length > 0) {
    text(ctx, 'BADGES EARNED', W / 2, 210 + lines.length * 34 + 24, 18, COLORS.ember, 'center', 'bold');
    const n = engine.newBadges.length;
    // Two columns past eight badges; 22px rows past sixteen, 20px past twenty, 18px past twenty-two — 17px text stays legible at 18px.
    const twoCol = n > 8;
    badgeRows = twoCol ? Math.ceil(n / 2) : n;
    const rowH = twoCol && n > 22 ? 18 : twoCol && n > 20 ? 20 : twoCol && n > 16 ? 22 : 28;
    engine.newBadges.forEach((id, i) => {
      const badge = BADGES.find((b) => b.id === id);
      if (!badge) return;
      const row = twoCol ? Math.floor(i / 2) : i;
      const y = 210 + lines.length * 34 + 56 + row * rowH;
      if (twoCol) {
        const left = i % 2 === 0;
        text(ctx, `★ ${badge.name} — ${badge.desc}`, W / 2 + (left ? -12 : 12), y, 17, COLORS.gold, left ? 'right' : 'left');
      } else {
        text(ctx, `★ ${badge.name} — ${badge.desc}`, W / 2, y, 17, COLORS.gold, 'center');
      }
    });
  }
  const totalH = 210 + lines.length * 34 + (engine.newBadges.length > 0 ? 60 + badgeRows * (engine.newBadges.length > 22 ? 18 : engine.newBadges.length > 20 ? 20 : engine.newBadges.length > 16 ? 22 : 28) : 0);
  buttons.forEach((b, i) => {
    button(ctx, W / 2 - 300 + i * 210, totalH + 40, 190, 52, b.label, '', { hot: i === 0, action: b.action, size: 18 });
  });
}

function drawLevelDone(ctx, engine) {
  const s = engine.stats;
  const modeName = engine.mode === 'campaign' ? `LEVEL ${engine.levelIndex + 1} — ${engine.round.level.name}` : engine.mode === 'zen' ? 'ZEN ROUND' : engine.mode === 'daily' ? 'DAILY FORGE' : 'BLITZ';
  drawStats(ctx, engine, `${modeName} COMPLETE!`, [
    `Score ${engine.score}`,
    `Words forged ${s.forged} · Best word ${s.bestWord || '—'} (+${s.bestWordScore})`,
    `Theme words ${s.themeWords} · Linked words ${s.links} · Loops ${s.loops} · Doubles ${s.doubles} · Mirrors ${s.mirrors} · Echoes ${s.echoes} · Unisons ${s.unisons} · Twins ${s.twins} · Drys ${s.drys}`,
    `Anagrams ${s.anagrams} · Ladders ${s.ladders} · Nests ${s.nests} · Fuses ${s.fuses} · Stairs ${s.stairs} · Slides ${s.slides} · Peaks ${s.peaks} · Valleys ${s.valleys} · Waves ${s.waves} · Weaves ${s.weaves} · Duets ${s.duets} · Misses ${s.misses}`,
    `Longest link chain ×${s.maxChainCombo}`,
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
    `Words forged ${s.forged} of ${goal === Infinity ? '∞' : goal} · Best word ${s.bestWord || '—'} (+${s.bestWordScore})`,
    `Theme words ${s.themeWords} · Linked words ${s.links} · Loops ${s.loops} · Doubles ${s.doubles} · Mirrors ${s.mirrors} · Echoes ${s.echoes} · Unisons ${s.unisons} · Twins ${s.twins} · Drys ${s.drys}`,
    `Anagrams ${s.anagrams} · Ladders ${s.ladders} · Nests ${s.nests} · Fuses ${s.fuses} · Stairs ${s.stairs} · Slides ${s.slides} · Peaks ${s.peaks} · Valleys ${s.valleys} · Waves ${s.waves} · Weaves ${s.weaves} · Duets ${s.duets} · Misses ${s.misses}`,
    `Longest link chain ×${s.maxChainCombo}`,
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

// ---- Top-level draw ----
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

/** What did the player click? A button action, a rack tile, a word tile, or ''. */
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
