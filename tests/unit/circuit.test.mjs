// The calculations: gates, states, exact results, one execution at a time, parts of a state.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compile } from '../../site/assets/circuit/compile.mjs';
import { GATES, adjoint, arity } from '../../site/assets/circuit/gates.mjs';
import { bloch, entropy, reduced } from '../../site/assets/circuit/parts.mjs';
import { outcomes, random, record, sample } from '../../site/assets/circuit/run.mjs';
import { State } from '../../site/assets/circuit/state.mjs';

const near = (a, b, text, tolerance = 1e-10) =>
  assert.ok(Math.abs(a - b) < tolerance, `${text}: ${a} ≠ ${b}`);
const table = text => Object.fromEntries(outcomes(compile(text)).table);
const matches = (text, expected) => {
  const found = table(text);
  assert.deepEqual(Object.keys(found), Object.keys(expected), text);
  for (const [label, p] of Object.entries(expected)) near(found[label], p, `${text}: ${label}`);
};
/** A state with every amplitude different, to try a gate on. */
function anyState(n, seed) {
  const next = random(seed);
  const state = new State(n);
  for (let i = 0; i < state.size; i++) [state.re[i], state.im[i]] = [next() - 0.5, next() - 0.5];
  const norm = Math.sqrt(state.probabilities().reduce((sum, p) => sum + p, 0));
  for (let i = 0; i < state.size; i++) [state.re[i], state.im[i]] = [state.re[i] / norm, state.im[i] / norm];
  return state;
}
const times = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];

