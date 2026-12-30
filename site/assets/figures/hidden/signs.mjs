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
  const scene = new Scene(
    it`Variazioni delle otto ampiezze del registro d’ingresso nell’algoritmo di Bernstein e Vazirani per s = 101`,
  );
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
    it`Le prime tre porte H preparano una sovrapposizione uniforme delle otto stringhe. Una misura a questo punto del circuito darebbe ciascuna stringa con probabilità 1/8.`,
    it`Per s = 101 il prodotto s · x vale 1 modulo due quando la prima e l’ultima cifra di x sono diverse. L’oracolo cambia il segno delle quattro ampiezze corrispondenti e ne conserva il modulo.`,
    it`La porta H sul qubit di sinistra combina le ampiezze delle stringhe che differiscono soltanto nella prima cifra. In ciascuna coppia si annulla l’ampiezza della stringa che comincia per 0.`,
    it`La porta H sul qubit centrale annulla le ampiezze delle stringhe che hanno 1 in seconda posizione. Rimangono quindi le sole ampiezze di 100 e 101.`,
    it`La porta H sul qubit di destra combina le due ampiezze di segno opposto, annullando quella di 100 e portando a uno quella di 101. La misura restituisce quindi 101 con certezza.`,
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
