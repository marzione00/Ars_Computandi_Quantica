// A linear system on bits in which some of the known terms are wrong: elimination against exhaustive search.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { parity } from '../../figures/algebra/bits.mjs';
import { figures, slider } from './controls.mjs';

const [N, M] = [10, 40]; // unknowns, equations
const CELL = 20;

/** The solution of the first equations that are independent, each written as { row, term }; null if they are too few. */
export function solved(equations, n) {
  const chosen = []; // each row has a leading bit that no other one has
  for (const { row, term } of equations) {
    let [left, right] = [row, term];
    for (const one of chosen) if (left & one.lead) [left, right] = [left ^ one.row, right ^ one.term];
    if (!left) continue;
    const lead = 1 << (31 - Math.clz32(left));
    for (const one of chosen) if (one.row & lead) [one.row, one.term] = [one.row ^ left, one.term ^ right];
    chosen.push({ row: left, term: right, lead });
    if (chosen.length === n) return chosen.reduce((sum, one) => (one.term ? sum | one.lead : sum), 0);
  }
  return null;
}
/** The candidate that violates the smallest number of equations, with that number. */
export function closest(equations, n) {
  let best = { value: 0, missed: Infinity };
  for (let value = 0; value < 2 ** n; value++) {
    const missed = equations.filter(({ row, term }) => parity(row, value) !== term).length;
    if (missed < best.missed) best = { value, missed };
  }
  return best;
}
const weight = value => [...value.toString(2)].filter(bit => bit === '1').length;

export const title = it`Sistemi lineari binari in presenza di errori`;
export function mount(host) {
  let share = 0.05;
  let [secret, rows] = [0, []];
  const grid = svg('g');
  const numbers = el('div');
  const draw = () => {
    const equations = rows.map(({ row, luck }) => {
      const wrong = luck < share;
      return { row, wrong, term: parity(row, secret) ^ Number(wrong) };
    });
    const cell = (i, j, name) =>
      svg('rect', { class: name, x: i * CELL + 1, y: j * CELL + 1, width: CELL - 2, height: CELL - 2 });
    grid.replaceChildren(
      ...equations.flatMap(({ row, wrong, term }, i) => [
        ...Array.from({ length: N }, (_, j) => ((row >> (N - 1 - j)) & 1 ? cell(i, j, 'point') : null)),
        cell(i, N + 0.5, wrong ? 'point wrong' : term ? 'point term' : 'point none'),
      ]),
    );
    const straight = solved(equations, N);
    const best = closest(equations, N);
    const told = value =>
      value === null
        ? '–'
        : value === secret
          ? it`esatta`
          : it`${number(weight(value ^ secret), 0)} incognite errate`;
    numbers.replaceChildren(
      figures([
        [it`Equazioni errate`, number(equations.filter(({ wrong }) => wrong).length, 0)],
        [it`Probabilità di dieci equazioni esatte`, percent((1 - share) ** N)],
        [it`Eliminazione`, told(straight), straight === secret ? 'cool' : 'hot'],
        [it`Ricerca fra ${2 ** N} possibilità`, told(best.value), best.value === secret ? 'cool' : 'hot'],
      ]),
    );
  };
  const renew = () => {
    secret = 1 + Math.floor(Math.random() * (2 ** N - 1));
    rows = Array.from({ length: M }, () => ({
      row: 1 + Math.floor(Math.random() * (2 ** N - 1)),
      luck: Math.random(),
    }));
    draw();
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`Ogni colonna è un’equazione in ${N} incognite: le caselle blu sono i coefficienti uguali a 1, quella separata in basso è il termine noto, in ambra se vale 1 e in rosso se è errato. L’eliminazione usa le prime ${N} equazioni indipendenti, la ricerca confronta con tutte le ${M} ogni soluzione possibile.`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${M * CELL} ${(N + 1.5) * CELL}`,
        role: 'img',
        'aria-label': it`Le equazioni del sistema, una per colonna`,
      },
      grid,
    ),
    numbers,
    el('div', { class: 'tools' }, button(it`Nuove equazioni`, renew)),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Probabilità di un errore`,
        min: 0,
        max: 0.4,
        step: 0.01,
        value: share,
        show: value => percent(value, 0),
        change: value => {
          share = value;
          draw();
        },
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Con il 5% di errori l’eliminazione fallisce già in più di un terzo dei casi, mentre la ricerca riesce quasi sempre. Con duecento incognite l’eliminazione sarebbe ancora rapida e la ricerca impossibile.`,
    ),
  );
  renew();
}
