// The probability of finding the only solution among 64 boxes after each iteration of Grover, compared with a classical
// search that opens one new box at a time and then chooses one of those that are left.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { success, theta } from './rotation.mjs';

const N = 64;
const LAST = 12;
const TALL = 150;
export const quantum = k => success(k, theta(1, N));
export const classical = opened => (opened + 1) / N;

export function figure() {
  const scene = new Scene(it`La probabilità di successo in funzione del numero delle interrogazioni`);
  scene.board([80 + 40 * LAST, 170]);
  // The classical row is in front.
  const row = (y, colour, of) =>
    Array.from({ length: LAST + 1 }, (_, k) => {
      const column = scene.column([24 + 40 * k, y, 0], [30, 30]);
      return { column, height: of(k) * TALL, colour };
    });
  const rows = [row(20, 'blue', quantum), row(84, 'amber', classical)];
  for (let k = 0; k <= LAST; k += 2)
    scene.engrave([39 + 40 * k, 148, 0], String(k), { size: 18, name: 'quiet' });
  scene.room([24 + 40 * 6, 20, TALL]);
  scene.plate([24, 35, 10], [-20, -90], it`Algoritmo di Grover`, 'blue');
  scene.plate([24 + 40 * LAST + 30, 100, 10], [40, 70], it`Ricerca classica`, 'amber');
  const steps = [
    it`Prima di ogni interrogazione la probabilità di indovinare la casella è 1/64.`,
    it`Dopo tre interrogazioni l’algoritmo di Grover ha probabilità di successo ${percent(quantum(3), 0)}; una ricerca classica che apra tre caselle e scelga poi a caso fra le altre, ${percent(classical(3), 0)}.`,
    it`Il massimo si raggiunge dopo sei iterazioni, con ${percent(quantum(6), 1)}. Il numero è vicino a (π/4)·√64 ≈ 6,3.`,
    it`Proseguendo la probabilità diminuisce, e dopo dodici iterazioni è quasi nulla. La ricerca classica migliora invece a ogni tentativo, e raggiunge la certezza dopo 63.`,
  ];
  const seen = [0, 3, 6, 12];
  function show(k, t) {
    const from = k ? seen[k - 1] : -1;
    rows.forEach(row =>
      row.forEach(({ column, height, colour }, i) => {
        const share = i <= from ? 1 : i <= seen[k] ? t : 0;
        column.grow(Math.max(1, share * height)).colour(share ? colour : '');
      }),
    );
  }
  return { scene, steps, show };
}
