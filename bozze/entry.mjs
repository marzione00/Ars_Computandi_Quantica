import { $, button, el, symbol } from '/home/claude/acq/site/assets/common/dom.mjs';
import { themeButton } from '/home/claude/acq/site/assets/common/theme-button.mjs';
import { Study } from '/home/claude/acq/site/assets/lab/lessons/study.mjs';
import { readLesson } from '/home/claude/acq/site/assets/lab/lessons/read.mjs';
import { EXPERIMENTS } from '/home/claude/acq/site/assets/lab/experiments/index.mjs';
import { EN, both } from '/home/claude/acq/site/assets/common/i18n.mjs';
import a1 from '/home/claude/acq/bozze/algebra/01-complessi.md';
import a1en from '/home/claude/acq/bozze/en/algebra/01-complessi.md';
import a2 from '/home/claude/acq/bozze/algebra/02-spazi-basi.md';
import a2en from '/home/claude/acq/bozze/en/algebra/02-spazi-basi.md';
import a3 from '/home/claude/acq/bozze/algebra/03-proiezioni.md';
import a3en from '/home/claude/acq/bozze/en/algebra/03-proiezioni.md';
import a4 from '/home/claude/acq/bozze/algebra/04-fourier.md';
import a4en from '/home/claude/acq/bozze/en/algebra/04-fourier.md';
import a5 from '/home/claude/acq/bozze/algebra/05-applicazioni.md';
import a5en from '/home/claude/acq/bozze/en/algebra/05-applicazioni.md';
import a6 from '/home/claude/acq/bozze/algebra/06-funzioni.md';
import a6en from '/home/claude/acq/bozze/en/algebra/06-funzioni.md';
import a7 from '/home/claude/acq/bozze/algebra/07-autovalori.md';
import a7en from '/home/claude/acq/bozze/en/algebra/07-autovalori.md';
import a8 from '/home/claude/acq/bozze/algebra/08-esponenziale.md';
import a8en from '/home/claude/acq/bozze/en/algebra/08-esponenziale.md';
import a9 from '/home/claude/acq/bozze/algebra/09-tensori.md';
import a9en from '/home/claude/acq/bozze/en/algebra/09-tensori.md';
import a10 from '/home/claude/acq/bozze/algebra/10-densita.md';
import a10en from '/home/claude/acq/bozze/en/algebra/10-densita.md';
import a11 from '/home/claude/acq/bozze/algebra/11-gruppi.md';
import a11en from '/home/claude/acq/bozze/en/algebra/11-gruppi.md';
import a12 from '/home/claude/acq/bozze/algebra/12-bit.md';
import a12en from '/home/claude/acq/bozze/en/algebra/12-bit.md';
import m1 from '/home/claude/acq/bozze/meccanica/01-stato.md';
import m1en from '/home/claude/acq/bozze/en/meccanica/01-stato.md';
import m2 from '/home/claude/acq/bozze/meccanica/02-onde.md';
import m2en from '/home/claude/acq/bozze/en/meccanica/02-onde.md';
import m3 from '/home/claude/acq/bozze/meccanica/03-ottica.md';
import m3en from '/home/claude/acq/bozze/en/meccanica/03-ottica.md';
import m4 from '/home/claude/acq/bozze/meccanica/04-schroedinger.md';
import m4en from '/home/claude/acq/bozze/en/meccanica/04-schroedinger.md';
import m5 from '/home/claude/acq/bozze/meccanica/05-indeterminazione.md';
import m5en from '/home/claude/acq/bozze/en/meccanica/05-indeterminazione.md';
import m6 from '/home/claude/acq/bozze/meccanica/06-barriera.md';
import m6en from '/home/claude/acq/bozze/en/meccanica/06-barriera.md';
import m7 from '/home/claude/acq/bozze/meccanica/07-buca.md';
import m7en from '/home/claude/acq/bozze/en/meccanica/07-buca.md';
import m8 from '/home/claude/acq/bozze/meccanica/08-oscillatore.md';
import m8en from '/home/claude/acq/bozze/en/meccanica/08-oscillatore.md';
import m9 from '/home/claude/acq/bozze/meccanica/09-postulati.md';
import m9en from '/home/claude/acq/bozze/en/meccanica/09-postulati.md';
import m10 from '/home/claude/acq/bozze/meccanica/10-spin.md';
import m10en from '/home/claude/acq/bozze/en/meccanica/10-spin.md';
const LESSONS = Object.fromEntries(
  [
    ['a1', both(a1, a1en)],
    ['a2', both(a2, a2en)],
    ['a3', both(a3, a3en)],
    ['a4', both(a4, a4en)],
    ['a5', both(a5, a5en)],
    ['a6', both(a6, a6en)],
    ['a7', both(a7, a7en)],
    ['a8', both(a8, a8en)],
    ['a9', both(a9, a9en)],
    ['a10', both(a10, a10en)],
    ['a11', both(a11, a11en)],
    ['a12', both(a12, a12en)],
    ['m1', both(m1, m1en)],
    ['m2', both(m2, m2en)],
    ['m3', both(m3, m3en)],
    ['m4', both(m4, m4en)],
    ['m5', both(m5, m5en)],
    ['m6', both(m6, m6en)],
    ['m7', both(m7, m7en)],
    ['m8', both(m8, m8en)],
    ['m9', both(m9, m9en)],
    ['m10', both(m10, m10en)],
  ].map(([key, text]) => [
    key,
    [
      `${key[0] === 'a' ? 'Algebra' : both('Meccanica', 'Mechanics')} · ${both('Lezione', 'Lesson')} ${key.slice(1)}`,
      text,
    ],
  ]),
);
const asked = () => location.hash.slice(1).replace(/^en-/, '');
const wanted = () => (Object.hasOwn(LESSONS, asked()) ? asked() : 'a1');
let shown = null;
class Draft extends Study {
  block(block) {
    if (block.kind !== 'experiment') return super.block(block);
    const host = el('div', { class: 'experiment' });
    const head = el('h3', {}, '');
    EXPERIMENTS[block.name]().then(module => {
      head.textContent = module.title;
      module.mount(host);
    });
    return el(
      'section',
      { class: 'trial' },
      el('p', { class: 'eyebrow' }, both('Esperimento', 'Experiment')),
      head,
      host,
    );
  }
}
function open(name, focus) {
  shown = name;
  const [place, text] = LESSONS[name];
  const lesson = readLesson(text.trimStart());
  const study = new Draft({ module: { number: null, name: '' } });
  {
    const mark = symbol(lesson.simbolo, 56);
    mark.firstChild.setAttribute('href', '#' + lesson.simbolo);
    $('stand').replaceChildren(mark);
  }
  $('place').textContent = place;
  $('title').textContent = lesson.titolo;
  $('aim').textContent = lesson.obiettivo;
  $('lesson').replaceChildren(...lesson.blocks.map(block => study.block(block)).flat(Infinity));
  $('sources').replaceChildren(...lesson.fonti.split(' | ').map(one => el('li', {}, one)));
  $('contents').replaceChildren(
    ...lesson.blocks
      .filter(({ kind }) => kind === 'title')
      .map(({ id, text: t }) =>
        button(t, () => document.getElementById(id).scrollIntoView(), { class: 'link' }),
      ),
  );
  $('choice').replaceChildren(
    ...Object.entries(LESSONS).map(([key, [where, t]]) =>
      button(
        [el('span', { class: 'eyebrow' }, where), el('strong', {}, readLesson(t.trimStart()).titolo)],
        () => open(key, true),
        { 'aria-pressed': String(key === name) },
      ),
    ),
  );
  for (const use of document.querySelectorAll('use'))
    use.setAttribute('href', use.getAttribute('href').replace(/^.*#/, '#'));
  if (focus) {
    scrollTo(0, 0);
    $('title').focus({ preventScroll: true });
  }
}
open(globalThis.keep ?? wanted(), false);
globalThis.keep = null;
const run = (globalThis.run = {});
addEventListener('hashchange', () => globalThis.run === run && open(wanted(), true));
for (const id of ['theme', 'language']) $(id).replaceWith($(id).cloneNode(true));
themeButton($('theme'));
$('draft').textContent = both(
  'Lezioni in bozza, in attesa di approvazione. Non fanno ancora parte del sito.',
  'Draft lessons, awaiting approval. They are not yet part of the site.',
);
$('from').textContent = both('Fonti', 'Sources');
$('choice').setAttribute('aria-label', both('Lezioni in bozza', 'Draft lessons'));
$('contents').setAttribute('aria-label', both('In questa lezione', 'In this lesson'));
$('language').textContent = both('English', 'Italiano');
$('language').lang = both('en', 'it');
$('language').addEventListener('click', () => {
  globalThis.keep = shown;
  globalThis.start(EN ? 'it' : 'en');
});
