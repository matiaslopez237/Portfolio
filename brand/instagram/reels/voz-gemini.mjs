// HU-15 · Voz de Hefesto con Gemini TTS (Google AI Studio, uso gratuito con límites).
// La clave NO va en el repo: se lee de la variable GEMINI_API_KEY o del archivo ~/.claves/gemini.txt, y nunca se imprime.
// Uso:
//   node brand/instagram/reels/voz-gemini.mjs              → muestras: R1/voces/gemini-<voz>.mp3
//   node brand/instagram/reels/voz-gemini.mjs --reel R1    → voz del reel: R1/voz.mp3, R1/palabras.json y R1/energia.json
// Gemini no da el tiempo de cada palabra: se calcula con las pausas del audio (ver alinear()).
import ffmpeg from 'ffmpeg-static';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const API = 'https://generativelanguage.googleapis.com/v1beta';
const aqui = new URL('./', import.meta.url), ruta = (r) => fileURLToPath(new URL(r, aqui));
export const ESTILO = 'Argentine Spanish (rioplatense, with voseo), deep, warm and confident voice like a 40-year-old blacksmith, brisk Instagram-reel pace, natural and close, not like an announcer';

function clave() {
  const archivo = `${homedir()}/.claves/gemini.txt`;
  const c = (process.env.GEMINI_API_KEY ?? (existsSync(archivo) ? readFileSync(archivo, 'utf8') : '')).trim();
  if (!c) { console.error(`Falta la clave de Gemini: guardala en ${archivo}.`); process.exit(1); }
  return c;
}

/** ¿Hay clave guardada? (clave() cierra el programa si no hay; esto solo avisa) */
export function hayClave() {
  const archivo = `${homedir()}/.claves/gemini.txt`;
  return !!(process.env.GEMINI_API_KEY ?? (existsSync(archivo) ? readFileSync(archivo, 'utf8') : '')).trim();
}

async function pedir(url, cuerpo) {
  const k = clave();
  const r = await fetch(url, { method: cuerpo ? 'POST' : 'GET', headers: { 'x-goog-api-key': k, 'Content-Type': 'application/json' }, body: cuerpo && JSON.stringify(cuerpo) });
  const j = await r.json();
  if (!r.ok) throw new Error(`Gemini respondió ${r.status}: ${j.error?.message ?? 'error'}`.replaceAll(k, '***'));
  return j;
}

// El nombre del modelo de voz cambia con las versiones: se usa el más nuevo que diga "tts" (prefiriendo "flash")
async function modeloTTS() {
  const { models = [] } = await pedir(`${API}/models?pageSize=1000`);
  const tts = models.map(m => m.name).filter(n => /tts/i.test(n)).sort().reverse();
  if (!tts.length) throw new Error('Tu cuenta no tiene ningún modelo de voz (TTS) disponible.');
  return tts.find(n => /flash/i.test(n)) ?? tts[0];
}

/**
 * Pide el audio a Gemini. Devuelve PCM de 16 bits mono y su frecuencia.
 * El tono va entre corchetes antes del texto (ver el comentario de abajo). El modelo de voz no acepta systemInstruction.
 * Con estilo = null se pide solo el texto (sirve de referencia para controlar la duración).
 */
async function generar(modelo, texto, voz, estilo = ESTILO) {
  // El estilo va entre corchetes pegado al texto (etiqueta de voz de Gemini 3). Con las "notas de dirección" en una sección aparte,
  // gemini-3.8-flash-tts las leía en voz alta (R9, 2026-12-20: 4 de 4 intentos); con corchetes, el arranque salió limpio.
  const prompt = estilo == null ? texto : `[${estilo.replace(/[:.]$/, '')}] ${texto}`;
  const j = await pedir(`${API}/${modelo}:generateContent`, {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voz } } } },
  });
  const parte = j.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  if (!parte) throw new Error(`Gemini no devolvió audio para la voz ${voz}`);
  return { pcm: Buffer.from(parte.inlineData.data, 'base64'), tasa: Number(/rate=(\d+)/.exec(parte.inlineData.mimeType ?? '')?.[1] ?? 24000) };
}

