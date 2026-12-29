// Algebra and Mechanics: the numbers of the figures and of the experiments, compared with the theory.
import test from 'node:test';
import assert from 'node:assert/strict';
import { lowest } from '../../site/assets/common/eigen.mjs';
import { coordinates, single } from '../../site/assets/figures/algebra/bases.mjs';
import { partial as powers } from '../../site/assets/figures/algebra/complex.mjs';
import { bins, inside, smeared, wave } from '../../site/assets/figures/algebra/functions.mjs';
import { missing, partial, transform, twins } from '../../site/assets/figures/algebra/harmonics.mjs';
import {
  apply as move,
  determinant,
  mirror,
  multiply,
  reflected,
  turn,
} from '../../site/assets/figures/algebra/mappings.mjs';
import { about, compared, compose, distance, stepped } from '../../site/assets/figures/algebra/rotations.mjs';
import { eliminated, orthogonal, parity, SYSTEM } from '../../site/assets/figures/algebra/bits.mjs';
import { characters, cosets, gcd, orbit, roots, units } from '../../site/assets/figures/algebra/groups.mjs';
import { closest, solved } from '../../site/assets/lab/experiments/noise.mjs';
import { chord, INSIDE, reduced, WHOLE } from '../../site/assets/figures/algebra/mixtures.mjs';
import {
  BEST,
  cost,
  decomposed,
  rebuilt,
  ROWS,
  seen,
  tensor,
  THREE,
  times,
} from '../../site/assets/figures/algebra/products.mjs';
import { entropy } from '../../site/assets/figures/foundations/entropy.mjs';
import { steered } from '../../site/assets/lab/experiments/mixture.mjs';
import { held, image as picture } from '../../site/assets/lab/experiments/ranks.mjs';
import { perpendicular, squares } from '../../site/assets/figures/algebra/projections.mjs';
import { before, current, followed } from '../../site/assets/figures/mechanics/barrier.mjs';
import { breathing, filled, functions } from '../../site/assets/figures/mechanics/oscillator.mjs';
import { COLLISION, collide, scatter } from '../../site/assets/figures/mechanics/scattering.mjs';
import { behind, cloud, spread } from '../../site/assets/figures/mechanics/packets.mjs';
import { area, carried, motion, potential } from '../../site/assets/figures/mechanics/phase.mjs';
import { arrivals, chain, delay, phases, quickest } from '../../site/assets/figures/mechanics/rays.mjs';
import { squares as shares, stayed, triad } from '../../site/assets/figures/mechanics/postulates.mjs';
import { FALL, falling, flow } from '../../site/assets/figures/mechanics/schroedinger.mjs';
import { driven, joined, passage } from '../../site/assets/figures/mechanics/spin.mjs';
import { turned } from '../../site/assets/figures/phenomena/bloch.mjs';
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
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { obstacles, small } from '../../site/assets/lab/experiments/barrier.mjs';
import { mean as average, quanta } from '../../site/assets/lab/experiments/parabola.mjs';
import { packet, widthAt } from '../../site/assets/lab/experiments/packets.mjs';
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
      phase ? 0.996248 : 0.003752,
      1e-6,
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
test('applicazioni lineari e spazi di funzioni', () => {
  // Two mirrors make a turn of twice the angle between their axes; in the other order the turn is the opposite.
  const [a, b] = [0, Math.PI / 8];
  const both = multiply(mirror(b), mirror(a));
  both.flat().forEach((v, i) => near(v, turn(Math.PI / 4).flat()[i]));
  near(determinant(mirror(b)), -1);
  const [start, , end] = reflected(0.7, [a, b]);
  const image = move(both, [Math.cos(start), Math.sin(start)]);
  near(Math.atan2(image[1], image[0]), end);
  near(
    determinant([
      [1.2, 0.6],
      [0.8, 0.4],
    ]),
    0,
  );
  near(
    integral(x => wave(x) ** 2, 0, 1),
    1,
    1e-6,
  );
  for (const count of [8, 16, 64]) near(bins(count).reduce((sum, v) => sum + v, 0) / count, 1, 1e-5);
  near(
    inside,
    integral(x => wave(x) ** 2, 0.1, 0.4),
    1e-6,
  );
  // The mean with a narrow bell tends to the value in the middle.
  near(smeared(0.05), 0.5 + 4 * 0.05 ** 2, 1e-4);
  // The derivative and the product by the variable, on polynomials of degree less than n: the trace of their commutator.
  const n = 6;
  const degree = Array.from({ length: n }, (_, k) => (k < n - 1 ? k + 1 : 0) - k);
  assert.deepEqual(degree, [1, 1, 1, 1, 1, -(n - 1)]);
});
test('equazione di Schrödinger: continuità, caduta, pacchetto libero, fenditura', () => {
  // The density of the figure changes as the current requires: the period is 2π/(3π²/2).
  const omega = (3 * Math.PI ** 2) / 2;
  const [x, share, h] = [0.37, 0.18, 1e-4];
  const inTime = (flow(x, share + h)[0] - flow(x, share - h)[0]) / ((4 * Math.PI * h) / omega);
  const inSpace = (flow(x + h, share)[1] - flow(x - h, share)[1]) / (2 * h);
  near(inTime + inSpace, 0, 1e-4);
  near(flow(0, share)[1], 0);
  near(falling(4 / 3).middle, FALL.speed * (4 / 3) * 0.5);
  near(falling(5).width, spread(FALL.width, 5));
  near(spread(1, 6), spread(3, 6));
  for (const time of [0, 1.5, 4]) near(area(cloud(time)), Math.PI / 2, 1e-2);
  near(behind(4, 0.25), 0);
  // The packet of the experiment obeys iψ' = −(ħ/2m)ψ″, with ħ/m in nm²/fs, and keeps its norm.
  const set = { width: 1.3, number: 2 };
  const value = (place, time) => {
    const [re, , im] = packet(set, place, time);
    return [re, im];
  };
  const [place, time, d] = [6, 20, 1e-3];
  const later = value(place, time + d).map((v, i) => (v - value(place, time - d)[i]) / (2 * d));
  const bent = value(place, time).map(
    (v, i) => (value(place + d, time)[i] - 2 * v + value(place - d, time)[i]) / d ** 2,
  );
  near(later[0], (-0.1157676 / 2) * bent[1], 1e-6);
  near(later[1], (0.1157676 / 2) * bent[0], 1e-6);
  near(
    integral(x => packet(set, x, 20)[1], -40, 60),
    1,
    1e-6,
  );
  near(widthAt(1, 17.276), Math.SQRT2, 1e-4);
});
test('gradino e barriera: probabilità, risonanze, urto di un pacchetto', () => {
  const unit = 5.1231673;
  const barrier = (energy, thick) => scatter(energy, [[0, thick, 1]]);
  // The formula of the lesson, below the barrier.
  for (const [energy, thick] of [
    [0.5, 0.25],
    [0.5, 1],
    [0.2, 0.7],
  ]) {
    // prettier-ignore
    const lost = Math.sinh(unit * Math.sqrt(1 - energy) * thick) ** 2;
    const { through, back, size } = barrier(energy, thick);
    near(through, 1 / (1 + lost / (4 * energy * (1 - energy))));
    near(through + back, 1);
    near(size(-1e-9), size(1e-9), 1e-6);
    near(size(thick + 1), through);
  }
  near(barrier(1 + (Math.PI / unit) ** 2, 1).through, 1);
  // A step: the formula of the strings, and the total reflection.
  near(before(0.5).back, ((1 - Math.SQRT1_2) / (1 + Math.SQRT1_2)) ** 2);
  near(before(1.25).back, 1);
  near(scatter(1, [[0, 0.01, -8]], -8).back, 0.25);
  // A step that rises gradually, cut in thin pieces, against the formula with the hyperbolic sines.
  for (const a of [0.1, 0.2]) {
    const height = x => 1 / (1 + Math.exp(-x / a));
    const pieces = Array.from({ length: 4000 }, (_, i) => {
      const from = -15 * a + (30 * a * i) / 4000;
      return [from, from + (30 * a) / 4000, height(from + (15 * a) / 4000)];
    });
    const [k, q] = [unit * Math.sqrt(1.2), unit * Math.sqrt(0.2)];
    const wanted = (Math.sinh(Math.PI * (k - q) * a) / Math.sinh(Math.PI * (k + q) * a)) ** 2;
    near(scatter(1.2, pieces, 1).back, wanted, 1e-4);
  }
  // Two barriers let everything through at some energies, though each one sends back almost all.
  const best = Array.from({ length: 4001 }, (_, i) => 0.18 + i * 1e-5).map(
    energy => scatter(energy, obstacles({ thick: 0.5, count: 2 })).through,
  );
  assert.ok(Math.max(...best) > 0.99 && barrier(0.19, 0.5).through < 0.06);
  // The packet keeps its norm, and passes as much as the mean over its energies.
  const { places, list } = collide(81);
  near(list.at(-1).reduce((sum, v) => sum + v, 0) * COLLISION.step, 1, 1e-6);
  const passed = list.at(-1).reduce((sum, v, i) => sum + (places[i] > 0 ? v : 0), 0) * COLLISION.step;
  const weight = k => Math.exp(-2 * COLLISION.width ** 2 * (k - unit * Math.SQRT1_2) ** 2);
  const expected =
    integral(k => weight(k) * barrier((k / unit) ** 2, COLLISION.thick).through, 2, 5.4) /
    integral(weight, 2, 5.4);
  near(passed, expected, 2e-3);
  // One atom alone gives the factor of the lesson; the others, farther from the tip, make it a little smaller.
  const [seen, alone] = [current(0, 0.645) / current(0, 0.745), Math.exp(0.2 * unit * Math.sqrt(4.5))];
  near(alone, 8.79, 5e-3);
  assert.ok(seen < alone && seen > 0.94 * alone);
  near(current(0.7, followed(0.7, 1e-4)), 1e-4, 1e-9);
  assert.equal(small(9.99e-4), '1 · 10⁻³');
  assert.match(mathMarkup('a\\text{ per }b'), /\u00a0per\u00a0/);
});
test('oscillatore: funzioni, moto dei pacchetti, quanti, correzione del transmon', () => {
  const at = n => x => functions(x, 6)[n];
  near(
    integral(x => at(3)(x) ** 2, -9, 9),
    1,
    1e-6,
  );
  near(
    integral(x => at(3)(x) * at(1)(x), -9, 9),
    0,
    1e-6,
  );
  for (const n of [0, 2, 5]) {
    near(
      integral(x => x ** 2 * at(n)(x) ** 2, -10, 10),
      n + 0.5,
      1e-6,
    );
    near(
      integral(x => x ** 4 * at(n)(x) ** 2, -10, 10),
      (6 * n * n + 6 * n + 3) / 4,
      1e-6,
    );
  }
  near(breathing(Math.SQRT1_2, 1.1), Math.SQRT1_2);
  // A coherent state has the distribution of Poisson; another width at rest has only even numbers.
  const poisson = quanta({ away: 3, width: 1 });
  let share = Math.exp(-4.5);
  poisson.forEach((p, n) => {
    if (n) share *= 4.5 / n;
    near(p, share, 1e-8);
  });
  const squeezed = quanta({ away: 0, width: 0.6 });
  near(squeezed[1] + squeezed[3], 0);
  const other = { away: 1.5, width: 0.7 };
  near(
    quanta(other, 60).reduce((sum, p, n) => sum + n * p, 0),
    average(other),
    1e-4,
  );
  const [equal, pair] = filled(Math.PI, 40);
  near(
    equal.reduce((sum, p) => sum + p, 0),
    1,
  );
  near(pair[1], 1);
  // The first two distances of the transmon of the lesson, from the matrix in the base of the charges.
  const [EJ, EC, side] = [14, 0.25, 20];
  const states = lowest(
    Array.from({ length: 2 * side + 1 }, (_, i) => 4 * EC * (i - side) ** 2),
    -EJ / 2,
    3,
  ).map(({ value }) => value);
  near(states[1] - states[0], 5.03, 5e-3);
  near(states[2] - states[1], 4.74, 5e-3);
});
test('rotazioni: composizione, passi alternati e limite del commutatore', () => {
  const [x, z] = [
    [1, 0, 0],
    [0, 0, 1],
  ];
  // A quarter of a turn around x and then one around z: a third of a turn around the diagonal of a cube.
  const quarter = Math.PI / 2;
  const both = compose(about(z, quarter), about(x, quarter));
  both.forEach(value => near(value, 0.5));
  compose(about(x, quarter), about(z, quarter)).forEach((v, i) => near(v, [0.5, 0.5, -0.5, 0.5][i]));
  const v = [0.48, 0.6, 0.64];
  const third = turned(
    v,
    x.map(() => 1 / Math.sqrt(3)),
    (2 * Math.PI) / 3,
  );
  turned(turned(v, x, quarter), z, quarter).forEach((value, i) => near(value, third[i]));
  near(distance(about(x, 2 * Math.PI), [-1, 0, 0, 0]), 0);
  // The table of the lesson.
  const table = [
    [1, 0.197, 0.935, 1.234],
    [2, 0.42, 0.413, 0.617],
    [4, 0.481, 0.199, 0.308],
    [8, 0.495, 0.098, 0.154],
    [16, 0.499, 0.049, 0.077],
  ];
  for (const [count, zero, error, limit] of table) {
    const found = compared(count);
    near((1 + stepped(count).at(-1)[2]) / 2, zero, 6e-4);
    near(found.error, error, 6e-4);
    near(found.limit, limit, 6e-4);
  }
  for (const degrees of [10, 60, 140]) {
    const angle = (degrees * Math.PI) / 180;
    const { error, limit } = compared(3, [Math.sin(angle), 0, Math.cos(angle)]);
    assert.ok(error <= limit);
  }
  // The sum of the series for −20 with sixteen digits, and the way that divides and squares.
  const series = value => {
    let [term, sum] = [1, 1];
    for (let k = 1; k < 120; k++) sum += term *= value / k;
    return sum;
  };
  near(series(-20) * 1e9, 6.1, 0.1);
  near(series(-20 / 64) ** 64 / Math.exp(-20), 1, 1e-13);
});
test('Effetto Zenone e probabilità congiunta di una sequenza di zeri', () => {
  // At 3T/4 the curve for two measurements counts a zero at T/2 and one at 3T/4.
  near(stayed(0.75, 2), 0.5 * Math.cos(Math.PI / 8) ** 2);
  const finalZero = n => (1 + Math.cos(Math.PI / n) ** n) / 2;
  near(stayed(1, 2), 0.25);
  near(finalZero(2), 0.5);
  near(stayed(1, 16), 0.856877, 1e-6);
  near(finalZero(16), 0.866567, 1e-6);
  for (let n = 1; n <= 245; n++) assert.ok(stayed(1, n) <= 0.99);
  assert.ok(stayed(1, 246) > 0.99);
});
test('postulati e spin: terne, misure ripetute, risonanza', () => {
  for (const k of [0, 1, 2, 3])
    near(
      shares(triad(k)).reduce((sum, p) => sum + p, 0),
      1,
    );
  for (const [n, p] of [
    [1, 0],
    [2, 0.25],
    [4, 0.531],
    [16, 0.857],
    [64, 0.962],
    [247, 0.9901],
  ])
    // prettier-ignore
    near(stayed(1, n), p, 6e-4);
  // The vector of the spin obeys ds/dt = s × ω, with the main field, the weak one that turns and no other.
  const [detuning, time, h] = [0.7, 1.3, 1e-5];
  const phase = (10 - detuning) * time;
  const field = [Math.cos(phase), -Math.sin(phase), 10];
  const [s, before, after] = [0, -h, h].map(d => driven(time + d, detuning));
  [0, 1, 2].forEach(i => {
    const [j, k] = [(i + 1) % 3, (i + 2) % 3];
    near((after[i] - before[i]) / (2 * h), s[j] * field[k] - s[k] * field[j], 1e-6);
  });
  near((1 - s[2]) / 2, passage(time, detuning));
  near(passage(Math.PI, 0), 1);
  near(passage(Math.PI / Math.sqrt(10), 3), 0.1);
  near(passage(Math.PI, Math.sqrt(3)), 0);
  near(joined(2 * Math.PI), 0);
  near(joined(4 * Math.PI), 1);
  assert.match(mathMarkup('\\mathbb{Z}_N \\pmod{N}'), /ℤ.*mod\u00a0/u);
  assert.match(mathMarkup('\\mathbf{B}\\boldsymbol{\\sigma}'), /\u{1d401}.*\u{1d6d4}/u);
});
test('sistemi composti: prodotti, Schmidt, ranghi e immagini', () => {
  const [a, b] = [
    [
      [0.6, 0.8],
      [0.8, -0.6],
    ],
    [
      [1, 2],
      [3, 4],
    ],
  ];
  times(tensor(a, b), tensor(b, a)).forEach((row, i) =>
    row.forEach((value, j) => near(value, tensor(times(a, b), times(b, a))[i][j])),
  );
  const rotated = seen(THREE, BEST);
  near(rotated[0][1], 0);
  near(rotated[0][0] ** 2, (3 + Math.sqrt(5)) / 6);
  near(rotated[1][1] ** 2, (3 - Math.sqrt(5)) / 6);
  near((BEST * 180) / Math.PI, 31.7, 0.05);
  assert.deepEqual(ROWS.map(cost), [16, 56, 168, 680]);
  for (const [name, rank] of [
    ['bande', 2],
    ['disco', 7],
    ['diagonale', 32],
    ['disordine', 32],
  ]) {
    const matrix = picture(name);
    const terms = decomposed(matrix);
    assert.equal(terms.filter(({ value }) => value > 1e-9).length, rank);
    rebuilt(terms, 32).forEach((row, i) => row.forEach((value, j) => near(value, matrix[i][j])));
    near(held(terms, 32), 1);
    // The error of three terms is the sum of the squares of the values left out.
    const error = rebuilt(terms, 3)
      .flat()
      .reduce((sum, value, i) => sum + (value - matrix[i >> 5][i % 32]) ** 2, 0);
    near(
      error,
      terms.slice(3).reduce((sum, { value }) => sum + value ** 2, 0),
      1e-8,
    );
  }
});
test('matrici densità: corde, traccia parziale, misure a distanza', () => {
  const part = reduced(WHOLE);
  near(part[0][0], 2 / 3);
  for (const [i, j] of [
    [0, 1],
    [1, 0],
    [1, 1],
  ])
    near(part[i][j], 1 / 3);
  near(entropy((3 + Math.sqrt(5)) / 6), 0.55, 1e-4);
  for (const direction of [
    [0.8, 0, 0.6],
    [-0.6, 0, 0.8],
    [0, 0, 1],
  ]) {
    const { ends, weights } = chord(INSIDE, direction);
    ends.forEach(end => near(Math.hypot(...end), 1));
    INSIDE.forEach((value, i) => near(weights[0] * ends[0][i] + weights[1] * ends[1][i], value));
  }
  near(chord(INSIDE, [0.8, 0, 0.6]).weights[0], 0.75);
  // Whatever the direction of the measurement on the second qubit, the mean of the first is the same.
  for (const p of [0.5, 0.75, 1])
    for (const angle of [0, 35, 90, 180])
      [0, 2 * p - 1].forEach((value, i) =>
        near(
          steered(p, angle).reduce((sum, { weight, point }) => sum + weight * point[i], 0),
          value,
        ),
      );
});
test('gruppi: ordini, classi laterali, radici di 1, caratteri', () => {
  assert.deepEqual(orbit(2, 21), [1, 2, 4, 8, 16, 11]);
  assert.deepEqual(orbit(2, 21, 5), [5, 10, 20, 19, 17, 13]);
  assert.deepEqual(roots(21), [1, 8, 13, 20]);
  for (let n = 3; n <= 60; n++)
    for (const a of units(n)) {
      const list = cosets(a, n);
      assert.equal(list.flat().length, units(n).length);
      assert.ok(list.every(cycle => cycle.length === list[0].length));
    }
  for (const list of [
    [0, 4],
    [1, 5],
  ])
    characters(list, 8).forEach((p, k) => near(p, k % 2 ? 0 : 0.25));
  characters([1, 3, 5, 7], 8).forEach((p, k) => near(p, k % 4 ? 0 : 0.5));
  // The choices that lead to the factors: more than half of them for every product of two odd primes.
  const primes = [3, 5, 7, 11, 13, 17, 19, 23];
  const good = {};
  for (const p of primes)
    for (const q of primes.filter(other => other > p)) {
      const n = p * q;
      const found = units(n).filter(a => {
        const powers = orbit(a, n);
        return powers.length % 2 === 0 && powers[powers.length / 2] !== n - 1;
      });
      good[n] = found.length;
      assert.ok(2 * found.length >= units(n).length, String(n));
    }
  assert.deepEqual([good[21], good[15]], [6, 6]);
  // The exercises: the key 23, the message 12 sent three times.
  for (let m = 0; m < 187; m++) {
    const power = e => Array.from({ length: e }).reduce(x => (x * m) % 187, 1);
    const cipher = power(7);
    assert.equal(
      Array.from({ length: 23 }).reduce(x => (x * cipher) % 187, 1),
      m,
    );
  }
  assert.deepEqual(
    [55, 391, 1189].map(n => 1728 % n),
    [23, 164, 539],
  );
  assert.equal(gcd(55, 391) * gcd(55, 1189) * gcd(391, 1189), 1);
});
test('bit: eliminazione, ortogonali, codice di Hamming, sistemi con errori', () => {
  const stages = eliminated(SYSTEM, 4);
  assert.deepEqual(stages.at(-1).matrix, [
    [1, 0, 1, 0, 1],
    [0, 1, 1, 0, 1],
    [0, 0, 0, 1, 1],
    [0, 0, 0, 0, 0],
  ]);
  const solutions = Array.from({ length: 16 }, (_, x) => x).filter(x =>
    SYSTEM.every(line => parity(parseInt(line.slice(0, 4).join(''), 2), x) === line[4]),
  );
  assert.deepEqual(solutions, [0b0011, 0b1101]);
  assert.deepEqual(orthogonal([0, 6], 3), [0, 1, 6, 7]);
  assert.deepEqual(orthogonal([0, 7], 3), [0, 3, 5, 6]);
  // The code with seven bits: 16 words at distance 3, balls that fill the space, the orthogonal one inside it.
  const checks = [0b0001111, 0b0110011, 0b1010101];
  const words = orthogonal(checks, 7);
  assert.equal(words.length, 16);
  const ones = x => [...x.toString(2)].filter(bit => bit === '1').length;
  assert.equal(Math.min(...words.filter(Boolean).map(ones)), 3);
  assert.equal(
    new Set(words.flatMap(x => [x, ...Array.from({ length: 7 }, (_, i) => x ^ (1 << i))])).size,
    128,
  );
  assert.ok(checks.every(row => words.includes(row)));
  // Systems made with a fixed sequence of numbers between 0 and 1.
  let seed = 7;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const trials = 300;
  let [straight, searched] = [0, 0];
  for (let i = 0; i < trials; i++) {
    const secret = 1 + Math.floor(next() * 1023);
    const make = share =>
      Array.from({ length: 40 }, () => {
        const row = 1 + Math.floor(next() * 1023);
        return { row, term: parity(row, secret) ^ Number(next() < share) };
      });
    assert.equal(solved(make(0), 10), secret);
    const wrong = make(0.05);
    if (solved(wrong, 10) === secret) straight++;
    if (closest(wrong, 10).value === secret) searched++;
  }
  near(straight / trials, 0.95 ** 10, 0.09);
  assert.ok(searched / trials > 0.97, String(searched / trials));
});
