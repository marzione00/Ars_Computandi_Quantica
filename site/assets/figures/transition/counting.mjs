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
  const scene = new Scene(it`Tre risonatori che si dividono la stessa energia, composta di elementi uguali`);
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
    it`Tre risonatori possiedono insieme l’energia E, divisa in tre elementi uguali: qui due al primo, uno al secondo, nessuno al terzo. Una distribuzione di questo genere si chiama complessione.`,
    it`Assegnando tutti gli elementi al secondo si ha un’altra complessione. Scambiare fra loro due elementi non ne produce una nuova: conta quanti ne riceve ciascuno.`,
    it`Sulla base la complessione è scritta con una stringa: 1 per ogni elemento, 0 per ogni passaggio al risonatore seguente. Tre cifre 1 si collocano in cinque posti in ${few} modi.`,
    it`Dimezzando gli elementi, a parità di energia, le complessioni diventano ${many}. Il loro numero cresce senza limite quando gli elementi si riducono.`,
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
