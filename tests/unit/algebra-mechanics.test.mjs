// Algebra and Mechanics: the numbers of the figures and of the experiments, compared with the theory.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lowest } from '../../site/assets/common/eigen.mjs';
import { MODES, position } from '../../site/assets/figures/algebra/beads.mjs';
import { after } from '../../site/assets/figures/algebra/chain.mjs';
import { image } from '../../site/assets/figures/algebra/ellipse.mjs';
import { within } from '../../site/assets/figures/algebra/induction.mjs';
import { bound } from '../../site/assets/figures/mechanics/bound.mjs';
import { density, mean, sampled } from '../../site/assets/figures/mechanics/box.mjs';
import { moved } from '../../site/assets/figures/mechanics/wells.mjs';
import { apply, spectrum } from '../../site/assets/lab/experiments/eigenvectors.mjs';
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
