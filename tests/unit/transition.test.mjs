// The part on the origins: the numbers of its figures and of its experiments, compared with the theory and with the
// measurements of the time.
import test from 'node:test';
import assert from 'node:assert/strict';
import { emitted, freed, longer } from '../../site/assets/figures/transition/atoms.mjs';
import { remaining } from '../../site/assets/figures/transition/cavity.mjs';
import { shares, urn, ways } from '../../site/assets/figures/transition/chances.mjs';
import { complexions, digits } from '../../site/assets/figures/transition/counting.mjs';
import { amplitudes, intensity } from '../../site/assets/figures/transition/fields.mjs';
import { MEASURES, foreseen } from '../../site/assets/figures/transition/isochromatic.mjs';
import { least, pair } from '../../site/assets/figures/transition/limits.mjs';
import { commutator, standing } from '../../site/assets/figures/transition/mechanics.mjs';
import { branches, trail, velocity } from '../../site/assets/figures/transition/readings.mjs';
import { PLANS, SIGNS, SQUARE } from '../../site/assets/figures/transition/reality.mjs';
import { mean } from '../../site/assets/figures/transition/resonators.mjs';
import { classical, density } from '../../site/assets/figures/transition/returning.mjs';
import { SPECTRA } from '../../site/assets/figures/transition/spectrum.mjs';
import { after, energy } from '../../site/assets/figures/transition/states.mjs';
import { distances, motion } from '../../site/assets/lab/experiments/pendulums.mjs';
import { LAWS, peak, share } from '../../site/assets/lab/experiments/radiation.mjs';

const near = (a, b, error = 1e-9, where = '') =>
  assert.ok(Math.abs(a - b) <= error, `${where} ${a} invece di ${b}`);
const sum = list => list.reduce((a, b) => a + b, 0);
const integral = (law, from, to, parts = 4000) =>
  (sum(Array.from({ length: parts }, (_, i) => law(from + ((i + 0.5) * (to - from)) / parts))) *
    (to - from)) /
  parts;

test('stato: senza attrito e senza forza l’energia del pendolo si conserva', () => {
  const path = motion(2, 0, { friction: 0, last: 60 });
  for (const [angle, speed] of path) near(energy(angle, speed), energy(2, 0), 1e-6);
});
test('stato: nella previsione ogni passo raddoppia la distanza, finché è piccola', () => {
  assert.equal(after(0).a, after(0).b);
  assert.equal(after(8).a.slice(0, 2), after(8).b.slice(0, 2));
  assert.notEqual(after(10).a[0], after(10).b[0]);
});
test('pendoli: la differenza cresce con la forza 1,2 e si annulla con una debole', () => {
  const run = (push, apart) => distances(motion(0.2, push), motion(0.2 + apart, push));
  assert.ok(run(0.5, 1e-2).at(-1) < 1e-9);
  const lost = [1e-2, 1e-4, 1e-6].map(apart => run(1.2, apart).findIndex(d => d > 1));
  assert.ok(lost[0] > 0 && lost[0] < lost[1] && lost[1] < lost[2], String(lost));
});
test('onde: l’interferenza e il numero delle ampiezze', () => {
  assert.equal(intensity(0), 4);
  near(intensity(Math.PI), 0);
  near(integral(intensity, 0, 2 * Math.PI) / (2 * Math.PI), 2, 1e-9);
  assert.deepEqual(amplitudes(6), { waves: 12, qubits: 64 });
});
test('probabilità: le ripartizioni delle molecole e il modello dell’urna', () => {
  assert.equal(ways(10, 5), 252);
  for (const n of [10, 100]) near(sum(shares(n)), 1, 1e-12);
  near(sum(shares(100).slice(4, 7)), 0.9973, 1e-4);
  const counts = urn();
  assert.equal(counts[0], 40);
  counts.slice(1).forEach((count, i) => assert.equal(Math.abs(count - counts[i]), 1));
});
test('Le colonne del 40%, 50% e 60% comprendono da 35 a 64 molecole su cento', () => {
  const columns = shares(100);
  for (const index of [4, 5, 6]) {
    const first = 10 * index - 5;
    const counts = Array.from({ length: 10 }, (_, offset) => ways(100, first + offset));
    near(columns[index], sum(counts) / 2 ** 100, 1e-12);
  }
});
test('corpo nero: le leggi, le misure del 1900 e il conteggio di Planck', () => {
  near(remaining(3), 0.008, 1e-12);
  for (const [celsius, seen] of MEASURES) near(foreseen('planck', celsius), seen, 4.5, celsius + ' °C');
  assert.ok(foreseen('wien', 1500) < 150 && foreseen('rayleigh', 1500) > 200);
  assert.deepEqual([complexions(3, 3), complexions(3, 6)], [10, 28]);
  assert.equal(digits([2, 1, 0]), '11010');
  near(mean(1), 1 / (Math.E - 1));
  assert.equal(mean(0), 1);
  for (const law of Object.values(SPECTRA)) assert.ok(law(1) > 0);
});
test('radiazione: massimo, energia complessiva e casi limite delle tre leggi', () => {
  for (const heat of [1000, 3000, 6000]) {
    const top = LAWS.planck(peak(heat), heat);
    for (const wave of [0.99, 1.01]) assert.ok(LAWS.planck(peak(heat) * wave, heat) < top);
    near(share(1e-3, 1e5, heat), 1, 1e-6);
    // The part between two wavelengths, by the series and by adding up the law itself.
    const all = integral(wave => LAWS.planck(wave, heat), 0.05, 400, 400000);
    near(share(1, 2, heat), integral(wave => LAWS.planck(wave, heat), 1, 2) / all, 1e-3);
  }
  near(LAWS.wien(0.4, 3000) / LAWS.planck(0.4, 3000), 1, 1e-4);
  near(LAWS.classical(1000, 3000) / LAWS.planck(1000, 3000), 1, 3e-3);
});
test('quanti: fotoelettrico, righe dell’idrogeno, effetto Compton', () => {
  assert.equal(freed(0.4, 2.3), 0);
  near(freed(2, 2.3) - freed(1.5, 2.3), freed(2, 4.3) - freed(1.5, 4.3));
  // The lines of Ångström, in nanometres.
  for (const [n, seen] of [
    [3, 656.3],
    [4, 486.1],
    [5, 434.0],
  ])
    near(emitted(n, 2), seen, 0.3, `riga ${n}`);
  near(longer(Math.PI), 2 * longer(Math.PI / 2));
});
test('meccanica: le tabelle finite non soddisfano la regola, le onde della scatola sono normalizzate', () => {
  for (const n of [4, 6, 8]) {
    const list = commutator(n);
    near(sum(list), 0, 1e-9);
    list.slice(0, -1).forEach(value => near(value, 1));
    near(list.at(-1), 1 - n);
  }
  for (const n of [1, 2, 3]) {
    near(
      integral(x => standing(n, x) ** 2, 0, 1),
      1,
      1e-9,
    );
    near(standing(n, 1), 0, 1e-12);
  }
});
test('limiti: prodotto delle larghezze, frange e cammino', () => {
  for (const width of [0.4, 1, 2]) near(width * least(width), 0.5);
  for (const angle of [0, 0.3, 1.2]) near(pair(angle).fringes ** 2 + pair(angle).path ** 2, 1);
});

