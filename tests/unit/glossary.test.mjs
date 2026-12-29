// The glossary: the entries of the two languages correspond, every reference leads somewhere, every circuit does what its
// caption says, and the indexes are those derived from the lessons.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from '../support/files.mjs';
import { compile } from '../../site/assets/circuit/compile.mjs';
import { outcomes } from '../../site/assets/circuit/run.mjs';
import { initial, order, plain, readGlossary } from '../../site/assets/glossary/read.mjs';
import { glossaryIndex, inverted, writtenIndex } from '../../tools/glossary_index.mjs';
import { LANGUAGES } from '../../tools/lesson_index.mjs';

const entries = Object.fromEntries(
  LANGUAGES.map(language => [language, readGlossary(read(`content/${language}/glossario.md`))]),
);
const made = glossaryIndex();
const statements = text => text.replace(/^\/\/.*\n/gm, '');

test('le voci delle due lingue si corrispondono', () => {
  const shape = ({ id, places, near, figure, moment, program }) => ({
    ...{ id, places, near, figure, moment },
    program: program && statements(program),
  });
  assert.deepEqual(entries.en.map(shape), entries.it.map(shape));
  assert.equal(new Set(entries.it.map(({ id }) => id)).size, entries.it.length);
  for (const language of LANGUAGES)
    for (const { id, title, text, caption, figure, program } of entries[language]) {
      assert.ok(title && caption && Boolean(figure) !== Boolean(program), id);
      const words = text.split(/\s+/).length;
      assert.ok(words >= 45 && words <= 125, `${language} ${id}: ${words} parole`);
    }
});
test('i rinvii delle voci portano a voci e a paragrafi che esistono', () => {
  const ids = new Set(entries.it.map(({ id }) => id));
  for (const { id, near, places } of entries.it) {
    for (const other of near) assert.ok(ids.has(other) && other !== id, `${id} → ${other}`);
    for (const { lesson, section } of places)
      assert.ok(made.it.lessons[lesson]?.sections[section], `${id} → ${lesson}#${section}`);
  }
});
test('i circuiti delle voci danno i risultati descritti', () => {
  const exact = {
    hadamard: [['1', 1]],
    toffoli: [['111', 1]],
    cnot: [['00', 1]],
    'deutsch-jozsa': [['11', 1]],
    sottogruppo: [
      ['00', 0.5],
      ['11', 0.5],
    ],
    'stima-fase': [['001', 1]],
    'swap-test': [
      ['0', 0.75],
      ['1', 0.25],
    ],
    stabilizzatore: [['0', 1]],
  };
  for (const { id, program } of entries.it) {
    if (!program) continue;
    const { table } = outcomes(compile(program));
    exact[id]?.forEach(([label, p], i) => {
      assert.equal(table[i][0], label, id);
      assert.ok(Math.abs(table[i][1] - p) < 1e-9, id);
    });
    delete exact[id];
  }
  assert.deepEqual(exact, {});
});
test('calcolo reversibile: la seconda Toffoli ripristina il bersaglio anche con i controlli a uno', () => {
  for (const language of LANGUAGES) {
    const { program } = entries[language].find(entry => entry.id === 'reversibile');
    const original = statements(program).trim();
    const first = original.indexOf('ccx');
    assert.ok(first > 0);
    const prepared = original.slice(0, first) + 'x a; x b;\n' + original.slice(first);
    const table = text => outcomes(compile(text)).table;
    assert.deepEqual(table(original), [['000', 1]]);
    assert.deepEqual(table(prepared.slice(0, prepared.lastIndexOf('ccx'))), [['111', 1]]);
    assert.deepEqual(table(prepared), [['110', 1]]);
  }
});
test('le letture finali dopo la misura intermedia e il controllo invertito della CNOT', () => {
  for (const language of LANGUAGES) {
    const source = id => statements(entries[language].find(entry => entry.id === id).program);
    const check = (program, labels) => {
      const { table } = outcomes(compile(program));
      assert.deepEqual(
        table.map(([label]) => label),
        labels,
      );
      for (const [, p] of table) assert.ok(Math.abs(p - 1 / labels.length) < 1e-9);
    };
    const pair = source('sovrapposizione');
    check(pair, ['0', '1']);
    // The three bits are the intermediate reading, q and m, in that order.
    check(pair + '\nbit[2] r; r[1] = measure q; r[0] = measure m;', ['000', '001', '100', '101']);
    const reversed = source('cnot');
    check(reversed, ['00']);
    check(reversed.replace('h a;', 'x b; h a;'), ['11']);
    check(reversed.replace('h a;', 'x a; h a;'), ['10']);
  }
});
test('lo scambio prepara la stessa coppia di Bell per tutti gli esiti della misura interna', () => {
  for (const language of LANGUAGES) {
    const { program } = entries[language].find(entry => entry.id === 'scambio');
    // Undo the Bell preparation on the outer pair. Each inner outcome must leave 00.
    const verify = `
      bit[2] outer;
      cx q[3], q[0];
      h q[3];
      outer[1] = measure q[3];
      outer[0] = measure q[0];
    `;
    const { table } = outcomes(compile(program + verify));
    assert.deepEqual(
      table.map(([bits]) => bits),
      ['0000', '0100', '1000', '1100'],
    );
    for (const [, p] of table) assert.ok(Math.abs(p - 0.25) < 1e-9);
  }
});
test('i rinvii del glossario distinguono i termini tecnici dagli usi omonimi', () => {
  for (const language of LANGUAGES) {
    const references = (id, lesson) =>
      made[language].terms.find(term => term.id === id).places.some(([name]) => name === lesson);
    for (const [id, yes, no] of [
      ['quanto', 'fisica/04-corpo-nero', '0/05-informazione'],
      ['contestualita', 'meccanica/09-postulati', '0/02-automi'],
      ['collasso', 'fisica/07-indeterminazione', '0/04-complessita'],
      ['esponenziale', 'algebra/08-esponenziale', 'algebra/01-complessi'],
      ['gruppo', 'algebra/11-gruppi', '7/05-codici'],
      ['modo', '1/03-realizzazione', 'fisica/05-quanti'],
      ['fermat', 'meccanica/03-ottica', 'algebra/11-gruppi'],
      ['misura', 'meccanica/09-postulati', 'fisica/04-corpo-nero'],
      ['born', 'fisica/06-matrici-onde', 'algebra/05-applicazioni'],
      ['fourier', 'meccanica/02-onde', 'algebra/06-funzioni'],
      ['fourier', 'meccanica/05-indeterminazione', '4/02-bernstein'],
      ['steane', '0/05-informazione', 'fisica/09-interpretazioni'],
      ['gottesman-knill', 'algebra/09-tensori', 'algebra/10-densita'],
      ['gottesman-knill', 'algebra/12-bit', '7/05-codici'],
    ]) {
      assert.ok(references(id, yes), id);
      assert.ok(!references(id, no), id);
    }
    const born = made[language].terms.find(term => term.id === 'born');
    assert.ok(
      born.places.some(([lesson, part]) => lesson === 'fisica/07-indeterminazione' && part === 'classico'),
    );
  }
});
test('gli indici sono quelli ricavati dalle lezioni', () => {
  for (const language of LANGUAGES) {
    assert.equal(
      read(`content/${language}/glossario.json`),
      writtenIndex(made[language]),
      'node tools/glossary_index.mjs',
    );
    const { terms, subjects, people } = made[language];
    for (const { title, places } of [...terms, ...subjects, ...people]) assert.ok(places.length, title);
  }
  assert.ok(read('index.html').includes(`${entries.it.length} voci, ciascuna con una figura`));
});
test('i rinvii numerati nelle lezioni italiane hanno una destinazione nell’indice', () => {
  const { lessons } = made.it;
  const numbers = new Set(Object.values(lessons).map(lesson => lesson.number));
  assert.equal(numbers.size, Object.keys(lessons).length);
  for (const [file, { number }] of Object.entries(lessons)) {
    const source = read(`content/it/lessons/${file}.md`);
    for (const [, target] of source.matchAll(/\blezione ((?:[A-Z]|\d+)\.\d+)\b/gi)) {
      assert.ok(numbers.has(target), `${number} → ${target}`);
    }
  }
});
test('le due denominazioni della base di calcolo rinviano alle lezioni sul qubit e sulle misure', () => {
  for (const language of LANGUAGES) {
    const title = language === 'it' ? 'Base di calcolo (base computazionale)' : 'Computational basis';
    const { places } = made[language].subjects.find(subject => subject.title === title);
    assert.ok(places.some(([lesson, part]) => lesson === '1/02-qubit' && part === 'ampiezze'));
    assert.ok(places.some(([lesson, part]) => lesson === '2/01-vettori' && part === 'base'));
    assert.equal(new Set(places.map(([name]) => name)).size, places.length);
  }
});
test('la simulazione classica rinvia ai modelli di calcolo e alle lezioni sui circuiti', () => {
  for (const language of LANGUAGES) {
    const title = language === 'it' ? 'Simulazione classica' : 'Classical simulation';
    const { places } = made[language].subjects.find(subject => subject.title === title);
    for (const [file, section] of [
      ['0/01-decisione', 'tesi'],
      ['0/04-complessita', 'tempo'],
      ['1/04-ambiente', 'classico'],
      ['3/01-leggere', 'classico'],
    ]) {
      assert.ok(
        places.some(([lesson, part]) => lesson === file && part === section),
        file,
      );
    }
  }
});
test('il certificato di una soluzione è distinto dal certificato digitale', () => {
  for (const language of LANGUAGES) {
    const title = language === 'it' ? 'Certificato di una soluzione' : 'Certificate of a solution';
    const { places } = made[language].subjects.find(subject => subject.title === title);
    assert.ok(places.some(([lesson, section]) => lesson === '0/04-complessita' && section === 'np'));
    assert.ok(!places.some(([lesson]) => ['8/01-minaccia', '8/03-equazioni'].includes(lesson)));
  }
});
test('la locuzione «a parità di» non è un rinvio alla parità dei bit', () => {
  for (const language of LANGUAGES) {
    const title = language === 'it' ? 'Parità' : 'Parity';
    const { places } = made[language].subjects.find(subject => subject.title === title);
    assert.ok(places.some(([lesson]) => lesson === '7/04-sindrome'));
    assert.ok(!places.some(([lesson]) => lesson === '8/04-conclusione'));
  }
});
test('il determinismo fisico è distinto dagli algoritmi deterministici', () => {
  for (const language of LANGUAGES) {
    const places = made[language].terms.find(term => term.id === 'caos').places;
    const lessons = places.map(([name]) => name);
    assert.ok(lessons.includes('fisica/01-stato'));
    assert.ok(lessons.includes('fisica/06-matrici-onde'));
    for (const name of ['4/01-oracoli', '4/02-bernstein']) assert.ok(!lessons.includes(name));
  }
});
test('gli indici distinguono i termini della meccanica dagli omonimi di algebra e informatica', () => {
  for (const language of LANGUAGES) {
    const references = (id, lesson) =>
      made[language].terms.find(term => term.id === id).places.some(([name]) => name === lesson);
    assert.ok(references('velocita-gruppo', 'meccanica/02-onde'));
    assert.ok(!references('gruppo', 'meccanica/02-onde'));
    assert.ok(references('fermat', 'meccanica/03-ottica'));
    assert.ok(!references('profondita', 'meccanica/03-ottica'));
    assert.ok(references('hamiltoniana', 'meccanica/04-schroedinger'));
    assert.ok(!references('equazioni-binarie', 'meccanica/04-schroedinger'));
    assert.ok(references('indeterminazione', 'meccanica/05-indeterminazione'));
    assert.ok(!references('fenditure', 'meccanica/05-indeterminazione'));
    assert.ok(references('tunnel', 'meccanica/06-barriera'));
    assert.ok(references('tunnel', 'meccanica/07-buca'));
    for (const id of ['periodo', 'profondita', 'rabi']) assert.ok(!references(id, 'meccanica/07-buca'));
    assert.ok(references('coerente', 'meccanica/08-oscillatore'));
    for (const id of ['periodo', 'modello-bohr']) assert.ok(!references(id, 'meccanica/08-oscillatore'));
    assert.ok(references('spin', 'meccanica/10-spin'));
    assert.ok(!references('gruppo', 'meccanica/10-spin'));
    for (const lesson of ['meccanica/01-stato', 'meccanica/02-onde', 'meccanica/03-ottica'])
      assert.ok(!references('periodo', lesson));
  }
});
test('gli indici distinguono autovalori e codici degeneri, Scott Aaronson e Dana Scott', () => {
  for (const language of LANGUAGES) {
    const { subjects, people } = made[language];
    const lessons = (list, title) => list.find(item => item.title === title).places.map(([name]) => name);
    const code = lessons(subjects, language === 'it' ? 'Codice degenere' : 'Degenerate code');
    assert.ok(code.includes('7/05-codici'));
    assert.ok(!code.includes('meccanica/09-postulati'));
    const scott = lessons(people, 'Scott, Dana');
    assert.ok(scott.includes('0/02-automi'));
    for (const name of ['algebra/12-bit', 'meccanica/09-postulati']) {
      assert.ok(lessons(people, 'Aaronson, Scott').includes(name));
      assert.ok(!scott.includes(name));
    }
  }
});
test('un titolo che contiene un nome sta nell’indice sotto quel nome', () => {
  for (const [title, heading] of [
    ['Algoritmo di Grover', 'Grover, algoritmo di'],
    ['Trasformata di Fourier discreta', 'Fourier, trasformata discreta di'],
    ['Scambio di chiavi di Diffie e Hellman', 'Diffie e Hellman, scambio di chiavi di'],
    ['Classe BQP', 'BQP, classe'],
    ['Teorema di non clonazione', 'Teorema di non clonazione'],
  ])
    assert.equal(inverted(title, 'it'), heading);
  assert.equal(inverted('The class BPP', 'en'), 'BPP, class');
  const titles = order([{ title: 'Zeh' }, { title: 'Ámbito' }, { title: 'Bit' }], 'it').map(one => one.title);
  assert.deepEqual(titles, ['Ámbito', 'Bit', 'Zeh']);
  assert.deepEqual([initial('Ámbito'), plain('L’Entropía')], ['A', "l'entropia"]);
});

test('l’aggiunta di una matrice rimanda soltanto a contesti matematici in entrambe le lingue', () => {
  for (const language of LANGUAGES) {
    const title = language === 'it' ? 'Aggiunta di una matrice' : 'Adjoint of a matrix';
    const { places } = made[language].subjects.find(item => item.title === title);
    const lessons = places.map(([name]) => name);
    for (const name of [
      'algebra/05-applicazioni',
      'algebra/07-autovalori',
      'algebra/08-esponenziale',
      '2/02-porte',
      '2/03-osservabili',
    ])
      assert.ok(lessons.includes(name), name);
    for (const name of [
      '0/02-automi',
      'fisica/06-matrici-onde',
      'fisica/07-indeterminazione',
      'meccanica/02-onde',
    ])
      assert.ok(!lessons.includes(name), name);
  }
});
