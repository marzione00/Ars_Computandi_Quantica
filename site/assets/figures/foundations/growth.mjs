// How three costs grow with the size of the input: n, n², 2ⁿ. The heights are in proportion.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const MOST = 8;
const HEIGHT = 190; // of the greatest value, 2⁸
const COSTS = [
  { name: 'n', of: n => n, colour: 'green' },
  { name: 'n²', of: n => n ** 2, colour: 'amber' },
  { name: '2ⁿ', of: n => 2 ** n, colour: 'blue' },
];

export function figure() {
  const scene = new Scene(
    it`Numero di operazioni in funzione della lunghezza dell’ingresso per le leggi n, n² e 2ⁿ`,
  );
  scene.board([60 + 46 * MOST, 200]);
  // The highest row stands behind the others.
  const rows = [...COSTS].reverse().map(({ name, of, colour }, r) => {
    const y = 14 + 52 * r;
    scene.engrave([28, y + 26, 0], name, { size: 22, name: colour });
    return Array.from({ length: MOST }, (_, i) => {
      const column = scene.column([54 + 46 * i, y, 0], [34, 34], colour);
      return { column, height: (of(i + 1) / 2 ** MOST) * HEIGHT };
    });
  });
  for (let n = 1; n <= MOST; n++)
    scene.engrave([71 + 46 * (n - 1), 188, 0], String(n), { size: 18, name: 'quiet' });
  scene.room([54 + 46 * (MOST - 1), 14, HEIGHT]);
  scene.plate([440, 180, 0], [30, 30], it`Dimensione dell’ingresso`);

  const sentence = n =>
    it`Le tre file di colonne indicano sulla stessa scala il numero di operazioni per un ingresso di lunghezza ${n}. Il calcolo lineare richiede ${n} operazioni, quello quadratico ${n ** 2} e quello esponenziale ${2 ** n}.`;
  const steps = [
    sentence(2),
    sentence(4),
    sentence(6),
    sentence(8),
    it`Per un ingresso di 100 cifre il calcolo richiede 10⁴ operazioni nel caso quadratico e 2¹⁰⁰ nel caso esponenziale. Al ritmo di un miliardo di operazioni al secondo occorrono rispettivamente 10 microsecondi e circa quarantamila miliardi di anni.`,
  ];
  const seen = [2, 4, 6, 8, 8];
  function show(k, t) {
    const n = mix(k ? seen[k - 1] : 0, seen[k], t);
    for (const row of rows)
      row.forEach(({ column, height }, i) => {
        const share = Math.max(0, Math.min(1, n - i));
        column.grow(share * height).fade(share);
      });
  }
  return { scene, steps, show };
}
