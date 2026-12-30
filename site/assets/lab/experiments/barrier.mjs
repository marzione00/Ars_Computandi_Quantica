// An electron against one barrier or two: the stationary state for an energy, and the transmission for all of them.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { scatter } from '../../figures/mechanics/scattering.mjs';
import { figures, options, slider, trace } from './controls.mjs';

const [HEIGHT, GAP] = [1, 1]; // electronvolts, and nanometres between two barriers
/** The flat pieces of the potential, with the middle at zero. */
export function obstacles({ thick, count }) {
  if (count === 1) return [[-thick / 2, thick / 2, HEIGHT]];
  const edge = GAP / 2;
  return [
    [-edge - thick, -edge, HEIGHT],
    [-edge, edge, 0],
    [edge, edge + thick, HEIGHT],
  ];
}

/** A probability, with a power of ten when it is very small. */
export function small(value) {
  if (value >= 1e-3) return number(value, 3);
  const power = Math.floor(Math.log10(value) + 0.022); // 9,95 is written as 10
  const digits = [...String(-power)].map(digit => '⁰¹²³⁴⁵⁶⁷⁸⁹'[digit]).join('');
  return `${number(value / 10 ** power, 1)} · 10⁻${digits}`;
}

const [W, H, LOW] = [800, 270, 210];
const REACH = 5; // nanometres on each side
const [LEAST, MOST, FLOOR] = [0.02, 2, -8]; // energies, and the lowest power of ten of the second diagram
export const title = it`Trasmissione di un elettrone attraverso una o due barriere di potenziale`;
export function mount(host) {
  const set = { energy: 0.5, thick: 0.5, count: 1 };
  const across = x => ((x + REACH) / (2 * REACH)) * W;
  const base = H - 14;
  const along = energy => ((energy - LEAST) / (MOST - LEAST)) * W;
  const down = through => 12 + (Math.max(FLOOR, Math.log10(through)) / FLOOR) * (LOW - 24);
  const potential = svg('path', { class: 'curve other' });
  const cloud = svg('path', { class: 'curve' });
  const law = svg('path', { class: 'curve' });
  const mark = svg('circle', { class: 'dot', r: 6 });
  const numbers = el('div');
  const draw = () => {
    const pieces = obstacles(set);
    const { through, back, size } = scatter(set.energy, pieces);
    const places = Array.from({ length: 801 }, (_, i) => -REACH + (2 * REACH * i) / 800);
    const values = places.map(size);
    const top = Math.max(4, ...values);
    cloud.setAttribute('d', trace(places.map((x, i) => [across(x), base - ((H - 40) * values[i]) / top])));
    potential.setAttribute(
      'd',
      trace(
        [
          [0, base],
          ...pieces.flatMap(([from, to, height]) =>
            [from, to].map(x => [across(x), base - ((H - 40) * height) / 2]),
          ),
          [W, base],
        ].flatMap((point, i, list) => {
          // The walls are vertical: between two heights the line goes up or down at the same place.
          const next = list[i + 1];
          if (!next || next[1] === point[1]) return [point];
          return i === 0 ? [point, [next[0], point[1]]] : [point, [point[0], next[1]]];
        }),
      ),
    );
    mark.setAttribute('cx', along(set.energy));
    mark.setAttribute('cy', down(through));
    const rate = 5.1231673 * Math.sqrt(Math.abs(HEIGHT - set.energy));
    numbers.replaceChildren(
      figures([
        [it`Trasmissione`, small(through), 'cool'],
        [it`Riflessione`, number(back, 3)],
        [it`Densità massima`, number(Math.max(...values), 1)],
        set.energy < HEIGHT
          ? [it`Lunghezza di decadimento 1/κ`, number(1 / rate, 2) + ' nm']
          : [it`Onda sulla barriera`, rate ? number((2 * Math.PI) / rate, 2) + ' nm' : '∞'],
      ]),
    );
  };
  const begin = () => {
    const pieces = obstacles(set);
    law.setAttribute(
      'd',
      trace(
        Array.from({ length: 1601 }, (_, i) => {
          const energy = LEAST + ((MOST - LEAST) * i) / 1600;
          return [along(energy), down(scatter(energy, pieces).through)];
        }),
      ),
    );
    draw();
  };
  const change = key => value => {
    set[key] = value;
    if (key === 'energy') draw();
    else begin();
  };
  const powers = [0, -2, -4, -6, -8];
  host.replaceChildren(
    el(
      'p',
      {},
      it`Per un elettrone incidente da sinistra, il primo grafico mostra la densità di probabilità dello stato stazionario insieme al profilo del potenziale, tracciato in ambra. Ogni barriera è alta 1 eV. Nel secondo grafico si legge il coefficiente di trasmissione per energie fino a 2 eV. Scendendo di un intervallo sulla scala logaritmica si passa a un valore cento volte più piccolo.`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H}`,
        role: 'img',
        'aria-label': it`Densità di probabilità e profilo del potenziale`,
      },
      svg('path', { class: 'axis', d: `M0 ${base}H${W}` }),
      potential,
      cloud,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${LOW}`,
        role: 'img',
        'aria-label': it`Coefficiente di trasmissione in funzione dell’energia`,
      },
      svg('path', {
        class: 'axis',
        d: powers.map(power => `M0 ${down(10 ** power)}H${W}`).join('') + `M${along(HEIGHT)} 0V${LOW}`,
      }),
      law,
      mark,
    ),
    numbers,
    options(
      it`Numero delle barriere`,
      [
        [1, it`Una barriera`],
        [2, it`Due barriere`],
      ],
      set.count,
      change('count'),
    ),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Energia dell’elettrone`,
        min: LEAST,
        max: MOST,
        step: 0.005,
        value: set.energy,
        show: value => number(value, 3) + ' eV',
        change: change('energy'),
      }),
      slider({
        label: it`Spessore di ogni barriera`,
        min: 0.1,
        max: 1.5,
        step: 0.05,
        value: set.thick,
        show: value => number(value, 2) + ' nm',
        change: change('thick'),
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Fra due barriere distanti un nanometro si forma una buca. In prossimità dei suoi livelli di energia le onde riflesse più volte fra le barriere interferiscono costruttivamente e la densità di probabilità nella buca aumenta. A queste risonanze corrispondono i picchi stretti del secondo grafico. La probabilità di attraversare entrambe le barriere può allora avvicinarsi a uno anche se la trasmissione attraverso una sola barriera è molto bassa.`,
    ),
  );
  begin();
}
