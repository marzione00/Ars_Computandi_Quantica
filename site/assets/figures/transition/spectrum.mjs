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
    it`Densità spettrale di energia del corpo nero secondo la legge di Planck, la legge di Wien e l’equipartizione classica`,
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
  const share = q => percent(SPECTRA.wien(q) / SPECTRA.planck(q), 1);
  const steps = [
    it`Nelle unità del grafico la curva di Planck ha la stessa forma a ogni temperatura. Il massimo si ha per hν ≈ ${number(2.82, 2)} kT, quindi la frequenza del massimo cresce in proporzione alla temperatura assoluta.`,
    it`Alle alte frequenze la curva di Wien si avvicina a quella di Planck. Per hν = 6kT il rapporto fra i due valori è circa il ${share(6)}, mentre per hν = kT/2 scende al ${share(0.5)}.`,
    it`Alle basse frequenze l’equipartizione classica fornisce una buona approssimazione della legge di Planck. L’integrale della curva classica esteso a tutte le frequenze darebbe però un’energia totale infinita.`,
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
