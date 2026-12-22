// Tests de la HU-17 (RN-17.9): voz más ágil. Correr: npm run test:unit
// acortarPausas trabaja sobre el audio crudo (PCM de 16 bits, un canal); la aceleración la hace ffmpeg (atempo).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acortarPausas, insertarPausa } from '../brand/instagram/reels/velocidad.mjs';

const TASA = 8000;
// arma un audio con tramos de [segundos, sonido?]: el sonido es un tono, el silencio son ceros
function audio(tramos) {
  const muestras = [];
  for (const [seg, suena] of tramos) for (let i = 0; i < Math.round(seg * TASA); i++) muestras.push(suena ? Math.round(12000 * Math.sin(i / 3)) : 0);
  const b = Buffer.alloc(muestras.length * 2); muestras.forEach((v, i) => b.writeInt16LE(v, i * 2)); return b;
}
const dur = (pcm) => pcm.length / 2 / TASA;

test('CA-17.8: una pausa de 0,9 s en el medio queda de 0,25 s y el sonido no se toca', () => {
  const r = acortarPausas({ pcm: audio([[0.3, 1], [0.9, 0], [0.3, 1]]), tasa: TASA }, { pausaMax: 0.25 });
  assert.ok(Math.abs(dur(r.pcm) - 0.85) < 0.03, `dura ${dur(r.pcm).toFixed(3)} s`);
  assert.ok(Math.abs(r.quitado - 0.65) < 0.03, `quitó ${r.quitado.toFixed(3)} s`);
});

test('CA-17.8: las pausas cortas (de 0,25 s o menos) quedan como están', () => {
  const pcm = audio([[0.3, 1], [0.2, 0], [0.3, 1]]);
  const r = acortarPausas({ pcm, tasa: TASA }, { pausaMax: 0.25 });
  assert.equal(r.pcm.length, pcm.length);
  assert.equal(r.quitado, 0);
});

test('CA-17.8: el silencio del principio queda en 0,1 s como mucho', () => {
  const r = acortarPausas({ pcm: audio([[0.5, 0], [0.3, 1]]), tasa: TASA }, { pausaMax: 0.25 });
  assert.ok(dur(r.pcm) <= 0.41, `dura ${dur(r.pcm).toFixed(3)} s`);
});

// RN-17.9: con la voz acelerada, los gestos también: el martillo se levanta en PREPARAR / velocidad
import { createRequire } from 'node:module';
const { planGestos } = createRequire(import.meta.url)('../brand/instagram/reels/gestos.js');
test('CA-17.8: con velocidad 1,5 el martillo se prepara en 1,1 / 1,5 s antes de "Hefesto" (sin velocidad, sigue pidiendo 1,1 s)', () => {
  const lineas = [{ ini: 1, fin: 2 }, { ini: 2, fin: 4, martillo: true, marca: 2.2 }];
  assert.throws(() => planGestos(lineas), /no hay tiempo para levantar el martillo/);
  const plan = planGestos(lineas, { velocidad: 1.5 });
  assert.ok(Math.abs(plan[1].golpe - plan[1].desde - 1.1 / 1.5) < 1e-9, `se prepara en ${(plan[1].golpe - plan[1].desde).toFixed(3)} s`);
});

test('CA-17.8: los tiempos de la voz original se pasan a la voz recortada (las palabras se ubican antes de recortar)', () => {
  // sonido de 0 a 0,3 s, silencio hasta 1,2 s, sonido hasta 1,5 s: se quitan 0,65 s del medio del silencio
  const r = acortarPausas({ pcm: audio([[0.3, 1], [0.9, 0], [0.3, 1]]), tasa: TASA }, { pausaMax: 0.25 });
  assert.ok(Math.abs(r.mover(0.2) - 0.2) < 0.02, `0,2 s queda en ${r.mover(0.2)}`);
  assert.ok(Math.abs(r.mover(1.3) - 0.65) < 0.03, `1,3 s queda en ${r.mover(1.3)}`);
  assert.ok(r.mover(0.8) >= r.mover(0.4) && r.mover(0.8) <= r.mover(1.3), 'un momento dentro del silencio quitado queda entre los dos sonidos');
});