/**
 * Gemini a veces termina con un golpe de ruido (estática) después de la última palabra: un sonido muy corto
 * (menos de 0,4 s) que viene después de un silencio de 0,2 s o más. Se corta desde ese silencio y se apaga suave.
 */
export function sacarRuidoFinal({ pcm, tasa }) {
  const prim = quitarGolpeFinal({ pcm, tasa });
  ({ pcm, tasa } = prim);
  const resto = sacarRuidoSeparado({ pcm, tasa });
  return { pcm: resto.pcm, tasa, cortado: prim.cortado + resto.cortado };
}

/**
 * Golpe de ruido PEGADO al final de la voz (sin silencio de por medio): en los últimos 0,5 s el nivel salta a más de
 * 1,4 veces el nivel fuerte de la voz (percentil 90) y llega hasta el final del audio. Se corta donde empieza el salto.
 * Medido en el R9 (2026-12-20): el golpe llegaba a -3 dB y el audio quedaba cortado en seco (pico 0 dB, 30 muestras recortadas).
 */
export function quitarGolpeFinal({ pcm, tasa }, fps = 30) {
  const paso = Math.round(tasa / fps), n = pcm.length / 2, rms = [];
  for (let i = 0; i < n; i += paso) { let s = 0, c = 0; for (let j = i; j < Math.min(n, i + paso); j++) { const v = pcm.readInt16LE(j * 2) / 32768; s += v * v; c++; } rms.push(Math.sqrt(s / c)); }
  const cola = Math.round(0.5 * fps);
  if (rms.length < cola * 3) return { pcm, tasa, cortado: 0 };
  const habla = rms.slice(0, rms.length - cola).slice().sort((a, b) => a - b), ref = habla[Math.floor(habla.length * 0.9)], umbral = 1.4 * ref;
  let i = rms.length - 1;
  if (rms.slice(-3).every(v => v <= umbral)) return { pcm, tasa, cortado: 0 };   // el final no es un golpe
  while (i >= 0 && (rms[i] > umbral || (i > 0 && rms[i - 1] > umbral))) i--;       // sube mientras sea fuerte (aguanta un cuadro flojo suelto)
  const inicio = i + 1;
  if (rms.length - inicio > cola) return { pcm, tasa, cortado: 0 };                  // dura demasiado: puede ser una palabra fuerte, no se toca
  if (inicio > 0 && rms[inicio - 1] > 0.6 * ref) return { pcm, tasa, cortado: 0 };   // viene pegado a voz fuerte: no es un salto
  const hasta = Math.max(0, inicio * paso), fundido = Math.min(hasta, Math.round(0.08 * tasa));
  const out = Buffer.from(pcm.subarray(0, hasta * 2));
  for (let k = 0; k < fundido; k++) { const pos = (hasta - 1 - k) * 2; out.writeInt16LE(Math.round(out.readInt16LE(pos) * (k / fundido)), pos); }
  return { pcm: out, tasa, cortado: (n - hasta) / tasa };
}

/** El golpe que viene después de un silencio de 0,2 s o más (ver sacarRuidoFinal). */
function sacarRuidoSeparado({ pcm, tasa }) {
  const ener = energia({ pcm, tasa }), fps = 30, voz = ener.map(v => v > 0.06);
  let fin = voz.lastIndexOf(true) + 1, cortes = 0;
  while (fin > 0) {
    let i = fin - 1; while (i >= 0 && voz[i]) i--;                       // inicio del último tramo con sonido
    let j = i; while (j >= 0 && !voz[j]) j--;                             // antes de eso, el silencio
    if (fin - (i + 1) < 0.4 * fps && i - j >= 0.2 * fps && j >= 0) { fin = j + 1; cortes++; } else break;
  }
  if (!cortes) return { pcm, tasa, cortado: 0 };
  const hasta = Math.min(pcm.length / 2, Math.round((fin / fps + 0.15) * tasa)), fundido = Math.round(0.08 * tasa);
  const out = Buffer.from(pcm.subarray(0, hasta * 2));
  for (let k = 0; k < fundido && k < hasta; k++) { const pos = (hasta - 1 - k) * 2; out.writeInt16LE(Math.round(out.readInt16LE(pos) * (k / fundido)), pos); }
  return { pcm: out, tasa, cortado: (pcm.length / 2 - hasta) / tasa };
}

