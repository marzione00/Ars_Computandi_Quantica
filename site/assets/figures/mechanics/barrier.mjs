// A step and a barrier: the density before a step, a packet that is divided by a barrier, a tip above some atoms.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { arrived, between, wall } from '../transition/plot.mjs';
import { COLLISION, collide, scatter } from './scattering.mjs';

const STEPS = [0, 0.5, 0.9, 1.25];
const TALL = 1.7; // one electronvolt, on the scale of the density
/** An electron of one electronvolt before a step of a given height. */
export const before = height => scatter(1, [[0, 0.01, height]], height);
export function step() {
  const scene = new Scene(
    it`La densità di probabilità di un elettrone davanti a un gradino di quattro altezze`,
  );
  const [from, to] = [-3, 1.8];
  const { at, points, marks, title } = wall(scene, { from, to, top: 4, wide: 450, tall: 160, depth: 130 });
  marks([-2, -1, 0, 1], x => number(x, 0));
  title(it`Posizione, in nanometri`);
  const edge = scene.wire([at(0)], 'curve');
  scene.wire([at(from, TALL), at(to, TALL)], 'track dashed');
  const density = scene.wire([at(0)], 'curve blue');
  scene.key(
    [330, 10, 200],
    [
      ['blue', it`Densità`],
      ['', it`Potenziale`],
    ],
  );
  scene.room(at(from, 4));
  const told = STEPS.map(height => before(height).back);
  const steps = [
    it`Senza gradino la densità è uniforme. La linea tratteggiata indica l’energia dell’elettrone.`,
    it`Gradino di mezzo elettronvolt: l’onda riflessa, il ${percent(told[1])}, interferisce con quella incidente. Oltre il gradino l’elettrone è più lento e la densità è maggiore.`,
    it`Gradino di 0,9 elettronvolt: la riflessione è il ${percent(told[2])}, e l’ondulazione più profonda.`,
    it`Gradino di 1,25 elettronvolt: la riflessione è totale e la densità si annulla in punti equidistanti. Nella regione vietata resta una coda che si dimezza ogni ${number(Math.log(2) / (2 * 5.1231673 * 0.5), 2)} nanometri.`,
  ];
  function show(k, t) {
    const height = between(STEPS, k, t);
    // Exactly at the energy of the electron the wave beyond the step has no length.
    const { size } = before(Math.abs(height - 1) < 1e-6 ? 1 + 1e-6 : height);
    edge.draw([at(from), at(0), at(0, TALL * height), at(to, TALL * height)]);
    density.draw(points(size, from, to, 240));
  }
  return { scene, steps, show };
}

const MOMENTS = [0, 13, 19, 40]; // femtoseconds
export function collision() {
  const scene = new Scene(it`Un pacchetto d’onda che incontra una barriera e si divide in due`);
  const reach = 15;
  const { at, marks, title } = wall(scene, {
    from: -reach,
    to: reach,
    top: 0.42,
    wide: 480,
    tall: 118,
    depth: 130,
  });
  const half = COLLISION.thick / 2;
  marks([-10, 0, 10], x => number(x, 0));
  title(it`Posizione, in nanometri`);
  const { places, list } = collide(2 * MOMENTS.at(-1) + 1);
  scene.wire([at(-half), at(-half, 0.36), at(half, 0.36), at(half)], 'curve amber');
  const cloud = scene.wire([at(0)], 'curve blue');
  scene.key(
    [350, 10, 196],
    [
      ['blue', it`Densità`],
      ['amber', it`Barriera`],
    ],
  );
  scene.room(at(0, Math.max(...list.flat())));
  const over = list.at(-1).reduce((sum, v, i) => sum + (places[i] > 0 ? v : 0), 0) * COLLISION.step;
  const steps = [
    it`Il pacchetto è largo 1,5 nanometri e si muove verso destra. L’energia media è la metà dell’altezza della barriera.`,
    it`Dopo ${MOMENTS[1]} femtosecondi la parte anteriore raggiunge la barriera, e l’onda riflessa comincia a interferire con quella incidente.`,
    it`Dopo ${MOMENTS[2]} femtosecondi il centro è sulla barriera. A sinistra le frange distano circa mezza lunghezza d’onda, a destra l’onda trasmessa ne è priva.`,
    it`Dopo ${MOMENTS[3]} femtosecondi vi sono due pacchetti, uno per ciascun verso. La probabilità di trovare l’elettrone oltre la barriera è ${percent(over, 0)}.`,
  ];
  const seen = places.map((x, i) => i).filter(i => Math.abs(places[i]) <= reach && i % 2 === 0);
  function show(k, t) {
    const moment = 2 * between(MOMENTS, k, t);
    const i = Math.min(Math.floor(moment), list.length - 2);
    const mix = moment - i;
    cloud.draw(seen.map(j => at(places[j], list[i][j] * (1 - mix) + list[i + 1][j] * mix)));
  }
  return { scene, steps, show };
}

