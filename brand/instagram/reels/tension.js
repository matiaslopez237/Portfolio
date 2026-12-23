// HU-21 · Reels formato E "Tensión y giro": qué escena se ve en cada momento. Lógica pura (sin dibujo):
// la usan tension.html en el navegador y los tests de node (test/tension.test.mjs).
// En el guion ("formato": "tension"), cada línea puede llevar "escena":
//   { "tipo": "busqueda", "texto": "negocio cerca de mí", "en": "nada", "linea": 2 }
//        un celular donde alguien escribe una búsqueda, espera (rueda) y, cuando se dice la palabra "en" de la línea "linea"
//        (por defecto, la misma línea), aparece "Sin resultados"
//   { "tipo": "persiana", "estado": "baja", "en": "baja" }   un local cuya persiana cae y golpea justo al decir la palabra "en"
//   { "tipo": "persiana", "estado": "sube", "en": "levantada" }   la persiana se levanta y se prende el cartel al decir la palabra
//   { "tipo": "cierre" }                                      el cierre con el WhatsApp (la última línea, siempre)
// Sin "escena", la línea mantiene la de la anterior. La primera línea siempre lleva escena.
(() => {
  const TIPOS = ['busqueda', 'persiana', 'cierre'];
  const ESTADOS = ['baja', 'sube'];
  // Tiempos fijos de las animaciones (segundos desde que empieza la escena)
  const TECLEO = { ini: 0.3, fin: 1.5 };      // se escribe la búsqueda
  const CAIDA = 0.55;                           // cuánto tarda en caer la persiana antes del golpe
  const SUBIDA = 0.7;                           // cuánto tarda en levantarse antes de prender el cartel

  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ]/g, '');

  function validarEscenas(reel) {
    const ls = reel.lineas;
    ls.forEach((l, i) => {
      const e = l.escena, n = `línea ${i + 1}`;
      if (!e) return;
      if (!TIPOS.includes(e.tipo)) throw new Error(`${n}: la escena "${e.tipo}" no existe (usá ${TIPOS.join(', ')})`);
      if (e.tipo === 'busqueda' && typeof e.texto !== 'string') throw new Error(`${n}: la escena "busqueda" necesita "texto"`);
      if (e.tipo === 'persiana' && !ESTADOS.includes(e.estado)) throw new Error(`${n}: la escena "persiana" necesita "estado" (${ESTADOS.join(' o ')})`);
      if (e.en !== undefined) {
        const destino = ls[(e.linea ?? i + 1) - 1];
        if (!destino || !destino.texto.split(/\s+/).some(w => norm(w) === norm(e.en))) throw new Error(`${n}: la palabra "${e.en}" no está en la línea ${e.linea ?? i + 1}`);
      }
      if (e.tipo === 'persiana' && e.en === undefined) throw new Error(`${n}: la escena "persiana" necesita "en" (la palabra del golpe o de la luz)`);
    });
    if (!ls[0]?.escena || ls[0].escena.tipo === 'cierre') throw new Error(`${reel.id}, línea 1: tiene que traer la escena de tensión (no el cierre)`);
    if (!ls.some(l => l.escena?.tipo === 'persiana' && l.escena.estado === 'baja')) throw new Error(`${reel.id}: falta el giro (una escena "persiana" que baja)`);
    if (ls.at(-1)?.escena?.tipo !== 'cierre') throw new Error(`${reel.id}: la última línea tiene que ser la escena "cierre"`);
    return true;
  }

  // Efectos de sonido: [{ t, tipo }] con t en segundos del video. whoosh en cada cambio de escena, tecleo mientras se escribe,
  // golpe cuando cae la persiana, campanita cuando se prende el cartel.
  // plan: [{ desde, escena }] de planEscenas; las escenas con "en" traen enAbs (cuándo se dice esa palabra, en segundos del video)
  function efectos(plan) {
    const fx = [], vistos = new Set();
    for (const p of plan) {
      if (vistos.has(p.desde)) continue; vistos.add(p.desde);
      const e = p.escena;
      if (p.desde > 0.05) fx.push({ t: +p.desde.toFixed(3), tipo: 'whoosh' });
      if (e.tipo === 'busqueda') {
        const n = [...e.texto].length;
        for (let k = 0; k < n; k++) fx.push({ t: +(p.desde + TECLEO.ini + (TECLEO.fin - TECLEO.ini) * k / n).toFixed(3), tipo: 'tecla' });
      }
      if (e.tipo === 'persiana' && e.enAbs !== undefined) fx.push({ t: +e.enAbs.toFixed(3), tipo: e.estado === 'baja' ? 'golpe' : 'campana' });
    }
    return fx.sort((a, b) => a.t - b.t);
  }

  const api = { TIPOS, TECLEO, CAIDA, SUBIDA, norm, validarEscenas, efectos };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.Tension = api;
})();
