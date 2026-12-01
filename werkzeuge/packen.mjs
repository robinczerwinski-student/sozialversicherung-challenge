// Packt quelle/ wieder zu app.br zusammen (das ist die Datei, die Render ausführt).
// Aufruf: npm run packen
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { brotliCompressSync, constants } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const QUELLE = join(ROOT, 'quelle');
const MARKER = '/*__BROWSER_DATEIEN__*/';

const typen = JSON.parse(readFileSync(join(QUELLE, 'dateitypen.json'), 'utf8'));
const files = {};
for (const [p, t] of Object.entries(typen)) {
  const buf = readFileSync(join(QUELLE, 'public', p));
  files[p] = t === 'b' ? { b: buf.toString('base64') } : { t: buf.toString('utf8') };
}
const rest = readFileSync(join(QUELLE, 'server-und-daten.mjs'), 'utf8');
if (!rest.includes(MARKER)) throw new Error('Platzhalter in server-und-daten.mjs fehlt.');
const app = rest.replace(MARKER, () => JSON.stringify(files));

// Prüfen, ob die Datei gültiges JavaScript ist, bevor app.br überschrieben wird.
const tmp = join(tmpdir(), `svc-check-${process.pid}.mjs`);
writeFileSync(tmp, app);
const check = spawnSync(process.execPath, ['--check', tmp], { encoding: 'utf8' });
rmSync(tmp, { force: true });
if (check.status !== 0) {
  console.error('Fehler im Code, app.br wurde NICHT verändert:\n' + check.stderr);
  process.exit(1);
}

const br = brotliCompressSync(Buffer.from(app, 'utf8'), {
  params: { [constants.BROTLI_PARAM_QUALITY]: 11, [constants.BROTLI_PARAM_SIZE_HINT]: app.length },
});
writeFileSync(join(ROOT, 'app.br'), br);
console.log(`app.br geschrieben (${(br.length / 1024).toFixed(0)} KB). Testen: npm start → http://localhost:3000`);
