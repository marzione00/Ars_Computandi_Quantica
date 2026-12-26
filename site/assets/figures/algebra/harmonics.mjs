// Fourier analysis: the sums of a series, a sequence that moves, a wave and its transform, two waves on the same points.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { between, wall } from '../transition/plot.mjs';

const TURN = 2 * Math.PI;
/** The sum of the first terms of the series of the constant 1, on a string of length 1. */
export const partial = (x, terms) => {
  let sum = 0;
  for (let i = 0; i < terms; i++) sum += (4 / (Math.PI * (2 * i + 1))) * Math.sin((2 * i + 1) * Math.PI * x);
  return sum;
};
/** The mean square of what the sum leaves out. */
export const missing = terms => {
  let sum = 1;
  for (let i = 0; i < terms; i++) sum -= 8 / (Math.PI * (2 * i + 1)) ** 2;
  return sum;
};
const TERMS = [1, 2, 3, 10];
export function series() {
  const scene = new Scene(it`Le somme di 1, 2, 3 e 10 sinusoidi e la funzione costante`);
  const { at, points, title } = wall(scene, { to: 1, top: 1.3, wide: 430, tall: 150 });
  scene.room(at(0, 1.4), at(1, 1.4));
  scene.wire([at(0), at(0, 1), at(1, 1), at(1)], 'curve teal');
  const curves = TERMS.map(terms =>
    scene.wire(
      points(x => partial(x, terms), 0, 1, 240),
      'curve blue',
    ),
  );
  title(it`Posizione fra 0 e L`);
  const told = TERMS.map(terms => percent(missing(terms)));
  const steps = [
    it`Una sola sinusoide si avvicina alla funzione costante soltanto in media. Il quadrato medio dell’errore è il ${told[0]}.`,
    it`Con la terza armonica il centro si appiattisce, e l’errore scende al ${told[1]}. Le armoniche pari hanno coefficiente nullo.`,
    it`Con tre termini l’errore è il ${told[2]}. La somma oscilla intorno al valore corretto.`,
    it`Con dieci termini è il ${told[3]}. Vicino agli estremi la somma supera ancora 1 di circa il 18%, in una zona più stretta.`,
  ];
  function show(k, t) {
    curves.forEach((curve, i) => curve.fade(i === k ? (k ? t : 1) : i === k - 1 ? 1 - t : 0));
  }
  return { scene, steps, show };
}

const SEQUENCE = [1, 2, 1, 0, 0, 0, 0, 0];
/** The coordinates of a sequence in the basis of the waves: [real, imaginary], with the measure of the lesson. */
export function transform(list) {
  const size = list.length;
  return list.map((_, y) =>
    list.reduce(
      ([re, im], value, x) => {
        const angle = (-TURN * x * y) / size;
        return [
          re + (value * Math.cos(angle)) / Math.sqrt(size),
          im + (value * Math.sin(angle)) / Math.sqrt(size),
        ];
      },
      [0, 0],
    ),
  );
}
const SHIFTS = [0, 1, 2];
export function shift() {
  const scene = new Scene(it`Una successione di otto valori che si sposta, e la sua trasformata`);
  const [gap, side, deep] = [38, 26, 250];
  scene.board([8 * gap + 24, 104]);
  scene.box([0, 146, -8], [8 * gap + 24, deep - 126, 8], 'board');
  const left = i => 24 + gap * i;
  const columns = SEQUENCE.map((_, x) => scene.column([left(x), 30, 0], [side, side], 'blue'));
  const heights = SEQUENCE.map((_, y) => scene.column([left(y), 166, 0], [side, side], 'amber'));
  const hands = SEQUENCE.map((_, y) => {
    const centre = [left(y) + side / 2, 234, 0];
    scene.disc([centre[0], centre[1], 0], 15, 3);
    return { centre, arrow: scene.arrow(centre, centre, 'arrow teal') };
  });
  scene.plate([left(7) + 30, 50, 0], [40, -20], it`Successione`, 'blue');
  scene.plate([left(7) + 30, 180, 0], [40, 0], it`Moduli`, 'amber');
  scene.plate([left(7) + 30, 234, 0], [30, 40], it`Fasi`, 'teal');
  scene.room([left(0), 30, 110]);
  const parts = transform(SEQUENCE);
  const steps = [
    it`La successione è concentrata nei primi tre posti. Nella base delle onde le coordinate con frequenza bassa sono le maggiori.`,
    it`Spostandola di un posto i moduli restano identici, e ogni fase ruota di un angolo proporzionale alla frequenza.`,
    it`Un secondo spostamento ruota ancora le fasi della stessa quantità. La misura, che dipende dai moduli, non lo rivela.`,
  ];
  function show(k, t) {
    const moved = between(SHIFTS, k, t);
    columns.forEach((column, x) => {
      // On the way each value passes from one place to the next.
      const [from, to] = [SHIFTS[Math.max(0, k - 1)], SHIFTS[k]].map(s => SEQUENCE[(x - s + 8) % 8]);
      column.grow(mix(from, to, t) * 40);
    });
    parts.forEach(([re, im], y) => {
      const size = Math.hypot(re, im);
      heights[y].grow(size * 60);
      const angle = Math.atan2(im, re) - (TURN * y * moved) / 8;
      const { centre, arrow } = hands[y];
      const [cx, cy] = centre;
      arrow
        .fade(size > 1e-9 ? 1 : 0)
        .aim([cx, cy, 3], [cx + 14 * Math.cos(angle), cy - 14 * Math.sin(angle), 3]);
    });
  }
  return { scene, steps, show };
}

