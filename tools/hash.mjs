// Uso: node tools/hash.mjs RESPUESTA [OTRA_RESPUESTA ...]
// Devuelve el hash que hay que poner en web/js/acertijos.js o web/js/config.js
import { createHash } from 'node:crypto';
import { normalizar, SAL } from './normalizar.mjs';

const respuestas = process.argv.slice(2);
if (!respuestas.length) {
  console.error('Uso: node tools/hash.mjs RESPUESTA [OTRA ...]');
  process.exit(1);
}
for (const r of respuestas) {
  const n = normalizar(r);
  const h = createHash('sha256').update(SAL + n).digest('hex');
  console.log(`${r.padEnd(14)} -> ${n.padEnd(12)} ${h}`);
}
