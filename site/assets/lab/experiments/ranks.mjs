// An image as the table of the amplitudes of two systems, rebuilt from the greatest terms of its decomposition.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { decomposed, rebuilt } from '../../figures/algebra/products.mjs';
import { figures, options, slider } from './controls.mjs';

const N = 32;
const [SIDE, GAP, LOW] = [320, 40, 130];
const middle = (N - 1) / 2;
/** A number between 0 and 1 for every whole number, always the same and without an evident order. */
function scattered(n) {
  let x = Math.imul(n, 0x9e3779b1);
  x = Math.imul(x ^ (x >>> 15), 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return ((x ^ (x >>> 16)) >>> 0) / 2 ** 32;
}
/** The brightness of every point, from 0 to 1, by row and column. */
export const IMAGES = {
  bande: (i, j) => ((i >> 2) % 2) * 0.6 + ((j >> 2) % 2) * 0.4,
  disco: (i, j) => (Math.hypot(i - middle, j - middle) < 11 ? 1 : 0),
  diagonale: (i, j) => (i === j ? 1 : 0),
  disordine: (i, j) => scattered(i * N + j + 1),
};
export const image = name =>
  Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => IMAGES[name](i, j)));
/** The share of the probability held by the first terms. */
export function held(terms, count) {
  const squares = terms.map(({ value }) => value ** 2);
  const sum = list => list.reduce((total, value) => total + value, 0);
  return sum(squares.slice(0, count)) / sum(squares);
}

export const title = it`Approssimazione di un’immagine a rango ridotto`;
export function mount(host) {
  const set = { name: 'disco', count: 3 };
  let [matrix, terms] = [[], []];
  const [left, right] = [0, SIDE + GAP].map(x =>
    svg('g', { transform: `translate(${x} 0)`, 'shape-rendering': 'crispEdges' }),
  );
  const bars = svg('g');
  const numbers = el('div');
  const paint = (host2, table) => {
    const cell = SIDE / N;
    host2.replaceChildren(
      ...table.flatMap((row, i) =>
        row.map((value, j) =>
          svg('rect', {
            class: 'point',
            x: j * cell,
            y: i * cell,
            width: cell,
            height: cell,
            'fill-opacity': Math.min(1, Math.max(0, value)).toFixed(3),
          }),
        ),
      ),
    );
  };
  const draw = () => {
    paint(right, rebuilt(terms, set.count));
    const wide = (2 * SIDE + GAP) / N;
    bars.replaceChildren(
      ...terms.map(({ value }, i) => {
        const tall = (value / terms[0].value) * (LOW - 20);
        return svg('rect', {
          class: i < set.count ? 'bars' : 'bars rest',
          x: i * wide + 2,
          y: LOW - tall,
          width: wide - 4,
          height: Math.max(tall, 0.5),
        });
      }),
    );
    numbers.replaceChildren(
      figures([
        [it`Frazione conservata della norma al quadrato`, percent(held(terms, set.count), 1), 'cool'],
        [it`Rango della matrice iniziale`, number(terms.filter(({ value }) => value > 1e-9).length, 0)],
        [it`Numeri da conservare`, number(set.count * 2 * N, 0)],
        [it`Pixel dell’immagine`, number(N * N, 0)],
      ]),
    );
  };
  const choose = name => {
    set.name = name;
    matrix = image(name);
    terms = decomposed(matrix);
    paint(left, matrix);
    draw();
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`L’immagine a sinistra è rappresentata da una matrice di ${N} righe e ${N} colonne. Le barre in basso indicano in ordine decrescente i valori singolari della matrice. Per ricostruire l’immagine a destra si sommano i termini della decomposizione associati ai valori singolari maggiori, indicati dalle barre piene.`,
    ),
    options(
      it`Immagine`,
      [
        ['bande', it`Bande`],
        ['disco', it`Disco`],
        ['diagonale', it`Diagonale`],
        ['disordine', it`Punti a caso`],
      ],
      set.name,
      choose,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${2 * SIDE + GAP} ${SIDE}`,
        role: 'img',
        'aria-label': it`L’immagine di partenza e quella ricostruita`,
      },
      left,
      right,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${2 * SIDE + GAP} ${LOW}`,
        role: 'img',
        'aria-label': it`Valori singolari della matrice`,
      },
      bars,
    ),
    numbers,
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Numero dei termini`,
        min: 1,
        max: N,
        step: 1,
        value: set.count,
        show: value => number(value, 0),
        change: value => {
          set.count = value;
          draw();
        },
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`La percentuale esprime la frazione della somma dei quadrati dei valori singolari che si conserva nella ricostruzione. Per ogni termine si memorizzano ${N} numeri per una colonna e ${N} per una riga, incorporando il valore singolare in uno dei due fattori. Con meno di ${N / 2} termini la ricostruzione richiede quindi meno numeri dell’immagine originale.`,
    ),
  );
  choose(set.name);
}
