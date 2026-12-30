// A shape made of a number of sinusoids that can be changed: the sum beside the shape, the coefficients, the error.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { figures, options, slider, trace } from './controls.mjs';

const MOST = 40;
/** The shapes on an interval of length 1, with the formula of their coefficients in the basis of the sinusoids. */
export const SHAPES = {
  corda: {
    text: it`Corda pizzicata`,
    law: x => (x < 1 / 3 ? 3 * x : (3 / 2) * (1 - x)),
    part: n => (9 / (Math.PI * n) ** 2) * Math.sin((n * Math.PI) / 3),
  },
  costante: {
    text: it`Costante`,
    law: () => 1,
    part: n => (n % 2 ? 4 / (Math.PI * n) : 0),
  },
  rampa: {
    text: it`Rampa`,
    law: x => x,
    part: n => ((n % 2 ? 1 : -1) * 2) / (Math.PI * n),
  },
  impulso: {
    text: it`Impulso`,
    law: x => (Math.abs(x - 0.5) < 0.05 ? 1 : 0),
    part: n => (4 / (Math.PI * n)) * Math.sin((n * Math.PI) / 2) * Math.sin((n * Math.PI) / 20),
  },
};
/** The mean square of each shape, which is half the sum of the squares of all its coefficients. */
const POWER = { corda: 1 / 3, costante: 1, rampa: 1 / 3, impulso: 0.1 };
/** The share of the mean square that the first terms leave out. */
export function left(name, terms) {
  let sum = 0;
  for (let n = 1; n <= terms; n++) sum += SHAPES[name].part(n) ** 2 / 2;
  return 1 - sum / POWER[name];
}
export const sum = (name, terms, x) => {
  let value = 0;
  for (let n = 1; n <= terms; n++) value += SHAPES[name].part(n) * Math.sin(n * Math.PI * x);
  return value;
};

const [W, H, LOW] = [800, 260, 120];
export const title = it`Sintesi di un segnale mediante serie di Fourier`;
export function mount(host) {
  const set = { shape: 'corda', terms: 4 };
  const goal = svg('path', { class: 'curve faint' });
  const made = svg('path', { class: 'curve' });
  const last = svg('path', { class: 'curve other' });
  const bars = svg('path', { class: 'curve other' });
  const rest = svg('path', { class: 'curve faint' });
  const numbers = el('div');
  const place = (x, value) => [20 + 760 * x, H - 50 - 150 * value];
  const points = law => Array.from({ length: 401 }, (_, i) => place(i / 400, law(i / 400)));
  const draw = () => {
    const { law, part } = SHAPES[set.shape];
    goal.setAttribute('d', trace([place(0, 0), ...points(law), place(1, 0)]));
    made.setAttribute('d', trace(points(x => sum(set.shape, set.terms, x))));
    last.setAttribute('d', trace(points(x => part(set.terms) * Math.sin(set.terms * Math.PI * x))));
    const sizes = Array.from({ length: MOST }, (_, i) => Math.abs(part(i + 1)));
    const top = Math.max(...sizes);
    const stand = ([from, to]) =>
      sizes
        .slice(from, to)
        .map((size, i) => {
          const x = 30 + ((from + i) * 750) / MOST;
          return `M${x.toFixed(1)} ${LOW - 10}V${(LOW - 10 - (size / top) * 96).toFixed(1)}`;
        })
        .join('');
    bars.setAttribute('d', stand([0, set.terms]));
    rest.setAttribute('d', stand([set.terms, MOST]));
    const most = Math.max(...Array.from({ length: 1001 }, (_, i) => sum(set.shape, set.terms, i / 1000)));
    numbers.replaceChildren(
      figures([
        [it`Errore quadratico medio`, percent(left(set.shape, set.terms), 2)],
        [it`Ultimo coefficiente`, number(part(set.terms), 3)],
        [it`Massimo della somma`, number(most, 3)],
      ]),
    );
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`Nel primo grafico si confrontano il profilo scelto e la somma parziale della serie di Fourier. La curva in ambra rappresenta l’ultimo termine aggiunto. Nel secondo grafico le barre indicano i moduli dei primi quaranta coefficienti e il colore ambra distingue i termini già inclusi nella somma.`,
    ),
    options(
      it`Forma`,
      Object.entries(SHAPES).map(([key, { text }]) => [key, text]),
      set.shape,
      value => {
        set.shape = value;
        draw();
      },
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H}`,
        role: 'img',
        'aria-label': it`Profilo del segnale e somma parziale della serie di Fourier`,
      },
      svg('path', { class: 'axis', d: `M0 ${H - 50}H${W}` }),
      goal,
      last,
      made,
    ),
    svg(
      'svg',
      { class: 'plot', viewBox: `0 0 ${W} ${LOW}`, role: 'img', 'aria-label': it`I coefficienti` },
      svg('path', { class: 'axis', d: `M0 ${LOW - 10}H${W}` }),
      rest,
      bars,
    ),
    numbers,
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Numero di sinusoidi`,
        min: 1,
        max: MOST,
        step: 1,
        value: set.terms,
        show: value => number(value, 0),
        change: value => {
          set.terms = value;
          draw();
        },
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Al crescere dell’ordine n dell’armonica, i coefficienti non nulli decrescono come 1/n² per la corda pizzicata e come 1/n per la rampa e per il profilo costante. Alla ricostruzione dell’impulso, largo un decimo dell’intervallo, contribuiscono numerose armoniche dispari. I coefficienti delle armoniche pari si annullano per simmetria.`,
    ),
  );
  draw();
}
