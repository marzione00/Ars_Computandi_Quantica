// The way back to classical physics: the probability of an oscillator at higher and higher levels.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { arrived, wall } from './plot.mjs';

/** The probability density of the n-th level of an oscillator; the position is a part of the classical amplitude. */
export function density(n, share) {
  const reach = Math.sqrt(2 * n + 1);
  const x = share * reach;
  // The normalised functions of Hermite, each from the two before it.
  let [before, now] = [0, Math.PI ** -0.25 * Math.exp((-x * x) / 2)];
  for (let k = 1; k <= n; k++)
    [before, now] = [now, Math.sqrt(2 / k) * x * now - Math.sqrt((k - 1) / k) * before];
  return now * now * reach;
}
/** The share of time that a classical oscillator spends near a point. */
export const classical = share => 1 / (Math.PI * Math.sqrt(1 - share * share));

export function limit() {
  const scene = new Scene(
    it`Densità di probabilità della posizione di un oscillatore armonico e confronto con la distribuzione classica a tre diverse energie`,
  );
  const { curve, points, marks, title } = wall(scene, {
    from: -1.3,
    to: 1.3,
    top: 2.1,
    wide: 430,
    tall: 190,
  });
  marks([-1, 0, 1]);
  title(it`Posizione divisa per l’ampiezza`);
  curve(classical, 'amber', -0.968, 0.968);
  const LEVELS = [1, 6, 40];
  const lines = LEVELS.map(n =>
    scene.wire(
      points(x => density(n, x), -1.3, 1.3, 520),
      'curve blue',
    ),
  );
  scene.key(
    [210, 40, 270],
    [
      ['blue', it`Quantistica`],
      ['amber', it`Classica`],
    ],
  );
  const steps = [
    it`La densità classica aumenta verso i punti di inversione, dove l’oscillatore rallenta. La densità quantistica del primo stato eccitato presenta due massimi e si annulla al centro.`,
    it`Al livello n = 6 la densità quantistica oscilla più rapidamente. Per confrontarla con la curva classica si può calcolarne la media su intervalli che comprendono più oscillazioni.`,
    it`Al livello n = 40 le oscillazioni sono ancora visibili, ma la densità media su intervalli che ne comprendono parecchie si avvicina alla distribuzione classica.`,
  ];
  function show(k, t) {
    lines.forEach((line, i) => {
      const share = i === k ? (k ? t : 1) : i === k - 1 ? 1 - arrived(k, k, t) : 0;
      line.fade(share);
    });
  }
  return { scene, steps, show };
}
