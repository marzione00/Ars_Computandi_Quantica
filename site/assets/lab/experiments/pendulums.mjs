// Two pendulums that start almost alike: their paths in the space of the states, and the distance between them.
// Model: θ″ = −sin θ − θ′/2 + A cos(2t/3), in the units in which length and gravity are 1; fourth-order Runge–Kutta.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { figures, slider, trace } from './controls.mjs';

const [FRICTION, PACE] = [0.5, 2 / 3];
const STEP = 0.02;
const EVERY = 5; // a point is kept every five steps, a tenth of the unit of time
const LAST = 150;
/** The path of a pendulum: [angle, velocity] at every tenth of the unit of time. */
export function motion(angle, push, { last = LAST, friction = FRICTION, speed = 0 } = {}) {
  const law = (time, a, v) => [v, -Math.sin(a) - friction * v + push * Math.cos(PACE * time)];
  let [a, v] = [angle, speed];
  const path = [[a, v]];
  const count = Math.round(last / STEP);
  for (let i = 0; i < count; i++) {
    const time = i * STEP;
    const one = law(time, a, v);
    const two = law(time + STEP / 2, a + (STEP / 2) * one[0], v + (STEP / 2) * one[1]);
    const three = law(time + STEP / 2, a + (STEP / 2) * two[0], v + (STEP / 2) * two[1]);
    const four = law(time + STEP, a + STEP * three[0], v + STEP * three[1]);
    a += (STEP / 6) * (one[0] + 2 * two[0] + 2 * three[0] + four[0]);
    v += (STEP / 6) * (one[1] + 2 * two[1] + 2 * three[1] + four[1]);
    if ((i + 1) % EVERY === 0) path.push([a, v]);
  }
  return path;
}
/** The angle between −π and π: a pendulum that has gone round is where it was. */
const folded = angle => angle - 2 * Math.PI * Math.round(angle / (2 * Math.PI));
export const distances = (one, two) =>
  one.map(([a, v], i) => Math.hypot(folded(a - two[i][0]), v - two[i][1]));

const [W, H, LOW] = [800, 300, 170];
const TOP = 3.2; // the greatest velocity on the drawing
const place = ([a, v]) => [W / 2 + (folded(a) / Math.PI) * (W / 2), H / 2 - (v / TOP) * (H / 2)];
/** The line of a path, cut where the pendulum passes through the top and enters again from the other side. */
function winding(path) {
  const parts = [[]];
  path.forEach((point, i) => {
    const before = path[i - 1];
    if (before && Math.abs(folded(point[0]) - folded(before[0])) > Math.PI) parts.push([]);
    parts.at(-1).push(place(point));
  });
  return parts.map(trace).join('');
}
const [LEAST, MOST] = [-8, 1]; // powers of ten on the scale of the distances
const height = distance =>
  LOW - ((Math.log10(Math.max(distance, 10 ** LEAST)) - LEAST) / (MOST - LEAST)) * LOW;

