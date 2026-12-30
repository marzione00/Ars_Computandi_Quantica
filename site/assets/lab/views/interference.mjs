// Where each new amplitude comes from: the contributions of the gate are added head to tail.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { phaseColour, vector } from './shapes.mjs';

const MOST = 16;
const SIZE = 132;
const times = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];

// For each basis state touched by the operation: the list of the contributions [{ from, value }].
function contributions({ op, before, after, outcome }) {
  const amplitude = i => [before.re[i], before.im[i]];
  const out = [];
  if (op.kind !== 'gate') {
    const bit = before.mask(op.wire);
    const k = 1 / Math.sqrt(outcome ? before.one(op.wire) : 1 - before.one(op.wire));
    for (let i = 0; i < before.size; i++) {
      const from = op.kind === 'reset' && outcome ? i ^ bit : i;
      const keep = op.kind === 'reset' ? !(i & bit) : Boolean(i & bit) === Boolean(outcome);
      if (before.probability(from) > 1e-12 || before.probability(i) > 1e-12)
        out.push({ to: i, parts: keep ? [{ from, value: amplitude(from).map(v => v * k) }] : [] });
    }
    return out;
  }
  const active = before.filter(op.controls);
  if (op.swap) {
    const [a, b] = op.targets.map(wire => before.mask(wire));
    for (let i = 0; i < before.size; i++)
      if (Boolean(i & a) !== Boolean(i & b) && active(i))
        out.push({ to: i, parts: [{ from: i ^ a ^ b, value: amplitude(i ^ a ^ b) }] });
  } else {
    const bit = before.mask(op.targets[0]);
    for (let i = 0; i < before.size; i++) {
      if (!active(i)) continue;
      const row = i & bit ? 1 : 0;
      const pair = [i & ~bit, i | bit];
      out.push({
        to: i,
        parts: pair.map((from, column) => ({ from, value: times(op.matrix[row][column], amplitude(from)) })),
      });
    }
  }
  return out
    .map(({ to, parts }) => ({ to, parts: parts.filter(({ value: [a, b] }) => a * a + b * b > 1e-14) }))
    .filter(
      ({ to, parts }) => parts.length || before.probability(to) > 1e-12 || after.probability(to) > 1e-12,
    );
}
function effect(parts) {
  if (!parts.length) return it`nessun contributo`;
  if (parts.length === 1) return it`un solo contributo`;
  const [[a, b], [c, d]] = parts.map(one => one.value);
  const sum = Math.hypot(a + c, b + d);
  const [p, q] = [Math.hypot(a, b), Math.hypot(c, d)];
  if (sum < 1e-7) return it`si cancellano`;
  if (Math.abs(sum - p - q) < 1e-7) return it`si rinforzano`;
  return sum * sum > p * p + q * q + 1e-9
    ? it`si rinforzano in parte`
    : Math.abs(sum * sum - p * p - q * q) < 1e-9
      ? it`sono perpendicolari`
      : it`si cancellano in parte`;
}
export function interference(step) {
  const { op, before, after } = step;
  const every = op && !step.skipped ? contributions(step) : [];
  // First the sums of two contributions, where the interference is.
  const rows = [...every]
    .sort((a, b) => b.parts.length - a.parts.length || a.to - b.to)
    .slice(0, MOST)
    .sort((a, b) => a.to - b.to);
  const c = SIZE / 2;
  const r = c - 6;
  const cards = rows.map(({ to, parts }) => {
    const arrows = parts.map(() => vector({ width: 2.6, head: 8 }));
    const total = vector({ width: 2, head: 7, dashed: true });
    const drawing = svg(
      'svg',
      { width: SIZE, height: SIZE, viewBox: `0 0 ${SIZE} ${SIZE}`, 'aria-hidden': 'true' },
      svg('circle', { class: 'rim', cx: c, cy: c, r }),
      svg('path', { class: 'axis', d: `M4 ${c}H${SIZE - 4}M${c} 4V${SIZE - 4}` }),
      total.node,
      arrows.map(one => one.node),
    );
    const card = el(
      'li',
      {},
      el('strong', { class: 'ket' }, `|${before.label(to)}⟩`),
      drawing,
      el(
        'span',
        { class: 'from' },
        parts.length ? it`da ` + parts.map(one => `|${before.label(one.from)}⟩`).join(it` e `) : '–',
      ),
      el('span', { class: 'effect' }, effect(parts)),
      el(
        'span',
        { class: 'share' },
        `${percent(before.probability(to))} → ${percent(after.probability(to))}`,
      ),
    );
    const update = share => {
      let [x, y] = [0, 0];
      parts.forEach(({ value: [a, b] }, i) => {
        const grown = Math.min(1, Math.max(0, share * parts.length - i));
        arrows[i].set(
          c + x * r,
          c - y * r,
          c + (x + a * grown) * r,
          c - (y + b * grown) * r,
          phaseColour(a, b),
        );
        x += a * grown;
        y += b * grown;
      });
      total.set(c, c, c + x * r, c - y * r, share < 1 || parts.length < 2 ? 'transparent' : 'var(--bright)');
    };
    return { card, update };
  });
  const node = el(
    'div',
    { class: 'interference' },
    cards.length
      ? el(
          'ol',
          { class: 'sums' },
          cards.map(one => one.card),
        )
      : el(
          'p',
          { class: 'empty' },
          it`Seleziona «Passo» per vedere come si sommano i contributi a ciascuna ampiezza in uscita.`,
        ),
    cards.length
      ? el(
          'p',
          { class: 'aside' },
          it`Ogni freccia colorata rappresenta il prodotto di un’ampiezza in ingresso per il corrispondente elemento della matrice. Quando i contributi sono più di uno, la freccia tratteggiata ne indica la somma, ossia l’ampiezza in uscita.` +
            (every.length > MOST
              ? it` Dei ${every.length} stati interessati dall’operazione, la figura ne mostra ${MOST}.`
              : ''),
        )
      : null,
  );
  return { node, update: share => cards.forEach(one => one.update(share)) };
}
