// The intrinsic (no-earlier-word) word-shape detectors, shared by engine.js
// and render.js so the two can never drift apart. Pure functions of the
// word (uppercase); no round state. (Dossier lever: engine.js duplicated
// them as inline IIFEs and render.js as top-level copies.)
export function isDoubleWord(word) {
  return /(.)\1/.test(word);
}

export function isMirrorWord(word) {
  return word === word.split('').reverse().join('');
}

export function isStairWord(word) {
  return word === [...word].sort().join('');
}

export function isSlideWord(word) {
  return word === [...word].sort().reverse().join('');
}

// PEAK/VALLEY share one scan: a single interior extremum (a max for
// PEAK, a min for VALLEY), approached and left monotonically, with a
// strict step on both sides. (Dossier lever: the two near-identical
// loops.)
function extremum(word, high) {
  if (word.length < 3) return false;
  const letters = [...word];
  const codes = letters.map((c) => c.charCodeAt(0));
  const ext = high ? Math.max(...codes) : Math.min(...codes);
  const p = codes.findIndex((c) => c === ext);
  if (p === 0 || p === letters.length - 1) return false;
  const up = high ? 1 : -1;
  for (let i = 1; i <= p; i += 1) if (Math.sign(codes[i] - codes[i - 1]) === -up) return false;
  for (let i = p + 1; i < letters.length; i += 1) if (Math.sign(codes[i] - codes[i - 1]) === up) return false;
  const toward = codes.slice(1, p + 1).some((c, i) => Math.sign(c - codes[i]) === up);
  const away = codes.slice(p + 1).some((c, i) => Math.sign(c - codes[p + i]) === -up);
  return toward && away;
}

// PEAK — the letters rise to a high point, then fall (BOOK, MOON, APPLE,
// COOKIE). VALLEY — the letters fall to a low point, then rise (CAT, BAG,
// WET, SAW).
export const isPeakWord = (w) => extremum(w, true);
export const isValleyWord = (w) => extremum(w, false);

export function isWaveWord(word) {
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

export function isWeaveWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const isVowel = (c) => 'AEIOU'.includes(c);
  for (let i = 1; i < letters.length; i += 1) {
    if (isVowel(letters[i]) === isVowel(letters[i - 1])) return false;
  }
  return true;
}

export function isDuetWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const isVowel = (c) => 'AEIOU'.includes(c);
  for (let i = 1; i < letters.length; i += 1) {
    if (isVowel(letters[i]) && isVowel(letters[i - 1]) && letters[i] !== letters[i - 1]) return true;
  }
  return false;
}

export function isUnisonWord(word) {
  return /(AA|EE|II|OO|UU)/.test(word);
}

export function isTwinWord(word) {
  const seen = new Set();
  for (let i = 1; i < word.length; i += 1) if (word[i] === word[i - 1]) seen.add(word[i]);
  return seen.size >= 2;
}

export function isDryWord(word) {
  return ![...word].some((c) => 'AEIOU'.includes(c));
}

export function isQuintetWord(word) {
  return ['A', 'E', 'I', 'O', 'U'].every((v) => word.includes(v));
}

export function isClusterWord(word) {
  return /[^AEIOU]{3,}/.test(word);
}

export function isChoirWord(word) {
  return /[AEIOU]{3,}/.test(word);
}

// Count family — a letter appears exactly three times in the word
// (EERIE, CABANA, TATTOO, FRESHNESS), ×1.5. The first member of a new
// count-based family: not a distance (positional) and not a gap
// (repeat) — a letter ×4+ is NOT a TRIPLE.
export function isTripleWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).some((n) => n === 3);
}

// Count family, second member — at least two DISTINCT letters each appear
// exactly twice in the word (ATHLETE, AVERAGE, CHURCH, CLINIC), ×1.5.
// 407 words on the v64 dict, 0 bare. Def B (exactly twice) — validated
// against the known counts first. A letter ×4+ does NOT count (SUCCESSES
// is a TWO-PAIR via C and E, not its four S's). 180/407 are also DOUBLE.
export function isTwoPairWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).filter((n) => n === 2).length >= 2;
}

