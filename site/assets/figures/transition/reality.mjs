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
    it`Ogni casella è un’osservabile di due qubit, con i soli valori +1 e −1: XI misura X sul primo, ZZ il prodotto delle due Z. Le tre caselle di una riga, o di una colonna, si possono misurare insieme.`,
    it`Il prodotto dei tre esiti di una riga vale sempre +1.`,
    it`Il prodotto dei tre esiti vale +1 anche nelle prime due colonne, e −1 nella terza.`,
    it`Si supponga che ogni casella possieda un valore prima della misura. Il prodotto dei nove valori sarebbe +1 calcolato per righe e −1 calcolato per colonne: qualunque assegnazione, come questa, viola almeno una condizione.`,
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
  const scene = new Scene(it`La somma S per ognuno dei sedici piani possibili, e il valore quantistico`);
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
  scene.engrave([280, 122, 0], it`I sedici piani`, { size: 18 });
  const steps = [
    it`Se i risultati sono fissati in anticipo, ciascuno dei due osservatori dispone di due risposte, una per ogni domanda. I piani possibili sono sedici, e la somma S vale sempre 2 oppure −2.`,
    it`Una teoria che scelga il piano a caso ottiene una media dei sedici valori, compresa quindi fra −2 e 2.`,
    it`Una coppia di Bell dà ${number(2 * Math.SQRT2, 2)}. Nessuna mescolanza di piani la può imitare, comunque sia costruita.`,
  ];
  function show(k, t) {
    mean.reveal(arrived(1, k, t)).fade(arrived(1, k, t) ? 1 : 0);
    best.fade(arrived(2, k, t));
    label.fade(arrived(2, k, t));
  }
  return { scene, steps, show };
}
