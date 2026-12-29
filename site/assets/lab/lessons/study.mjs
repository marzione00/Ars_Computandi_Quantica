// The panels on the left: the path of a module, a lesson, the collection of examples.
import { button, el, markup, svg, symbol } from '../../common/dom.mjs';
import { LANG, both, it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { compile } from '../../circuit/compile.mjs';
import { drawCircuit } from '../../circuit/drawing.mjs';
import { figureNode } from '../../figures/index.mjs';
import { COURSE, MODULES, called } from '../modules.mjs';
import { check } from './check.mjs';
import { colours } from './colours.mjs';
import { explained } from './notes.mjs';
import { readLesson } from './read.mjs';

const CONTENT = new URL(`../../../content/${LANG}/`, import.meta.url);
const GLOSSARY = both('glossario.html', 'glossary.html');
const BIBLIOGRAPHY = both('bibliografia.html', 'bibliography.html');
const SHOWN = 8; // results listed under an example
async function load(path) {
  const answer = await fetch(new URL(path, CONTENT));
  if (!answer.ok) throw Error(it`Il testo non è disponibile.`);
  return answer.text();
}
const external = (href, text) => el('a', { href, target: '_blank', rel: 'noopener' }, text);

/** The program with its comments as text beside the lines they explain. */
const program = text =>
  el(
    'div',
    { class: 'explained' },
    explained(text).map(({ notes, code }) =>
      el(
        'div',
        { class: code.length ? 'line' : 'line whole' },
        notes.length ? el('div', { class: 'note' }, el('p', {}, notes.join(' '))) : null,
        code.length ? el('pre', { tabindex: '0' }, el('code', {}, colours(code.join('\n')))) : null,
      ),
    ),
  );
const bar = p =>
  svg(
    'svg',
    { viewBox: '0 0 100 6', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
    svg('rect', { class: 'exact', width: 100 * p, height: 6 }),
  );
const expectedList = expected =>
  el(
    'ul',
    { class: 'expected', 'aria-label': it`Probabilità dei risultati` },
    expected
      .slice(0, SHOWN)
      .map(([label, p]) => el('li', {}, bar(p), el('code', {}, label), el('span', {}, percent(p)))),
    expected.length > SHOWN ? el('li', {}, '…') : null,
  );

export class Study {
  /**
   * host and examples: the two panels. address(lesson): tells the page what is open. openProgram, openExperiment,
   * openExercise: the rest of the laboratory. text(): the program in the editor.
   */
  constructor(parts) {
    Object.assign(this, parts);
    this.lessons = [];
    this.drawn = 0;
    this.figures = [];
    this.glossary = null;
  }
  async index() {
    try {
      this.lessons = JSON.parse(await load(`lessons/${this.module.id}/indice.json`));
    } catch (error) {
      this.host.replaceChildren(el('p', { class: 'empty' }, error.message));
      return;
    }
    this.path();
  }
  path() {
    const { module, lessons } = this;
    const card = (lesson, i) =>
      button(
        [
          symbol(lesson.simbolo),
          el(
            'span',
            {},
            el('span', { class: 'k' }, it`LEZIONE ${i + 1}`),
            el('span', { class: 'v' }, lesson.titolo),
            el('span', { class: 'w' }, lesson.obiettivo),
          ),
        ],
        () => this.open(lesson.file),
        { class: 'card' },
      );
    this.openExercise(null);
    this.host.replaceChildren(
      el('p', { class: 'eyebrow' }, called(module)),
      el('h2', {}, module.title),
      el('p', {}, module.about),
      el(
        'ol',
        { class: 'lesson-list' },
        lessons.map((lesson, i) => el('li', {}, card(lesson, i))),
      ),
      el(
        'p',
        { class: 'aside' },
        it`Le lezioni si possono consultare singolarmente o seguire nell’ordine proposto. Gli esempi si aprono nell’editor, dove si può eseguire il programma per intero oppure esaminare l’effetto di ciascuna operazione.`,
      ),
      el(
        'p',
        { class: 'aside' },
        el('a', { href: GLOSSARY }, it`Glossario e indici`),
        module.pdf && [
          ' · ',
          external(module.pdf, it`Slide del modulo (PDF)`),
          ' · ',
          external(COURSE, it`Pagina del corso`),
        ],
      ),
    );
    this.host.scrollTop = 0;
  }
  /** Opens a lesson by the name of its file, with or without the extension, at the beginning or at a section. */
  async open(file, focus = true, section = null) {
    const { module, lessons } = this;
    const place = lessons.findIndex(one => one.file === file || one.file === file + '.md');
    if (place < 0) return;
    const lesson = lessons[place];
    this.address(lesson);
    this.openExercise(null);
    this.figures = [];
    let blocks;
    try {
      ({ blocks } = readLesson(await load(`lessons/${module.id}/${lesson.file}`)));
    } catch (error) {
      this.host.replaceChildren(el('p', { class: 'empty' }, error.message));
      return;
    }
    const near = (step, text) => {
      const other = lessons[place + step];
      return other ? button(text, () => this.open(other.file)) : null;
    };
    const back = button(it`← Percorso`, () => {
      this.address(null);
      this.path();
    });
    const number = called(module) + ' · ' + it`Lezione ${place + 1}`;
    this.host.replaceChildren(
      el(
        'nav',
        { class: 'lesson-nav', 'aria-label': it`Lezioni` },
        back,
        near(-1, it`Precedente`),
        near(1, it`Successiva`),
        this.readingButton(),
      ),
      el(
        'header',
        { class: 'lesson-head' },
        el('span', { class: 'stand' }, symbol(lesson.simbolo, 56)),
        el(
          'div',
          {},
          el('p', { class: 'eyebrow' }, number),
          el('h2', { tabindex: '-1' }, lesson.titolo),
          el('p', {}, lesson.obiettivo),
        ),
      ),
      el(
        'div',
        { class: 'prose' },
        blocks.map(block => this.block(block)),
      ),
      this.sources(lesson),
      this.terms(lesson),
      this.onward(place),
    );
    this.host.scrollTop = 0;
    if (focus) this.host.querySelector('h2').focus({ preventScroll: true });
    // The first program of the lesson is ready in the editor.
    const first = blocks.find(one => one.kind === 'example');
    const experiment = blocks.find(one => one.kind === 'experiment');
    if (first) this.openProgram(first.text);
    else if (experiment) await this.openExperiment(experiment.name, false);
    if (section) await this.reach(section);
  }
  /** Goes to a section when the figures before it have taken their place. */
  async reach(section) {
    const title = [...this.host.querySelectorAll('.prose > h3')].find(({ id }) => id === section);
    if (!title) return;
    await Promise.all(this.figures);
    title.tabIndex = -1;
    title.scrollIntoView();
    title.focus({ preventScroll: true });
  }
  /** The entries of the glossary that this lesson defines; without the index the lesson is complete anyway. */
  terms({ file }) {
    const place = el('section', { class: 'sources', hidden: true }, el('h3', {}, it`Termini nel glossario`));
    const name = `${this.module.id}/${file.replace('.md', '')}`;
    const show = text => {
      const defined = JSON.parse(text).terms.filter(({ places }) =>
        places.some(([lesson, , main]) => main && lesson === name),
      );
      const items = defined.map(({ id, title }) =>
        el('li', {}, el('a', { href: `${GLOSSARY}#${id}` }, title)),
      );
      place.append(el('ul', { class: 'terms' }, items));
      place.hidden = !items.length;
    };
    this.glossary ??= load('glossario.json');
    this.glossary.then(show, () => place.remove());
    return place;
  }
  /** The text alone, on the whole width of the page, for the study of a lesson. */
  readingButton() {
    const label = on => (on ? it`Torna al laboratorio` : it`Modalità di lettura`);
    const control = button(label(this.reading()), () => {
      control.textContent = label(this.reading(!this.reading()));
    });
    control.id = 'reading';
    return control;
  }
  onward(place) {
    const next = this.lessons[place + 1];
    if (next)
      return button(it`Lezione successiva: ${next.titolo}`, () => this.open(next.file), { class: 'onward' });
    const later = MODULES[MODULES.indexOf(this.module) + 1];
    if (!later) return '';
    return el(
      'a',
      { class: 'button onward', href: `lab.html?${both('modulo', 'module')}=${later.id}` },
      it`Prosegui con ${called(later)}: ${later.title}`,
    );
  }
  sources({ slide, fonti }) {
    const { module } = this;
    const pages = it`Slide del modulo ${module.number}, da pagina ${slide}`;
    return el(
      'section',
      { class: 'sources' },
      el('h3', {}, it`Fonti`),
      el(
        'ul',
        {},
        slide ? el('li', {}, external(`${module.pdf}#page=${slide}`, pages)) : null,
        fonti.map(one => el('li', {}, one)),
      ),
      el(
        'p',
        {},
        el('a', { href: `${BIBLIOGRAPHY}#parte-${module.id}` }, it`Letture consigliate per questa sezione`),
      ),
    );
  }
  block(block) {
    if (block.kind === 'text') return [...markup(block.text).childNodes];
    if (block.kind === 'title') return el('h3', { id: block.id }, block.text);
    if (block.kind === 'example') return this.example(block);
    if (block.kind === 'exercise') return this.exercise(block);
    if (block.kind === 'question') return this.question(block);
    if (block.kind === 'figure') return this.figure(block);
    const open = () => this.openExperiment(block.name, true);
    return el('p', { class: 'tools' }, button(it`Apri l’esperimento`, open, { class: 'primary' }));
  }
  /** A figure takes its place when its module has arrived; the caption is there at once. */
  figure({ name, text }) {
    const place = el('figure', { class: 'figure waiting' }, el('figcaption', {}, text));
    this.figures.push(
      figureNode(name, text).then(
        node => place.replaceWith(node),
        () => place.classList.remove('waiting'),
      ),
    );
    return place;
  }
  example({ text, expected, view }) {
    const drawing = drawCircuit(compile(text), { compact: true }).node;
    return el(
      'figure',
      { class: 'example' },
      el(
        'div',
        { class: 'strip', tabindex: '0', role: 'region', 'aria-label': it`Circuito ${++this.drawn}` },
        drawing,
      ),
      program(text),
      expected ? expectedList(expected) : null,
      el(
        'div',
        { class: 'tools' },
        button(it`Esegui`, () => this.openProgram(text, { how: 'run' }), { class: 'primary' }),
        button(it`Al rallentatore`, () => this.openProgram(text, { how: 'watch', view })),
      ),
    );
  }
  /** A question to be answered in words, or a problem to be solved on paper, with the answer that is given. */
  question({ title, blocks, answer, worked }) {
    const place = el('div', { class: 'prose', role: 'status' });
    const [open, close] = worked
      ? [it`Mostra lo svolgimento`, it`Nascondi lo svolgimento`]
      : [it`Mostra una risposta commentata`, it`Nascondi la risposta`];
    const show = button(open, () => {
      const hidden = !place.childNodes.length;
      place.replaceChildren(...(hidden ? [markup(answer)] : []));
      show.textContent = hidden ? close : open;
    });
    return el(
      'section',
      { class: 'exercise question' },
      el('p', { class: 'eyebrow' }, worked ? it`Esercizio` : it`Domanda`),
      el('h3', {}, title),
      blocks.map(one => this.block(one)),
      el('div', { class: 'tools' }, show),
      place,
    );
  }
  exercise(exercise) {
    const result = el('div', { class: 'check-result', role: 'status' });
    const hints = el('ol', { class: 'hints' });
    const answer = el('div');
    const verify = () => {
      const { passed, message } = check(this.text(), exercise);
      result.replaceChildren(el('p', { class: passed ? 'passed' : 'failed' }, message));
    };
    const begin = () => {
      if (!this.openProgram(exercise.start, { focus: true })) return;
      this.openExercise({ ...exercise, verify });
      result.replaceChildren();
    };
    const hint = button(it`Suggerimento`, () => {
      hints.append(el('li', {}, [...markup(exercise.hints[hints.children.length]).childNodes]));
      hint.disabled = hints.children.length === exercise.hints.length;
    });
    const solution = button(it`Mostra la soluzione`, () => {
      const hidden = !answer.children.length;
      if (hidden) answer.append(program(exercise.solution));
      else answer.replaceChildren();
      solution.textContent = hidden ? it`Nascondi la soluzione` : it`Mostra la soluzione`;
    });
    return el(
      'section',
      { class: 'exercise' },
      el('p', { class: 'eyebrow' }, it`Esercizio`),
      el('h3', {}, exercise.title),
      exercise.blocks.map(one => this.block(one)),
      hints,
      answer,
      el(
        'div',
        { class: 'tools' },
        button(it`Comincia`, begin, { class: 'primary' }),
        button(it`Verifica`, verify),
        hint,
        solution,
      ),
      result,
    );
  }
  async collection(module) {
    if (this.collected) return;
    this.collected = true;
    let lesson;
    try {
      lesson = readLesson(await load(`examples/${module.id}.md`));
    } catch (error) {
      this.collected = false;
      this.examples.replaceChildren(el('p', { class: 'empty' }, error.message));
      return;
    }
    this.examples.replaceChildren(
      el('p', { class: 'eyebrow' }, called(module)),
      el('h2', {}, it`Esempi`),
      el('p', {}, lesson.obiettivo),
      el(
        'div',
        { class: 'prose' },
        lesson.blocks.map(block => this.block(block)),
      ),
    );
  }
}
