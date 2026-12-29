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
  const scene = new Scene(
    it`Probabilità di trovare una soluzione fra 64 elementi con l’algoritmo di Grover e con la ricerca classica`,
  );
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
    it`Prima di interrogare l’oracolo, una scelta uniforme fra le 64 caselle ha probabilità di successo 1/64.`,
    it`Dopo tre interrogazioni la probabilità di successo è circa il ${percent(quantum(3), 0)} per l’algoritmo di Grover e il ${percent(classical(3), 0)} per la ricerca classica, che include una scelta finale fra le caselle ancora chiuse.`,
    it`Al termine della sesta iterazione di Grover la probabilità di successo raggiunge il primo massimo, circa il ${percent(quantum(6), 1)}. La stima (π/4)√64 dà circa 6,3 iterazioni.`,
    it`Alla dodicesima iterazione di Grover la probabilità di successo è prossima a zero. La ricerca classica guadagna invece 1/64 a ogni interrogazione e dopo dodici interrogazioni raggiunge 13/64.`,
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
