// What a user can write or receive: whatever the text, the compiler answers with a program or with an explained error,
// and the text of a lesson never becomes active markup.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_OPS, compile } from '../../site/assets/circuit/compile.mjs';
import { outcomes, random } from '../../site/assets/circuit/run.mjs';
import { markdownMarkup } from '../../site/assets/common/markdown.mjs';
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { check } from '../../site/assets/lab/lessons/check.mjs';

const WORDS =
  'qubit bit q c a b h x cx cp measure reset barrier if else for in int gate ctrl negctrl inv pow @ ( ) [ ] { } ; , = == != -> 0 1 2 3 17 -1 0.5 1e9 pi / * ** + - : " // /* */ \n U swap include OPENQASM è 量 constructor __proto__ toString'.split(
    ' ',
  );
test('nessun testo fa fallire il compilatore in un modo non previsto', () => {
  const next = random(2026);
  for (let k = 0; k < 20000; k++) {
    const begin = k % 2 ? 'qubit[3] q;\nbit[3] c;\n' : '';
    const text =
      begin +
      Array.from({ length: 1 + next() * 14 }, () => WORDS[Math.floor(next() * WORDS.length)]).join(' ');
    try {
      const program = compile(text);
      assert.ok(program.ops.length <= MAX_OPS);
      outcomes(program);
    } catch (error) {
      assert.equal(error.name, 'ProgramError', `${JSON.stringify(text)}\n${error.stack}`);
      assert.ok(Number.isInteger(error.line) && error.line >= 1 && error.message, JSON.stringify(text));
    }
  }
});
test('i programmi che crescono senza limite vengono fermati subito', () => {
  const nested =
    Array.from({ length: 12 }, (_, i) => `for int k${i} in [0:9] {`).join(' ') + ' x q; ' + '}'.repeat(12);
  const doubling = Array.from({ length: 40 }, (_, i) => `gate g${i + 1} a { g${i} a; g${i} a; }`).join('\n');
  for (const text of [
    `qubit q; ${nested}`,
    `gate g0 a { x a; }\n${doubling}\nqubit q; g40 q;`,
    'qubit q; pow(1000000000) @ x q;',
    'qubit q; ' + '('.repeat(20000),
    'qubit q; rx(' + '-'.repeat(50000) + '1) q;',
    'qubit q; ' + 'inv @ '.repeat(20000) + 'x q;',
    '{'.repeat(20000),
  ]) {
    const start = performance.now();
    try {
      compile(text);
    } catch (error) {
      assert.equal(error.name, 'ProgramError', `${text.slice(0, 60)}… ${error.stack.slice(0, 300)}`);
    }
    assert.ok(performance.now() - start < 1500, text.slice(0, 60));
  }
});
test('la verifica di un esercizio respinge un testo qualunque senza interrompersi', () => {
  const exercise = { rules: [], compare: 'stato', solution: 'qubit q;\nh q;' };
  for (const text of ['', 'qubit', 'qubit q;', 'qubit[2] q;', '/*', '"', 'qubit q; bit c; c = measure q;'])
    assert.equal(check(text, exercise).passed, false, text);
});
test('il testo di una lezione resta testo', () => {
  for (const hostile of [
    '<img src=x onerror=alert(1)>',
    '[x](javascript:alert(1))',
    '`<script>`',
    '$\\text{<b>}$',
    '**<svg/onload=1>**',
    '| <i> | b |\n|---|---|\n| <u> | c |',
  ])
    assert.doesNotMatch(markdownMarkup(hostile), /<(?:img|script|svg|b|i|u|a)\b/i, hostile);
});
test('le formule sbagliate diventano codice, quelle giuste MathML ben formato', () => {
  for (const tex of ['\\frac{1', '{'.repeat(40), '\\pmatrix{1 & 2', 'x^'])
    assert.match(mathMarkup(tex), /^<code>/, tex);
  for (const tex of [
    '\\ket{\\psi} = \\alpha\\ket{0}',
    '\\pmatrix{1 & 0 \\\\ 0 & -1}',
    '\\sum_{k=0}^{n} x_k^2',
  ]) {
    const made = mathMarkup(tex);
    assert.match(made, /^<math/, tex);
    const open = [];
    for (const [, shut, name, alone] of made.matchAll(/<(\/?)(\w+)[^>]*?(\/?)>/g))
      if (shut) assert.equal(open.pop(), name, tex);
      else if (!alone) open.push(name);
    assert.deepEqual(open, [], tex);
  }
});