// ---- The observables of the square, as matrices with a factor of i kept apart.
const PAULI = {
  I: [
    [1, 0],
    [0, 1],
  ],
  X: [
    [0, 1],
    [1, 0],
  ],
  // The matrix Y divided by −i; every product in the square contains an even number of them.
  Y: [
    [0, 1],
    [-1, 0],
  ],
  Z: [
    [1, 0],
    [0, -1],
  ],
};
const matrix = name => {
  const [a, b] = [...name].map(letter => PAULI[letter]);
  const sign = name === 'YY' ? -1 : 1;
  return [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => sign * a[r >> 1][c >> 1] * b[r & 1][c & 1]));
};
const times = (a, b) => a.map(row => b[0].map((_, c) => sum(row.map((value, k) => value * b[k][c]))));
test('realtà: il quadrato di Mermin e Peres e i sedici piani', () => {
  const identity = sign => [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => (r === c ? sign : 0)));
  const columns = [0, 1, 2].map(c => SQUARE.map(row => row[c]));
  for (const [lines, signs] of [
    [SQUARE, SIGNS.rows],
    [columns, SIGNS.columns],
  ])
    lines.forEach((names, i) => {
      const [a, b, c] = names.map(matrix);
      const product = times(times(a, b), c).map(row => row.map(value => value + 0));
      assert.deepEqual(product, identity(signs[i]), names.join(' '));
      assert.deepEqual(times(a, b), times(b, a), names.join(' '));
    });
  assert.equal(PLANS.length, 16);
  assert.ok(PLANS.every(value => Math.abs(value) === 2));
  assert.equal(sum(PLANS), 0);
});
test('interpretazioni: i pesi dei termini e le traiettorie di de Broglie e Bohm', () => {
  near(sum(branches(2)), 1);
  near(velocity(0, 2), 0);
  // The paths are symmetrical and never cross: their order at the arrival is that of the start.
  const starts = [-4, -3, -2, 2, 3, 4];
  const ends = starts.map(start => trail(start).at(-1));
  assert.deepEqual(
    ends.toSorted((a, b) => a - b),
    ends,
  );
  near(ends[0], -ends[5], 1e-9);
  assert.ok(ends[3] > 0);
  // A finer step gives the same arrival.
  near(trail(1.9).at(-1), trail(1.9, { inside: 96 }).at(-1), 1e-4);
});
test('limite: le distribuzioni dell’oscillatore sono normalizzate e la media tende a quella classica', () => {
  for (const n of [1, 6, 40])
    near(
      integral(x => density(n, x), -3, 3),
      1,
      1e-6,
    );
  const smooth = integral(x => density(40, x), -0.3, 0.3) / 0.6;
  near(smooth, integral(classical, -0.3, 0.3) / 0.6, 0.01);
});
