// The comments of the programs: every program of a lesson or of an example says what it does and explains each of its
// instructions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { readGlossary } from '../../site/assets/glossary/read.mjs';
import { explained, fit, rows } from '../../site/assets/lab/lessons/notes.mjs';

const PROGRAM =
  '// Prepara due qubit.\n// Poi li legge.\n\n// Il primo.\nqubit a;\nqubit b; // il secondo\n// Legge\n// entrambi.\nmeasure a;\n';

test('un commento riguarda il codice che lo segue, fino al successivo', () => {
  const parts = explained(PROGRAM);
  assert.deepEqual(
    parts.map(({ notes }) => notes),
    [['Prepara due qubit.', 'Poi li legge.'], ['Il primo.'], ['Legge', 'entrambi.']],
  );
  assert.deepEqual(
    parts.map(({ code }) => code),
    [[], ['qubit a;', 'qubit b; // il secondo'], ['measure a;']],
  );
});
test('i commenti lunghi seguono la larghezza dell’editor e il codice non cambia', () => {
  const long =
    '  // Una spiegazione abbastanza lunga da non stare in una riga sola dello schermo di un telefono.\n  cp(pi/2) q[0], q[1]; // resta qui anche se questa riga è più lunga della misura richiesta\n';
  const lines = fit(long, 40).split('\n');
  assert.ok(lines.slice(0, -2).every(line => line.length <= 40 && line.startsWith('  // ')));
  assert.equal(lines.at(-2), long.split('\n')[1]);
  assert.equal(fit(long, 400), long);
  assert.equal(explained(fit(long, 40))[0].notes.join(' '), explained(long)[0].notes[0]);
});

/** The instructions without a comment above them; a line that only closes a block needs none. */
export function unexplained(code) {
  const all = rows(code);
  return all
    .filter(
      ({ text, note }, i) => note === null && !/^[\s}]*$/.test(text) && (all[i - 1]?.note ?? null) === null,
    )
    .map(({ text }) => text.trim());
}
// OpenQASM pairs the qubits with the bits in the order in which the two are written: a list that goes down would turn
// the digits of a register round.
test('le misure conservano l’ordine delle cifre', () => {
  for (const name of readdirSync(new URL('content/', SITE), { recursive: true }))
    if (name.endsWith('.md'))
      for (const [text, list] of read('content/' + name).matchAll(/\[\{([\d, ]+)\}\] = measure/g)) {
        const places = list.split(',').map(Number);
        assert.deepEqual(
          places,
          places.toSorted((a, b) => a - b),
          `${name}: ${text}`,
        );
      }
});
for (const language of ['it', 'en'])
  test(`${language}: ogni programma è spiegato, nell’insieme e riga per riga`, () => {
    const programs = readGlossary(read(`content/${language}/glossario.md`))
      .filter(({ program }) => program)
      .map(({ id, program }) => [`glossario#${id}`, program.trimEnd()]);
    for (const folder of ['lessons', 'examples']) {
      const place = `content/${language}/${folder}/`;
      for (const file of readdirSync(new URL(place, SITE), { recursive: true }).filter(name =>
        name.endsWith('.md'),
      ))
        for (const [, code] of read(place + file).matchAll(/^```esempio[^\n]*\n([^]*?)\n```$/gm))
          programs.push([`${place}${file}: ${code.split('\n')[0]}`, code]);
    }
    for (const [where, code] of programs) {
      const parts = explained(code);
      assert.ok(
        parts[0].notes.length && !parts[0].code.length,
        where + ': manca la spiegazione del programma',
      );
      assert.deepEqual(unexplained(code), [], where);
      for (const { notes } of parts)
        assert.ok(notes.join(' ').length <= 320, where + ': un commento è troppo lungo');
    }
    assert.ok(programs.length >= 72, `${programs.length} programmi`);
  });
