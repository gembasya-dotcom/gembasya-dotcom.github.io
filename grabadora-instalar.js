(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const compartido = params.get('instalar') === '1' || params.get('compartido') === '1';
  function estadoActual() {
    const sel = document.getElementById('estado');
    const m = sel && sel.value.match(/^seg:([^:]+):/);
    return m ? m[1] : (params.get('estado') || localStorage.getItem('nena-estado-grabadora') || 'nayarit');
  }
  function nombreActual() {
    const el = document.getElementById('estado-nombre');
    return el ? el.textContent : 'tu estado';
  }
  function enlaceActual() {
    return new URL('grabadora.html?estado=' + estadoActual() + '&instalar=1&compartido=1&dedicatoria=1&invitado=1', location.href).href;
  }
  const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let promptInstalacion = null;

  addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptInstalacion = event;
    const boton = document.getElementById('install');
    if (boton) boton.hidden = false;
    if (compartido && !instalada) mostrarPregunta(true);
  });

  function mostrarPregunta(forzar = false) {
    if (instalada) return;
    if (!forzar && localStorage.getItem('nena-actualizaciones')) return;
    const caja = document.getElementById('actualizaciones');
    if (!caja) return;
    const titulo = document.getElementById('act-titulo');
    if (compartido && titulo) {
      titulo.textContent = params.get('dedicatoria') === '1' ? 'Le dedicaron una imagen de ' + nombreActual() + '. ¿Quiere instalar su grabadora?' : '¿Quiere instalar Noticias con Nena de ' + nombreActual() + ' y recibir actualizaciones diarias?';
    }
    caja.hidden = false;
  }

  async function activarAvisosYRevision() {
    try {
      if ('Notification' in window && Notification.permission === 'default') {
        await Notification.requestPermission();
      }
    } catch (_) {}
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.ready;
        if (reg.periodicSync && Notification.permission === 'granted') {
          await reg.periodicSync.register('nena-actualizaciones', {
            minInterval: 6 * 60 * 60 * 1000
          });
        }
      }
    } catch (_) {}
    revisarActualizacion();
  }

  window.aceptarActualizaciones = async function () {
    localStorage.setItem('nena-actualizaciones', 'si');
    const caja = document.getElementById('actualizaciones');
    if (caja) caja.hidden = true;

    // Android/Chrome no permite instalar en silencio: el Sí de la persona
    // dispara aquí la confirmación oficial del sistema.
    let prompt = promptInstalacion;
    try {
      if (!prompt && typeof deferred !== 'undefined') prompt = deferred;
    } catch (_) {}
    promptInstalacion = null;
    try { if (typeof deferred !== 'undefined') deferred = null; } catch (_) {}

    if (prompt) {
      try {
        await prompt.prompt();
        const eleccion = await prompt.userChoice;
        if (eleccion && eleccion.outcome === 'accepted') {
          await activarAvisosYRevision();
          return;
        }
      } catch (_) {}
    }

    const ayuda = document.getElementById('install-help');
    if (ayuda) {
      ayuda.hidden = false;
      ayuda.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    await activarAvisosYRevision();
  };

  window.shareApp = async function () {
    const url = enlaceActual();
    const datos = {
      title: 'Noticias con Nena — Grabadora de ' + nombreActual(),
      text: 'Te invito a escuchar Noticias con Nena de ' + nombreActual() + '. Abre este acceso directo y toca SÍ para instalar la grabadora en tu teléfono o computadora. Podrás escuchar, mandar tu mensaje pidiendo cómo se ve tu pueblo o municipio, pedir un saludo con tu nombre y compartirla con tu familia:',
      url
    };
    if (navigator.share) {
      try { await navigator.share(datos); } catch (_) {}
    } else {
      await navigator.clipboard.writeText(datos.text + ' ' + datos.url);
      alert('Enlace copiado');
    }
  };

  function avisarActualizacion(version) {
    let aviso = document.getElementById('aviso-actualizacion-nena');
    if (!aviso) {
      aviso = document.createElement('div');
      aviso.id = 'aviso-actualizacion-nena';
      aviso.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:100;background:#111;color:#fff;border:3px solid #25d366;border-radius:16px;padding:14px;font:700 20px Arial;text-align:center;box-shadow:0 8px 30px #000';
      aviso.innerHTML = '🔔 Hay una edición nueva de Noticias con Nena. <button type="button" style="font-size:20px;padding:10px 16px;border-radius:12px">ACTUALIZAR</button>';
      aviso.querySelector('button').onclick = () => location.reload();
      document.body.appendChild(aviso);
    }
    if ('serviceWorker' in navigator && 'Notification' in window && Notification.permission === 'granted') {
      navigator.serviceWorker.ready.then(reg => reg.showNotification('Noticias con Nena', {
        body: 'Ya está la edición nueva. Toca para escucharla.',
        icon: 'icon-192.png',
        badge: 'icon-192.png',
        tag: 'nena-' + version,
        data: { url: 'grabadora.html?estado=' + estadoActual() + '&instalar=1&compartido=1&dedicatoria=1&invitado=1' }
      })).catch(() => {});
    }
    const audio = document.getElementById('a');
    const grabando = document.getElementById('rec')?.classList.contains('recording');
    if ((!audio || audio.paused) && !grabando) {
      setTimeout(() => location.reload(), 1200);
    }
  }

  async function revisarActualizacion() {
    try {
      const r = await fetch('grabadora-version.json?ts=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const datos = await r.json();
      const version = String(datos.version || datos.edicion || '');
      if (!version) return;
      const anterior = localStorage.getItem('nena-version-grabadora');
      localStorage.setItem('nena-version-grabadora', version);
      if (anterior && anterior !== version && localStorage.getItem('nena-actualizaciones') === 'si') {
        avisarActualizacion(version);
      }
    } catch (_) {}
  }

  if (compartido && !instalada) {
    // Quien la recibe por mensaje compartido ve la pregunta al abrir,
    // aunque antes hubiera tocado NO en una visita anterior.
    localStorage.removeItem('nena-actualizaciones');
    setTimeout(() => mostrarPregunta(true), 250);
  }

  revisarActualizacion();
  setInterval(revisarActualizacion, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) revisarActualizacion();
  });
  addEventListener('online', revisarActualizacion);
})();

