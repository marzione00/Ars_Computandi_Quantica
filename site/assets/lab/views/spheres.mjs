// A Bloch sphere for each qubit. The arrow is that of the qubit taken by itself: if it is entangled, it is shorter.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { bloch } from '../../circuit/parts.mjs';
import { rotate, rotation, sphere } from './shapes.mjs';

export function spheres({ op, before, after, skipped }, program) {
  const n = after.n;
  const balls = program.qubits.map((name, wire) => {
    const from = bloch(before, wire);
    const to = bloch(after, wire);
    const { node, set } = sphere(n <= 3 ? 210 : 170);
    // A gate without controls rotates the whole sphere: the arrow follows the true path.
    const turn =
      op?.kind === 'gate' && !skipped && !op.swap && !op.controls.length && op.targets[0] === wire
        ? rotation(op.matrix)
        : null;
    const at = share => (turn ? rotate(from, turn, share) : from.map((k, i) => k + (to[i] - k) * share));
    const moved = from.some((k, i) => Math.abs(k - to[i]) > 1e-9) || (turn && turn.angle > 1e-9);
    const length = Math.hypot(...to);
    const caption = el('span', { class: 'share' });
    caption.textContent =
      length > 0.9995
        ? it`stato puro`
        : length < 0.0005
          ? it`nessuna informazione propria`
          : it`stato misto, lunghezza ${number(length, 2)}`;
    return {
      node: el(
        'li',
        { class: moved ? 'moved' : '' },
        el('strong', {}, name),
        node,
        el(
          'span',
          { class: 'values' },
          `x ${number(to[0], 2)}   y ${number(to[1], 2)}   z ${number(to[2], 2)}`,
        ),
        caption,
      ),
      update: share =>
        set(at(share), moved ? Array.from({ length: 25 }, (_, k) => at((k / 24) * share)) : []),
    };
  });
  const node = el(
    'div',
    { class: 'spheres' },
    el(
      'ol',
      { class: 'balls' },
      balls.map(one => one.node),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Il polo superiore corrisponde allo stato 0. La direzione + indica la sovrapposizione delle due alternative con la stessa fase, la direzione +i quella con una differenza di fase di 90°. Una freccia più corta del raggio indica che il qubit è entangled con gli altri.`,
    ),
  );
  return { node, update: share => balls.forEach(one => one.update(share)) };
}
