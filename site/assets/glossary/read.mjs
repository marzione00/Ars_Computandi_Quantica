// The text of the glossary: content/<language>/glossario.md. An entry is
//
//     ## Title {#id}
//     rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione     the sections of the lessons that define the term
//     vedi: sfera | misura                                other entries
//
// then the text and one block, either the figure or the circuit that shows the concept:
//
//     ```figura nome=bit momento=1        ```circuito
//     Caption                             program, a line of three dashes, caption
//     ```                                 ```
const ENTRY =
  /^## (?<title>.+) \{#(?<id>[a-z0-9-]+)\}\nrinvii: (?<places>.+)\nvedi: (?<near>.+)\n\n(?<text>[^]+?)\n\n```(?<kind>figura|circuito)(?<given>.*)\n(?<body>[^]+?)\n```\s*$/;

/** A place of the lessons: 1/02-qubit#ampiezze, where the section may be missing. */
function place(address) {
  const [lesson, section = null] = address.split('#');
  return { lesson, section };
}
function drawing({ kind, given, body }) {
  if (kind === 'figura') {
    const [, name, moment] = /nome=(\w+)(?: momento=(\d+))?/.exec(given);
    return { figure: name, moment: Number(moment ?? 1) - 1, caption: body };
  }
  const [program, caption] = body.split('\n---\n');
  return { program: program + '\n', caption };
}
export const readGlossary = source =>
  source
    .split(/^(?=## )/m)
    .filter(part => part.trim())
    .map(part => {
      const found = ENTRY.exec(part)?.groups;
      if (!found) throw Error('Voce non valida: ' + part.split('\n')[0]);
      const { id, title, text } = found;
      return {
        id,
        title,
        text,
        places: found.places.split(' | ').map(place),
        near: found.near.split(' | '),
        ...drawing(found),
      };
    });

/** A text without accents and capital letters, for the search. */
export const plain = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('’', "'");
/** The letter under which a title stands. */
export const initial = title => /\p{L}/u.exec(title.normalize('NFD'))[0].toUpperCase();
export const order = (list, locale) =>
  [...list].sort((a, b) => a.title.localeCompare(b.title, locale, { ignorePunctuation: true }));
