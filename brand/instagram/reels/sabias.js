// HU-19 · Reels "¿Sabías que…?": qué escena se ve en cada momento. Lógica pura (sin dibujo):
// la usan sabias.html en el navegador y los tests de node (test/sabias.test.mjs).
// En el guion, cada línea puede llevar "escena":
//   { "tipo": "pregunta", "icono": "camara" }                  "¿Sabías que…?" con un ícono (la primera línea, siempre)
//   { "tipo": "numero", "valor": 46, "sufijo": " %" }          un número grande que sube de 0 al valor (prefijo, sufijo, etiqueta; "contar": false para años)
//   { "tipo": "fechas", "desde": 1975, "hasta": 2012 }          dos fechas unidas por una línea que se dibuja
//   { "tipo": "no" }                                            una cruz grande ("dijo que no")
//   { "tipo": "texto", "icono": "navegador" }                    la frase sola, con un ícono opcional
//   { "tipo": "cierre" }                                         el cierre con el WhatsApp (la última línea, siempre)
// Sin "escena", la línea mantiene la de la anterior.
(() => {
  const TIPOS = ['pregunta', 'numero', 'fechas', 'no', 'texto', 'cierre'];
  const ICONOS = ['camara', 'cassette', 'navegador', 'tienda'];

  function validarEscenas(reel) {
    const ls = reel.lineas;
    ls.forEach((l, i) => {
      const e = l.escena, n = `línea ${i + 1}`;
      if (!e) return;
      if (!TIPOS.includes(e.tipo)) throw new Error(`${n}: la escena "${e.tipo}" no existe (usá ${TIPOS.join(', ')})`);
      if (e.icono !== undefined && !ICONOS.includes(e.icono)) throw new Error(`${n}: el ícono "${e.icono}" no existe (usá ${ICONOS.join(', ')})`);
      if (e.tipo === 'numero' && typeof e.valor !== 'number') throw new Error(`${n}: la escena "numero" necesita "valor"`);
      if (e.tipo === 'fechas' && (typeof e.desde !== 'number' || typeof e.hasta !== 'number')) throw new Error(`${n}: la escena "fechas" necesita "desde" y "hasta"`);
    });
    if (ls[0]?.escena?.tipo !== 'pregunta') throw new Error(`${reel.id}, línea 1: tiene que ser la escena "pregunta" ("¿Sabías que…?")`);
    if (!ls.some(l => ['numero', 'fechas'].includes(l.escena?.tipo))) throw new Error(`${reel.id}: falta el dato (una escena "numero" o "fechas")`);
    if (ls.at(-1)?.escena?.tipo !== 'cierre') throw new Error(`${reel.id}: la última línea tiene que ser la escena "cierre"`);
    return true;
  }

  // lineas: [{ ini, fin, escena? }] con los tiempos de la voz. Cada tramo guarda la escena que rige y desde cuándo.
  // La primera escena rige desde el cuadro 0 (la pregunta se ve antes de que arranque la voz).
  function planEscenas(lineas) {
    let actual = null, desde = 0;
    return lineas.map((l, i) => {
      if (l.escena) { actual = l.escena; desde = i ? l.ini : 0; }
      return { ini: i ? l.ini : 0, fin: l.fin, escena: actual, desde };
    });
  }

  function escenaEn(plan, t) {
    let tramo = plan[0];
    for (const p of plan) if (t >= p.ini) tramo = p;
    return { escena: tramo.escena, desde: tramo.desde, t: t - tramo.desde };
  }

  // El número sube de 0 al valor con una curva que frena al final; los años ("contar": false) se muestran fijos
  function valorContado(e, progreso) {
    const p = Math.min(1, Math.max(0, progreso)), suave = 1 - Math.pow(1 - p, 3);
    const v = e.contar === false ? e.valor : Math.round(e.valor * suave);
    return `${e.prefijo ?? ''}${v}${e.sufijo ?? ''}`;
  }

  const api = { TIPOS, ICONOS, validarEscenas, planEscenas, escenaEn, valorContado };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.Sabias = api;
})();
