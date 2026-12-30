// A free electron: a gaussian packet whose first width and wave number can be chosen, with its two distributions.
import { button, el, still, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { figures, slider, trace } from './controls.mjs';

const PACE = 0.1157676; // ħ/m of the electron, in nm²/fs
/** The wave of the packet: its real part and the square of its size, at a place (nm) and a time (fs). */
export function packet({ width, number: k }, x, time) {
  const s = (PACE * time) / (2 * width ** 2); // the complex width is σ²(1 + is)
  const away = x - PACE * k * time;
  const size = 1 + s * s;
  const height = (2 * Math.PI * width ** 2 * size) ** -0.25;
  const fall = -(away ** 2) / (4 * width ** 2 * size);
  const phase = -s * fall + k * (x - (PACE * k * time) / 2) - Math.atan(s) / 2;
  const amplitude = height * Math.exp(fall);
  return [amplitude * Math.cos(phase), amplitude ** 2, amplitude * Math.sin(phase)];
}
export const widthAt = (width, time) => Math.hypot(width, (PACE * time) / (2 * width));

const [W, H, LOW] = [800, 260, 120];
const [FROM, TO, END] = [-10, 60, 100]; // nanometres, and femtoseconds
const MOST = 8; // the greatest wave number shown, in 1/nm
export const title = it`Dispersione del pacchetto d’onda di un elettrone libero`;
export function mount(host) {
  const set = { width: 1, number: 4 };
  let time = 0;
  let frame = 0;
  const real = svg('path', { class: 'curve faint' });
  const cloud = svg('path', { class: 'curve' });
  const middle = svg('path', { class: 'axis' });
  const momentum = svg('path', { class: 'curve other' });
  const numbers = el('div');
  const across = x => ((x - FROM) / (TO - FROM)) * W;
  const draw = () => {
    const places = Array.from({ length: 1401 }, (_, i) => FROM + ((TO - FROM) * i) / 1400);
    const values = places.map(x => packet(set, x, time));
    // The heights are referred to the first maximum, so that the fall is seen.
    const top = packet(set, 0, 0)[1];
    const base = H - 90;
    cloud.setAttribute('d', trace(places.map((x, i) => [across(x), base - 150 * (values[i][1] / top)])));
    real.setAttribute(
      'd',
      trace(places.map((x, i) => [across(x), base - (70 * values[i][0]) / Math.sqrt(top)])),
    );
    middle.setAttribute('d', `M${across(PACE * set.number * time).toFixed(1)} 0V${H}`);
    const spread = widthAt(set.width, time);
    numbers.replaceChildren(
      figures([
        [it`Tempo`, number(time, 0) + ' fs'],
        [it`Larghezza Δx`, number(spread, 2) + ' nm', 'cool'],
        [it`Larghezza Δp`, number(1 / (2 * set.width), 2) + ' ħ/nm'],
        [it`Prodotto Δx Δp`, number(spread / (2 * set.width), 2) + ' ħ'],
      ]),
    );
  };
  const begin = () => {
    const spread = 1 / (2 * set.width);
    momentum.setAttribute(
      'd',
      trace(
        Array.from({ length: 401 }, (_, i) => {
          const k = -MOST + (2 * MOST * i) / 400;
          return [(i / 400) * W, LOW - 10 - 100 * Math.exp(-((k - set.number) ** 2) / (2 * spread ** 2))];
        }),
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
    if (time >= END) time = 0;
    play.textContent = it`Ferma`;
    let last = performance.now();
    const move = now => {
      time = Math.min(END, time + (now - last) * (still() ? 0.004 : 0.012));
      last = now;
      draw();
      if (time < END) frame = requestAnimationFrame(move);
      else stop();
    };
    frame = requestAnimationFrame(move);
  });
  const change = key => value => {
    set[key] = value;
    time = 0;
    begin();
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`Nel primo grafico la curva blu rappresenta la densità di probabilità su un intervallo di 70 nm e il tratteggio la parte reale della funzione d’onda. La retta verticale indica la posizione della particella classica. Nel secondo grafico si legge la distribuzione dei numeri d’onda fra −8 e 8 nm⁻¹.`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H}`,
        role: 'img',
        'aria-label': it`La densità di probabilità dell’elettrone`,
      },
      svg('path', { class: 'axis', d: `M0 ${H - 90}H${W}` }),
      middle,
      real,
      cloud,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${LOW}`,
        role: 'img',
        'aria-label': it`La distribuzione dei numeri d’onda`,
      },
      svg('path', { class: 'axis', d: `M0 ${LOW - 10}H${W}M${W / 2} 0V${LOW}` }),
      momentum,
    ),
    numbers,
    el('div', { class: 'tools' }, play),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Larghezza iniziale`,
        min: 0.4,
        max: 4,
        step: 0.1,
        value: set.width,
        show: value => number(value, 1) + ' nm',
        change: change('width'),
      }),
      slider({
        label: it`Numero d’onda medio`,
        min: 0,
        max: 5,
        step: 0.5,
        value: set.number,
        show: value => number(value, 1) + ' nm⁻¹',
        change: change('number'),
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Durante la propagazione le componenti più veloci del pacchetto precedono le altre, per cui le oscillazioni della parte reale della funzione d’onda diventano più fitte nella regione anteriore e più rade in quella posteriore. La distribuzione dei numeri d’onda resta invariata perché sulla particella non agiscono forze.`,
    ),
  );
  begin();
  return stop;
}