// Regresión con la voz real del R3 a x1,5 (2026-11-26): el alineador ubicaba "Sin tener que buscar el número" en un instante
// (cada frase buscaba la pausa más cercana a donde "debería" terminar y la penúltima se quedaba sin pausa).
import { alinear } from '../brand/instagram/reels/voz-gemini.mjs';
test('CA-17.8: las frases se ubican en orden y cada una dura algo (voz real del R3)', () => {
  const patron = '############.###############.###.......########################################..######################......######################.........############################....................#################....############.##.#################..';
  const ener = [...patron].map(c => c === '#' ? 0.5 : 0);
  const texto = 'Así pide turno un paciente. Entra a la página y mira los servicios. Toca el botón de WhatsApp. Y el mensaje ya está escrito. Sin tener que buscar el número. En Hefesto Webs forjamos tu página a medida.';
  const p = alinear(texto, ener);
  for (let i = 1; i < p.length; i++) assert.ok(p[i].inicio >= p[i - 1].inicio, `"${p[i].texto}" (${p[i].inicio}) empieza antes que "${p[i - 1].texto}" (${p[i - 1].inicio})`);
  const sin = p.find(w => w.texto === 'Sin'), numero = p.find(w => w.texto === 'número'), en = p.find(w => w.texto === 'En');
  assert.ok(numero.fin - sin.inicio > 0.5, `"Sin tener que buscar el número" dura ${(numero.fin - sin.inicio).toFixed(2)} s`);
  assert.ok(en.inicio > 6.6, `"En Hefesto" empieza en ${en.inicio} s y la última frase arranca después de la pausa de 0,67 s`);
});

// RN-19.8: pausa de curiosidad después de "¿Sabías que…?"
const palabras = () => [
  { texto: 'Sabías', inicio: 0, fin: 0.25 }, { texto: 'que', inicio: 0.3, fin: 0.5 },
  { texto: 'Blockbuster', inicio: 0.7, fin: 1.2 },
];

test('CA-19.7: un silencio natural de 0,2 s después de "¿Sabías que?" se estira a 1 s y las palabras de después se corren', () => {
  const pcm = audio([[0.5, 1], [0.2, 0], [0.5, 1]]);
  const r = insertarPausa({ pcm, tasa: TASA }, palabras(), 2, 1.0);
  assert.ok(Math.abs(dur(r.pcm) - 2.0) < 0.03, `dura ${dur(r.pcm).toFixed(3)} s`);
  assert.ok(Math.abs(r.pausa - 1.0) < 0.05, `pausa ${r.pausa.toFixed(3)} s`);
  assert.ok(Math.abs(r.palabras[2].inicio - 1.5) < 0.05, `la tercera palabra arranca a los ${r.palabras[2].inicio} s`);
  assert.equal(r.palabras[1].fin, 0.5, 'las palabras de antes no se mueven');
});

test('CA-19.7: si ya había una pausa de 1 s o más, no se agrega nada', () => {
  const pcm = audio([[0.5, 1], [1.2, 0], [0.5, 1]]);
  const p = [{ texto: 'Sabías', inicio: 0, fin: 0.25 }, { texto: 'que', inicio: 0.3, fin: 0.5 }, { texto: 'Blockbuster', inicio: 1.7, fin: 2.2 }];
  const r = insertarPausa({ pcm, tasa: TASA }, p, 2, 1.0);
  assert.equal(r.pcm.length, pcm.length);
  assert.ok(r.pausa >= 1.0);
});

test('CA-19.7: si las palabras vienen pegadas (sin silencio), se mete la pausa entera', () => {
  const pcm = audio([[1.2, 1]]);
  const r = insertarPausa({ pcm, tasa: TASA }, palabras(), 2, 1.0);
  assert.ok(Math.abs(dur(r.pcm) - 2.2) < 0.03, `dura ${dur(r.pcm).toFixed(3)} s`);
  assert.ok(Math.abs(r.pausa - 1.0) < 0.05);
});
