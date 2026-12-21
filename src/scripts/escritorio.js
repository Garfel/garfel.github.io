// El escritorio Barro: una sola pantalla que nunca se va.
// Las secciones y los textos se abren como ventanas encima del escritorio, sin cambiar de página:
// crecen desde el icono o el dock que se tocó, se arrastran por su barra, se minimizan al dock
// con su animación y se cierran. La dirección del navegador sigue a la ventana de enfrente,
// así que los enlaces, «atrás» y recargar siguen funcionando.
(() => {
  const raiz = document.documentElement;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const raton = matchMedia('(hover: hover) and (pointer: fine)');
  const angosto = () => innerWidth <= 640;
  const capa = document.querySelector('main.ventanas');
  const escritorio = document.querySelector('.escritorio');
  const dock = document.querySelector('.dock');
  const inicio = new URL(document.querySelector('.barra-firma').getAttribute('href'), location.href).pathname;
  const tituloInicio = document.querySelector('meta[property="og:site_name"]')?.content || document.title;
  const sonar = (t) => window.barroSonido && window.barroSonido(t);
  // Una dirección es una ventana si termina en «/» (o en «index.html» en la vista previa privada).
  const esPagina = (u) => u.pathname.endsWith('/') || u.pathname.endsWith('/index.html');
  // Los enlaces relativos (en la vista previa privada) se fijan a la dirección de su propia página,
  // porque la dirección del navegador cambia al abrir ventanas.
  const fijarEnlaces = (raizDom, base) => raizDom.querySelectorAll('a[href]').forEach((a) => {
    const h = a.getAttribute('href');
    if (!h || /^(#|[a-z]+:|\/)/i.test(h)) return;
    const u = new URL(h, base);
    a.setAttribute('href', u.pathname + u.search + u.hash);
  });
  fijarEnlaces(document, location.href);
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  let z = 20;

  /* ---------- Lo que hace cada ventana por dentro ---------------------------------------- */
  const iniciar = {
    // La lista de Think: cada texto abre su versión en el idioma elegido.
    think(v) {
      const pref = raiz.dataset.idioma;
      v.querySelectorAll('.lista-think a[data-alt-href]').forEach((a) => {
        if (!a.dataset.hrefOrig) a.dataset.hrefOrig = a.getAttribute('href');
        a.setAttribute('href', pref && a.dataset.altIdioma === pref ? new URL(a.dataset.altHref, location.origin + (v.dataset.url || location.pathname)).pathname : a.dataset.hrefOrig);
      });
    },
    // Un texto: barra de lectura, enlaces externos en otra pestaña, anclas, índice y compartir.
    escrito(v) {
      if (v.dataset.listo) return;
      v.dataset.listo = '1';
      const cuerpo = v.querySelector('.ventana-cuerpo');
      const barra = v.querySelector('.progreso');
      const prosa = v.querySelector('.prosa');
      if (!prosa) return;
      const medir = () => {
        const total = cuerpo.scrollHeight - cuerpo.clientHeight;
        barra.style.transform = `scaleX(${total > 0 ? Math.min(1, cuerpo.scrollTop / total) : 1})`;
      };
      cuerpo.addEventListener('scroll', medir, { passive: true });
      new ResizeObserver(medir).observe(cuerpo);
      prosa.querySelectorAll('a[href^="http"]').forEach((a) => {
        if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      });
      prosa.querySelectorAll('h2[id], h3[id]').forEach((h) => {
        const a = document.createElement('a');
        a.href = `#${h.id}`; a.className = 'ancla'; a.textContent = '#';
        a.setAttribute('aria-label', 'Link to this section');
        h.append(a);
      });
      const enlaces = [...v.querySelectorAll('.indice a')];
      const subtitulos = [...prosa.querySelectorAll('h2[id]')];
      if (enlaces.length) {
        const marcar = () => {
          const tope = cuerpo.getBoundingClientRect().top + cuerpo.clientHeight * 0.35;
          const actual = subtitulos.filter((h) => h.getBoundingClientRect().top < tope).pop();
          enlaces.forEach((a) => a.classList.toggle('activo', !!actual && a.getAttribute('href') === `#${actual.id}`));
        };
        cuerpo.addEventListener('scroll', marcar, { passive: true }); marcar();
      }
      const boton = v.querySelector('.compartir');
      if (boton) {
        const etiqueta = boton.textContent;
        boton.addEventListener('click', async () => {
          const datos = { title: v.dataset.doc || document.title, url: location.origin + v.dataset.url };
          try { if (navigator.share) { await navigator.share(datos); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
          try { await navigator.clipboard.writeText(datos.url); boton.textContent = boton.dataset.hecho; } catch { boton.textContent = datos.url; }
          setTimeout(() => (boton.textContent = etiqueta), 2500);
        });
      }
    },
    // Feel: un candado. Los textos viajan cifrados y se abren en el navegador de quien sepa la contraseña.
    feel(v) {
      if (v.dataset.listo) return;
      v.dataset.listo = '1';
      const caja0 = v.querySelector('.feel-raiz');
      if (!caja0) return;
      const cuerpo = v.querySelector('.ventana-cuerpo');
      const form = caja0.querySelector('.candado');
      const error = caja0.querySelector('.candado-error');
      const caja = caja0.querySelector('.feel-contenido');
      const base = location.origin + v.dataset.url;
      const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
      const deB64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u)));
      let datos = null, llave = null, sobre = null;
      const urls = new Map();
      const leerSobre = async () => sobre ??= await (await fetch(new URL(caja0.dataset.datos, base), { cache: 'no-cache' })).json();
      const derivar = async (clave) => {
        const s = await leerSobre();
        const b = await crypto.subtle.importKey('raw', new TextEncoder().encode(clave.normalize('NFC').trim().toLowerCase()), 'PBKDF2', false, ['deriveKey']);
        return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(s.sal), iterations: s.it }, b, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
      };
      const abrirLlave = async (k) => {
        const s = await leerSobre();
        const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(s.iv) }, k, b64(s.datos));
        datos = JSON.parse(new TextDecoder().decode(claro));
        llave = k;
      };
      const imagen = async (nombre) => {
        if (!urls.has(nombre)) {
          urls.set(nombre, (async () => {
            const json = caja0.dataset.formato === 'json';
            const r = await fetch(new URL(caja0.dataset.imagenes + nombre + (json ? '.json' : '.bin'), base));
            const b = json ? b64((await r.json()).b) : new Uint8Array(await r.arrayBuffer());
            const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, llave, b.slice(12));
            return URL.createObjectURL(new Blob([claro], { type: 'image/jpeg' }));
          })());
        }
        return urls.get(nombre);
      };
      const hashActual = () => (location.pathname === v.dataset.url ? location.hash : v.dataset.hash || '');
      let listaVista = false;
      const pintar = async () => {
        const h = hashActual();
        const id = decodeURIComponent(h.slice(1));
        const pieza = id && datos.piezas[id];
        const pref = raiz.dataset.idioma;
        const versionDe = (x) => {
          const p = pref && datos.piezas[x];
          const m = p && p.html.match(new RegExp('href="#([^"]+)" hreflang="' + pref + '"'));
          return m && datos.piezas[m[1]] ? m[1] : null;
        };
        const otra = pieza && versionDe(id);
        if (otra && location.pathname === v.dataset.url) { history.replaceState(history.state, '', '#' + otra); v.dataset.hash = '#' + otra; return pintar(); }
        caja.innerHTML = pieza ? pieza.html : datos.lista;
        if (pref) caja.querySelectorAll('.lista-feel a[href^="#"], .hojas a[rel]').forEach((a) => {
          const x = versionDe(decodeURIComponent(a.getAttribute('href').slice(1)));
          if (!x) return;
          a.setAttribute('href', '#' + x);
          const t = a.querySelector('.titulo, span[lang]');
          if (t) { t.textContent = datos.piezas[x].titulo; t.lang = pref; }
        });
        // Junto a cada título, cuánto se tarda en leer (venía escondido para lectores de pantalla).
        caja.querySelectorAll('.lista-feel .sr').forEach((x) => { x.className = 'largo'; x.textContent = x.textContent.replace(/^[,\s]+/, ''); });
        if (!pieza) listaVista = true;
        v.dataset.doc = pieza ? pieza.titulo + ' · Mariano Garfel' : 'Feel · Mariano Garfel';
        if (v === frente()) document.title = v.dataset.doc;
        caja.querySelectorAll('[data-cifrada]').forEach(async (el) => {
          const u = await imagen(el.dataset.cifrada);
          if (el.tagName === 'IMG') el.src = u; else el.href = u;
        });
        cuerpo.scrollTop = 0;
      };
      const numeroDe = (h) => { const p = datos && datos.piezas[decodeURIComponent(h.slice(1))]; return p ? p.n : 0; };
      let actual = hashActual();
      const pasar = () => {
        const antes = numeroDe(actual), despues = numeroDe(hashActual());
        actual = hashActual();
        if (quieto || !document.startViewTransition) return pintar();
        raiz.dataset.vt = !antes ? 'hoja-adelante' : !despues ? 'hoja-atras' : despues > antes ? 'hoja-adelante' : 'hoja-atras';
        const t = document.startViewTransition(pintar);
        t.finished.finally(() => { delete raiz.dataset.vt; });
      };
      const mostrar = async () => { form.hidden = true; caja.hidden = false; actual = hashActual(); await pintar(); };
      addEventListener('hashchange', () => {
        if (!v.isConnected || location.pathname !== v.dataset.url) return;
        v.dataset.hash = location.hash;
        guardarSesion();
        if (datos) pasar();
      });
      let toque = null;
      caja.addEventListener('touchstart', (e) => { toque = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
      caja.addEventListener('touchend', (e) => {
        if (!toque || String(getSelection())) return;
        const dx = e.changedTouches[0].clientX - toque[0], dy = e.changedTouches[0].clientY - toque[1];
        toque = null;
        if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * .6) return;
        const destino = caja.querySelector(dx < 0 ? '.hojas [rel=next]' : '.hojas [rel=prev]');
        if (destino) { enfocar(v); location.hash = destino.getAttribute('href'); }
      }, { passive: true });
      // Escribir la contraseña suena como un teclado (cada tecla un poco distinta), si la bocina está prendida.
      form.querySelector('input[name=clave]').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') return;
        sonar(e.key === 'Backspace' ? 'tecla-borrar' : e.key === ' ' ? 'tecla-espacio' : 'tecla');
      });
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        error.hidden = true;
        const campo = form.querySelector('input[name=clave]');
        try {
          const k = await derivar(campo.value);
          await abrirLlave(k);
          try { sessionStorage.setItem('feel-llave', deB64(await crypto.subtle.exportKey('raw', k))); } catch {}
          campo.value = '';
          await mostrar();
        } catch {
          error.hidden = false; campo.select();
          if (!quieto) form.querySelector('.candado-fila').animate?.([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 320 });
        }
      });
      (async () => {
        let guardada = null;
        try { guardada = sessionStorage.getItem('feel-llave'); } catch {}
        if (!guardada) return;
        try {
          const k = await crypto.subtle.importKey('raw', b64(guardada), 'AES-GCM', false, ['decrypt']);
          await abrirLlave(k);
          await mostrar();
        } catch { try { sessionStorage.removeItem('feel-llave'); } catch {} }
      })();
    },
  };
  const ponerAsas = (v) => {
    if (v.querySelector('.asa')) return;
    ['e', 's', 'w', 'se', 'sw'].forEach((d) => { const a = document.createElement('span'); a.className = 'asa asa-' + d; a.dataset.asa = d; a.setAttribute('aria-hidden', 'true'); v.append(a); });
  };
  const correr = (v) => { ponerAsas(v); const f = iniciar[v.dataset.tipo]; if (f) try { f(v); } catch (e) { console.error(e); } };

  /* ---------- Ventanas ---------------------------------------------------------------- */
  const todas = () => [...capa.querySelectorAll('.ventana:not(.cerrando)')];
  const deUrl = (u) => todas().find((v) => v.dataset.url === u);
  const visibles = () => todas().filter((v) => !v.classList.contains('minimizada'));
  const frente = () => visibles().sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
  const alDock = (app) => dock.querySelector(`a[data-dock="${app}"] .dock-icono`) || dock;

  const guardarSesion = () => {
    try {
      sessionStorage.setItem('escritorio', JSON.stringify(todas().sort((a, b) => (+a.style.zIndex || 0) - (+b.style.zIndex || 0)).map((v) => ({
        url: v.dataset.url, hash: v.dataset.hash || '', min: v.classList.contains('minimizada') ? 1 : 0,
        x: v.style.getPropertyValue('--x'), y: v.style.getPropertyValue('--y'), max: v.classList.contains('maxima') ? 1 : 0, w: v.style.width, h: v.style.height,
      }))));
    } catch {}
  };
  const estado = (extra) => ({ barro: 1, abiertas: todas().map((v) => v.dataset.url), ...extra });
  const ponerUrl = (modo, extra = {}) => {
    const v = frente();
    const destino = v ? v.dataset.url + (v.dataset.hash || '') : inicio;
    document.title = v ? v.dataset.doc || tituloInicio : tituloInicio;
    const previo = history.state && history.state.barro ? history.state : {};
    if (modo === 'push') history.pushState(estado({ arriba: v && v.dataset.url, empujado: 1, ...extra }), '', destino);
    else if (location.pathname + location.hash !== destino || modo === 'forzar') history.replaceState(estado({ arriba: previo.arriba, empujado: previo.empujado, ...extra }), '', destino);
    else history.replaceState(estado({ arriba: previo.arriba, empujado: previo.empujado, ...extra }), '');
    marcarDock();
    guardarSesion();
  };
  const marcarDock = () => {
    const f = frente();
    dock.querySelectorAll('a[data-dock]').forEach((a) => {
      const app = a.dataset.dock;
      const suyas = todas().filter((v) => v.dataset.app === app);
      a.classList.toggle('abierta', suyas.length > 0);
      a.classList.toggle('dormida', suyas.length > 0 && suyas.every((v) => v.classList.contains('minimizada')));
      // Cuántas de esta app están minimizadas: con dos o más, un numerito en el icono.
      const n = suyas.filter((v) => v.classList.contains('minimizada') || v.classList.contains('yendose')).length;
      let c = a.querySelector('.cuenta');
      if (n > 1) {
        if (!c) { c = document.createElement('span'); c.className = 'cuenta'; c.setAttribute('aria-hidden', 'true'); a.append(c); }
        c.textContent = n;
      } else c?.remove();
      if (f && f.dataset.app === app) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('.barra-menu a[data-app]').forEach((a) => {
      if (f && f.dataset.app === a.dataset.app) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  const enfocar = (v, cambiarUrl = true) => {
    if (!v) return;
    todas().forEach((w) => w.classList.toggle('inactiva', w !== v));
    if (+v.style.zIndex !== z) v.style.zIndex = ++z;
    if (cambiarUrl) ponerUrl('replace'); else { document.title = v.dataset.doc || document.title; marcarDock(); }
  };

  // Dónde aparece una ventana nueva: al centro, y cada una un poco más abajo y a la derecha que la anterior.
  const colocar = (v, guardado) => {
    if (guardado && guardado.x) { v.style.setProperty('--x', guardado.x); v.style.setProperty('--y', guardado.y); if (guardado.w) v.style.width = guardado.w; if (guardado.h) { v.style.height = guardado.h; v.style.maxHeight = 'none'; } return; }
    const W = capa.clientWidth, w = v.offsetWidth;
    const n = visibles().filter((x) => x !== v).length;
    const x = Math.max(12, Math.round((W - w) / 2 + Math.min(n, 5) * 26 - (n ? 40 : 0)));
    v.style.setProperty('--x', x + 'px');
    v.style.setProperty('--y', Math.round(14 + Math.min(n, 5) * 22) + 'px');
  };
  const centro = (r) => [r.left + r.width / 2, r.top + r.height / 2];
  const viaje = (v, desde, hacia) => {
    const r = v.getBoundingClientRect();
    const [cx, cy] = centro(r);
    const d = desde instanceof Element ? desde.getBoundingClientRect() : desde;
    const [ox, oy] = d && d.width !== undefined ? centro(d) : d ? [d.x, d.y] : [cx, cy + 40];
    const s = Math.max(0.06, Math.min(0.3, ((d && d.width) || 48) / r.width));
    return `translate(${Math.round(ox - cx)}px, ${Math.round(oy - cy)}px) scale(${s.toFixed(3)})`;
  };
  // El «genio»: la ventana sale del icono o del dock estirándose como tela por un embudo, y de
  // regreso se escurre hacia él. Se arma con una forma de muchos puntos (clip-path) que se abre
  // fila por fila, más un estirón de la ventana entera desde el punto de origen.
  const conGenio = !!(window.CSS && CSS.supports && CSS.supports('clip-path', 'polygon(0px 0px, 1px 0px, 0px 1px)'));
  const lisa = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const genio = (v, desde, abrirla, duracion) => {
    const r = v.getBoundingClientRect();
    const w = r.width, h = r.height;
    if (!w || !h) return null;
    const d = desde instanceof Element ? desde.getBoundingClientRect() : null;
    const ox = d ? d.left + d.width / 2 : r.left + w / 2;
    const oy = d ? d.top + d.height / 2 : innerHeight;
    const tam = d ? Math.max(24, Math.min(d.width, d.height)) : 48;
    const lx = ox - r.left, ly = oy - r.top;
    const vertical = Math.abs(ly - h / 2) / h >= Math.abs(lx - w / 2) / w;
    const largo = vertical ? w : h;              // el ancho que se aprieta
    const c = Math.min(largo, Math.max(0, vertical ? lx : ly));
    const lejos = vertical ? (ly > h / 2 ? 0 : 1) : (lx > w / 2 ? 0 : 1); // qué orilla sale primero
    const fmin = Math.max(0.04, Math.min(0.35, tam / largo));
    const FILAS = 14, CUADROS = 22;
    const cuadros = [];
    for (let k = 0; k <= CUADROS; k++) {
      const t = k / CUADROS;
      // abrir: arranca rápido y se asienta; minimizar: se acelera hacia el dock.
      const p = abrirla ? 1 - Math.pow(1 - t, 2.6) : 1 - lisa(0, 1, t) * (0.65 + 0.35 * t);
      const ida = [], vuelta = [];
      for (let i = 0; i <= FILAS; i++) {
        const y = i / FILAS;
        const cerca = Math.abs(y - lejos);       // 0 en la orilla lejana, 1 junto al icono
        const q = lisa(0, 1, p * 1.75 - cerca * 0.75);
        const f = lerp(fmin, 1, q);
        const a = (c * (1 - f)).toFixed(1), b = (c + (largo - c) * f).toFixed(1);
        const pos = (y * (vertical ? h : w)).toFixed(1);
        if (vertical) { ida.push(`${a}px ${pos}px`); vuelta.unshift(`${b}px ${pos}px`); }
        else { ida.push(`${pos}px ${a}px`); vuelta.unshift(`${pos}px ${b}px`); }
      }
      // A lo largo: la orilla lejana sale primero y la cercana se queda pegada al icono un rato;
      // a lo ancho se abre después. Todo con origen en la esquina, para mover las dos orillas a mano.
      const H = vertical ? h : w, s0 = vertical ? ly : lx;
      const yf = lejos * H, yn = (1 - lejos) * H;
      const far = lerp(s0, yf, lisa(0, 0.7, p)), near = lerp(s0, yn, lisa(0.3, 1, p));
      const esc = Math.max(0.002, (near - far) / (yn - yf)), tras = far - esc * yf;
      const eb = lerp(Math.min(1, fmin * 1.4), 1, lisa(0.12, 1, p));
      const t0 = vertical ? lx : ly, tr2 = t0 * (1 - eb);
      const tf = vertical
        ? `translate(${tr2.toFixed(1)}px, ${tras.toFixed(1)}px) scale(${eb.toFixed(4)}, ${esc.toFixed(4)})`
        : `translate(${tras.toFixed(1)}px, ${tr2.toFixed(1)}px) scale(${esc.toFixed(4)}, ${eb.toFixed(4)})`;
      cuadros.push({
        offset: t,
        transform: tf,
        clipPath: `polygon(${ida.concat(vuelta).join(', ')})`,
        opacity: lisa(0, 0.22, p).toFixed(3),
      });
    }
    v.style.transformOrigin = '0 0';
    v.classList.add('en-genio');
    const an = v.animate(cuadros, { duration: duracion, easing: 'linear', fill: abrirla ? 'none' : 'forwards' });
    v._genio = an;
    // Solo limpia la animación que sigue viva: si otra la reemplazó, no le toca.
    const limpiar = () => { if (v._genio !== an) return; v._genio = null; v.style.transformOrigin = ''; v.classList.remove('en-genio'); };
    an.finished.then(abrirla ? limpiar : () => {}, limpiar);
    an.limpiar = limpiar;
    return an;
  };
  // Con «reducir movimiento» activado: solo aparece o se desvanece, sin viajar.
  const desvanecer = (v, entra, duracion = 160) => v.animate?.([{ opacity: entra ? 0 : 1 }, { opacity: entra ? 1 : 0 }], { duration: duracion, easing: 'ease-out', fill: entra ? 'none' : 'forwards' });
  const animarAbrir = (v, desde) => {
    if (!v.animate) return;
    if (quieto) return desvanecer(v, true);
    if (conGenio && genio(v, desde, true, 520)) return;
    v.animate([
      { transform: viaje(v, desde), opacity: 0 },
      { opacity: 1, offset: 0.35 },
      { transform: 'none', opacity: 1 },
    ], { duration: 460, easing: 'cubic-bezier(.16,1,.3,1)' });
  };

  const traidas = new Map();
  const traer = (u) => {
    if (!traidas.has(u)) {
      traidas.set(u, fetch(u).then(async (r) => {
        const d = new DOMParser().parseFromString(await r.text(), 'text/html');
        const v = d.querySelector('main .ventana');
        if (!v) throw new Error('sin ventana');
        return {
          v, titulo: d.title, idioma: d.documentElement.dataset.paginaIdioma,
          alternas: [...d.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.getAttribute('hreflang'), new URL(l.getAttribute('href'), location.href).pathname]),
        };
      }).catch((e) => { traidas.delete(u); throw e; }));
    }
    return traidas.get(u);
  };
  const prepararNueva = (v, carga) => {
    v.dataset.doc = carga.titulo;
    v.dataset.alternas = JSON.stringify(carga.alternas);
    if (carga.idioma) v.dataset.idioma = carga.idioma;
    v.classList.add('lista-para-abrir');
  };

  // Abrir (o traer al frente) la ventana de una dirección.
  const abrir = async (href, { desde = null, historia = true, animar = true, guardado = null } = {}) => {
    let u = new URL(href, location.href);
    let url = u.pathname;
    const ya = deUrl(url);
    if (ya) { if (ya.classList.contains('minimizada')) restaurar(ya); else { enfocar(ya); if (animar && !quieto) ya.animate?.([{ transform: 'scale(.97)' }, { transform: 'none' }], { duration: 220, easing: 'ease-out' }); } return ya; }
    raiz.classList.add('cargando');
    let carga;
    try {
      carga = await traer(url);
      // Si hay versión en el idioma elegido, se abre esa.
      const pref = raiz.dataset.idioma;
      const alt = pref && carga.idioma && carga.idioma !== pref && carga.alternas.find(([i]) => i === pref);
      if (alt && alt[1] !== url) {
        url = alt[1];
        const ya2 = deUrl(url);
        if (ya2) { raiz.classList.remove('cargando'); ya2.classList.contains('minimizada') ? restaurar(ya2) : enfocar(ya2); return ya2; }
        carga = await traer(url);
      }
    } catch {
      raiz.classList.remove('cargando');
      if (historia) location.href = href;
      return null;
    }
    raiz.classList.remove('cargando');
    if (deUrl(url)) return deUrl(url);
    const v = document.importNode(carga.v, true);
    fijarEnlaces(v, location.origin + url);
    prepararNueva(v, carga);
    v.dataset.url = url;
    if (guardado && guardado.hash) v.dataset.hash = guardado.hash;
    else if (u.hash && u.pathname === url) v.dataset.hash = u.hash;
    capa.append(v);
    colocar(v, guardado);
    if (guardado && guardado.max) v.classList.add('maxima');
    correr(v);
    v.style.zIndex = ++z;
    todas().forEach((w) => w.classList.toggle('inactiva', w !== v));
    if (animar) { animarAbrir(v, desde); sonar('abrir'); }
    if (guardado && guardado.min) { v.classList.add('minimizada'); v.setAttribute('aria-hidden', 'true'); }
    if (historia) ponerUrl('push'); else marcarDock();
    if (u.hash && !guardado) {
      const destino = v.querySelector(decodeURIComponent(u.hash).replace(/^#(.*)$/, '[id="$1"]'));
      destino?.scrollIntoView({ block: 'start' });
    }
    return v;
  };

  const cerrar = (v, { historia = true } = {}) => {
    if (!v || v.classList.contains('cerrando')) return;
    // Si esta ventana fue lo último que se abrió, cerrar es lo mismo que «atrás».
    const s = history.state;
    if (historia && s && s.barro && s.empujado && s.arriba === v.dataset.url && frente() === v) { history.back(); return; }
    v.classList.add('cerrando');
    sonar('cerrar');
    const quitar = () => {
      v.remove();
      const f = frente();
      if (f) enfocar(f, false);
      if (historia) ponerUrl('replace'); else { document.title = (frente() && frente().dataset.doc) || tituloInicio; marcarDock(); guardarSesion(); }
    };
    if (!v.animate) return quitar();
    if (quieto) return desvanecer(v, false, 140).finished.then(quitar, quitar);
    v.style.transformOrigin = '50% 40%';
    v.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.015)', opacity: 1, offset: 0.25 }, { transform: 'scale(.86)', opacity: 0 }], { duration: 230, easing: 'cubic-bezier(.4,0,.9,.6)', fill: 'forwards' }).finished.then(quitar, quitar);
  };

  const minimizar = (v) => {
    if (!v || v.classList.contains('minimizada') || v.classList.contains('yendose')) return;
    const hacia = alDock(v.dataset.app);
    // Ya cuenta como minimizada mientras va de camino al dock, por si tocan el dock enseguida.
    v.classList.add('yendose');
    v.dataset.dormida = Date.now();
    sonar('minimizar');
    const listo = () => {
      if (!v.classList.contains('yendose')) return; // la regresaron antes de llegar
      v.classList.remove('yendose');
      v.classList.add('minimizada');
      v.setAttribute('aria-hidden', 'true');
      v.getAnimations?.().forEach((a) => a.cancel());
      const f = frente();
      if (f) enfocar(f, false);
      ponerUrl('replace');
      hacia.closest?.('a')?.classList.remove('recibe');
      void hacia.offsetWidth;
      hacia.closest?.('a')?.classList.add('recibe');
    };
    if (!v.animate) return listo();
    if (quieto) return desvanecer(v, false).finished.then(listo, listo);
    const g = conGenio && genio(v, hacia, false, 480);
    if (g) return g.finished.then(() => { listo(); g.limpiar(); }, listo);
    v.animate([
      { transform: 'none', opacity: 1 },
      { opacity: 1, offset: 0.6 },
      { transform: viaje(v, hacia), opacity: 0 },
    ], { duration: 380, easing: 'cubic-bezier(.55,0,.75,.4)', fill: 'forwards' }).finished.then(listo, listo);
  };
  const restaurar = (v) => {
    v.classList.remove('minimizada', 'yendose');
    v.removeAttribute('aria-hidden');
    v.getAnimations?.().forEach((a) => a.cancel());
    enfocar(v);
    animarAbrir(v, alDock(v.dataset.app));
    sonar('abrir');
  };

  // Una app del dock o del menú: si tiene ventanas minimizadas, regresan; si su ventana está
  // enfrente, se minimiza; si está detrás, pasa al frente; y si no está, se abre.
  // Varias ventanas minimizadas de la misma app: al tocar su icono sale una pila de tarjetas
  // arriba del dock, una por ventana, y se regresa solo la que tocas.
  let pila = null;
  const cerrarPila = (rapido = false) => {
    if (!pila) return;
    const p = pila; pila = null;
    document.removeEventListener('pointerdown', fueraDePila, true);
    if (rapido || quieto || !p.animate) return p.remove();
    p.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 140, easing: 'ease-in' }).finished.then(() => p.remove(), () => p.remove());
  };
  const fueraDePila = (ev) => { if (pila && !pila.contains(ev.target) && !ev.target.closest?.('.dock a')) cerrarPila(); };
  const nombreDe = (v) => (v.querySelector('.ventana-titulo')?.textContent || v.dataset.doc || '').replace(/\s*·\s*Mariano Garfel$/, '').trim();
  const abrirPila = (a, dormidas) => {
    const misma = pila && pila.dataset.app === (a.dataset.app || a.dataset.dock);
    cerrarPila(true);
    if (misma) return;
    const en = idiomaActual() === 'en';
    pila = document.createElement('div');
    pila.className = 'pila';
    pila.dataset.app = a.dataset.app || a.dataset.dock;
    pila.setAttribute('role', 'menu');
    pila.setAttribute('aria-label', en ? 'Minimized windows' : 'Ventanas minimizadas');
    // La más reciente queda abajo, junto al dock.
    const orden = [...dormidas].sort((x, y) => (+x.dataset.dormida || 0) - (+y.dataset.dormida || 0));
    orden.forEach((v, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pila-carta'; b.setAttribute('role', 'menuitem');
      b.style.setProperty('--giro', `${((i * 7) % 5 - 2) * 0.6}deg`);
      const t = document.createElement('span'); t.className = 'pila-titulo'; t.textContent = nombreDe(v) || (en ? 'Window' : 'Ventana');
      b.append(t);
      b.addEventListener('click', () => { cerrarPila(true); restaurar(v); });
      pila.append(b);
    });
    const todas_ = document.createElement('button');
    todas_.type = 'button'; todas_.className = 'pila-todas'; todas_.setAttribute('role', 'menuitem');
    todas_.textContent = en ? 'Bring them all back' : 'Regresar todas';
    todas_.addEventListener('click', () => { cerrarPila(true); orden.forEach(restaurar); });
    pila.append(todas_);
    document.body.append(pila);
    const r = (a.querySelector('.dock-icono') || a).getBoundingClientRect();
    const w = pila.offsetWidth;
    const x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2));
    pila.style.left = x + 'px';
    pila.style.bottom = Math.round(innerHeight - r.top + 12) + 'px';
    pila.style.setProperty('--pico', Math.round(r.left + r.width / 2 - x) + 'px');
    sonar('toque');
    if (!quieto && pila.animate) [...pila.children].reverse().forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(14px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: i * 45, easing: 'cubic-bezier(.2,.8,.3,1.2)', fill: 'backwards' }));
    pila.querySelector('button')?.focus({ preventScroll: true });
    setTimeout(() => document.addEventListener('pointerdown', fueraDePila, true), 0);
  };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarPila(); });
  addEventListener('resize', () => cerrarPila(true));

  const usarApp = (a) => {
    const app = a.dataset.app || a.dataset.dock;
    const url = new URL(a.getAttribute('href'), location.href).pathname;
    const suyas = todas().filter((v) => v.dataset.app === app);
    const dormidas = suyas.filter((v) => v.classList.contains('minimizada') || v.classList.contains('yendose'));
    const f = frente();
    if (dormidas.length > 1) return abrirPila(a, dormidas);
    if (dormidas.length) return restaurar(dormidas[0]);
    const casa = deUrl(url);
    if (casa && f === casa && a.closest('.dock')) return minimizar(casa);
    if (casa) return enfocar(casa);
    abrir(url, { desde: a.querySelector('.dock-icono, .icono-app') || a });
  };

  // Clics en enlaces: lo de este sitio se abre en una ventana; lo de afuera, como siempre.
  document.addEventListener('click', (ev) => {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const a = ev.target.closest && ev.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download') || a.closest('.pase-entrada')) return;
    if (a.closest('.iconos-app')) return; // los iconos del escritorio tienen sus propias reglas
    const v = a.closest('.ventana');
    if (a.matches('[data-cerrar]')) { ev.preventDefault(); return cerrar(v); }
    if (a.matches('[data-minimizar]')) { ev.preventDefault(); return minimizar(v); }
    if (a.matches('[data-escritorio]')) { ev.preventDefault(); visibles().forEach(minimizar); return; }
    const u = new URL(a.href, location.href);
    if (a.getAttribute('href').startsWith('#')) return; // anclas dentro de una ventana (y las hojas de Feel)
    if (u.origin !== location.origin || !esPagina(u)) return;
    if (u.pathname === location.pathname && u.hash) return; // anclas dentro de la misma ventana
    ev.preventDefault();
    if (a.matches('[data-dock], .barra-menu a, .barra-sonando')) return usarApp(a);
    // Cambiar de idioma dentro de un texto: la misma ventana cambia a la otra versión.
    if (v && a.hreflang && (a.hreflang === 'es' || a.hreflang === 'en')) { return cambiarIdioma(a.hreflang); }
    abrir(a.href, { desde: a });
  });
  // Al pasar el ratón por un enlace, la ventana se va trayendo para que abra al instante.
  document.addEventListener('pointerover', (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin === location.origin && esPagina(u) && u.pathname !== inicio && !deUrl(u.pathname)) traer(u.pathname).catch(() => {});
  });

  // Tocar una ventana la trae al frente.
  capa.addEventListener('pointerdown', (ev) => {
    const v = ev.target.closest('.ventana');
    if (v && v !== frente()) enfocar(v);
  }, true);

  // Cambiar el tamaño de una ventana desde sus orillas o sus esquinas de abajo (en computadora).
  capa.addEventListener('pointerdown', (ev) => {
    const asa = ev.target.closest('.asa');
    if (!asa || ev.button !== 0 || angosto()) return;
    ev.preventDefault();
    const v = asa.closest('.ventana');
    enfocar(v);
    v.classList.remove('maxima');
    const d = asa.dataset.asa;
    const r = v.getBoundingClientRect(), c = capa.getBoundingClientRect();
    const x0 = ev.clientX, y0 = ev.clientY;
    v.classList.add('arrastrando', 'redimensionando');
    v.style.setProperty('--x', Math.round(r.left - c.left) + 'px');
    v.style.setProperty('--y', Math.round(r.top - c.top) + 'px');
    const mover = (e) => {
      const dx = e.clientX - x0, dy = e.clientY - y0;
      let w = r.width, h = r.height, x = r.left - c.left;
      if (d.includes('e')) w = Math.min(c.width - x - 6, Math.max(320, r.width + dx));
      if (d.includes('w')) { w = Math.min(r.right - c.left - 6, Math.max(320, r.width - dx)); x = r.right - c.left - w; }
      if (d.includes('s')) h = Math.min(c.height - (r.top - c.top) - 8, Math.max(200, r.height + dy));
      v.style.width = Math.round(w) + 'px';
      v.style.setProperty('--x', Math.round(x) + 'px');
      if (d.includes('s')) { v.style.height = Math.round(h) + 'px'; v.style.maxHeight = 'none'; }
    };
    const soltar = () => {
      removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar);
      v.classList.remove('arrastrando', 'redimensionando');
      guardarSesion();
    };
    addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  });

  // Arrastrar una ventana por su barra (en computadora). Doble clic en la barra: grande o normal.
  capa.addEventListener('pointerdown', (ev) => {
    const barra = ev.target.closest('.ventana-barra');
    if (!barra || ev.target.closest('.vb') || ev.button !== 0 || angosto()) return;
    const v = barra.closest('.ventana');
    if (v.classList.contains('maxima')) return;
    const r = v.getBoundingClientRect(), c = capa.getBoundingClientRect();
    const dx = ev.clientX - r.left, dy = ev.clientY - r.top;
    let movio = false;
    const mover = (e) => {
      const x = Math.min(c.width - 80, Math.max(80 - r.width, e.clientX - c.left - dx));
      const y = Math.min(c.height - 60, Math.max(0, e.clientY - c.top - dy));
      if (!movio && Math.hypot(e.clientX - ev.clientX, e.clientY - ev.clientY) < 3) return;
      movio = true;
      v.classList.add('arrastrando');
      v.style.setProperty('--x', Math.round(x) + 'px');
      v.style.setProperty('--y', Math.round(y) + 'px');
    };
    const soltar = () => {
      removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar);
      v.classList.remove('arrastrando');
      if (movio) guardarSesion();
    };
    addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  });
  capa.addEventListener('dblclick', (ev) => {
    const barra = ev.target.closest('.ventana-barra');
    if (!barra || ev.target.closest('.vb') || angosto()) return;
    const v = barra.closest('.ventana');
    v.classList.toggle('maxima');
    if (v.classList.contains('maxima')) { v.style.width = ''; v.style.height = ''; v.style.maxHeight = ''; }
    guardarSesion();
  });

  // «Atrás» y «adelante» del navegador: abre o cierra ventanas para que coincidan.
  addEventListener('popstate', (ev) => {
    const s = ev.state;
    if (!s || !s.barro) {
      // Un ancla dentro de una ventana (por ejemplo una hoja de Feel): esa ventana al frente.
      const v = deUrl(location.pathname);
      if (v) { v.dataset.hash = location.hash; if (v.classList.contains('minimizada')) restaurar(v); else enfocar(v, false); }
      return;
    }
    todas().forEach((v) => { if (!s.abiertas.includes(v.dataset.url) && v.dataset.url !== location.pathname) cerrar(v, { historia: false }); });
    const v = deUrl(location.pathname);
    if (v) { v.dataset.hash = location.hash; if (v.classList.contains('minimizada')) restaurar(v); else enfocar(v, false); guardarSesion(); }
    else if (location.pathname !== inicio) abrir(location.pathname + location.hash, { historia: false });
    else marcarDock();
  });

  /* ---------- Iconos del escritorio: seleccionar, mover y abrir ------------------------- */
  const iconos = [...escritorio.querySelectorAll('.iconos-app li')];
  const posiciones = (() => { try { return JSON.parse(leer('iconos-v2')) || {}; } catch { return {}; } })();
  const limitar = (li, x, y) => {
    const W = escritorio.clientWidth, H = escritorio.clientHeight - (angosto() ? 90 : 100);
    return [Math.round(Math.min(Math.max(0, x), W - li.offsetWidth)), Math.round(Math.min(Math.max(0, y), Math.max(0, H - li.offsetHeight)))];
  };
  const ponerIcono = (li, x, y) => { li.style.setProperty('--ix', x + 'px'); li.style.setProperty('--iy', y + 'px'); li.classList.add('movido'); };
  // La cuadrícula del escritorio: cada icono ocupa una celda del mismo tamaño, como en Windows.
  const celda = () => {
    const li = iconos[0];
    const cs = getComputedStyle(li);
    const paso = parseFloat(cs.getPropertyValue('--paso-px')) || li.offsetHeight + 8;
    return { w: li.offsetWidth + 6, h: paso, x0: parseFloat(cs.getPropertyValue('--margen-px')) || 8, y0: 12 };
  };
  const enCelda = (x, y) => {
    const g = celda();
    return [Math.max(0, Math.round((x - g.x0) / g.w)), Math.max(0, Math.round((y - g.y0) / g.h))];
  };
  const deCelda = ([c, r]) => { const g = celda(); return [g.x0 + c * g.w, g.y0 + r * g.h]; };
  const maxCeldas = () => {
    const g = celda();
    const H = escritorio.clientHeight - (angosto() ? 100 : 110);
    return [Math.max(1, Math.floor((escritorio.clientWidth - g.x0) / g.w)), Math.max(1, Math.floor((H - g.y0) / g.h))];
  };
  const ocupadas = (salvo) => new Set(iconos.filter((x) => !salvo.includes(x)).map((x) => enCelda(x.offsetLeft, x.offsetTop).join(',')));
  // Lleva un icono a la celda libre más cercana a donde se soltó.
  const acomodarEnCuadricula = (lis) => {
    const [mc, mr] = maxCeldas();
    const usadas = ocupadas(lis);
    lis.forEach((li) => {
      let [c, r] = enCelda(li.offsetLeft, li.offsetTop);
      c = Math.min(c, mc - 1); r = Math.min(r, mr - 1);
      let mejor = null;
      for (let d = 0; d < 40 && !mejor; d++) {
        for (let dc = -d; dc <= d && !mejor; dc++) for (let dr = -d; dr <= d && !mejor; dr++) {
          if (Math.max(Math.abs(dc), Math.abs(dr)) !== d) continue;
          const cc = c + dc, rr = r + dr;
          if (cc < 0 || rr < 0 || cc >= mc || rr >= mr || usadas.has(cc + ',' + rr)) continue;
          mejor = [cc, rr];
        }
      }
      mejor = mejor || [c, r];
      usadas.add(mejor.join(','));
      const [x, y] = deCelda(mejor);
      li.classList.add('asentando');
      ponerIcono(li, x, y);
      setTimeout(() => li.classList.remove('asentando'), 320);
    });
  };
  const acomodarIconos = () => {
    const [mc, mr] = maxCeldas();
    iconos.forEach((li) => {
      const p = posiciones[li.dataset.icono];
      if (p) { const [x, y] = deCelda([Math.min(p[0], mc - 1), Math.min(p[1], mr - 1)]); ponerIcono(li, x, y); }
    });
  };
  acomodarIconos();
  addEventListener('resize', acomodarIconos);
  const seleccionar = (lis, sumar = false) => {
    iconos.forEach((li) => { if (!sumar) li.classList.remove('elegido'); });
    lis.forEach((li) => li.classList.add('elegido'));
  };
  const abrirIcono = (li) => {
    const a = li.querySelector('a');
    li.classList.add('abriendo-icono');
    setTimeout(() => li.classList.remove('abriendo-icono'), 400);
    const url = new URL(a.getAttribute('href'), location.href).pathname;
    const ya = deUrl(url);
    if (ya) { ya.classList.contains('minimizada') ? restaurar(ya) : enfocar(ya); return; }
    abrir(url, { desde: li.querySelector('.icono-app') });
  };
  escritorio.addEventListener('click', (ev) => {
    const a = ev.target.closest('.iconos-app a');
    if (!a) return;
    ev.preventDefault();
    if (ev.detail === 0) abrirIcono(a.closest('li')); // teclado: Enter abre
  });
  escritorio.addEventListener('dblclick', (ev) => {
    const li = ev.target.closest('.iconos-app li');
    if (li && raton.matches) abrirIcono(li);
  });
  escritorio.addEventListener('contextmenu', (ev) => { if (ev.target.closest('.iconos-app')) ev.preventDefault(); });
  escritorio.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0) return;
    const li = ev.target.closest('.iconos-app li');
    const conRaton = ev.pointerType === 'mouse' || ev.pointerType === 'pen' && raton.matches;
    if (!li) {
      // Clic en el escritorio vacío: quita la selección o dibuja un rectángulo para elegir varios.
      if (ev.target.closest('.ventana')) return;
      seleccionar([]);
      if (!conRaton) return;
      const caja = escritorio.querySelector('.seleccion-caja');
      const c = escritorio.getBoundingClientRect();
      const x0 = ev.clientX - c.left, y0 = ev.clientY - c.top;
      const mover = (e) => {
        const x1 = e.clientX - c.left, y1 = e.clientY - c.top;
        const r = { l: Math.min(x0, x1), t: Math.min(y0, y1), r: Math.max(x0, x1), b: Math.max(y0, y1) };
        caja.hidden = false;
        Object.assign(caja.style, { left: r.l + 'px', top: r.t + 'px', width: r.r - r.l + 'px', height: r.b - r.t + 'px' });
        seleccionar(iconos.filter((li) => {
          const q = li.querySelector('.icono-app').getBoundingClientRect();
          return q.right - c.left > r.l && q.left - c.left < r.r && q.bottom - c.top > r.t && q.top - c.top < r.b;
        }));
      };
      const soltar = () => { caja.hidden = true; removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
      return;
    }
    ev.preventDefault();
    if (conRaton) {
      if (ev.ctrlKey || ev.metaKey) li.classList.toggle('elegido');
      else if (!li.classList.contains('elegido')) seleccionar([li]);
    }
    // Con ratón se arrastra en cuanto se mueve; con el dedo, después de dejarlo apretado un momento.
    const x0 = ev.clientX, y0 = ev.clientY;
    let arrastrando = false, cancelado = false, espera = null;
    const grupo = () => (conRaton ? iconos.filter((x) => x.classList.contains('elegido')) : [li]);
    let inicioPos = [];
    const empezar = () => {
      arrastrando = true;
      if (!conRaton) { seleccionar([li]); navigator.vibrate?.(8); }
      inicioPos = grupo().map((x) => [x, x.offsetLeft, x.offsetTop]);
      inicioPos.forEach(([x]) => x.classList.add('arrastrando'));
    };
    if (!conRaton) espera = setTimeout(empezar, 420);
    try { li.setPointerCapture(ev.pointerId); } catch {}
    const mover = (e) => {
      const dx = e.clientX - x0, dy = e.clientY - y0;
      if (!arrastrando) {
        if (conRaton && Math.hypot(dx, dy) > 4) empezar();
        else if (!conRaton && Math.hypot(dx, dy) > 10) { cancelado = true; clearTimeout(espera); }
        if (!arrastrando) return;
      }
      inicioPos.forEach(([x, l, t]) => { const [nx, ny] = limitar(x, l + dx, t + dy); ponerIcono(x, nx, ny); });
    };
    const soltar = (e) => {
      clearTimeout(espera);
      li.removeEventListener('pointermove', mover); li.removeEventListener('pointerup', soltar); li.removeEventListener('pointercancel', soltar);
      if (arrastrando) {
        inicioPos.forEach(([x]) => x.classList.remove('arrastrando'));
        acomodarEnCuadricula(inicioPos.map(([x]) => x));
        iconos.forEach((x) => { if (x.classList.contains('movido')) posiciones[x.dataset.icono] = enCelda(parseFloat(x.style.getPropertyValue('--ix')), parseFloat(x.style.getPropertyValue('--iy'))); });
        guardar('iconos-v2', JSON.stringify(posiciones));
        sonar('toque');
      } else if (!conRaton && !cancelado && e.type === 'pointerup') {
        seleccionar([li]);
        abrirIcono(li);
      }
    };
    li.addEventListener('pointermove', mover); li.addEventListener('pointerup', soltar); li.addEventListener('pointercancel', soltar);
  });
  escritorio.addEventListener('keydown', (ev) => {
    const li = ev.target.closest('.iconos-app li');
    if (li && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) {
      ev.preventDefault();
      const i = iconos.indexOf(li) + (ev.key === 'ArrowDown' ? 1 : -1);
      iconos[(i + iconos.length) % iconos.length].querySelector('a').focus();
    }
  });
  escritorio.addEventListener('focusin', (ev) => { const li = ev.target.closest('.iconos-app li'); if (li) seleccionar([li]); });
  document.querySelector('[data-ordenar]')?.addEventListener('click', () => {
    for (const k in posiciones) delete posiciones[k];
    guardar('iconos-v2', '{}');
    iconos.forEach((li) => { li.classList.remove('movido'); li.style.removeProperty('--ix'); li.style.removeProperty('--iy'); });
  });

  /* ---------- Idioma, letra, luz y sonido ------------------------------------------------ */
  const marcarSegmentos = (sel, attr, valor) => document.querySelectorAll(`${sel} [${attr}]`).forEach((b) => b.setAttribute('aria-checked', String(b.getAttribute(attr) === String(valor))));
  const idiomaActual = () => raiz.dataset.idioma || raiz.dataset.paginaIdioma || 'en';
  // Cambiar de idioma: cada ventana con la otra versión cambia en su lugar.
  const cambiarIdioma = async (nuevo) => {
    raiz.dataset.idioma = nuevo;
    guardar('idioma', nuevo);
    marcarSegmentos('[data-idiomas]', 'data-idioma-valor', nuevo);
    for (const v of todas()) {
      if (v.dataset.tipo === 'think') { correr(v); continue; }
      let alternas = [];
      try { alternas = JSON.parse(v.dataset.alternas || '[]'); } catch {}
      const alt = alternas.find(([i]) => i === nuevo);
      if (!alt || alt[1] === v.dataset.url) continue;
      try {
        const carga = await traer(alt[1]);
        const n = document.importNode(carga.v, true);
        fijarEnlaces(n, location.origin + alt[1]);
        prepararNueva(n, carga);
        n.classList.remove('lista-para-abrir');
        n.dataset.url = alt[1];
        n.style.cssText = v.style.cssText;
        n.className = v.className;
        const scroll = v.querySelector('.ventana-cuerpo').scrollTop;
        v.replaceWith(n);
        correr(n);
        const total = n.querySelector('.ventana-cuerpo');
        total.scrollTop = scroll;
      } catch {}
    }
    ponerUrl('replace');
  };
  window.barroIdioma = cambiarIdioma;
  marcarSegmentos('[data-idiomas]', 'data-idioma-valor', idiomaActual());
  document.querySelectorAll('[data-idioma-valor]').forEach((b) => b.addEventListener('click', () => cambiarIdioma(b.dataset.idiomaValor)));

  const letra = () => leer('letra-v2') || '0.85';
  marcarSegmentos('[data-letras]', 'data-letra-valor', letra());
  document.querySelectorAll('[data-letra-valor]').forEach((b) => b.addEventListener('click', () => {
    raiz.style.setProperty('--letra', b.dataset.letraValor);
    guardar('letra-v2', b.dataset.letraValor);
    marcarSegmentos('[data-letras]', 'data-letra-valor', b.dataset.letraValor);
  }));

  marcarSegmentos('[data-temas]', 'data-tema-valor', raiz.classList.contains('oscuro') ? 'oscuro' : 'claro');
  document.querySelectorAll('[data-tema-valor]').forEach((b) => b.addEventListener('click', () => {
    raiz.classList.toggle('oscuro', b.dataset.temaValor === 'oscuro');
    guardar('tema', b.dataset.temaValor);
    marcarSegmentos('[data-temas]', 'data-tema-valor', b.dataset.temaValor);
  }));

  // La bocina: un control de volumen como el de la barra de una computadora.
  const barraVol = document.querySelector('[data-volumen]');
  const numVol = document.querySelector('.volumen-num');
  const mudo = document.querySelector('[data-mudo]');
  let ultimo = +(leer('volumen-antes') || 0.45);
  const ponerVolumen = (x, tocar = false, recordar = true) => {
    x = Math.min(1, Math.max(0, x));
    window.barroVolumen = x;
    raiz.classList.toggle('con-sonido', x > 0);
    raiz.dataset.vol = x === 0 ? '0' : x < 0.5 ? '1' : '2';
    barraVol.value = Math.round(x * 100);
    barraVol.style.setProperty('--lleno', Math.round(x * 100) + '%');
    numVol.textContent = Math.round(x * 100);
    mudo.setAttribute('aria-pressed', String(x === 0));
    if (recordar) guardar('volumen-v2', x.toFixed(2));
    if (x > 0) { ultimo = x; if (recordar) guardar('volumen-antes', x.toFixed(2)); }
    if (tocar) sonar('toque');
  };
  ponerVolumen(window.barroVolumen || 0, false, false);
  barraVol.addEventListener('input', () => ponerVolumen(barraVol.value / 100));
  barraVol.addEventListener('change', () => sonar('abrir'));
  mudo.addEventListener('click', () => ponerVolumen(window.barroVolumen > 0 ? 0 : ultimo, true));

  // Ventanitas de la barra (bocina y ajustes): se abren con su botón y se cierran al tocar afuera.
  const botonesPanel = [...document.querySelectorAll('[data-abre]')];
  const cerrarPaneles = (salvo) => botonesPanel.forEach((b) => {
    if (b === salvo) return;
    const p = document.getElementById(b.getAttribute('aria-controls'));
    if (!p.hidden) { p.classList.remove('abierto'); b.setAttribute('aria-expanded', 'false'); setTimeout(() => { if (!p.classList.contains('abierto')) p.hidden = true; }, 220); }
  });
  botonesPanel.forEach((b) => b.addEventListener('click', () => {
    const p = document.getElementById(b.getAttribute('aria-controls'));
    cerrarPaneles(b);
    if (p.hidden || !p.classList.contains('abierto')) { p.hidden = false; requestAnimationFrame(() => p.classList.add('abierto')); b.setAttribute('aria-expanded', 'true'); sonar('toque'); }
    else cerrarPaneles();
  }));
  document.addEventListener('pointerdown', (ev) => { if (!ev.target.closest('.bandeja')) cerrarPaneles(); });
  addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    if (botonesPanel.some((b) => b.getAttribute('aria-expanded') === 'true')) return cerrarPaneles();
    const f = frente();
    if (f && !document.querySelector('.pase-entrada:not([hidden])')) cerrar(f);
  });
  // Elegir un idioma en un texto (ES / EN) también cambia la preferencia.
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[hreflang]');
    if (a && (a.hreflang === 'es' || a.hreflang === 'en')) { raiz.dataset.idioma = a.hreflang; guardar('idioma', a.hreflang); }
  }, true);

  /* ---------- La hora y el gato ---------------------------------------------------------- */
  const hora = document.querySelector('.barra-hora');
  const fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Tijuana' });
  const ponerHora = () => { hora.textContent = fmt.format(new Date()).replace('AM', 'a.m.').replace('PM', 'p.m.'); };
  ponerHora();
  setInterval(ponerHora, 20000);

  // El gato: cada vez que se le toca hace algo distinto y luego se vuelve a dormir.
  const gato = document.querySelector('.gato');
  const gestos = [['despierta', 2200], ['estira', 2400], ['ronronea', 2600], ['oreja', 1500]];
  let gesto = 0, dormir = null;
  gato?.addEventListener('click', () => {
    const [nombre, dura] = gestos[gesto++ % gestos.length];
    gestos.forEach(([g]) => gato.classList.remove(g));
    void gato.offsetWidth;
    gato.classList.add('activo', nombre);
    if (nombre === 'ronronea') sonar('ronroneo'); else if (nombre === 'despierta') sonar('toque');
    clearTimeout(dormir);
    dormir = setTimeout(() => gato.classList.remove('activo', nombre), dura);
  });

  /* ---------- Al llegar ------------------------------------------------------------------ */
  // La ventana que vino con la página (si la hay) se acomoda; luego regresan las demás de esta visita.
  const primera = capa.querySelector('.ventana');
  let sesion = [];
  try { sesion = JSON.parse(sessionStorage.getItem('escritorio')) || []; } catch {}
  // Quien entra por la portada encuentra el escritorio vacío; recargar una ventana trae de vuelta las demás.
  if (location.pathname === inicio) sesion = [];
  if (primera) {
    primera.dataset.url = location.pathname;
    primera.dataset.doc = document.title;
    primera.dataset.alternas = JSON.stringify([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.getAttribute('hreflang'), new URL(l.href).pathname]));
    primera.dataset.idioma = raiz.dataset.paginaIdioma;
    if (location.hash) primera.dataset.hash = location.hash;
    const guardada = sesion.find((s) => s.url === location.pathname);
    colocar(primera, guardada && !angosto() ? guardada : null);
    if (guardada && guardada.max) primera.classList.add('maxima');
    primera.style.zIndex = ++z;
    correr(primera);
    if (!raiz.classList.contains('por-entrar')) animarAbrir(primera, null);
    if (location.hash) {
      const destino = primera.querySelector(decodeURIComponent(location.hash).replace(/^#(.*)$/, '[id="$1"]'));
      requestAnimationFrame(() => destino?.scrollIntoView({ block: 'start' }));
    }
  }
  (async () => {
    for (const s of sesion) {
      if (s.url === location.pathname || s.url === inicio) continue;
      await abrir(s.url, { historia: false, animar: false, guardado: s });
    }
    if (primera) enfocar(primera, false);
    ponerUrl('forzar', { arriba: undefined, empujado: 0 });
  })();
  raiz.classList.add('escritorio-listo');
})();
