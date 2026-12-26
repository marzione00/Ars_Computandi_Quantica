// Controls shared by the experiments.
import { button, el } from '../../common/dom.mjs';

export function slider({ label, min, max, step, value, show, change }) {
  const out = el('output', {}, show(value));
  const field = el('input', { type: 'range', min, max, step, value });
  field.oninput = () => {
    out.textContent = show(Number(field.value));
    change(Number(field.value));
  };
  return el('label', { class: 'slider' }, el('span', {}, label), field, out);
}
export function options(label, list, value, change) {
  const group = el('div', { class: 'options', role: 'group', 'aria-label': label });
  const draw = chosen =>
    group.replaceChildren(
      ...list.map(([key, text]) =>
        button(
          text,
          () => {
            draw(key);
            change(key);
            group.querySelector('[aria-pressed=true]').focus();
          },
          { 'aria-pressed': String(key === chosen) },
        ),
      ),
    );
  draw(value);
  return group;
}
export const figures = list =>
  el(
    'dl',
    { class: 'figures' },
    list.map(([name, value, kind]) =>
      el('div', { class: kind ?? '' }, el('dt', {}, name), el('dd', {}, value)),
    ),
  );
/** The line of a drawing through a list of points. */
export const trace = points =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