const WIDTHS = [1, 0.5, 2];
export function widths() {
  const scene = new Scene(it`Una gaussiana e la sua trasformata, con tre larghezze`);
  // Two walls on one board: the wave behind, the transform in front.
  const [wide, tall] = [380, 130];
  scene.board([wide + 48, 250]);
  const place = deep => (x, value) => [24 + ((x + 6) / 12) * wide, deep, value * tall];
  const [behind, before] = [place(50), place(190)];
  for (const at of [behind, before]) scene.wire([at(-6, 0), at(6, 0)], 'axis');
  const trace = (at, law) => Array.from({ length: 181 }, (_, i) => at(-6 + i / 15, law(-6 + i / 15)));
  const density = spread => x => Math.exp(-(x ** 2) / (2 * spread ** 2)) / (spread * 2.6);
  const wave = scene.wire([behind(0, 0)], 'curve blue');
  const turned = scene.wire([before(0, 0)], 'curve amber');
  const rulers = [
    ['blue', behind],
    ['amber', before],
  ].map(([colour, at]) => [scene.wire([at(0, 0)], `curve ${colour}`), at]);
  scene.room(behind(0, 1.1));
  scene.plate(behind(6, 0), [30, -40], it`Posizione`, 'blue');
  scene.plate(before(6, 0), [30, 30], it`Numero d’onda`, 'amber');
  const steps = WIDTHS.map((spread, i) => {
    const [a, b] = [number(spread, 1), number(1 / (2 * spread), 2)];
    return [
      it`Con Δx = ${a} si ha Δk = ${b}. Le due curve sono i quadrati dei moduli, e i segmenti hanno lunghezza doppia della deviazione standard.`,
      it`Dimezzando la larghezza della forma d’onda, quella della trasformata raddoppia: Δx = ${a} e Δk = ${b}.`,
      it`Una forma d’onda larga, con Δx = ${a}, richiede un intervallo ristretto di numeri d’onda, Δk = ${b}. Il prodotto è sempre 1/2.`,
    ][i];
  });
  function show(k, t) {
    const spread = Math.exp(between(WIDTHS.map(Math.log), k, t));
    const both = [spread, 1 / (2 * spread)];
    wave.draw(trace(behind, density(both[0])));
    turned.draw(trace(before, density(both[1])));
    rulers.forEach(([ruler, at], i) => {
      const [x, y] = at(-both[i], 0);
      const [end] = at(both[i], 0);
      ruler.draw([
        [x, y + 16, 0],
        [end, y + 16, 0],
      ]);
    });
  }
  return { scene, steps, show };
}

const [SAMPLES, SLOW] = [10, 1];
/** The two waves that agree on ten points of an interval of length 1. */
export const twins = [x => Math.sin(TURN * SLOW * x), x => -Math.sin(TURN * (SAMPLES - SLOW) * x)];
export function samples() {
  const scene = new Scene(it`Due onde che coincidono in dieci punti`);
  const { at, points } = wall(scene, { to: 1, top: 1, wide: 440, tall: 62, depth: 110 });
  const lift = list => list.map(([x, y, z]) => [x, y, z + 80]);
  scene.wire(lift([at(0), at(1)]), 'axis');
  const [slow, fast] = twins.map((law, i) =>
    scene.wire(lift(points(law, 0, 1, 360)), `curve ${i ? 'amber' : 'blue'}`),
  );
  scene.room(...lift([at(0, 1.2), at(1, 1.2)]));
  Array.from({ length: SAMPLES + 1 }, (_, i) =>
    scene.ball(lift([at(i / SAMPLES, twins[0](i / SAMPLES))])[0], 6, 'teal'),
  );
  const steps = [
    it`Un programma conosce soltanto i valori nei punti. Una sinusoide che compie un’oscillazione li attraversa tutti.`,
    it`Anche una sinusoide con nove oscillazioni passa per gli stessi punti. Senza un’ulteriore ipotesi le due sono indistinguibili.`,
  ];
  function show(k, t) {
    slow.reveal(k ? 1 : t || 1);
    fast.fade(k ? 1 : 0).reveal(k ? t : 0);
  }
  return { scene, steps, show };
}
