# 💼 El caso del maletín sospechoso

Juego de acertijos para móvil para regalar unas entradas por Navidad.
Nuria recibe una **notificación policial (ficticia)**: Jaime ha sido detenido con un maletín sospechoso
y solo ella puede abrirlo. Escanea el QR, entra con el número de expediente y resuelve **10 pruebas**
encadenadas. Cada una le da una letra del candado y la pista para la siguiente. En la última abre el
maletín, se demuestra la inocencia de Jaime… y descarga las entradas.

Las soluciones están en [`SOLUCIONES.md`](SOLUCIONES.md).

## Estructura

```
web/                  ← la app (esta es la ÚNICA carpeta que se publica)
  index.html
  css/estilos.css
  js/config.js        ← nombres, espectáculo, mensaje final  ✏️ EDITAR
  js/acertijos.js     ← los 10 acertijos
  js/app.js           ← lógica del juego
  entradas/           ← entradas CIFRADAS (se generan con un comando)
imprimir/
  notificacion.html   ← la notificación policial para imprimir
  qr.svg              ← QR generado con tu URL
tools/                ← scripts de ayuda (cifrar entradas, generar QR, hashes)
entradas-originales/  ← pon aquí tus PDF (NO se suben a git)
```

## Pasos para dejarlo listo

### 1. Personaliza el texto
Edita `web/js/config.js`: pon el nombre del espectáculo y tu mensaje final.

### 2. Cifra las entradas reales
Las entradas se guardan **cifradas** con la respuesta final (`INOCENCIA`), así que aunque alguien
encuentre el archivo en la web no puede abrirlo sin resolver el juego.

La palabra del candado ahora es `IGNORANTE`: en `config.js` (`claveEnvuelta`) va la clave de las
entradas (`INOCENCIA`) cifrada con esa palabra. Si cambias la palabra del candado sin volver a cifrar
las entradas, genera el bloque nuevo con `node tools/envolver-clave.mjs INOCENCIA NUEVAPALABRA`.

```bash
npm install
```

```bash
node tools/cifrar-entradas.mjs INOCENCIA entradas-originales/entrada1.pdf entradas-originales/entrada2.pdf
```

Esto sustituye la entrada de prueba que viene incluida. Acepta PDF, PNG, JPG o `.pkpass` (Apple Wallet).

### 3. Publica la carpeta `web/`
La forma más sencilla y privada: **Netlify Drop**.
1. Entra en https://app.netlify.com/drop (cuenta gratuita).
2. Arrastra la carpeta `web` entera.
3. Te dará una URL tipo `https://nombre-raro-123.netlify.app`. En *Site settings → Change site name* puedes ponerle algo como `expediente-nj1225`.

(También vale Cloudflare Pages, Vercel o GitHub Pages; en este último caso, si el repositorio es público, Nuria podría ver `SOLUCIONES.md`.)

### 4. Genera el QR con la URL real

```bash
node tools/generar-qr.mjs https://expediente-nj1225.netlify.app/
```

### 5. Imprime la notificación
Abre `imprimir/notificacion.html` en Chrome → Imprimir → A4, márgenes "Ninguno", activar "Gráficos de fondo".
Mételo en un sobre y escribe por fuera "NO ABRIR HASTA EL 25 DE DICIEMBRE" 🎄

### 6. Pruébalo tú antes
Juega la partida entera desde tu móvil con la URL real. Luego abre la URL con `?reiniciar` al final para borrar tu progreso (el progreso se guarda por navegador, así que en el móvil de Nuria empezará de cero igualmente).

## Probar en local

```bash
python3 -m http.server 8080 --directory web
```

Y abre http://localhost:8080

## Cambiar respuestas
Las respuestas se guardan como hash (SHA-256) para que no se puedan leer en el código. Si cambias una:

```bash
node tools/hash.mjs NUEVA-RESPUESTA
```

y pega el hash en `web/js/acertijos.js` (o en `config.js` para el número de expediente).
Si cambias la respuesta final, vuelve a cifrar las entradas con la nueva palabra.