export function aMp3({ pcm, tasa }, destino) {
  const tmp = destino + '.pcm'; writeFileSync(tmp, pcm);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-f', 's16le', '-ar', String(tasa), '-ac', '1', '-i', tmp, '-b:a', '160k', destino]);
  rmSync(tmp);
}

/** Energía de la voz cada 1/30 s (0 a 1): sirve para abrir la boca solo cuando suena. */
export function energia({ pcm, tasa }, fps = 30) {
  const n = pcm.length / 2, paso = Math.round(tasa / fps), res = [];
  for (let i = 0; i < n; i += paso) { let s = 0, c = 0; for (let j = i; j < Math.min(n, i + paso); j++) { const v = pcm.readInt16LE(j * 2) / 32768; s += v * v; c++; } res.push(Math.sqrt(s / c)); }
  const max = Math.max(...res) || 1;
  return res.map(v => Math.round((v / max) * 1000) / 1000);
}

/**
 * Tiempo de cada palabra a partir de las pausas: las frases (cortadas en . ? ! :) se ubican en los silencios más
 * cercanos a donde "deberían" caer por su largo, y dentro de cada frase las palabras se reparten por cantidad de letras.
 */
export function alinear(texto, ener, fps = 30) {
  const voz = ener.map(v => v > 0.06), t = (i) => i / fps;
  const ini = voz.indexOf(true), fin = voz.lastIndexOf(true) + 1;
  // silencios de 0,1 s o más dentro del habla (HU-17: con la voz a x1,5 los cortes entre frases son más cortos)
  const pausas = []; let s = -1;
  for (let i = ini; i < fin; i++) { if (!voz[i] && s < 0) s = i; if (voz[i] && s >= 0) { if (i - s >= Math.round(0.1 * fps)) pausas.push({ a: t(s), b: t(i) }); s = -1; } }
  const frases = texto.match(/[^.?!:]+[.?!:]?/g).map(x => x.trim()).filter(Boolean);
  const largos = frases.map(f => f.replace(/[^\p{L}\p{N}]/gu, '').length), total = largos.reduce((a, b) => a + b, 0);
  const T0 = t(ini), T1 = t(fin); let acum = 0;
  const esperados = frases.slice(0, -1).map((_, k) => { acum += largos[k]; return T0 + (T1 - T0) * acum / total; });
  // HU-17: cada final de frase va a una pausa distinta y en orden. Se elige la combinación que mejor junta
  // "cerca de donde debería caer" con "pausa larga" (antes, cada frase tomaba la más cercana y la siguiente podía
  // quedarse sin pausa y caer antes: con la voz del R3 a x1,5 una frase entera quedaba en un instante)
  const costo = (k, j) => Math.abs((pausas[j].a + pausas[j].b) / 2 - esperados[k]) - 0.8 * (pausas[j].b - pausas[j].a);
  const N = esperados.length, P = pausas.length;
  let cortes;
  if (N && P >= N) {
    const dp = Array.from({ length: N }, () => new Array(P).fill(Infinity)), de = Array.from({ length: N }, () => new Array(P).fill(-1));
    for (let j = 0; j < P; j++) dp[0][j] = costo(0, j);
    for (let k = 1; k < N; k++) for (let j = k; j < P; j++) for (let i = k - 1; i < j; i++) if (dp[k - 1][i] + costo(k, j) < dp[k][j]) { dp[k][j] = dp[k - 1][i] + costo(k, j); de[k][j] = i; }
    let j = dp[N - 1].indexOf(Math.min(...dp[N - 1])); cortes = [];
    for (let k = N - 1; k >= 0; k--) { cortes.unshift(pausas[j]); j = de[k][j]; }
  } else {
    // menos pausas que frases: el reparto de antes (cada una a la pausa más cercana que queda, si no, donde debería caer)
    cortes = []; let desde = 0;
    for (const esperado of esperados) {
      let mejor = -1;
      for (let j = desde; j < pausas.length; j++) if (mejor < 0 || Math.abs((pausas[j].a + pausas[j].b) / 2 - esperado) < Math.abs((pausas[mejor].a + pausas[mejor].b) / 2 - esperado)) mejor = j;
      const ultimo = cortes.at(-1)?.b ?? T0;
      if (mejor >= 0 && Math.abs((pausas[mejor].a + pausas[mejor].b) / 2 - esperado) < 1.2) { cortes.push(pausas[mejor]); desde = mejor + 1; }
      else { const e = Math.max(esperado, ultimo); cortes.push({ a: e, b: e }); }
    }
  }
  const palabras = [];
  frases.forEach((f, k) => {
    const a = k ? cortes[k - 1].b : T0, b = k < cortes.length ? cortes[k].a : T1;
    const toks = f.split(/\s+/), pesos = toks.map(w => w.replace(/[^\p{L}\p{N}]/gu, '').length + 1.5), suma = pesos.reduce((x, y) => x + y, 0);
    let c = a;
    toks.forEach((w, i) => { const d = (b - a) * pesos[i] / suma; palabras.push({ texto: w.replace(/[^\p{L}\p{N}]/gu, ''), inicio: Math.round(c * 1000) / 1000, fin: Math.round((c + d * 0.92) * 1000) / 1000 }); c += d; });
  });
  return palabras;
}

