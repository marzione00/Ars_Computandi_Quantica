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
    it`Elementi diagonali del commutatore qp − pq per l’oscillatore troncato a quattro, sei e otto livelli`,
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
    it`Con quattro livelli, i primi tre elementi diagonali di qp − pq valgono 1 in unità di iħ e il quarto vale ${number(commutator(4)[3])}. La loro somma è nulla perché il commutatore di due matrici di dimensione finita ha traccia nulla.`,
    it`Con sei livelli anche il quarto e il quinto elemento diagonale valgono 1. Perché la traccia rimanga nulla, il sesto deve valere ${number(commutator(6)[5])}.`,
    it`Con otto livelli l’ultimo elemento diagonale vale −7 e compensa i sette precedenti, tutti uguali a 1. Finché la dimensione delle matrici è finita, la traccia nulla impedisce che tutti gli elementi diagonali valgano 1.`,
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
  const scene = new Scene(
    it`Funzioni d’onda dei primi tre livelli di una buca a pareti infinite e densità di probabilità del terzo livello`,
  );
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
      ['blue', it`Funzione d’onda`],
      ['amber', it`Densità di probabilità`],
    ],
  );
  const steps = [
    it`Nello stato fondamentale la funzione d’onda descrive una sola semionda fra le pareti della buca e si annulla soltanto alle due estremità.`,
    it`Al secondo livello le due semionde si raccordano in un nodo al centro della buca. Il numero d’onda raddoppia e l’energia, proporzionale al suo quadrato, quadruplica.`,
    it`Al terzo livello l’energia è nove volte quella dello stato fondamentale. La curva color ambra rappresenta la densità di probabilità, pari al quadrato del modulo della funzione d’onda in blu.`,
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
