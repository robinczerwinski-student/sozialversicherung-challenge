// Entpackt app.br (die Live-Version) in bearbeitbare Dateien unter quelle/.
//   quelle/server-und-daten.mjs  → Server, Spiellogik, FRAGEN und THEMEN (lesbar)
//   quelle/public/...            → Dateien für den Browser (HTML, CSS, JS, Icons)
// Aufruf: npm run entpacken
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const QUELLE = join(ROOT, 'quelle');
const START = 'globalThis.__SVC_FILES = ';
const MARKER = '/*__BROWSER_DATEIEN__*/';

if (existsSync(QUELLE) && !process.argv.includes('--ueberschreiben')) {
  console.error('quelle/ existiert schon. Zum Überschreiben: npm run entpacken -- --ueberschreiben');
  process.exit(1);
}

const app = brotliDecompressSync(readFileSync(join(ROOT, 'app.br'))).toString('utf8');
const s = app.indexOf(START);
const e = app.indexOf('\n\n// server/', s);
if (s < 0 || e < 0) throw new Error('Aufbau von app.br nicht erkannt.');
const literal = app.slice(s + START.length, e).trim().replace(/;$/, '');
const files = new Function(`return (${literal});`)();

rmSync(QUELLE, { recursive: true, force: true });
for (const [p, f] of Object.entries(files)) {
  const out = join(QUELLE, 'public', p);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, f.b != null ? Buffer.from(f.b, 'base64') : f.t);
}
const rest = app.slice(0, s) + START + MARKER + ';' + app.slice(e);
writeFileSync(join(QUELLE, 'server-und-daten.mjs'), rest);
writeFileSync(join(QUELLE, 'dateitypen.json'),
  JSON.stringify(Object.fromEntries(Object.entries(files).map(([p, f]) => [p, f.b != null ? 'b' : 't'])), null, 2) + '\n');
console.log(`Entpackt: ${Object.keys(files).length} Browser-Dateien + server-und-daten.mjs nach quelle/`);
