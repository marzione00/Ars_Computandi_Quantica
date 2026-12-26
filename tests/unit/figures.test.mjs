// The figures of the lessons: what they show is computed, and here the computations are compared with the theory. The
// drawings are tried in the browser, by tests/browser/figures.py.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { add } from '../../site/assets/figures/adder.mjs';
import { path } from '../../site/assets/figures/automaton.mjs';
import { compatible } from '../../site/assets/figures/candidates.mjs';
import { majority } from '../../site/assets/figures/channel.mjs';
import { f } from '../../site/assets/figures/collisions.mjs';
import { opposite } from '../../site/assets/figures/diagonal.mjs';
import { entropy } from '../../site/assets/figures/entropy.mjs';
import { NAMES } from '../../site/assets/figures/index.mjs';
import { value } from '../../site/assets/figures/oracle.mjs';
import { xor } from '../../site/assets/figures/pad.mjs';
import { hadamard, moments } from '../../site/assets/figures/signs.mjs';
import { along, circle } from '../../site/assets/figures/space.mjs';
import { run } from '../../site/assets/figures/turing.mjs';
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
test('le figure richiamate dalle lezioni sono quelle disponibili', () => {
  const used = new Set();
  for (const name of readdirSync(new URL('content/', SITE), { recursive: true })) {
    if (!name.endsWith('.md') || name.endsWith('guida.md')) continue;
    for (const block of readLesson(read('content/' + name)).blocks)
      if (block.kind === 'figure') {
        assert.ok(NAMES.includes(block.name), `${name}: ${block.name}`);
        assert.ok(block.text.trim(), `${name}: ${block.name} senza didascalia`);
        used.add(block.name);
      }
  }
  assert.deepEqual([...used].sort(), [...NAMES].sort());
});
