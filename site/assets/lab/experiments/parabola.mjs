// A packet in the parabola of the oscillator, with ħ = m = ω = 1: its motion and the distribution of the quanta.
import { button, el, still, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { breathing, functions } from '../../figures/mechanics/oscillator.mjs';
import { figures, slider, trace } from './controls.mjs';

const LEVELS = 24;
/** The probabilities of the levels, for a gaussian at rest: width is compared with that of the lowest level. */
export function quanta({ away, width }, count = LEVELS) {
  const deviation = width * Math.SQRT1_2;
  const norm = (2 * Math.PI * deviation ** 2) ** -0.25;
  const step = 0.02;
  const sums = new Float64Array(count);
  for (let x = -10; x <= 10; x += step) {
    const value = norm * Math.exp(-((x - away) ** 2) / (4 * deviation ** 2));
    functions(x, count).forEach((one, n) => (sums[n] += one * value * step));
  }
  return Array.from(sums, one => one ** 2);
}
export const mean = ({ away, width }) => away ** 2 / 2 + (width ** 2 + width ** -2) / 4 - 0.5;

const [W, H, LOW] = [800, 260, 150];
const REACH = 7;
const TURN = 2 * Math.PI;
export const title = it`Evoluzione di un pacchetto nel potenziale armonico`;
export function mount(host) {
  const set = { away: 3, width: 1 };
  let angle = 0;
  let frame = 0;
  const base = H - 14;
  const across = x => ((x + REACH) / (2 * REACH)) * W;
  const cloud = svg('path', { class: 'curve' });
  const middle = svg('circle', { class: 'dot', r: 6, cy: base });
  const bars = svg('path', { class: 'curve other' });
  const numbers = el('div');
  const valley = Array.from({ length: 141 }, (_, i) => -REACH + (2 * REACH * i) / 140);
  const draw = () => {
    const deviation = breathing(set.width * Math.SQRT1_2, angle);
    const speed = breathing(Math.SQRT1_2 / set.width, angle);
    const place = set.away * Math.cos(angle);
    // The height is that of a packet of the narrowest width, so that the area is always the same.
    const top = 1 / (0.5 * Math.SQRT1_2 * Math.sqrt(TURN));
    cloud.setAttribute(
      'd',
      trace(
        Array.from({ length: 701 }, (_, i) => {
          const x = -REACH + (2 * REACH * i) / 700;
          const value = Math.exp(-((x - place) ** 2) / (2 * deviation ** 2)) / (deviation * Math.sqrt(TURN));
          return [across(x), base - ((H - 30) * value) / top];
        }),
      ),
    );
    middle.setAttribute('cx', across(place));
    numbers.replaceChildren(
      figures([
        [it`Tempo`, number(angle / TURN, 2) + ' ' + it`periodi`],
        [it`Larghezza Δx`, number(deviation, 2), 'cool'],
        [it`Prodotto Δx Δp`, number(deviation * speed, 2) + ' ħ'],
        [it`Numero medio di quanti`, number(mean(set), 2)],
      ]),
    );
  };
  const begin = () => {
    const list = quanta(set);
    const top = Math.max(...list);
    const foot = LOW - 12;
    const gap = W / LEVELS;
    bars.setAttribute(
      'd',
      list
        .map((p, n) => {
          const x = gap * (n + 0.2);
          const y = foot - ((LOW - 30) * p) / top;
          return `M${x.toFixed(1)} ${foot}V${y.toFixed(1)}h${(gap * 0.6).toFixed(1)}V${foot}`;
        })
        .join(''),
    );
    draw();
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    play.textContent = it`Avvia`;
  };
  const play = button(it`Avvia`, () => {
    if (frame) {
      stop();
      return;
    }
    play.textContent = it`Ferma`;
    let last = performance.now();
    const move = now => {
      angle = (angle + (now - last) * (still() ? 0.0005 : 0.0016)) % TURN;
      last = now;
      draw();
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
  });
  const change = key => value => {
    set[key] = value;
    angle = 0;
    begin();
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`Il primo grafico sovrappone la densità di probabilità al profilo parabolico del potenziale. Il punto indica la posizione della particella classica. Il secondo grafico riporta la probabilità di trovare l’oscillatore in ciascun livello, da 0 a ${LEVELS - 1}. Le unità di lunghezza e di quantità di moto sono rispettivamente √(ħ/mω) e √(ħmω).`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H}`,
        role: 'img',
        'aria-label': it`La densità di probabilità del pacchetto`,
      },
      svg('path', { class: 'axis', d: `M0 ${base}H${W}` }),
      svg('path', {
        class: 'axis',
        d: trace(valley.map(x => [across(x), base - ((H - 30) * x ** 2) / REACH ** 2])),
      }),
      cloud,
      middle,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${LOW}`,
        role: 'img',
        'aria-label': it`Distribuzione del numero di quanti`,
      },
      svg('path', { class: 'axis', d: `M0 ${LOW - 12}H${W}` }),
      bars,
    ),
    numbers,
    el('div', { class: 'tools' }, play),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Spostamento iniziale`,
        min: 0,
        max: 4,
        step: 0.1,
        value: set.away,
        show: value => number(value, 1),
        change: change('away'),
      }),
      slider({
        label: it`Larghezza in unità della larghezza naturale`,
        min: 0.5,
        max: 2,
        step: 0.05,
        value: set.width,
        show: value => number(value, 2),
        change: change('width'),
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Il potenziale è indipendente dal tempo, perciò le probabilità di occupazione dei livelli restano costanti durante il moto. Se la larghezza iniziale coincide con quella dello stato fondamentale, il pacchetto è uno stato coerente e il numero di quanti segue la distribuzione di Poisson. Se la larghezza è diversa e lo spostamento iniziale è nullo, la simmetria della funzione d’onda esclude i livelli dispari.`,
    ),
  );
  begin();
  return stop;
}
