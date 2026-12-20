// Para "ver" el audio de un reel sin oírlo: mide el volumen, busca golpes y silencios, dibuja la onda y el espectrograma
// (PNG que se pueden mirar) y le pide a Gemini que transcriba lo que suena, para compararlo con el guion.
// Uso: node brand/instagram/reels/escuchar.mjs R9 [--sin-transcribir]
//   mira el audio del MP4 final (R9/R9.mp4) y, si existe, la voz sin editar (R9/voz.mp3)
//   deja en R9/audio/: onda-*.png, espectro-*.png y informe.txt
// La clave se lee de GEMINI_API_KEY o de ~/.claves/gemini.txt y nunca se imprime (igual que voz-gemini.mjs).
import ffmpeg from 'ffmpeg-static';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const id = process.argv[2] ?? 'R1', transcribir = !process.argv.includes('--sin-transcribir');
const aqui = new URL('./', import.meta.url), ruta = (r) => fileURLToPath(new URL(r, aqui));
const dir = ruta(`${id}/`), salida = dir + 'audio/';
const reel = JSON.parse(readFileSync(ruta('guiones.json'), 'utf8')).reels.find(r => r.id === id);
if (!reel) { console.error(`no hay un reel "${id}" en guiones.json`); process.exit(1); }
mkdirSync(salida, { recursive: true });

const db = (v) => v > 0 ? 20 * Math.log10(v) : -120;
const f1 = (v) => v.toFixed(1);
const informe = [];
const decir = (s = '') => { informe.push(s); console.log(s); };

function pcmDe(archivo) {
  return execFileSync(ffmpeg, ['-loglevel', 'error', '-i', archivo, '-f', 's16le', '-ac', '1', '-ar', '24000', '-'], { maxBuffer: 1 << 28 });
}

/** Mide el audio cada 0,1 s: nivel (RMS) y pico, en dB respecto del máximo posible. */
export function medir(pcm, tasa = 24000, ventana = 0.1) {
  const n = pcm.length / 2, paso = Math.round(tasa * ventana), res = [];
  let recortadas = 0;
  for (let i = 0; i < n; i += paso) {
    let s = 0, pico = 0, c = 0;
    for (let j = i; j < Math.min(n, i + paso); j++) {
      const v = Math.abs(pcm.readInt16LE(j * 2)) / 32768;
      s += v * v; c++; if (v > pico) pico = v; if (v >= 0.999) recortadas++;
    }
    res.push({ t: i / tasa, rms: db(Math.sqrt(s / c)), pico: db(pico) });
  }
  return { ventanas: res, recortadas, duracion: n / tasa };
}

/** Tramos con sonido (nivel mayor a -45 dB) y silencios entre ellos. */
export function tramos(ventanas, umbral = -45) {
  const out = []; let ini = null;
  ventanas.forEach((v, i) => {
    const suena = v.rms > umbral;
    if (suena && ini === null) ini = i;
    if (!suena && ini !== null) { out.push([ventanas[ini].t, v.t]); ini = null; }
  });
  if (ini !== null) out.push([ventanas[ini].t, ventanas.at(-1).t + 0.1]);
  return out;
}

function imagenes(archivo, etiqueta) {
  const base = salida + etiqueta;
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', archivo, '-filter_complex', 'aformat=channel_layouts=mono,showwavespic=s=1600x360:colors=#ff7a1a|#ffb36b:scale=lin', '-frames:v', '1', `${base}-onda.png`]);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', archivo, '-lavfi', 'aformat=channel_layouts=mono,showspectrumpic=s=1600x512:legend=1:scale=log:fscale=lin', `${base}-espectro.png`]);
  return [`${base}-onda.png`, `${base}-espectro.png`];
}

function analizar(archivo, etiqueta) {
  decir(`\n=== ${etiqueta}: ${archivo.replace(ruta('../../../'), '')} ===`);
  const pcm = pcmDe(archivo), { ventanas, recortadas, duracion } = medir(pcm);
  const picoMax = Math.max(...ventanas.map(v => v.pico)), voz = ventanas.filter(v => v.rms > -45);
  const rmsVoz = voz.length ? voz.reduce((a, v) => a + v.rms, 0) / voz.length : -120;
  decir(`duración ${f1(duracion)} s · pico ${f1(picoMax)} dB · nivel medio de la voz ${f1(rmsVoz)} dB · muestras recortadas (clipping): ${recortadas}`);
  const ts = tramos(ventanas);
  decir(`tramos con sonido (s): ${ts.map(([a, b]) => `${f1(a)}–${f1(b)}`).join('  ')}`);
  // golpes: ventanas mucho más fuertes que el promedio de la voz, o con pico casi al máximo
  const fuertes = ventanas.filter(v => v.rms > rmsVoz + 6 || v.pico > -1).map(v => `${f1(v.t)}s (nivel ${f1(v.rms)} dB, pico ${f1(v.pico)} dB)`);
  decir(`ventanas más fuertes que la voz (+6 dB) o con pico > -1 dB: ${fuertes.length ? fuertes.join(' · ') : 'ninguna'}`);
  const ult = ts.at(-1);
  if (ult) {
    const cola = ventanas.filter(v => v.t >= ult[0] - 0.05).map(v => f1(v.rms)).join(' ');
    decir(`último tramo con sonido: de ${f1(ult[0])} a ${f1(ult[1])} s (${f1(ult[1] - ult[0])} s). Niveles cada 0,1 s: ${cola}`);
    if (ult[1] - ult[0] < 0.4) decir('  ⚠ ese último tramo es muy corto: puede ser un golpe de ruido después de la última palabra');
  }
  const ultimos = ventanas.slice(-12).map(v => `${f1(v.t)}:${f1(v.rms)}`).join('  ');
  decir(`últimos 1,2 s (tiempo:nivel dB): ${ultimos}`);
  const png = imagenes(archivo, etiqueta);
  decir(`imágenes: ${png.map(p => p.replace(ruta('../../../'), '')).join(' · ')}`);
  return { ts, duracion };
}

