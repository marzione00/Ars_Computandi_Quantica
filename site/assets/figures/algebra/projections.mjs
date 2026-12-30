// Projections: the nearest multiple of a vector, two vectors made perpendicular, the line nearest to four measures.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix, mixPoint } from '../engine/space.mjs';
import { between, wall } from '../transition/plot.mjs';

const VECTOR = [3, 2];
export function nearest() {
  const scene = new Scene(
    it`Distanza del punto (3, 2) da tre punti dell’asse orizzontale e proiezione ortogonale sull’asse`,
  );
  const unit = 80;
  scene.board([5 * unit, 3.4 * unit]);
  const at = ([x, y]) => [unit * (x + 0.4), unit * (2.9 - y), 0];
  scene.wire([at([-0.3, 0]), at([4.5, 0])], 'axis');
  scene.arrow(at([0, 0]), at(VECTOR), 'arrow blue bold');
  const gap = scene.wire([at(VECTOR)], 'curve dashed');
  const along = scene.arrow(at([0, 0]), at([1, 0]), 'arrow amber bold');
  scene.plate(at(VECTOR), [30, -40], it`Vettore`, 'blue');
  scene.plate(at([4.4, 0]), [20, 40], it`Direzione`);
  const places = [1.2, 4.2, 3];
  const told = places.map(x => number(Math.hypot(VECTOR[0] - x, VECTOR[1]), 2));
  const steps = [
    it`Il segmento tratteggiato congiunge il punto (3, 2) all’estremo del vettore color ambra sull’asse orizzontale. Per l’ascissa 1,2 la sua lunghezza è circa ${told[0]}.`,
    it`All’ascissa 4,2 l’estremo del vettore ha oltrepassato il piede della perpendicolare e si trova a distanza circa ${told[1]} dal punto (3, 2).`,
    it`All’ascissa 3 il segmento tratteggiato è perpendicolare all’asse e la distanza raggiunge il minimo, pari a ${told[2]}. Il vettore color ambra è la proiezione ortogonale del vettore iniziale.`,
  ];
  function show(k, t) {
    const x = between(places, k, t);
    along.aim(at([0, 0]), at([x, 0]));
    gap.draw([at([x, 0]), at(VECTOR)]);
  }
  return { scene, steps, show };
}

const [B1, B2] = [
  [2.4, 0.8],
  [1, 2.2],
];
/** The two perpendicular vectors of length 1, and what is left of the second vector. */
export function perpendicular(one = B1, two = B2) {
  const first = one.map(v => v / Math.hypot(...one));
  const part = first[0] * two[0] + first[1] * two[1];
  const rest = two.map((v, i) => v - part * first[i]);
  return { first, part, rest, second: rest.map(v => v / Math.hypot(...rest)) };
}
export function gram() {
  const scene = new Scene(it`Costruzione di una base ortonormale con il procedimento di Gram–Schmidt`);
  const unit = 104;
  scene.board([400, 330]);
  const at = ([x, y]) => [unit * (x + 0.7), unit * (2.75 - y), 0];
  const { first, part, rest, second } = perpendicular();
  const origin = at([0, 0]);
  const [one, two] = ['arrow blue bold', 'arrow amber bold'].map(name =>
    scene.arrow(origin, at([1, 0]), name),
  );
  const shade = scene.arrow(origin, at([1, 0]), 'arrow teal');
  const drop = scene.wire([at(B2)], 'track dashed');
  scene.key(
    [330, 0, 60],
    [
      ['blue', it`Primo vettore`],
      ['amber', it`Secondo vettore`],
      ['teal', it`Proiezione`],
    ],
  );
  const foot = first.map(v => v * part);
  const steps = [
    it`I due vettori iniziali sono linearmente indipendenti. Poiché formano un angolo acuto, il secondo ha una componente positiva lungo il primo.`,
    it`Dividendo il primo vettore per la sua norma si ottiene un vettore unitario con la stessa direzione e lo stesso verso.`,
    it`La proiezione del secondo vettore sul primo, di lunghezza circa ${number(part, 2)}, rappresenta la componente parallela al primo vettore.`,
    it`Sottraendo questa proiezione dal secondo vettore si ottiene un residuo ortogonale al primo e diverso da zero, perché i due vettori iniziali sono linearmente indipendenti.`,
    it`Per ottenere il secondo vettore della base ortonormale si divide il residuo per la sua norma, che vale circa ${number(Math.hypot(...rest), 2)}.`,
  ];
  function show(k, t) {
    one.aim(origin, at(k ? (k === 1 ? mixPoint(B1, first, t) : first) : B1));
    two.aim(origin, at(k < 3 ? B2 : k === 3 ? mixPoint(B2, rest, t) : mixPoint(rest, second, t)));
    const share = k === 2 ? t : k === 3 ? 1 - t : 0;
    shade.fade(share).aim(origin, at(foot));
    drop.fade(share).draw([at(B2), at(foot)]);
  }
  return { scene, steps, show };
}

const MEASURES = [1, 2, 2, 4];
/** The sum of the squares of the differences between the measures and a + b·x. */
export const squares = (a, b) => MEASURES.reduce((sum, y, x) => sum + (y - a - b * x) ** 2, 0);
export function line() {
  const scene = new Scene(
    it`Scarti verticali di quattro misure da tre rette e confronto fra le somme dei quadrati degli scarti`,
  );
  const { at, marks, title } = wall(scene, { from: -0.3, to: 3.3, top: 4, wide: 400, tall: 170 });
  marks([0, 1, 2, 3]);
  title(it`Istante della misura`);
  scene.room(at(-0.3, 2.6), at(3.3, 4.6));
  const gaps = MEASURES.map((y, x) => scene.wire([at(x, y)], 'curve amber'));
  const law = scene.wire([at(0)], 'curve teal');
  MEASURES.forEach((y, x) => scene.ball(at(x, y), 7, 'blue'));
  const lines = [
    [2.25, 0],
    [1, 1],
    [0.9, 0.9],
  ];
  const told = lines.map(([a, b]) => number(squares(a, b), 2));
  const steps = [
    it`La retta orizzontale ha per ordinata la media delle quattro misure. La somma dei quadrati degli scarti, rappresentati dai segmenti color ambra, vale ${told[0]}.`,
    it`Poiché la retta y = 1 + x passa per tre dei quattro punti, alla somma dei quadrati contribuisce soltanto lo scarto del quarto punto. Il suo quadrato vale ${told[1]}.`,
    it`Per la retta y = 0,9 + 0,9x la somma dei quadrati degli scarti raggiunge il minimo di ${told[2]}, benché nessuno dei quattro punti giaccia sulla retta.`,
  ];
  function show(k, t) {
    const [a, b] = lines[k].map((v, i) => mix(lines[Math.max(0, k - 1)][i], v, t));
    law.draw([at(-0.3, a - 0.3 * b), at(3.3, a + 3.3 * b)]);
    gaps.forEach((gap, x) => gap.draw([at(x, MEASURES[x]), at(x, a + b * x)]));
  }
  return { scene, steps, show };
}
