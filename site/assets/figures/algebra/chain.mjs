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
  const scene = new Scene(
    it`Le probabilità dei due valori di un bit che cambia a caso, dopo un numero crescente di passi`,
  );
  const { set } = row(scene, ['0', '1'], { gap: 130, side: 62, depth: 156, tall: 170, size: 26 });
  const lists = COUNTS.map(after);
  const told = lists.map(([zero]) => percent(zero, 1));
  const steps = [
    it`All’inizio il bit vale 0 con certezza.`,
    it`Dopo un passo la probabilità di trovarlo ancora a 0 è ${told[1]}. La distanza dalla distribuzione stazionaria si è ridotta al 70%.`,
    it`Dopo tre passi la probabilità è ${told[2]}, e la distanza è stata moltiplicata per 0,7 tre volte.`,
    it`Dopo dieci passi è ${told[3]}: la distanza è scesa a meno del 3% di quella iniziale.`,
    it`Dopo trenta passi è ${told[4]}, il valore dell’autovettore con autovalore 1. La stessa distribuzione si sarebbe raggiunta partendo dal valore 1.`,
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
