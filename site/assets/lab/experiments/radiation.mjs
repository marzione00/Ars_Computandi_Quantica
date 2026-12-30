// The radiation of a black body as three laws foresee it: Planck, Wien, and the equipartition of the energy.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { figures, slider, trace } from './controls.mjs';

const SECOND = 14387.77; // the constant hc/k, in micrometres by kelvin
/** The energy for each interval of wavelength, up to a factor that is the same for the three laws. */
export const LAWS = {
  planck: (wave, heat) => wave ** -5 / Math.expm1(SECOND / (wave * heat)),
  wien: (wave, heat) => wave ** -5 * Math.exp(-SECOND / (wave * heat)),
  classical: (wave, heat) => (wave ** -4 * heat) / SECOND,
};
/** The wavelength of the greatest emission, in micrometres. */
export const peak = heat => 2897.77 / heat;
/** The part of the energy that is emitted between two wavelengths, by the series of the integral of Planck's law. */
export function share(from, to, heat) {
  const above = wave => {
    const x = SECOND / (wave * heat);
    let sum = 0;
    for (let n = 1; n < 200; n++)
      sum += (Math.exp(-n * x) / n) * (x ** 3 + (3 * x * x) / n + (6 * x) / n ** 2 + 6 / n ** 3);
    return (15 / Math.PI ** 4) * sum;
  };
  return above(to) - above(from);
}
const [W, H] = [800, 260];
const LONGEST = 6; // micrometres on the drawing
const VISIBLE = [0.38, 0.75];

export const title = it`Spettro di emissione del corpo nero`;
export function mount(host) {
  const set = { heat: 3000, wave: 2 };
  const across = wave => (wave / LONGEST) * W;
  const lines = {
    classical: svg('path', { class: 'curve faint' }),
    wien: svg('path', { class: 'curve other' }),
    planck: svg('path', { class: 'curve' }),
  };
  const here = svg('path', { class: 'axis' });
  const numbers = el('div');
  const draw = () => {
    const top = LAWS.planck(peak(set.heat), set.heat) * 1.2;
    for (const [name, line] of Object.entries(lines)) {
      const points = [];
      for (let wave = 0.02; wave <= LONGEST + 1e-9; wave += 0.02) {
        const value = LAWS[name](wave, set.heat) / top;
        if (value < 1.05) points.push([across(wave), H - value * H]);
      }
      line.setAttribute('d', trace(points));
    }
    here.setAttribute('d', `M${across(set.wave).toFixed(1)} 0V${H}`);
    const ratio = name => LAWS[name](set.wave, set.heat) / LAWS.planck(set.wave, set.heat);
    numbers.replaceChildren(
      figures([
        [it`Lunghezza d’onda del massimo`, number(peak(set.heat), 2) + ' µm'],
        [it`Frazione di energia nel visibile`, percent(share(...VISIBLE, set.heat), 1)],
        [it`Wien rispetto a Planck`, percent(ratio('wien'), 1), 'cool'],
        [it`Equipartizione rispetto a Planck`, number(ratio('classical'), 2)],
      ]),
    );
  };
  const legend = [
    ['curve', 'Planck'],
    ['curve other', 'Wien'],
    ['curve faint', it`Equipartizione`],
  ];
  const control = (key, label, min, max, step, show) =>
    slider({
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
  host.replaceChildren(
    el(
      'p',
      {},
      it`Le tre curve descrivono lo spettro di emissione del corpo nero secondo le leggi di Planck e di Wien e il principio classico di equipartizione. Al variare della temperatura cambia anche la scala verticale, in modo che il massimo della curva di Planck rimanga alla stessa altezza sul grafico.`,
    ),
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${W} ${H + 24}`,
        role: 'img',
        'aria-label': it`Spettri di emissione previsti dalle tre leggi`,
      },
      svg('rect', {
        class: 'visible',
        x: across(VISIBLE[0]),
        y: 0,
        width: across(VISIBLE[1] - VISIBLE[0]),
        height: H,
      }),
      here,
      Object.values(lines),
      svg('path', { class: 'axis', d: `M0 ${H}H${W}` }),
      legend.map(([name, text], i) => [
        svg('path', { class: name, d: `M590 ${24 + 24 * i}h34` }),
        svg('text', { class: 'note', x: 634, y: 28 + 24 * i }, text),
      ]),
      [1, 2, 3, 4, 5, 6].map(wave =>
        svg(
          'text',
          { class: 'note', x: across(wave), y: H + 17, 'text-anchor': wave === LONGEST ? 'end' : 'middle' },
          `${wave} µm`,
        ),
      ),
    ),
    numbers,
    el(
      'div',
      { class: 'sliders' },
      control('heat', it`Temperatura`, 800, 6000, 100, value => number(value, 0) + ' K'),
      control('wave', it`Lunghezza d’onda del confronto`, 0.4, 6, 0.1, value => number(value, 1) + ' µm'),
    ),
    el(
      'p',
      { class: 'aside' },
      it`La fascia chiara delimita la regione visibile dello spettro. Al tendere a zero della lunghezza d’onda, la previsione classica cresce senza limite ed esce dalla scala del grafico. Alle grandi lunghezze d’onda la curva classica si avvicina a quella di Planck, da cui si discosta invece la curva di Wien.`,
    ),
  );
  draw();
}
