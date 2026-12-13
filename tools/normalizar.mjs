// Misma normalización que usa la app (web/js/app.js): mayúsculas, sin tildes, solo letras y números.
export function normalizar(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

export const SAL = 'maletin|';
