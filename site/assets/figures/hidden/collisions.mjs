// The problem of Simon seen by a classical procedure: eight inputs, four values. Every query lights a column in the
// colour of its value; the string s appears when two columns have the same one.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during } from '../engine/space.mjs';

const S = 0b101;
const COLOURS = { '00': 'gold', '01': 'cyan', 10: 'violet', 11: 'green' };
const label = x => x.toString(2).padStart(3, '0');
/** f(x) = (x2 ⊕ x0, x1), whose period is 101. */
export const f = x => `${(x >> 2) ^ (x & 1)}${(x >> 1) & 1}`;
const QUERIES = [0, 1, 2, 5];

export function figure() {
  const scene = new Scene(
    it`Gli otto ingressi della funzione e i valori scoperti con una interrogazione alla volta`,
  );
  scene.board([330, 220]);
  const columns = Array.from({ length: 8 }, (_, x) => {
    const corner = [40 + 68 * (x % 4), 30 + 92 * (x >> 2), 0];
    const column = scene.column(corner, [44, 44]);
    scene.engrave([corner[0] + 22, corner[1] + 64, 0], label(x), { size: 18, name: 'quiet' });
    const text = scene.above(() => scene.text([corner[0] + 22, corner[1] + 22, 74], '', 'large'));
    return { column, text, corner };
  });
  const centre = x => [columns[x].corner[0] + 22, columns[x].corner[1] + 22, 50];
  const link = scene.above(() => scene.wire([centre(0), centre(S)], 'beam red'));
  const name = scene.plate([200, 100, 50], [150, -80], 's = 000 XOR 101 = 101', 'red');
  scene.room([62, 52, 90]);
  const steps = [
    it`Gli otto ingressi sono ripartiti in quattro coppie, ma chi interroga la funzione ignora quali siano.`,
    ...QUERIES.map((x, i) => {
      const text = it`Interrogazione ${i + 1}: f(${label(x)}) = ${f(x)}.`;
      if (i < QUERIES.length - 1)
        return (
          text +
          it` Nessun valore si è ancora ripetuto, e si può soltanto escludere che s sia la differenza fra due degli ingressi esaminati.`
        );
      return text + it` Il valore era già comparso per l’ingresso 000: la collisione rivela la stringa.`;
    }),
  ];
  function show(k, t) {
    columns.forEach(({ column, text }, x) => {
      const turn = QUERIES.indexOf(x);
      const up = turn < 0 || turn >= k ? 0 : turn === k - 1 ? t : 1;
      column.grow(6 + 44 * up).colour(up ? COLOURS[f(x)] : '');
      text.write(f(x)).fade(during(up, 0.6, 1));
    });
    const found = k === QUERIES.length ? during(t, 0.7, 1) : 0;
    link.reveal(found).fade(found ? 1 : 0);
    name.fade(found);
  }
  return { scene, steps, show };
}
