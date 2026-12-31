// Lessons and examples, in both languages: compare each program with the printed table or the analytical result. The
// solution of every exercise is accepted, the starting text and the wrong answers are refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { compile } from '../../site/assets/circuit/compile.mjs';
import { outcomes } from '../../site/assets/circuit/run.mjs';
import { EXPERIMENTS } from '../../site/assets/lab/experiments/index.mjs';
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { readGlossary } from '../../site/assets/glossary/read.mjs';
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

// Three examples give selected probabilities in the prose instead of a sixteen-row table.
// Evaluate the distributions independently of the gate simulator.
const distributions = new Map([
  [
    'examples/5.md#fase_intermedia',
    k => {
      // Squared modulus of the mean of sixteen phasors in a geometric progression.
      const angle = Math.PI * (0.3 - k / 16);
      return (Math.sin(16 * angle) / (16 * Math.sin(angle))) ** 2;
    },
  ],
  [
    'examples/6.md#sedici',
    k => {
      // Three iterations rotate the initial vector through six more times the initial angle.
      const success = Math.sin(7 * Math.asin(1 / 4)) ** 2;
      return k === 0b1011 ? success : (1 - success) / 15;
    },
  ],
  [
    'lessons/8/04-conclusione.md#esperimento',
    k => {
      // Sum the sixteen contributions to output k. Each final H supplies a sign.
      let real = 0;
      let imaginary = 0;
      for (let x = 0; x < 16; x++) {
        const [a, b, c, d] = x.toString(2).padStart(4, '0').split('').map(Number);
        const phase = Math.PI * ((a + c) / 4 + (a * b + c * d) / 2 + b * c);
        let sign = 1;
        for (let bit = 1; bit < 16; bit *= 2) if (x & k & bit) sign = -sign;
        real += sign * Math.cos(phase);
        imaginary += sign * Math.sin(phase);
      }
      return (real ** 2 + imaginary ** 2) / 16 ** 2;
    },
  ],
]);

