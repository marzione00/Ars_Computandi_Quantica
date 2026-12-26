// The interference in the algorithm of Bernstein and Vazirani: eight columns are the amplitudes of the register; the
// oracle turns some of them over, then a Hadamard gate on each qubit adds and subtracts them in pairs.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const N = 3;
const SECRET = 0b101;
const HEIGHT = 120; // of an amplitude equal to 1
const label = i => i.toString(2).padStart(N, '0');
const parity = value => (label(value).split('1').length % 2) ^ 1;

/** A Hadamard gate on one bit of the label. */
export const hadamard = (amplitudes, bit) =>
  amplitudes.map((_, i) => {
    const [low, high] = [amplitudes[i & ~(1 << bit)], amplitudes[i | (1 << bit)]];
    return (i & (1 << bit) ? low - high : low + high) / Math.SQRT2;
  });
/** The amplitudes at each moment. */
export function moments() {
  const uniform = Array.from({ length: 2 ** N }, () => 2 ** (-N / 2));
  const signed = uniform.map((a, x) => (parity(x & SECRET) ? -a : a));
  const out = [uniform, signed];
  for (let bit = N - 1; bit >= 0; bit--) out.push(hadamard(out.at(-1), bit));
  return out;
}

export function figure() {
  const states = moments();
  const scene = new Scene(it`Le otto ampiezze del registro durante l’algoritmo di Bernstein e Vazirani`);
  scene.board([520, 160]);
  const columns = states[0].map((_, i) => {
    const corner = [26 + 60 * i, 36, 0];
    const column = scene.column(corner, [34, 34]);
    scene.engrave([corner[0] + 17, 136, 0], label(i), { size: 19, name: i === SECRET ? '' : 'quiet' });
    return column;
  });
  scene.room([26 + 60 * SECRET, 36, HEIGHT]);
  scene.key(
    [330, -60, 150],
    [
      ['blue', it`Ampiezza positiva`],
      ['amber', it`Ampiezza negativa`],
    ],
  );
  const steps = [
    it`Dopo le prime porte di Hadamard le otto ampiezze sono uguali, e una misura darebbe ogni stringa con la stessa probabilità.`,
    it`L’oracolo cambia il segno delle ampiezze per le quali s · x = 1. I moduli restano uguali, e con essi le probabilità.`,
    it`La porta di Hadamard sul primo qubit somma e sottrae le ampiezze delle etichette che differiscono per la prima cifra: metà di esse si annulla.`,
    it`La porta sul secondo qubit compie la stessa operazione sulla cifra centrale e concentra lo stato su due etichette.`,
    it`La terza porta lascia una sola ampiezza diversa da zero, uguale a 1: la misura restituisce la stringa 101 con certezza.`,
  ];
  function show(k, t) {
    const [now, before] = [states[k], states[Math.max(0, k - 1)]];
    columns.forEach((column, i) => {
      const value = mix(before[i], now[i], t);
      column.grow(value * HEIGHT).colour(Math.abs(value) < 0.01 ? '' : value > 0 ? 'blue' : 'amber');
    });
  }
  return { scene, steps, show };
}
