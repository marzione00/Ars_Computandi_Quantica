// The page of the laboratory. It connects the parts and opens the place that the address asks for.
import { $, el } from '../../common/dom.mjs';
import { both, it } from '../../common/i18n.mjs';
import { offline } from '../../common/offline.mjs';
import { admitted } from '../../common/portal.mjs';
import { themeButton } from '../../common/theme-button.mjs';
import { Study } from '../lessons/study.mjs';
import { MODULES, SECTIONS } from '../modules.mjs';
import { Editor } from './editor.mjs';
import { openExperiment } from './experiment.mjs';
import { showGuide } from './guide.mjs';
import { area, connect as connectLayout, reading, showPanel } from './layout.mjs';
import { connect as connectRun, edited, openProgram, run } from './run.mjs';
import { connect as connectSharing, sharedProgram } from './sharing.mjs';
import { asked, lab, module, state } from './state.mjs';
import { connect as connectSteps } from './steps.mjs';

const BLANK = it`// Il circuito prepara una coppia di Bell e misura entrambi i qubit.\n\n// I due qubit si trovano inizialmente nello stato |00⟩.\nqubit[2] q;\n// Il registro classico conserva gli esiti delle misure.\nbit[2] c;\n\n// H prepara q[1] in una sovrapposizione con ampiezze uguali.\nh q[1];\n// La CNOT inverte q[0] nella sola componente in cui q[1] vale 1.\ncx q[1], q[0];\n// Gli esiti 00 e 11 hanno entrambi probabilità 1/2.\nc = measure q;\n`;

function header() {
  $('title').textContent = module.title;
  document.title = module.title + ' · Ars Computandi Quantica';
  const link = one =>
    el(
      'a',
      {
        href: `lab.html?${both('modulo', 'module')}=${one.id}`,
        'aria-current': one === module && 'page',
      },
      one.name,
    );
  const menu = $('modules');
  const group = ({ name, ids }) =>
    el(
      'div',
      { class: 'group', role: 'group', 'aria-label': name },
      el('span', { 'aria-hidden': 'true' }, name),
      MODULES.filter(({ id }) => ids.includes(id)).map(link),
    );
  menu.append(...SECTIONS.map(group));
  // On a narrow screen the menu scrolls: the open module goes to its centre.
  const open = menu.querySelector('[aria-current]');
  const [frame, name] = [menu.getBoundingClientRect(), open.getBoundingClientRect()];
  menu.scrollLeft += name.left - frame.left - (frame.width - name.width) / 2;
  themeButton($('theme'));
}
/** The address follows the open lesson, and so does the link to the same page in the other language. */
function address(lesson) {
  const next = new URLSearchParams({ [both('modulo', 'module')]: module.id });
  if (lesson) next.set(both('lezione', 'lesson'), lesson.file.replace('.md', ''));
  history.replaceState(null, '', '?' + next);
  otherLanguage();
}
function otherLanguage() {
  const link = $('tongue');
  link.href = link.href.split('?')[0] + location.search;
}
function discardEdits() {
  return (
    !lab.editor.changed ||
    window.confirm(
      it`Se prosegui, perderai le modifiche al programma. Per conservarle, annulla questa operazione e scarica il file.`,
    )
  );
}
function createParts() {
  lab.editor = new Editor($('editor-host'), { change: edited, run });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (
      !link ||
      link.target ||
      link.hasAttribute('download') ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (!discardEdits()) event.preventDefault();
  });
  lab.study = new Study({
    host: $('panel-path'),
    examples: $('panel-examples'),
    module,
    address,
    reading,
    // A program that is run, or an exercise that begins, needs the laboratory next to the text.
    openProgram: (text, options) => {
      // Reading another lesson need not discard the current work.
      if (!options && lab.editor.changed) return false;
      if (!discardEdits()) return false;
      if (options) reading(false);
      openProgram(text, options);
      return true;
    },
    openExperiment: (name, move) => {
      if (move) reading(false);
      return openExperiment(name, move);
    },
    text: () => lab.editor.text,
    openExercise: exercise => {
      state.exercise = exercise;
      $('check').hidden = !exercise;
    },
  });
}
async function openPlace() {
  const lesson = asked('lezione', 'lesson');
  const section = asked('sezione', 'section');
  await lab.study.index();
  openProgram(sharedProgram() || BLANK);
  if (lesson && !location.hash) await lab.study.open(lesson, false, asked('paragrafo', 'part'));
  if (section === 'esempi') showPanel('examples');
  if (section === 'guida') showPanel('guide');
  const experiment = asked('esperimento', 'experiment');
  if (experiment) await openExperiment(experiment);
}
async function start() {
  header();
  for (const connect of [connectLayout, connectRun, connectSteps, connectSharing]) connect();
  createParts();
  otherLanguage();
  showPanel('path');
  const insert = text => {
    lab.editor.insert(text);
    area('code');
  };
  await Promise.all([showGuide($('panel-guide'), insert), openPlace()]);
  document.documentElement.dataset.ready = 'true';
  await offline();
}

if (!(await admitted())) {
  document.body.replaceChildren(it`Apri il laboratorio in una scheda separata.`);
  throw Error(it`Questa pagina non consente di avviare il laboratorio al suo interno.`);
}
await start();
