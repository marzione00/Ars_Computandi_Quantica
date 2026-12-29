// How much each qubit is bound to the others: entropy of each one, information shared by each pair.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { entropy } from '../../circuit/parts.mjs';

const MOST = 8;
export function bonds({ after }, program) {
  const still = () => {};
  const n = after.n;
  if (n > MOST)
    return {
      node: el('p', { class: 'empty' }, it`Questa vista è disponibile per registri fino a ${MOST} qubit.`),
      update: still,
    };
  const single = program.qubits.map((_, wire) => entropy(after, [wire]));
  const pairs = [];
  for (let a = 0; a < n; a++)
    for (let b = a + 1; b < n; b++) pairs.push({ a, b, joint: entropy(after, [a, b]) });
  for (const pair of pairs) pair.shared = Math.max(0, single[pair.a] + single[pair.b] - pair.joint);
  const [W, H] = [360, 230];
  const at = wire => {
    if (n === 1) return [W / 2, H / 2];
    const angle = n === 2 ? Math.PI * (1 - wire) : -Math.PI / 2 + (wire / n) * 2 * Math.PI;
    return [W / 2 + Math.cos(angle) * 118, H / 2 + Math.sin(angle) * 78];
  };
  const drawing = svg(
    'svg',
    {
      class: 'web',
      viewBox: `0 0 ${W} ${H}`,
      role: 'img',
      'aria-label': it`Informazione mutua fra coppie di qubit`,
    },
    pairs
      .filter(one => one.shared > 1e-3)
      .map(({ a, b, shared }) => {
        const [[x0, y0], [x1, y1]] = [at(a), at(b)];
        return [
          svg('path', {
            class: shared > 1.001 ? 'bond quantum' : 'bond',
            'stroke-width': 1.5 + shared * 5,
            d: `M${x0} ${y0}L${x1} ${y1}`,
          }),
          svg(
            'text',
            { class: 'bond-value', x: (x0 + x1) / 2, y: (y0 + y1) / 2 - 8, 'text-anchor': 'middle' },
            number(shared, 2),
          ),
        ];
      }),
    program.qubits.map((name, wire) => {
      const [x, y] = at(wire);
      return [
        svg('circle', { class: 'node', cx: x, cy: y, r: 24 }),
        svg('path', { class: 'level', d: fill(x, y, 24, single[wire]) }),
        svg('text', { class: 'node-name', x, y: y + 4.5, 'text-anchor': 'middle' }, name),
      ];
    }),
  );
  const table = el(
    'table',
    { class: 'data' },
    el('caption', {}, it`Entropia dei singoli qubit`),
    el(
      'tbody',
      {},
      program.qubits.map((name, wire) =>
        el(
          'tr',
          {},
          el('th', { scope: 'row' }, name),
          el(
            'td',
            { class: 'meter-cell' },
            el('meter', { min: 0, max: 1, value: single[wire].toFixed(6), 'aria-label': name }),
          ),
          el('td', { class: 'value' }, number(single[wire], 3) + ' bit'),
        ),
      ),
    ),
  );
  const whole =
    n === 2
      ? el(
          'dl',
          { class: 'sums-of-entropy' },
          [
            ['S(A)', single[0]],
            ['S(B)', single[1]],
            ['S(AB)', pairs[0].joint],
            ['S(A|B) = S(AB) − S(B)', pairs[0].joint - single[1]],
          ].map(([name, value]) => [
            el('dt', {}, name),
            el('dd', { class: value < -1e-6 ? 'negative' : '' }, number(value, 3)),
          ]),
        )
      : null;
  return {
    node: el(
      'div',
      { class: 'bonds' },
      el('div', { class: 'two' }, drawing, el('div', {}, table, whole)),
      el(
        'p',
        { class: 'aside' },
        it`Poiché lo stato dell’intero registro è puro, un qubit con entropia positiva è entangled con il resto del registro. Il numero accanto a ogni linea esprime in bit l’informazione mutua fra i due qubit collegati. Per due bit classici l’informazione mutua vale al massimo un bit, mentre per una coppia di Bell vale due bit.`,
      ),
    ),
    update: still,
  };
}
// The level of the entropy inside the circle of a qubit.
function fill(x, y, r, share) {
  const k = Math.min(1, share);
  if (k < 0.004) return '';
  const h = r * (1 - 2 * k);
  const w = Math.sqrt(Math.max(0, r * r - h * h));
  return k > 0.996
    ? `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
    : `M${x - w} ${y + h}A${r} ${r} 0 ${k > 0.5 ? 1 : 0} 0 ${x + w} ${y + h}Z`;
}
