// An entry of the glossary: the definition, the lessons that treat it, and the picture of the concept.
import { el, markup } from '../common/dom.mjs';
import { both, it } from '../common/i18n.mjs';
import { compile } from '../circuit/compile.mjs';
import { drawCircuit } from '../circuit/drawing.mjs';
import { figureNode } from '../figures/index.mjs';

const EARLY = '600px'; // a picture is prepared this far before it enters the window

/** The address of a lesson in the laboratory, at one of its sections. */
function address(name, section) {
  const [module, lesson] = name.split('/');
  const query = new URLSearchParams({
    [both('modulo', 'module')]: module,
    [both('lezione', 'lesson')]: lesson,
  });
  if (section) query.set(both('paragrafo', 'part'), section);
  return 'lab.html?' + query;
}
/** The links to the places of a term: the number of the lesson, in bold where the term is defined. */
export const placeLinks = (places, lessons) =>
  el(
    'span',
    { class: 'places' },
    places.map(([name, section, main]) => {
      const { number, title, sections } = lessons[name];
      const label = `${number}, ${section ? sections[section] : title}`;
      return el('a', { href: address(name, section), class: main && 'main', title: label }, number);
    }),
  );

function circuit({ program, caption, places }) {
  const [module] = places[0].lesson.split('/');
  const open = `lab.html?${both('modulo', 'module')}=${module}#${encodeURIComponent(program)}`;
  return el(
    'figure',
    { class: 'figure drawn' },
    el('div', { class: 'stage', tabindex: '0' }, drawCircuit(compile(program), { compact: true }).node),
    el('div', { class: 'tools' }, el('a', { class: 'button', href: open }, it`Esegui nel laboratorio`)),
    el('figcaption', {}, caption),
  );
}
const watcher = new IntersectionObserver(
  seen => {
    for (const { target, isIntersecting } of seen) {
      if (!isIntersecting) continue;
      watcher.unobserve(target);
      waiting.get(target)();
    }
  },
  { rootMargin: EARLY },
);
const waiting = new WeakMap();

/** The picture is made when the reader comes near it; the caption is there at once. */
function picture(entry) {
  const place = el('figure', { class: 'figure waiting' }, el('figcaption', {}, entry.caption));
  waiting.set(place, async () => {
    try {
      const { figure, caption, moment } = entry;
      const node = figure ? await figureNode(figure, caption, moment) : circuit(entry);
      place.replaceWith(node);
      // On a phone the drawing is wider than its frame: it opens at its middle.
      const stage = node.querySelector('.stage');
      if (figure) stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    } catch {
      place.classList.remove('waiting');
    }
  });
  watcher.observe(place);
  return place;
}
/** titles: the name of every entry, by id. other: the name in the other language. */
export function entryNode(entry, { titles, lessons }) {
  const { id, title, text, near } = entry;
  const places = entry.places.map(({ lesson, section }) => [lesson, section, 0]);
  return el(
    'article',
    { class: 'entry', id, tabindex: '-1' },
    el(
      'div',
      { class: 'words' },
      el('h2', {}, el('a', { href: '#' + id }, title)),
      el('p', { class: 'other', lang: both('en', 'it') }, entry.other),
      el('div', { class: 'definition' }, markup(text)),
      el(
        'dl',
        {},
        el('dt', {}, it`Lezioni`),
        el(
          'dd',
          {},
          el(
            'ul',
            {},
            places.map(([name, section]) => {
              const { number, title: whole, sections } = lessons[name];
              const words = section ? sections[section] : whole;
              return el('li', {}, el('a', { href: address(name, section) }, `${number} ${words}`));
            }),
          ),
        ),
        el('dt', {}, it`Vedi anche`),
        el(
          'dd',
          {},
          el(
            'ul',
            {},
            near.map(one => el('li', {}, el('a', { href: '#' + one }, titles.get(one)))),
          ),
        ),
      ),
    ),
    picture(entry),
  );
}