// Count family, third member — at least three DISTINCT letters each appear
// exactly twice in the word (OPINION, PREPARE, PRESSURE, PROFESSOR), ×1.5.
// 43 words on the v64 dict, 0 bare; every THREE-PAIR is also a TWO-PAIR
// (43/43, by definition); also DOUBLE 19/43, also TWIN 5/43, also TRIPLE
// 0/43. A letter ×4+ does NOT count.
export function isThreePairWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).filter((n) => n === 2).length >= 3;
}

export function isBookendWord(word) {
  return word.length >= 3 && word[0] === word[word.length - 1];
}

export function isTailWord(word) {
  return word.length >= 3 && /(.)\1$/.test(word);
}

// Repeat family — a letter repeats with exactly N letters between it,
// all N between letters differing from the repeated one: SANDWICH 1 /
// BRIDGE 2 / TRIO 3 / QUAD 4 / PENTA 5 / GAP6 6 / GAP7 7 — the seven ways
// a letter can repeat across a gap, all paying. (Dossier lever: six
// near-identical loops share one.)
function repeatGap(word, gap) {
  if (word.length < gap + 2) return false;
  for (let i = gap + 1; i < word.length; i += 1) {
    if (word[i] !== word[i - gap - 1]) continue;
    let clean = true;
    for (let j = 1; j <= gap; j += 1) if (word[i - j] === word[i - gap - 1]) clean = false;
    if (clean) return true;
  }
  return false;
}
export const isSandwichWord = (w) => repeatGap(w, 1);
export const isBridgeWord = (w) => repeatGap(w, 2);
export const isTrioWord = (w) => repeatGap(w, 3);
export const isQuadWord = (w) => repeatGap(w, 4);
export const isPentaWord = (w) => repeatGap(w, 5);
export const isGapSixWord = (w) => repeatGap(w, 6);
export const isGapSevenWord = (w) => repeatGap(w, 7);

// Positional family — first and last letters exactly N apart, no A/Z wrap:
// BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 /
// BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 /
// BAKER 13 / FORTNIGHT 14 / QUARTER 15 / SWEET 16 / SEVENTEEN 17 /
// EIGHTEEN 18 / NINETEEN 19 / TWENTY 20 / TWENTYONE 21 / TWENTYTWO 22 /
// TWENTYTHREE 23 / TWENTYFOUR 24 — the twenty-five ways a word's ends can relate, all paying.
// (Dossier lever: twenty near-identical one-liners share one; member examples
// live in the README and the play-test, not here.)
function posDiff(word, n) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === n;
}
export const isEdgeWord = (w) => posDiff(w, 1);
export const isGapWord = (w) => posDiff(w, 2);
export const isSpanWord = (w) => posDiff(w, 3);
export const isLeapWord = (w) => posDiff(w, 4);
export const isVaultWord = (w) => posDiff(w, 5);
export const isStrideWord = (w) => posDiff(w, 6);
export const isBoundWord = (w) => posDiff(w, 7);
export const isReachWord = (w) => posDiff(w, 8);
export const isStretchWord = (w) => posDiff(w, 9);
export const isDecadeWord = (w) => posDiff(w, 10);
export const isElevenWord = (w) => posDiff(w, 11);
export const isDozenWord = (w) => posDiff(w, 12);
export const isBakerWord = (w) => posDiff(w, 13);
export const isFortnightWord = (w) => posDiff(w, 14);
export const isQuarterWord = (w) => posDiff(w, 15);
export const isSweetWord = (w) => posDiff(w, 16);
export const isSeventeenWord = (w) => posDiff(w, 17);
export const isEighteenWord = (w) => posDiff(w, 18);
export const isNineteenWord = (w) => posDiff(w, 19);
export const isTwentyWord = (w) => posDiff(w, 20);
export const isTwentyoneWord = (w) => posDiff(w, 21);
export const isTwentytwoWord = (w) => posDiff(w, 22);
export const isTwentythreeWord = (w) => posDiff(w, 23);
export const isTwentyfourWord = (w) => posDiff(w, 24);



