// The mean of many measurements approaches the expected value, and its uncertainty falls with the square root of their
// number. The outcomes are +1 and −1 for a qubit in the state 3/5, 4/5.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const P = 0.36; // the probability of the outcome +1
export const EXPECTED = 2 * P - 1;
const DEVIATION = Math.sqrt(1 - EXPECTED ** 2);
const COUNTS = [1, 10, 100, 1000, 10000];
const [WIDTH, HEIGHT] = [400, 90];

/** The mean after each measurement; always the same outcomes, from a generator with a fixed start. */
export function means(count) {
  let seed = 11;
  let sum = 0;
  return Array.from({ length: count }, (_, i) => {
    seed = (seed * 48271) % 2147483647;
    sum += seed / 2147483647 < P ? 1 : -1;
    return sum / (i + 1);
  });
}

export function figure() {
  const scene = new Scene(
    it`Media progressiva delle misure di Z e fascia di un errore standard intorno al valore atteso`,
  );
  const values = means(COUNTS.at(-1));
  scene.board([WIDTH + 90, 130]);
  // The number of measurements is on a logarithmic scale.
  const at = (n, value) => [40 + (WIDTH * Math.log10(n)) / 4, 50, HEIGHT * (value + 1)];
  scene.wire([at(1, -1), at(10000, -1)], 'axis');
  scene.wire([at(1, -1), at(1, 1)], 'axis');
  const spread = side =>
    Array.from({ length: 41 }, (_, i) => {
      const n = 10 ** (i / 10);
      return at(n, Math.max(-1, Math.min(1, EXPECTED + (side * DEVIATION) / Math.sqrt(n))));
    });
  scene.wire(spread(1), 'curve teal');
  scene.wire(spread(-1), 'curve teal');
  scene.wire([at(1, EXPECTED), at(10000, EXPECTED)], 'track blue');
  const line = scene.wire([at(1, values[0]), at(1, values[0])], 'curve amber');
  const point = scene.packet('amber');
  for (const n of COUNTS) scene.engrave([at(n, 0)[0], 80, 0], whole(n), { size: 17, name: 'quiet' });
  scene.engrave([240, 114, 0], it`Numero delle misure`, { size: 17 });
  scene.plate(at(10000, EXPECTED), [26, -60], it`Valore atteso`, 'blue');
  scene.plate(at(4, EXPECTED + DEVIATION / 2), [60, -60], it`Errore standard`, 'teal');
  scene.room(at(1, 1.6));
  const steps = COUNTS.map((n, k) => {
    if (!k)
      return it`La prima misura di Z dà ${number(values[0], 0)}. Il valore atteso, pari a ${number(EXPECTED, 2)}, si ottiene ponderando i due soli esiti possibili, +1 e −1, con le rispettive probabilità.`;
    const average = number(values[n - 1], 3);
    const error = number(DEVIATION / Math.sqrt(n), 4);
    if (k === 1)
      return it`Su ${whole(n)} misure la media osservata vale ${average}. Le due curve delimitano una fascia simmetrica attorno al valore atteso, con una semiampiezza pari a un errore standard, qui circa ${error}.`;
    if (k === 2)
      return it`Dopo ${whole(n)} prove la media osservata vale ${average} e cade fuori dalla fascia perché la sua distanza dal valore atteso supera un errore standard, qui pari a ${error}.`;
    if (k === 3)
      return it`Con ${whole(n)} misure la media, pari a ${average}, rientra nella fascia. L’errore standard è sceso a circa ${error} e varia in proporzione inversa alla radice quadrata del numero di prove.`;
    return it`Dopo ${whole(n)} misure la media è ${average}. Rispetto al campione di cento misure l’errore standard si è ridotto a un decimo, ossia a ${error}, poiché il numero di prove è aumentato di un fattore cento.`;
  });
  function show(k, t) {
    const n = 10 ** mix(Math.max(0, k - 1), k, t);
    // A hundred points for each factor of ten are more than the eye can tell.
    const shown = [];
    for (let e = 0; e < Math.log10(n); e += 0.01) shown.push(Math.floor(10 ** e));
    shown.push(Math.floor(n));
    line.draw([...new Set([1, ...shown])].map(m => at(m, values[m - 1])));
    const last = Math.floor(n);
    point.write(number(values[last - 1], 2)).place(at(last, values[last - 1]));
  }
  return { scene, steps, show };
}
