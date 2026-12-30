// A spin under a signal: the probability of the other level along the time, and for all the frequencies.
import { el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { passage } from '../../figures/mechanics/spin.mjs';
import { figures, slider, trace } from './controls.mjs';

const [W, H] = [800, 190];
const LONG = 4; // the longest signal, in units of π/Ω
const FAR = 6; // the greatest difference of frequency, in units of Ω
export const title = it`Risonanza di uno spin in un campo magnetico`;
export function mount(host) {
  const set = { detuning: 0, time: 1 };
  const down = p => H - 14 - (H - 32) * p;
  const inTime = svg('path', { class: 'curve' });
  const inFrequency = svg('path', { class: 'curve other' });
  const spots = [0, 1].map(() => svg('circle', { class: 'dot', r: 6 }));
  const numbers = el('div');
  const draw = () => {
    const parts = Array.from({ length: 801 }, (_, i) => i / 800);
    inTime.setAttribute('d', trace(parts.map(s => [s * W, down(passage(s * LONG * Math.PI, set.detuning))])));
    inFrequency.setAttribute(
      'd',
      trace(parts.map(s => [s * W, down(passage(set.time * Math.PI, (2 * s - 1) * FAR))])),
    );
    const now = passage(set.time * Math.PI, set.detuning);
    const places = [(set.time / LONG) * W, ((set.detuning / FAR + 1) / 2) * W];
    spots.forEach((spot, i) => {
      spot.setAttribute('cx', places[i]);
      spot.setAttribute('cy', down(now));
    });
    numbers.replaceChildren(
      figures([
        [it`Probabilità di 1`, percent(now), 'cool'],
        [it`Massimo raggiungibile`, percent(1 / (1 + set.detuning ** 2))],
        [it`Velocità angolare`, number(Math.hypot(1, set.detuning), 2) + ' Ω'],
        [it`Angolo percorso`, number(set.time * 180 * Math.hypot(1, set.detuning), 0) + '°'],
      ]),
    );
  };
  const change = key => value => {
    set[key] = value;
    draw();
  };
  const plot = (label, lines, ...curves) =>
    svg(
      'svg',
      { class: 'plot', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': label },
      svg('path', { class: 'axis', d: `M0 ${down(0)}H${W}M0 ${down(1)}H${W}${lines}` }),
      ...curves,
    );
  host.replaceChildren(
    el(
      'p',
      {},
      it`Lo spin parte dal livello 0. Indicata con Ω la pulsazione di Rabi alla risonanza, il primo grafico mostra come varia fino al tempo 4π/Ω la probabilità di trovare lo spin nel livello 1. Nel secondo grafico si fissa la durata dell’impulso e si confrontano le probabilità finali al variare dello scarto dalla risonanza fra −6Ω e 6Ω.`,
    ),
    plot(
      it`Probabilità di occupazione del livello 1 nel tempo`,
      [1, 2, 3].map(n => `M${(n * W) / LONG} 0V${H}`).join(''),
      inTime,
      spots[0],
    ),
    plot(
      it`Probabilità finale di occupazione del livello 1 in funzione dello scarto dalla risonanza`,
      `M${W / 2} 0V${H}`,
      inFrequency,
      spots[1],
    ),
    numbers,
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Scarto dalla risonanza`,
        min: -FAR,
        max: FAR,
        step: 0.1,
        value: set.detuning,
        show: value => number(value, 1) + ' Ω',
        change: change('detuning'),
      }),
      slider({
        label: it`Durata dell’impulso`,
        min: 0.05,
        max: LONG,
        step: 0.05,
        value: set.time,
        show: value => number(value, 2) + ' π/Ω',
        change: change('time'),
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      it`In risonanza un impulso di durata π/Ω trasferisce lo spin nel livello 1 con certezza, mentre un impulso di durata 2π/Ω lo riporta al livello 0. Nel secondo grafico, per uno scarto nullo dalla risonanza, la probabilità di occupare il livello 1 passa quindi dal 100% allo 0%.`,
    ),
  );
  draw();
}