// STUMBLE/DIP share one scan: exactly one wrong step (a descent for
// STUMBLE, an ascent for DIP) with a strict step the other way on both
// sides of it. (Dossier lever: the two near-identical loops.)
function oneWrongStep(word, wrong) {
  if (word.length < 3) return false;
  const letters = [...word];
  let bad = -1;
  for (let i = 0; i + 1 < letters.length; i += 1) {
    const d = Math.sign(letters[i + 1].charCodeAt(0) - letters[i].charCodeAt(0));
    if (d === wrong) {
      if (bad !== -1) return false;
      bad = i;
    }
  }
  if (bad === -1) return false;
  let before = false;
  for (let i = 0; i < bad; i += 1) if (Math.sign(letters[i + 1].charCodeAt(0) - letters[i].charCodeAt(0)) === -wrong) before = true;
  let after = false;
  for (let i = bad + 1; i + 1 < letters.length; i += 1) if (Math.sign(letters[i + 1].charCodeAt(0) - letters[i].charCodeAt(0)) === -wrong) after = true;
  return before && after;
}

// STUMBLE — the letters climb, dip once, then climb again (BLACK, BLADE,
// BLOCK). Pairs with STAIR as the climb with one wrong step.
// DIP — the letters fall, step up once, then fall again (CAVE, PLANE,
// WRITE). Pairs with STUMBLE as the fall with one wrong step.
export const isStumbleWord = (w) => oneWrongStep(w, -1);
export const isDipWord = (w) => oneWrongStep(w, 1);






// Shared slope scan for the multi-change slope detectors: [first
// direction, direction-change count], or null on a flat step.
function slopeScan(word) {
  const letters = [...word];
  let prevDir = 0;
  let firstDir = 0;
  let changes = 0;
  for (let i = 1; i < letters.length; i += 1) {
    const d = Math.sign(letters[i].charCodeAt(0) - letters[i - 1].charCodeAt(0));
    if (d === 0) return null;
    if (firstDir === 0) firstDir = d;
    else if (d !== prevDir) changes += 1;
    prevDir = d;
  }
  return [firstDir, changes];
}




// RAVINE — letters fall, rise, fall, rise, then fall again: exactly four
// direction changes, the first a descent, no flat step. The fall-first twin of RANGE.
export function isRavineWord(word) {
  if (word.length < 6) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 4;
}

// RANGE — letters rise, fall, rise, fall, then rise again: exactly four
// direction changes, the first an ascent, no flat step. The rise-first twin of RAVINE.
export function isRangeWord(word) {
  if (word.length < 6) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 4;
}

// TROUGH/CREST — exactly three direction changes, no flat step: TROUGH
// falls first, CREST rises first. The three-change pair.
export function isCrestWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 3;
}

export function isTroughWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 3;
}

// DALE — letters rise, fall, then rise again: exactly two direction
// changes, the first an ascent, no flat step (ABSENT, ACTOR, ADAPT,
// ADMIT). The slope family: STAIR/SLIDE (none), PEAK/VALLEY (one),
// DALE/KNOLL (two), TROUGH/CREST (three), RAVINE/RANGE (four), ZIGZAG
// (five), WAVE (a change at every step). A doubled letter is a flat step,
// so a DALE can never be a DOUBLE, a TWIN, a TAIL, a UNISON, a MIRROR or
// a THREE-PAIR; two changes is none of the other slope shapes.
export function isDaleWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 2;
}

// KNOLL — letters fall, rise, then fall again: exactly two direction
// changes, the first a descent, no flat step (FALSE, FABLE, PESTO,
// CABLE). The fall-first twin of DALE, completing the two-change pair;
// the length-5 floor keeps it disjoint from WAVE, same as DALE.
export function isKnollWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 2;
}

// ZIGZAG — letters change direction exactly five times, the first a rise,
// no flat step (ATHLETE, BICYCLE, CHAMPION). The five-change member of
// the slope family, the rise-first near-WAVE: a length-8 or -9 ZIGZAG is
// never a WAVE (five changes among six or seven steps leaves at least one
// non-changing step), but the 44 length-7 ZIGZAGs ARE also WAVE words —
// five changes is a change at every step of a 7-letter word. The overlap
// (44 of 115, 38.3%) matches the family's precedent (TROUGH 36.5%,
// CREST 33.9%, RAVINE 38.2%, RANGE 29.9% of WAVE words); the 71 non-WAVE
// ZIGZAGs are the mechanic's own. It never meets DALE or KNOLL (five
// changes is none of the two-change shapes), or any other slope shape.
export function isZigzagWord(word) {
  if (word.length < 7) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 5;
}

