// Cifra tus entradas para que SOLO se puedan descargar tras abrir el maletín.
//
// Uso:
//   node tools/cifrar-entradas.mjs INOCENCIA ruta/entrada1.pdf [ruta/entrada2.pdf ...]
//
// Genera web/entradas/manifest.json y un .json cifrado por cada archivo.
// Los PDF originales NO se copian a la web (ni deben subirse al repositorio).
import { webcrypto as crypto } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { basename, extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizar } from './normalizar.mjs';

const [clave, ...archivos] = process.argv.slice(2);
if (!clave || !archivos.length) {
  console.error('Uso: node tools/cifrar-entradas.mjs CLAVE archivo1.pdf [archivo2.pdf ...]');
  process.exit(1);
}

const TIPOS = { '.pdf': 'application/pdf', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.pkpass': 'application/vnd.apple.pkpass' };
const ITERACIONES = 250000;
const destino = join(dirname(fileURLToPath(import.meta.url)), '..', 'web', 'entradas');
mkdirSync(destino, { recursive: true });
for (const f of readdirSync(destino)) if (f.endsWith('.json')) unlinkSync(join(destino, f));

const b64 = (buf) => Buffer.from(buf).toString('base64');
const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalizar(clave)), 'PBKDF2', false, ['deriveKey']);

const manifest = { archivos: [] };
let n = 0;
for (const ruta of archivos) {
  n++;
  const datos = readFileSync(ruta);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERACIONES, hash: 'SHA-256' },
    material, { name: 'AES-GCM', length: 256 }, false, ['encrypt']
  );
  const cifrado = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, datos);
  const ext = extname(ruta).toLowerCase();
  const nombreArchivo = `entrada-${n}.json`;
  writeFileSync(join(destino, nombreArchivo), JSON.stringify({
    v: 1, iteraciones: ITERACIONES, salt: b64(salt), iv: b64(iv), datos: b64(cifrado),
    nombre: basename(ruta), tipo: TIPOS[ext] || 'application/octet-stream',
  }));
  manifest.archivos.push({ archivo: nombreArchivo, etiqueta: archivos.length > 1 ? `entrada ${n}` : 'las entradas' });
  console.log(`✔ ${ruta} -> web/entradas/${nombreArchivo}`);
}
writeFileSync(join(destino, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('✔ web/entradas/manifest.json');
console.log(`\nLa clave usada es "${normalizar(clave)}". Debe coincidir con la respuesta de la prueba 10.`);
