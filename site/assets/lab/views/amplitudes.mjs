// The amplitudes: a disc for each basis state. During a step the arrows move from the old values to the new ones.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { disc } from './shapes.mjs';

const MOST = 128;
export function amplitudes({ before, after }) {
  const n = after.n;
  const all = Array.from({ length: after.size }, (_, i) => i);
  const shown = (
    n <= 5 ? all : all.filter(i => after.probability(i) > 1e-9 || before.probability(i) > 1e-9)
  ).slice(0, MOST);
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
  const total = n > 5 ? all.filter(i => after.probability(i) > 1e-9).length : 0;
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
            (shown.length === MOST ? it` Sono disegnate le prime 128.` : ''),
        )
      : null,
    el(
      'p',
      { class: 'aside' },
      it`Il raggio rappresenta il modulo dell’ampiezza, la freccia e il colore la fase, misurata in senso antiorario a partire da destra. La percentuale è il quadrato del modulo.`,
    ),
  );
  const update = share => {
    for (const { i, set, share: text, node: cell } of cells) {
      set(
        before.re[i] + (after.re[i] - before.re[i]) * share,
        before.im[i] + (after.im[i] - before.im[i]) * share,
      );
      const p = share < 1 ? before.probability(i) : after.probability(i);
      text.textContent = percent(p);
      cell.classList.toggle('zero', p < 1e-9);
      cell.classList.toggle(
        'moved',
        Math.hypot(after.re[i] - before.re[i], after.im[i] - before.im[i]) > 1e-9,
      );
    }
  };
  return { node, update };
}
