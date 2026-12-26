// Lessons and examples, in both languages: every program is run and compared with the results written in the text; the
// solution of every exercise is accepted, the starting text and the wrong answers are refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { compile } from '../../site/assets/circuit/compile.mjs';
import { outcomes } from '../../site/assets/circuit/run.mjs';
import { EXPERIMENTS } from '../../site/assets/lab/experiments/index.mjs';
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { check } from '../../site/assets/lab/lessons/check.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';
import { MODULES } from '../../site/assets/lab/modules.mjs';

const VIEWS = new Set(['results', 'amplitudes', 'interference', 'spheres', 'matrix', 'bonds']);
const COMPARISONS = new Set(['stato', 'uscita', 'trasformazione']);
const files = folder =>
  readdirSync(new URL(folder, SITE), { recursive: true })
    .filter(name => name.endsWith('.md'))
    .map(name => folder + name)
    .sort();
const every = blocks => blocks.flatMap(block => [block, ...(block.blocks ?? [])]);

for (const language of ['it', 'en'])
  test(`${language}: programmi, risultati ed esercizi`, () => {
    let programs = 0;
    let exercises = 0;
    for (const file of [...files(`content/${language}/lessons/`), ...files(`content/${language}/examples/`)])
      for (const block of every(readLesson(read(file)).blocks)) {
        if (block.kind === 'experiment') assert.ok(Object.hasOwn(EXPERIMENTS, block.name), file);
        if (block.kind === 'example') {
          programs++;
          const { table } = outcomes(compile(block.text));
          const where = `${file}: ${block.text.split('\n')[0]}`;
          assert.ok(block.view === null || VIEWS.has(block.view), where);
          if (!block.expected) continue; // the result is too long to be written
          assert.deepEqual(
            block.expected.map(([label]) => label),
            table.map(([label]) => label),
            where,
          );
          block.expected.forEach(([label, p], i) =>
            assert.ok(Math.abs(p - table[i][1]) < 1e-5, `${where} ${label}`),
          );
        }
        if (block.kind === 'exercise') {
          exercises++;
          const where = `${file}#${block.id}`;
          assert.ok(COMPARISONS.has(block.compare), where);
          assert.ok(block.hints.length && block.wrong.length, where);
          assert.deepEqual(check(block.solution, block), { passed: true, message: 'Corretto.' }, where);
          for (const wrong of [block.start, ...block.wrong])
            assert.equal(check(wrong, block).passed, false, `${where}: risposta sbagliata accettata`);
        }
      }
    assert.ok(programs >= 52 && exercises >= 20, `${programs} programmi, ${exercises} esercizi`);
  });
test('ogni formula usa soltanto la notazione prevista', () => {
  for (const file of files('content/')) {
    const text = read(file).replace(/^```[^]*?^```$/gm, '');
    for (const [, shown, inline] of text.matchAll(/\$\$([^]+?)\$\$|\$([^$\n]+)\$/g)) {
      const made = mathMarkup((shown ?? inline).trim());
      assert.ok(made.startsWith('<math') && !made.includes('\\'), `${file}: ${shown ?? inline}`);
    }
  }
});
test('ogni modulo ha lezioni, esempi e un circuito per la pagina di ingresso', () => {
  assert.deepEqual(
    readdirSync(new URL('content/it/lessons/', SITE)).sort(),
    MODULES.map(module => String(module.number)),
  );
  const symbols = new Set(
    [...read('assets/images/symbols.svg').matchAll(/<symbol id="([^"]+)"/g)].map(([, id]) => id),
  );
  for (const { number, symbol } of MODULES) {
    assert.ok(symbols.has(symbol), symbol);
    assert.ok(files('content/it/examples/').includes(`content/it/examples/${number}.md`));
    for (const lesson of JSON.parse(read(`content/it/lessons/${number}/indice.json`)))
      assert.ok(symbols.has(lesson.simbolo), lesson.file);
  }
  for (const [, text] of read('index.html').matchAll(/data-program="([^"]*)"/g))
    assert.ok(compile(text.replaceAll('&#10;', '\n')).ops.length);
});
