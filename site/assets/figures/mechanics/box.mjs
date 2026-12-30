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
    it`Frequenze dei primi quattro modi di una corda e livelli energetici di una particella in una buca a pareti impenetrabili`,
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
    it`Le colonne verdi crescono a intervalli regolari perché le frequenze dei primi quattro modi della corda sono multipli interi della frequenza fondamentale.`,
    it`Nella buca le stesse forme d’onda corrispondono a energie proporzionali al quadrato dell’indice del modo. L’altezza della quarta colonna blu è quindi sedici volte quella della prima.`,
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
  const scene = new Scene(
    it`Terzo modo di una buca a pareti impenetrabili su griglie con 3, 7 e 15 punti interni`,
  );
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
    it`Con tre soli punti interni la spezzata blu si discosta sensibilmente dalle tre semionde della sinusoide. L’energia calcolata è il ${told[0]} del valore esatto.`,
    it`Portando a sette il numero dei punti interni si ottiene l’${told[1]} dell’energia esatta. La matrice delle differenze seconde coincide con quella che nella lezione A.7 descrive l’accoppiamento fra le perline.`,
    it`Con quindici punti interni la spezzata segue più da vicino il profilo della sinusoide e l’energia calcolata raggiunge il ${told[2]} del valore esatto.`,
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
  const scene = new Scene(
    it`Densità di probabilità e posizione media nella sovrapposizione dei due livelli più bassi di una buca`,
  );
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
    it`La sovrapposizione delle due componenti dà interferenza costruttiva a sinistra e distruttiva a destra. La posizione media dista dalla parete sinistra circa ${number(mean(0), 2)} volte la larghezza della buca.`,
    it`Dopo un quarto di periodo il termine d’interferenza si annulla e la densità si riduce alla media delle densità dei due stati stazionari. Per simmetria la posizione media coincide allora con il centro della buca.`,
    it`Dopo mezzo periodo il termine d’interferenza ha cambiato segno e la densità è maggiore nella metà destra. La distanza della posizione media dalla parete sinistra è ora circa ${number(mean(0.5), 2)} volte la larghezza della buca.`,
    it`Nel corso di un periodo la fase relativa fra le due componenti varia di 2π, per cui la densità e la posizione media tornano ai valori iniziali.`,
  ];
  function show(k, t) {
    const share = between(shares, k, t);
    curve.draw(points(x => density(x, share)));
    const [x, y] = at(mean(share));
    mark.aim([x, y + 46, 0], [x, y + 4, 0]);
  }
  return { scene, steps, show };
}
