// SOZIALVERSICHERUNG-CHALLENGE – Startdatei
// Entpackt die komprimierte App (app.br) und startet sie. Start: npm start
import { readFileSync, writeFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

const app = brotliDecompressSync(readFileSync(new URL('./app.br', import.meta.url)));
writeFileSync(new URL('./app.mjs', import.meta.url), app);
await import('./app.mjs');