test('ogni matrice è unitaria e la porta aggiunta la disfa', () => {
  for (const [name, gate] of Object.entries(GATES)) {
    if (gate.swap) continue;
    const m = gate.matrix(0.7, 1.9, -0.4);
    const back = adjoint(m);
    for (const i of [0, 1])
      for (const j of [0, 1]) {
        const parts = [0, 1].map(k => times(back[i][k], m[k][j]));
        near(parts[0][0] + parts[1][0], i === j ? 1 : 0, name);
        near(parts[0][1] + parts[1][1], 0, name);
      }
  }
});
test('ogni porta conserva la norma, e «inv @» riporta allo stato di partenza', () => {
  for (const [name, gate] of Object.entries(GATES)) {
    const angles = gate.params ? `(${[0.7, 1.9, -0.4].slice(0, gate.params).join(', ')})` : '';
    const wires = Array.from({ length: arity(gate) }, (_, i) => `q[${i}]`).join(', ');
    const { ops } = compile(`qubit[3] q;\n${name}${angles} ${wires};\ninv @ ${name}${angles} ${wires};\n`);
    const before = anyState(3, 5);
    const state = before.copy().apply(ops[0]);
    near(
      state.probabilities().reduce((sum, p) => sum + p, 0),
      1,
      name,
    );
    near(state.apply(ops[1]).overlap(before), 1, name);
  }
});
test('identità note fra porte', () => {
  const same = (n, a, b) => {
    const [one, two] = [a, b].map(text =>
      compile(`qubit[${n}] q;\n${text}`).ops.reduce((state, op) => state.apply(op), anyState(n, 11)),
    );
    near(one.overlap(two), 1, `${a} = ${b}`);
  };
  same(1, 'h q; x q; h q;', 'z q;');
  same(1, 's q; s q;', 'z q;');
  same(1, 't q; t q;', 's q;');
  same(1, 'U(pi/2, 0, pi) q;', 'h q;');
  same(1, 'pow(2) @ s q;', 'z q;');
  same(2, 'cx q[1], q[0]; cx q[0], q[1]; cx q[1], q[0];', 'swap q[1], q[0];');
  same(2, 'h q; cx q[1], q[0]; h q;', 'cx q[0], q[1];');
  same(2, 'cz q[1], q[0];', 'cz q[0], q[1];');
  same(3, 'ctrl @ cx q[2], q[1], q[0];', 'ccx q[2], q[1], q[0];');
});
test('risultati esatti, anche con misure intermedie, condizioni e azzeramenti', () => {
  matches('qubit[2] q;\nbit[2] c;\nh q[1];\ncx q[1], q[0];\nc = measure q;', { '00': 0.5, 11: 0.5 });
  matches('qubit q;\nbit[2] c;\nh q;\nc[1] = measure q;\nh q;\nc[0] = measure q;', {
    '00': 0.25,
    '01': 0.25,
    10: 0.25,
    11: 0.25,
  });
  matches('qubit[2] q;\nbit c;\nbit r;\nh q[0];\nc = measure q[0];\nif (c == 1) x q[1];\nr = measure q[1];', {
    '00': 0.5,
    11: 0.5,
  });
  matches('qubit q;\nbit c;\nh q;\nreset q;\nc = measure q;', { 0: 1 });
  matches('qubit[2] q;\nh q;', { '00': 0.25, '01': 0.25, 10: 0.25, 11: 0.25 });
});
test('il teletrasporto restituisce lo stato per ogni esito', () => {
  const text =
    'qubit m;\nqubit a;\nqubit b;\nbit[2] c;\nbit r;\nU(1.1, 0.4, 0) m;\nh a;\ncx a, b;\ncx m, a;\nh m;\n' +
    'c[1] = measure m;\nc[0] = measure a;\nif (c[0] == 1) x b;\nif (c[1] == 1) z b;\ninv @ U(1.1, 0.4, 0) b;\nr = measure b;';
  matches(text, { '000': 0.25, '010': 0.25, 100: 0.25, 110: 0.25 });
});
test('un’esecuzione segue gli esiti scelti e conserva lo stato prima e dopo ogni passo', () => {
  const program = compile('qubit[2] q;\nbit c;\nh q[0];\nc = measure q[0];\nif (c == 1) x q[1];\n');
  for (const wanted of [0, 1]) {
    const { steps, start } = record(program, { choices: new Map([[1, wanted]]) });
    assert.equal(steps.length, 3);
    assert.equal(start.probability(0), 1);
    assert.equal(steps[1].outcome, wanted);
    assert.equal(steps[2].skipped, wanted === 0);
    for (const [k, step] of steps.entries()) if (k) assert.equal(step.before, steps[k - 1].after);
    near(steps[2].after.probability(wanted ? 3 : 0), 1, 'stato finale');
  }
  assert.equal(record(program, { seed: 8 }).steps[1].outcome, record(program, { seed: 8 }).steps[1].outcome);
});
test('le frequenze sono riproducibili e vicine alle probabilità', () => {
  const list = [
    ['0', 0.2],
    ['1', 0.8],
  ];
  assert.deepEqual(sample(list, 1000, 3), sample(list, 1000, 3));
  const counts = sample(list, 100000, 3);
  assert.equal(counts.get('0') + counts.get('1'), 100000);
  near(counts.get('1') / 100000, 0.8, 'frequenza', 0.01);
});
test('sfera di Bloch ed entropia delle parti', () => {
  const final = text => outcomes(compile(text)).state;
  const arrows = {
    '': [0, 0, 1],
    'x q;': [0, 0, -1],
    'h q;': [1, 0, 0],
    'h q; s q;': [0, 1, 0],
    'rx(pi/2) q;': [0, -1, 0],
  };
  for (const [gates, arrow] of Object.entries(arrows))
    bloch(final('qubit q;\n' + gates), 0).forEach((x, i) => near(x, arrow[i], gates + ' ' + i));
  const pair = final('qubit[2] q;\nh q[1];\ncx q[1], q[0];');
  near(entropy(pair, [0]), 1, 'metà di una coppia di Bell');
  near(entropy(pair, [0, 1]), 0, 'coppia intera');
  near(entropy(final('qubit[2] q;\nh q;'), [0]), 0, 'stato prodotto');
  // Two parts of a pure state have the same entropy.
  const state = anyState(4, 3);
  near(entropy(state, [0]), entropy(state, [1, 2, 3]), 'parti complementari', 1e-7);
  const { d, re } = reduced(state, [1, 2]);
  near(
    Array.from({ length: d }, (_, i) => re[i * d + i]).reduce((sum, x) => sum + x, 0),
    1,
    'traccia',
  );
});
test('dodici qubit restano entro un secondo', () => {
  const start = performance.now();
  outcomes(
    compile(
      'qubit[12] q;\nfor int k in [0:11] { h q[k]; }\nfor int k in [0:10] { cp(pi/8) q[k], q[k+1]; }\nh q;',
    ),
  );
  assert.ok(performance.now() - start < 1000);
});

