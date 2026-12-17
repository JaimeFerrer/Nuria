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
          h('p', { class: 'declaracion' }, 'Cuántas veces tengo que decirlo: el maletín es mío y no lleva nada raro. Ojo, que el polvo blanco es harina, estoy aprendiendo a hacer bizcochos. Revisen lo que quieran, el tic-tac es mi despertador, sin él llego tarde a todo. Repito que esos cables son cargadores de móvil, soy una persona muy precavida. Esas pastillas son caramelos de menta, pueden probar uno si quieren. Comprendo que el perro policía se pusiera nervioso, el maletín huele a vainilla. Además, mi madre me metió un táper de lentejas, y eso sí que es un arma de destrucción masiva. Me niego a decir la contraseña delante de ustedes, se reirían de mí. Insisto, solo hay una persona en el mundo que puede abrirlo. No me pregunten cómo, pero ella siempre sabe lo que estoy pensando. Ojalá pudiera llamarla, seguro que llega aquí antes de que acabe esta declaración. Si la ven, díganle que la quiero y que me traiga algo de cenar.'),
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
      letra: 'T',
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
          h('p', { class: 'cifrado' }, 'ZL XBL KH WVY JBRV KLZJOMYHY LZAL SLTZHPL KL LZAH MVYSH, WVY LZV RV LZAVF ÑHJOLTKV RHYNV.'),
          h('p', { class: 'cifrado' }, 'PVKLAL.'),
          h('p', { class: 'cifrado' }, 'RH JRHCL LYLZ AB: OIOJLTJH.'),
        ])
      );
    },
    pregunta: '¿Cuál es la clave que esconde el mensaje?',
    placeholder: 'La palabra clave',
    hash: 'a445effb64753d4e209a9cc370dbe152a77889b023bd28bed57abcc547c7fe35',
    pistas: [
      'Es el cifrado César: cada letra se ha desplazado un número fijo de posiciones en el alfabeto. ¿Qué hora marca el reloj?',
      'El reloj marca las 7: retrocede 7 posiciones cada letra del mensaje. Ojo, el alfabeto es el español, así que la Ñ también cuenta. Por ejemplo: Z → S, L → E, Ñ → H. El alfabeto completo es: A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z.',
    ],
    recompensa: {
      letra: 'N',
      texto:
        '"La clave eres tú: IBICENCA". Los agentes no entienden nada, pero algo nos dice que tú sí. ' +
        'Mientras tanto, ha pasado algo raro: desde que llegó el maletín, <b>las luces del árbol de Navidad de la comisaría ' +
        'parpadean de forma extraña: destellos cortos y largos</b>. Alguien está mandando un mensaje.',
    },
  };

  // ------------------------------------------------------------------
  // 3. Las luces del árbol (Morse) → MUERDAGO
  // ------------------------------------------------------------------
  const MORSE = { A: '.-', L: '.-..', B: '-...', R: '.-.', I: '..', C: '-.-.', O: '---', Q: '--.-', U: '..-', E: '.' };
  const PALABRA_MORSE = 'ALBARICOQUE';

  const morse = {
    titulo: 'Las luces del árbol',
    icono: '🎄',
    historia:
      'El árbol de Navidad de la comisaría no deja de parpadear. Pulsa el botón para observar la estrella ' +
      '(y escucharla: sube el volumen).',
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
      const btn = h('button', { class: 'btn' }, '▶ Observar las luces');
      let reproduciendo = false;

      btn.addEventListener('click', async () => {
        if (reproduciendo) return;
        reproduciendo = true;
        btn.disabled = true;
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
            await espera(dur);
            encender(false);
            await espera(u);
          }
          await espera(u * 2);
        }
        reproduciendo = false;
        btn.disabled = false;
        btn.textContent = '↻ Volver a observar';
      });

      el.append(
        h('div', { class: 'centro' }, [arbol]),
        h('div', { class: 'centro' }, [btn]),
        h('p', { class: 'nota-pequena centro' }, 'Consejo del agente de guardia: ten papel y boli a mano.')
      );
    },
    pregunta: '¿Qué palabra transmiten las luces?',
    placeholder: 'Palabra',
    hash: 'a095f5f837aae13c15d18bb6d9015c37cd36f7e913c922e37c188c5f1245cd20',
    pistas: [
      'Cortos y largos… es código Morse. Un punto (·) es un destello corto y una raya (—) uno largo.',
      'Esto es lo que apuntó el agente de guardia (cada grupo es una letra): ·—  ·—··  —···  ·—  ·—·  ··  —·—·  ———  ——·—  ··—  ·   Busca una tabla de código Morse para traducirlo.',
    ],
    recompensa: {
      letra: 'A',
      texto:
        '¿Albaricoque? En la despensa de la comisaría, detrás de un tarro de mermelada de albaricoque, apareció un <b>crucigrama a medio hacer</b>. ' +
        'Las casillas marcadas en rojo forman una palabra.',
    },
  };

  // ------------------------------------------------------------------
  // 4. Crucigrama → TELEFONO
  // ------------------------------------------------------------------
  const FILAS_CRUCI = [
    { pista: "Palabra que utilizo para ir al baño.", len: 10, clave: 7, hash: '5bda22f751c2299e04bdb97356eb2083e8b860af43aea54428792944f941c187' },
    { pista: "Donde empezó todo, con techno y un buen bombo.", len: 5, clave: 3, hash: 'f5edee50fff8011e7f5949270d35ed43c25ab953cf1927501f093a2efab39c6b' },
    { pista: "3.404 metros de roca y hielo en Huesca.", len: 5, clave: 2, hash: 'd021290dc437f7d30a667f547e58a83a49c854e3745a579afc4d7e3b3bb20641' },
    { pista: "Castillo oscense que hizo de decorado en una película de Ridley Scott.", len: 6, clave: 0, hash: 'a0237e02735b2a436a3e98309cee3ac9faaf2c2a5e1da5f7f919e5a1a24bd120' },
    { pista: "La ciudad de arriba, amurallada y Patrimonio de la Humanidad.", len: 8, clave: 6, hash: '7e1bca30ead3ad53da963da9c4f090a1843d4a666f99a0f134523faf86e6b774' },
    { pista: "Donde nos volvimos a encontrar.", len: 6, clave: 1, hash: 'effc927fca2311b802b5b8de3d7111059850012c6e17246f34fd2251c51f03ce' },
    { pista: "Primera película que vimos juntos, aunque no le hicimos ni caso.", len: 4, clave: 0, hash: '03939092055aaa793270760b7ce645ee8206eaf14bd76589af53e7d5efe0fff5' },
    { pista: "No es un alga aunque lo parezca, y es la culpable de que el agua de Ibiza sea tan transparente.", len: 9, clave: 8, hash: 'c790b72dbff1dd45c156e34a22d5c2d4c12435947bad7c94c63878c301399fee' },
    { pista: "Donde los de Huesca aprenden a esquiar antes que a andar.", len: 9, clave: 6, hash: '6711e054c1b5dd8f637e6fa32948f17538ccf6d70ae118f0488dbdcde21f94ec' },
    { pista: "Diosa púnica que protege la isla de donde eres.", len: 5, clave: 4, hash: '71b6fda34d2e8849b21eae764e815573c49e4aa5ae2e8a9e67163cf5f23448e9' },
    { pista: "Licor ibicenco de sobremesa, y no precisamente de una sola planta.", len: 7, clave: 1, hash: 'a089e9bdda20d6c26733bf6766d4e4da86b9deca7bbee55956002b61509fe892' },
    { pista: "Teruel existe, y aquí es donde más cerca está del cielo.", len: 12, clave: 5, hash: 'd3eeb1ba6e1a81cc4603adc60e2fcd1b98464e0585121f9c663a1f202249242e' },
    { pista: "Valle oscense que comparte parque nacional con Monte Perdido.", len: 6, clave: 5, hash: '9e225484f32abba18c277922f436dc92be4e68171d315092ee8c177e4be53f64' },
    { pista: "Lo llevas tatuado.", len: 7, clave: 5, hash: 'bc5daac022eb80fd6c162c3c61321fed270ab3be577344977c1b109f049a99ca' },
  ];

  const crucigrama = {
    titulo: 'El crucigrama de la despensa',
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
          if (guardado[fi] && guardado[fi].length === fila.len) inp.value = guardado[fi][i] || '';
          inp.addEventListener('input', () => {
            inp.value = inp.value.slice(-1).toUpperCase();
            if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
            comprobar();
          });
          inp.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !inp.value && inputs[i - 1]) inputs[i - 1].focus();
          });
        });
        if (guardado[fi] && guardado[fi].length === fila.len) comprobar();
      });

      const lista = h('ol', { class: 'cruci-pistas' }, FILAS_CRUCI.map((f) => h('li', {}, `${f.pista} (${f.len})`)));
      el.append(h('div', { class: 'cruci-wrap' }, [tabla]), lista);
    },
    pregunta: '¿Qué forman las casillas rojas?',
    placeholder: 'Respuesta vertical',
    hash: '546e7cda93df9ab6522c596a7aa62493bdc8b070897f27a739948fec42a2ac1e',
    pistas: [
      'No hace falta escribir tildes ni espacios: si la respuesta son dos palabras, escríbelas juntas. Si una palabra no se pone verde, revisa que tenga el número de letras indicado.',
      'Algunas de las más difíciles: 5 = DALTVILA, 8 = POSIDONIA, 12 = VALDELINARES.',
    ],
    recompensa: {
      letra: 'R',
      texto:
        'Huella dactilar… ¡claro! La científica ha encontrado las <b>huellas de Jaime en un viejo móvil</b> escondido en el maletín. ' +
        'Analizando las marcas del teclado han reconstruido <b>la secuencia de teclas que pulsó</b> en su último mensaje.',
    },
  };

  // ------------------------------------------------------------------
  // 5. El móvil antiguo (multitap) → ESPEJO
  // ------------------------------------------------------------------
  // Teclado del móvil antiguo. huella = cuántas veces se pulsó (0 = limpia)
  const TECLAS = [
    { num: '1', letras: '.,?!', huella: 0 }, { num: '2', letras: 'ABC', huella: 1 }, { num: '3', letras: 'DEF', huella: 3 },
    { num: '4', letras: 'GHI', huella: 2 }, { num: '5', letras: 'JKL', huella: 2 }, { num: '6', letras: 'MNO', huella: 2 },
    { num: '7', letras: 'PQRS', huella: 3 }, { num: '8', letras: 'TUV', huella: 0 }, { num: '9', letras: 'WXYZ', huella: 0 },
    { num: '*', letras: '', huella: 0 }, { num: '0', letras: ' ', huella: 1 }, { num: '#', letras: '', huella: 0 },
  ];
  // Mensaje: MIRA EL ESPEJO. Cada casilla se comprueba por separado (hash de "MOVIL" + posición + letra)
  // para que se ponga en verde al acertar esa letra.
  const PALABRAS_MOVIL = [4, 2, 6];
  const HASH_LETRAS_MOVIL = [
    '9123ad6d48e90596fa07b4ddbc5addedeaa3562f16c12fce897a66003767ce17',
    '79ae6f756ab133cb6376736bd69e287f0c1a3fb3b6294729bb2ec8dd358a9a06',
    'b1ec8f6c6f602b0d618949285acd013cb83b5d64b35f2c1babccf54d3a102c30',
    '38c580d78fa1da34c71ab915bbd595780a2138bd02d843c9fdc9a4a7f056e20a',
    'd0051525f1eeabb6fcb3aa2e1bfdfef1277df8ad407de077c55aed7062b1ea80',
    '82a467c81d7f81a3ccb38f22398bdc39786d628bfb680a86b12f014e70ab234d',
    '3dda63634a3fa3e2b2e949b7d7aff0737208fe349a6971caca8e6d3b1e7228b6',
    '67946c298c6e2137b8490c23613580500c57438e84d5649ac33c382986cc2a60',
    '318ec79b87c338021bca31493089cda4fe8c7037776ec806ed9225f57debecda',
    '3ee59b088cbdaaa2234877f1d6475678d1ecb6cb01430f6026a2e69f8e4fa193',
    'e7bba4273022717defe1f0046d65ad5f1884cc88c5da517a326c087c1d4806b2',
    '20c21994aec080e6edbee8877d3ac7648faa00b5df7d4a36e6560d07ea137ea8',
  ];

  const movil = {
    titulo: 'La última llamada',
    icono: '📱',
    historia:
      'Este es el viejo móvil de Jaime (uno de los de antes, de teclas). Dejó un <b>mensaje a medio escribir</b> que no llegó a enviar, ' +
      'y la memoria está dañada: solo se sabe cuántas letras tiene cada palabra. ' +
      'La científica ha revelado las <b>huellas dactilares</b> del teclado: cuanto más marcada está una huella, más veces se pulsó esa tecla. ' +
      'Toca una casilla de la pantalla y escribe una letra con el teclado: <b>si es la correcta, se quedará en verde</b>. ' +
      'Pero cuidado: el móvil tiene un sistema de seguridad y, <b>si fallas 3 letras, borrará todo el mensaje</b>.',
    render(el, ctx) {
      const total = HASH_LETRAS_MOVIL.length;
      const guardado = ctx.cargarExtra() || {};
      const letras = Array.isArray(guardado.letras) ? guardado.letras.slice(0, total) : [];
      while (letras.length < total) letras.push('');
      const bien = Array.isArray(guardado.bien) ? guardado.bien.slice(0, total) : [];
      while (bien.length < total) bien.push(false);
      let sel = bien.indexOf(false);
      let ultima = null;
      let pulsaciones = 0;
      let provisional = '';
      let temporizador = null;
      let resuelto = bien.every(Boolean);
      const MAX_FALLOS = 3;
      let fallos = Number(guardado.fallos) || 0;

      const estadoPantalla = h('div', { class: 'movil-estado' }, resuelto ? '✔ MENSAJE RECUPERADO' : 'MENSAJE SIN ENVIAR');
      const intentosEl = h('div', { class: 'movil-intentos' });
      const casillasEl = h('div', { class: 'movil-casillas' });
      const casillas = [];
      let pos = 0;
      PALABRAS_MOVIL.forEach((n) => {
        const palabra = h('div', { class: 'movil-palabra' });
        for (let k = 0; k < n; k++) {
          const idx = pos++;
          const c = h('button', { type: 'button', class: 'movil-casilla', 'aria-label': `Letra ${idx + 1}` });
          c.addEventListener('click', () => {
            if (resuelto) return;
            confirmar();
            sel = idx;
            pintar();
          });
          casillas.push(c);
          palabra.append(c);
        }
        casillasEl.append(palabra);
      });

      const guardar = () => ctx.guardarExtra({ letras, bien, fallos });
      const pintar = () => {
        intentosEl.textContent = resuelto ? '' : 'Intentos: ' + '●'.repeat(MAX_FALLOS - fallos) + '○'.repeat(fallos);
        casillas.forEach((c, k) => {
          const actual = k === sel && provisional ? provisional : letras[k];
          c.textContent = actual || '';
          c.classList.toggle('bien', bien[k]);
          c.classList.toggle('activa', k === sel && !resuelto);
          c.classList.toggle('provisional', k === sel && !!provisional);
        });
      };
      const siguienteLibre = (desde) => {
        for (let d = 1; d <= total; d++) {
          const k = (desde + d) % total;
          if (!bien[k]) return k;
        }
        return -1;
      };
      const comprobarCasilla = async (k) => {
        const letra = letras[k];
        if (!letra) return;
        const ok = await ctx.comprobar('MOVIL' + k + letra, HASH_LETRAS_MOVIL[k]);
        if (letras[k] !== letra) return; // cambió mientras se comprobaba
        bien[k] = ok;
        if (ok) {
          if (sel === k) sel = siguienteLibre(k);
        } else {
          fallos++;
          casillas[k].classList.remove('mal');
          void casillas[k].offsetWidth;
          casillas[k].classList.add('mal');
          if (fallos >= MAX_FALLOS) {
            // 3 fallos: el móvil se bloquea y borra todo el mensaje
            fallos = 0;
            letras.fill('');
            bien.fill(false);
            sel = 0;
            estadoPantalla.textContent = '⚠ 3 FALLOS · MENSAJE BORRADO';
            movilEl.classList.remove('borrado');
            void movilEl.offsetWidth;
            movilEl.classList.add('borrado');
            setTimeout(() => { if (!resuelto) estadoPantalla.textContent = 'MENSAJE SIN ENVIAR'; }, 2500);
          }
        }
        guardar();
        pintar();
        if (bien.every(Boolean) && !resuelto) {
          resuelto = true;
          sel = -1;
          estadoPantalla.textContent = '✔ MENSAJE RECUPERADO';
          movilEl.classList.add('acierto');
          pintar();
        }
      };
      function confirmar() {
        clearTimeout(temporizador);
        if (ultima && provisional && sel >= 0 && !bien[sel]) {
          letras[sel] = provisional;
          const k = sel;
          guardar();
          comprobarCasilla(k);
        }
        ultima = null;
        pulsaciones = 0;
        provisional = '';
        pintar();
      }

      const teclado = h('div', { class: 'movil-teclado' });
      TECLAS.forEach((t) => {
        const etiqueta = t.num === '*' ? 'borrar' : t.num === '#' ? 'limpiar' : t.num === '0' ? '␣' : t.letras;
        const b = h('button', { class: 'movil-tecla' + (t.huella ? ` huella huella-${t.huella}` : ''), type: 'button', style: `--giro:${(t.num.charCodeAt(0) * 37) % 360}deg` }, [
          h('span', { class: 'num' }, t.num),
          h('span', { class: 'letras' }, etiqueta),
        ]);
        b.addEventListener('click', () => {
          if (resuelto) return;
          if (t.num === '*') {
            // borra la casilla seleccionada (si no está en verde)
            clearTimeout(temporizador);
            ultima = null; pulsaciones = 0; provisional = '';
            if (sel >= 0 && !bien[sel]) letras[sel] = '';
            guardar();
            return pintar();
          }
          if (t.num === '#') {
            // borra todas las casillas que no están en verde
            clearTimeout(temporizador);
            ultima = null; pulsaciones = 0; provisional = '';
            letras.forEach((_, k) => { if (!bien[k]) letras[k] = ''; });
            guardar();
            return pintar();
          }
          if (t.num === '0') {
            // espacio: salta al principio de la palabra siguiente
            confirmar();
            let inicio = 0;
            const inicios = PALABRAS_MOVIL.map((n) => { const i0 = inicio; inicio += n; return i0; });
            const sig = inicios.find((i0) => i0 > sel);
            sel = sig !== undefined ? sig : inicios[0];
            if (bien[sel]) { const l = siguienteLibre(sel); if (l >= 0) sel = l; }
            return pintar();
          }
          if (t.num === '1' || sel < 0) return;
          if (ultima !== t.num) confirmar();
          ultima = t.num;
          pulsaciones++;
          provisional = t.letras[(pulsaciones - 1) % t.letras.length];
          pintar();
          clearTimeout(temporizador);
          temporizador = setTimeout(confirmar, 1000);
        });
        teclado.append(b);
      });

      const movilEl = h('div', { class: 'movil' + (resuelto ? ' acierto' : '') }, [h('div', { class: 'movil-pantalla' }, [estadoPantalla, casillasEl, intentosEl]), teclado]);
      pintar();
      el.append(movilEl, h('p', { class: 'nota-pequena centro' }, 'Toca una casilla para elegir dónde escribir · ✱ borra la casilla · # borra todo lo que no está en verde · 3 fallos y se borra todo'));
    },
    pregunta: '¿Dónde te pide Jaime que mires?',
    placeholder: 'Respuesta',
    // Palabra clave: ESPEJO (también valen EL ESPEJO y MIRA EL ESPEJO)
    hash: [
      'd2760ee2c196461c69baa1e16380446d58519daa5b8e2ad999ce688a4a153ccb',
      '2bf0124b95b85e69ec669f621539a591047ec92524729096004498697f475fe8',
      'a82bd21c942e1b14c35c234e796c26e2006282b723a8ce14162583d899b16c9d',
    ],
    pistas: [
      'Para escribir una letra se pulsaba su tecla varias veces: 2 = A, 22 = B, 222 = C… y el 0 era el espacio. Fíjate en qué teclas tienen huellas: las letras del mensaje solo pueden salir de ellas. Puedes ir probando letra a letra en cada casilla: las que aciertes se quedan en verde.',
      'La científica ha conseguido el registro completo de pulsaciones (los bloques de 4 son solo el formato del informe, ignóralos): 6444 7772 0335 5503 3777 7733 5666',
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
  // Adivinanza del espejo: las letras de "borrar" (posiciones por línea) salen difuminadas por el vaho
  const LINEAS_ESPEJO = [
    { texto: 'Cinco cuerdas tengo y nadie me toca,', borrar: [1, 4, 8, 12, 17, 22, 27, 31] },
    { texto: 'en mí se posan pájaros sin alas:', borrar: [0, 6, 9, 13, 16, 21, 25, 29] },
    { texto: 'unos negros, otros blancos, y alguno con cola.', borrar: [2, 6, 10, 14, 19, 24, 30, 34, 38, 43] },
    { texto: 'Una clave me abre sin tener cerradura.', borrar: [1, 5, 8, 12, 15, 19, 24, 29, 33] },
    { texto: '¿Qué soy?', borrar: [2, 6], firma: true },
  ];

  const espejo = {
    titulo: 'El espejo del calabozo',
    icono: '🪞',
    historia:
      'Esto es lo que se ve en el espejo de la celda de Jaime, desde fuera. Lo escribió con el dedo cuando el espejo estaba empañado, ' +
      'pero el vaho se ha ido y <b>algunas letras casi han desaparecido</b>. Es una adivinanza.',
    render(el) {
      const texto = h('div', { class: 'espejo-texto' });
      LINEAS_ESPEJO.forEach((linea) => {
        const p = h('p', { class: linea.firma ? 'firma-espejo' : '' });
        [...linea.texto].forEach((c, k) => {
          p.append(linea.borrar.includes(k) && c.trim() ? h('span', { class: 'borrada' }, c) : c);
        });
        texto.append(p);
      });
      el.append(h('div', { class: 'espejo empanado' }, [texto]));
    },
    pregunta: '¿Cuál es la respuesta a la adivinanza?',
    placeholder: 'Respuesta',
    // PENTAGRAMA, UN PENTAGRAMA o EL PENTAGRAMA
    hash: [
      'da1339af635f7b1ef86430ddb24dc8f2c5044a7e6c6d688ff3f53dde05dd1f1b',
      '15069b52d4ccf2e3fcafeebbc98ad38e963901a39a936424fa28030bca3aa805',
      '691a95e909ce3ce4c3fba60da4b3a5c814ad3363560775bcfb597371bbf5f322',
    ],
    pistas: [
      'Está escrito al revés: ponte delante de un espejo de verdad con el móvil, o haz una captura y voltéala. Las letras borrosas tendrás que deducirlas por el sentido de la frase.',
      'Tiene que ver con la música. Las "cinco cuerdas" son líneas, los "pájaros" que se posan en ellas son notas (negras, blancas, corcheas…) y la clave es la de sol.',
    ],
    recompensa: {
      letra: 'G',
      texto:
        'Un pentagrama… ¡música! Los agentes han vuelto a revisar el maletín y han encontrado un <b>doble fondo</b>. ' +
        'Dentro hay una <b>cajita de música</b> que toca una melodía muy corta. Jaime nunca da puntada sin hilo…',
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
    titulo: 'La cajita de música',
    icono: '🎵',
    historia:
      'En el doble fondo del maletín había una <b>cajita de música</b> antigua, con una etiqueta en la base. Al abrirla suena una melodía de cuatro notas. ' +
      'Escúchala y trata de reproducirla en el piano: las notas que toques quedarán apuntadas en el pentagrama.',
    render(el) {
      const tuyo = pentagrama([], { fantasma: true });
      let tocadas = [];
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
      const escuchar = h('button', { class: 'btn', type: 'button' }, '🎵 Abrir la cajita de música');
      escuchar.addEventListener('click', () => {
        MELODIA.forEach((p, i) => {
          const n = NOTAS.find((x) => x.paso === p);
          try { tono(n.freq, i * 0.7, 0.6, 'triangle', 0.3); } catch (e) {}
        });
      });
      const borrar = h('button', { class: 'enlace', type: 'button' }, 'Borrar mis notas');
      borrar.addEventListener('click', () => {
        tocadas = [];
        tuyo.dibujar(tocadas);
      });
      const etiqueta = h('div', { class: 'etiqueta-cajita' }, [
        h('div', { class: 'etiqueta-marca' }, 'Wm. Hartley & Sons · Music Boxes'),
        h('div', { class: 'etiqueta-ciudad' }, 'Covent Garden · London · 1897'),
        h('div', { class: 'etiqueta-nota' }, 'Some notes are better written than sung.'),
      ]);
      el.append(
        etiqueta,
        h('div', { class: 'centro' }, [escuchar]),
        h('div', { class: 'papel' }, [h('div', { class: 'doc-cabecera' }, 'Tus notas (las últimas 4)'), tuyo]),
        piano,
        borrar
      );
    },
    pregunta: '¿Qué palabra esconde la melodía?',
    placeholder: 'Palabra',
    hash: '7d061fe58dd295bf97bf2e0a39313be7590258b4c07b22b8d90bf26806cda032',
    pistas: [
      '¿Sabías que en otros países las notas no se llaman Do, Re, Mi…?',
      'En la notación inglesa cada nota se escribe con una letra. La melodía es Do – La – Fa – Mi. La primera es la nota más grave del piano.',
    ],
    recompensa: {
      letra: 'O',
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
    icono: '☕️',
    historia:
      'En el bolsillo de Jaime había este ticket. Los precios no aparecen, solo estas cuentas. ' +
      'Cada producto vale un número entero de euros, entre 1 y 9.',
    render(el) {
      const linea = (izq, der) => h('div', { class: 'ticket-linea' }, [h('span', {}, izq), h('span', {}, der)]);
      el.append(
        h('div', { class: 'ticket' }, [
          h('div', { class: 'ticket-titulo' }, 'CAFETERÍA EL CALCETÍN'),
          h('div', { class: 'ticket-sub' }, 'C/ del Belén, 24 · Mesa 7'),
          h('div', { class: 'ticket-sep' }),
          linea('☕️ × 🥐 + 🍩', '= 12'),
          linea('🥐 + 🍪 × 🍩 − ☕️', '= 5'),
          linea('🍩 × 🍩 × 🥐 − ☕️ × ☕️', '= 16'),
          linea('(☕️ + 🍪) × 🍩 − 🥐', '= 1'),
          h('div', { class: 'ticket-sep' }),
          h('div', { class: 'ticket-total' }, [h('span', {}, 'CÓDIGO TAQUILLA'), h('span', {}, '☕️ 🥐 🍪 🍩')]),
          h('div', { class: 'ticket-sub' }, '¡Gracias por su visita!'),
        ])
      );
    },
    pregunta: 'Código de la taquilla (4 cifras)',
    placeholder: '0000',
    numerico: true,
    hash: '376031dc30bb12ec5b5f322a94f7a351c68712e5a922e6d6de6a6159b76c97f0',
    pistas: [
      'Si las cuentas no te cuadran, recuerda lo que te enseñaron en el colegio: primero los paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas. Ninguna línea se resuelve sola: tendrás que combinarlas o probar valores.',
      '☕ = 2 y 🍩 = 2. Con eso, la primera línea te da 🥐 y la segunda 🍪. El código se forma poniendo los cuatro valores seguidos en el orden del ticket.',
    ],
    recompensa: {
      letra: 'N',
      texto:
        '2512… ¡el día de Navidad! La taquilla se abrió. Dentro había una <b>sopa de letras</b> ' +
        'con las palabras que Jaime repetía durante el interrogatorio. ' +
        'Dicen que, al tacharlas, <b>las letras que sobran</b> dan una orden.',
    },
  };

  // ------------------------------------------------------------------
  // 9. Sopa de letras → ORDENALAS
  // ------------------------------------------------------------------
  const SOPA = [
    'ANOICARALCED', 'RODSRDDRUETN', 'COAAOALOPAES', 'HGDCTHZTATSO',
    'IINROOCCNNTT', 'VDAUBMEEEVIE', 'OOCAERIPPEGR', 'CCLVTDPSISOC',
    'LAAIELENASOE', 'CLJPATRIARTS', 'COXCOMISARIA', 'SEAALLURTAPO',
  ];
  const PALABRAS_SOPA = [
    'ACERTIJO', 'ARCHIVO', 'CALABOZO', 'CANDADO', 'CLAVE', 'COARTADA', 'CODIGO', 'COMISARIA', 'COMISARIO', 'DECLARACION',
    'EXPEDIENTE', 'INSPECTORA', 'LUPA', 'PATRULLA', 'PISTA', 'PLACA', 'SECRETO', 'SOSPECHOSO', 'TESTIGO',
  ];

  const sopa = {
    titulo: 'La sopa de letras',
    icono: '🔎',
    historia:
      'Durante el interrogatorio, Jaime no paraba de repetir palabras sueltas. Están todas escondidas aquí, ' +
      'pero nadie apuntó cuáles eran. Encuéntralas y toca sus letras para tacharlas. ' +
      'Las <b>letras que sobren</b>, leídas en orden (de izquierda a derecha y de arriba abajo), forman la respuesta.',
    render(el, ctx) {
      const marcadas = new Set(ctx.cargarExtra() || []);
      const grid = h('div', { class: 'sopa', style: `--n:${SOPA.length}` });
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
      const quedan = h('p', { class: 'nota-pequena centro' }, '');
      const contar = () => {
        const n = SOPA.length * SOPA[0].length - grid.querySelectorAll('.marcada').length;
        quedan.textContent = `Letras sin tachar: ${n}`;
      };
      grid.addEventListener('click', contar);
      contar();
      el.append(grid, quedan);
    },
    pregunta: '¿Qué dicen las letras que sobran?',
    placeholder: 'Mensaje',
    // ORDENA LAS NUEVE LETRAS (también vale ORDÉNALAS)
    hash: [
      'c70c995f3ff298760ba3024cc11e6b3ebb75b14747d09f57f8bf60fd6cda0ada',
      'e646c1ca666b537a7b297b24df6af907221ace9775d6556985756e03689a074a',
    ],
    pistas: [
      'Hay 19 palabras, todas relacionadas con un caso policial. Pueden ir en las 8 direcciones (también al revés y en diagonal) y algunas se cruzan y comparten letras. Cuando las tengas todas, quedarán exactamente 20 letras sin tachar.',
      { texto: 'Estas son las palabras que buscas:', lista: PALABRAS_SOPA },
    ],
    recompensa: {
      letra: 'I',
      texto:
        '"ORDENA LAS NUEVE LETRAS". Las letras que has ido recuperando en cada prueba son las ' +
        '<b>letras del candado del maletín</b>, pero desordenadas. Ya tienes las 9.',
    },
  };

  // ------------------------------------------------------------------
  // 10. El maletín (candado de 9 letras) → IGNORANTE
  // ------------------------------------------------------------------
  const maletin = {
    titulo: 'El maletín',
    icono: '💼',
    final: true,
    historia:
      'Ha llegado el momento. El candado del maletín tiene <b>9 ruedas de letras</b>. ' +
      'Ordena las letras que has recuperado para formar la contraseña. Jaime dijo en su declaración que no quería decirla delante de los agentes porque se reirían de él…',
    pregunta: 'Combinación del candado',
    hash: '04158fe66dc5b16e961a169c53f7203463e5b8c617360a95d946251fa594f473',
    pistas: [
      'Es lo contrario de un sabio… y tiene mucho que ver con lo que hay dentro del maletín. Usa todas las letras: T, N, A, R, E, G, O, N, I.',
      'Empieza por I y termina por E.',
    ],
  };

  window.ACERTIJOS = [declaracion, reloj, morse, crucigrama, movil, espejo, partitura, ticket, sopa, maletin];
})();
