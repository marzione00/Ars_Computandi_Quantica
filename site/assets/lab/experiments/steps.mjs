// A turn around the axis between two others, made of small turns around the two: the path on the sphere and the error.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { compared, stepped } from '../../figures/algebra/rotations.mjs';
import { circle, plane } from '../../figures/engine/space.mjs';
import { turned } from '../../figures/phenomena/bloch.mjs';
import { figures, slider, trace } from './controls.mjs';

const [W, H, LOW] = [800, 300, 170];
const R = 112;
const MOST = 24;
export const title = it`Approssimazione di una rotazione mediante rotazioni alternate attorno a due assi`;
export function mount(host) {
  const set = { count: 3, angle: 90 };
  const onSheet = plane([W / 2, H / 2 + 4], R);
  const exact = svg('path', { class: 'curve faint' });
  const path = svg('path', { class: 'curve other' });
  const spot = svg('circle', { class: 'dot', r: 6 });
  const second = svg('path', { class: 'axis' });
  const law = svg('path', { class: 'curve faint' });
  const marks = svg('g');
  const numbers = el('div');
  const across = count => ((count - 0.5) / MOST) * W;
  const down = error => LOW - 14 - ((LOW - 28) * Math.min(error, 1.3)) / 1.3;
  const axisOf = degrees => {
    const angle = (degrees * Math.PI) / 180;
    return [Math.sin(angle), 0, Math.cos(angle)];
  };
  const draw = () => {
    const axis = axisOf(set.angle);
    const long = Math.hypot(axis[0], axis[2] + 1);
    const between = [axis[0] / long, 0, (axis[2] + 1) / long];
    const arc = Array.from({ length: 61 }, (_, i) => turned([0, 0, 1], between, (Math.PI * i) / 60));
    const list = stepped(set.count, axis);
    exact.setAttribute('d', trace(arc.map(onSheet)));
    path.setAttribute('d', trace(list.map(onSheet)));
    second.setAttribute('d', trace([axis.map(v => -v), axis].map(onSheet)));
    const [x, y] = onSheet(list.at(-1));
    spot.setAttribute('cx', x);
    spot.setAttribute('cy', y);
    const { error, limit } = compared(set.count, axis);
    numbers.replaceChildren(
      figures([
        [it`Distanza`, number(error, 3), 'cool'],
        [it`Limite teorico`, number(limit, 3)],
        [it`Probabilità di 0`, percent((1 + list.at(-1)[2]) / 2)],
        [it`Valore esatto`, percent((1 + arc.at(-1)[2]) / 2)],
      ]),
    );
    law.setAttribute(
      'd',
      trace(
        Array.from({ length: 231 }, (_, i) => 1 + i / 10).map(count => [
          across(count),
          down(compared(1, axis).limit / count),
        ]),
      ),
    );
    marks.replaceChildren(
      ...Array.from({ length: MOST }, (_, i) =>
        svg('circle', {
          class: 'dot',
          r: i + 1 === set.count ? 7 : 3.5,
          cx: across(i + 1),
          cy: down(compared(i + 1, axis).error),
        }),
      ),
    );
  };
  const change = key => value => {
    set[key] = value;
    draw();
  };
  const [ox, oy] = onSheet([0, 0, 0]);
  host.replaceChildren(
    el(
      'p',
      {},
      it`La rotazione di π attorno alla bisettrice di due assi si approssima alternando rotazioni attorno ai singoli assi. Sulla sfera di Bloch la curva in ambra descrive la traiettoria approssimata a partire da |0⟩ e il tratteggio quella esatta. Al variare del numero di passi da 1 a ${MOST}, il secondo grafico confronta la distanza fra le due rotazioni con il limite superiore teorico, indicato dalla linea tratteggiata.`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H}`,
        role: 'img',
        'aria-label': it`Traiettoria esatta e traiettoria approssimata sulla sfera di Bloch`,
      },
      svg('circle', { class: 'axis', cx: ox, cy: oy, r: R * Math.sqrt(3 / 2), fill: 'none' }),
      ...['xy', 'xz', 'yz'].map(plane2 =>
        svg('path', { class: 'axis', d: trace(circle([0, 0, 0], 1, { across: plane2 }).map(onSheet)) }),
      ),
      second,
      exact,
      path,
      spot,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${LOW}`,
        role: 'img',
        'aria-label': it`Distanza dalla rotazione esatta in funzione del numero di passi`,
      },
      svg('path', { class: 'axis', d: `M0 ${LOW - 14}H${W}` }),
      law,
      marks,
    ),
    numbers,
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Numero dei passi`,
        min: 1,
        max: MOST,
        step: 1,
        value: set.count,
        show: value => number(value, 0),
        change: change('count'),
      }),
      slider({
        label: it`Angolo fra i due assi`,
        min: 5,
        max: 150,
        step: 5,
        value: set.angle,
        show: value => number(value, 0) + '°',
        change: change('angle'),
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Se i due assi sono quasi paralleli, l’ordine delle rotazioni influisce poco sul risultato e già un solo passo dà una buona approssimazione. A parità di angolo fra gli assi, ogni volta che si raddoppia il numero dei passi si dimezza il limite superiore dell’errore.`,
    ),
  );
  draw();
}
