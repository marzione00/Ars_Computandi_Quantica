// The search for a period: the exponents that give the same remainder are at equal distances, and the Fourier transform
// turns that distance into peaks that do not depend on where the series begins.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const Q = 16;
const [BASE, MODULUS] = [2, 15];
const TALL = 130;
const COLOURS = { 1: 'gold', 2: 'cyan', 4: 'violet', 8: 'green' };
export const remainder = x => Number(BigInt(BASE) ** BigInt(x) % BigInt(MODULUS));

/** The moduli of the amplitudes that are left when the remainder has been read. */
export function comb(read) {
  const kept = Array.from({ length: Q }, (_, x) => (remainder(x) === read ? 1 : 0));
  const count = kept.reduce((sum, one) => sum + one, 0);
  return kept.map(one => one / Math.sqrt(count));
}
/** The moduli of the Fourier transform of real amplitudes. */
export function transformed(amplitudes) {
  return amplitudes.map((_, y) => {
    let [re, im] = [0, 0];
    amplitudes.forEach((a, x) => {
      re += a * Math.cos((2 * Math.PI * x * y) / Q);
      im += a * Math.sin((2 * Math.PI * x * y) / Q);
    });
    return Math.hypot(re, im) / Math.sqrt(Q);
  });
}

export function figure() {
  const even = Array.from({ length: Q }, () => 1 / Math.sqrt(Q));
  const moments = [
    { heights: even, colour: x => COLOURS[remainder(x)] },
    { heights: comb(4), colour: () => COLOURS[4] },
    { heights: transformed(comb(4)), colour: () => 'red' },
    { heights: comb(8), colour: () => COLOURS[8] },
    { heights: transformed(comb(8)), colour: () => 'red' },
  ];
  const scene = new Scene(
    it`Le ampiezze del registro degli esponenti durante la ricerca del periodo di 2ˣ modulo 15`,
  );
  scene.board([600, 120]);
  const columns = even.map((_, i) => {
    scene.engrave([33 + 36 * i, 92, 0], String(i), { size: 17, name: 'quiet' });
    return scene.column([20 + 36 * i, 34, 0], [26, 26]);
  });
  scene.room([20, 34, TALL * 0.55], [560, 34, TALL * 0.55]);
  const steps = [
    it`I sedici esponenti hanno la stessa ampiezza, e ciascuno è legato al resto di 2ˣ modulo 15. I quattro colori corrispondono ai resti 1, 2, 4 e 8.`,
    it`Se la lettura del secondo registro dà il resto 4, rimangono gli esponenti 2, 6, 10 e 14: distano fra loro quanto il periodo, ma il punto di partenza dipende dal resto letto.`,
    it`La trasformata di Fourier concentra le ampiezze sui multipli di 16/4 = 4.`,
    it`Con il resto 8 gli esponenti rimasti sono 3, 7, 11 e 15.`,
    it`La trasformata ha i medesimi massimi: lo spostamento della serie modifica le fasi e lascia invariati i moduli.`,
  ];
  function show(k, t) {
    const [before, now] = [moments[Math.max(0, k - 1)], moments[k]];
    columns.forEach((column, i) => {
      const height = mix(before.heights[i], now.heights[i], t);
      const { colour } = t < 0.5 ? before : now;
      column.grow(height * TALL).colour(height > 0.01 ? colour(i) : '');
    });
  }
  return { scene, steps, show };
}
