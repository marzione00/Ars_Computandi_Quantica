// The multiplication by a number among the remainders: the cycles are the cosets of its powers.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { cosets, gcd, units } from '../../figures/algebra/groups.mjs';
import { figures, slider, trace } from './controls.mjs';

const [SIZE, R] = [420, 176];
const MOST = 60;

export const title = it`Cicli della moltiplicazione modulare`;
export function mount(host) {
  const set = { n: 21, a: 2 };
  const drawing = svg('g');
  const numbers = el('div');
  const verdict = el('p', { class: 'aside', role: 'status' });
  const place = (x, r = R) => {
    const angle = (2 * Math.PI * x) / set.n - Math.PI / 2;
    return [SIZE / 2 + r * Math.cos(angle), SIZE / 2 + r * Math.sin(angle)];
  };
  const draw = () => {
    const a = set.a % set.n;
    const free = units(set.n);
    const works = gcd(a, set.n) === 1;
    const cycles = works ? cosets(a, set.n) : [];
    const first = new Set(cycles[0]);
    const every = set.n <= 30 ? 1 : 5; // with many points only some of the numbers can be read
    drawing.replaceChildren(
      ...cycles
        .map((cycle, i) =>
          svg('path', {
            class: i ? 'curve other thin' : 'curve',
            d: trace([...cycle, cycle[0]].map(x => place(x))),
          }),
        )
        .reverse(),
      ...Array.from({ length: set.n }, (_, x) => {
        const [cx, cy] = place(x).map(value => value.toFixed(1));
        const name = first.has(x) ? 'dot' : works && gcd(x, set.n) === 1 ? 'dot other' : 'dot rest';
        return svg('circle', { class: name, r: name === 'dot rest' ? 2.5 : 5, cx, cy });
      }),
      ...Array.from({ length: Math.ceil(set.n / every) }, (_, i) => {
        const [x, y] = place(i * every, R + 19);
        return svg('text', { class: 'note', 'text-anchor': 'middle', x, y: y + 4 }, String(i * every));
      }),
    );
    numbers.replaceChildren(
      figures([
        [it`Resti invertibili`, number(free.length, 0)],
        [it`Ordine`, works ? number(cycles[0].length, 0) : '–', 'cool'],
        [it`Classi laterali`, works ? number(cycles.length, 0) : '–'],
      ]),
    );
    verdict.textContent = works
      ? it`Le potenze di ${a} modulo ${set.n} sono ${cycles[0].join(', ')}.`
      : it`I numeri ${a} e ${set.n} hanno il divisore comune ${gcd(a, set.n)}: ${a} è privo di inverso, e le sue potenze non formano un gruppo con 1.`;
  };
  const control = (key, label, min) =>
    slider({
      label,
      min,
      max: MOST,
      step: 1,
      value: set[key],
      show: value => number(value, 0),
      change: value => {
        set[key] = value;
        draw();
      },
    });
  host.replaceChildren(
    el(
      'p',
      {},
      it`I resti modulo N sono disposti su una circonferenza, e ciascuno di quelli invertibili è unito da una corda al proprio prodotto per a. In blu il ciclo che contiene 1, cioè le potenze di a; in ambra gli altri.`,
    ),
    svg(
      'svg',
      {
        class: 'plot square',
        viewBox: `0 0 ${SIZE} ${SIZE}`,
        role: 'img',
        'aria-label': it`I cicli della moltiplicazione per a fra i resti modulo N`,
      },
      svg('circle', { class: 'axis', cx: SIZE / 2, cy: SIZE / 2, r: R }),
      drawing,
    ),
    numbers,
    verdict,
    el('div', { class: 'sliders' }, control('n', it`Modulo N`, 3), control('a', it`Fattore a`, 1)),
    el(
      'p',
      { class: 'aside' },
      it`Il prodotto dell’ordine per il numero delle classi è sempre uguale al numero dei resti invertibili: è il teorema di Lagrange. Se N è primo, qualche valore di a ha per ordine N − 1, e i cicli si riducono a uno.`,
    ),
  );
  draw();
}
