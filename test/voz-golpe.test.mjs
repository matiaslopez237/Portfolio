// Golpe de ruido pegado al final de la voz de Gemini (R9, 2026-12-20): se corta; una voz normal no se toca.
import test from 'node:test';
import assert from 'node:assert/strict';
import { quitarGolpeFinal, sacarRuidoFinal, verificarArranque, hayRepeticion } from '../brand/instagram/reels/voz-gemini.mjs';

const TASA = 24000;
// segundos de "voz" (seno modulado) con la amplitud dada
function tramo(seg, amp) {
  const b = Buffer.alloc(Math.round(seg * TASA) * 2);
  for (let i = 0; i < b.length / 2; i++) b.writeInt16LE(Math.round(amp * 32767 * Math.sin(i / 9) * (0.6 + 0.4 * Math.sin(i / 3000))), i * 2);
  return b;
}
const voz = (seg) => tramo(seg, 0.25);

test('un golpe fuerte pegado a la última palabra se corta', () => {
  const pcm = Buffer.concat([voz(3), tramo(0.4, 0.04), tramo(0.25, 0.95)]);   // voz, cola suave, golpe hasta el final
  const r = quitarGolpeFinal({ pcm, tasa: TASA });
  assert.ok(r.cortado > 0.2 && r.cortado < 0.35, `cortó ${r.cortado} s`);
  assert.ok(r.pcm.length < pcm.length);
});

test('una voz sin golpe queda igual', () => {
  const pcm = Buffer.concat([voz(3), tramo(0.4, 0.04)]);
  const r = quitarGolpeFinal({ pcm, tasa: TASA });
  assert.equal(r.cortado, 0);
  assert.equal(r.pcm.length, pcm.length);
});

test('una palabra final fuerte pero larga (más de 0,5 s) no se toca', () => {
  const pcm = Buffer.concat([voz(3), tramo(0.4, 0.04), tramo(0.9, 0.95)]);
  assert.equal(quitarGolpeFinal({ pcm, tasa: TASA }).cortado, 0);
});

test('sacarRuidoFinal también corta ese golpe', () => {
  const pcm = Buffer.concat([voz(3), tramo(0.4, 0.04), tramo(0.25, 0.95)]);
  assert.ok(sacarRuidoFinal({ pcm, tasa: TASA }).cortado > 0.2);
});

test('verificarArranque no rompe si no hay clave: devuelve "no se pudo verificar"', async () => {
  const antes = process.env.GEMINI_API_KEY; process.env.GEMINI_API_KEY = '';
  try { const r = await verificarArranque({ pcm: voz(1), tasa: TASA }, 'Casi la mitad de la gente'); assert.equal(r.ok, null); }
  finally { process.env.GEMINI_API_KEY = antes; }
});

// R18 (2026-12-23): Gemini repitió la frase de la persiana y el reel salió con el audio duplicado.
const GUION = 'Para esa persona, tu negocio tiene la persiana baja. Una página web la deja levantada las 24 horas. Que te encuentren.';

test('hayRepeticion: una voz que dice cada frase una vez está bien', () => {
  assert.equal(hayRepeticion(GUION, GUION).repetido, false);
});

test('hayRepeticion: detecta una frase dicha dos veces (el caso del R18)', () => {
  const dicho = 'Para esa persona, tu negocio tiene la persiana baja. Una página web la deja levantada las 24 horas. Para esa persona, tu negocio tiene la persiana baja. Una página web la deja levantada las 24 horas. Que te encuentren.';
  const r = hayRepeticion(dicho, GUION);
  assert.equal(r.repetido, true);
  assert.match(r.frase, /persona/);
});

test('hayRepeticion: una frase que el guion ya repite a propósito no cuenta como error', () => {
  const guion = 'No te quedes afuera. No te quedes afuera. Escribime.';
  assert.equal(hayRepeticion(guion, guion).repetido, false);
});

test('hayRepeticion: las palabras sueltas repetidas (un "que que") no alcanzan', () => {
  assert.equal(hayRepeticion('Para esa persona, tu negocio tiene la la persiana baja.', GUION).repetido, false);
});
