// Steps de la HU-19 (reels "¿Sabías que…?"). Los de formato, cierre y textos son los de la HU-17 (HU-17.steps.mjs).
import { Given, Then } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = new URL('../../', import.meta.url);
const ruta = (r) => fileURLToPath(new URL(r, raiz));
const leer = (r) => readFileSync(ruta(r), 'utf8').replace(/\r\n/g, '\n');
const json = (r) => JSON.parse(leer(r));

// Filas de datos.md: | # | Dato | Fuente | Puente | Aprobado |
function filasDatos() {
  return leer('brand/instagram/datos/datos.md').split('\n').filter(l => /^\| D\d+ \|/.test(l))
    .map(l => { const c = l.split('|').slice(1, -1).map(s => s.trim()); return { id: c[0], dato: c[1], fuente: c[2], puente: c[3], aprobado: c[4] }; });
}

Given('la lista de datos', function () {
  this.datos = filasDatos();
  assert.ok(this.datos.length > 0, 'datos.md no tiene datos');
});
Then('cada dato tiene una fuente con link, un puente y la columna de aprobado completa', function () {
  const malos = this.datos.filter(d => !/\]\(https?:\/\//.test(d.fuente) || !d.puente || !d.aprobado).map(d => d.id);
  assert.deepEqual(malos, []);
});

Given('el reel "¿Sabías que…?" {string}', function (id) {
  this.reel = id;
  this.guion = json('brand/instagram/reels/guiones.json').reels.find(r => r.id === id);
  assert.ok(this.guion, `no hay un reel "${id}" en guiones.json`);
  assert.equal(this.guion.formato, 'sabias', `el reel ${id} no es de formato "sabias"`);
  this.dir = `brand/instagram/reels/${id}/`;
  this.filaDato = filasDatos().find(d => d.id === this.guion.dato);
});

Then('su dato está aprobado en la lista', function () {
  assert.ok(this.filaDato, `el dato ${this.guion.dato} no está en datos.md`);
  assert.match(this.filaDato.aprobado, /^sí/, `el dato ${this.guion.dato} no está aprobado`);
});

const sabias = (w) => {
  const f = w.dir + 'subtitulos.json';
  assert.ok(existsSync(ruta(f)), 'falta ' + f + ' (correr render.mjs)');
  const s = json(f);
  assert.ok(s.sabias, 'subtitulos.json no trae las medidas de "sabias"');
  return s;
};
Then('en el cuadro 0 ya se ve "¿Sabías que…?"', function () {
  assert.ok(sabias(this).sabias.preguntaCuadro0 > 0.5, 'en el cuadro 0 no se ve "¿Sabías que…?"');
});
Then('hay movimiento antes de los 0,5 segundos', function () {
  assert.ok(sabias(this).sabias.movimiento, 'nada se mueve en el primer medio segundo');
});
Then('el dato principal aparece antes de los {int} segundos', function (seg) {
  const d = sabias(this).sabias.datoDesde;
  assert.ok(d !== null && d < seg, `el dato aparece a los ${d} s`);
});
Then('tiene una línea "Fuente:" con la fuente de su dato', function () {
  const md = leer('brand/instagram/textos.md');
  const m = new RegExp(`^## Reel ${this.reel} · [^\\n]*\\n+\`\`\`texto\\n([\\s\\S]*?)\\n\`\`\``, 'm').exec(md);
  assert.ok(m, `falta el texto del reel ${this.reel}`);
  const linea = m[1].split('\n').find(l => l.startsWith('Fuente:'));
  assert.ok(linea, 'el texto no tiene "Fuente:"');
  // la fuente del texto tiene que nombrar algo de la fuente de la lista (el autor o la institución)
  const claves = (this.filaDato.fuente.match(/[A-ZÁÉÍÓÚ][\p{L}]{3,}/gu) ?? []).filter(w => !['Nota', 'Página'].includes(w));
  assert.ok(claves.some(k => linea.includes(k)), `"${linea}" no nombra la fuente de la lista (${claves.join(', ')})`);
});

// CA-19.7 (RN-19.8): la voz abre con "¿Sabías que…?" solo y hay 1 s de pausa antes del dato
Then('su primera línea hablada es solo "¿Sabías que…?"', function () {
  assert.equal(this.guion.lineas[0].texto, '¿Sabías que…?', 'la primera línea del guion no es "¿Sabías que…?"');
});
Then('deja una pausa de {int} segundo antes del dato', function (seg) {
  assert.equal(this.guion.pausaCuriosidad, seg, `el guion tiene que pedir "pausaCuriosidad": ${seg}`);
  const medida = sabias(this).sabias.pausaCuriosidad;
  assert.ok(typeof medida === 'number' && Math.abs(medida - seg) <= 0.1, `la pausa medida en el audio es de ${medida} s`);
});
