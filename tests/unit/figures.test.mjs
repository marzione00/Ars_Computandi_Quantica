// The figures of the lessons: what they show is computed, and here the computations are compared with the theory. The
// drawings are tried in the browser, by tests/browser/figures.py.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { add } from '../../site/assets/figures/foundations/adder.mjs';
import { path } from '../../site/assets/figures/foundations/automaton.mjs';
import { compatible } from '../../site/assets/figures/hidden/candidates.mjs';
import { majority } from '../../site/assets/figures/foundations/channel.mjs';
import { f } from '../../site/assets/figures/hidden/collisions.mjs';
import { opposite } from '../../site/assets/figures/foundations/diagonal.mjs';
import { amplitudes } from '../../site/assets/figures/circuits/deutsch.mjs';
import { CONTENTS } from '../../site/assets/figures/circuits/cleaning.mjs';
import { entropy } from '../../site/assets/figures/foundations/entropy.mjs';
import { EXPECTED, means } from '../../site/assets/figures/mathematics/averages.mjs';
import { shares } from '../../site/assets/figures/mathematics/magnets.mjs';
import { times } from '../../site/assets/figures/mathematics/product.mjs';
import { determinant } from '../../site/assets/figures/mathematics/tensor.mjs';
import { arrows, turned } from '../../site/assets/figures/phenomena/bloch.mjs';
import { photons } from '../../site/assets/figures/phenomena/cryostat.mjs';
import { contrast } from '../../site/assets/figures/phenomena/environment.mjs';
import { arrivals, density } from '../../site/assets/figures/phenomena/fringes.mjs';
import { exits } from '../../site/assets/figures/phenomena/interferometer.mjs';
import { NAMES } from '../../site/assets/figures/index.mjs';
import { value } from '../../site/assets/figures/hidden/oracle.mjs';
import { xor } from '../../site/assets/figures/foundations/pad.mjs';
import { hadamard, moments } from '../../site/assets/figures/hidden/signs.mjs';
import { along, circle } from '../../site/assets/figures/engine/space.mjs';
import { run } from '../../site/assets/figures/foundations/turing.mjs';
import { comb, remainder, transformed } from '../../site/assets/figures/periods/comb.mjs';
import { powers } from '../../site/assets/figures/periods/cycle.mjs';
import { expansion, squares } from '../../site/assets/figures/periods/fractions.mjs';
import { phases } from '../../site/assets/figures/periods/phasors.mjs';
import { classical, quantum } from '../../site/assets/figures/search/attempts.mjs';
import { marked, reflected } from '../../site/assets/figures/search/mean.mjs';
import { success, theta } from '../../site/assets/figures/search/rotation.mjs';
import { kept, received } from '../../site/assets/figures/protocols/photons.mjs';
import { CHECKS, syndrome as steane } from '../../site/assets/figures/protocols/steane.mjs';
import { recovered, syndrome } from '../../site/assets/figures/protocols/syndrome.mjs';
import { LONG, SHORT, TARGET, rounded } from '../../site/assets/figures/lattices/bases.mjs';
import { decrypted } from '../../site/assets/figures/lattices/clock.mjs';
import { exposed } from '../../site/assets/figures/lattices/waiting.mjs';
import { ends, powers as thirds, wrong } from '../../site/assets/figures/concepts/computation.mjs';
import { shortened } from '../../site/assets/figures/concepts/lattices.mjs';
import { orbit, queries, slope } from '../../site/assets/figures/concepts/procedures.mjs';
import * as protection from '../../site/assets/figures/concepts/protection.mjs';
import { excited, left, zeroAfterH } from '../../site/assets/figures/concepts/qubits.mjs';
import * as vectors from '../../site/assets/figures/concepts/vectors.mjs';
import { readGlossary } from '../../site/assets/glossary/read.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';

const BITS = [0, 1];

