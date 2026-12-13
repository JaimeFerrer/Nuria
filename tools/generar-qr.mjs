// Genera el código QR para la notificación impresa.
// Uso: node tools/generar-qr.mjs https://tu-url-de-la-app/
import QRCode from 'qrcode';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const url = process.argv[2];
if (!url) {
  console.error('Uso: node tools/generar-qr.mjs https://tu-url/');
  process.exit(1);
}
const svg = await QRCode.toString(url, { type: 'svg', errorCorrectionLevel: 'M', margin: 1, color: { dark: '#111111', light: '#ffffff' } });
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', 'imprimir');
writeFileSync(join(raiz, 'qr.svg'), svg);
writeFileSync(join(raiz, 'url.js'), `window.URL_APP = ${JSON.stringify(url)};\n`);
console.log('✔ imprimir/qr.svg y imprimir/url.js generados para', url);
