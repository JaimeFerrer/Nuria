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

  // Nombre del espectáculo (se muestra al final, al abrir el maletín)
  espectaculo: 'el espectáculo que tanto te gusta',

  // Mensaje final de Jaime (puedes usar saltos de línea con \n)
  mensajeFinal:
    'Sabía que no me dejarías entre rejas.\n' +
    'Gracias por resolver el caso, inspectora.\n' +
    'Dentro del maletín estaba tu regalo de Navidad: unas entradas para ir juntos.\n' +
    '¡Feliz Navidad! Te quiero.',
  firma: 'Jaime',
};
