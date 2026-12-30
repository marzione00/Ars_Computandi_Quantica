// An electron in two wells side by side: the levels are the eigenvalues of the matrix of a line of points, and the
// motion is that of the sum of the two lowest states.
import { button, el, still, svg } from '../../common/dom.mjs';
import { lowest } from '../../common/eigen.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { figures, slider, trace } from './controls.mjs';

const STEP = 0.025; // the distance between two points, in nanometres
const [WIDTH, OUTSIDE] = [1, 1.2]; // a well, and what is left beyond it, in nanometres
const DEPTH = 1; // electronvolts
const PUSH = 0.0380998; // ħ²/2m of the electron, in eV·nm²
const HALF_TURN = 2.0678338; // h/2, in eV·fs

/**
 * The two lowest states. barrier: its thickness in nanometres; tilt: how much higher the left well is, in electronvolts.
 * right: the matrix of the probability of being on the right, between the two states.
 */
export function solve({ barrier, tilt }) {
  const count = Math.round((2 * OUTSIDE + 2 * WIDTH + barrier) / STEP) - 1;
  const half = ((count + 1) * STEP) / 2;
  const places = Array.from({ length: count }, (_, i) => (i + 1) * STEP - half);
  const edge = barrier / 2;
  const potential = places.map(x => {
    const from = Math.abs(x) - edge;
    const near = Math.min(Math.abs(from), Math.abs(from - WIDTH)) < STEP / 4;
    const floor = x < 0 ? tilt : 0;
    if (near) return (DEPTH + floor) / 2; // a point on a wall belongs half to each side
    return from > 0 && from < WIDTH ? floor : DEPTH;
  });
  const beside = -PUSH / STEP ** 2;
  const states = lowest(
    potential.map(v => v - 2 * beside),
    beside,
    2,
  );
  const [one, two] = states.map(({ vector }) => vector);
  const over = (u, v) => places.reduce((sum, x, i) => sum + (x > 0 ? 1 : x === 0 ? 0.5 : 0) * u[i] * v[i], 0);
  return {
    energies: states.map(({ value }) => value),
    vectors: [one, two],
    right: [over(one, one), over(one, two), over(two, two)],
  };
}
/** The parts of the state that is as much as possible on the left, along the two lowest states. */
export function leftmost([a, b, d]) {
  const angle = Math.atan2(2 * b, a - d) / 2 + Math.PI / 2;
  return [Math.cos(angle), Math.sin(angle)];
}
/** The probability of the right half when the phases of the two parts differ by an angle. */
export const onRight = ([a, b, d], [p, q], phase) => a * p * p + d * q * q + 2 * b * p * q * Math.cos(phase);

