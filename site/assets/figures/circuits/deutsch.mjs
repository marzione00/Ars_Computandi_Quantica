// The four functions from one bit to one bit in the algorithm of Deutsch: the oracle writes f(0) and f(1) in two signs,
// the last gate H adds and subtracts them.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const TALL = 90;
const FUNCTIONS = [
  { values: [0, 0], name: 'f(x) = 0' },
  { values: [1, 1], name: 'f(x) = 1' },
  { values: [0, 1], name: 'f(x) = x' },
  { values: [1, 0], name: 'f(x) = 1 − x' },
];
/** The amplitudes of the register after the oracle and after the last gate. */
export function amplitudes([f0, f1]) {
  const [a, b] = [(-1) ** f0 * Math.SQRT1_2, (-1) ** f1 * Math.SQRT1_2];
  return { signs: [a, b], ends: [(a + b) * Math.SQRT1_2, (a - b) * Math.SQRT1_2] };
}

export function figure() {
  const scene = new Scene(it`I segni prodotti dall’oracolo di Deutsch e le ampiezze dopo l’ultima porta`);
  scene.board([480, 170]);
  const place = x => [x, 50, 0];
  const signs = [40, 120].map(x => scene.column(place(x), [48, 48]));
  scene.box([222, 40, 0], [50, 68, 26], 'violet');
  scene.engrave([247, 84, 26], 'H', { size: 32, name: 'bright' });
  const ends = [320, 400].map(x => scene.column(place(x), [48, 48]));
  for (const [x, name] of [
    [64, 'x = 0'],
    [144, 'x = 1'],
    [344, '|0⟩'],
    [424, '|1⟩'],
  ])
    scene.engrave([x, 136, 0], name, { size: 18, name: 'quiet' });
  scene.plate([88, 70, 20], [-80, -110], it`Dopo l’oracolo`);
  scene.plate([400, 50, 30], [50, -110], it`Prima della misura`);
  scene.room([344, 50, TALL + 30], [64, 98, -TALL], [448, 98, -TALL]);
  const steps = FUNCTIONS.map(({ values: [f0, f1], name }) => {
    const { ends: result } = amplitudes([f0, f1]);
    const text = it`${name}: i segni sono ${f0 ? '−' : '+'} e ${f1 ? '−' : '+'}, e le ampiezze finali ${number(result[0], 0)} e ${number(result[1], 0)}.`;
    return f0 === f1
      ? text + it` L’esito 0 indica che la funzione è costante.`
      : text + it` L’esito 1 indica che i due valori sono diversi.`;
  });
  const paint = (column, value) =>
    column.grow(value * TALL).colour(Math.abs(value) < 0.01 ? '' : value > 0 ? 'gold' : 'cyan');
  function show(k, t) {
    const [before, now] = [FUNCTIONS[Math.max(0, k - 1)], FUNCTIONS[k]].map(one => amplitudes(one.values));
    signs.forEach((column, i) => paint(column, mix(before.signs[i], now.signs[i], t)));
    ends.forEach((column, i) => paint(column, mix(before.ends[i], now.ends[i], t)));
  }
  return { scene, steps, show };
}
