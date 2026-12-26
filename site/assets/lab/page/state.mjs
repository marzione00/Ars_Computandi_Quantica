// What the parts of the laboratory share: the module of the page, the open program, the step in progress.
import { $ } from '../../common/dom.mjs';
import { MODULES } from '../modules.mjs';

/** The parts of the page. Each one is created once, by main.mjs. */
export const lab = {
  /** @type {import('./editor.mjs').Editor} */
  editor: null,
  /** @type {import('../lessons/study.mjs').Study} */
  study: null,
};

/** What the address asks for; the names are in Italian or in English, as in the pages. */
const query = new URLSearchParams(location.search);
export const asked = (italian, english) => query.get(italian) ?? query.get(english);
export const module = MODULES.find(one => one.number === Number(asked('modulo', 'module'))) ?? MODULES[0];

/** What is happening on the page. */
export const state = {
  /** The compiled program, null while the text has an error. */
  program: null,
  /** The drawing of the circuit: { node, mark }. */
  circuit: null,
  /** The exact results of the program, null until it is run. */
  result: null,
  /** One execution, step by step, and the state it starts from. */
  steps: [],
  begin: null,
  /** How many steps have been taken. */
  at: 0,
  /** The open tab: results, amplitudes, interference, spheres, matrix, bonds, experiment. */
  view: 'results',
  /** The steps follow one another by themselves. */
  watching: false,
  /** How the outcomes are drawn: number of repetitions, seed, outcomes chosen by the user. */
  shots: 1000,
  seed: 1,
  choices: new Map(),
  /** The exercise in the editor, with its verify(). */
  exercise: null,
};
export const say = (text, error = false) => {
  $('status').textContent = text;
  $('status').dataset.error = String(error);
};
