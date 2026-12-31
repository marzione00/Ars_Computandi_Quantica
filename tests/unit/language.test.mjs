// The language: what a program becomes, and what is said of a program with an error.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_OPS, MAX_QUBITS, compile } from '../../site/assets/circuit/compile.mjs';
import { pieces } from '../../site/assets/circuit/lexer.mjs';

const refuse = (text, line, words) =>
  assert.throws(
    () => compile(text),
    error => {
      assert.equal(error.name, 'ProgramError', String(error.stack));
      assert.equal(error.line, line, text + ' → ' + error.message);
      assert.match([error.message, error.hint].join(' '), words, text);
      return true;
    },
  );
const names = text => compile(text).ops.map(op => op.name ?? op.kind);

test('i registri diventano fili nell’ordine delle dichiarazioni, con l’indice più alto in alto', () => {
  const { qubits, bits } = compile('qubit a;\nqubit[3] q;\nbit[2] c;\nbit r;\n');
  assert.deepEqual(qubits, ['a', 'q[2]', 'q[1]', 'q[0]']);
  assert.deepEqual(bits, ['c[1]', 'c[0]', 'r']);
});
test('una porta su un registro agisce su ogni qubit', () => {
  const { ops } = compile('qubit[3] q;\nh q;\n');
  assert.deepEqual(ops.map(op => op.targets[0]).sort(), [0, 1, 2]);
});
test('cicli, condizioni, modificatori e porte definite', () => {
  assert.deepEqual(names('qubit[3] q;\nfor int k in [0:2] { x q[k]; }\n'), ['x', 'x', 'x']);
  assert.deepEqual(names('qubit[3] q;\nfor int k in {2, 0} { x q[k]; }\n'), ['x', 'x']);
  assert.deepEqual(names('gate coppia a, b { h a; cx a, b; }\nqubit[2] q;\ncoppia q[1], q[0];\n'), [
    'h',
    'cx',
  ]);
  const [, , corrected] = compile(
    'qubit[2] q;\nbit c;\nh q[0];\nc = measure q[0];\nif (c == 1) x q[1];\n',
  ).ops;
  assert.equal(corrected.condition.value, 1);
  const [controlled] = compile('qubit[3] q;\nctrl(2) @ z q[2], q[1], q[0];\n').ops;
  assert.equal(controlled.controls.length, 2);
  const [open] = compile('qubit[2] q;\nnegctrl @ x q[1], q[0];\n').ops;
  assert.equal(open.controls[0].on, false);
});
test('la forma con intestazione e inclusione si legge come quella breve', () => {
  const long = 'OPENQASM 3.0;\ninclude "stdgates.inc";\nqubit[2] q;\nh q;\n';
  assert.deepEqual(names(long), names('qubit[2] q;\nh q;\n'));
});
test('gli errori indicano la riga e una via d’uscita', () => {
  refuse('h q;\n', 1, /q/);
  refuse('qubit q;\nh q\nx q;\n', 2, /;/);
  refuse('qubit q;\nhh q;\n', 2, /hh/);
  refuse('qubit[2] q;\nx q[2];\n', 2, /./);
  refuse('qubit[2] q;\ncx q[0], q[0];\n', 2, /./);
  refuse('qubit q;\nrx q;\n', 2, /./);
  refuse('bit c;\n', 1, /qubit/);
  refuse(`qubit[${MAX_QUBITS + 1}] q;\n`, 1, new RegExp(MAX_QUBITS));
  refuse(`qubit q;\nfor int k in [0:${MAX_OPS}] { x q; }\n`, 2, /./);
  refuse('gate g a { g a; }\nqubit q;\ng q;\n', 1, /./);
});
test('i pezzi colorati ricompongono il testo', () => {
  const text = 'qubit[2] q; // nota\n/* a\nb */ h q[1];\n"testo" @ ? π\n';
  assert.equal(
    pieces(text)
      .map(piece => piece.text)
      .join(''),
    text,
  );
});