// SLALOM — letters change direction exactly five times, the first a fall,
// no flat step (BALANCE, CAPITAL, DAUGHTER, GENERAL). The fall-first twin
// of ZIGZAG, completing the five-change pair the way DALE/KNOLL completed
// the two-change pair, TROUGH/CREST the three-change pair and RAVINE/RANGE
// the four-change pair. Same shape as ZIGZAG's overlap: the 44 length-7
// SLALOMs ARE also WAVE words (five changes is a change at every step of a
// 7-letter word); the length-8/9 SLALOMs are never WAVEs. It never meets
// DALE, KNOLL or ZIGZAG (five changes is none of the two-change shapes,
// and the first direction differs from ZIGZAG), or any other slope shape.
export function isSlalomWord(word) {
  if (word.length < 7) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 5;
}

// SWITCHBACK — letters change direction exactly six times, the first a
// fall, no flat step (LANGUAGE, NEGATIVE, TELESCOPE, ULTIMATE). The
// six-change member of the slope family, the fall-first slope word that
// winds down the mountain the way a switchback road does — the next member
// after the five-change pair, parallel to how SLALOM followed ZIGZAG.
// Same shape as SLALOM's overlap: the 19 length-8 SWITCHBACKs ARE also
// WAVE words (six changes is a change at every step of an 8-letter word);
// the length-9 SWITCHBACKs are never WAVEs. It never meets DALE, KNOLL,
// ZIGZAG or SLALOM (six changes is none of the two- or five-change
// shapes), or any other slope shape. The length-8 floor keeps it disjoint
// from the shorter slope shapes, same as SLALOM's length-7 floor.
export function isSwitchbackWord(word) {
  if (word.length < 8) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 6;
}

// AURORA — starts AND ends with a vowel (ABLE, ABOVE, AEROSPACE,
// AUSTRALIA, ATTITUDE). The vowel-ends mechanic: the first mechanic about
// vowel POSITION, not vowel count (QUINTET counts all five vowels, CHOIR
// counts three or more). It is not a slope word — no flat-step or
// change-count condition — so it meets slope shapes freely: 40 of its
// 218 words are WAVEs, 85 are CRESTs, 23 are ZIGZAGs, 1 is a SWITCHBACK
// (ULTIMATE). It never meets DRY (a vowel-ends word has at least two
// vowels), EDGE, GAP, SPAN, VAULT, TROUGH, BOUND, STRETCH, ELEVEN, DOZEN,
// BAKER, QUARTER, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTYONE, TWENTYTWO,
// TWENTYTHREE, TWENTYFOUR or SLALOM (engine-counted on the v71 dict; the
// v71 probe and census). AURORA itself is a vowel-ends word, and level 39's master.
export function isAuroraWord(word) {
  return /^[AEIOU]/.test(word) && /[AEIOU]$/.test(word);
}

// ARIA — more vowels than consonants (AERIE, AUREOLE, AEROSOL). The vowel-
// BALANCE mechanic: AURORA is about vowel position, ARIA about vowel share.
// It meets 56 of the 63 other mechanics and never meets TWIN, DRY, TWENTY,
// TWENTYTWO, TWENTYTHREE, TWENTYFOUR or SLALOM (engine-counted on the v72
// dict; the v72 probe and census). ARIA itself is a vowel-heavy word
// (3 vowels, 1 consonant).
export function isAriaWord(word) {
  let v = 0;
  for (const ch of word) if ('AEIOU'.includes(ch)) v++;
  return v * 2 > word.length;
}

// ING — the word ends in -ING (GUIDING, GLIDING, GROWING). The SUFFIX
// mechanic: the first suffix family member (the -ING ending is the most
// common English verb ending, and -ING words are the game's action words).
// It meets 35 of the 64 other mechanics and never meets MIRROR, STAIR,
// SLIDE, VALLEY, WEAVE, TWIN, DRY, QUINTET, TAIL, STUMBLE, GAP6, TROUGH,
// RANGE, REACH, DECADE, FORTNIGHT, QUARTER, SEVENTEEN, EIGHTEEN, NINETEEN,
// TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, SLALOM,
// AURORA or ARIA (engine-counted on the v73 dict; the v73 probe and census).
// GUIDING itself ends in -ING (and is a DUET, BOOKEND, SANDWICH, PENTA,
// CREST and TWO-PAIR word).
export function isIngWord(word) {
  return word.length >= 4 && word.endsWith('ING');
}

