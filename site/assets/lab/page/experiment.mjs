// The tab of the experiments: opens one by its name and stops the one before.
import { $, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { EXPERIMENTS } from '../experiments/index.mjs';
import { area, showView } from './layout.mjs';
import { say } from './state.mjs';

let stop = null;
/** «move» brings its part of the page into view, on a narrow screen. */
export async function openExperiment(name, move = true) {
  if (!Object.hasOwn(EXPERIMENTS, name)) return;
  const { title, mount } = await EXPERIMENTS[name]();
  stop?.();
  const place = el('div', { class: 'experiment' });
  $('panel-experiment').replaceChildren(el('h2', {}, title), place);
  $('view-experiment').hidden = false;
  showView('experiment');
  say(it`Esperimento: ` + title);
  stop = mount(place) ?? null;
  if (move) area('result');
}