/**
 * A veces Gemini lee en voz alta las notas de dirección (el estilo) antes del texto (visto en el R9, 2026-12-20: 7 s de
 * "Leé esto en español rioplatense… no como locutor" al arrancar). Se le pide a un modelo que escuche los primeros 10 s
 * y se compara con el guion. Devuelve { ok, escuchado } o { ok: null } si no se pudo verificar (sin cuota o sin clave).
 */
const normal = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').split(/\s+/).filter(Boolean);
/**
 * R18 (2026-12-23): Gemini también puede repetir una frase del guion (el reel salió con la frase de la persiana dos veces y
 * la voz fuera de ritmo con la imagen). Compara lo que se oyó con el guion: si una tira de 5 palabras se oye más veces que
 * en el guion, hay una repetición. Devuelve { repetido, frase }.
 */
export function hayRepeticion(escuchado, guion, n = 5) {
  const cuenta = (palabras) => { const m = new Map(); for (let i = 0; i + n <= palabras.length; i++) { const k = palabras.slice(i, i + n).join(' '); m.set(k, (m.get(k) ?? 0) + 1); } return m; };
  const dicho = cuenta(normal(escuchado)), esperado = cuenta(normal(guion));
  for (const [k, veces] of dicho) if (veces >= 2 && veces > (esperado.get(k) ?? 0)) return { repetido: true, frase: k };
  return { repetido: false, frase: '' };
}