for (const language of ['it', 'en'])
  test(`${language}: programmi, risultati ed esercizi`, () => {
    let programs = 0;
    let exercises = 0;
    const root = `content/${language}/`;
    const pending = new Map(distributions);
    for (const file of [...files(root + 'lessons/'), ...files(root + 'examples/')]) {
      let section;
      for (const block of every(readLesson(read(file)).blocks)) {
        if (block.kind === 'title') section = file.slice(root.length) + '#' + block.id;
        if (block.kind === 'experiment') assert.ok(Object.hasOwn(EXPERIMENTS, block.name), file);
        if (block.kind === 'example') {
          programs++;
          const { table } = outcomes(compile(block.text));
          const where = `${file}: ${block.text.split('\n')[0]}`;
          assert.ok(block.view === null || VIEWS.has(block.view), where);
          if (!block.expected) {
            const probability = pending.get(section);
            assert.ok(probability, `${where}: mancano gli esiti attesi`);
            pending.delete(section);
            assert.equal(table.length, 16, where);
            table.forEach(([label, p], k) => {
              assert.equal(label, k.toString(2).padStart(4, '0'), where);
              const expected = probability(k);
              assert.ok(Math.abs(p - expected) < 1e-12, `${where} ${label}: ${p} invece di ${expected}`);
            });
            continue;
          }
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
    }
    assert.deepEqual([...pending.keys()], [], 'distribuzioni non verificate');
    assert.ok(programs >= 52 && exercises >= 20, `${programs} programmi, ${exercises} esercizi`);
  });

// Use the same parsers as the laboratory for the complete examples in the writing guide.
test('gli esempi della guida di redazione si leggono come lezioni e voci del glossario', () => {
  const guide = read('docs/scrivere-le-lezioni.md');
  const header = /^```\n(---\n[^]*?\n---\n)```$/m.exec(guide)?.[1];
  assert.ok(header, 'intestazione della lezione');
  const samples = [...guide.matchAll(/^````\n([^]*?)\n````$/gm)].map(match => match[1]);
  const lesson = readLesson(header + samples.filter(text => !text.includes('\nrinvii: ')).join('\n\n'));
  const source = readLesson(read('content/it/lessons/3/03-deutsch.md'));
  for (const field of ['titolo', 'obiettivo', 'simbolo', 'slide'])
    assert.equal(lesson[field], source[field], field);
  for (const work of lesson.fonti.split(' | ')) assert.ok(source.fonti.split(' | ').includes(work), work);

  const example = lesson.blocks.find(block => block.kind === 'example');
  assert.ok(example?.expected?.length && VIEWS.has(example.view));
  const { table } = outcomes(compile(example.text));
  assert.deepEqual(
    table.map(([label]) => label),
    example.expected.map(([label]) => label),
  );
  for (const [i, [, probability]] of table.entries())
    assert.ok(Math.abs(probability - example.expected[i][1]) < 1e-10);
  const questions = lesson.blocks.filter(block => block.kind === 'question');
  for (const worked of [false, true]) {
    const question = questions.find(block => block.worked === worked);
    assert.ok(question?.blocks.length && question.answer.trim(), worked ? 'svolgimento' : 'risposta');
  }

  const glossary = samples.find(text => text.includes('\nrinvii: '));
  assert.ok(glossary);
  const [entry] = readGlossary(glossary);
  const words = entry.text.split(/\s+/).length;
  assert.ok(words >= 45 && words <= 125, entry.id);
  const original = readGlossary(read('content/it/glossario.md')).find(one => one.id === entry.id);
  for (const field of ['places', 'near', 'figure', 'moment'])
    assert.deepEqual(entry[field], original[field], field);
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
    MODULES.map(module => module.id).sort(),
  );
  const symbols = new Set(
    [...read('assets/images/symbols.svg').matchAll(/<symbol id="([^"]+)"/g)].map(([, id]) => id),
  );
  for (const { id, symbol } of MODULES) {
    assert.ok(symbols.has(symbol), symbol);
    assert.ok(files('content/it/examples/').includes(`content/it/examples/${id}.md`));
    for (const lesson of JSON.parse(read(`content/it/lessons/${id}/indice.json`)))
      assert.ok(symbols.has(lesson.simbolo), lesson.file);
  }
  for (const [, text] of read('index.html').matchAll(/data-program="([^"]*)"/g))
    assert.ok(compile(text.replaceAll('&#10;', '\n')).ops.length);
});

for (const language of ['it', 'en']) {
  const exercise = file =>
    readLesson(read(`content/${language}/lessons/${file}.md`)).blocks.find(
      block => block.kind === 'exercise',
    );
  test(`${language}: vincoli sulle porte espanse e sulla profondità`, () => {
    const z = exercise('2/02-porte');
    const swap = exercise('3/01-leggere');
    const ghz = exercise('8/04-conclusione');
    assert.ok(check('gate prova a { h a; x a; h a; } qubit q; prova q;', z).passed);
    assert.ok(!check('qubit q; phase(pi) q;', z).passed);
    assert.ok(!check('gate prova a { sdg a; sdg a; } qubit q; prova q;', z).passed);
    assert.ok(check('qubit a; qubit b; CX b,a; ctrl @ x a,b; cx b,a;', swap).passed);
    assert.ok(!check(swap.solution + '\ncx a,b; cx a,b;', swap).passed);
    assert.ok(check('qubit[4] q; h q[0]; cx q[0],q[2]; cx q[0],q[3]; cx q[2],q[1];', ghz).passed);
    assert.ok(!check('qubit[4] q; h q[0]; cx q[0],q[2]; cx q[0],q[3]; barrier q; cx q[2],q[1];', ghz).passed);
  });
  test(`${language}: la disgiunzione con la legge di De Morgan richiede anche la negazione del bersaglio`, () => {
    const disjunction = exercise('3/02-reversibile');
    const circuit = 'qubit[2] a; qubit b; x a; ccx a[1], a[0], b; x a;';
    assert.ok(!check(circuit, disjunction).passed);
    assert.ok(check(circuit + ' x b;', disjunction).passed);
  });
  test(`${language}: Deutsch–Jozsa distingue gli oracoli costanti anche se entrambi danno 00`, () => {
    const oracle = exercise('3/03-deutsch');
    const insert = gates => oracle.solution.replace(/x b;(?=\s*h a;)/, gates);
    assert.ok(check(insert('h b; z b; h b;'), oracle).passed);
    for (const gates of ['x b; x b;', 'x b; z b;']) {
      const wrong = insert(gates);
      const [[label, p]] = outcomes(compile(wrong)).table;
      assert.equal(label, '00');
      assert.ok(p > 1 - 1e-9);
      assert.ok(!check(wrong, oracle).passed);
    }
  });
  test(`${language}: Bernstein–Vazirani controlla le CNOT dell’oracolo dopo l’espansione`, () => {
    const bv = exercise('4/02-bernstein');
    const insert = gates => bv.start.replace('h a;', 'h a; ' + gates);
    assert.ok(check(insert('CX a[1], b; ctrl @ x a[2], b;'), bv).passed);
    assert.ok(check(insert('for int k in {2, 1} { cx a[k], b; }'), bv).passed);
    for (const gates of ['z a[1]; z a[2];', 'x b; cx a[1], b; cx a[2], b;']) {
      const wrong = insert(gates);
      assert.deepEqual(outcomes(compile(wrong)).table, outcomes(compile(bv.solution)).table);
      assert.ok(!check(wrong, bv).passed);
    }
    assert.ok(!check(bv.solution.replace('h b;', 'h b; h b; h b;'), bv).passed);
  });
  test(`${language}: gli oracoli di periodo 11 ammettono entrambi i valori iniziali della funzione`, () => {
    const simon = exercise('4/03-simon');
    const insert = gates => simon.start.replace('h a;', 'h a; ' + gates);
    const parity = 'cx a[0], b; cx a[1], b;';
    assert.ok(check(insert(parity), simon).passed);
    assert.ok(check(insert(parity + ' x b;'), simon).passed);
    assert.ok(check(insert('cx a[0], a[1]; cx a[1], b; cx a[0], a[1];'), simon).passed);
    for (const gates of ['z b; ' + parity, parity + ' z b;', parity + ' h b;']) {
      const wrong = insert(gates);
      const table = outcomes(compile(wrong)).table;
      assert.equal(table.length, 2);
      assert.ok(table.every(([label, p]) => ['00', '11'].includes(label) && Math.abs(p - 0.5) < 1e-9));
      assert.ok(!check(wrong, simon).passed);
    }
    assert.ok(!check(insert(parity + ' reset b;'), simon).passed);
  });
  test(`${language}: la trasformata di 00 richiede due porte, anche con una sola istruzione`, () => {
    const zero = exercise('5/01-fourier');
    const prepare = gates => check('qubit[2] q; ' + gates, zero).passed;
    assert.ok(prepare('h q;'));
    assert.ok(prepare('h q[1]; barrier q; ry(pi/2) q[0];'));
    assert.ok(prepare('for int k in [0:1] { h q[k]; }'));
    assert.ok(!prepare('h q[0]; h q[0];'));
    assert.ok(!prepare('h q; swap q[0], q[1];'));
    assert.ok(!prepare('gate pair a,b { h a; h b; cx a,b; } pair q[0],q[1];'));
  });
  test(`${language}: gli oracoli di fase devono agire correttamente anche su ingressi diversi da quello uniforme`, () => {
    for (const [file, register, high] of [
      ['6/01-quattro', 'q', 1],
      ['6/03-amplificazione', 'a', 2],
    ]) {
      const task = exercise(file);
      const insert = gates => task.start.replace(`h ${register};`, `h ${register}; ${gates}`);
      const low = `${register}[0]`;
      const oracle = `negctrl @ z ${low}, ${register}[${high}];`;
      assert.ok(check(insert(oracle), task).passed);
      assert.ok(check(insert(`x ${low}; z ${low}; x ${low}; z ${low}; ${oracle}`), task).passed);
      const wrong = insert(`x ${low}; ${oracle}`);
      assert.deepEqual(outcomes(compile(wrong)).table, outcomes(compile(task.solution)).table);
      assert.ok(!check(wrong, task).passed);
      assert.ok(!check(insert(`reset ${low}; ${oracle}`), task).passed);
    }
  });
  test(`${language}: il diffusore conserva le fasi relative tra le due soluzioni`, () => {
    const task = exercise('6/02-rotazione');
    const insert = gates => task.start.replace('c = measure q;', gates + ' c = measure q;');
    const diffuser = 'h q; x q; h q[0]; ccx q[2], q[1], q[0]; h q[0]; x q; h q;';
    assert.ok(check(insert(diffuser), task).passed);
    for (const wrong of [
      insert(diffuser + ' z q[2];'),
      'qubit[3] q; bit[3] c; h q[2]; x q[0]; c = measure q;',
    ]) {
      const table = outcomes(compile(wrong)).table;
      assert.deepEqual(
        table.map(([label]) => label),
        ['001', '101'],
      );
      assert.ok(table.every(([, p]) => Math.abs(p - 0.5) < 1e-9));
      assert.ok(!check(wrong, task).passed);
    }
  });
  test(`${language}: una sola H per lato della barriera`, () => {
    const task = exercise('7/01-bb84');
    const doubled = task.solution.replaceAll('h q;', 'h q; h q;');
    assert.ok(outcomes(compile(doubled)).table[0][1] > 1 - 1e-9);
    assert.ok(!check(doubled, task).passed);
    assert.ok(!check(task.solution.replace('barrier q;', ''), task).passed);
    assert.ok(check(task.solution, task).passed);
  });
  test(`${language}: codifica di un qubit arbitrario con due ausiliari a zero`, () => {
    const task = exercise('7/04-sindrome');
    const prep = 'ry(1.1) q[2];';
    const tailored = task.solution.replace(prep, prep + ' ry(-1.1) q[2]; z q[2]; ry(1.1) q[2];');
    const state = src => outcomes(compile(src)).state;
    assert.ok(state(tailored).overlap(state(task.solution)) > 1 - 1e-9);
    assert.ok(!check(tailored, task).passed);
    assert.ok(!check(task.solution.replace(prep, 'x q[1]; x q[1]; ' + prep), task).passed);
    assert.ok(!check(task.solution.replace(prep, prep + ' reset q[2]; ' + prep), task).passed);
    assert.ok(!check(task.solution + '\ns q[2];', task).passed);
    assert.ok(check(task.start + '\ncx q[2],q[0]; cx q[0],q[1];', task).passed);
    assert.ok(check(task.solution, task).passed);
  });
  test(`${language}: operazioni sullo stato logico già preparato`, () => {
    const task = exercise('7/05-codici');
    const early = task.start.replace('h q[0];', 'x q[3]; h q[0];');
    assert.ok(!check(early, task).passed);
    assert.ok(!check(task.solution + '\nz q[3];', task).passed);
    assert.ok(check(task.start + '\nx q[3]; x q[4]; x q[5];', task).passed);
    assert.ok(check(task.solution, task).passed);
  });
  test(`${language}: codifica e correzioni equivalenti, senza sostituire il protocollo`, () => {
    const pair = exercise('7/02-superdensa');
    const transfer = exercise('7/03-teletrasporto');
    const encoding = 'z a;';
    const corrections = 'cx a, b;\ncz m, b;';
    assert.ok(check(pair.solution.replace(encoding, 's a; s a;'), pair).passed);
    assert.ok(!check(pair.solution.replace(encoding, 'z b;'), pair).passed);
    assert.ok(!check(pair.solution.replace(encoding, 'z a; cx b,a; cx b,a;'), pair).passed);
    assert.ok(check(transfer.solution.replace(corrections, 'cz m,b; cx a,b;'), transfer).passed);
    assert.ok(
      check(transfer.solution.replace(corrections, 'ctrl @ x a,b; h b; cx m,b; h b;'), transfer).passed,
    );
    const tailored = transfer.solution.replace(
      corrections,
      corrections + '\nry(-2*arccos(0.6)) b; z b; ry(2*arccos(0.6)) b;',
    );
    assert.ok(outcomes(compile(tailored)).table[0][1] > 1 - 1e-9);
    assert.ok(!check(tailored, transfer).passed);
  });
}
