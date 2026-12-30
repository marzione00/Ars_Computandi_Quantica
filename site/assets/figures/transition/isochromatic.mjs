// The measures of Rubens and Kurlbaum at a wavelength of 51.2 micrometres, and the three laws that they compared.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';

/** Table II of their paper: temperature in degrees Celsius, deflection of the instrument. */
export const MEASURES = [
  [20, 0],
  [250, 31.0],
  [500, 64.5],
  [750, 98.1],
  [1000, 132],
  [1250, 164.5],
  [1500, 196.8],
];
const SECOND = 14388; // the constant hc/k, in micrometres by kelvin
const WAVE = 51.2;
const ZERO = 273;
/** How the intensity depends on the absolute temperature, up to a factor; q stands for hc/(λkT). */
const LAWS = {
  wien: q => Math.exp(-q),
  rayleigh: q => Math.exp(-q) / q,
  planck: q => 1 / (Math.exp(q) - 1),
};
/** The deflection that a law foresees, on the scale of the paper: 0 at 20 °C and 132 at 1000 °C. */
export function foreseen(name, celsius) {
  const value = degrees => LAWS[name](SECOND / (WAVE * (degrees + ZERO)));
  return (132 * (value(celsius) - value(20))) / (value(1000) - value(20));
}
const [LONG, TALL] = [400, 150];
// The temperature goes up to the right of the drawing, so that what grows with it is seen to rise.
const at = (celsius, deflection) => [40, 24 + LONG * (1 - celsius / 1560), (deflection / 200) * TALL];

export function figure() {
  const scene = new Scene(it`Le misure di Rubens e Kurlbaum a 51,2 micrometri e le previsioni di tre leggi`);
  scene.board([130, LONG + 48]);
  scene.wire([at(0, 0), at(1560, 0)], 'axis');
  scene.wire([at(0, 0), at(0, 215)], 'axis');
  for (const celsius of [0, 500, 1000, 1500])
    scene.engrave([84, at(celsius, 0)[1], 0], String(celsius), { size: 19, name: 'quiet' });
  scene.plate(at(780, 0), [90, 120], it`Temperatura, °C`);
  scene.plate(at(0, 180), [-30, -50], it`Deviazione, mm`);
  for (const [celsius, seen] of MEASURES) scene.wire([at(celsius, 0), at(celsius, seen)], 'axis');
  const curve = (name, colour) =>
    scene.wire(
      Array.from({ length: 75 }, (_, i) => at(20 + 20 * i, foreseen(name, 20 + 20 * i))),
      `curve ${colour}`,
    );
  const curves = [curve('wien', 'amber'), curve('rayleigh', 'teal'), curve('planck', 'blue')];
  scene.above(() => MEASURES.forEach(([celsius, seen]) => scene.ball(at(celsius, seen), 5, 'green')));
  scene.key(
    [40, 560, 390],
    [
      ['green', it`Misure`],
      ['amber', 'Wien'],
      ['teal', 'Rayleigh'],
      ['blue', 'Planck'],
    ],
  );
  const last = MEASURES.at(-1);
  const end = name => number(foreseen(name, last[0]), 0);
  const steps = [
    it`Alla lunghezza d’onda di 51,2 micrometri le deviazioni dello strumento misurate da Rubens e Kurlbaum crescono quasi linearmente con la temperatura fra 20 °C e 1500 °C.`,
    it`La curva di Wien passa per il punto misurato a 1000 °C e si appiattisce alle temperature superiori. A 1500 °C la legge di Wien prevede una deviazione di ${end('wien')} mm contro i ${number(last[1], 1)} mm osservati.`,
    it`Fra 20 °C e 1000 °C la curva di Rayleigh passa al di sotto dei punti intermedi, mentre a 1500 °C la deviazione prevista di ${end('rayleigh')} mm supera quella osservata.`,
    it`A 1500 °C la legge di Planck prevede una deviazione di circa ${end('planck')} mm. Anche alle altre temperature lo scarto fra curva e misure rimane entro pochi millimetri.`,
  ];
  function show(k, t) {
    curves.forEach((one, i) => {
      const share = i < k - 1 ? 1 : i === k - 1 ? t : 0;
      one.reveal(share).fade(share ? (i === k - 1 ? 1 : 0.45) : 0);
    });
  }
  return { scene, steps, show };
}
