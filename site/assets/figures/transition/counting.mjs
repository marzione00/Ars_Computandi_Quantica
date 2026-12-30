// The counting of Planck: equal elements of energy among resonators, and the string of digits that describes a choice.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';

/** In how many ways P equal elements can be given to N resonators: (N + P − 1)! / (P! (N − 1)!). */
export function complexions(N, P) {
  let ways = 1;
  for (let i = 1; i <= P; i++) ways = (ways * (N - 1 + i)) / i;
  return Math.round(ways);
}
/** A choice as a string: a 1 for each element, a 0 where one passes to the next resonator. */
export const digits = shares => shares.map(share => '1'.repeat(share)).join('0');

const UNIT = 108; // the height of the whole energy
const CHOICES = [
  [2, 1, 0],
  [0, 3, 0],
  [1, 1, 1],
  [3, 1, 2],
];
export function figure() {
  const scene = new Scene(
    it`Ripartizioni dell’energia E fra tre risonatori quando si suddivide E in tre o in sei elementi uguali`,
  );
  scene.board([400, 200]);
  const left = i => 40 + 120 * i;
  CHOICES[0].forEach((_, i) => {
    scene.wire(
      [
        [left(i), 36],
        [left(i) + 70, 36],
        [left(i) + 70, 96],
        [left(i), 96],
        [left(i), 36],
      ],
      'track',
    );
    scene.engrave([left(i) + 35, 124, 0], String(i + 1), { size: 22, name: 'quiet' });
  });
  // For each resonator the elements of the two sizes, from the bottom up.
  const piles = [3, 6].map(parts =>
    CHOICES[0].map((_, i) => {
      const h = UNIT / parts;
      return Array.from({ length: parts }, (__, level) =>
        scene.column([left(i), 36, level * h], [70, 60], 'amber').grow(h - 3),
      );
    }),
  );
  const string = scene.engrave([200, 166, 0], '', { size: 26, name: 'bright' });
  scene.room([40, 36, UNIT + 20]);
  const [few, many] = [complexions(3, 3), complexions(3, 6)];
  const steps = [
    it`Dei tre elementi uguali in cui è divisa l’energia E, il primo risonatore ne riceve due, il secondo uno e il terzo nessuno. Planck chiama «complessione» una ripartizione di questo tipo.`,
    it`I tre elementi sono ora assegnati al secondo risonatore. Poiché gli elementi sono indistinguibili, scambiarli fra loro lascia invariata la complessione.`,
    it`Nella stringa 10101 ogni 1 indica un elemento e ogni 0 separa due risonatori consecutivi. I ${few} modi di scegliere tre posizioni su cinque per gli elementi corrispondono ad altrettante complessioni.`,
    it`Se si dimezza l’energia di ciascun elemento, ne occorrono sei per ottenere la stessa energia totale. Ai sei elementi si aggiungono due separatori, che si possono disporre nelle otto posizioni della stringa in ${many} modi diversi.`,
  ];
  function show(k, t) {
    const now = t < 0.5 && k ? k - 1 : k;
    const size = now === 3 ? 1 : 0;
    piles.forEach((pile, which) =>
      pile.forEach((parts, i) =>
        parts.forEach((part, level) => part.fade(which === size && level < CHOICES[now][i] ? 1 : 0)),
      ),
    );
    string.write([...digits(CHOICES[now])].join(' '));
  }
  return { scene, steps, show };
}
