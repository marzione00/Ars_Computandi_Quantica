// The amplitudes of two qubits as a table: when the qubits are independent every cell is the product of a row and of a
// column; for a Bell pair there are no rows and columns that give the table.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const TALL = 110;
const S = Math.SQRT1_2;
const outer = (a, b) => a.flatMap(x => b.map(y => x * y));
const STATES = [
  { a: [0.6, 0.8], b: [1, 0] },
  { a: [0.6, 0.8], b: [S, S] },
  { a: [S, S], b: [S, S] },
  { a: null, b: null, cells: [S, 0, 0, S] },
].map(state => ({ ...state, cells: state.cells ?? outer(state.a, state.b) }));
/** Zero exactly when the four amplitudes are products: the determinant of their table. */
export const determinant = ([a, b, c, d]) => a * d - b * c;

export function figure() {
  const scene = new Scene(it`Le quattro ampiezze di due qubit disposte in una tabella`);
  scene.board([360, 330]);
  const row = [0, 1].map(i => scene.column([30, 120 + 90 * i, 0], [40, 54]));
  const column = [0, 1].map(j => scene.column([120 + 90 * j, 30, 0], [54, 40]));
  const cells = [0, 1, 2, 3].map(i => scene.column([120 + 90 * (i % 2), 120 + 90 * (i >> 1), 0], [54, 54]));
  for (const i of [0, 1]) {
    scene.engrave([147 + 90 * i, 306, 0], `b = ${i}`, { size: 18, name: 'quiet' });
    scene.engrave([318, 152 + 90 * i, 0], `a = ${i}`, { size: 18, name: 'quiet' });
  }
  const names = [
    scene.plate([30, 200, 10], [-40, -90], it`Ampiezze di a`, 'cyan'),
    scene.plate([200, 30, 10], [60, -90], it`Ampiezze di b`, 'violet'),
  ];
  const none = scene.plate([120, 120, 0], [-130, -120], it`Nessun fattore`, 'red');
  scene.room([147, 120, TALL]);
  const steps = STATES.map(({ a, b, cells: values }) => {
    const shown = values.map(value => number(value, 2)).join('; ');
    return a
      ? it`I qubit sono indipendenti, con ampiezze (${a.map(v => number(v, 2)).join('; ')}) e (${b.map(v => number(v, 2)).join('; ')}). Ogni casella è il prodotto della riga per la colonna: ${shown}.`
      : it`Nella coppia di Bell le ampiezze sono ${shown}. Il prodotto delle caselle sulla diagonale è 1/2, quello delle altre due è nullo, e non esistono due fattori che diano la tabella.`;
  });
  function show(k, t) {
    const [before, now] = [STATES[Math.max(0, k - 1)], STATES[k]];
    const paint = (part, from, to, colour) => {
      const value = mix(from ?? 0, to ?? 0, t);
      part.grow(value * TALL).colour(value > 0.01 ? colour : '');
    };
    row.forEach((part, i) => paint(part, before.a?.[i], now.a?.[i], 'cyan'));
    column.forEach((part, i) => paint(part, before.b?.[i], now.b?.[i], 'violet'));
    cells.forEach((part, i) => paint(part, before.cells[i], now.cells[i], 'gold'));
    for (const name of names) name.fade(now.a ? 1 : 1 - t);
    none.fade(now.a ? 0 : t);
  }
  return { scene, steps, show };
}
