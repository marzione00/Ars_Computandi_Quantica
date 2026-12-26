// Algebra and Mechanics: the numbers of the figures and of the experiments, compared with the theory.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lowest } from '../../site/assets/common/eigen.mjs';
import { coordinates, single } from '../../site/assets/figures/algebra/bases.mjs';
import { partial as powers } from '../../site/assets/figures/algebra/complex.mjs';
import { missing, partial, transform, twins } from '../../site/assets/figures/algebra/harmonics.mjs';
import { perpendicular, squares } from '../../site/assets/figures/algebra/projections.mjs';
import { area, carried, motion, potential } from '../../site/assets/figures/mechanics/phase.mjs';
import { arrivals, chain, delay, phases, quickest } from '../../site/assets/figures/mechanics/rays.mjs';
import { group, plucked, returning } from '../../site/assets/figures/mechanics/waves.mjs';
import { MODES, position } from '../../site/assets/figures/algebra/beads.mjs';
import { after } from '../../site/assets/figures/algebra/chain.mjs';
import { image } from '../../site/assets/figures/algebra/ellipse.mjs';
import { within } from '../../site/assets/figures/algebra/induction.mjs';
import { bound } from '../../site/assets/figures/mechanics/bound.mjs';
import { density, mean, sampled } from '../../site/assets/figures/mechanics/box.mjs';
import { moved } from '../../site/assets/figures/mechanics/wells.mjs';
import { apply, spectrum } from '../../site/assets/lab/experiments/eigenvectors.mjs';
import { left, SHAPES, sum } from '../../site/assets/lab/experiments/harmonics.mjs';
import { leftmost, onRight, solve } from '../../site/assets/lab/experiments/wells.mjs';

const near = (a, b, error = 1e-9) => assert.ok(Math.abs(a - b) <= error, `${a} invece di ${b}`);
const integral = (law, from, to, parts = 4000) => {
  let sum = 0;
  for (let i = 0; i < parts; i++) sum += law(from + ((i + 0.5) * (to - from)) / parts);
  return (sum * (to - from)) / parts;
};

