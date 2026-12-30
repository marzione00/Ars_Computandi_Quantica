// A matrix applied to a state: every column of the matrix is multiplied by the amplitude of its input, and the rows are
// added. The matrix is that of the gate H.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { during, mix } from '../engine/space.mjs';

const TALL = 100;
const S = Math.SQRT1_2;
const H = [
  [S, S],
  [S, -S],
];
const INPUTS = [
  [1, 0],
  [0, 1],
  [S, S],
  [S, -S],
];
export const times = (matrix, vector) =>
  matrix.map(row => row.reduce((sum, entry, i) => sum + entry * vector[i], 0));
const written = value =>
  Math.abs(value) < 1e-9
    ? '0'
    : Math.abs(Math.abs(value) - S) < 1e-9
      ? value < 0
        ? '−1/√2'
        : '1/√2'
      : number(value, 2);

const ending = ([a, b]) => it` Le ampiezze in uscita sono ${written(a)} e ${written(b)}.`;

export function figure() {
  const scene = new Scene(it`Prodotto della matrice di Hadamard per i vettori di quattro stati di ingresso`);
  scene.board([430, 330]);
  const place = (r, c) => [90 + 80 * c, 40 + 80 * r, 0];
  const cells = H.map((row, r) =>
    row.map((_, c) => ({ column: scene.column(place(r, c), [54, 54]), row: r, input: c })),
  );
  const out = [0, 1].map(r => scene.column([340, 40 + 80 * r, 0], [54, 54]));
  const into = [0, 1].map(c => scene.column([90 + 80 * c, 240, 0], [54, 54]));
  for (const i of [0, 1]) {
    scene.engrave([117 + 80 * i, 318, 0], `|${i}⟩`, { size: 20, name: 'quiet' });
    scene.engrave([420, 78 + 80 * i, 0], `|${i}⟩`, { size: 20, name: 'quiet' });
  }
  scene.plate([90, 60, 0], [-60, -40], it`Matrice H`);
  scene.plate([117, 294, 4], [-50, 60], it`Ampiezze in ingresso`, 'blue');
  scene.plate([394, 60, 20], [40, -70], it`Ampiezze in uscita`, 'blue');
  scene.room([367, 40, TALL + 20], [117, 40, TALL]);
  const steps = [
    it`Per l’ingresso |0⟩ contribuisce soltanto la prima colonna di H, che rappresenta lo stato |+⟩.`,
    it`Per l’ingresso |1⟩ si ottiene la seconda colonna di H, che rappresenta lo stato |−⟩ e ha la seconda componente negativa.`,
    it`Per l’ingresso |+⟩ le due colonne di H hanno lo stesso peso. Nella prima riga i contributi si sommano e nella seconda si annullano, per cui si ottiene |0⟩.`,
    it`Per l’ingresso |−⟩ i coefficienti delle due colonne hanno segno opposto. I contributi si annullano nella prima riga e si sommano nella seconda, producendo lo stato |1⟩.`,
  ].map((text, k) => text + ending(times(H, INPUTS[k])));
  const paint = (column, value) =>
    column.grow(value * TALL).colour(Math.abs(value) < 0.01 ? '' : value > 0 ? 'blue' : 'amber');
  function show(k, t) {
    const [now, before] = [INPUTS[k], INPUTS[Math.max(0, k - 1)]];
    const vector = now.map((value, i) => mix(before[i], value, during(t, 0, 0.6)));
    into.forEach((column, i) => paint(column, vector[i]));
    for (const { column, row, input } of cells.flat()) paint(column, H[row][input] * vector[input]);
    times(H, vector).forEach((value, r) => paint(out[r], value));
  }
  return { scene, steps, show };
}
