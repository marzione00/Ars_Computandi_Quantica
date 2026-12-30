// A bit that changes at random: its distribution approaches the eigenvector with eigenvalue 1.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { row } from '../concepts/parts.mjs';

/** The probabilities of 0 and of 1 after n steps from the value 0. */
export function after(n) {
  let [zero, one] = [1, 0];
  for (let i = 0; i < n; i++) [zero, one] = [0.9 * zero + 0.2 * one, 0.1 * zero + 0.8 * one];
  return [zero, one];
}
const COUNTS = [0, 1, 3, 10, 30];

export function figure() {
  const scene = new Scene(it`Evoluzione delle probabilità di 0 e 1 in una catena di Markov a due stati`);
  const { set } = row(scene, ['0', '1'], { gap: 130, side: 62, depth: 156, tall: 170, size: 26 });
  const lists = COUNTS.map(after);
  const told = lists.map(([zero]) => percent(zero, 1));
  const steps = [
    it`Inizialmente si vede soltanto la colonna di sinistra perché il bit vale 0 con probabilità 1.`,
    it`Dopo un passo la probabilità che il bit valga ancora 0 è del ${told[1]} e lo scarto dal valore di equilibrio, 2/3, si riduce al 70% dello scarto iniziale.`,
    it`Poiché a ogni passo lo scarto dal valore di equilibrio si riduce del 30%, dopo tre passi la probabilità di osservare 0 è del ${told[2]}.`,
    it`Dopo dieci passi la probabilità di ottenere 0 scende al ${told[3]} e lo scarto da 2/3 è inferiore al 3% di quello iniziale.`,
    it`Dopo trenta passi la probabilità di ottenere 0 è circa il ${told[4]}. Entro i limiti dell’arrotondamento, le altezze delle due colonne coincidono con le componenti dell’autovettore stazionario (2/3, 1/3).`,
  ];
  function show(k, t) {
    const [was, is] = [lists[Math.max(0, k - 1)], lists[k]];
    [0, 1].forEach(i => {
      const value = mix(was[i], is[i], t);
      set(i, value, percent(value, 1), i ? 'amber' : 'blue');
    });
  }
  return { scene, steps, show };
}
