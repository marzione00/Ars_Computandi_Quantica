// Two qubits in a pure state: a measurement on the second one chooses which mixture the first one is.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { entropy } from '../../figures/foundations/entropy.mjs';
import { figures, slider, trace } from './controls.mjs';

const [SIZE, R] = [400, 160];
const place = ([x, z]) => [SIZE / 2 + R * x, SIZE / 2 - R * z];
/** The states of the first qubit after the second has been read along a direction of the plane xz. The pair is
 *  √p|00⟩ + √(1 − p)|11⟩; each result has its probability and its point on the circle. */
export function steered(p, degrees) {
  const half = (degrees * Math.PI) / 360;
  const [a, b] = [Math.sqrt(p), Math.sqrt(1 - p)];
  return [
    [a * Math.cos(half), b * Math.sin(half)],
    [-a * Math.sin(half), b * Math.cos(half)],
  ].map(([zero, one]) => {
    const weight = zero ** 2 + one ** 2;
    return {
      weight,
      point: weight > 1e-12 ? [(2 * zero * one) / weight, (zero ** 2 - one ** 2) / weight] : [0, 1],
    };
  });
}

export const title = it`Misura locale e stato ridotto`;
export function mount(host) {
  const set = { p: 0.75, angle: 60 };
  const line = svg('path', { class: 'curve other' });
  const ends = [0, 1].map(() => svg('circle', { class: 'dot other' }));
  const arrow = svg('path', { class: 'vector' });
  const head = svg('circle', { class: 'dot', r: 6 });
  const numbers = el('div');
  const draw = () => {
    const results = steered(set.p, set.angle);
    line.setAttribute('d', trace(results.map(({ point }) => place(point))));
    results.forEach(({ weight, point }, i) => {
      const [x, y] = place(point);
      ends[i].setAttribute('cx', x.toFixed(1));
      ends[i].setAttribute('cy', y.toFixed(1));
      ends[i].setAttribute('r', (16 * Math.sqrt(weight)).toFixed(1));
    });
    const mean = [0, 1].map(i => results.reduce((sum, { weight, point }) => sum + weight * point[i], 0));
    const [x, y] = place(mean);
    arrow.setAttribute('d', trace([place([0, 0]), [x, y]]));
    head.setAttribute('cx', x.toFixed(1));
    head.setAttribute('cy', y.toFixed(1));
    numbers.replaceChildren(
      figures([
        [it`Probabilità dei due esiti`, results.map(({ weight }) => percent(weight, 1)).join(' · ')],
        [it`Lunghezza della freccia`, number(Math.hypot(...mean), 2)],
        [it`Entropia del primo qubit`, number(entropy(set.p), 3) + ' bit', 'cool'],
        [it`Entropia della coppia`, number(0, 0) + ' bit'],
      ]),
    );
  };
  const control = (key, label, max, step, show, min = 0) =>
    slider({
      label,
      min,
      max,
      step,
      value: set[key],
      show,
      change: value => {
        set[key] = value;
        draw();
      },
    });
  host.replaceChildren(
    el(
      'p',
      {},
      it`La misura dei due qubit nella base computazionale dà 00 con probabilità p e 11 con probabilità 1 − p. Se si misura il secondo qubit lungo la direzione scelta, i punti in ambra rappresentano gli stati del primo condizionati ai due esiti. Le aree sono proporzionali alle rispettive probabilità e il vettore blu rappresenta lo stato ridotto del primo qubit.`,
    ),
    svg(
      'svg',
      {
        class: 'plot square',
        viewBox: `0 0 ${SIZE} ${SIZE}`,
        role: 'img',
        'aria-label': it`Una sezione della sfera, con la freccia della matrice densità e la corda dei due esiti`,
      },
      svg('path', { class: 'axis', d: `M20 ${SIZE / 2}H${SIZE - 20}M${SIZE / 2} 20V${SIZE - 20}` }),
      svg('circle', { class: 'axis', cx: SIZE / 2, cy: SIZE / 2, r: R }),
      svg('text', { class: 'note', x: SIZE / 2 + 10, y: 22 }, '0'),
      svg('text', { class: 'note', x: SIZE / 2 + 10, y: SIZE - 10 }, '1'),
      svg('text', { class: 'note', x: SIZE - 22, y: SIZE / 2 - 10 }, '+'),
      svg('text', { class: 'note', x: 12, y: SIZE / 2 - 10 }, '−'),
      line,
      ends,
      arrow,
      head,
    ),
    numbers,
    el(
      'div',
      { class: 'sliders' },
      control('angle', it`Direzione della misura sul secondo`, 180, 5, value => number(value, 0) + '°'),
      control('p', it`Probabilità di 00`, 1, 0.05, value => number(value, 2), 0.5),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Cambiando la direzione della misura la corda ruota attorno alla punta della freccia, che resta immobile. Con p = 1 lo stato è un prodotto, e la misura sul secondo qubit è senza effetto sul primo.`,
    ),
  );
  draw();
}