test('if conserva la scelta del ramo anche se una misura cambia il bit', () => {
  const text = 'qubit q; bit c; x q; if (c == 0) { c = measure q; x q; } c = measure q;';
  matches(text, { 0: 1 });
  const { steps } = record(compile(text));
  assert.equal(steps[2].skipped, false);
  assert.equal(steps.at(-1).outcome, 0);

  const split =
    'qubit q; bit c; bit r; h q; if (!c) { c = measure q; barrier q; x q; } else { reset q; x q; } r = measure q;';
  matches(split, { '01': 0.5, 10: 0.5 });
  for (const result of [0, 1]) {
    const { steps } = record(compile(split), { choices: new Map([[1, result]]) });
    assert.deepEqual(
      steps.map(step => step.skipped),
      [false, false, false, true, true, false],
    );
    assert.equal(steps.at(-1).outcome, 1 - result);
  }
});
test('if valuta ogni ingresso separatamente, anche nei cicli e nel ramo else', () => {
  const text =
    'qubit q; bit c; x q; for int i in [0:1] { if (c) { x q; } else { c = measure q; x q; } } c = measure q;';
  matches(text, { 1: 1 });
  assert.deepEqual(
    record(compile(text)).steps.map(s => s.skipped),
    [false, true, false, false, false, true, true, false],
  );
  matches('qubit q; bit c; h q; c = measure q; if (c) { x q; c = measure q; } else { x q; c = measure q; }', {
    0: 0.5,
    1: 0.5,
  });
});

test('oltre il limite della vista contano le probabilità finali, anche per gli indici alti', async () => {
  const { visibleStates } = await import('../../site/assets/lab/views/amplitudes.mjs');
  const step = text => record(compile('qubit[8] q; ' + text)).steps.at(-1);
  const moved = visibleStates(step('h q[0:6]; x q[7];'));
  assert.equal(moved.omitted, 0);
  assert.deepEqual(
    moved.shown,
    Array.from({ length: 128 }, (_, i) => 128 + i),
  );
  const spread = visibleStates(step('h q;'));
  assert.equal(spread.total, 256);
  near(spread.omitted, 0.5, 'probabilità non mostrata');
  const weighted = visibleStates(step('h q[0:6]; ry(2*pi/3) q[7];'));
  assert.deepEqual(weighted.shown, moved.shown);
  near(weighted.omitted, 0.25, 'probabilità non mostrata');
});

test('la registrazione lunga conserva esiti e stati anche percorrendo i passi a ritroso', () => {
  // The spectator wires force sparse checkpoints. Use the same short trace on one qubit as an oracle.
  const trace = n =>
    record(
      compile(`qubit[${n}] q; bit c;
    for int i in [0:83] {
      h q[0]; c = measure q[0];
      if(c) { x q[0]; c = measure q[0]; x q[0]; } else { h q[0]; }
      barrier q; reset q[0];
    }
    x q[0];`),
      {
        seed: 145,
        choices: new Map([
          [1, 1],
          [9, 0],
        ]),
      },
    );
  const short = trace(1);
  const long = trace(12);
  assert.equal(long.steps.length, short.steps.length);
  for (const i of [0, 1, 2, 3, 7, 8, 90, 120, 240, 421, long.steps.length - 1, 12, 8, 3, 2, 1, 0]) {
    const a = long.steps[i];
    const b = short.steps[i];
    assert.equal(a.skipped, b.skipped);
    assert.equal(a.outcome, b.outcome);
    assert.deepEqual(a.bitsAfter, b.bitsAfter);
    for (const key of ['before', 'after']) {
      assert.deepEqual(a[key].re.slice(0, 2), b[key].re);
      assert.deepEqual(a[key].im.slice(0, 2), b[key].im);
    }
  }
  assert.equal(long.start.probability(0), 1);
});
