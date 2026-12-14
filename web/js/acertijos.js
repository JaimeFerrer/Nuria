// =====================================================================
//  LOS 10 ACERTIJOS DEL EXPEDIENTE
//  Las respuestas NO están en texto plano: se guardan como hash.
//  Las soluciones están en SOLUCIONES.md (no lo subas a la web).
// =====================================================================
(function () {
  const { h } = window.UTIL;

  // ------------------------------------------------------------------
  // Utilidades de audio (Morse, piano)
  // ------------------------------------------------------------------
  let audioCtx = null;
  function ctxAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function tono(freq, inicio, duracion, tipo = 'sine', vol = 0.25) {
    const ac = ctxAudio();
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = tipo;
    o.frequency.value = freq;
    const t0 = ac.currentTime + inicio;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
    g.gain.setValueAtTime(vol, t0 + Math.max(0.02, duracion - 0.04));
    g.gain.linearRampToValueAtTime(0, t0 + duracion);
    o.connect(g).connect(ac.destination);
    o.start(t0);
    o.stop(t0 + duracion + 0.02);
  }

  // ------------------------------------------------------------------
  // 1. La declaración (acróstico)
  // ------------------------------------------------------------------
  const declaracion = {
    titulo: 'La declaración del detenido',
    icono: '📝',
    historia:
      'Esta es la declaración que tu novio firmó anoche en comisaría. Parece que no dice nada útil… ' +
      'pero el agente que la tomó jura que <b>Jaime estaba intentando decirnos algo</b>.',
    render(el) {
      el.append(
        h('div', { class: 'documento maquina' }, [
          h('div', { class: 'doc-cabecera' }, 'DILIGENCIA DE DECLARACIÓN — Folio 1/1'),
          h('p', {}, 'Cuántas veces tengo que decirlo: el maletín es mío y no lleva nada raro.'),
          h('p', {}, 'Ojo, que el polvo blanco es harina, estoy aprendiendo a hacer bizcochos.'),
          h('p', {}, 'Revisen lo que quieran, el tic-tac es mi despertador, sin él llego tarde a todo.'),
          h('p', {}, 'Repito que esos cables son cargadores de móvil, soy una persona muy precavida.'),
          h('p', {}, 'Esas pastillas son caramelos de menta, pueden probar uno si quieren.'),
          h('p', {}, 'Comprendo que el perro policía se pusiera nervioso, el maletín huele a vainilla.'),
          h('p', {}, 'Además, mi madre me metió un táper de lentejas, y eso sí que es un arma de destrucción masiva.'),
          h('p', {}, 'Me niego a decir la contraseña delante de ustedes, se reirían de mí.'),
          h('p', {}, 'Insisto, solo hay una persona en el mundo que puede abrirlo.'),
          h('p', {}, 'No me pregunten cómo, pero ella siempre sabe lo que estoy pensando.'),
          h('p', {}, 'Ojalá pudiera llamarla, seguro que llega aquí antes de que acabe esta declaración.'),
          h('p', {}, 'Si la ven, díganle que la quiero y que me traiga algo de cenar.'),
          h('div', { class: 'doc-firma' }, 'Fdo.: el detenido'),
        ])
      );
    },
    pregunta: '¿Qué palabra esconde la declaración de Jaime?',
    placeholder: 'Escribe una palabra',
    hash: 'f10e006780bde8632a8e513aef44cf247bc37597fa7d84275741e2505597bbb1',
    pistas: [
      'No te fijes en lo que dice, sino en cómo lo dice. Mira el principio de cada frase.',
      'Lee solo la primera letra de cada frase, de arriba abajo. Es una palabra de 12 letras: un personaje de dibujos muy rápido.',
    ],
    recompensa: {
      letra: 'C',
      texto:
        '¡Bip, bip! Así que Jaime quería salir corriendo de aquí… Mientras tanto, la científica ha revisado ese ' +
        '<b>despertador del tic-tac</b> que mencionaba: <b>está parado</b>, y pegada debajo había una nota cifrada. ' +
        'Según los expertos, <b>la hora en la que se detuvo es la clave</b> para descifrarla.',
    },
  };

  // ------------------------------------------------------------------
  // 2. El reloj parado (cifrado César, desplazamiento 7)
  // ------------------------------------------------------------------
  function svgReloj(hora, minuto) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 200 200');
    svg.setAttribute('class', 'reloj');
    const add = (tag, attrs) => {
      const e = document.createElementNS(ns, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      svg.appendChild(e);
      return e;
    };
    add('circle', { cx: 100, cy: 100, r: 92, fill: '#f6efdc', stroke: '#b08d3c', 'stroke-width': 8 });
    add('circle', { cx: 100, cy: 100, r: 80, fill: 'none', stroke: '#d9c89b', 'stroke-width': 1 });
    const romanos = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * 2 * Math.PI;
      const largo = i % 5 === 0 ? 8 : 3;
      add('line', {
        x1: 100 + Math.sin(a) * 84, y1: 100 - Math.cos(a) * 84,
        x2: 100 + Math.sin(a) * (84 - largo), y2: 100 - Math.cos(a) * (84 - largo),
        stroke: '#3b2f1a', 'stroke-width': i % 5 === 0 ? 2 : 1,
      });
    }
    romanos.forEach((r, i) => {
      const a = (i / 12) * 2 * Math.PI;
      const t = add('text', {
        x: 100 + Math.sin(a) * 63, y: 100 - Math.cos(a) * 63 + 5,
        'text-anchor': 'middle', 'font-size': 13, 'font-family': 'Georgia, serif', fill: '#3b2f1a',
      });
      t.textContent = r;
    });
    const aH = ((hora % 12) + minuto / 60) / 12 * 2 * Math.PI;
    const aM = (minuto / 60) * 2 * Math.PI;
    add('line', { x1: 100, y1: 100, x2: 100 + Math.sin(aH) * 42, y2: 100 - Math.cos(aH) * 42, stroke: '#1d1608', 'stroke-width': 6, 'stroke-linecap': 'round' });
    add('line', { x1: 100, y1: 100, x2: 100 + Math.sin(aM) * 66, y2: 100 - Math.cos(aM) * 66, stroke: '#1d1608', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
    add('circle', { cx: 100, cy: 100, r: 5, fill: '#b08d3c' });
    return svg;
  }

  const reloj = {
    titulo: 'El reloj parado',
    icono: '🕰️',
    historia:
      'Este es el despertador de Jaime, parado, y la nota que había pegada debajo. Un agente veterano comentó que ' +
      '<b>un emperador romano ya usaba este truco</b> para que nadie leyera sus cartas.',
    render(el) {
      el.append(
        h('div', { class: 'centro' }, [svgReloj(7, 0)]),
        h('div', { class: 'documento nota-cifrada' }, [
          h('div', { class: 'doc-cabecera' }, 'Nota encontrada junto al reloj'),
          h('p', { class: 'cifrado' }, 'QHPTL LZ PUVJLUAL.'),
          h('p', { class: 'cifrado' }, 'SH JSHCL LZ JHZJHILS'),
        ]),
        h('p', { class: 'nota-pequena' }, 'Alfabeto de referencia: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z (sin Ñ)')
      );
    },
    pregunta: '¿Cuál es la clave que esconde el mensaje?',
    placeholder: 'La palabra clave',
    hash: '622ccca3f82b9c21e01a706fdc18c9de979c6dd5f4b7202eb43e7338570803a1',
    pistas: [
      'Es el cifrado César: cada letra se ha desplazado un número fijo de posiciones en el alfabeto. ¿Qué hora marca el reloj?',
      'El reloj marca las 7. Retrocede 7 letras cada letra del mensaje: Q → J, H → A…',
    ],
    recompensa: {
      letra: 'I',
      texto:
        '"JAIME ES INOCENTE. LA CLAVE ES CASCABEL". En la comisaría hay un árbol de Navidad con un cascabel… ' +
        'y desde que llegó el maletín, <b>sus luces parpadean de forma rara: destellos cortos y largos</b>. ' +
        'Alguien está mandando un mensaje.',
    },
  };

  // ------------------------------------------------------------------
  // 3. Las luces del árbol (Morse) → MUERDAGO
  // ------------------------------------------------------------------
  const MORSE = { M: '--', U: '..-', E: '.', R: '.-.', D: '-..', A: '.-', G: '--.', O: '---' };
  const PALABRA_MORSE = 'MUERDAGO';

  const morse = {
    titulo: 'Las luces del árbol',
    icono: '🎄',
    historia:
      'El árbol de Navidad de la comisaría no deja de parpadear. Pulsa el botón para observar la estrella ' +
      '(y escucharla: sube el volumen). Hay pausas más largas entre letra y letra.',
    render(el) {
      const estrella = h('div', { class: 'arbol-estrella' }, '★');
      const bolas = [];
      const arbol = h('div', { class: 'arbol' }, [
        estrella,
        h('div', { class: 'arbol-cuerpo' }, [
          ...Array.from({ length: 7 }, (_, i) => {
            const b = h('span', { class: 'bola', style: `--i:${i}` });
            bolas.push(b);
            return b;
          }),
        ]),
        h('div', { class: 'arbol-tronco' }),
      ]);
      const registro = h('div', { class: 'registro-morse' }, '');
      const btn = h('button', { class: 'btn' }, '▶ Observar las luces');
      let reproduciendo = false;

      btn.addEventListener('click', async () => {
        if (reproduciendo) return;
        reproduciendo = true;
        btn.disabled = true;
        registro.textContent = '';
        const u = 260; // unidad en ms
        const espera = (ms) => new Promise((r) => setTimeout(r, ms));
        const encender = (on) => {
          estrella.classList.toggle('encendida', on);
          bolas.forEach((b) => b.classList.toggle('encendida', on));
        };
        for (let li = 0; li < PALABRA_MORSE.length; li++) {
          const codigo = MORSE[PALABRA_MORSE[li]];
          for (let si = 0; si < codigo.length; si++) {
            const dur = codigo[si] === '.' ? u : u * 3;
            encender(true);
            try { tono(620, 0, dur / 1000, 'sine', 0.2); } catch (e) {}
            registro.textContent += codigo[si] === '.' ? '·' : '—';
            await espera(dur);
            encender(false);
            await espera(u);
          }
          registro.textContent += '   ';
          await espera(u * 2);
        }
        reproduciendo = false;
        btn.disabled = false;
        btn.textContent = '↻ Volver a observar';
      });

      el.append(
        h('div', { class: 'centro' }, [arbol]),
        h('div', { class: 'centro' }, [btn]),
        h('p', { class: 'nota-pequena centro' }, 'Registro del agente de guardia:'),
        registro
      );
    },
    pregunta: '¿Qué palabra transmiten las luces?',
    placeholder: 'Palabra',
    hash: '74ab719e67ed6392e6dfede2296b34677fc16560e5feb06fe7ae350bd85510ba',
    pistas: [
      'Cortos y largos… es código Morse. Un punto (·) es un destello corto y una raya (—) uno largo.',
      'Empieza así: — — es M, · · — es U, · es E… Busca una tabla de código Morse para el resto.',
    ],
    recompensa: {
      letra: 'A',
      texto:
        'Bajo el muérdago de la entrada de la comisaría apareció un <b>crucigrama a medio hacer</b>. ' +
        'Las casillas marcadas en rojo forman una palabra.',
    },
  };

  // ------------------------------------------------------------------
  // 4. Crucigrama → TELEFONO
  // ------------------------------------------------------------------
  const FILAS_CRUCI = [
    { pista: 'Dulce navideño de almendra y miel', len: 6, clave: 0, hash: '16699343356d16966975730378c5fcc9f67d71b9b4a5a914373a23be336913d6' },
    { pista: 'Lo que corona el árbol de Navidad', len: 8, clave: 0, hash: '9eac55bd95961bd7362bbda99e46a8d4efd1cc92557548d372e209b6b77d4869' },
    { pista: 'Rey Mago de la barba blanca', len: 7, clave: 2, hash: '5f4bed6468fb778baa209833752ac1450cca6c2698278bc6fbe6c2fd62812b56' },
    { pista: 'Rudolph lo es, y tiene la nariz roja', len: 4, clave: 1, hash: '7ed0ee94c737cc6cec8f9d009c24cca0e37ba43b43783515f3425254a486a0ba' },
    { pista: 'Iluminan el cielo en Nochevieja (en plural)', len: 6, clave: 0, hash: 'f4d3d4ff43460fdcaa94a8fccec24646fb4495183e69d821ad1d78d5c396e26d' },
    { pista: 'Lo que traen los Reyes a quien se porta mal', len: 6, clave: 4, hash: 'a59ae205acecc309f1378ebe6d2e617b4f6716d25817b4093586075958350e64' },
    { pista: 'Estación del año que empieza en diciembre', len: 8, clave: 1, hash: 'd1a61e1fe684c830c965bbf33c14f6cc0ac5d3a5ae8f09a498be1f27bdc75030' },
    { pista: 'Lo que se pone bajo el árbol', len: 6, clave: 5, hash: 'edd1742be2536460376c2842ac08318fb36486253dd88c8a1ddea25b8c955e6b' },
  ];

  const crucigrama = {
    titulo: 'El crucigrama del muérdago',
    icono: '✏️',
    historia:
      'Rellena el crucigrama. Cuando una palabra sea correcta se pondrá en verde. ' +
      'Las <b>casillas rojas</b>, leídas de arriba abajo, esconden la siguiente pista.',
    render(el, ctx) {
      const maxClave = Math.max(...FILAS_CRUCI.map((f) => f.clave));
      const ancho = Math.max(...FILAS_CRUCI.map((f) => maxClave - f.clave + f.len));
      const tabla = h('div', { class: 'cruci', style: `--cols:${ancho + 1}` });
      const guardado = ctx.cargarExtra() || {};

      FILAS_CRUCI.forEach((fila, fi) => {
        const offset = maxClave - fila.clave;
        tabla.append(h('div', { class: 'cruci-num' }, String(fi + 1)));
        for (let i = 0; i < offset; i++) tabla.append(h('div', { class: 'cruci-vacia' }));
        const inputs = [];
        for (let i = 0; i < fila.len; i++) {
          const inp = h('input', {
            class: 'cruci-celda' + (i === fila.clave ? ' clave' : ''),
            maxlength: 1, autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false',
            'aria-label': `Fila ${fi + 1}, letra ${i + 1}`,
          });
          inputs.push(inp);
          tabla.append(inp);
        }
        for (let i = offset + fila.len; i < ancho; i++) tabla.append(h('div', { class: 'cruci-vacia' }));

        const texto = () => inputs.map((x) => x.value).join('');
        const comprobar = async () => {
          const t = texto();
          const ok = t.length === fila.len && (await ctx.comprobar(t, fila.hash));
          inputs.forEach((x) => x.classList.toggle('ok', ok));
          if (ok) {
            guardado[fi] = t;
            ctx.guardarExtra(guardado);
          }
        };
        inputs.forEach((inp, i) => {
          if (guardado[fi]) inp.value = guardado[fi][i] || '';
          inp.addEventListener('input', () => {
            inp.value = inp.value.slice(-1).toUpperCase();
            if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
            comprobar();
          });
          inp.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !inp.value && inputs[i - 1]) inputs[i - 1].focus();
          });
        });
        if (guardado[fi]) comprobar();
      });

      const lista = h('ol', { class: 'cruci-pistas' }, FILAS_CRUCI.map((f) => h('li', {}, `${f.pista} (${f.len})`)));
      el.append(h('div', { class: 'cruci-wrap' }, [tabla]), lista);
    },
    pregunta: '¿Qué palabra forman las casillas rojas?',
    placeholder: 'Palabra vertical',
    hash: '6b708aa91b393b523a4ff82ca8e5c73e2283186c6e1a9e0a26548e9546268549',
    pistas: [
      'No hace falta escribir tildes. Si una palabra no se pone verde, revisa que tenga el número de letras indicado.',
      'Soluciones de las más difíciles: 3 = MELCHOR, 5 = FUEGOS, 7 = INVIERNO.',
    ],
    recompensa: {
      letra: 'N',
      texto:
        'Jaime hizo una última llamada desde su viejo móvil antes de que lo detuvieran. ' +
        'La operadora solo conserva <b>la secuencia de teclas que pulsó</b>.',
    },
  };

  // ------------------------------------------------------------------
  // 5. El móvil antiguo (multitap) → ESPEJO
  // ------------------------------------------------------------------
  const TECLAS = [
    ['1', '.,?!'], ['2', 'ABC'], ['3', 'DEF'],
    ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
    ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
    ['*', ''], ['0', ' '], ['#', ''],
  ];

  const movil = {
    titulo: 'La última llamada',
    icono: '📱',
    historia:
      'Este es el registro de teclas del móvil de Jaime (uno de los de antes, sin pantalla táctil). ' +
      'Puedes probar el teclado: funciona igual que el suyo.',
    render(el) {
      const pantalla = h('div', { class: 'movil-pantalla' }, '');
      let texto = '';
      let ultima = null;
      let pulsaciones = 0;
      let temporizador = null;
      const pintar = (provisional = '') => {
        pantalla.textContent = texto + provisional;
        if (!texto && !provisional) pantalla.textContent = ' ';
      };
      const confirmar = () => {
        if (ultima) {
          const letras = TECLAS.find((t) => t[0] === ultima)[1];
          if (letras) texto += letras[(pulsaciones - 1) % letras.length];
        }
        ultima = null;
        pulsaciones = 0;
        pintar();
      };
      const teclado = h('div', { class: 'movil-teclado' });
      TECLAS.forEach(([num, letras]) => {
        const b = h('button', { class: 'movil-tecla', type: 'button' }, [
          h('span', { class: 'num' }, num),
          h('span', { class: 'letras' }, letras.trim() || (num === '*' ? 'borrar' : num === '#' ? '' : '␣')),
        ]);
        b.addEventListener('click', () => {
          if (num === '*') {
            confirmar();
            texto = texto.slice(0, -1);
            pintar();
            return;
          }
          if (!letras) return;
          if (ultima !== num) confirmar();
          ultima = num;
          pulsaciones++;
          clearTimeout(temporizador);
          pintar(letras[(pulsaciones - 1) % letras.length]);
          temporizador = setTimeout(confirmar, 1000);
        });
        teclado.append(b);
      });
      pintar();

      el.append(
        h('div', { class: 'documento' }, [
          h('div', { class: 'doc-cabecera' }, 'Registro de pulsaciones — 24/12, 21:47 h'),
          h('p', { class: 'cifrado grande' }, '33 · 7777 · 7 · 33 · 5 · 666'),
        ]),
        h('div', { class: 'movil' }, [pantalla, teclado])
      );
    },
    pregunta: '¿Qué palabra escribió Jaime?',
    placeholder: 'Palabra',
    hash: 'd2760ee2c196461c69baa1e16380446d58519daa5b8e2ad999ce688a4a153ccb',
    pistas: [
      'En los móviles antiguos, para escribir una letra pulsabas su tecla varias veces: 2 = A, 22 = B, 222 = C…',
      '33 es la segunda letra de la tecla 3, es decir, E. 7777 es la cuarta letra de la tecla 7…',
    ],
    recompensa: {
      letra: 'E',
      texto:
        'En el calabozo hay un <b>espejo</b>. Jaime escribió algo en él con jabón, ' +
        'pero desde fuera de la celda <b>se lee al revés</b>.',
    },
  };

  // ------------------------------------------------------------------
  // 6. El espejo del calabozo (adivinanza escrita en espejo) → PIANO
  // ------------------------------------------------------------------
  const espejo = {
    titulo: 'El espejo del calabozo',
    icono: '🪞',
    historia: 'Esto es lo que se ve en el espejo de la celda de Jaime. Es una adivinanza.',
    render(el) {
      el.append(
        h('div', { class: 'espejo' }, [
          h('div', { class: 'espejo-texto' }, [
            h('p', {}, 'Tengo teclas y no abro puertas,'),
            h('p', {}, 'soy blanco y negro sin ser cebra,'),
            h('p', {}, 'tengo cola y no soy cometa,'),
            h('p', {}, 'y si me tocas bien, canto sin boca.'),
            h('p', { class: 'firma-espejo' }, '¿Quién soy?'),
          ]),
        ])
      );
    },
    pregunta: '¿Cuál es la respuesta a la adivinanza?',
    placeholder: 'Respuesta',
    hash: '3f7bb81f3d1db094875c6d0e42d2b35d2c007d24c7d1648de3171a4899f1529b',
    pistas: [
      'Si no consigues leerlo, prueba a ponerte delante de un espejo de verdad con el móvil, o haz una captura y voltéala.',
      'Es un instrumento musical. Algunos de ellos son "de cola".',
    ],
    recompensa: {
      letra: 'N',
      texto:
        'En el doble fondo del maletín había una <b>partitura</b> con cuatro notas. ' +
        'Un detalle: los ingleses no llaman a las notas Do, Re, Mi… sino que usan <b>letras</b>: ' +
        'La = A, Si = B, Do = C, Re = D, Mi = E, Fa = F, Sol = G.',
    },
  };

  // ------------------------------------------------------------------
  // 7. La partitura → CAFE
  // ------------------------------------------------------------------
  const NOTAS = [
    { nombre: 'Do', paso: 0, freq: 261.63 },
    { nombre: 'Re', paso: 1, freq: 293.66 },
    { nombre: 'Mi', paso: 2, freq: 329.63 },
    { nombre: 'Fa', paso: 3, freq: 349.23 },
    { nombre: 'Sol', paso: 4, freq: 392.0 },
    { nombre: 'La', paso: 5, freq: 440.0 },
    { nombre: 'Si', paso: 6, freq: 493.88 },
    { nombre: 'Do', paso: 7, freq: 523.25 },
  ];
  const MELODIA = [0, 5, 3, 2]; // Do La Fa Mi → C A F E

  function pentagrama(pasos, { fantasma = false } = {}) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 320 110');
    svg.setAttribute('class', 'pentagrama');
    const add = (tag, attrs, txt) => {
      const e = document.createElementNS(ns, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      if (txt) e.textContent = txt;
      svg.appendChild(e);
      return e;
    };
    const yMi = 80; // línea inferior (Mi4)
    const esp = 12; // separación entre líneas
    for (let i = 0; i < 5; i++) add('line', { x1: 10, x2: 310, y1: yMi - i * esp, y2: yMi - i * esp, stroke: '#2a2a2a', 'stroke-width': 1.3 });
    add('text', { x: 14, y: yMi + 8, 'font-size': 62, fill: '#2a2a2a', 'font-family': 'serif' }, '𝄞');
    const grupo = document.createElementNS(ns, 'g');
    svg.appendChild(grupo);
    svg.dibujar = (lista) => {
      grupo.innerHTML = '';
      lista.forEach((paso, i) => {
        const x = 95 + i * 58;
        const y = yMi - (paso - 2) * (esp / 2);
        const mk = (tag, attrs) => {
          const e = document.createElementNS(ns, tag);
          for (const k in attrs) e.setAttribute(k, attrs[k]);
          grupo.appendChild(e);
        };
        if (paso <= 0) mk('line', { x1: x - 14, x2: x + 14, y1: yMi + esp, y2: yMi + esp, stroke: '#2a2a2a', 'stroke-width': 1.3 });
        mk('ellipse', { cx: x, cy: y, rx: 7.5, ry: 5.5, transform: `rotate(-20 ${x} ${y})`, fill: fantasma ? '#b3262e' : '#1b1b1b' });
        const arriba = paso < 6;
        mk('line', { x1: arriba ? x + 7 : x - 7, x2: arriba ? x + 7 : x - 7, y1: y, y2: arriba ? y - 34 : y + 34, stroke: fantasma ? '#b3262e' : '#1b1b1b', 'stroke-width': 1.6 });
      });
    };
    svg.dibujar(pasos);
    return svg;
  }

  const partitura = {
    titulo: 'La partitura del doble fondo',
    icono: '🎼',
    historia:
      'Esta es la partitura del maletín. Usa el piano para averiguar qué notas son: ' +
      'cada tecla que pulses aparecerá en rojo en el pentagrama de abajo para que puedas comparar.',
    render(el) {
      const objetivo = pentagrama(MELODIA);
      const tuyo = pentagrama([], { fantasma: true });
      const tocadas = [];
      const piano = h('div', { class: 'piano' });
      NOTAS.forEach((n) => {
        const b = h('button', { class: 'tecla', type: 'button' }, h('span', {}, n.nombre));
        b.addEventListener('click', () => {
          try { tono(n.freq, 0, 0.45, 'triangle', 0.3); } catch (e) {}
          tocadas.push(n.paso);
          if (tocadas.length > 4) tocadas.shift();
          tuyo.dibujar(tocadas);
          b.classList.add('pulsada');
          setTimeout(() => b.classList.remove('pulsada'), 180);
        });
        piano.append(b);
      });
      const escuchar = h('button', { class: 'btn btn-sec', type: 'button' }, '🔊 Escuchar la partitura');
      escuchar.addEventListener('click', () => {
        MELODIA.forEach((p, i) => {
          const n = NOTAS.find((x) => x.paso === p);
          try { tono(n.freq, i * 0.55, 0.5, 'triangle', 0.3); } catch (e) {}
        });
      });
      el.append(
        h('div', { class: 'papel' }, [h('div', { class: 'doc-cabecera' }, 'Partitura encontrada'), objetivo]),
        h('div', { class: 'centro' }, [escuchar]),
        h('div', { class: 'papel' }, [h('div', { class: 'doc-cabecera' }, 'Tus notas (las últimas 4)'), tuyo]),
        piano
      );
    },
    pregunta: 'Traduce las notas a letras. ¿Qué palabra forman?',
    placeholder: 'Palabra',
    hash: '7d061fe58dd295bf97bf2e0a39313be7590258b4c07b22b8d90bf26806cda032',
    pistas: [
      'Toca teclas hasta que tu nota roja quede a la misma altura que cada nota negra de la partitura. La primera nota lleva una rayita debajo del pentagrama.',
      'Las notas son Do – La – Fa – Mi. Ahora usa la equivalencia inglesa que te dio la pista anterior.',
    ],
    recompensa: {
      letra: 'C',
      texto:
        'En el bolsillo del abrigo de Jaime había un <b>ticket de una cafetería</b>, pero los precios están en emojis. ' +
        'Según el comisario, <b>el total es el código de la taquilla de pruebas</b>.',
    },
  };

  // ------------------------------------------------------------------
  // 8. El ticket de la cafetería → 2512
  // ------------------------------------------------------------------
  const ticket = {
    titulo: 'El ticket de la cafetería',
    icono: '☕',
    historia:
      'Cada producto vale un número entero de euros, entre 1 y 9. Ojo: los camareros de esta cafetería ' +
      '<b>respetan siempre el orden de las operaciones</b> (primero multiplicar, luego sumar y restar).',
    render(el) {
      const linea = (izq, der) => h('div', { class: 'ticket-linea' }, [h('span', {}, izq), h('span', {}, der)]);
      el.append(
        h('div', { class: 'ticket' }, [
          h('div', { class: 'ticket-titulo' }, 'CAFETERÍA EL CALCETÍN'),
          h('div', { class: 'ticket-sub' }, 'C/ del Belén, 24 · Mesa 7'),
          h('div', { class: 'ticket-sep' }),
          linea('☕ + ☕ + ☕', '= 6'),
          linea('☕ + 🥐 + 🥐', '= 12'),
          linea('🥐 − 🍪 × ☕', '= 3'),
          linea('🍩 × 🥐 − 🍪', '= 9'),
          h('div', { class: 'ticket-sep' }),
          h('div', { class: 'ticket-total' }, [h('span', {}, 'CÓDIGO TAQUILLA'), h('span', {}, '☕ 🥐 🍪 🍩')]),
          h('div', { class: 'ticket-sub' }, '¡Gracias por su visita!'),
        ])
      );
    },
    pregunta: 'Código de la taquilla (4 cifras)',
    placeholder: '0000',
    numerico: true,
    hash: '376031dc30bb12ec5b5f322a94f7a351c68712e5a922e6d6de6a6159b76c97f0',
    pistas: [
      'Empieza por la primera línea: tres cafés valen 6. Con eso puedes sacar el cruasán en la segunda.',
      '☕ = 2 y 🥐 = 5. En la tercera línea, primero se multiplica 🍪 × ☕ y luego se resta a 5. El código se forma poniendo los cuatro valores seguidos.',
    ],
    recompensa: {
      letra: 'I',
      texto:
        '2512… ¡el día de Navidad! La taquilla se abrió. Dentro había una <b>sopa de letras</b> ' +
        'con las palabras que Jaime repetía durante el interrogatorio. ' +
        'Dicen que, al tacharlas, <b>las letras que sobran</b> dan una orden.',
    },
  };

  // ------------------------------------------------------------------
  // 9. Sopa de letras → ORDENALAS
  // ------------------------------------------------------------------
  const SOPA = ['OREGALON', 'NGOORDOA', 'OTAETRNP', 'BUVDOEAA', 'RREVRSBZ', 'ARLATELA', 'COAOASUM', 'PNREYESM'];
  const PALABRAS_SOPA = ['POLVORON', 'MUERDAGO', 'MAZAPAN', 'CARBON', 'TURRON', 'REGALO', 'PASTOR', 'ABETO', 'REYES', 'VELA'];

  const sopa = {
    titulo: 'La sopa de letras',
    icono: '🔎',
    historia:
      'Encuentra las 10 palabras (pueden estar en horizontal, vertical, diagonal y también al revés). ' +
      'Toca cada letra para tacharla. Las <b>letras que sobren</b>, leídas en orden (de izquierda a derecha y de arriba abajo), forman la respuesta.',
    render(el, ctx) {
      const marcadas = new Set(ctx.cargarExtra() || []);
      const grid = h('div', { class: 'sopa' });
      SOPA.forEach((fila, r) => {
        [...fila].forEach((letra, c) => {
          const k = `${r},${c}`;
          const b = h('button', { class: 'sopa-celda' + (marcadas.has(k) ? ' marcada' : ''), type: 'button' }, letra);
          b.addEventListener('click', () => {
            if (marcadas.has(k)) marcadas.delete(k);
            else marcadas.add(k);
            b.classList.toggle('marcada');
            ctx.guardarExtra([...marcadas]);
          });
          grid.append(b);
        });
      });
      const lista = h('div', { class: 'sopa-lista' });
      PALABRAS_SOPA.forEach((p) => {
        const s = h('span', { class: 'sopa-palabra' }, p);
        s.addEventListener('click', () => s.classList.toggle('hecha'));
        lista.append(s);
      });
      el.append(grid, h('p', { class: 'nota-pequena centro' }, 'Toca una palabra de la lista para marcarla como encontrada.'), lista);
    },
    pregunta: '¿Qué dicen las letras que sobran?',
    placeholder: 'Mensaje',
    hash: 'e646c1ca666b537a7b297b24df6af907221ace9775d6556985756e03689a074a',
    pistas: [
      'Las palabras no se cruzan entre ellas mucho: casi cada letra pertenece a una sola palabra. Sobran exactamente 9 letras.',
      'MUERDAGO va en diagonal desde la esquina inferior derecha hasta la superior izquierda. POLVORON, en la otra diagonal, de abajo arriba.',
    ],
    recompensa: {
      letra: 'O',
      texto:
        '"ORDÉNALAS". Las letras que has ido recuperando en cada prueba son las ' +
        '<b>letras del candado del maletín</b>, pero desordenadas. Ya tienes las 9.',
    },
  };

  // ------------------------------------------------------------------
  // 10. El maletín (candado de 9 letras) → INOCENCIA
  // ------------------------------------------------------------------
  const maletin = {
    titulo: 'El maletín',
    icono: '💼',
    final: true,
    historia:
      'Ha llegado el momento. El candado del maletín tiene <b>9 ruedas de letras</b>. ' +
      'Ordena las letras que has recuperado para formar la palabra que la policía necesita comprobar sobre Jaime.',
    pregunta: 'Combinación del candado',
    hash: 'f22bb9e55ac7cae7cc6a5b7a7d5f135d789b72f938357c1b5a31bafa39e486b7',
    pistas: [
      'Es lo contrario de "culpabilidad". Usa todas las letras: C, I, A, N, E, N, C, I, O.',
      'Empieza por I y termina por A.',
    ],
  };

  window.ACERTIJOS = [declaracion, reloj, morse, crucigrama, movil, espejo, partitura, ticket, sopa, maletin];
})();
