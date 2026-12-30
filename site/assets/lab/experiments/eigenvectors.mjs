// A symmetric matrix of the plane that can be changed: a vector is turned until its image lies on the same line.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { figures, slider, trace } from './controls.mjs';

const TURN = 2 * Math.PI;
/** The matrix with a and d on the diagonal and b beside it, applied to a vector. */
export const apply = ({ a, b, d }, [x, y]) => [a * x + b * y, b * x + d * y];
/** The eigenvalues, the greater first, and the angle of the first eigenvector, between −90° and 90°. */
export function spectrum({ a, b, d }) {
  const middle = (a + d) / 2;
  const half = Math.hypot((a - d) / 2, b);
  return { values: [middle + half, middle - half], angle: Math.atan2(2 * b, a - d) / 2 };
}
const [SIZE, UNIT] = [400, 62]; // the side of the drawing, and the length of a vector of length 1
const place = ([x, y]) => [SIZE / 2 + UNIT * x, SIZE / 2 - UNIT * y];
const round = (law, parts = 120) =>
  trace(
    Array.from({ length: parts + 1 }, (_, i) =>
      place(law([Math.cos((TURN * i) / parts), Math.sin((TURN * i) / parts)])),
    ),
  );

export const title = it`Gli autovettori di una matrice`;
export function mount(host) {
  const set = { a: 1.25, b: 0.75, d: 1.25, angle: 10 };
  const ellipse = svg('path', { class: 'curve faint' });
  const lines = svg('path', { class: 'grid' });
  const [before, after] = ['vector', 'vector other'].map(name => svg('path', { class: name }));
  const heads = ['dot', 'dot other'].map(name => svg('circle', { class: name, r: 6 }));
  const numbers = el('div');
  const verdict = el('p', { class: 'aside', role: 'status' });
  const draw = () => {
    const { values, angle } = spectrum(set);
    const turn = (set.angle * TURN) / 360;
    const v = [Math.cos(turn), Math.sin(turn)];
    const w = apply(set, v);
    ellipse.setAttribute(
      'd',
      round(point => apply(set, point)),
    );
    lines.setAttribute(
      'd',
      [angle, angle + TURN / 4]
        .map(one => [Math.cos(one) * 3.2, Math.sin(one) * 3.2])
        .map(([x, y]) => trace([place([x, y]), place([-x, -y])]))
        .join(''),
    );
    for (const [i, vector] of [v, w].entries()) {
      [before, after][i].setAttribute('d', trace([place([0, 0]), place(vector)]));
      const [x, y] = place(vector);
      heads[i].setAttribute('cx', x.toFixed(1));
      heads[i].setAttribute('cy', y.toFixed(1));
    }
    const length = Math.hypot(...w);
    const cross = (v[0] * w[1] - v[1] * w[0]) / (length || 1);
    const aligned = length < 1e-9 || Math.abs(cross) < 0.018; // about one degree
    const along = v[0] * w[0] + v[1] * w[1];
    numbers.replaceChildren(
      figures([
        [it`Autovalori`, `${number(values[0], 2)} · ${number(values[1], 2)}`],
        [it`Lunghezza dell’immagine`, number(length, 2)],
        [
          it`Angolo fra vettore e immagine`,
          length < 1e-9
            ? '–'
            : number((Math.acos(Math.max(-1, Math.min(1, along / length))) * 360) / TURN, 0) + '°',
        ],
      ]),
    );
    verdict.className = aligned ? 'verdict' : 'aside';
    verdict.textContent =
      length < 1e-9
        ? it`L’immagine è il vettore nullo, perciò l’angolo con il vettore iniziale non è definito. Il vettore iniziale è un autovettore con autovalore 0.`
        : aligned
          ? it`Entro la tolleranza del grafico, l’immagine risulta proporzionale al vettore iniziale. Il fattore di proporzionalità fornisce una stima dell’autovalore, pari a circa ${number(along, 2)}.`
          : it`Il vettore scelto non è un autovettore perché la sua immagine ha una direzione diversa. Le due rette sottili indicano le direzioni proprie della matrice.`;
  };
  const control = (key, label, min, max, step, show) => {
    const node = slider({
      label,
      min,
      max,
      step,
      value: set[key],
      show,
      change: value => {
        set[key] = value;
        draw();
      },
    });
    return node;
  };
  const turning = control('angle', it`Direzione del vettore`, 0, 360, 1, value => number(value, 0) + '°');
  const field = turning.querySelector('input');
  const reach = which => () => {
    const angle = spectrum(set).angle + (which * TURN) / 4;
    field.value = Math.round((((angle * 360) / TURN) % 360) + 360) % 360;
    field.dispatchEvent(new Event('input'));
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`La freccia blu rappresenta un vettore unitario e quella in ambra il risultato della moltiplicazione per la matrice. Mentre l’estremità della freccia blu percorre la circonferenza unitaria, l’altra ne traccia l’immagine. Il vettore iniziale è un autovettore se la sua immagine è un multiplo del vettore stesso, anche negativo o nullo.`,
    ),
    svg(
      'svg',
      {
        class: 'plot square',
        viewBox: `0 0 ${SIZE} ${SIZE}`,
        role: 'img',
        'aria-label': it`Un vettore e la sua immagine`,
      },
      svg('path', { class: 'axis', d: `M0 ${SIZE / 2}H${SIZE}M${SIZE / 2} 0V${SIZE}` }),
      svg('path', { class: 'grid', d: round(point => point) }),
      lines,
      ellipse,
      after,
      before,
      heads,
    ),
    numbers,
    verdict,
    el(
      'div',
      { class: 'tools' },
      button(it`Primo autovettore`, reach(0)),
      button(it`Secondo autovettore`, reach(1)),
    ),
    el(
      'div',
      { class: 'sliders' },
      turning,
      control('a', it`Primo elemento diagonale`, -2, 2, 0.25, value => number(value, 2)),
      control('d', it`Secondo elemento diagonale`, -2, 2, 0.25, value => number(value, 2)),
      control('b', it`Elemento fuori dalla diagonale`, -1.5, 1.5, 0.25, value => number(value, 2)),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Quando gli elementi fuori diagonale sono nulli, gli assi coordinati individuano due direzioni proprie. Se inoltre i due elementi diagonali coincidono, la matrice è un multiplo dell’identità e ogni vettore non nullo è un autovettore. Al posto delle rette disegnate si potrebbe allora scegliere qualunque coppia di rette ortogonali passanti per l’origine.`,
    ),
  );
  draw();
}
