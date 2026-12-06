// Lever 10 (v78): condense detectors.js mechanic-essay comments to 2-line
// definitions. The essays duplicate numbers already recorded in README.md /
// VERIFICATION.md / census logs; the 2-liners keep the definition + examples
// a future builder needs. Code untouched — comment lines only.
// Usage: node devtools/apply-lever10-v78.mjs  (run from the version dir)
import fs from 'node:fs';
const path = 'game/src/detectors.js';
const lines = fs.readFileSync(path, 'utf8').split('\n');
// [firstLine1based, lastLine1based, expectedFirstLinePrefix, replacementLines]
const blocks = [
  [105, 108, '// Count family — a letter appears exactly three times', [
    '// Count family — one letter appears exactly three times (EERIE, CABANA,',
    '// TATTOO); a letter ×4+ is NOT a TRIPLE.',
  ]],
  [115, 119, '// Count family, second member', [
    '// Count family — at least two DISTINCT letters each appear exactly twice',
    '// (ATHLETE, AVERAGE, CHURCH, CLINIC); a letter ×4+ does NOT count.',
  ]],
  [126, 130, '// Count family, third member', [
    '// Count family — at least three DISTINCT letters each appear exactly twice',
    '// (OPINION, PREPARE, PRESSURE, PROFESSOR); every THREE-PAIR is a TWO-PAIR.',
  ]],
  [228, 231, '// STUMBLE — the letters climb', [
    '// STUMBLE — letters climb, dip once, then climb again (BLACK, BLADE, BLOCK).',
    '// DIP — letters fall, step up once, then fall again (CAVE, PLANE, WRITE).',
  ]],
  [290, 296, '// DALE — letters rise, fall, then rise again', [
    '// DALE — exactly two direction changes, first an ascent, no flat step',
    '// (ABSENT, ACTOR, ADAPT, ADMIT); the two-change rise-first slope word.',
  ]],
  [303, 306, '// KNOLL — letters fall, rise, then fall again', [
    '// KNOLL — exactly two direction changes, first a descent, no flat step',
    '// (FALSE, FABLE, PESTO, CABLE); the fall-first twin of DALE.',
  ]],
  [313, 322, '// ZIGZAG — letters change direction exactly five times', [
    '// ZIGZAG — exactly five direction changes, first a rise, no flat step',
    '// (ATHLETE, BICYCLE, CHAMPION); the five-change rise-first slope word.',
  ]],
  [329, 337, '// SLALOM — letters change direction exactly five times', [
    '// SLALOM — exactly five direction changes, first a fall, no flat step',
    '// (BALANCE, CAPITAL, DAUGHTER, GENERAL); the fall-first twin of ZIGZAG.',
  ]],
  [344, 354, '// SWITCHBACK — letters change direction exactly six times', [
    '// SWITCHBACK — exactly six direction changes, first a fall, no flat step',
    '// (LANGUAGE, NEGATIVE, TELESCOPE, ULTIMATE); the six-change slope word.',
  ]],
  [361, 371, '// AURORA — starts AND ends with a vowel', [
    '// AURORA — starts AND ends with a vowel (ABLE, ABOVE, AEROSPACE,',
    '// AUSTRALIA, ATTITUDE); the vowel-ends mechanic.',
  ]],
  [376, 381, '// ARIA — more vowels than consonants', [
    '// ARIA — more vowels than consonants (AERIE, AUREOLE, AEROSOL);',
    '// the vowel-share mechanic (AURORA is vowel position).',
  ]],
  [388, 397, '// ING — the word ends in -ING', [
    '// ING — the word ends in -ING (GUIDING, GLIDING, GROWING); the first',
    '// suffix-family member (×1.5).',
  ]],
  [404, 407, '// ASCENT — three alphabet-consecutive letters', [
    '// ASCENT — three alphabet-consecutive letters in a row (DEF in DEFEND,',
    '// STU in STUDENT, RST in BURST); a local alphabet run.',
  ]],
  [413, 416, '// ER — ends in -ER', [
    '// ER — ends in -ER (HER, PER are the only 3-letter ER words); the',
    '// richest suffix candidate (top LINK REDIVIDER 4602).',
  ]],
  [421, 427, '// ED — ends in -ED', [
    '// ED — ends in -ED (RED, BED are the only 3-letter ED words); 57 words,',
    '// 0 bare; never meets ING or ER (a word cannot end in both).',
  ]],
  [432, 438, '// LY — ends in -LY', [
    '// LY — ends in -LY (FLY, JULY are the only 3-letter LY words); 41 words,',
    '// 0 bare; never meets ING, ER or ED; no all-LINK LY alley exists.',
  ]],
];
// Apply bottom-up so earlier line numbers stay valid.
const sorted = [...blocks].sort((a, b) => b[0] - a[0]);
let saved = 0;
for (const [first, last, prefix, repl] of sorted) {
  const old = lines.slice(first - 1, last);
  if (!old[0].startsWith(prefix)) {
    console.error(`MISMATCH at lines ${first}-${last}: got "${old[0]}" want prefix "${prefix}"`);
    process.exit(1);
  }
  if (old.some((l) => !l.startsWith('//'))) {
    console.error(`NON-COMMENT line in block ${first}-${last}`);
    process.exit(1);
  }
  const oldBytes = Buffer.byteLength(old.join('\n'));
  const newBytes = Buffer.byteLength(repl.join('\n'));
  saved += oldBytes - newBytes;
  lines.splice(first - 1, last - first + 1, ...repl);
}
fs.writeFileSync(path, lines.join('\n'));
console.log(`lever 10 applied: ${blocks.length} blocks condensed, saved ${saved} B (comment lines only)`);