export const title = it`Sensibilità del pendolo alle condizioni iniziali`;
export function mount(host) {
  const set = { push: 1.2, apart: -6 };
  let paths = [];
  let apart = [];
  let now = 0;
  let timer = 0;
  const lines = ['curve', 'curve other'].map(name => svg('path', { class: name }));
  const dots = ['dot', 'dot other'].map(name => svg('circle', { class: name, r: 6 }));
  const growth = svg('path', { class: 'curve' });
  const numbers = el('div');
  const TRAIL = 220; // the points of the path that stay on the drawing
  const draw = () => {
    paths.forEach((path, i) => {
      lines[i].setAttribute('d', winding(path.slice(Math.max(0, now - TRAIL), now + 1)));
      const [x, y] = place(path[now]);
      dots[i].setAttribute('cx', x.toFixed(1));
      dots[i].setAttribute('cy', y.toFixed(1));
    });
    growth.setAttribute(
      'd',
      trace(apart.slice(0, now + 1).map((d, i) => [(i / (apart.length - 1)) * W, height(d)])),
    );
    const lost = apart.findIndex(d => d > 1);
    numbers.replaceChildren(
      figures([
        [it`Tempo trascorso`, number(now / 10, 0)],
        [it`Distanza fra i due stati`, number(apart[now], apart[now] < 0.01 ? 8 : 2)],
        [
          it`Primo istante campionato con distanza superiore a 1`,
          lost < 0 ? it`nessun superamento nell’intervallo simulato` : it`t ≈ ${number(lost / 10, 1)}`,
        ],
      ]),
    );
  };
  const stop = () => {
    clearInterval(timer);
    timer = 0;
    play.textContent = it`Avvia`;
  };
  const play = button(it`Avvia`, () => {
    if (timer) {
      stop();
      return;
    }
    if (now === apart.length - 1) now = 0;
    play.textContent = it`Ferma`;
    timer = setInterval(() => {
      now = Math.min(now + 3, apart.length - 1);
      draw();
      if (now === apart.length - 1) stop();
    }, 40);
  });
  const begin = () => {
    stop();
    paths = [0.2, 0.2 + 10 ** set.apart].map(angle => motion(angle, set.push));
    apart = distances(...paths);
    now = apart.length - 1;
    draw();
  };
  const powers = [-8, -6, -4, -2, 0];
  host.replaceChildren(
    el(
      'p',
      {},
      it`Due pendoli identici partono da posizioni angolari leggermente diverse e sono soggetti allo stesso smorzamento e alla stessa forza periodica. Il primo grafico riporta l’angolo in ascissa e la velocità angolare in ordinata. Il secondo mostra la distanza fra i due stati in funzione del tempo. Sulla scala logaritmica la distanza aumenta di un fattore cento fra una linea orizzontale e quella successiva più in alto.`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H}`,
        role: 'img',
        'aria-label': it`Traiettorie dei due pendoli nel piano dell’angolo e della velocità angolare`,
      },
      svg('path', { class: 'axis', d: `M0 ${H / 2}H${W}M${W / 2} 0V${H}` }),
      lines,
      dots,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 -8 ${W} ${LOW + 34}`,
        role: 'img',
        'aria-label': it`Distanza fra i due stati in funzione del tempo`,
      },
      powers.map(power => svg('path', { class: 'grid', d: `M0 ${height(10 ** power).toFixed(1)}H${W}` })),
      powers
        .slice(1)
        .map(power =>
          svg('text', { class: 'note', x: 6, y: height(10 ** power) - 4 }, number(10 ** power, -power)),
        ),
      growth,
      svg('path', { class: 'axis', d: `M0 ${LOW}H${W}` }),
      [50, 100, 150].map(time =>
        svg(
          'text',
          {
            class: 'note',
            x: (time / LAST) * W,
            y: LOW + 19,
            'text-anchor': time === LAST ? 'end' : 'middle',
          },
          String(time),
        ),
      ),
    ),
    numbers,
    el('div', { class: 'tools' }, play),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Ampiezza della forza`,
        min: 0,
        max: 1.5,
        step: 0.05,
        value: set.push,
        show: value => number(value, 2),
        change: value => {
          set.push = value;
          begin();
        },
      }),
      slider({
        label: it`Differenza iniziale`,
        min: -8,
        max: -1,
        step: 1,
        value: set.apart,
        show: value => number(10 ** value, -value),
        change: value => {
          set.apart = value;
          begin();
        },
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Con una forza debole lo smorzamento attenua la differenza iniziale e i due moti tendono a coincidere. Per un’ampiezza della forza pari a 1,2 la distanza cresce in alcuni intervalli con andamento quasi esponenziale. L’indicatore si riferisce al primo superamento della soglia 1 nell’intera simulazione, anche se in seguito la distanza torna al di sotto di 1. Riducendo di un fattore cento la differenza iniziale si può stimare di quanto si prolunghi la previsione.`,
    ),
  );
  begin();
  return () => clearInterval(timer);
}
