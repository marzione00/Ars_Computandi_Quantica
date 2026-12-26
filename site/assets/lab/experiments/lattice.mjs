// The nearest point of a lattice, searched with two bases of the same lattice: the short one and the long one.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { random } from '../../circuit/run.mjs';
import { figures, options } from './controls.mjs';

// Both bases generate the same points: long = [3 2; 4 3] · short, and that matrix has determinant 1.
export const BASES = {
  short: [
    [5, 1],
    [-2, 6],
  ],
  long: [
    [11, 15],
    [14, 22],
  ],
};
// Rounding (Babai): the coordinates of the target in the basis, each brought to the nearest whole number.
export function rounded([[a, b], [c, d]], [x, y]) {
  const det = a * d - b * c;
  const [p, q] = [(x * d - y * c) / det, (y * a - x * b) / det].map(Math.round);
  return [p * a + q * c, p * b + q * d];
}
export function nearest(target) {
  const [a, b] = BASES.short;
  const [x, y] = rounded(BASES.short, target);
  let best = null;
  for (let p = -2; p <= 2; p++)
    for (let q = -2; q <= 2; q++) {
      const point = [x + p * a[0] + q * b[0], y + p * a[1] + q * b[1]];
      const far = Math.hypot(point[0] - target[0], point[1] - target[1]);
      if (!best || far < best.far - 1e-9) best = { point, far };
    }
  return best;
}
export function success(basis, radius, tries = 2000) {
  const next = random(11);
  let good = 0;
  for (let k = 0; k < tries; k++) {
    const angle = next() * 2 * Math.PI;
    const far = Math.sqrt(next()) * radius;
    const [x, y] = rounded(BASES[basis], [far * Math.cos(angle), far * Math.sin(angle)]);
    if (!x && !y) good++;
  }
  return good / tries;
}
export const title = it`Il punto più vicino di un reticolo`;
export function mount(host) {
  const [W, H, S] = [800, 420, 11];
  let basis = 'short';
  let target = [8.2, 4.4];
  const at = ([x, y]) => [W / 2 + x * S, H / 2 - y * S];
  const place = svg('g');
  const points = [];
  for (let p = -20; p <= 20; p++)
    for (let q = -20; q <= 20; q++) {
      const [x, y] = at([p * 5 - 2 * q, p + 6 * q]);
      if (x > -5 && x < W + 5 && y > -5 && y < H + 5)
        points.push(svg('circle', { class: 'site', cx: x, cy: y, r: 3 }));
    }
  const board = svg(
    'svg',
    {
      class: 'plot lattice',
      viewBox: `0 0 ${W} ${H}`,
      role: 'img',
      'aria-label': it`Reticolo nel piano; premendo un punto vi si sposta il bersaglio`,
    },
    points,
    place,
  );
  const numbers = el('div');
  const verdict = el('p', { class: 'verdict', role: 'status' });
  const line = (from, to, name) => {
    const [[x0, y0], [x1, y1]] = [at(from), at(to)];
    return svg('path', { class: name, d: `M${x0} ${y0}L${x1} ${y1}` });
  };
  const draw = () => {
    const [a, b] = BASES[basis];
    const found = rounded(BASES[basis], target);
    const { point, far } = nearest(target);
    const right = found[0] === point[0] && found[1] === point[1];
    // The cell of the rounding: every target inside it is sent to the point at its centre.
    const cell = [
      [-0.5, -0.5],
      [0.5, -0.5],
      [0.5, 0.5],
      [-0.5, 0.5],
    ].map(([p, q]) => at([found[0] + p * a[0] + q * b[0], found[1] + p * a[1] + q * b[1]]));
    const mark = (where, name, r) => {
      const [cx, cy] = at(where);
      return svg('circle', { class: name, cx, cy, r });
    };
    place.replaceChildren(
      svg('path', { class: 'cell', d: 'M' + cell.map(one => one.join(' ')).join('L') + 'Z' }),
      line([0, 0], a, 'basis'),
      line([0, 0], b, 'basis'),
      line(target, found, right ? 'good' : 'bad'),
      mark(point, 'ring', 9),
      mark(found, right ? 'found' : 'found bad', 5.5),
      mark(target, 'target', 5),
    );
    const gap = Math.hypot(found[0] - target[0], found[1] - target[1]);
    numbers.replaceChildren(
      figures([
        [it`Distanza del punto più vicino`, number(far, 2)],
        [it`Distanza del punto trovato`, number(gap, 2), right ? 'cool' : 'hot'],
        [it`Successi con disturbo fino a 2,5`, percent(success(basis, 2.5), 0)],
      ]),
    );
    verdict.textContent = right
      ? it`L’arrotondamento ha condotto al punto del reticolo più vicino.`
      : it`L’arrotondamento ha condotto a un punto diverso dal più vicino: in questa base uno spostamento piccolo del bersaglio modifica le coordinate più di mezza unità.`;
  };
  const move = event => {
    const area = board.getBoundingClientRect();
    target = [
      (((event.clientX - area.left) / area.width) * W - W / 2) / S,
      (H / 2 - ((event.clientY - area.top) / area.height) * H) / S,
    ];
    draw();
  };
  board.addEventListener('pointerdown', event => {
    board.setPointerCapture(event.pointerId);
    move(event);
  });
  board.addEventListener('pointermove', event => event.buttons && move(event));
  let seed = 3;
  host.replaceChildren(
    el(
      'p',
      {},
      it`Le due basi generano gli stessi punti. Il bersaglio in ambra è un punto del reticolo al quale è stato aggiunto un disturbo, e il problema consiste nel ritrovare il punto di partenza arrotondando le coordinate agli interi.`,
    ),
    el(
      'div',
      { class: 'tools' },
      options(
        it`Base`,
        [
          ['short', it`Base corta (segreta)`],
          ['long', it`Base lunga (pubblica)`],
        ],
        basis,
        key => {
          basis = key;
          draw();
        },
      ),
      button(it`Nuovo bersaglio`, () => {
        const next = random(seed++);
        target = [(next() - 0.5) * 50, (next() - 0.5) * 26];
        draw();
      }),
    ),
    board,
    numbers,
    verdict,
    el(
      'p',
      { class: 'aside' },
      it`Il bersaglio si può trascinare nel disegno. In due dimensioni una base corta si ricava rapidamente da quella lunga con il procedimento di Lagrange e Gauss; nei cifrari la dimensione è di diverse centinaia, e con i parametri degli standard non si conosce un attacco realizzabile, neppure quantistico.`,
    ),
  );
  draw();
}