test('il nome della porta inversa concorda con la matrice e con il racconto', async () => {
  const { describe } = await import('../../site/assets/circuit/drawing.mjs');
  const { record } = await import('../../site/assets/circuit/run.mjs');
  const { story } = await import('../../site/assets/lab/page/story.mjs');
  for (const [gate, inverse, angle] of [
    ['s', 'sdg', '−90'],
    ['sdg', 's', '90'],
    ['t', 'tdg', '−45'],
    ['tdg', 't', '45'],
  ]) {
    for (const text of ['inv @ ' + gate, 'inv @ prova', 'pow(-1) @ ' + gate]) {
      const program = compile(`gate prova a { ${gate} a; } qubit q; h q; ${text} q;`);
      const step = record(program).steps.at(-1);
      assert.equal(describe(step.op, program), inverse + ' q');
      assert.ok(story(step, program).includes('di ' + angle + '°'));
      assert.equal(step.op.label, compile('qubit q; ' + inverse + ' q;').ops[0].label);
    }
  }
});

test('gli errori distinguono i parametri locali di una porta dai registri del programma', () => {
  refuse('qubit q;\ngate g a { h q; }\ng q;', 2, /q non figura fra i parametri/);
  refuse('qubit q;\ngate g a { h a[0]; }\ng q;', 2, /senza indice/);
  refuse('qubit q;\nh b;', 2, /qubit b;/);
  refuse('qubit q;\nc = measure q;', 2, /bit c;/);
  refuse('qubit q;\nrx q;', 2, /un angolo e ne riceve 0/);
  refuse('qubit q;\nh(pi) q;', 2, /non ammette parametri angolari/);
  refuse('qubit q;\nU(pi) q;', 2, /3 angoli e ne riceve 1/);
  refuse('qubit q;\ncx q;', 2, /2 qubit e ne riceve 1/);
});

test('un operando ripetuto richiede di verificare i qubit anche per una porta senza controllo', () => {
  for (const gate of ['swap', 'cx'])
    refuse('qubit q;\n' + gate + ' q, q;', 2, /stesso qubit.*nomi e gli indici/);
});

test('il correttore distingue un reset deterministico da un reset che genera più rami', async () => {
  const { check } = await import('../../site/assets/lab/lessons/check.mjs');
  const exercise = { rules: [], compare: 'stato', solution: 'qubit q;' };
  assert.ok(check('qubit q; reset q;', exercise).passed);
  for (const code of ['reset q;', 'measure q; x q;']) {
    const result = check('qubit q; h q; ' + code, exercise);
    assert.equal(result.passed, false);
    assert.match(result.message, /misura intermedia.*reset.*più rami/);
  }
});

test('la spiegazione di un passo distingue una fase globale da una fase relativa', async () => {
  const { record } = await import('../../site/assets/circuit/run.mjs');
  const { story } = await import('../../site/assets/lab/page/story.mjs');
  const last = text => {
    const program = compile('qubit q; ' + text);
    return story(record(program).steps.at(-1), program);
  };
  assert.match(last('x q; z q;'), /fase globale/);
  assert.match(last('h q; z q;'), /\|1⟩.+probabilità nella base di calcolo/);
  assert.match(last('x q;'), /numero di ampiezze non nulle rimane pari a 1/);
});

test('un esito raro rimane possibile anche se la percentuale arrotondata è zero', async () => {
  const { outcomes, record } = await import('../../site/assets/circuit/run.mjs');
  const { story } = await import('../../site/assets/lab/page/story.mjs');
  const program = compile('qubit q; bit c; ry(0.00002) q; c = measure q;');
  const { table } = outcomes(program);
  assert.equal(table.length, 2);
  assert.ok(Math.abs(table[1][1] - 1e-10) < 1e-18);
  for (const result of [0, 1]) {
    const choices = new Map([[1, result]]);
    const step = record(program, { choices }).steps.at(-1);
    assert.equal(step.outcome, result);
    assert.match(story(step, program), /probabilità di ottenere 1 non superava lo 0,05%/);
  }
  const certain = compile('qubit q; x q; measure q;');
  assert.match(story(record(certain).steps.at(-1), certain), /dà 1 con certezza/);
});

test('il messaggio di const elenca i tipi che il compilatore accetta', () => {
  const types = ['int', 'uint', 'float', 'angle'];
  for (const type of types) assert.deepEqual(names(`const ${type} a = 1; qubit q; rx(a) q;`), ['rx']);
  refuse('const a = 1; qubit q;', 1, new RegExp(types.join(', ')));
});
