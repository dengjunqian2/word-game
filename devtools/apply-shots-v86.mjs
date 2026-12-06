// v86: shots.js — Grand Forge index 331 -> 334 (level 332 -> 335).
// Run from the version dir: node devtools/apply-shots-v86.mjs
import fs from 'node:fs';
const path = './game/src/shots.js';
let src = fs.readFileSync(path, 'utf8');
if (!src.includes("startRound(engine, 'campaign', 331);  // Grand Forge, level 332")) {
  console.error('GRAND FORGE STAGE NOT FOUND'); process.exit(1);
}
src = src.replace("startRound(engine, 'campaign', 331);  // Grand Forge, level 332", "startRound(engine, 'campaign', 334);  // Grand Forge, level 335");
fs.writeFileSync(path, src);
const fresh = await import('../game/src/shots.js?v86shots');
console.log('shots module loads OK');
console.log('SHOTS v86: PASS');