const RATE = 2 * 5.1231673 * Math.sqrt(4.5); // 2κ for a barrier of 4.5 eV, in 1/nm
const ATOM = { gap: 0.29, radius: 0.145 };
const ROW = Array.from({ length: 8 }, (_, i) => [ATOM.gap * i, 0]);
const ALONE = [ATOM.gap * 4.5, (ATOM.gap * Math.sqrt(3)) / 2]; // it rests on two others
/** The current through all the atoms, for a tip at a place, compared with one atom at the distance zero. */
export const current = (x, z) =>
  [...ROW, ALONE].reduce(
    (sum, [ax, az]) => sum + Math.exp(-RATE * (Math.hypot(x - ax, z - az) - ATOM.radius)),
    0,
  );
/** The height at which the tip has the wanted current. */
export function followed(x, wanted) {
  let [low, high] = [0.3, 2];
  for (let i = 0; i < 50; i++) {
    const z = (low + high) / 2;
    if (current(x, z) > wanted) low = z;
    else high = z;
  }
  return (low + high) / 2;
}
const DISTANCES = [0.7, 0.6, 0.5];
export function tip() {
  const scene = new Scene(it`Una punta che si avvicina a una fila di atomi e poi la percorre`);
  const unit = 175;
  const at = (x, z) => [50 + unit * x, 60, unit * (z + ATOM.radius)];
  scene.board([560, 120]);
  for (const [x, z] of ROW) scene.ball(at(x, z), unit * ATOM.radius * 0.96, 'blue');
  scene.ball(at(...ALONE), unit * ATOM.radius * 0.96, 'teal');
  const path = scene.wire([at(0, 0)], 'curve amber');
  // The tip: some round plates that grow upwards.
  const plates = Array.from({ length: 5 }, (_, i) => scene.disc([0, 0, 12 * i], 3 + 5 * i, 12, 'amber'));
  const gauge = scene.column([512, 48, 0], [24, 24], 'amber');
  scene.plate([536, 60, 0], [10, 40], it`Corrente`, 'amber');
  const from = 0;
  const to = ATOM.gap * 7;
  scene.room(at(from, 1.2), [524, 60, 170]);
  const base = current(from, DISTANCES[0] + ATOM.radius);
  const ratio = DISTANCES.map(d => current(from, d + ATOM.radius) / base);
  const kept = current(from, DISTANCES[2] + ATOM.radius);
  const rise = followed(ALONE[0], kept) - followed(from, kept);
  const steps = [
    it`La punta si trova a ${number(DISTANCES[0], 1)} nanometri dalla superficie. La corrente è debole, e serve da unità di misura.`,
    it`A ${number(DISTANCES[1], 1)} nanometri la corrente è ${number(ratio[1], 1)} volte maggiore.`,
    it`A ${number(DISTANCES[2], 1)} nanometri è ${number(ratio[2], 0)} volte quella iniziale. Il fattore è di poco inferiore a 8,8 per ogni decimo di nanometro, perché contribuiscono anche gli atomi vicini, più distanti dalla punta.`,
    it`La punta si sposta lungo la fila, e un regolatore ne cambia l’altezza in modo da tenere costante la corrente. L’atomo isolato la solleva di ${number(rise, 2)} nanometri, e la linea disegna il profilo della superficie.`,
  ];
  function show(k, t) {
    const x = k === 3 ? from + (to - from) * t : from;
    const z = k === 3 ? followed(x, kept) : between(DISTANCES, k, t) + ATOM.radius;
    const [X, Y, Z] = at(x, z);
    for (const plate of plates) plate.shift([X, Y, Z]);
    gauge.grow((165 * current(x, z)) / kept);
    path.fade(arrived(3, k, t > 0 ? 1 : 0));
    path.draw(
      Array.from({ length: 160 }, (_, i) => {
        const place = from + ((x - from) * i) / 159;
        return at(place, followed(place, kept));
      }),
    );
  }
  return { scene, steps, show };
}
