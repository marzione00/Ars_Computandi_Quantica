import { $, button, el, symbol } from '/home/claude/acq/site/assets/common/dom.mjs';
import { themeButton } from '/home/claude/acq/site/assets/common/theme-button.mjs';
import { Study } from '/home/claude/acq/site/assets/lab/lessons/study.mjs';
import { readLesson } from '/home/claude/acq/site/assets/lab/lessons/read.mjs';
import { EXPERIMENTS } from '/home/claude/acq/site/assets/lab/experiments/index.mjs';
import algebra from '/home/claude/acq/bozze/algebra/07-autovalori.md';
import mechanics from '/home/claude/acq/bozze/meccanica/07-buca.md';
const LESSONS = { algebra: ['Algebra · Lezione 7', algebra], meccanica: ['Meccanica · Lezione 7', mechanics] };
class Draft extends Study {
  block(block) {
    if (block.kind !== 'experiment') return super.block(block);
    const host = el('div', { class: 'experiment' });
    const head = el('h3', {}, '');
    EXPERIMENTS[block.name]().then(module => { head.textContent = module.title; module.mount(host); });
    return el('section', { class: 'trial' }, el('p', { class: 'eyebrow' }, 'Esperimento'), head, host);
  }
}
function open(name, focus) {
  const [place, text] = LESSONS[name];
  const lesson = readLesson(text.trimStart());
  const study = new Draft({ module: { number: null, name: '' } });
  { const mark = symbol(lesson.simbolo, 56); mark.firstChild.setAttribute('href', '#' + lesson.simbolo); $('stand').replaceChildren(mark); }
  $('place').textContent = place;
  $('title').textContent = lesson.titolo;
  $('aim').textContent = lesson.obiettivo;
  $('lesson').replaceChildren(...lesson.blocks.map(block => study.block(block)).flat(Infinity));
  $('sources').replaceChildren(...lesson.fonti.split(' | ').map(one => el('li', {}, one)));
  $('contents').replaceChildren(...lesson.blocks.filter(({ kind }) => kind === 'title').map(({ id, text: t }) => button(t, () => document.getElementById(id).scrollIntoView(), { class: 'link' })));
  $('choice').replaceChildren(...Object.entries(LESSONS).map(([key, [where, t]]) => button([el('span', { class: 'eyebrow' }, where), el('strong', {}, readLesson(t.trimStart()).titolo)], () => open(key, true), { 'aria-pressed': String(key === name) })));
  if (focus) { scrollTo(0, 0); $('title').focus({ preventScroll: true }); }
}
open(location.hash === '#meccanica' ? 'meccanica' : 'algebra', false);
for (const use of document.querySelectorAll('use')) use.setAttribute('href', use.getAttribute('href').replace(/^.*#/, '#'));
themeButton($('theme'));
