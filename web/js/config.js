// =====================================================================
//  CONFIGURACIÓN PERSONAL — edita solo este archivo para personalizar
// =====================================================================
window.CONFIG = {
  // Nombres que aparecen en la historia
  detenido: 'Jaime',
  investigadora: 'Nuria',

  // Número de expediente que aparece en la notificación impresa.
  // Nuria lo tendrá que escribir para entrar en la app.
  // Si lo cambias, genera su hash con:  node tools/hash.mjs NUEVO-CODIGO
  expediente: 'NJ-1225',
  expedienteHash: 'd65a0dda0be16d46960084cc608769bdb361213da46788121f47e6e48c0be95b',

  // ---- Textos de la brigada (cámbialos libremente) ----
  // Título grande de la pantalla de acceso
  brigadaNombre: 'Policía Nacional',
  // Siglas: salen en la barra de arriba, en la pestaña del navegador y en las firmas
  brigadaSiglas: 'Policía Nacional',
  // Frase pequeña debajo del título
  brigadaSubtitulo: 'Sistema de colaboración ciudadana · Acceso restringido',
  // Quién firma los documentos
  firmaComisario: 'El Comisario Jefe de la B.E.O.S.',

  // Logo de la brigada (pantalla de acceso y barra superior).
  // Pon tu imagen en la carpeta web/img/ y escribe aquí su nombre, p. ej. 'img/logo.png'.
  // Mejor PNG con fondo transparente y forma cuadrada. Déjalo en '' para usar la estrella.
  logo: 'img/logo.png',

  // Clave de las entradas cifrada con la palabra del candado (tools/envolver-clave.mjs).
  // Permite cambiar la palabra final sin volver a cifrar las entradas.
  claveEnvuelta: {"iteraciones":250000,"salt":"kEvPF5SakafD6hMSd5ICZA==","iv":"0sInqsNjHN/SMovt","datos":"UKINhRxD4DqWc/JPnVD0WZE98U02AyZzow==","tipo":"text/plain"},

  // Nombre del espectáculo (se muestra al final, al abrir el maletín)
  espectaculo: 'Ilustres Ignorantes',

  // Mensaje final de Jaime (puedes usar saltos de línea con \n)
  mensajeFinal:
    'Sabía que no me dejarías entre rejas.\n' +
    'Gracias por resolver el caso, inspectora.\n' +
    'Dentro del maletín estaba tu regalo de Navidad: unas entradas para ir juntos.\n' +
    '¡Feliz Navidad! Te quiero.',
  firma: 'Jaime',
};