// { completa: true } escucha todo el audio (hasta 2 min) y además de cómo arranca revisa que no haya frases repetidas
export async function verificarArranque({ pcm, tasa }, texto, { completa = false } = {}) {
  if (!hayClave()) return { ok: null, escuchado: '' };
  try {
    const diez = pcm.subarray(0, Math.min(pcm.length, tasa * 2 * (completa ? 120 : 10))), tmp = ruta('verificar-arranque.mp3');
    aMp3({ pcm: diez, tasa }, tmp);
    const b64 = readFileSync(tmp).toString('base64'); rmSync(tmp);
    const { models = [] } = await pedir(`${API}/models?pageSize=1000`);
    const hay = new Set(models.filter(m => (m.supportedGenerationMethods ?? []).includes('generateContent')).map(m => m.name.replace(/^models\//, '')));
    for (const modelo of ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-3.5-flash', 'gemini-3.8-flash'].filter(m => hay.has(m))) {
      try {
        const j = await pedir(`${API}/models/${modelo}:generateContent`, { contents: [{ parts: [{ text: 'Transcribí EXACTAMENTE, palabra por palabra y sin corregir, lo que se dice en este audio. Respondé solo con la transcripción.' }, { inlineData: { mimeType: 'audio/mp3', data: b64 } }] }] });
        const escuchado = (j.candidates?.[0]?.content?.parts ?? []).map(p => p.text).join('').trim();
        if (!escuchado) continue;
        const dicho = normal(escuchado), guion = normal(texto).slice(0, 3).join(' ');
        // el guion tiene que empezar en las primeras 3 palabras que se oyen (deja pasar un "eh" o una muletilla)
        const arranca = [0, 1, 2].some(i => dicho.slice(i, i + 3).join(' ') === guion);
        if (!completa) return { ok: arranca, escuchado };
        const rep = hayRepeticion(escuchado, texto);
        return { ok: arranca && !rep.repetido, escuchado, motivo: !arranca ? 'estilo' : rep.repetido ? 'repetido' : '', frase: rep.frase };
      } catch { /* sin cuota con este modelo: se prueba el siguiente */ }
    }
  } catch { /* sin clave o sin red */ }
  return { ok: null, escuchado: '' };
}

// ── Línea de comandos ──
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const l = process.argv.indexOf('--limpiar');
  if (l > 0) {
    const id = process.argv[l + 1], dir = ruta(`${id}/`);
    const reel = JSON.parse(readFileSync(ruta('guiones.json'), 'utf8')).reels.find(r => r.id === id);
    const pcm = execFileSync(ffmpeg, ['-loglevel', 'error', '-i', dir + 'voz.mp3', '-f', 's16le', '-ac', '1', '-ar', '24000', '-'], { maxBuffer: 1 << 28 });
    const audio = sacarRuidoFinal({ pcm, tasa: 24000 });
    if (!audio.cortado) { console.log(`${id}: la voz no tiene ruido al final`); process.exit(0); }
    aMp3(audio, dir + 'voz.mp3');
    const ener = energia(audio), palabras = alinear(reel.lineas.map(x => x.texto).join(' '), ener);
    writeFileSync(dir + 'energia.json', JSON.stringify(ener)); writeFileSync(dir + 'palabras.json', JSON.stringify(palabras, null, 1));
    console.log(`${id}: ruido final quitado (${audio.cortado.toFixed(2)} s); voz de ${(ener.length / 30).toFixed(1)} s`); process.exit(0);
  }
  const modelo = await modeloTTS();
  console.log('modelo:', modelo);
  const i = process.argv.indexOf('--reel');
  if (i > 0) {
    const id = process.argv[i + 1];
    const reel = JSON.parse(readFileSync(ruta('guiones.json'), 'utf8')).reels.find(r => r.id === id);
    const voz = reel.voz.replace(/^gemini:/, ''), texto = reel.lineas.map(l => l.texto).join(' ');
    const dir = ruta(`${id}/`); mkdirSync(dir, { recursive: true });
    let audio;
    for (let intento = 1; intento <= 4; intento++) {
      audio = sacarRuidoFinal(await generar(modelo, texto, voz, reel.estiloVoz ?? ESTILO));
      const v = await verificarArranque(audio, texto, { completa: true });
      if (v.ok === null) { console.log('aviso: no se pudo verificar la voz; escuchala con escuchar.mjs'); break; }
      if (v.ok) { if (intento > 1) console.log(`la voz salió bien en el intento ${intento}`); break; }
      const que = v.motivo === 'repetido' ? `Gemini repitió una frase ("${v.frase}…")` : `Gemini leyó el estilo en voz alta ("${v.escuchado.slice(0, 60)}…")`;
      console.log(`intento ${intento}: ${que}; se genera de nuevo`);
      if (intento === 4) { console.error(`✗ la voz salió mal (${v.motivo}) después de 4 intentos: no se guarda`); process.exit(1); }
    }
    if (audio.cortado) console.log(`ruido final quitado: ${audio.cortado.toFixed(2)} s`);
    aMp3(audio, dir + 'voz.mp3');
    const ener = energia(audio);
    const palabras = alinear(texto, ener);
    writeFileSync(dir + 'energia.json', JSON.stringify(ener));
    writeFileSync(dir + 'palabras.json', JSON.stringify(palabras, null, 1));
    console.log(`${id}: ${palabras.length} palabras, ${(ener.length / 30).toFixed(1)} s de audio`);
  } else {
    const TEXTO = '¿Tenés un negocio? Tu página tiene que tener tres cosas, sí o sí. Uno: un botón de WhatsApp. Si tienen que buscar tu número, se van.';
    const dir = ruta('R1/voces/'); mkdirSync(dir, { recursive: true });
    for (const voz of ['Algenib', 'Charon', 'Orus']) { aMp3(await generar(modelo, TEXTO, voz), dir + `gemini-${voz}.mp3`); console.log(`✓ gemini-${voz}.mp3`); }
  }
}
