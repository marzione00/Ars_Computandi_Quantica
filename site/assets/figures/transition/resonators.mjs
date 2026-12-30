// The mean energy of a resonator, for five frequencies: equal for all in the classical theory, smaller and smaller here.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { row } from '../concepts/parts.mjs';

/** The mean energy as a part of kT, where q is hν/kT. */
export const mean = q => (q ? q / Math.expm1(q) : 1);
const RATIOS = [0.5, 1, 2, 4, 8];

export function figure() {
  const scene = new Scene(
    it`L’energia media di cinque risonatori di frequenza crescente alla stessa temperatura`,
  );
  const { set } = row(scene, ['½', '1', '2', '4', '8'], { gap: 82, side: 46, tall: 130, size: 24 });
  const moments = [RATIOS.map(() => 1), RATIOS.map(mean), RATIOS.map(q => mean(q / 2))];
  const steps = [
    it`Le cifre alla base indicano i valori iniziali di hν/kT. Secondo l’equipartizione classica l’energia media di ciascun risonatore è kT, perciò le cinque colonne hanno uguale altezza.`,
    it`Secondo la legge di Planck l’energia media diminuisce al crescere della frequenza, passando dal ${percent(mean(1), 0)} di kT per hν = kT allo ${percent(mean(8), 1)} di kT per hν = 8kT.`,
    it`Al raddoppiare della temperatura i rapporti hν/kT si dimezzano. Per l’ultimo risonatore il rapporto passa da 8 a 4 e l’energia media raggiunge circa il 7,5% del nuovo valore di kT.`,
  ];
  function show(k, t) {
    RATIOS.forEach((_, i) => {
      const value = mix(moments[Math.max(0, k - 1)][i], moments[k][i], t);
      set(i, value, percent(value, value < 0.1 ? 1 : 0), k ? 'blue' : 'amber');
    });
  }
  return { scene, steps, show };
}
