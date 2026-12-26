// The two mechanics of 1925 and 1926: tables of numbers whose product depends on the order, and waves held in a box.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { gauge } from '../concepts/parts.mjs';
import { arrived, between, wall } from './plot.mjs';

const zero = n => Array.from({ length: n }, () => new Array(n).fill(0));
const times = (a, b) =>
  a.map((line, i) => line.map((_, j) => a.reduce((sum, __, k) => sum + a[i][k] * b[k][j], 0)));
/**
 * The diagonal of qp − pq, in units of ih/2π, for the first n levels of an oscillator. The tables of position and
 * momentum are built from the one that lowers a level, whose entries are the square roots of 1, 2, 3…
 */
export function commutator(n) {
  const lower = zero(n);
  const raise = zero(n);
  for (let k = 1; k < n; k++) lower[k - 1][k] = raise[k][k - 1] = Math.sqrt(k);
  const [ab, ba] = [times(lower, raise), times(raise, lower)];
  return ab.map((line, i) => line[i] - ba[i][i]);
}
const SHOWN = 8;
export function order() {
  const scene = new Scene(
    it`La differenza fra i due prodotti di posizione e quantità di moto, livello per livello`,
  );
  scene.board([SHOWN * 54 + 30, 170]);
  const columns = Array.from({ length: SHOWN }, (_, i) => {
    scene.engrave([48 + 54 * i, 128, 0], String(i + 1), { size: 20, name: 'quiet' });
    return scene.column([30 + 54 * i, 44, 120], [36, 36]);
  });
  const texts = columns.map((_, i) => scene.text([48 + 54 * i, 62, 120], ''));
  scene.wire(
    [
      [20, 62, 120],
      [SHOWN * 54 + 20, 62, 120],
    ],
    'axis',
  );
  const sizes = [4, 6, 8];
  const steps = [
    it`Troncando le tabelle ai primi quattro livelli, la differenza fra i prodotti nei due ordini vale 1 sui primi tre e ${number(commutator(4)[3])} sull’ultimo: la somma degli elementi è sempre zero.`,
    it`Con sei livelli il valore anomalo si sposta all’ultimo posto, e vale ${number(commutator(6)[5])}.`,
    it`Con otto livelli accade lo stesso. La regola, che richiede il valore 1 ovunque, è soddisfatta soltanto da tabelle infinite: nessun sistema con un numero finito di stati possiede una posizione e una quantità di moto di questo genere.`,
  ];
  function show(k, t) {
    const [was, is] = [sizes[Math.max(0, k - 1)], sizes[k]].map(commutator);
    columns.forEach((column, i) => {
      const value = mix(was[i] ?? 0, is[i] ?? 0, t);
      const there = Math.abs(value) > 0.01;
      column
        .grow(value * 15)
        .colour(value > 0 ? 'blue' : 'red')
        .fade(there ? 1 : 0);
      texts[i]
        .write(there ? number(value, 0) : '')
        .shift([0, 0, value > 0 ? value * 15 + 26 : value * 15 - 34]);
    });
  }
  scene.room([30, 44, 170]);
  return { scene, steps, show };
}

/** The wave of a particle held in a box of unit width, at its n-th level. */
export const standing = (n, x) => Math.sqrt(2) * Math.sin(n * Math.PI * x);
export function box() {
  const scene = new Scene(it`Le prime tre onde stazionarie di una particella chiusa in una scatola`);
  const { points } = wall(scene, { to: 1, top: 2, wide: 300, tall: 66, depth: 150, beside: 100 });
  const lift = list => list.map(([x, y, z]) => [x, y, z + 70]);
  scene.wire(lift(points(() => 0)), 'axis');
  for (const x of [34, 334])
    scene.wire(
      [
        [x, 40, 0],
        [x, 40, 160],
      ],
      'track',
    );
  const wave = scene.wire(lift(points(x => standing(1, x))), 'curve blue');
  const chance = scene.wire(lift(points(x => standing(1, x) ** 2)), 'curve amber');
  const level = gauge(scene, [390, 60], it`energia`, { tall: 130 });
  scene.key(
    [130, 40, 236],
    [
      ['blue', it`Onda`],
      ['amber', it`Probabilità`],
    ],
  );
  const steps = [
    it`Un’onda chiusa fra due pareti deve annullarsi agli estremi, come quella di una corda. La più semplice compie mezza oscillazione.`,
    it`La seconda ne compie due mezze, e la sua energia è quattro volte quella della prima. I valori intermedi sono esclusi dalla condizione agli estremi.`,
    it`La terza ha energia nove volte maggiore. Il quadrato dell’onda, in ambra, è la probabilità di trovare la particella in ciascun punto.`,
  ];
  function show(k, t) {
    const [was, is] = [Math.max(1, k), k + 1];
    const now = x => mix(standing(was, x), standing(is, x), t);
    wave.draw(lift(points(now)));
    chance.draw(lift(points(x => now(x) ** 2))).fade(arrived(2, k, t));
    const energy = between([1, 4, 9], k, t);
    level(energy / 9, number(energy, 0), 'teal');
  }
  return { scene, steps, show };
}
