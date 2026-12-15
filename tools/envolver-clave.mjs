// Permite cambiar la palabra del candado SIN volver a cifrar las entradas.
// Cifra la clave antigua (con la que están cifradas las entradas) usando la
// palabra nueva del candado, y muestra el bloque para pegar en web/js/config.js.
//
// Uso:  node tools/envolver-clave.mjs CLAVE_ENTRADAS PALABRA_CANDADO
// Ej.:  node tools/envolver-clave.mjs INOCENCIA IGNORANTE
import { webcrypto as crypto } from 'node:crypto';
import { normalizar } from './normalizar.mjs';

const [claveEntradas, palabra] = process.argv.slice(2);
if (!claveEntradas || !palabra) {
  console.error('Uso: node tools/envolver-clave.mjs CLAVE_ENTRADAS PALABRA_CANDADO');
  process.exit(1);
}
const ITERACIONES = 250000;
const b64 = (buf) => Buffer.from(buf).toString('base64');
const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalizar(palabra)), 'PBKDF2', false, ['deriveKey']);
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: ITERACIONES, hash: 'SHA-256' },
  material, { name: 'AES-GCM', length: 256 }, false, ['encrypt']
);
const cifrado = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(normalizar(claveEntradas)));
console.log(JSON.stringify({ iteraciones: ITERACIONES, salt: b64(salt), iv: b64(iv), datos: b64(cifrado), tipo: 'text/plain' }));
