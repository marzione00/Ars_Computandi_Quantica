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
    it`Densità di probabilità di un elettrone di energia 1 eV al variare dell’altezza di un gradino di potenziale`,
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
    it`La linea tratteggiata indica l’energia dell’elettrone, che rimane pari a 1 eV in tutta la sequenza. In assenza del gradino l’onda si propaga senza riflessione e la densità di probabilità è uniforme.`,
    it`Per un gradino di 0,5 eV la probabilità di riflessione è circa il ${percent(told[1])}. Le oscillazioni della densità a sinistra dell’origine sono dovute all’interferenza fra l’onda incidente e quella riflessa.`,
    it`Quando l’altezza del gradino passa a 0,9 eV, la probabilità di riflessione sale a circa il ${percent(told[2])} e si accentuano le oscillazioni della densità a sinistra dell’origine.`,
    it`A 1,25 eV il gradino supera l’energia dell’elettrone e la riflessione è totale. A sinistra si formano nodi equidistanti, mentre a destra la densità decresce esponenzialmente, dimezzandosi ogni ${number(Math.log(2) / (2 * 5.1231673 * 0.5), 2)} nm circa.`,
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
  const scene = new Scene(
    it`Riflessione e trasmissione di un pacchetto elettronico attraverso una barriera di potenziale`,
  );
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
    it`Il pacchetto incidente ha larghezza iniziale di 1,5 nm. L’energia media dell’elettrone è prossima a 0,5 eV, circa la metà dell’altezza della barriera verso cui si muove.`,
    it`Dopo ${MOMENTS[1]} femtosecondi la parte anteriore del pacchetto raggiunge la barriera e a sinistra si formano le prime frange d’interferenza fra l’onda incidente e quella riflessa.`,
    it`A ${MOMENTS[2]} femtosecondi si distingue a destra della barriera il pacchetto trasmesso. A sinistra la distanza fra due massimi consecutivi è circa la metà della lunghezza d’onda incidente.`,
    it`Dopo ${MOMENTS[3]} femtosecondi i pacchetti riflesso e trasmesso sono ormai separati. L’area sotto il profilo di destra dà la probabilità di trovare l’elettrone oltre la barriera, pari a circa il ${percent(over, 0)}.`,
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
  const scene = new Scene(
    it`Corrente di tunnel in funzione della distanza dalla superficie e scansione di una fila di atomi a corrente costante`,
  );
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
    it`Per confrontare le correnti alle tre distanze si assume come riferimento il valore misurato con la punta a ${number(DISTANCES[0], 1)} nm dalla superficie.`,
    it`Quando la punta dista ${number(DISTANCES[1], 1)} nm dalla superficie, la corrente è circa ${number(ratio[1], 1)} volte quella di riferimento.`,
    it`A ${number(DISTANCES[2], 1)} nm la corrente raggiunge circa ${number(ratio[2], 0)} volte il valore iniziale. Il contributo degli atomi vicini attenua leggermente la variazione prevista per un atomo isolato.`,
    it`Durante la scansione il regolatore mantiene costante la corrente variando la quota della punta. Il profilo così tracciato si innalza di circa ${number(rise, 2)} nm in corrispondenza dell’atomo in rilievo.`,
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
