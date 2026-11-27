// Tests de la HU-19 (reels "¿Sabías que…?"): la lógica de las escenas, sin dibujar ni renderizar.
// Correr: npm run test:unit
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { validarEscenas, planEscenas, escenaEn, valorContado, TIPOS } = createRequire(import.meta.url)('../brand/instagram/reels/sabias.js');

const reel = (escenas) => ({ id: 'RX', formato: 'sabias', dato: 'D5', lineas: escenas.map(e => ({ texto: 'hola', ...(e === undefined ? {} : { escena: e }) })) });

test('CA-19.3: la primera línea tiene que ser la pregunta ("¿Sabías que…?")', () => {
  assert.doesNotThrow(() => validarEscenas(reel([{ tipo: 'pregunta', icono: 'navegador' }, { tipo: 'numero', valor: 46, sufijo: ' %' }, { tipo: 'cierre' }])));
  assert.throws(() => validarEscenas(reel([{ tipo: 'numero', valor: 46 }, { tipo: 'cierre' }])), /línea 1.*pregunta/);
});

test('CA-19.4: tiene que haber un dato (número o fechas) y terminar con el cierre', () => {
  assert.throws(() => validarEscenas(reel([{ tipo: 'pregunta', icono: 'camara' }, { tipo: 'cierre' }])), /dato/);
  assert.throws(() => validarEscenas(reel([{ tipo: 'pregunta', icono: 'camara' }, { tipo: 'numero', valor: 1 }])), /cierre/);
});

test('validarEscenas: avisa con el número de línea si un tipo o un ícono no existe', () => {
  assert.throws(() => validarEscenas(reel([{ tipo: 'pregunta', icono: 'nave' }, { tipo: 'numero', valor: 1 }, { tipo: 'cierre' }])), /línea 1.*ícono "nave"/);
  assert.throws(() => validarEscenas(reel([{ tipo: 'pregunta', icono: 'camara' }, { tipo: 'grafico' }, { tipo: 'cierre' }])), /línea 2.*"grafico"/);
  assert.throws(() => validarEscenas(reel([{ tipo: 'pregunta', icono: 'camara' }, { tipo: 'fechas', desde: 1975 }, { tipo: 'cierre' }])), /línea 2.*desde.*hasta/);
  assert.ok(TIPOS.includes('no') && TIPOS.includes('texto'));
});

test('planEscenas / escenaEn: una línea sin "escena" mantiene la anterior, y cada escena empieza con su línea', () => {
  const lineas = [
    { ini: 0.3, fin: 2, escena: { tipo: 'pregunta', icono: 'camara' } },
    { ini: 2, fin: 3.5, escena: { tipo: 'fechas', desde: 1975, hasta: 2012 } },
    { ini: 3.5, fin: 5 },
    { ini: 5, fin: 7, escena: { tipo: 'cierre' } },
  ];
  const plan = planEscenas(lineas);
  assert.equal(escenaEn(plan, 0).escena.tipo, 'pregunta');   // desde el cuadro 0, aunque la voz arranque a los 0,3 s
  assert.equal(escenaEn(plan, 2.5).escena.tipo, 'fechas');
  assert.equal(escenaEn(plan, 4).escena.tipo, 'fechas');
  assert.ok(Math.abs(escenaEn(plan, 4).desde - 2) < 1e-9, 'la escena sigue contando desde que empezó');
  assert.equal(escenaEn(plan, 6).escena.tipo, 'cierre');
});

test('valorContado: el número sube de 0 al valor (con su prefijo y sufijo) y queda fijo al final', () => {
  const e = { tipo: 'numero', valor: 46, sufijo: ' %' };
  assert.equal(valorContado(e, 0), '0 %');
  assert.equal(valorContado(e, 1), '46 %');
  const medio = Number(valorContado(e, 0.5).replace(/\D/g, ''));
  assert.ok(medio > 0 && medio < 46, `a la mitad muestra ${medio}`);
  assert.equal(valorContado({ tipo: 'numero', valor: 50, prefijo: 'US$ ', sufijo: ' M' }, 1), 'US$ 50 M');
  assert.equal(valorContado({ tipo: 'numero', valor: 1975, contar: false }, 0), '1975');   // los años no se cuentan
});
