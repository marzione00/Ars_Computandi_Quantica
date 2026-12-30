// Values that cannot have been there before: the square of Mermin and Peres, and the sixteen plans of a local theory.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { arrived } from './plot.mjs';

/** Nine observables of two qubits: those of a row, or of a column, commute. */
export const SQUARE = [
  ['XI', 'IX', 'XX'],
  ['IZ', 'ZI', 'ZZ'],
  ['XZ', 'ZX', 'YY'],
];
/** The product of the three observables of each row and of each column: the identity, with this sign. */
export const SIGNS = { rows: [1, 1, 1], columns: [1, 1, -1] };
/** Values that satisfy every row and every column but the last one. */
const TRIAL = [
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
];
const sign = value => (value > 0 ? '+1' : '−1');

export function square() {
  const scene = new Scene(
    it`Nove osservabili di due qubit in una tabella, con il prodotto di ogni riga e di ogni colonna`,
  );
  scene.board([400, 330]);
  const place = i => 30 + 82 * i;
  const cells = SQUARE.map((line, r) =>
    line.map((name, c) => {
      const box = scene.box([place(c), place(r), 0], [74, 74, 12], 'blue');
      const label = scene.engrave([place(c) + 37, place(r) + 38, 12], name, { size: 24, name: 'bright' });
      return { box, label, name };
    }),
  );
  const rows = SIGNS.rows.map((value, r) =>
    scene.engrave([322, place(r) + 38, 0], sign(value), { size: 26, name: 'green' }),
  );
  const columns = SIGNS.columns.map((value, c) =>
    scene.engrave([place(c) + 37, 300, 0], sign(value), { size: 26, name: value > 0 ? 'green' : 'red' }),
  );
  scene.room([30, 30, 40]);
  const steps = [
    it`Ogni casella rappresenta un’osservabile con esiti +1 e −1. Per esempio, XI indica X sul primo qubit e ZZ il prodotto delle due Z. Le tre osservabili di una stessa riga o colonna sono compatibili.`,
    it`I segni a destra indicano che, qualunque sia lo stato dei due qubit, il prodotto dei tre esiti di ogni riga vale +1.`,
    it`Nelle prime due colonne il prodotto degli esiti vale ancora +1. Il segno rosso indica l’ultima colonna, dove il prodotto delle tre osservabili è −I e quello degli esiti è −1.`,
    it`Assegnando +1 a ogni casella si viola l’ultimo vincolo. Più in generale, se i valori fossero indipendenti dal contesto, il prodotto degli stessi nove numeri dovrebbe valere +1 calcolandolo per righe e −1 calcolandolo per colonne.`,
  ];
  function show(k, t) {
    rows.forEach(one => one.fade(arrived(1, k, t)));
    columns.forEach(one => one.fade(arrived(2, k, t)));
    const trial = k === 3 && t >= 0.5;
    cells.forEach((line, r) =>
      line.forEach(({ box, label, name }, c) => {
        label.write(trial ? sign(TRIAL[r][c]) : name);
        box.colour(trial && c === 2 ? 'red' : 'blue');
      }),
    );
  }
  return { scene, steps, show };
}

/** The value of S for each of the sixteen ways of fixing in advance the four results. */
export const PLANS = Array.from({ length: 16 }, (_, i) => {
  const [a, b, c, d] = [8, 4, 2, 1].map(bit => (i & bit ? -1 : 1));
  return a * c + a * d + b * c - b * d;
});
export function plans() {
  const scene = new Scene(
    it`Valori della combinazione CHSH per le sedici assegnazioni locali deterministiche e per una coppia di Bell`,
  );
  scene.board([590, 150]);
  const level = value => 90 + value * 30;
  PLANS.forEach((value, i) => {
    scene.column([20 + 32 * i, 50, level(0)], [22, 30], value > 0 ? 'blue' : 'teal').grow(value * 30);
  });
  const mean = scene.wire(
    [
      [16, 65, level(0.7)],
      [530, 65, level(0.7)],
    ],
    'curve amber',
  );
  for (const value of [2, -2])
    scene.wire(
      [
        [12, 65, level(value)],
        [534, 65, level(value)],
      ],
      'axis dashed',
    );
  const best = scene.column([546, 50, level(0)], [30, 30], 'green').grow(2 * Math.SQRT2 * 30);
  const label = scene.text([561, 65, level(2 * Math.SQRT2) + 24], number(2 * Math.SQRT2, 2));
  scene.text([4, 65, level(2) + 8], '2');
  scene.text([4, 65, level(-2) - 12], '−2');
  scene.room([4, 65, level(2) + 18]);
  scene.engrave([280, 122, 0], it`Risposte locali`, { size: 18 });
  const steps = [
    it`A ciascuno dei due osservatori si assegnano due risposte, una per direzione di misura. Poiché ogni risposta può valere +1 o −1, si hanno sedici assegnazioni, ciascuna delle quali dà S = 2 oppure S = −2.`,
    it`Se si sceglie a caso fra le sedici assegnazioni, il valore medio di S dipende dalle probabilità attribuite a ciascuna. Qualunque sia la distribuzione di probabilità, la media è compresa fra −2 e 2, i valori indicati dalle due linee tratteggiate.`,
    it`Per una coppia di Bell e le direzioni di misura scelte, la meccanica quantistica prevede S ≈ ${number(2 * Math.SQRT2, 2)}. L’altezza della colonna di destra supera dunque il limite di 2 imposto dai modelli locali.`,
  ];
  function show(k, t) {
    mean.reveal(arrived(1, k, t)).fade(arrived(1, k, t) ? 1 : 0);
    best.fade(arrived(2, k, t));
    label.fade(arrived(2, k, t));
  }
  return { scene, steps, show };
}
