// The slow motion: the commands, the step in progress and the view that shows it.
import { $, button, still } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { amplitudes } from '../views/amplitudes.mjs';
import { bonds } from '../views/bonds.mjs';
import { interference } from '../views/interference.mjs';
import { matrix } from '../views/matrix.mjs';
import { outcomeView } from '../views/outcomes.mjs';
import { spheres } from '../views/spheres.mjs';
import { showView } from './layout.mjs';
import { readProgram, recordAgain, results } from './run.mjs';
import { lab, say, state } from './state.mjs';
import { story } from './story.mjs';

const VIEWS = { amplitudes, interference, spheres, matrix, bonds };
const MOVE = 700; // milliseconds of one movement
const REST = 1500; // pause between two steps, to read the sentence
let frame = 0;
let timer = 0;

const ready = () => Boolean(state.program) || readProgram();
const current = () => (state.at ? state.steps[state.at - 1] : state.begin);
// The results describe the whole program: the steps are followed in another view.
const leaveResults = () => {
  if (state.view === 'results') showView('amplitudes');
};

export function showCommands() {
  const following = state.view !== 'results' && state.view !== 'experiment';
  $('back').disabled = $('first').disabled = !following || !state.at;
  $('step').disabled = following && state.at >= state.steps.length;
  $('watch').textContent = state.watching ? it`Pausa` : it`Al rallentatore`;
}
export function pause() {
  state.watching = false;
  clearTimeout(timer);
  showCommands();
}
export function restart() {
  if (!ready()) return;
  pause();
  state.at = 0;
  leaveResults();
  showStep(false);
}
function move(by) {
  if (!ready()) return;
  pause();
  if (state.view === 'results') state.at = 0;
  const to = Math.max(0, Math.min(state.steps.length, state.at + by));
  const forward = to > state.at;
  state.at = to;
  leaveResults();
  showStep(forward);
}
/** Goes to the operation with that place in the program, as when it is pressed in the drawing. */
export function jump(index) {
  pause();
  state.at = state.steps.findIndex(one => one.index === index) + 1;
  leaveResults();
  showStep(true);
}
export function watch() {
  if (!ready()) return;
  if (state.view === 'results' || state.at >= state.steps.length) state.at = 0;
  leaveResults();
  state.watching = true;
  const next = () => {
    if (!state.watching) return;
    if (state.at >= state.steps.length) {
      pause();
      return;
    }
    state.at++;
    showStep(true);
    timer = setTimeout(next, MOVE + REST);
  };
  showStep(false);
  timer = setTimeout(next, 600);
}
function showResults() {
  state.circuit.mark(null);
  lab.editor.show(null);
  const result = results();
  if (!result) return;
  const change = values => {
    Object.assign(state, values);
    showResults();
  };
  $('panel-results').replaceChildren(outcomeView(result, { shots: state.shots, seed: state.seed, change }));
}
// The sentence of the step; after a measurement, the possibility of following the other outcome.
function tell(step) {
  say(it`Passo ${state.at} di ${state.steps.length}. ` + story(step, state.program));
  if (!step.op || step.op.kind === 'gate' || step.skipped || Math.min(...step.chances) < 1e-9) return;
  const other = 1 - step.outcome;
  const follow = () => {
    state.choices.set(step.index, other);
    recordAgain();
    showStep(true);
  };
  $('status').append(' ', button(it`Segui l’esito ${other}`, follow, { class: 'small' }));
}
function scrollCircuit(x) {
  const strip = $('circuit');
  const near = 90;
  if (x > strip.scrollLeft + near && x < strip.scrollLeft + strip.clientWidth - near) return;
  strip.scrollTo({ left: x - strip.clientWidth / 2, behavior: still() ? 'auto' : 'smooth' });
}
/** Draws the current step in the open view; «moving» shows the passage from the state before it. */
export function showStep(moving) {
  cancelAnimationFrame(frame);
  showCommands();
  if (state.view === 'experiment' || !state.program) return;
  if (state.view === 'results') {
    showResults();
    return;
  }
  const step = current();
  scrollCircuit(state.circuit.mark(step.op ? step.index : -1));
  lab.editor.show(step.op ? step.op.line : null);
  tell(step);
  const { node, update } = VIEWS[state.view](step, state.program);
  $('panel-' + state.view).replaceChildren(node);
  if (!moving || still()) {
    update(1);
    return;
  }
  const from = performance.now();
  const go = now => {
    const share = Math.min(1, Math.max(0, (now - from) / MOVE));
    update(share * share * (3 - 2 * share));
    if (share < 1) frame = requestAnimationFrame(go);
  };
  update(0);
  frame = requestAnimationFrame(go);
}
export function connect() {
  $('step').onclick = () => move(1);
  $('back').onclick = () => move(-1);
  $('first').onclick = restart;
  $('watch').onclick = () => (state.watching ? pause() : watch());
}
