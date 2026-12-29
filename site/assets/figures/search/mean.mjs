// The algorithm of Grover on eight boxes: the oracle turns over the amplitude of the solution, the diffuser reflects
// every amplitude about the mean.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const N = 8;
const SOLUTION = 0b101;
const TALL = 130;
const label = x => x.toString(2).padStart(3, '0');
export const mean = amplitudes => amplitudes.reduce((sum, a) => sum + a, 0) / amplitudes.length;
export const marked = amplitudes => amplitudes.map((a, x) => (x === SOLUTION ? -a : a));
export const reflected = amplitudes => amplitudes.map(a => 2 * mean(amplitudes) - a);

export function figure() {
  const start = Array.from({ length: N }, () => 1 / Math.sqrt(N));
  const states = [start];
  for (let k = 0; k < 2; k++) {
    states.push(marked(states.at(-1)));
    states.push(reflected(states.at(-1)));
  }
  const scene = new Scene(
    it`Ampiezze di otto stati di base e loro media durante due iterazioni dell’algoritmo di Grover`,
  );
  scene.board([520, 150]);
  const columns = start.map((_, x) => {
    scene.engrave([43 + 60 * x, 124, 0], label(x), { size: 19, name: x === SOLUTION ? '' : 'quiet' });
    return scene.column([26 + 60 * x, 34, 0], [34, 34]);
  });
  const line = scene.above(() =>
    scene.wire(
      [
        [10, 34, 0],
        [510, 34, 0],
      ],
      'curve red',
    ),
  );
  const name = scene.above(() => scene.text([530, 34, 0], it`media`, 'red'));
  scene.room([26 + 60 * SOLUTION, 34, TALL], [60 + 60 * SOLUTION, 68, -TALL * 0.75], [570, 34, 0]);
  const chance = k => percent(states[k][SOLUTION] ** 2, 1);
  const steps = [
    it`Nella sovrapposizione uniforme ogni ampiezza vale 1/√8, circa ${number(start[0], 3)}. La linea rossa che rappresenta la media passa per la sommità delle otto colonne.`,
    it`L’oracolo cambia il segno della sola ampiezza associata alla soluzione 101. La media delle otto ampiezze scende a circa ${number(mean(states[1]), 3)}.`,
    it`Il diffusore riflette le otto ampiezze rispetto alla media. L’ampiezza di 101 sale a circa ${number(states[2][SOLUTION], 3)} e il suo quadrato dà una probabilità di successo del ${chance(2)}.`,
    it`La seconda applicazione dell’oracolo rende negativa l’ampiezza di 101. Poiché questa ha ora modulo maggiore, la media si abbassa fin quasi a zero.`,
    it`Dopo la seconda riflessione le sette ampiezze delle altre stringhe sono negative. La probabilità di leggere 101 sale al ${chance(4)} e diminuirebbe alla successiva iterazione.`,
  ];
  function show(k, t) {
    const [before, now] = [states[Math.max(0, k - 1)], states[k]];
    const values = now.map((a, x) => mix(before[x], a, t));
    columns.forEach((column, x) => {
      const colour = values[x] < 0 ? 'amber' : x === SOLUTION ? 'green' : 'blue';
      column.grow(values[x] * TALL).colour(colour);
    });
    const level = mean(values) * TALL;
    line.shift([0, 0, level]);
    name.shift([0, 0, level]);
  }
  return { scene, steps, show };
}
