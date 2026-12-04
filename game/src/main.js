// LEXIFORGE wiring: the frame loop, keyboard and mouse input, and the
// screen-to-screen actions. Rendering lives in render.js, rules in engine.js.
import { BADGES, LEVELS } from './config.js';
import { DICTIONARY } from './letters.js';
import { makeAudio } from './audio.js';
import {
  SCREEN_CAMPAIGN_DONE, SCREEN_HOWTO, SCREEN_LEVELS, SCREEN_LEVEL_DONE,
  SCREEN_PAUSE, SCREEN_PLAY, SCREEN_ROUND_OVER, SCREEN_TITLE,
  currentWord, dailyInfo, forgeWord, makeEngine, pickTile,
  redrawTiles, shuffleRack, startRound, tick, toLevels, toTitle, unpickLast,
  useHint,
} from './engine.js';
import { makeInput } from './input.js';
import { clickAction, draw } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 7);
const shot = params.get('shot');

const engine = makeEngine(seed);
const input = makeInput(canvas);
const audio = makeAudio();
// Test hook: the play-test reads the rack, anchor, content counts and
// engine functions through this handle.
window.__lexiforge = { engine, LEVELS, BADGES, DICTIONARY, startRound, forgeWord, dailyInfo };

let lastStatus = '';
function announce(text) {
  if (text && text !== lastStatus) {
    status.textContent = text;
    lastStatus = text;
  }
}