const [W, H] = [800, 300];
export const title = it`Dinamica di una particella in una doppia buca`;
export function mount(host) {
  const set = { barrier: 0.8, tilt: 0 };
  let found = null;
  let parts = null;
  let phase = 0;
  let frame = 0;
  const edge = svg('path', { class: 'axis', 'stroke-width': 2 });
  const levels = svg('path', { class: 'grid' });
  const cloud = svg('path', { class: 'curve' });
  const chance = svg('path', { class: 'curve other' });
  const numbers = el('div');
  const height = energy => H - 24 - energy * 190;
  const across = i => ((i + 1) / (found.vectors[0].length + 1)) * W;
  const draw = () => {
    const [one, two] = found.vectors;
    const [p, q] = parts;
    const base = height((found.energies[0] + found.energies[1]) / 2);
    cloud.setAttribute(
      'd',
      trace(
        one.map((u, i) => {
          const v = two[i];
          const density = (p * p * u * u + q * q * v * v + 2 * p * q * u * v * Math.cos(phase)) / STEP;
          return [across(i), base - 70 * density];
        }),
      ),
    );
    const now = onRight(found.right, parts, phase);
    const most = Math.max(onRight(found.right, parts, Math.PI), onRight(found.right, parts, 0));
    const gap = found.energies[1] - found.energies[0];
    numbers.replaceChildren(
      figures([
        [it`Separazione fra i livelli`, number(1000 * gap, gap < 0.001 ? 3 : 2) + ' meV'],
        [
          it`Tempo fino al primo massimo`,
          HALF_TURN / gap < 1000
            ? number(HALF_TURN / gap, 0) + ' fs'
            : number(HALF_TURN / gap / 1000, 2) + ' ps',
        ],
        [it`Probabilità a destra`, percent(now, 0), 'cool'],
        [it`Massimo raggiungibile`, percent(most, 0)],
      ]),
    );
    here.setAttribute('d', `M${((phase / (4 * Math.PI)) * W).toFixed(1)} 0V80`);
  };
  const here = svg('path', { class: 'axis' });
  const begin = () => {
    found = solve(set);
    parts = leftmost(found.right);
    const place = x => (x / (2 * OUTSIDE + 2 * WIDTH + set.barrier)) * W;
    const profile = [
      [OUTSIDE, set.tilt],
      [OUTSIDE + WIDTH, DEPTH],
      [OUTSIDE + WIDTH + set.barrier, 0],
      [OUTSIDE + 2 * WIDTH + set.barrier, DEPTH],
    ];
    const line = [[0, height(DEPTH)]];
    for (const [x, v] of profile) line.push([place(x), line.at(-1)[1]], [place(x), height(v)]);
    line.push([W, height(DEPTH)]);
    edge.setAttribute('d', trace(line));
    levels.setAttribute('d', found.energies.map(value => `M0 ${height(value).toFixed(1)}H${W}`).join(''));
    chance.setAttribute(
      'd',
      trace(
        Array.from({ length: 161 }, (_, i) => [
          (i / 160) * W,
          78 - 74 * onRight(found.right, parts, (4 * Math.PI * i) / 160),
        ]),
      ),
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
      phase = (phase + (now - last) * (still() ? 0.0006 : 0.0016)) % (4 * Math.PI);
      last = now;
      draw();
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
  });
  const change = key => value => {
    set[key] = value;
    phase = 0;
    begin();
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`Le due buche in cui si muove l’elettrone sono larghe un nanometro ciascuna e, quando i fondi sono alla stessa quota, hanno entrambe profondità di 1 eV. Nel primo grafico sono rappresentati il potenziale, i due livelli di energia più bassi e la densità di probabilità. Nel secondo si segue per due periodi la probabilità di trovare l’elettrone a destra.`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H}`,
        role: 'img',
        'aria-label': it`Il potenziale e la densità di probabilità`,
      },
      levels,
      edge,
      cloud,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} 82`,
        role: 'img',
        'aria-label': it`Probabilità di trovare l’elettrone nella metà destra in funzione del tempo`,
      },
      svg('path', { class: 'grid', d: `M0 4H${W}M0 41H${W}M0 78H${W}` }),
      chance,
      here,
    ),
    numbers,
    el('div', { class: 'tools' }, play),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Spessore della barriera`,
        min: 0.2,
        max: 1.6,
        step: 0.1,
        value: set.barrier,
        show: value => number(value, 1) + ' nm',
        change: change('barrier'),
      }),
      slider({
        label: it`Innalzamento del fondo della buca sinistra`,
        min: 0,
        max: 40,
        step: 1,
        value: 0,
        show: value => number(value, 0) + ' meV',
        change: value => change('tilt')(value / 1000),
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Fra le sovrapposizioni dei due autostati di energia più bassa, lo stato iniziale è quello che rende massima la probabilità di trovare l’elettrone a sinistra. La separazione fra i livelli determina il tempo necessario perché la probabilità a destra raggiunga il primo massimo. La durata della riproduzione rimane fissa anche quando cambia il periodo del moto. Alzando il fondo della buca sinistra si riduce la probabilità massima di passaggio.`,
    ),
  );
  begin();
  return stop;
}
