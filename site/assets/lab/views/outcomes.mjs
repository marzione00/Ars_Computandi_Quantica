// The results: the exact probability of each one, and the frequencies of a number of simulated repetitions.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { sample } from '../../circuit/run.mjs';

const ROWS = 16;
// In a distribution with several outcomes, rounding must not suggest impossibility or certainty.
function probability(p) {
  if (p < 0.00005) return '<' + percent(0.0001, 2);
  if (p >= 0.99995) return '>' + percent(0.9999, 2);
  return percent(p, 2);
}
export function outcomeView({ measured, names, table }, { shots, seed, change }) {
  const counts = sample(table, shots, seed);
  const width = names.length;
  const top = Math.max(...table.map(([, p]) => p));
  const total = whole(shots);
  const text = label => (measured ? label : `|${label}⟩`);
  const body =
    table.length <= ROWS
      ? el(
          'table',
          { class: 'outcomes' },
          el(
            'caption',
            {},
            names.length > 1
              ? it`Ordine delle cifre: ` + names.join(' ')
              : (measured ? it`Bit letto: ` : 'Qubit: ') + names[0],
          ),
          el(
            'thead',
            {},
            el(
              'tr',
              {},
              [measured ? it`Esito` : it`Stato`, it`Probabilità esatta`, '', it`Su ` + total].map(head =>
                head ? el('th', { scope: 'col' }, head) : el('td'),
              ),
            ),
          ),
          el(
            'tbody',
            {},
            table.map(([label, p]) => {
              const count = counts.get(label);
              return el(
                'tr',
                {},
                el('th', { scope: 'row' }, text(label)),
                el('td', { class: 'number' }, table.length === 1 ? percent(p, 2) : probability(p)),
                el(
                  'td',
                  { class: 'bar' },
                  svg(
                    'svg',
                    { viewBox: '0 0 400 22', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
                    svg('rect', { class: 'track', width: 400, height: 22 }),
                    svg('rect', { class: 'exact', width: 400 * p, height: 22 }),
                    svg('rect', {
                      class: 'seen',
                      x: Math.min(397, (400 * count) / shots),
                      width: 3,
                      height: 22,
                    }),
                  ),
                ),
                el('td', { class: 'number' }, whole(count)),
              );
            }),
          ),
        )
      : many(table, counts, width, top, shots, text);
  const choice = el(
    'select',
    { 'aria-label': it`Ripetizioni` },
    [100, 1000, 10000, 100000].map(value => el('option', { value, selected: value === shots }, whole(value))),
  );
  choice.onchange = () => change({ shots: Number(choice.value) });
  return el(
    'div',
    { class: 'results' },
    measured
      ? null
      : el(
          'p',
          { class: 'aside' },
          it`Poiché il programma non registra esiti di misura, le probabilità riportate si riferiscono a una misura di tutti i qubit alla fine dell’esecuzione.`,
        ),
    body,
    el(
      'div',
      { class: 'tools' },
      el('label', { class: 'inline' }, it`Ripetizioni `, choice),
      button(it`Ripeti il campione`, () => change({ seed: seed + 1 })),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Per ciascun esito la barra indica la probabilità calcolata e il tratto che l’accompagna la frequenza relativa nel campione. Per ricavare la frequenza relativa si divide il numero di occorrenze dell’esito per il numero di ripetizioni.`,
    ),
  );
}
function many(table, counts, width, top, shots, text) {
  const size = 2 ** width;
  const [W, H] = [900, 190];
  const step = W / size;
  const peaks = [...table].sort((a, b) => b[1] - a[1]).slice(0, 8);
  return el(
    'figure',
    { class: 'spectrum' },
    svg(
      'svg',
      { viewBox: `0 -4 ${W} ${H + 26}`, role: 'img', 'aria-label': it`${table.length} esiti possibili` },
      table.map(([label, p]) => {
        const x = parseInt(label, 2) * step;
        const h = (p / top) * H;
        const y = (counts.get(label) / shots / top) * H;
        return svg(
          'g',
          {},
          svg('title', {}, `${text(label)} = ${parseInt(label, 2)}: ${probability(p)}`),
          svg('rect', { class: 'exact', x, y: H - h, width: Math.max(1, step * 0.8), height: h }),
          svg('rect', {
            class: 'seen',
            x,
            y: Math.max(-4, H - y - 1),
            width: Math.max(1, step * 0.8),
            height: 2,
          }),
        );
      }),
      svg('path', { class: 'axis', d: `M0 ${H}H${W}` }),
      [0, 0.25, 0.5, 0.75].map(k => svg('text', { class: 'note', x: k * W, y: H + 17 }, String(k * size))),
    ),
    el(
      'figcaption',
      {},
      it`L’asse orizzontale riporta il valore intero di ciascuna sequenza binaria. Gli esiti più probabili sono ` +
        peaks.map(([label, p]) => `${text(label)} (${parseInt(label, 2)}) ${probability(p)}`).join(', ') +
        '.',
    ),
  );
}
