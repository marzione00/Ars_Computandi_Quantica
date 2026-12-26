import { $, button, el, symbol } from '/home/claude/acq/site/assets/common/dom.mjs';
import { themeButton } from '/home/claude/acq/site/assets/common/theme-button.mjs';
import { Study } from '/home/claude/acq/site/assets/lab/lessons/study.mjs';
import { readLesson } from '/home/claude/acq/site/assets/lab/lessons/read.mjs';
import { EXPERIMENTS } from '/home/claude/acq/site/assets/lab/experiments/index.mjs';
import a1 from '/home/claude/acq/bozze/algebra/01-complessi.md';
import a2 from '/home/claude/acq/bozze/algebra/02-spazi-basi.md';
import a3 from '/home/claude/acq/bozze/algebra/03-proiezioni.md';
import a4 from '/home/claude/acq/bozze/algebra/04-fourier.md';
import a5 from '/home/claude/acq/bozze/algebra/05-applicazioni.md';
import a6 from '/home/claude/acq/bozze/algebra/06-funzioni.md';
import a7 from '/home/claude/acq/bozze/algebra/07-autovalori.md';
import a8 from '/home/claude/acq/bozze/algebra/08-esponenziale.md';
import a9 from '/home/claude/acq/bozze/algebra/09-tensori.md';
import a10 from '/home/claude/acq/bozze/algebra/10-densita.md';
import a11 from '/home/claude/acq/bozze/algebra/11-gruppi.md';
import a12 from '/home/claude/acq/bozze/algebra/12-bit.md';
import m1 from '/home/claude/acq/bozze/meccanica/01-stato.md';
import m2 from '/home/claude/acq/bozze/meccanica/02-onde.md';
import m3 from '/home/claude/acq/bozze/meccanica/03-ottica.md';
import m4 from '/home/claude/acq/bozze/meccanica/04-schroedinger.md';
import m5 from '/home/claude/acq/bozze/meccanica/05-indeterminazione.md';
import m6 from '/home/claude/acq/bozze/meccanica/06-barriera.md';
import m7 from '/home/claude/acq/bozze/meccanica/07-buca.md';
import m8 from '/home/claude/acq/bozze/meccanica/08-oscillatore.md';
import m9 from '/home/claude/acq/bozze/meccanica/09-postulati.md';
import m10 from '/home/claude/acq/bozze/meccanica/10-spin.md';
const LESSONS = Object.fromEntries(
  Object.entries({
    a1,
    a2,
    a3,
    a4,
    a5,
    a6,
    a7,
    a8,
    a9,
    a10,
    a11,
    a12,
    m1,
    m2,
    m3,
    m4,
    m5,
    m6,
    m7,
    m8,
    m9,
    m10,
  }).map(([key, text]) => [
    key,
    [`${key[0] === 'a' ? 'Algebra' : 'Meccanica'} · Lezione ${key.slice(1)}`, text],
  ]),
);
const wanted = () => (Object.hasOwn(LESSONS, location.hash.slice(1)) ? location.hash.slice(1) : 'a1');
class Draft extends Study {
  block(block) {
    if (block.kind !== 'experiment') return super.block(block);
    const host = el('div', { class: 'experiment' });
    const head = el('h3', {}, '');
    EXPERIMENTS[block.name]().then(module => {
      head.textContent = module.title;
      module.mount(host);
    });
    return el('section', { class: 'trial' }, el('p', { class: 'eyebrow' }, 'Esperimento'), head, host);
  }
}
function open(name, focus) {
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
open(wanted(), false);
addEventListener('hashchange', () => open(wanted(), true));
themeButton($('theme'));
