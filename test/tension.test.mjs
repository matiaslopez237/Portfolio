// Tests de la HU-21 (formato E "Tensión y giro"): validación del guion, efectos de sonido y mezcla. Correr: npm run test:unit
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { mezclarEfectos, TASA } from '../brand/instagram/reels/sfx.mjs';

const T = createRequire(import.meta.url)('../brand/instagram/reels/tension.js');
const guion = () => JSON.parse(readFileSync(new URL('../brand/instagram/reels/guiones.json', import.meta.url), 'utf8')).reels.find(r => r.id === 'R18');

test('RN-21.10: el guion del R18 pasa la validación de escenas', () => {
  assert.equal(T.validarEscenas(guion()), true);
});

test('la primera línea tiene que traer una escena de tensión, y la última tiene que ser el cierre', () => {
  const sinEscena = guion(); delete sinEscena.lineas[0].escena;
  assert.throws(() => T.validarEscenas(sinEscena), /línea 1/);
  const sinCierre = guion(); sinCierre.lineas.at(-1).escena = { tipo: 'persiana', estado: 'sube', en: 'Que' };
  assert.throws(() => T.validarEscenas(sinCierre), /cierre/);
});

test('falta el giro: sin una persiana que baja no es un reel E', () => {
  const g = guion(); g.lineas.forEach(l => { if (l.escena?.estado === 'baja') l.escena.estado = 'sube'; });
  assert.throws(() => T.validarEscenas(g), /giro/);
});

test('la palabra del golpe tiene que estar en su línea', () => {
  const g = guion(); g.lineas.find(l => l.escena?.estado === 'baja').escena.en = 'inexistente';
  assert.throws(() => T.validarEscenas(g), /inexistente/);
});

test('efectos: whoosh en cada cambio de escena, golpe al caer la persiana y campanita al prenderse el cartel', () => {
  const plan = [
    { desde: 0, escena: { tipo: 'busqueda', texto: 'ab' } },
    { desde: 7.8, escena: { tipo: 'persiana', estado: 'baja', enAbs: 10.3 } },
    { desde: 10.9, escena: { tipo: 'persiana', estado: 'sube', enAbs: 11.7 } },
    { desde: 12.9, escena: { tipo: 'cierre' } },
  ];
  const fx = T.efectos(plan), tipos = fx.map(x => x.tipo);
  assert.equal(tipos.filter(t => t === 'whoosh').length, 3, 'un whoosh por cada escena que no es la primera');
  assert.equal(tipos.filter(t => t === 'tecla').length, 2, 'una tecla por letra');
  assert.deepEqual(fx.find(x => x.tipo === 'golpe'), { t: 10.3, tipo: 'golpe' });
  assert.deepEqual(fx.find(x => x.tipo === 'campana'), { t: 11.7, tipo: 'campana' });
  assert.deepEqual(fx.map(x => x.t), [...fx.map(x => x.t)].sort((a, b) => a - b), 'ordenados por tiempo');
});

test('mezcla: un golpe suena donde se pidió, sin pasarse del tope, y el resto es silencio', () => {
  const pcm = mezclarEfectos([{ t: 1, tipo: 'golpe' }], 3);
  assert.equal(pcm.length, 3 * TASA * 2);
  let pico = 0, primero = -1;
  for (let i = 0; i < pcm.length / 2; i++) { const v = Math.abs(pcm.readInt16LE(i * 2)); if (v > pico) pico = v; if (primero < 0 && v > 500) primero = i / TASA; }
  assert.ok(pico > 8000 && pico <= 32000, `pico ${pico}`);
  assert.ok(Math.abs(primero - 1) < 0.05, `el golpe empieza a los ${primero} s`);
  assert.equal(Math.max(...[...Array(TASA)].map((_, i) => Math.abs(pcm.readInt16LE(i * 2)))), 0, 'el primer segundo es silencio');
});

test('mezcla: un sonido que no existe avisa', () => {
  assert.throws(() => mezclarEfectos([{ t: 0, tipo: 'trompeta' }], 1), /trompeta/);
});