// A screenshot scene freezes the game in a staged state: render only.
if (shot) {
  const staged = stageShot(shot, engine);
  engine.screen = staged.screen;
  draw(ctx, engine);
  announce('LEXIFORGE screenshot scene ' + shot);
} else {
  let last = performance.now();
  let lastMessage = '';
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (engine.screen === SCREEN_PLAY) {
      const res = tick(engine, dt);
      if (res.tickSecond) audio.tick();
    }
    handleKeys();
    handleClicks();
    draw(ctx, engine);
    const msg = engine.screen === SCREEN_PLAY && engine.round
      ? `Score ${engine.score}. Anchor ${engine.round.anchor}. Word ${currentWord(engine) || '(empty)'}. ${engine.message}`
      : engine.screen;
    if (msg !== lastMessage) { announce(msg); lastMessage = msg; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function handleKeys() {
  const pressed = input.pressed;
  if (pressed.length === 0) return;
  audio.unlock();
  const screen = engine.screen;

  const take = (key) => {
    const i = pressed.indexOf(key);
    if (i < 0) return false;
    pressed.splice(i, 1);
    return true;
  };

  if (take('Ctrl+M')) {
    engine.muted = audio.toggleMute();
    return;
  }

  if (screen === SCREEN_TITLE) {
    if (take('ArrowUp')) { engine.titleChoice = (engine.titleChoice + 4) % 5; audio.click(); }
    if (take('ArrowDown')) { engine.titleChoice = (engine.titleChoice + 1) % 5; audio.click(); }
    if (take('Enter')) doTitleChoice();
    return;
  }
  if (screen === SCREEN_HOWTO) {
    if (take('Escape') || take('Enter')) { engine.screen = SCREEN_TITLE; audio.click(); }
    return;
  }
  if (screen === SCREEN_LEVELS) {
    if (take('Escape')) { engine.screen = SCREEN_TITLE; audio.click(); }
    if (take('ArrowLeft')) { engine.levelChoice = Math.max(0, engine.levelChoice - 1); audio.click(); }
    if (take('ArrowRight')) { engine.levelChoice = Math.min(LEVELS.length - 1, engine.levelChoice + 1); audio.click(); }
    if (take('ArrowUp')) { engine.levelChoice = Math.max(0, engine.levelChoice - 10); audio.click(); }
    if (take('ArrowDown')) { engine.levelChoice = Math.min(LEVELS.length - 1, engine.levelChoice + 10); audio.click(); }
    if (take('Enter')) openLevel(engine.levelChoice);
    return;
  }
  if (screen === SCREEN_PAUSE) {
    if (take('Escape') || take('Enter')) { engine.screen = SCREEN_PLAY; audio.click(); }
    return;
  }
  if (screen === SCREEN_LEVEL_DONE || screen === SCREEN_ROUND_OVER || screen === SCREEN_CAMPAIGN_DONE) {
    if (take('Enter') || take('R')) doEndScreenKey();
    if (take('Escape')) toTitle(engine);
    return;
  }
  if (screen !== SCREEN_PLAY) return;

  // In play: letters build the word, Enter forges, Backspace undoes.
  // Command keys are Ctrl+letter so they never steal a typed letter.
  // The queue keeps every press, so a word with a repeated letter
  // (LEVEL, TENT, EVERGREEN) survives fast typing.
  for (let i = 0; i < pressed.length; i += 1) {
    const key = pressed[i];
    if (/^[A-Z]$/.test(key)) {
      const round = engine.round;
      const idx = round.rack.findIndex((t, j) => !t.used && t.letter === key && !round.word.includes(j));
      if (idx >= 0 && pickTile(engine, idx)) audio.tile();
      pressed.splice(i, 1);
      i -= 1;
    }
  }
  if (take('Enter')) {
    const len = currentWord(engine).length;
    const res = forgeWord(engine);
    if (res.ok) { audio.forge(len); if (res.master) audio.win(); }
    else audio.error();
  }
  if (take('Backspace')) { if (unpickLast(engine)) audio.back(); }
  if (take('Escape')) { engine.screen = SCREEN_PAUSE; audio.click(); }
  if (take('Ctrl+S')) { shuffleRack(engine); audio.click(); }
  if (take('Ctrl+N')) { const r = redrawTiles(engine); if (r.ok) audio.click(); else audio.error(); }
  if (take('Ctrl+H')) { const r = useHint(engine); if (r.ok) audio.click(); else audio.error(); }
}

function handleClicks() {
  if (!input.consumeClick()) return;
  audio.unlock();
  const action = clickAction(engine, input.clickX, input.clickY);
  if (!action) return;
  audio.click();
  const screen = engine.screen;

  if (action === 'menu-campaign') { toLevels(engine); return; }
  if (action === 'menu-blitz') { startRound(engine, 'blitz', 0); return; }
  if (action === 'menu-zen') { startRound(engine, 'zen', 0); return; }
  if (action === 'menu-daily') { startRound(engine, 'daily', -1); return; }
  if (action === 'menu-howto') { engine.screen = SCREEN_HOWTO; return; }
  if (action === 'howto-back' || action === 'levels-back') { engine.screen = SCREEN_TITLE; return; }
  if (action.startsWith('level-')) { openLevel(Number(action.slice(6))); return; }
  if (action === 'to-title') { toTitle(engine); return; }
  if (action === 'to-levels') { toLevels(engine); return; }
  if (action === 'resume') { engine.screen = SCREEN_PLAY; return; }
  if (action === 'toggle-mute') { engine.muted = audio.toggleMute(); return; }
  if (action === 'clear-word') { const r = engine.round; if (r) { while (r.word.length > 0) unpickLast(engine); } return; }
  if (action === 'replay') { replayRound(); return; }
  if (action === 'next-level') { startRound(engine, 'campaign', Math.min(LEVELS.length - 1, engine.levelIndex + 1)); return; }

  if (screen === SCREEN_PLAY) {
    if (action === 'forge') {
      const len = currentWord(engine).length;
      const res = forgeWord(engine);
      if (res.ok) { audio.forge(len); if (res.master) audio.win(); }
      else audio.error();
    } else if (action === 'shuffle') shuffleRack(engine);
    else if (action === 'redraw') { const r = redrawTiles(engine); if (!r.ok) audio.error(); }
    else if (action === 'hint') { const r = useHint(engine); if (!r.ok) audio.error(); }
    else if (action === 'unpick') unpickLast(engine);
    else if (action.startsWith('rack-')) pickTile(engine, Number(action.slice(5)));
  }
}

function doTitleChoice() {
  const choice = engine.titleChoice;
  audio.click();
  if (choice === 0) toLevels(engine);
  else if (choice === 1) startRound(engine, 'blitz', 0);
  else if (choice === 2) startRound(engine, 'zen', 0);
  else if (choice === 3) startRound(engine, 'daily', -1);
  else engine.screen = SCREEN_HOWTO;
}

function openLevel(i) {
  if (i + 1 > engine.save.unlocked) { audio.error(); engine.message = 'Locked — finish the level before it'; return; }
  startRound(engine, 'campaign', i);
}

function replayRound() {
  const mode = engine.mode;
  const level = engine.levelIndex;
  startRound(engine, mode, level);
}

function doEndScreenKey() {
  if (engine.screen === SCREEN_LEVEL_DONE && engine.mode === 'campaign' && engine.levelIndex < LEVELS.length - 1) {
    startRound(engine, 'campaign', engine.levelIndex + 1);
  } else {
    replayRound();
  }
}