// The intrinsic (no-earlier-word) mechanic tags, in display order, shared by
// the preview line and the chain panel so the two can never drift apart.
// ASCENT — three alphabet-consecutive letters in a row (DEF in DEFEND,
// STU in STUDENT, RST in BURST). A local alphabet run, not a whole-word
// climb: only FIRST and DEFT of the 26 are STAIR words. It meets 39 of
// the other 64 mechanics (engine-counted on the v74 dict).
export function isAscentWord(word) {
  for (let i = 0; i + 2 < word.length; i++) if (word.charCodeAt(i + 1) === word.charCodeAt(i) + 1 && word.charCodeAt(i + 2) === word.charCodeAt(i) + 2) return true;
  return false;
}

// ER — ends in -ER (HER, PER are the only 3-letter ER words). 306 words,
// 0 bare, meets 44 of the other 66 mechanics (engine-counted on the v74
// dict); the richest suffix candidate: the top LINKs are the palindromes
// REDIVIDER 4602, REVIVER 3598, REPAPER 3045.
export function isErWord(word) {
  return word.endsWith('ER');
}

export const TAGFNS = [[isDoubleWord, 'DOUBLE'], [isMirrorWord, 'MIRROR'], [isStairWord, 'STAIR'], [isSlideWord, 'SLIDE'], [isPeakWord, 'PEAK'], [isValleyWord, 'VALLEY'], [isWaveWord, 'WAVE'], [isWeaveWord, 'WEAVE'], [isDuetWord, 'DUET'], [isUnisonWord, 'UNISON'], [isTwinWord, 'TWIN'], [isDryWord, 'DRY'], [isQuintetWord, 'QUINTET'], [isClusterWord, 'CLUSTER'], [isChoirWord, 'CHOIR'], [isBookendWord, 'BOOKEND'], [isTailWord, 'TAIL'], [isSandwichWord, 'SANDWICH'], [isEdgeWord, 'EDGE'], [isGapWord, 'GAP'], [isBridgeWord, 'BRIDGE'], [isTrioWord, 'TRIO'], [isStumbleWord, 'STUMBLE'], [isDipWord, 'DIP'], [isQuadWord, 'QUAD'], [isPentaWord, 'PENTA'], [isGapSixWord, 'GAP6'], [isGapSevenWord, 'GAP7'], [isSpanWord, 'SPAN'], [isLeapWord, 'LEAP'], [isVaultWord, 'VAULT'], [isTroughWord, 'TROUGH'], [isCrestWord, 'CREST'], [isRavineWord, 'RAVINE'], [isRangeWord, 'RANGE'], [isStrideWord, 'STRIDE'], [isBoundWord, 'BOUND'], [isReachWord, 'REACH'], [isStretchWord, 'STRETCH'], [isDecadeWord, 'DECADE'], [isElevenWord, 'ELEVEN'], [isDozenWord, 'DOZEN'], [isBakerWord, 'BAKER'], [isFortnightWord, 'FORTNIGHT'], [isQuarterWord, 'QUARTER'], [isSweetWord, 'SWEET'], [isSeventeenWord, 'SEVENTEEN'], [isEighteenWord, 'EIGHTEEN'], [isNineteenWord, 'NINETEEN'], [isTwentyWord, 'TWENTY'], [isTwentyoneWord, 'TWENTYONE'], [isTwentytwoWord, 'TWENTYTWO'], [isTwentythreeWord, 'TWENTYTHREE'], [isTwentyfourWord, 'TWENTYFOUR'], [isTripleWord, 'TRIPLE'], [isTwoPairWord, 'TWO-PAIR'], [isThreePairWord, 'THREE-PAIR'], [isDaleWord, 'DALE'], [isKnollWord, 'KNOLL'], [isZigzagWord, 'ZIGZAG'], [isSlalomWord, 'SLALOM'], [isSwitchbackWord, 'SWITCHBACK'], [isAuroraWord, 'AURORA'], [isAriaWord, 'ARIA'], [isIngWord, 'ING'], [isAscentWord, 'ASCENT'], [isErWord, 'ER']];
export function intrinsicTags(word) {
  const tags = [];
  for (const [fn, name] of TAGFNS) if (fn(word)) tags.push(name);
  return tags;
}
