// The page of the glossary: the entries, the analytical index and the index of names, with one search for all three.
import { $, el, tabs } from '../common/dom.mjs';
import { LANG, LOCALE, both, it } from '../common/i18n.mjs';
import { offline } from '../common/offline.mjs';
import { themeButton } from '../common/theme-button.mjs';
import { entryNode, placeLinks } from './entry.mjs';
import { initial, order, plain, readGlossary } from './read.mjs';

const CONTENT = new URL(`../../content/${LANG}/`, import.meta.url);
/** The addresses of the two indexes; every other fragment is an entry. */
const PLACES = { [both('indice', 'index')]: 'subjects', [both('nomi', 'names')]: 'people' };
const load = async name => {
  const answer = await fetch(new URL(name, CONTENT));
  if (!answer.ok) throw Error(it`Il testo non è disponibile.`);
  return answer;
};

/** The three lists: { rows: [{ title, search, places, node }], count }. */
function lists(entries, index) {
  const { lessons, terms, subjects, people } = index;
  const other = new Map(terms.map(term => [term.id, term.other]));
  const titles = new Map(entries.map(({ id, title }) => [id, title]));
  const full = entries.map(entry => ({ ...entry, other: other.get(entry.id) }));
  const line = ({ title, id, places }) =>
    el(
      'li',
      {},
      id ? el('a', { href: '#' + id }, title) : el('span', {}, title),
      placeLinks(places, lessons),
    );
  const row = one => ({ ...one, search: plain(one.title), node: line(one) });
  const named = terms.map(({ id, title, heading, places }) => ({ id, title: heading ?? title, places }));
  const sorted = list => order(list, LOCALE);
  return {
    entries: sorted(
      full.map(entry => ({
        title: entry.title,
        search: plain(`${entry.title} ${entry.other} ${entry.text}`),
        places: entry.places.map(({ lesson }) => [lesson]),
        node: entryNode(entry, { titles, lessons }),
      })),
    ),
    subjects: sorted([...named, ...subjects].map(row)),
    people: sorted(people.map(row)),
  };
}
class Glossary {
  constructor(all) {
    this.lists = all;
    this.tab = 'entries';
    this.choose = tabs($('kinds'), id => {
      this.tab = id;
      $('panel').setAttribute('aria-labelledby', id);
      this.draw();
      // The bar stays at the top while the lists scroll: a new list is read from its beginning.
      const panel = $('panel');
      if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView();
    });
    $('search').addEventListener('input', () => this.draw());
    $('module').addEventListener('change', () => this.draw());
  }
  /** What the search and the module leave of the open list. */
  chosen() {
    const words = plain($('search').value).split(/\s+/).filter(Boolean);
    const module = $('module').value;
    return this.lists[this.tab].filter(
      ({ search, places }) =>
        words.every(word => search.includes(word)) &&
        (!module || places.some(([name]) => name.startsWith(module + '/'))),
    );
  }
  draw() {
    const rows = this.chosen();
    const groups = new Map();
    for (const row of rows) {
      const letter = initial(row.title);
      groups.set(letter, [...(groups.get(letter) ?? []), row]);
    }
    const entries = this.tab === 'entries';
    const letters = [...groups].map(([letter, list]) =>
      el(
        'section',
        { class: entries ? 'letter' : 'letter rows', id: 'lettera-' + letter },
        el('h2', { class: 'initial', tabindex: '-1' }, letter),
        entries
          ? list.map(({ node }) => node)
          : el(
              'ul',
              {},
              list.map(({ node }) => node),
            ),
      ),
    );
    $('panel').replaceChildren(
      ...(letters.length ? letters : [el('p', { class: 'empty' }, it`Nessun risultato.`)]),
    );
    $('panel').dataset.kind = this.tab;
    $('letters').replaceChildren(...[...groups.keys()].map(letter => this.jump(letter)));
    $('count').textContent = rows.length === 1 ? it`1 voce` : it`${rows.length} voci`;
  }
  jump(letter) {
    const go = () => {
      const place = $('lettera-' + letter);
      place.scrollIntoView();
      place.firstChild.focus({ preventScroll: true });
    };
    return el('button', { type: 'button', onclick: go, 'aria-label': it`Lettera ${letter}` }, letter);
  }
  /** Opens what the address asks for: an index, or an entry even if the search had hidden it. */
  open() {
    const asked = location.hash.slice(1);
    const link = $('tongue');
    const twins = { indice: 'index', index: 'indice', nomi: 'names', names: 'nomi' };
    link.href = link.href.split('#')[0] + (asked && '#' + (twins[asked] ?? asked));
    if (Object.hasOwn(PLACES, asked)) {
      this.choose(PLACES[asked]);
      return;
    }
    if (!/^[a-z0-9-]+$/.test(asked)) return;
    if (this.tab !== 'entries' || !$(asked)) {
      $('search').value = '';
      $('module').value = '';
      this.choose('entries');
    }
    $(asked)?.scrollIntoView();
    $(asked)?.focus({ preventScroll: true });
  }
}
function modules() {
  // The names are those of the menu of the page.
  const links = document.querySelectorAll('.modules a');
  $('module').append(
    ...[...links].map(({ textContent, search }) => {
      const [, id] = search.split('=');
      return el('option', { value: id }, /^\d/.test(id) ? `${id} · ${textContent}` : textContent);
    }),
  );
}
async function start() {
  themeButton($('theme'));
  modules();
  try {
    const [text, index] = await Promise.all([
      load('glossario.md').then(answer => answer.text()),
      load('glossario.json').then(answer => answer.json()),
    ]);
    const glossary = new Glossary(lists(readGlossary(text), index));
    glossary.draw();
    glossary.open();
    addEventListener('hashchange', () => glossary.open());
  } catch (error) {
    $('panel').replaceChildren(el('p', { class: 'empty' }, error.message));
  }
  document.documentElement.dataset.ready = 'true';
  await offline();
}
await start();
