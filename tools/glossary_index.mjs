// Writes the indexes of the glossary, glossario.json, from the entries and from the text of the lessons:
//
//     node tools/glossary_index.mjs
//
// The places of a term are found in the Italian lessons with the forms listed in tools/glossary_terms.json: pieces of
// regular expressions, which begin and end with a word. The English index has the same places, with its own names. For
// each lesson the index keeps one section: the one that defines the term, or the one that names it most often.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { readGlossary } from '../site/assets/glossary/read.mjs';
import { readLesson } from '../site/assets/lab/lessons/read.mjs';
import { MODULES, mark } from '../site/assets/lab/modules.mjs';
import { LANGUAGES, indexOf } from './lesson_index.mjs';

const CONTENT = new URL('../site/content/', import.meta.url);
const MOST = 8; // a word that is everywhere leads only to the lessons that name it most often
const read = name => readFileSync(new URL(name, CONTENT), 'utf8');
const TERMS = JSON.parse(readFileSync(new URL('glossary_terms.json', import.meta.url), 'utf8'));

/** The lessons of a language: name, number, title and the text of each section. */
function lessonsIn(language) {
  return MODULES.flatMap(module =>
    indexOf(new URL(`${language}/lessons/${module.id}/`, CONTENT)).map(({ file, titolo }, i) => {
      const sections = [{ id: null, title: null, text: '' }];
      for (const block of readLesson(read(`${language}/lessons/${module.id}/${file}`)).blocks) {
        if (block.kind === 'title')
          sections.push({ id: block.id, title: block.text, text: block.text + '\n' });
        if (block.kind === 'text')
          sections.at(-1).text += block.text.replace(/\$\$[^]*?\$\$|\$[^$]*\$/g, ' ') + '\n';
      }
      return {
        name: `${module.id}/${file.replace('.md', '')}`,
        number: `${mark(module)}.${i + 1}`,
        title: titolo,
        sections,
      };
    }),
  );
}
const LETTER = '[\\p{L}\\p{N}]';
const finder = forms => new RegExp(`(?<!${LETTER})(?:${forms.join('|')})(?!${LETTER})`, 'gu');

/** Where a term is: [lesson, section, 1 if the section defines it], in the order of the lessons. */
function placesOf(forms, lessons, defined = [], excluded = []) {
  const search = finder(forms.flatMap(form => [form, form[0].toUpperCase() + form.slice(1)]));
  const found = [];
  for (const { name, sections } of lessons) {
    const main = defined.find(({ lesson }) => lesson === name);
    // A word can have a different meaning in a particular lesson. Explicit references take precedence.
    if (!main && excluded.includes(name)) continue;
    const counts = sections.map(({ text }) => text.match(search)?.length ?? 0);
    const all = counts.reduce((a, b) => a + b, 0);
    if (!main && !all) continue;
    const section = main ? main.section : sections[counts.indexOf(Math.max(...counts))].id;
    found.push({ all: main ? Infinity : all, place: [name, section, main ? 1 : 0] });
  }
  const kept = new Set(found.toSorted((a, b) => b.all - a.all).slice(0, MOST));
  return found.filter(one => kept.has(one)).map(({ place }) => place);
}
// In the index a title that contains a name stands under it: «Algoritmo di Grover» is «Grover, algoritmo di».
const NAMES = String.raw`\p{Lu}[\p{L}’–-]*(?:(?:, | e )\p{Lu}[\p{L}’–-]*)*`;
const INVERTED = {
  it: new RegExp(`^(?<kind>\\p{Lu}.*?)(?<link> di)? (?<name>${NAMES})(?: (?<rest>\\p{Ll}+))?$`, 'u'),
  en: /^The (?<kind>class) (?<name>.+)$/,
};
export function inverted(title, language) {
  const found = INVERTED[language].exec(title)?.groups;
  if (!found || (language === 'it' && !found.link && !/^(?:Classe|Porta)$/.test(found.kind))) return title;
  const { kind, link = '', name, rest } = found;
  return `${name}, ${kind[0].toLowerCase() + kind.slice(1)}${rest ? ' ' + rest : ''}${link}`;
}
export function glossaryIndex() {
  const [italian] = LANGUAGES;
  const lessons = Object.fromEntries(LANGUAGES.map(language => [language, lessonsIn(language)]));
  const entries = Object.fromEntries(
    LANGUAGES.map(language => [language, readGlossary(read(`${language}/glossario.md`))]),
  );
  const at = (forms, defined) => placesOf(forms, lessons[italian], defined);
  const terms = entries[italian].map(({ id, places }) =>
    placesOf(TERMS.entries[id], lessons[italian], places, TERMS.excludeMatches[id]),
  );
  const subjects = TERMS.subjects.map(({ forms }) => at(forms));
  const people = TERMS.people.map(({ forms }) => at(forms));
  return Object.fromEntries(
    LANGUAGES.map(language => {
      const other = LANGUAGES.find(one => one !== language);
      return [
        language,
        {
          lessons: Object.fromEntries(
            lessons[language].map(({ name, number, title, sections }) => [
              name,
              {
                number,
                title,
                sections: Object.fromEntries(sections.slice(1).map(({ id, title: text }) => [id, text])),
              },
            ]),
          ),
          terms: entries[language].map(({ id, title }, i) => ({
            id,
            title,
            ...(inverted(title, language) !== title && { heading: inverted(title, language) }),
            other: entries[other][i].title,
            places: terms[i],
          })),
          subjects: TERMS.subjects.map((one, i) => ({
            title: inverted(one[language], language),
            places: subjects[i],
          })),
          people: TERMS.people.map((one, i) => ({ title: one[language] ?? one.name, places: people[i] })),
        },
      ];
    }),
  );
}
const rows = list => '[\n' + list.map(item => JSON.stringify(item)).join(',\n') + '\n]';
export const writtenIndex = ({ lessons, ...lists }) =>
  '{\n"lessons": {\n' +
  Object.entries(lessons)
    .map(([name, lesson]) => `${JSON.stringify(name)}: ${JSON.stringify(lesson)}`)
    .join(',\n') +
  '\n},\n' +
  Object.entries(lists)
    .map(([name, list]) => `"${name}": ${rows(list)}`)
    .join(',\n') +
  '\n}\n';

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const made = glossaryIndex();
  for (const language of LANGUAGES)
    writeFileSync(new URL(`${language}/glossario.json`, CONTENT), writtenIndex(made[language]));
  const { terms, subjects, people } = made.it;
  const lost = [...subjects, ...people].filter(({ places }) => !places.length);
  for (const { title } of lost) console.log('Nessuna lezione nomina', title);
  console.log(`${terms.length} voci, ${subjects.length} argomenti, ${people.length} persone`);
  process.exitCode = lost.length ? 1 : 0;
}
