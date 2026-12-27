// A particle between two walls that it cannot cross: its levels beside the frequencies of a string, the same level found
// on a few points, the motion of a sum of two levels.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { row } from '../concepts/parts.mjs';
import { standing } from '../transition/mechanics.mjs';
import { arrived, between, wall } from '../transition/plot.mjs';

const LEVELS = [1, 2, 3, 4];
export function scales() {
  const scene = new Scene(
    it`Le prime quattro frequenze di una corda e le prime quattro energie di una particella chiusa fra due pareti`,
  );
  const { set } = row(
    scene,
    LEVELS.flatMap(n => [String(n), String(n)]),
    { gap: 58, side: 40, tall: 190, size: 20 },
  );
  scene.key(
    [40, 24, 220],
    [
      ['teal', it`Corda`],
      ['blue', it`Particella`],
    ],
  );
  const most = LEVELS.at(-1) ** 2;
  const steps = [
    it`Le frequenze della corda sono in progressione aritmetica: ogni modo aggiunge la stessa quantità, e i suoni corrispondenti sono gli armonici di una nota.`,
    it`Le energie della particella crescono come i quadrati, e la distanza fra un livello e il successivo aumenta. Le forme delle onde sono le stesse nei due casi.`,
  ];
  function show(k, t) {
    LEVELS.forEach((n, i) => {
      set(2 * i, n / most, String(n), 'teal');
      const share = arrived(1, k, t);
      set(2 * i + 1, ((n * n) / most) * share, share > 0.6 ? String(n * n) : '', 'blue');
    });
  }
  return { scene, steps, show };
}

/** The energy of the n-th level found on some inner points, as a part of the exact one. */
export function sampled(n, points) {
  const angle = (n * Math.PI) / (2 * (points + 1));
  return (Math.sin(angle) / angle) ** 2;
}
const COUNTS = [3, 7, 15];
const LEVEL = 3;
export function grid() {
  const scene = new Scene(it`Il terzo livello di una buca calcolato su 3, 7 e 15 punti`);
  const { points } = wall(scene, { to: 1, top: 1.5, wide: 420, tall: 84, depth: 130 });
  const lift = list => list.map(([x, y, z]) => [x, y, z + 96]);
  const law = x => standing(LEVEL, x);
  scene.wire(lift(points(() => 0)), 'axis');
  scene.wire(lift(points(law)), 'curve amber');
  const drawn = COUNTS.map(count => {
    const places = lift(points(law, 0, 1, count + 1));
    return [
      scene.wire(places, 'curve blue'),
      ...places.slice(1, -1).map(place => scene.ball(place, count > 10 ? 5 : 7, 'blue')),
    ];
  });
  scene.room([244, 40, 196]);
  const told = COUNTS.map(count => percent(sampled(LEVEL, count), 1));
  const steps = [
    it`Con tre soli punti la spezzata segue a stento le tre semionde, e l’energia calcolata è il ${told[0]} di quella esatta.`,
    it`Con sette punti si arriva al ${told[1]}. Le perline della lezione 7 di Algebra e i punti della griglia sono descritti dalla stessa matrice.`,
    it`Con quindici punti il risultato è il ${told[2]} del valore esatto, e la spezzata si distingue appena dalla sinusoide.`,
  ];
  function show(k, t) {
    drawn.forEach((parts, i) => {
      const share = i === k ? (k ? t : 1) : i === k - 1 ? 1 - t : 0;
      parts.forEach(part => part.fade(share));
    });
  }
  return { scene, steps, show };
}

/** The density of the sum of the first two levels, in a box of unit width, at a share of the period. */
export const density = (x, share) => {
  const [one, two] = [standing(1, x), standing(2, x)];
  return (one * one + two * two) / 2 + one * two * Math.cos(2 * Math.PI * share);
};
/** The mean position in the box at a share of the period. */
export const mean = share => 0.5 - (16 / (9 * Math.PI ** 2)) * Math.cos(2 * Math.PI * share);
export function motion() {
  const scene = new Scene(it`La densità di probabilità di una particella che oscilla fra due pareti`);
  const { at, points, title } = wall(scene, { to: 1, top: 3.6, wide: 420, tall: 190, depth: 140 });
  for (const x of [0, 1]) scene.wire([at(x), at(x, 3.8)], 'track');
  const curve = scene.wire(
    points(x => density(x, 0)),
    'curve blue',
  );
  const mark = scene.arrow([0, 0, 0], [0, 0, 1], 'arrow amber bold');
  title(it`Posizione nella buca`);
  scene.key(
    [250, 20, 232],
    [
      ['blue', it`Densità di probabilità`],
      ['amber', it`Posizione media`],
    ],
  );
  const shares = [0, 0.25, 0.5, 1];
  const steps = [
    it`All’inizio i due livelli si rinforzano a sinistra e si annullano in parte a destra. La posizione media è a ${number(mean(0), 2)} della larghezza.`,
    it`Dopo un quarto di periodo il termine di interferenza è nullo: la densità è la media delle due, e la posizione media è al centro.`,
    it`Dopo mezzo periodo l’interferenza ha cambiato segno, e la particella si trova più probabilmente a destra, in media a ${number(mean(0.5), 2)}.`,
    it`Dopo un periodo intero la densità è quella di partenza, e il ciclo ricomincia.`,
  ];
  function show(k, t) {
    const share = between(shares, k, t);
    curve.draw(points(x => density(x, share)));
    const [x, y] = at(mean(share));
    mark.aim([x, y + 46, 0], [x, y + 4, 0]);
  }
  return { scene, steps, show };
}
