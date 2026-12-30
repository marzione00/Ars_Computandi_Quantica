// From the text of the editor to the circuit and to its results.
import { $ } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { compile } from '../../circuit/compile.mjs';
import { circuitSize, drawCircuit } from '../../circuit/drawing.mjs';
import { outcomes, record } from '../../circuit/run.mjs';
import { area, showView } from './layout.mjs';
import { lab, say, state } from './state.mjs';
import { jump, pause, restart, showCommands, showStep, watch } from './steps.mjs';

const explain = error => [error.message, error.hint].filter(Boolean).join(' ');
const own = error => {
  if (error.name !== 'ProgramError') throw error;
  return error;
};
/** One execution, with the seed and the outcomes chosen so far. */
export function recordAgain() {
  const { steps, start } = record(state.program, { seed: state.seed, choices: state.choices });
  state.steps = steps;
  state.begin = { before: start, after: start, op: null };
}
/** Reads the program and draws its circuit. An error is explained and, if asked, marked on its line. */
export function readProgram({ mark = true } = {}) {
  pause();
  state.result = null;
  try {
    state.program = compile(lab.editor.text);
  } catch (error) {
    const { line } = own(error);
    state.program = null;
    say(it`Riga ${line}. ` + explain(error), true);
    if (mark) lab.editor.show(line, 'error');
    showCommands();
    return false;
  }
  state.choices.clear();
  recordAgain();
  state.circuit = drawCircuit(state.program, { onpick: jump });
  $('circuit').replaceChildren(state.circuit.node);
  state.at = state.steps.length;
  return true;
}
/** The results of the program, worked out once. */
export function results() {
  try {
    state.result ??= outcomes(state.program);
  } catch (error) {
    say(explain(own(error)), true);
  }
  return state.result;
}
export function run() {
  clearTimeout(waiting);
  if (!readProgram()) return area('code');
  if (!results()) return showStep(false);
  showView('results');
  const { size, count } = circuitSize(state.program.qubits.length, state.steps.length);
  say(it`Eseguito il programma su ${size} in ${count}. Con «Passo» puoi ripercorrerlo dall’inizio.`);
  area('result');
}
/** Opens a program in the editor: ready at its first step, run at once, or followed in slow motion in a view. */
export function openProgram(text, { how = 'ready', view = null, focus = false } = {}) {
  clearTimeout(waiting);
  lab.editor.text = text;
  if (how === 'run') return run();
  if (!readProgram()) return area('code');
  if (how === 'watch') {
    showView(view ?? 'amplitudes');
    watch();
    area('result');
    return;
  }
  showView('amplitudes');
  restart();
  if (focus) {
    area('code');
    lab.editor.typed.focus({ preventScroll: true });
  }
}
let waiting = 0;
/** After a change of the text the circuit follows it, without stealing the attention from the editor. */
export function edited() {
  clearTimeout(waiting);
  waiting = setTimeout(() => {
    if (!readProgram({ mark: false })) return;
    state.at = 0;
    showStep(false);
    say(
      it`Il circuito mostra le modifiche apportate al programma. Per calcolare i nuovi risultati, seleziona «Esegui».`,
    );
  }, 350);
}
export function connect() {
  $('run').onclick = run;
  $('check').onclick = () => {
    state.exercise.verify();
    area('study');
  };
}
