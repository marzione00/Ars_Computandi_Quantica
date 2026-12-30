// The amplitudes: a disc for each basis state. During a step the arrows move from the old values to the new ones.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { disc } from './shapes.mjs';

const MOST = 128;
const shareText = p => (p > 1e-9 && p < 0.00001 ? '<' + percent(0.00001, 3) : percent(p, p < 0.0005 ? 3 : 1));
// Keep the most probable final states first. Disappearing amplitudes use only
// the remaining space. Keep the basis order on the screen even when truncated.
export function visibleStates({ before, after }) {
  const all = Array.from({ length: after.size }, (_, i) => i);
  if (after.n <= 5) return { shown: all, total: 0, omitted: 0 };
  const present = all.filter(i => after.probability(i) > 1e-9);
  const old = all.filter(i => before.probability(i) > 1e-9 && after.probability(i) <= 1e-9);
  if (present.length > MOST) present.sort((i, j) => after.probability(j) - after.probability(i));
  const shown = present
    .concat(old)
    .slice(0, MOST)
    .sort((a, b) => a - b);
  const omitted = present.slice(MOST).reduce((p, i) => p + after.probability(i), 0);
  return { shown, total: present.length, omitted };
}

export function amplitudes({ before, after }) {
  const n = after.n;
  const { shown, total, omitted } = visibleStates({ before, after });
  const size = n <= 3 ? 76 : n <= 4 ? 62 : 46;
  const cells = shown.map(i => {
    const { node, set } = disc(size);
    const share = el('span', { class: 'share' });
    return {
      i,
      set,
      share,
      node: el('li', {}, node, el('span', { class: 'ket' }, `|${after.label(i)}⟩`), share),
    };
  });
  const node = el(
    'div',
    { class: 'amplitudes' },
    el(
      'ol',
      { class: `discs s${size}` },
      cells.map(cell => cell.node),
    ),
    total
      ? el(
          'p',
          { class: 'aside' },
          it`Ampiezze diverse da zero: ${total} su ${after.size}.` +
            (omitted
              ? it` La figura mostra i ${MOST} stati di base più probabili al termine del passo. La probabilità complessiva degli stati omessi è ${shareText(omitted)}.`
              : ''),
        )
      : null,
    el(
      'p',
      { class: 'aside' },
      it`Il raggio del disco indica il modulo dell’ampiezza, il cui quadrato dà la probabilità espressa in percentuale. La freccia e il colore indicano la fase dell’ampiezza, misurata in senso antiorario a partire dalla semiretta orizzontale diretta verso destra.`,
    ),
  );
  const update = share => {
    for (const { i, set, share: text, node: cell } of cells) {
      set(
        before.re[i] + (after.re[i] - before.re[i]) * share,
        before.im[i] + (after.im[i] - before.im[i]) * share,
      );
      const p = share < 1 ? before.probability(i) : after.probability(i);
      text.textContent = shareText(p);
      cell.classList.toggle('zero', p < 1e-9);
      cell.classList.toggle(
        'moved',
        Math.hypot(after.re[i] - before.re[i], after.im[i] - before.im[i]) > 1e-9,
      );
    }
  };
  return { node, update };
}
