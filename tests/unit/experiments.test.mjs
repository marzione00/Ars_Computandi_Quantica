// The experiments: the numbers that they show, compared with what the theory says.
import test from 'node:test';
import assert from 'node:assert/strict';
import { expected, transmit } from '../../site/assets/lab/experiments/bb84.mjs';
import {
  CODES,
  anticommute,
  decoder,
  outcome,
  product,
  single,
  syndrome,
} from '../../site/assets/lab/experiments/codes.mjs';
import { BASES, nearest, rounded, success } from '../../site/assets/lab/experiments/lattice.mjs';
import {
  N,
  Q,
  centred,
  decrypt,
  encrypt,
  failures,
  keys,
  solve,
} from '../../site/assets/lab/experiments/lwe.mjs';
import { distribution, intensity } from '../../site/assets/lab/experiments/slits.mjs';
import { compile } from '../../site/assets/circuit/compile.mjs';
import { outcomes } from '../../site/assets/circuit/run.mjs';

test('BB84: dove le basi coincidono la frequenza degli errori è quella prevista', () => {
  for (const [taken, noise] of [
    [0, 0],
    [1, 0],
    [0.5, 0],
    [0, 0.08],
    [1, 0.1],
  ]) {
    const rows = transmit({ size: 40000, taken, noise, seed: 9 }).filter(one => one.alice === one.bob);
    const wrong = rows.filter(one => one.bit !== one.read).length / rows.length;
    assert.ok(Math.abs(wrong - expected({ taken, noise })) < 0.012, `${taken} ${noise}: ${wrong}`);
    assert.ok(Math.abs(rows.length / 40000 - 0.5) < 0.02);
  }
  assert.equal(expected({ taken: 1, noise: 0 }), 0.25);
});
test('codici: i controlli commutano e ogni errore singolo previsto viene corretto', () => {
  for (const [name, code] of Object.entries(CODES)) {
    const rows = Object.values(code.rows);
    for (const a of rows) {
      assert.equal(a.length, code.n);
      for (const b of rows) assert.equal(anticommute(a, b), false, `${name}: ${a} ${b}`);
      for (const logical of [code.x, code.z])
        assert.equal(anticommute(a, logical), false, `${name}: ${a} ${logical}`);
    }
    assert.equal(anticommute(code.x, code.z), true, name);
    for (let qubit = 0; qubit < code.n; qubit++)
      for (const letter of code.letters)
        assert.equal(outcome(code, single(code.n, qubit, letter)).logical, 'I', `${name} ${letter}${qubit}`);
  }
  assert.equal(decoder(CODES[5]).size, 16);
  assert.equal(product('XYZI', 'XXXX'), 'IZYX');
});
test('codici: la sindrome del laboratorio è quella del circuito a tre qubit', () => {
  for (let qubit = 0; qubit < 3; qubit++) {
    const text = `qubit[3] q;\nqubit[2] a;\nbit[2] c;\nx q[${qubit}];\ncx q[2], a[1];\ncx q[1], a[1];\ncx q[1], a[0];\ncx q[0], a[0];\nc = measure a;`;
    assert.equal(outcomes(compile(text)).table[0][0], syndrome(CODES[3], single(3, qubit, 'X')));
  }
});
test('reticolo: le due basi generano gli stessi punti, e quella corta arrotonda meglio', () => {
  const [short, long] = Object.values(BASES);
  const area = ([[a, b], [c, d]]) => Math.abs(a * d - b * c);
  assert.equal(area(short), area(long));
  for (const basis of [short, long])
    for (const vector of basis) assert.deepEqual(rounded(short, vector), rounded(long, vector));
  assert.equal(success('short', 2.5), 1);
  assert.ok(success('long', 2.5) < 0.9);
  assert.deepEqual(nearest([5.2, 0.9]).point, [5, 1]);
});
test('equazioni con errori: senza errori il segreto si ricava, con pochi errori il bit si decifra', () => {
  for (let seed = 1; seed < 20; seed++) {
    const exact = keys(0, seed);
    const found = solve(exact.a, exact.b);
    if (found) assert.deepEqual(found, exact.secret);
    const pair = keys(2, seed);
    for (const bit of [0, 1]) assert.equal(decrypt(pair, encrypt(pair, bit, seed)).bit, bit);
  }
  assert.equal(failures(2), 0);
  assert.ok(failures(12) > 0.01);
  assert.equal(centred(Q - 1), -1);
  assert.equal(keys(1, 1).secret.length, N);
});
test('due fenditure: il contrasto delle frange è la sovrapposizione degli stati del rivelatore', () => {
  const set = { wave: 550, width: 20, gap: 80, overlap: 1 };
  const near = [0, 0.01].map(x => intensity(x, set));
  assert.ok(near[0] > near[1]);
  const total = distribution(set).reduce((sum, p) => sum + p, 0);
  assert.ok(Math.abs(total - 1) < 1e-9);
  const spread = overlap => {
    const values = distribution({ ...set, overlap });
    let sum = 0;
    for (let i = 1; i < values.length; i++) sum += Math.abs(values[i] - values[i - 1]);
    return sum;
  };
  assert.ok(spread(1) > spread(0.5) && spread(0.5) > spread(0));
});
