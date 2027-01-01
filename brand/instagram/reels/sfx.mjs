// HU-21 · Efectos de sonido de los reels formato E, sintetizados acá (sin bajar sonidos de otros).
// efectos: [{ t, tipo }] de tension.js (tipo: whoosh, tecla, golpe, campana). Devuelve un audio PCM de 16 bits, mono, 24 kHz,
// de `duracion` segundos, para mezclar con la voz en ffmpeg.
export const TASA = 24000;

// ruido repetible (siempre suena igual)
function ruido(semilla) { let s = semilla >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1; }

const SONIDOS = {
  // aire que pasa: ruido filtrado que sube y baja (0,35 s)
  whoosh: () => {
    const n = Math.round(0.35 * TASA), r = ruido(7), out = new Float32Array(n); let lp = 0;
    for (let i = 0; i < n; i++) { const x = i / n, env = Math.sin(Math.PI * x) ** 1.5, k = 0.05 + 0.5 * x; lp += (r() - lp) * k; out[i] = lp * env * 1.6 * 0.5; }
    return out;
  },
  // tecla: un click corto
  tecla: () => {
    const n = Math.round(0.035 * TASA), r = ruido(3), out = new Float32Array(n);
    for (let i = 0; i < n; i++) out[i] = r() * Math.exp(-i / (n * 0.18)) * 0.5;
    return out;
  },
  // golpe de la persiana: bombo grave que baja de tono + metal (0,6 s)
  golpe: () => {
    const n = Math.round(0.6 * TASA), r = ruido(11), out = new Float32Array(n); let fase = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / TASA, f = 55 + 120 * Math.exp(-t * 18); fase += 2 * Math.PI * f / TASA;
      lp += (r() - lp) * 0.6;
      out[i] = (Math.sin(fase) * Math.exp(-t * 7) * 0.9 + lp * Math.exp(-t * 20) * 0.5 + Math.sin(2 * Math.PI * 310 * t) * Math.exp(-t * 14) * 0.2);
    }
    return out;
  },
  // campanita al prenderse el cartel: dos tonos agudos que se apagan (0,9 s)
  campana: () => {
    const n = Math.round(0.9 * TASA), out = new Float32Array(n);
    for (let i = 0; i < n; i++) { const t = i / TASA; out[i] = (Math.sin(2 * Math.PI * 1568 * t) * 0.5 + Math.sin(2 * Math.PI * 2349 * t) * 0.3 + Math.sin(2 * Math.PI * 3136 * t) * 0.1) * Math.exp(-t * 5.5) * Math.min(1, t * 400); }
    return out;
  },
};
export const GANANCIA = { whoosh: 0.55, tecla: 0.45, golpe: 0.95, campana: 0.5 };

export function mezclarEfectos(efectos, duracion) {
  const total = Math.round(duracion * TASA), mezcla = new Float32Array(total);
  for (const { t, tipo } of efectos) {
    const s = SONIDOS[tipo]?.(); if (!s) throw new Error(`no hay un sonido "${tipo}"`);
    const ini = Math.round(t * TASA), g = GANANCIA[tipo] ?? 0.5;
    for (let i = 0; i < s.length && ini + i < total; i++) if (ini + i >= 0) mezcla[ini + i] += s[i] * g;
  }
  const pcm = Buffer.alloc(total * 2);
  for (let i = 0; i < total; i++) pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, Math.tanh(mezcla[i]))) * 32000), i * 2);
  return pcm;
}