test('le figure: i calcoli mostrati sono quelli della teoria', () => {
  const binary = '1011';
  assert.equal(
    run(['·', ...binary, '·'])
      .at(-1)
      .tape.join(''),
    '·1100·',
  );
  assert.equal(
    run(['·', ...'111', '·'])
      .at(-1)
      .tape.join(''),
    '1000·',
  );
  for (const a of BITS) for (const b of BITS) assert.equal(2 * add([a, b]).carry + add([a, b]).sum, a + b);
  for (let n = 0; n < 40; n++) assert.equal(path(n.toString(2)).at(-1), n % 3);
  // The row of D is different from every row of the table.
  const table = [
    [1, 0, 1],
    [1, 1, 0],
    [0, 0, 0],
  ];
  opposite(table).forEach((cell, i) => assert.notEqual(cell, table[i][i]));
  assert.equal(entropy(0.5), 1);
  assert.equal(entropy(1), 0);
  assert.ok(Math.abs(entropy(0.9) - 0.468996) < 1e-6);
  assert.deepEqual([majority([1, 0, 1]), majority([0, 0, 1])], [1, 0]);
  assert.deepEqual(xor(xor([1, 0, 1], [1, 1, 0]), [1, 1, 0]), [1, 0, 1]);
  assert.deepEqual(['00', '01', '10', '11'].map(value), [0, 0, 0, 1]);
});
test('le figure: le stringhe nascoste del modulo 4', () => {
  const last = moments().at(-1);
  last.forEach((amplitude, i) => assert.ok(Math.abs(amplitude - (i === 0b101)) < 1e-12));
  assert.ok(hadamard(hadamard([1, 0], 0), 0).every((a, i) => Math.abs(a - (i === 0)) < 1e-12));
  for (let x = 0; x < 8; x++)
    for (let y = 0; y < 8; y++) assert.equal(f(x) === f(y), y === x || y === (x ^ 0b101), `${x} ${y}`);
  assert.deepEqual(compatible([0b010, 0b111]), [0b101]);
  assert.equal(compatible([0b010]).length, 3);
});
const near = (found, wanted, tolerance = 1e-9) =>
  wanted.forEach((value, i) => assert.ok(Math.abs(found[i] - value) <= tolerance, `${found} ${wanted}`));
