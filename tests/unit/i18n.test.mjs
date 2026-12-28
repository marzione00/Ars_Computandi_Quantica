// The site in two languages: every text of the code has its translation, and the English lessons and examples have the
// same programs, exercises and checks as the Italian ones.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { ITALIAN } from '../support/italian.mjs';
import texts from '../../site/assets/common/texts-en.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';
import { LANGUAGES, folders, indexOf, written } from '../../tools/lesson_index.mjs';
import { marked, modules } from '../../tools/translations.mjs';

const holes = text =>
  [...text.matchAll(/\{(\d+)\}/g)]
    .map(match => match[1])
    .sort()
    .join();
test('ogni testo del codice ha la sua traduzione', () => {
  const used = new Set();
  const missing = [];
  for (const name of modules())
    for (const text of marked(read('assets/' + name))) {
      used.add(text);
      if (!Object.hasOwn(texts, text)) missing.push(name + ': ' + JSON.stringify(text));
    }
  assert.deepEqual(missing, [], 'aggiungere a assets/common/texts-en.mjs, poi node tools/translations.mjs');
  assert.ok(used.size > 300);
  for (const [italian, english] of Object.entries(texts)) {
    assert.equal(holes(english), holes(italian), italian);
    assert.doesNotMatch(english, ITALIAN, italian);
    assert.doesNotMatch(english, /[«»—]/, italian);
  }
  assert.deepEqual(
    Object.keys(texts).filter(text => !used.has(text)),
    [],
    'traduzioni che nessuno usa',
  );
});

const twin = name => name.replace('content/it/', 'content/en/');
const files = folder =>
  readdirSync(new URL(folder, SITE), { recursive: true })
    .filter(name => name.endsWith('.md'))
    .map(name => folder + name)
    .sort();
const TEXTS = files('content/it/');
// The instructions, without comments: only the names of the gates that a program defines change with the language.
const PAIRS = {
  per13: 'times13',
  per2: 'times2',
  per4: 'times4',
  oracolo: 'oracle',
  diffusore: 'diffuser',
  disgiunzione: 'disjunction',
};
const statements = text =>
  text
    .split('\n')
    .filter(line => !/^\s*(?:\/\/|$)/.test(line))
    .map(line => line.replace(/\/\/.*/, '').trimEnd())
    .join('\n');
const inEnglish = text => text.replace(/\b[a-z]+\d*\b/g, word => PAIRS[word] ?? word);
const shape = text =>
  text
    .split('\n')
    .filter(line => /^(?:#{1,4} |\||[-*] |\d+\. |\$\$)/.test(line))
    .map(line => /^(?:#+|\||[-*]|\d+\.|\$\$)/.exec(line)[0]);

test('lezioni, esempi e guida in inglese hanno la struttura di quelli italiani', () => {
  assert.deepEqual(files('content/en/'), TEXTS.map(twin));
  for (const name of TEXTS.filter(name => !/(?:guida|glossario)\.md$/.test(name))) {
    const [here, there] = [name, twin(name)].map(one => readLesson(read(one)));
    for (const key of ['simbolo', 'slide']) assert.equal(there[key], here[key], name);
    const compare = (a, b) => {
      assert.deepEqual(
        b.map(block => block.kind),
        a.map(block => block.kind),
        name,
      );
      a.forEach((block, i) => {
        const other = b[i];
        if (block.kind === 'text') assert.deepEqual(shape(other.text), shape(block.text), name);
        for (const key of ['id', 'view', 'name', 'compare', 'expected'])
          assert.deepEqual(other[key], block[key], `${name}: ${key}`);
        if (block.kind === 'example')
          assert.equal(statements(other.text), inEnglish(statements(block.text)), name);
        if (block.kind === 'exercise') {
          compare(block.blocks, other.blocks);
          for (const key of ['hints', 'rules', 'wrong'])
            assert.equal(other[key].length, block[key].length, name);
          const constraints = exercise => exercise.rules.map(({ message: _message, ...rule }) => rule);
          assert.deepEqual(constraints(other), constraints(block), name);
          for (const key of ['start', 'solution'])
            assert.equal(statements(other[key]), inEnglish(statements(block[key])), `${name}: ${key}`);
        }
      });
    };
    compare(here.blocks, there.blocks);
  }
});
test('nelle pagine in inglese non resta testo italiano', () => {
  const left = [];
  for (const name of [
    ...files('content/en/'),
    'en/index.html',
    'en/lab.html',
    'en/credits.html',
    'en/glossary.html',
  ])
    read(name)
      .split('\n')
      .forEach((line, i) => {
        const text = line
          .replace(/^(?:titolo|obiettivo|simbolo|slide|fonti): /, '')
          .replace(/^```.*/, '')
          .replace(/^(?:rinvii|vedi): .*| \{#[\w-]+\}$/g, '')
          .replace(
            /<a class="tongue".*|“Quantum e post-quantum computing”|Università degli Studi|Rolando Somma|R\. D\. Somma|Calcolo geometrico secondo l’Ausdehnungslehre di/g,
            '',
          )
          .replace(/<[^>]*>/g, ' ');
        if (ITALIAN.test(text) || /[«»—]|[A-Za-z][àèìòù](?!\p{L})/u.test(text))
          left.push(`${name}:${i + 1} ${line.trim()}`);
      });
  assert.deepEqual(left, []);
});
test('gli indici sono quelli ricavati dalle intestazioni', () => {
  for (const language of LANGUAGES)
    for (const name of folders()) {
      const folder = `content/${language}/lessons/${name}/`;
      assert.equal(
        read(folder + 'indice.json'),
        written(indexOf(new URL(folder, SITE))),
        folder + ': node tools/lesson_index.mjs',
      );
    }
});
