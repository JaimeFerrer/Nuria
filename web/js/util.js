(function () {
  // Crea elementos del DOM: h('div', {class:'x'}, [hijos] | 'texto')
  function h(tag, attrs = {}, hijos = []) {
    const el = document.createElement(tag);
    for (const k in attrs) {
      if (k === 'html') el.innerHTML = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    if (!Array.isArray(hijos)) hijos = [hijos];
    for (const c of hijos) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  function normalizar(texto) {
    return String(texto)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
  }

  const SAL = 'maletin|';

  async function sha256hex(texto) {
    const datos = new TextEncoder().encode(texto);
    const buf = await crypto.subtle.digest('SHA-256', datos);
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  // hash puede ser uno solo o una lista de respuestas válidas
  async function comprobar(respuesta, hash) {
    const n = normalizar(respuesta);
    if (!n) return false;
    const calculado = await sha256hex(SAL + n);
    return Array.isArray(hash) ? hash.includes(calculado) : calculado === hash;
  }

  function b64aBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  // Descifra un archivo generado por tools/cifrar-entradas.mjs
  async function descifrar(paquete, clave) {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalizar(clave)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: b64aBytes(paquete.salt), iterations: paquete.iteraciones, hash: 'SHA-256' },
      material,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt']
    );
    const plano = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64aBytes(paquete.iv) }, key, b64aBytes(paquete.datos));
    return new Blob([plano], { type: paquete.tipo || 'application/octet-stream' });
  }

  window.UTIL = { h, normalizar, comprobar, descifrar };
})();
