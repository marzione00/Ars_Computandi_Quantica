// The two slits: single arrivals and distribution, with a detector that may record the path.
// Model: far field (Fraunhofer), thin plane wave, two equal slits. The overlap of the two states of the detector,
// cos α, multiplies the interference term.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { random } from '../../circuit/run.mjs';
import { figures, slider } from './controls.mjs';

const HALF = 40; // millimetres of screen on each side
const BINS = 160;
const sinc = x => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x);
// Lengths: wavelength in nm, width and distance in µm, screen at 1 m, position in mm.
export function intensity(x, { wave, width, gap, overlap }) {
  const k = (Math.PI * (x * 1e-3)) / (wave * 1e-9);
  return sinc(k * width * 1e-6) ** 2 * (1 + overlap * Math.cos(2 * k * gap * 1e-6));
}
export function distribution(set, bins = BINS) {
  const fine = 8;
  const p = Array.from({ length: bins }, (_, i) => {
    let sum = 0;
    for (let k = 0; k < fine; k++) sum += intensity(-HALF + ((i + (k + 0.5) / fine) / bins) * 2 * HALF, set);
    return sum;
  });
  const total = p.reduce((a, b) => a + b, 0);
  return p.map(value => value / total);
}
export const title = it`Interferenza da due fenditure`;
export function mount(host) {
  const set = { wave: 550, width: 20, gap: 80, overlap: 1 };
  const [W, H] = [800, 190];
  const canvas = el('canvas', {
    width: W * 2,
    height: 110 * 2,
    class: 'screen',
    role: 'img',
    'aria-label': it`Schermo con i singoli arrivi`,
  });
  const paint = canvas.getContext('2d');
  const curve = svg('path', { class: 'curve' });
  const bars = svg('path', { class: 'bars' });
  const numbers = el('div');
  let p = [];
  let counts = [];
  let total = 0;
  let next = random(7);
  let timer = 0;
  const draw = () => {
    // The scale holds both the prediction and the tallest bar, which after few arrivals rises well above it.
    const top = Math.max(...p, ...counts.map(count => count / (total || 1))) * 1.12;
    curve.setAttribute(
      'd',
      p
        .map(
          (value, i) =>
            `${i ? 'L' : 'M'}${(((i + 0.5) / BINS) * W).toFixed(1)} ${(H - (value / top) * H).toFixed(1)}`,
        )
        .join(''),
    );
    bars.setAttribute(
      'd',
      total
        ? counts
            .map(
              (count, i) =>
                `M${(i / BINS) * W + 0.6} ${H}V${(H - (count / total / top) * H).toFixed(1)}h${W / BINS - 1.2}V${H}Z`,
            )
            .join('')
        : '',
    );
    const spacing = ((set.wave * 1e-9) / (set.gap * 1e-6)) * 1e3;
    numbers.replaceChildren(
      figures([
        [it`Arrivi`, whole(total)],
        [it`Distanza fra le frange`, number(spacing, 2) + ' mm'],
        [it`Contrasto delle frange`, number(set.overlap, 2), set.overlap < 0.02 ? 'cool' : ''],
      ]),
    );
  };
  const clear = () => {
    p = distribution(set);
    counts = new Array(BINS).fill(0);
    total = 0;
    next = random(7);
    paint.fillStyle = '#0a0e11';
    paint.fillRect(0, 0, canvas.width, canvas.height);
    draw();
  };
  const arrive = many => {
    paint.fillStyle = many > 1000 ? 'rgba(255, 217, 138, 0.35)' : 'rgba(255, 217, 138, 0.85)';
    for (let k = 0; k < many; k++) {
      let u = next();
      let bin = 0;
      while (bin < BINS - 1 && (u -= p[bin]) > 0) bin++;
      counts[bin]++;
      const size = many > 1000 ? 1.5 : 3;
      paint.fillRect(((bin + next()) / BINS) * canvas.width, 6 + next() * (canvas.height - 12), size, size);
    }
    total += many;
    draw();
  };
  const play = button(it`Un arrivo alla volta`, () => {
    if (timer) {
      clearInterval(timer);
      timer = 0;
    } else timer = setInterval(() => arrive(total < 40 ? 1 : 6), 60);
    play.textContent = timer ? it`Ferma` : it`Un arrivo alla volta`;
  });
  const control = (key, label, min, max, step, unit) =>
    slider({
      label,
      min,
      max,
      step,
      value: set[key],
      show: value => number(value, 0) + ' ' + unit,
      change: value => {
        set[key] = value;
        clear();
      },
    });
  host.replaceChildren(
    el(
      'p',
      {},
      it`All’aumentare del numero di particelle rivelate la distribuzione degli arrivi sullo schermo si avvicina al profilo teorico. Il contrasto delle frange dipende dal grado di sovrapposizione fra gli stati del rivelatore associati ai due cammini.`,
    ),
    canvas,
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H + 24}`,
        role: 'img',
        'aria-label': it`Distribuzione degli arrivi e profilo teorico`,
      },
      bars,
      curve,
      svg('path', { class: 'axis', d: `M0 ${H}H${W}` }),
      [-40, -20, 0, 20, 40].map(x =>
        svg(
          'text',
          {
            class: 'note',
            x: ((x + HALF) / (2 * HALF)) * W,
            y: H + 17,
            'text-anchor': x === -HALF ? 'start' : x === HALF ? 'end' : 'middle',
          },
          `${number(x)} mm`,
        ),
      ),
    ),
    numbers,
    el(
      'div',
      { class: 'tools' },
      play,
      button('+100', () => arrive(100)),
      button('+10 000', () => arrive(10000)),
      button(it`Azzera`, clear),
    ),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Angolo fra gli stati del rivelatore`,
        min: 0,
        max: 90,
        step: 5,
        value: 0,
        show: value => number(value) + '°',
        change: value => {
          set.overlap = Math.cos((value * Math.PI) / 180);
          clear();
        },
      }),
      control('gap', it`Distanza fra le fenditure`, 40, 200, 10, 'µm'),
      control('width', it`Larghezza di ciascuna fenditura`, 10, 40, 5, 'µm'),
      control('wave', it`Lunghezza d’onda`, 400, 700, 10, 'nm'),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Sulle fenditure incide un’onda piana e lo schermo si trova a un metro di distanza. Il profilo teorico è calcolato nell’approssimazione di campo lontano. Per un angolo di 0° gli stati del rivelatore coincidono e i due cammini sono indistinguibili. A 90° gli stati sono ortogonali e le frange scompaiono anche se nessuno legge il rivelatore.`,
    ),
  );
  clear();
  arrive(100);
  return () => clearInterval(timer);
}