/* Contador anónimo Agencia moszar (18 dic 2026): solo tipo de evento.
   Sin nombre, teléfono, correo, ubicación ni identificador persistente.
   Destino: formulario propio de la agencia, sin recolección de correo. */
(() => {
  const ENDPOINT = 'https://docs.google.com/forms/d/e/1FAIpQLSdMuhqLz1BSJXfJekvDXXKdfQBCPvlpNNeHfP76W_Zk21ckwQ/formResponse';
  const CAMPO = 'entry.559993514';
  function contar(evento) {
    try {
      const clave = 'nena-contador-' + evento;
      if (sessionStorage.getItem(clave)) return;
      sessionStorage.setItem(clave, '1');
      const datos = new URLSearchParams();
      datos.set(CAMPO, evento);
      datos.set('fvv', '1');
      datos.set('draftResponse', '[]');
      datos.set('pageHistory', '0');
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: datos.toString() }).catch(() => {});
    } catch (_) {}
  }
  const p = new URLSearchParams(location.search);
  const inst = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const sel = document.getElementById('estado');
  const m = sel && sel.value.match(/^seg:([^:]+):/);
  const estado = m ? m[1] : (p.get('estado') || localStorage.getItem('nena-estado-grabadora') || 'nayarit');
  if (p.get('compartido') === '1') contar('recibida:' + estado);
  contar((inst ? 'abierta-instalada:' : 'abierta:') + estado);
  addEventListener('appinstalled', () => contar('instalada:' + estado));
  window.contarGrabadora = contar;
})();
