// HU-17 (RN-17.9): voz más ágil.
// La aceleración la hace ffmpeg (atempo, sin cambiar el tono). Acá se acortan los silencios largos del audio crudo
// (PCM de 16 bits, un canal): Gemini a veces hace pausas dramáticas en el medio de una frase.
// Después, render.mjs vuelve a ubicar las palabras y la boca sobre la voz final.
const VENTANA = 0.01;   // s por ventana para medir si hay sonido
const UMBRAL = 0.06;    // nivel (relativo al máximo) por debajo del cual es silencio, igual que en voz-gemini.mjs

export function acortarPausas({ pcm, tasa }, { pausaMax = 0.25, inicioMax = 0.1 } = {}) {
  const n = pcm.length / 2, paso = Math.max(1, Math.round(tasa * VENTANA)), niveles = [];
  for (let i = 0; i < n; i += paso) {
    let s = 0, c = 0;
    for (let j = i; j < Math.min(n, i + paso); j++) { const v = pcm.readInt16LE(j * 2) / 32768; s += v * v; c++; }
    niveles.push(Math.sqrt(s / c));
  }
  const max = Math.max(...niveles) || 1, suena = niveles.map(v => v / max > UMBRAL);
  const primera = suena.indexOf(true);
  const igual = (t) => t;
  if (primera < 0) return { pcm, tasa, quitado: 0, mover: igual };
  // tramos a quitar (en ventanas): el silencio del principio que pase de inicioMax, y de cada pausa del medio
  // lo que pase de pausaMax (se saca del centro, así la voz entra y sale igual que antes)
  const quitar = [];
  const ini = Math.round(inicioMax / VENTANA);
  if (primera > ini) quitar.push([0, primera - ini]);
  const ultima = suena.lastIndexOf(true), maxV = Math.round(pausaMax / VENTANA);
  for (let i = primera; i <= ultima; i++) {
    if (suena[i]) continue;
    let j = i; while (j <= ultima && !suena[j]) j++;
    const largo = j - i;
    if (largo > maxV) { const a = i + Math.floor(maxV / 2); quitar.push([a, a + (largo - maxV)]); }
    i = j;
  }
  if (!quitar.length) return { pcm, tasa, quitado: 0, mover: igual };
  const partes = []; let desde = 0, quitado = 0;
  for (const [a, b] of quitar) {
    const sa = Math.min(n, a * paso), sb = Math.min(n, b * paso);
    partes.push(pcm.subarray(desde * 2, sa * 2)); quitado += (sb - sa) / tasa; desde = sb;
  }
  partes.push(pcm.subarray(desde * 2));
  // mover(t): dónde queda en la voz recortada un momento t de la voz sin recortar (lo de adentro de un corte, al borde)
  const cortes = quitar.map(([a, b]) => [a * paso / tasa, b * paso / tasa]);
  const mover = (t) => { let menos = 0; for (const [a, b] of cortes) { if (t >= b) menos += b - a; else if (t > a) menos += t - a; } return t - menos; };
  return { pcm: Buffer.concat(partes), tasa, quitado, mover };
}

/**
 * HU-19 (RN-19.8): pausa de curiosidad. Después de "¿Sabías que…?" (las primeras `nApertura` palabras) la voz se detiene
 * `pausa` segundos antes de contar el dato. Se busca el silencio que ya hay entre la última palabra de la apertura y la
 * siguiente y se estira (con ceros) hasta `pausa`; si ya era igual o más largo, no se toca. Va DESPUÉS de acortarPausas
 * y de la aceleración, así la pausa que se mide en el audio final es la que se oye.
 * palabras: [{ texto, inicio, fin }] en segundos sobre este mismo audio. Devuelve { pcm, tasa, palabras, pausa (s medidos) }.
 */
export function insertarPausa({ pcm, tasa }, palabras, nApertura, pausa) {
  const n = pcm.length / 2, paso = Math.max(1, Math.round(tasa * VENTANA)), niveles = [];
  for (let i = 0; i < n; i += paso) {
    let s = 0, c = 0;
    for (let j = i; j < Math.min(n, i + paso); j++) { const v = pcm.readInt16LE(j * 2) / 32768; s += v * v; c++; }
    niveles.push(Math.sqrt(s / c));
  }
  const max = Math.max(...niveles) || 1, silencio = niveles.map(v => v / max <= UMBRAL);
  const antes = palabras[nApertura - 1], despues = palabras[nApertura];
  if (!antes || !despues) return { pcm, tasa, palabras, pausa: 0 };
  // silencio que rodea el hueco entre las dos palabras: se sale del hueco hacia los dos lados mientras siga siendo silencio
  const centro = Math.round(((antes.fin + despues.inicio) / 2) / VENTANA);
  let a = Math.min(Math.max(centro, 0), silencio.length - 1), b = a;
  const busca = Math.round(0.3 / VENTANA);
  let k = a; while (k >= 0 && !silencio[k] && a - k < busca) k--;     // si el centro cae en sonido, se corre al silencio más cercano
  let m = a; while (m < silencio.length && !silencio[m] && m - a < busca) m++;
  if (silencio[k] && (!silencio[m] || a - k <= m - a)) a = b = k; else if (silencio[m]) a = b = m;
  let largo = 0, punto;
  if (silencio[a]) {
    while (a > 0 && silencio[a - 1]) a--;
    while (b + 1 < silencio.length && silencio[b + 1]) b++;
    largo = (b - a + 1) * VENTANA; punto = (a + b + 1) / 2 * VENTANA;
  } else { punto = (antes.fin + despues.inicio) / 2; }
  const extra = pausa - largo;
  if (extra <= 0.001) return { pcm, tasa, palabras, pausa: largo };
  const muestra = Math.min(n, Math.round(punto * tasa)), ceros = Buffer.alloc(Math.round(extra * tasa) * 2);
  const salida = Buffer.concat([pcm.subarray(0, muestra * 2), ceros, pcm.subarray(muestra * 2)]);
  const corridas = palabras.map((p, i) => i >= nApertura ? { ...p, inicio: +(p.inicio + extra).toFixed(3), fin: +(p.fin + extra).toFixed(3) } : p);
  return { pcm: salida, tasa, palabras: corridas, pausa: largo + extra };
}