test('le figure: dai fenomeni al qubit', () => {
  near(exits(0), [1, 0]);
  near(exits(Math.PI / 2), [0.5, 0.5]);
  near(turned([1, 0, 0], [0, 0, 1], Math.PI / 2), [0, 1, 0]);
  // The gates of the figure go from the pole 0 to the pole 1 through three points of the equator.
  near(arrows().at(-1), [0, 0, -1]);
  near(
    arrows().map(arrow => arrow[2]),
    [1, 0, 0, 0, -1],
  );
  assert.ok(photons(5, 0.015) < 1e-6 && photons(5, 300) > 1000);
  near([contrast(0), contrast(8)], [1, 0.75 ** 8]);
  // Where the density is zero nothing arrives; the places are the same at every call.
  const places = arrivals(2000);
  assert.deepEqual(places.slice(0, 50), arrivals(50));
  const dark = Math.PI / 22;
  assert.ok(density(dark) < 1e-12);
  const around = centre => places.filter(([u]) => Math.abs(Math.abs(u) - centre) < 0.03).length;
  assert.ok(around(dark) * 10 < around(0) * 2);
});
test('le figure: matematica e circuiti', () => {
  const s = Math.SQRT1_2;
  const matrix = [
    [s, s],
    [s, -s],
  ];
  near(times(matrix, times(matrix, [0.6, 0.8])), [0.6, 0.8]);
  assert.deepEqual(shares(['Z', 'Z', 'X']), [0.5, 1, 0.5]);
  near([means(10000).at(-1)], [EXPECTED], 0.03);
  near([determinant([0.6 * s, 0.6 * s, 0.8 * s, 0.8 * s]), determinant([s, 0, 0, s])], [0, 0.5]);
  assert.deepEqual(CONTENTS.at(-1), ['x', '0', 'f(x)']);
  for (const a of BITS)
    for (const b of BITS) near(amplitudes([a, b]).ends.map(Math.abs), a === b ? [1, 0] : [0, 1]);
});
test('le figure: periodi e ricerca', () => {
  near(phases(1), [0, 0.125, 0.25]);
  // The remainder that is read moves the comb, and leaves the peaks of its transform where they are.
  assert.deepEqual([0, 1, 2, 3, 4].map(remainder), [1, 2, 4, 8, 1]);
  near(transformed(comb(4)), transformed(comb(8)));
  transformed(comb(4)).forEach((height, y) => assert.ok(Math.abs(height - (y % 4 ? 0 : 0.5)) < 1e-9));
  assert.deepEqual(powers(13, 15), [13, 4, 7, 1]);
  const { terms, convergents } = expansion(11, 16);
  assert.equal(terms.filter(Boolean).join(), '1,2,5');
  assert.deepEqual(convergents.slice(-3), [
    [1, 1],
    [2, 3],
    [11, 16],
  ]);
  // The squares fill the rectangle.
  assert.equal(
    squares(16, 11).reduce((area, { side }) => area + side ** 2, 0),
    16 * 11,
  );
  // The iterations on the amplitudes give the probabilities of the rotation.
  let amplitudes = Array(8).fill(Math.sqrt(1 / 8));
  for (let k = 1; k < 4; k++) {
    amplitudes = reflected(marked(amplitudes));
    near([amplitudes[0b101] ** 2], [success(k, theta(1, 8))]);
  }
  near([success(2, theta(1, 8)), quantum(0), classical(0)], [121 / 128, 1 / 64, 1 / 64]);
  assert.ok(quantum(6) > 0.99 && quantum(12) < 0.01 && classical(63) === 1);
});
test('le figure: protocolli e reticoli', () => {
  // Where the bases agree the bits agree too, unless somebody has measured in between.
  const [quiet, listened] = [received(false), received(true)];
  assert.deepEqual(
    kept.map(i => quiet[i]),
    kept.map(i => [1, 0, 1, 1, 0, 0, 1, 0][i]),
  );
  assert.ok(kept.some(i => quiet[i] !== listened[i]));
  for (const qubit of [0, 1, 2]) assert.equal(recovered(syndrome([qubit])), qubit);
  assert.equal(recovered(syndrome([])), null);
  assert.equal(recovered(syndrome([0, 1])), 2);
  // Seven errors, seven syndromes; two checks share two qubits, and therefore commute.
  assert.equal(new Set([0, 1, 2, 3, 4, 5, 6].map(qubit => steane(qubit).join(''))).size, 7);
  for (const [i, a] of CHECKS.entries())
    for (const b of CHECKS.slice(i + 1)) assert.equal(a.filter(qubit => b.includes(qubit)).length, 2);
  // The two bases describe the same lattice, and only the short one finds the nearest point.
  const area = ([[a, b], [c, d]]) => Math.abs(a * d - b * c);
  assert.equal(area(SHORT), area(LONG));
  LONG.forEach(vector => near(rounded(SHORT, vector), vector));
  const distance = basis => Math.hypot(...rounded(basis, TARGET).map((x, i) => x - TARGET[i]));
  assert.ok(distance(SHORT) < 1 && distance(LONG) > 2 * distance(SHORT));
  assert.equal(decrypted({ bit: 1, errors: [3, -2] }).bit, 1);
  assert.equal(decrypted({ bit: 0, errors: [30] }).bit, 1);
  assert.deepEqual([exposed({ x: 5, y: 6, z: 15 }), exposed({ x: 10, y: 6, z: 15 })], [0, 1]);
});
test('le figure del glossario: calcolo e qubit', () => {
  assert.deepEqual(ends, { choice: [1, 1], chance: [0.5, 0.5], quantum: [1, 0] });
  // Three votes: two wrong ones out of three, or all.
  near([wrong(1, 1 / 3), wrong(3, 1 / 3)], [1 / 3, 7 / 27]);
  assert.equal(new Set(thirds).size, 16);
  assert.deepEqual(orbit(), [1, 2, 4, 8, 1]);
  near([zeroAfterH(1, 1), zeroAfterH(0, Math.PI), left(100, 100)], [1, 0, Math.exp(-1)]);
  near([excited(Math.PI / 2), excited(Math.PI), excited(2 * Math.PI)], [0.5, 1, 0]);
  near([Math.sin(3 * slope(0.1)) ** 2], [success(1, slope(0.1))]);
  assert.deepEqual(queries(8), { classical: 16, quantum: 8 });
});
test('le figure del glossario: vettori, protocolli e reticoli', () => {
  const { exchanged, inBasis, told, TERMS, total, uncertainty } = vectors;
  near(inBasis(Math.PI / 4, 0), [0.5, 0.5]);
  near([told(Math.PI / 2), told(0), exchanged(Math.PI / 4)], [1, 0.5, Math.PI / 4]);
  near([total(TERMS.classical), total(TERMS.quantum)], [2, 2 * Math.SQRT2]);
  near([uncertainty(0), uncertainty(1)], [1, 0]);
  const { BELL, CHECKS: surface, copied, fidelity, logical, twice, violated } = protection;
  const plus = [Math.SQRT1_2, Math.SQRT1_2];
  near([fidelity(copied(plus), twice(plus)), fidelity(copied([0, 1]), twice([0, 1]))], [0.5, 1]);
  for (const [i, { amplitudes: a }] of BELL.entries())
    for (const [j, { amplitudes: b }] of BELL.entries()) near([fidelity(a, b)], [Number(i === j)]);
  // The checks of the surface code commute: one of type X and one of type Z share an even number of qubits.
  for (const a of surface)
    for (const b of surface)
      if (a.kind !== b.kind) assert.equal(a.qubits.filter(qubit => b.qubits.includes(qubit)).length % 2, 0);
  assert.deepEqual([violated(4).length, violated(0).length], [2, 1]);
  assert.ok(logical(2 / 3, 5) < logical(2 / 3, 3) && logical(1.25, 5) > logical(1.25, 3));
  const area = ([[a, b], [c, d]]) => Math.abs(a * d - b * c);
  const long = [
    [7, 1],
    [3, 1],
  ];
  const met = shortened(long);
  for (const basis of met) assert.equal(area(basis), area(long));
  assert.ok(Math.hypot(...met.at(-1)[1]) < Math.hypot(...long[1]));
});
test('le figure: lo spazio', () => {
  assert.deepEqual(
    along(
      [
        [0, 0],
        [10, 0],
        [10, 10],
      ],
      0.75,
    ),
    [10, 5],
  );
  const [first, last] = [circle([0, 0, 0], 5)[0], circle([0, 0, 0], 5).at(-1)];
  first.forEach((v, i) => assert.ok(Math.abs(v - last[i]) < 1e-9));
});
// Every figure is used, and only those that exist are called.
test('le figure richiamate dalle lezioni e dal glossario sono quelle disponibili', () => {
  const used = new Set();
  for (const name of readdirSync(new URL('content/', SITE), { recursive: true })) {
    if (!name.endsWith('.md') || /(?:guida|glossario)\.md$/.test(name)) continue;
    for (const block of readLesson(read('content/' + name)).blocks)
      if (block.kind === 'figure') {
        assert.ok(NAMES.includes(block.name), `${name}: ${block.name}`);
        assert.ok(block.text.trim(), `${name}: ${block.name} senza didascalia`);
        used.add(block.name);
      }
  }
  for (const { figure } of readGlossary(read('content/it/glossario.md'))) if (figure) used.add(figure);
  assert.deepEqual([...used].sort(), [...NAMES].sort());
});