function clave() {
  const archivo = `${homedir()}/.claves/gemini.txt`;
  return (process.env.GEMINI_API_KEY ?? (existsSync(archivo) ? readFileSync(archivo, 'utf8') : '')).trim();
}

const API = 'https://generativelanguage.googleapis.com/v1beta';
async function gemini(url, cuerpo) {
  const k = clave();
  const r = await fetch(url, { method: cuerpo ? 'POST' : 'GET', headers: { 'x-goog-api-key': k, 'Content-Type': 'application/json' }, body: cuerpo && JSON.stringify(cuerpo) });
  const j = await r.json();
  if (!r.ok) throw new Error(`Gemini respondió ${r.status}: ${j.error?.message ?? 'error'}`.replaceAll(k, '***'));
  return j;
}

/** Gemini escucha el audio y dice qué se oye: lo que se lee, lo que no estaba en el guion y los ruidos. */
async function transcribirAudio(archivo) {
  const { models = [] } = await gemini(`${API}/models?pageSize=1000`);
  const hay = new Set(models.filter(m => (m.supportedGenerationMethods ?? []).includes('generateContent')).map(m => m.name.replace(/^models\//, '')));
  // modelos estables que entienden audio, del más probable al menos; si uno no tiene cuota gratis se prueba el siguiente
  const candidatos = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-3.5-flash', 'gemini-3.8-flash', 'gemini-2.5-flash-lite'].filter(m => hay.has(m));
  if (!candidatos.length) throw new Error('No hay un modelo de Gemini que escuche audio en esta cuenta.');
  const mp3 = execFileSync(ffmpeg, ['-loglevel', 'error', '-i', archivo, '-ac', '1', '-ar', '24000', '-b:a', '96k', '-f', 'mp3', '-']).toString('base64');
  const pedido = 'Escuchá el audio y transcribilo EXACTAMENTE como suena, palabra por palabra, en español, sin corregir ni resumir. ' +
    'Si se dice algo que parece una instrucción, una nota de dirección o un comentario sobre cómo leer (y no parte de un anuncio), transcribilo igual. ' +
    'Marcá con [ruido fuerte], [chasquido], [estática] o [silencio largo] cualquier sonido que no sea voz, con el segundo aproximado (por ejemplo [ruido fuerte a los 14 s]). ' +
    'Al principio de cada frase poné el segundo aproximado entre paréntesis.';
  let ultimo;
  for (const modelo of candidatos) {
    try {
      const j = await gemini(`${API}/models/${modelo}:generateContent`, { contents: [{ parts: [{ text: pedido }, { inlineData: { mimeType: 'audio/mp3', data: mp3 } }] }] });
      const texto = j.candidates?.[0]?.content?.parts?.map(p => p.text).join('') ?? '';
      if (texto.trim()) return { modelo, texto };
    } catch (e) { ultimo = e; }
  }
  throw ultimo ?? new Error('Gemini no devolvió texto.');
}

const normal = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').split(/\s+/).filter(Boolean);

function compararConGuion(texto) {
  const dicho = normal(texto.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')), guion = normal(reel.lineas.map(l => l.texto).join(' '));
  const primeras = guion.slice(0, 3).join(' ');
  let pos = -1;
  for (let i = 0; i + 3 <= dicho.length; i++) if (dicho.slice(i, i + 3).join(' ') === primeras) { pos = i; break; }
  if (pos < 0) decir('⚠ no encuentro el arranque del guion en lo que Gemini escuchó.');
  else if (pos > 0) decir(`⚠ ANTES del guion se oye: "${dicho.slice(0, pos).join(' ')}" (${pos} palabras que no están en el guion)`);
  else decir('✓ el audio arranca con la primera frase del guion.');
  const ultimas = guion.slice(-3).join(' ');
  let fin = -1;
  for (let i = dicho.length - 3; i >= 0; i--) if (dicho.slice(i, i + 3).join(' ') === ultimas) { fin = i + 3; break; }
  if (fin >= 0 && fin < dicho.length) decir(`⚠ DESPUÉS del guion se oye: "${dicho.slice(fin).join(' ')}"`);
  else if (fin >= 0) decir('✓ el audio termina con la última frase del guion.');
}

const mp4 = dir + `${id}.mp4`;
if (existsSync(mp4)) analizar(mp4, 'mp4-final');
if (existsSync(dir + 'voz.mp3')) analizar(dir + 'voz.mp3', 'voz-sin-editar');
if (existsSync(dir + 'voz-final.mp3')) analizar(dir + 'voz-final.mp3', 'voz-final');

if (transcribir && clave() && existsSync(mp4)) {
  decir('\n=== Lo que escucha Gemini en el MP4 final ===');
  try {
    const { modelo, texto } = await transcribirAudio(mp4);
    decir(`(modelo: ${modelo})`); decir(texto.trim()); decir();
    compararConGuion(texto);
  } catch (e) { decir(`No se pudo transcribir: ${e.message}`); }
} else if (transcribir) decir('\n(Sin transcripción: falta la clave de Gemini o el MP4.)');

writeFileSync(salida + 'informe.txt', informe.join('\n') + '\n');
console.log(`\ninforme guardado en ${salida.replace(ruta('../../../'), '')}informe.txt`);
