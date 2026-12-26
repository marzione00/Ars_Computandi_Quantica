// The spectrum of the black body as a function of hν/kT: the law of Planck, and the two that it holds together.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';

/** The energy density for each frequency, in units of 8π(kT)³/(c³h²), where q is hν/kT. */
export const SPECTRA = {
  planck: q => (q ? q ** 3 / Math.expm1(q) : 0),
  wien: q => q ** 3 * Math.exp(-q),
  equal: q => q * q,
};
const [WIDE, TALL, MOST] = [400, 118, 10];
const TOP = 1.95; // where the curve of equipartition leaves the drawing
const at = (q, value) => [34 + (q / MOST) * WIDE, 40, value * TALL];
const curve = (law, end) => Array.from({ length: 121 }, (_, i) => at((end * i) / 120, law((end * i) / 120)));

export function figure() {
  const scene = new Scene(
    it`La densità di energia della radiazione secondo tre leggi, in funzione della frequenza`,
  );
  scene.board([WIDE + 70, 140]);
  scene.wire([at(0, 0), at(MOST + 0.4, 0)], 'axis');
  scene.wire([at(0, 0), at(0, TOP)], 'axis');
  for (const q of [0, 2, 4, 6, 8, 10])
    scene.engrave([at(q, 0)[0], 68, 0], String(q), { size: 17, name: 'quiet' });
  scene.engrave([230, 108, 0], it`Frequenza, come rapporto hν/kT`, { size: 17 });
  const planck = scene.wire(curve(SPECTRA.planck, MOST), 'curve blue');
  const wien = scene.wire(curve(SPECTRA.wien, MOST), 'curve amber');
  const equal = scene.wire(curve(SPECTRA.equal, Math.sqrt(TOP)), 'curve red');
  scene.key(
    [250, 40, 300],
    [
      ['blue', 'Planck'],
      ['amber', 'Wien'],
      ['red', it`Equipartizione`],
    ],
  );
  const share = q => percent(SPECTRA.wien(q) / SPECTRA.planck(q), 0);
  const steps = [
    it`La formula di Planck, espressa in funzione di hν/kT, è una sola curva per tutte le temperature. Il massimo si trova a hν = ${number(2.82, 2)} kT, e si sposta quindi in proporzione alla temperatura.`,
    it`La legge di Wien ne riproduce il ramo di destra: a hν = 6kT vale il ${share(6)} di quella di Planck, a hν = kT/2 soltanto il ${share(0.5)}.`,
    it`L’equipartizione dell’energia ne riproduce l’inizio, e cresce poi senza limite: attribuirebbe alla radiazione un’energia totale infinita.`,
  ];
  function show(k, t) {
    planck.reveal(k ? 1 : t);
    [wien, equal].forEach((one, i) => {
      const part = i < k - 1 ? 1 : i === k - 1 ? t : 0;
      one.reveal(part).fade(part ? 1 : 0);
    });
  }
  return { scene, steps, show };
}