test('autovalori: la catena di punti, le perline e il loro moto', () => {
  const n = 40;
  lowest(new Array(n).fill(2), -1, 4).forEach(({ value, vector }, i) => {
    const angle = ((i + 1) * Math.PI) / (n + 1);
    near(value, 4 * Math.sin(angle / 2) ** 2);
    vector.forEach((v, j) => near(v, Math.sqrt(2 / (n + 1)) * Math.sin((j + 1) * angle), 1e-7));
  });
  for (const { square, shape } of MODES) {
    near(Math.hypot(...shape), 1);
    shape.forEach((v, j) => near(2 * v - (shape[j - 1] ?? 0) - (shape[j + 1] ?? 0), square * v));
  }
  // The motion starts where the beads are let go, and obeys the equation of the lesson.
  position([1, 0, 0], 0).forEach((v, j) => near(v, j ? 0 : 1));
  const [time, step] = [2.3, 1e-3];
  const [before, now, later] = [-1, 0, 1].map(k => position([1, 0, 0], time + k * step));
  now.forEach((v, j) =>
    near((before[j] - 2 * v + later[j]) / step ** 2, (now[j - 1] ?? 0) - 2 * v + (now[j + 1] ?? 0), 1e-5),
  );
});
test('autovalori: l’ellisse, il piano invariante, la catena di Markov, la matrice modificabile', () => {
  near(image(Math.PI / 4).length, 2);
  near(image(Math.PI / 4).angle, Math.PI / 4);
  near(image((3 * Math.PI) / 4).length, 0.5);
  near(within([1, 0])[0], 2);
  near(after(30)[0], 2 / 3, 1e-4);
  near(after(5)[0], 2 / 3 + 0.7 ** 5 / 3);
  assert.deepEqual(
    [16, 17].map(n => after(n)[0] - 2 / 3 < 1e-3),
    [false, true],
  );
  const matrix = { a: 1, b: -0.75, d: -0.5 };
  const { values, angle } = spectrum(matrix);
  near(values[0] + values[1], 0.5);
  near(values[0] * values[1], -0.5 - 0.5625);
  const v = [Math.cos(angle), Math.sin(angle)];
  apply(matrix, v).forEach((x, i) => near(x, values[0] * v[i]));
});
test('buca: i livelli su pochi punti e la sovrapposizione', () => {
  near(sampled(1, 3), 0.9496, 1e-4);
  near(sampled(3, 15), 0.9714, 1e-4);
  for (const share of [0, 0.2, 0.5]) {
    near(
      integral(x => density(x, share), 0, 1),
      1,
      1e-6,
    );
    near(
      integral(x => x * density(x, share), 0, 1),
      mean(share),
      1e-6,
    );
  }
});
test('buca finita e doppia buca: energie, code e passaggio', () => {
  // The lowest level of the well of 100 pm and 450 eV that Halliday, §39.3, gives as 27 eV.
  near(bound({ depth: 450, width: 0.1 }).energy, 26.74, 0.01);
  const one = bound({ depth: 1 });
  near(one.energy, 0.19076, 1e-5);
  near(2 * integral(x => one.wave(x) ** 2, 0.5, 6), 0.0577, 1e-4);
  const gaps = [0.5, 1, 1.5].map(barrier => {
    const [even, odd] = ['even', 'odd'].map(kind => bound({ depth: 1, barrier, kind }));
    return odd.energy - even.energy;
  });
  near(gaps[0], 0.018644, 1e-6);
  near(gaps[0] / gaps[1], 10, 0.05);
  near(gaps[1] / gaps[2], 10, 0.05);
  const [even, odd] = ['even', 'odd'].map(kind => bound({ depth: 1, barrier: 0.5, kind }));
  for (const phase of [0, Math.PI])
    near(
      integral(x => moved(even, odd, x, phase), 0, 8),
      phase ? 0.9966 : 0.0034,
      2e-3,
    );
  // The experiment, on a line of points, agrees with the conditions at the walls.
  const found = solve({ barrier: 0.5, tilt: 0 });
  near(found.energies[1] - found.energies[0], gaps[0], 1e-4);
  const parts = leftmost(found.right);
  assert.ok(onRight(found.right, parts, 0) < 0.01 && onRight(found.right, parts, Math.PI) > 0.99);
  // Wells of different depth: the greatest probability is Δ²/(Δ² + ε²).
  const level = solve({ barrier: 1, tilt: 0 });
  const gap = level.energies[1] - level.energies[0];
  const uneven = solve({ barrier: 1, tilt: 0.01 });
  const whole = uneven.energies[1] - uneven.energies[0];
  near(onRight(uneven.right, leftmost(uneven.right), Math.PI), (gap / whole) ** 2, 2e-3);
});
test('numeri complessi, basi e proiezioni', () => {
  // The powers of a root of unity add up to zero, unless the exponent is a multiple of the number of the roots.
  for (const power of [1, 2, 3]) near(Math.hypot(...powers(power).at(-1)), 0);
  near(powers(0).at(-1)[0], 8);
  assert.deepEqual(
    coordinates(
      [4, 5],
      [
        [2, 1],
        [1, 2],
      ],
    ),
    [1, 2],
  );
  [1, 2, 3].forEach((x, i) => [0, 1, 2].forEach(j => near(single(j, x), i === j ? 1 : 0)));
  const { first, second } = perpendicular();
  near(first[0] * second[0] + first[1] * second[1], 0);
  near(squares(0.9, 0.9), 0.7);
  for (const [a, b] of [
    [0.91, 0.9],
    [0.9, 0.89],
    [1, 1],
  ])
    assert.ok(squares(a, b) > 0.7);
});
test('Fourier: errori, spostamenti, campioni, esperimento', () => {
  near(missing(1), 0.1894, 1e-4);
  near(missing(3), 0.067, 1e-4);
  near(
    integral(x => (1 - partial(x, 3)) ** 2, 0, 1),
    missing(3),
    1e-6,
  );
  const most = Math.max(...Array.from({ length: 20001 }, (_, i) => partial(i / 20000, 200)));
  near(most, 1.179, 1e-3);
  const [before, after] = [
    [1, 2, 1, 0, 0, 0, 0, 0],
    [0, 1, 2, 1, 0, 0, 0, 0],
  ].map(transform);
  before.forEach((one, y) => near(Math.hypot(...one), Math.hypot(...after[y])));
  near(
    before.reduce((total, [re, im]) => total + re * re + im * im, 0),
    6,
  );
  for (let i = 0; i <= 10; i++) near(twins[0](i / 10), twins[1](i / 10));
  for (const [name, { law, part }] of Object.entries(SHAPES)) {
    near(2 * integral(x => law(x) * Math.sin(4 * Math.PI * x), 0, 1, 20000), part(4), 1e-6);
    near(
      integral(x => (law(x) - sum(name, 6, x)) ** 2, 0, 1, 20000) / integral(x => law(x) ** 2, 0, 1, 20000),
      left(name, 6),
      1e-6,
    );
  }
});
test('meccanica: energia, area, onde, raggi e tempi di arrivo', () => {
  const energy = ([x, p]) => (p * p) / 2 + potential(x);
  const path = motion([1.2, 0], x => x - x ** 3, 10);
  near(energy(path.at(-1)), energy(path[0]), 1e-4);
  near(area(carried(9)), Math.PI * 0.55 * 0.4, 2e-3);
  // The pulse vanishes at the fixed end, and comes back upside down.
  near(returning(0, 0.5), 0);
  near(returning(0.4, 1.02), -1, 1e-6);
  near(plucked(1 / 3, 0), 1);
  near(plucked(2 / 3, 1), -1);
  // The group moves at half the speed of a crest.
  const middle = time => {
    const law = x => group(x, time)[1] ** 2;
    return integral(x => x * law(x), -150, 200) / integral(law, -150, 200);
  };
  near((middle(40) - middle(0)) / 40, 0.5, 5e-3);
  near(quickest, 0.9136, 1e-4);
  near(delay(0.75) - delay(quickest), 0.055, 1e-3);
  assert.equal(phases.filter(turns => turns < 0.5).length, 41);
  near(Math.hypot(...chain(phases).at(-1)), 19.96, 0.01);
  const { time } = arrivals();
  near(time.get('5,7'), 5);
  near(time.get('6,7'), 7);
});
