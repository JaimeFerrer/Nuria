(function () {
  const { h, comprobar, descifrar } = window.UTIL;
  const C = window.CONFIG;
  const A = window.ACERTIJOS;
  const app = document.getElementById('app');
  document.title = `${C.brigadaSiglas} · Expediente`;
  const CLAVE_ESTADO = 'expediente-maletin-v1';

  // ------------------------------------------------------------------
  // Estado (se guarda en el móvil para no perder el progreso)
  // ------------------------------------------------------------------
  const estadoInicial = { dentro: false, intro: false, resueltos: [], pistas: {}, extra: {}, vista: 'tablero', actual: 0 };
  let estado;
  try {
    estado = Object.assign({}, estadoInicial, JSON.parse(localStorage.getItem(CLAVE_ESTADO) || '{}'));
  } catch (e) {
    estado = { ...estadoInicial };
  }
  const guardar = () => localStorage.setItem(CLAVE_ESTADO, JSON.stringify(estado));
  const resuelto = (i) => estado.resueltos.includes(i);
  const desbloqueado = (i) => i === 0 || resuelto(i - 1);
  const letrasConseguidas = () => A.slice(0, 9).map((a, i) => (resuelto(i) ? a.recompensa.letra : null));

  const FALLOS = [
    'El comisario niega con la cabeza. Eso no es.',
    'Respuesta incorrecta. Jaime sigue entre rejas…',
    'El agente de guardia bosteza. Prueba otra vez.',
    'Nope. El maletín ni se inmuta.',
    'Casi… (o no). Inténtalo de nuevo.',
  ];
  const fallo = () => FALLOS[Math.floor(Math.random() * FALLOS.length)];

  // ------------------------------------------------------------------
  // Utilidades de interfaz
  // ------------------------------------------------------------------
  // ------------------------------------------------------------------
  // Instalar en la pantalla de inicio
  // ------------------------------------------------------------------
  let avisoInstalar = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    avisoInstalar = e;
  });
  window.addEventListener('appinstalled', () => document.querySelectorAll('.instalar').forEach((x) => x.remove()));

  function botonInstalar() {
    const instalada = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (instalada) return h('span', { class: 'instalar', hidden: '' });
    const b = h('button', { class: 'btn btn-grande btn-instalar', type: 'button' }, '📲 Instalar la app en el móvil');
    const ayuda = h('p', { class: 'nota-pequena instalar-ayuda', hidden: '' });
    ayuda.innerHTML = 'Abre el menú de Chrome <b>⋮</b> (arriba a la derecha) y pulsa <b>«Instalar aplicación»</b> o <b>«Añadir a pantalla de inicio»</b>.';
    b.addEventListener('click', async () => {
      if (avisoInstalar) {
        avisoInstalar.prompt();
        const r = await avisoInstalar.userChoice.catch(() => null);
        avisoInstalar = null;
        if (r && r.outcome === 'accepted') caja.remove();
      } else {
        ayuda.hidden = false;
      }
    });
    const caja = h('div', { class: 'instalar' }, [
      b,
      h('p', { class: 'nota-pequena instalar-sub' }, 'Tendrás el expediente en tu pantalla de inicio, como una app más.'),
      ayuda,
    ]);
    return caja;
  }

  function limpiar() {
    app.innerHTML = '';
    window.scrollTo(0, 0);
  }

  // Logo de la brigada: imagen de CONFIG.logo o, si no hay, una estrella
  function logo(tag, clase) {
    if (!C.logo) return h(tag, { class: clase }, '★');
    const el = h(tag, { class: clase + ' con-imagen' });
    const img = h('img', { src: C.logo, alt: 'Logo de la brigada' });
    img.addEventListener('error', () => {
      el.classList.remove('con-imagen');
      el.textContent = '★';
    });
    el.append(img);
    return el;
  }

  function barraSuperior() {
    const n = estado.resueltos.length;
    return h('header', { class: 'barra' }, [
      h('div', { class: 'barra-titulo' }, [
        logo('span', 'placa'),
        h('div', {}, [h('div', { class: 'barra-org' }, C.brigadaSiglas), h('div', { class: 'barra-exp' }, `Expediente ${C.expediente}`)]),
      ]),
      h('div', { class: 'barra-progreso' }, `${n}/10`),
    ]);
  }

  function bolsaPruebas() {
    const letras = letrasConseguidas();
    return h('div', { class: 'bolsa' }, [
      h('div', { class: 'bolsa-titulo' }, 'Bolsa de pruebas · letras recuperadas'),
      h('div', { class: 'bolsa-letras' }, letras.map((l) => h('span', { class: 'bolsa-letra' + (l ? ' tiene' : '') }, l || '?'))),
    ]);
  }

  function modal(contenido, botones) {
    const fondo = h('div', { class: 'modal-fondo' });
    const caja = h('div', { class: 'modal' }, contenido);
    const pie = h('div', { class: 'modal-botones' });
    botones.forEach(([texto, accion, clase]) => {
      const b = h('button', { class: 'btn ' + (clase || '') }, texto);
      b.addEventListener('click', () => {
        fondo.remove();
        accion && accion();
      });
      pie.append(b);
    });
    caja.append(pie);
    fondo.append(caja);
    document.body.append(fondo);
  }

  function cinta(texto) {
    return h('div', { class: 'cinta' }, h('span', {}, `${texto} · ${texto} · ${texto} · ${texto} · ${texto}`));
  }

  // ------------------------------------------------------------------
  // Pantalla 1: acceso con número de expediente
  // ------------------------------------------------------------------
  function pantallaLogin() {
    limpiar();
    const input = h('input', { class: 'campo', placeholder: 'Ej.: XX-0000', autocomplete: 'off', autocapitalize: 'characters' });
    const error = h('p', { class: 'error' }, '');
    const btn = h('button', { class: 'btn btn-grande' }, 'Acceder al expediente');
    const intentar = async () => {
      if (await comprobar(input.value, C.expedienteHash)) {
        estado.dentro = true;
        guardar();
        render();
      } else {
        error.textContent = 'Número de expediente no válido. Lo encontrarás en la notificación que has recibido.';
        input.classList.add('temblor');
        setTimeout(() => input.classList.remove('temblor'), 500);
      }
    };
    btn.addEventListener('click', intentar);
    input.addEventListener('keydown', (e) => e.key === 'Enter' && intentar());

    app.append(
      cinta('NO PASAR'),
      h('main', { class: 'login' }, [
        logo('div', 'escudo'),
        h('h1', {}, C.brigadaNombre),
        h('p', { class: 'sub' }, C.brigadaSubtitulo),
        h('div', { class: 'tarjeta' }, [
          h('label', { class: 'etiqueta' }, 'Número de expediente'),
          input,
          error,
          btn,
        ]),
        botonInstalar(),
        h('p', { class: 'nota-pequena centro' }, 'Toda actividad en este sistema queda registrada.'),
      ]),
      cinta('NO PASAR')
    );
  }

  // ------------------------------------------------------------------
  // Pantalla 2: introducción / historia
  // ------------------------------------------------------------------
  function pantallaIntro() {
    limpiar();
    const btn = h('button', { class: 'btn btn-grande' }, 'Acepto colaborar con la investigación');
    btn.addEventListener('click', () => {
      estado.intro = true;
      guardar();
      render();
    });
    app.append(
      barraSuperior(),
      h('main', { class: 'contenido' }, [
        h('div', { class: 'documento maquina' }, [
          h('div', { class: 'doc-cabecera' }, 'COMUNICACIÓN URGENTE — CONFIDENCIAL'),
          h('p', {}, `Estimada ${C.investigadora}:`),
          h('p', { html: `El pasado 24 de diciembre, <b>${C.detenido}</b> fue detenido en posesión de un <b>maletín sospechoso</b> cerrado con un candado de letras. El detenido reconoce que el maletín es suyo, aunque asegura que su contenido no supone ninguna amenaza para la seguridad nacional. Sin embargo, se niega a revelar qué hay en su interior.` }),
          h('p', { html: 'Nuestros expertos llevan horas intentando abrirlo sin éxito. Sin embargo, el detenido insiste en que <b>solo tú</b> serás capaz de seguir las pistas que ha ido dejando.' }),
          h('p', { html: 'El caso consta de <b>10 pruebas</b>. Cada prueba resuelta te dará una <b>letra del candado</b> y la pista para continuar. Si te atascas, cada prueba tiene ayudas, pero el comisario lleva la cuenta.' }),
          h('p', {}, 'Abre el maletín y demuestra su inocencia. El tiempo corre: la cena de Navidad se enfría.'),
          h('div', { class: 'doc-firma' }, C.firmaComisario),
          h('div', { class: 'sello' }, ['URGENTE', h('br'), '24·12']),
        ]),
        btn,
      ])
    );
  }

  // ------------------------------------------------------------------
  // Pantalla 3: tablero de pruebas
  // ------------------------------------------------------------------
  function pantallaTablero() {
    limpiar();
    const lista = h('div', { class: 'tablero' });
    A.forEach((a, i) => {
      const ok = resuelto(i);
      const abierto = desbloqueado(i);
      const b = h('button', { class: 'prueba' + (ok ? ' resuelta' : '') + (abierto ? '' : ' bloqueada'), type: 'button' }, [
        h('span', { class: 'prueba-num' }, String(i + 1).padStart(2, '0')),
        h('span', { class: 'prueba-icono' }, abierto ? a.icono : '🔒'),
        h('span', { class: 'prueba-titulo' }, abierto ? a.titulo : 'Prueba bloqueada'),
        h('span', { class: 'prueba-estado' }, ok ? (a.final ? '✔' : a.recompensa.letra) : abierto ? '›' : ''),
      ]);
      if (abierto) {
        b.addEventListener('click', () => {
          estado.vista = a.final && ok ? 'final' : 'acertijo';
          estado.actual = i;
          guardar();
          render();
        });
      }
      lista.append(b);
    });

    app.append(
      barraSuperior(),
      h('main', { class: 'contenido' }, [
        h('h2', { class: 'titulo-seccion' }, 'Pruebas del caso'),
        bolsaPruebas(),
        lista,
        botonInstalar(),
        h('button', { class: 'enlace', type: 'button', id: 'releer' }, 'Releer la comunicación de la policía'),
      ])
    );
    document.getElementById('releer').addEventListener('click', () => {
      estado.intro = false;
      guardar();
      render();
    });
  }

  // ------------------------------------------------------------------
  // Pantalla 4: un acertijo
  // ------------------------------------------------------------------
  function pantallaAcertijo(i) {
    limpiar();
    const a = A[i];
    const ctx = {
      comprobar,
      cargarExtra: () => estado.extra[i],
      guardarExtra: (v) => {
        estado.extra[i] = v;
        guardar();
      },
      // permite que un acertijo se dé por resuelto desde dentro (p. ej. el móvil)
      resolver: () => {
        if (!resuelto(i)) estado.resueltos.push(i);
        guardar();
        celebrar(a, i);
      },
    };

    const volver = h('button', { class: 'enlace volver', type: 'button' }, '‹ Volver a las pruebas');
    volver.addEventListener('click', () => {
      estado.vista = 'tablero';
      guardar();
      render();
    });

    const cuerpo = h('div', { class: 'acertijo-cuerpo' });
    const seccion = h('main', { class: 'contenido' }, [
      volver,
      h('div', { class: 'acertijo-cabecera' }, [
        h('span', { class: 'acertijo-num' }, `Prueba ${i + 1} de 10`),
        h('h2', {}, `${a.icono} ${a.titulo}`),
      ]),
      h('p', { class: 'historia', html: a.historia }),
      cuerpo,
    ]);

    if (a.final) {
      renderCandado(cuerpo, a, i);
    } else {
      a.render(cuerpo, ctx);
      seccion.append(formularioRespuesta(a, i));
    }

    seccion.append(bloquePistas(a, i));
    if (resuelto(i) && !a.final) {
      seccion.append(
        h('div', { class: 'recompensa-fija' }, [
          h('div', { class: 'etiqueta' }, `Resuelta · Letra conseguida: ${a.recompensa.letra}`),
          h('p', { html: a.recompensa.texto }),
        ])
      );
    }
    app.append(barraSuperior(), seccion);
  }

  function formularioRespuesta(a, i) {
    const input = h('input', {
      class: 'campo',
      placeholder: a.placeholder || 'Respuesta',
      autocomplete: 'off',
      autocapitalize: 'characters',
      spellcheck: 'false',
      inputmode: a.numerico ? 'numeric' : 'text',
    });
    const msg = h('p', { class: 'error' }, '');
    const btn = h('button', { class: 'btn' }, 'Comprobar');
    const intentar = async () => {
      if (!input.value.trim()) return;
      if (await comprobar(input.value, a.hash)) {
        if (!resuelto(i)) estado.resueltos.push(i);
        guardar();
        celebrar(a, i);
      } else {
        msg.textContent = fallo();
        input.classList.add('temblor');
        setTimeout(() => input.classList.remove('temblor'), 500);
      }
    };
    btn.addEventListener('click', intentar);
    input.addEventListener('keydown', (e) => e.key === 'Enter' && intentar());
    return h('div', { class: 'respuesta' }, [h('label', { class: 'etiqueta' }, a.pregunta), h('div', { class: 'fila' }, [input, btn]), msg]);
  }

  function bloquePistas(a, i) {
    const usadas = estado.pistas[i] || 0;
    const caja = h('div', { class: 'pistas' });
    a.pistas.forEach((p, k) => {
      if (k >= usadas) return;
      // Una ayuda puede ser texto o { texto, lista }: la lista sale como palabras que se pueden tachar
      if (typeof p === 'string') {
        caja.append(h('div', { class: 'pista' }, [h('b', {}, `Ayuda ${k + 1}: `), p]));
        return;
      }
      if (p.alfabeto) {
        // alfabeto en cuadrícula, con el número de cada letra, para poder contar posiciones
        const rejilla = h('div', { class: 'pista-alfabeto' });
        [...p.alfabeto].forEach((letra, n) =>
          rejilla.append(h('span', { class: 'pista-letra' }, [h('b', {}, letra), h('small', {}, String(n + 1))]))
        );
        caja.append(h('div', { class: 'pista' }, [h('b', {}, `Ayuda ${k + 1}: `), p.texto, rejilla]));
        return;
      }
      const claveGuardado = `pista-${i}-${k}`;
      const tachadas = new Set(estado.extra[claveGuardado] || []);
      const lista = h('div', { class: 'sopa-lista' });
      p.lista.forEach((palabra) => {
        const chip = h('span', { class: 'sopa-palabra' + (tachadas.has(palabra) ? ' hecha' : '') }, palabra);
        chip.addEventListener('click', () => {
          if (tachadas.has(palabra)) tachadas.delete(palabra);
          else tachadas.add(palabra);
          chip.classList.toggle('hecha');
          estado.extra[claveGuardado] = [...tachadas];
          guardar();
        });
        lista.append(chip);
      });
      caja.append(
        h('div', { class: 'pista' }, [
          h('b', {}, `Ayuda ${k + 1}: `),
          p.texto,
          lista,
          h('p', { class: 'nota-pequena' }, 'Toca una palabra para tacharla cuando la encuentres.'),
        ])
      );
    });
    if (usadas < a.pistas.length && !resuelto(i)) {
      const b = h('button', { class: 'btn btn-sec' }, usadas === 0 ? '💡 Pedir ayuda al comisario' : '💡 Pedir otra ayuda');
      b.addEventListener('click', () => {
        estado.pistas[i] = usadas + 1;
        guardar();
        const nuevo = bloquePistas(a, i);
        caja.replaceWith(nuevo);
      });
      caja.append(b);
    }
    return caja;
  }

  function celebrar(a, i) {
    confeti(40);
    modal(
      [
        h('div', { class: 'modal-icono' }, '🔓'),
        h('h3', {}, '¡Prueba superada!'),
        h('div', { class: 'letra-grande' }, a.recompensa.letra),
        h('p', { class: 'nota-pequena centro' }, 'Nueva letra en la bolsa de pruebas'),
        h('div', { class: 'documento' }, [h('div', { class: 'doc-cabecera' }, 'Informe del comisario'), h('p', { html: a.recompensa.texto })]),
      ],
      [
        [
          i + 1 < A.length ? `Ir a la prueba ${i + 2} ›` : 'Continuar',
          () => {
            estado.vista = 'acertijo';
            estado.actual = i + 1;
            guardar();
            render();
          },
        ],
        [
          'Ver todas las pruebas',
          () => {
            estado.vista = 'tablero';
            guardar();
            render();
          },
          'btn-sec',
        ],
      ]
    );
  }

  // ------------------------------------------------------------------
  // Prueba 10: el candado
  // ------------------------------------------------------------------
  function renderCandado(el, a, i) {
    const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const pos = estado.extra[i] || Array(9).fill(0);
    const ruedas = h('div', { class: 'candado-ruedas' });
    const msg = h('p', { class: 'error centro' }, '');

    pos.forEach((p, k) => {
      const letra = h('div', { class: 'rueda-letra' }, ABC[p]);
      const mover = (d) => {
        pos[k] = (pos[k] + d + 26) % 26;
        letra.textContent = ABC[pos[k]];
        letra.classList.remove('gira');
        void letra.offsetWidth;
        letra.classList.add('gira');
        estado.extra[i] = pos;
        guardar();
      };
      const arriba = h('button', { class: 'rueda-btn', type: 'button', 'aria-label': 'Letra anterior' }, '▲');
      const abajo = h('button', { class: 'rueda-btn', type: 'button', 'aria-label': 'Letra siguiente' }, '▼');
      arriba.addEventListener('click', () => mover(-1));
      abajo.addEventListener('click', () => mover(1));
      // deslizar con el dedo
      let y0 = null;
      letra.addEventListener('touchstart', (e) => (y0 = e.touches[0].clientY), { passive: true });
      letra.addEventListener('touchend', (e) => {
        if (y0 == null) return;
        const dy = e.changedTouches[0].clientY - y0;
        if (Math.abs(dy) > 15) mover(dy > 0 ? -1 : 1);
        y0 = null;
      });
      ruedas.append(h('div', { class: 'rueda' }, [arriba, letra, abajo]));
    });

    const faltan = 9 - letrasConseguidas().filter(Boolean).length;
    const btn = h('button', { class: 'btn btn-grande' }, '🔑 Abrir el maletín');
    btn.addEventListener('click', async () => {
      const palabra = pos.map((p) => ABC[p]).join('');
      if (await comprobar(palabra, a.hash)) {
        if (!resuelto(i)) estado.resueltos.push(i);
        estado.clave = palabra;
        estado.vista = 'final';
        guardar();
        render();
      } else {
        msg.textContent = faltan > 0 ? `El candado no cede. Aún te faltan ${faltan} letras por recuperar.` : fallo();
        ruedas.classList.add('temblor');
        setTimeout(() => ruedas.classList.remove('temblor'), 500);
      }
    });

    el.append(
      bolsaPruebas(),
      h('div', { class: 'maletin-candado' }, [h('div', { class: 'maletin-asa' }), h('div', { class: 'maletin-cuerpo' }, [ruedas])]),
      h('p', { class: 'nota-pequena centro' }, 'Usa las flechas (o desliza sobre cada letra) para girar las ruedas.'),
      msg,
      btn
    );
  }

  // ------------------------------------------------------------------
  // Pantalla final: maletín abierto + entradas
  // ------------------------------------------------------------------
  async function pantallaFinal() {
    limpiar();
    const zona = h('div', { class: 'descargas' }, h('p', { class: 'nota-pequena centro' }, 'Preparando el contenido del maletín…'));
    const volver = h('button', { class: 'enlace', type: 'button' }, 'Volver a las pruebas');
    volver.addEventListener('click', () => {
      estado.vista = 'tablero';
      guardar();
      render();
    });

    app.append(
      barraSuperior(),
      h('main', { class: 'contenido final' }, [
        h('div', { class: 'maletin-abierto' }, [
          h('div', { class: 'tapa' }),
          h('div', { class: 'interior' }, [h('div', { class: 'entrada-icono' }, '🎟️'), h('div', { class: 'entrada-icono e2' }, '🎟️')]),
          h('div', { class: 'base' }),
        ]),
        h('div', { class: 'sello-grande' }, 'INOCENTE'),
        h('div', { class: 'documento maquina' }, [
          h('div', { class: 'doc-cabecera' }, 'RESOLUCIÓN DEL CASO'),
          h('p', { html: `Gracias a la colaboración de <b>${C.investigadora}</b>, el maletín ha sido abierto y se ha comprobado la <b>inocencia</b> de ${C.detenido}. Queda en libertad sin cargos con efecto inmediato.` }),
          h('p', { html: `Contenido del maletín: <b>entradas para ${C.espectaculo}</b>.` }),
          h('div', { class: 'doc-firma' }, C.firmaComisario),
        ]),
        h('div', { class: 'carta' }, [
          ...C.mensajeFinal.split('\n').map((l) => h('p', {}, l)),
          h('p', { class: 'carta-firma' }, `— ${C.firma}`),
        ]),
        zona,
        volver,
      ])
    );
    confeti(120);
    setTimeout(() => confeti(80), 1200);

    try {
      const r = await fetch('entradas/manifest.json', { cache: 'no-store' });
      if (!r.ok) throw new Error('sin manifest');
      const manifest = await r.json();
      zona.innerHTML = '';
      zona.append(h('h3', { class: 'centro' }, 'Tus entradas'));
      const clave = estado.clave || '';
      for (const item of manifest.archivos) {
        const b = h('button', { class: 'btn btn-grande btn-oro' }, `🎟️ Ver ${item.etiqueta}`);
        b.addEventListener('click', async () => {
          b.disabled = true;
          const textoOriginal = b.textContent;
          b.textContent = 'Abriendo…';
          try {
            const paquete = await (await fetch('entradas/' + item.archivo, { cache: 'no-store' })).json();
            let claveEntradas = clave;
            if (C.claveEnvuelta) claveEntradas = await (await descifrar(C.claveEnvuelta, clave)).text();
            const blob = await descifrar(paquete, claveEntradas);
            await visorEntradas(blob, paquete.nombre);
            b.textContent = textoOriginal;
          } catch (e) {
            console.error(e);
            b.textContent = 'No se pudo abrir. Inténtalo de nuevo';
          }
          b.disabled = false;
        });
        zona.append(b);
      }
    } catch (e) {
      zona.innerHTML = '';
      zona.append(h('p', { class: 'nota-pequena centro' }, 'Las entradas te las dará Jaime en persona 😉'));
    }
  }

  // ------------------------------------------------------------------
  // Visor de entradas: muestra el PDF dentro de la app y permite
  // descargarlo o compartirlo (guardar en Archivos, WhatsApp, etc.)
  // ------------------------------------------------------------------
  function descargarBlob(blob, nombre) {
    const url = URL.createObjectURL(blob);
    const enlace = h('a', { href: url, download: nombre });
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  async function visorEntradas(blob, nombre) {
    const paginas = h('div', { class: 'visor-paginas' }, h('p', { class: 'centro' }, 'Cargando entradas…'));
    const cerrar = h('button', { class: 'visor-cerrar', 'aria-label': 'Cerrar' }, '✕');
    const descargar = h('button', { class: 'btn btn-grande btn-oro' }, '⬇ Descargar entradas');
    const archivo = new File([blob], nombre, { type: blob.type || 'application/pdf' });
    const acciones = h('div', { class: 'visor-acciones' }, descargar);
    if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
      const compartir = h('button', { class: 'btn btn-grande' }, '📤 Guardar o compartir');
      compartir.addEventListener('click', () => {
        navigator.share({ files: [archivo], title: nombre }).catch(() => {});
      });
      acciones.append(compartir);
    }
    const visor = h('div', { class: 'visor' }, [
      h('div', { class: 'visor-cabecera' }, [h('b', {}, '🎟️ Tus entradas'), cerrar]),
      paginas,
      acciones,
    ]);
    descargar.addEventListener('click', () => descargarBlob(blob, nombre));
    cerrar.addEventListener('click', () => { visor.remove(); document.body.classList.remove('sin-scroll'); });
    document.body.append(visor);
    document.body.classList.add('sin-scroll');

    try {
      const base = new URL('.', location.href);
      const pdfjs = await import(new URL('vendor/pdf.min.js?v=4.10', base).href);
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('vendor/pdf.worker.min.js?v=4.10', base).href;
      const doc = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
      paginas.innerHTML = '';
      const ancho = Math.min(paginas.clientWidth || window.innerWidth, 900);
      const ppp = Math.min(window.devicePixelRatio || 1, 3);
      for (let n = 1; n <= doc.numPages; n++) {
        const pagina = await doc.getPage(n);
        const escala = (ancho / pagina.getViewport({ scale: 1 }).width) * ppp;
        const vista = pagina.getViewport({ scale: escala });
        const lienzo = h('canvas', { class: 'visor-pagina' });
        lienzo.width = vista.width;
        lienzo.height = vista.height;
        paginas.append(lienzo);
        await pagina.render({ canvasContext: lienzo.getContext('2d'), viewport: vista }).promise;
      }
    } catch (e) {
      console.error(e);
      paginas.innerHTML = '';
      paginas.append(h('p', { class: 'centro' }, 'No se puede mostrar la vista previa en este móvil, pero puedes descargar las entradas con el botón de abajo.'));
    }
  }

  // ------------------------------------------------------------------
  // Confeti
  // ------------------------------------------------------------------
  function confeti(n) {
    const colores = ['#e3b341', '#c0392b', '#2e86de', '#27ae60', '#ffffff', '#ff7eb6'];
    for (let k = 0; k < n; k++) {
      const p = h('span', { class: 'confeti' });
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colores[k % colores.length];
      p.style.animationDuration = 2 + Math.random() * 2.5 + 's';
      p.style.animationDelay = Math.random() * 0.6 + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.append(p);
      setTimeout(() => p.remove(), 5500);
    }
  }

  // ------------------------------------------------------------------
  // Enrutado
  // ------------------------------------------------------------------
  function render() {
    if (!estado.dentro) return pantallaLogin();
    if (!estado.intro) return pantallaIntro();
    if (estado.vista === 'final' && resuelto(9)) return pantallaFinal();
    if (estado.vista === 'acertijo' && desbloqueado(estado.actual) && estado.actual < A.length) return pantallaAcertijo(estado.actual);
    return pantallaTablero();
  }

  // Reinicio oculto (para pruebas): añade ?reiniciar a la URL
  if (location.search.includes('reiniciar')) {
    localStorage.removeItem(CLAVE_ESTADO);
    history.replaceState(null, '', location.pathname);
    estado = { ...estadoInicial, pistas: {}, extra: {}, resueltos: [] };
  }

  render();
})();
