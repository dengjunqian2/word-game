// Fast dossier-text measurement: run main.ts into a scratch out dir and
// report Buffer.byteLength(dossier.text) + sha256 of dossier.json.
// Usage: node devtools/measure-dossier-v78.mjs <tag>
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import crypto from 'node:crypto';
const tag = process.argv[2] || 'run';
const out = `devtools/out-${tag}`;
fs.rmSync(out, { recursive: true, force: true });
execSync(`MAKEFUN_OUTPUT_DIR=${out} node main.ts`, { stdio: 'pipe' });
const bytes = fs.readFileSync(`${out}/dossier.json`);
const d = JSON.parse(bytes);
console.log(tag, 'dossier text bytes:', Buffer.byteLength(d.text), '| headroom:', 163840 - Buffer.byteLength(d.text), '| dossier.json sha256:', crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 16) + '…');
