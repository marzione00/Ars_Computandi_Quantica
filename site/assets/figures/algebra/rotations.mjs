// The exponential: phases that turn with the energies, the turn around an oblique axis, a turn made of small steps.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { globe } from '../concepts/globe.mjs';
import { dial } from '../concepts/parts.mjs';
import { Scene } from '../engine/scene.mjs';
import { turned } from '../phenomena/bloch.mjs';
import { between } from '../transition/plot.mjs';

const HALF = Math.SQRT1_2;
const [X, Z] = [
  [1, 0, 0],
  [0, 0, 1],
];
/** The unitary matrix of a turn, as the four real numbers of cos(θ/2) I − i sin(θ/2) n·σ. */
export const about = (axis, angle) => [
  Math.cos(angle / 2),
  ...axis.map(value => value * Math.sin(angle / 2)),
];
/** The product of two of them: the second one is done first. */
export function compose([p, ...u], [q, ...v]) {
  const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const cross = [0, 1, 2].map(i => {
    const [j, k] = [(i + 1) % 3, (i + 2) % 3];
    return u[j] * v[k] - u[k] * v[j];
  });
  return [p * q - dot, ...[0, 1, 2].map(i => p * v[i] + q * u[i] + cross[i])];
}
/** The greatest stretching of the difference of two such matrices. */
export const distance = (a, b) => Math.hypot(...a.map((value, i) => value - b[i]));

const ENERGIES = [1, 2, 3.5];
const COLOURS = ['blue', 'amber', 'teal'];
export function winding() {
  const scene = new Scene(it`Tre energie su una retta e le fasi corrispondenti su un cerchio`);
  scene.board([520, 250]);
  const { arrow } = dial(scene, [130, 125], 88);
  const place = energy => [270 + 60 * energy, 125, 0];
  scene.wire([place(0), place(3.9)], 'axis');
  [0, 1, 2, 3].forEach(n => scene.engrave(place(n).with(1, 160), number(n, 0), { size: 16, name: 'quiet' }));
  scene.engrave(place(2).with(1, 206), it`energia`, { size: 17 });
  ENERGIES.forEach((energy, i) => scene.ball(place(energy), 9, COLOURS[i]));
  const hands = COLOURS.map(arrow);
  const times = [0, 0.6, 2 * Math.PI, 4 * Math.PI];
  const steps = [
    it`All’inizio le tre fasi sono uguali, e l’evoluzione è la matrice identica.`,
    it`Trascorso un tempo di 0,6 ogni freccia è ruotata in senso orario di un angolo proporzionale all’energia. Nessuna ha cambiato lunghezza.`,
    it`Al tempo 2π le prime due hanno compiuto uno e due giri, e la terza tre e mezzo: ha la fase opposta alle altre.`,
    it`Al tempo 4π anche la terza ha compiuto un numero intero di giri, e l’evoluzione è di nuovo la matrice identica.`,
  ];
  function show(k, t) {
    const time = between(times, k, t);
    // The three lengths differ a little, so that the arrows are seen when they lie on each other.
    hands.forEach((hand, i) => hand.turn(-ENERGIES[i] * time, 1 - 0.14 * i));
  }
  return { scene, steps, show };
}

const OBLIQUE = [HALF, 0, HALF];
export function cone() {
  const scene = new Scene(it`Una freccia che ruota attorno a un asse obliquo su una sfera`);
  const { at, path, hand } = globe(scene);
  scene.wire([at(OBLIQUE.map(v => -1.25 * v)), at(OBLIQUE.map(v => 1.25 * v))], 'curve green');
  const trail = path('amber');
  const arrow = hand('blue');
  const angles = [0, 90, 180, 360].map(degrees => (degrees * Math.PI) / 180);
  const steps = [
    it`Lo stato 0 è rappresentato dalla freccia verticale. L’asse di rotazione si trova a 45 gradi, fra x e z.`,
    it`Dopo un quarto di giro la freccia ha percorso un arco attorno all’asse, conservando l’angolo che forma con esso.`,
    it`Dopo mezzo giro si trova lungo x: è lo stato +, il risultato della porta H.`,
    it`Dopo un giro completo la freccia è tornata al principio. La matrice corrispondente è l’opposto dell’identità.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    const now = share => turned(Z, OBLIQUE, angle * share);
    trail.draw(Array.from({ length: 73 }, (_, i) => now(i / 72))).fade(angle ? 1 : 0);
    arrow.aim(now(1));
  }
  return { scene, steps, show };
}

/** The places of the state while a turn of half a circle is made of n steps around z and then around the other axis. */
export function stepped(count, axis = X, detail = 12) {
  const long = Math.hypot(axis[0], axis[1], axis[2] + 1);
  const angle = Math.PI / (long * count);
  const list = [Z];
  for (let n = 0; n < 2 * count; n++) {
    const from = list.at(-1);
    for (let i = 1; i <= detail; i++) list.push(turned(from, n % 2 ? axis : Z, (angle * i) / detail));
  }
  return list;
}
/** The matrices of the exact turn and of the one made of steps, and the limit of the lesson for their distance. */
export function compared(count, axis = X) {
  const sum = [axis[0], axis[1], axis[2] + 1];
  const long = Math.hypot(...sum);
  const angle = Math.PI / (long * count);
  const one = compose(about(axis, angle), about(Z, angle));
  let all = [1, 0, 0, 0];
  for (let n = 0; n < count; n++) all = compose(one, all);
  const exact = about(sum.map(v => v / long), Math.PI); // prettier-ignore
  const sine = Math.hypot(axis[0], axis[1]);
  return { error: distance(all, exact), limit: (Math.PI ** 2 * sine) / (4 * long ** 2 * count) };
}
const COUNTS = [1, 2, 4, 8];
export function stairs() {
  const scene = new Scene(
    it`Il percorso di uno stato sulla sfera, ottenuto con un numero crescente di passi`,
  );
  const { path, hand } = globe(scene);
  const exact = path('green');
  exact.draw(Array.from({ length: 49 }, (_, i) => turned(Z, OBLIQUE, (Math.PI * i) / 48)));
  const trail = path('amber');
  const arrow = hand('blue');
  const told = COUNTS.map(count => percent((1 + stepped(count).at(-1)[2]) / 2, 1));
  const steps = [
    it`Un solo passo: una rotazione attorno a z, che lascia fermo lo stato 0, e una attorno a x. Il punto d’arrivo è lontano da quello esatto, e la probabilità di leggere 0 è ${told[0]} in luogo del 50%.`,
    it`Due passi: il percorso è una spezzata di archi, e la probabilità diventa ${told[1]}.`,
    it`Quattro passi: la spezzata si avvicina all’arco esatto, e la probabilità è ${told[2]}.`,
    it`Otto passi: ${told[3]}. Raddoppiando il numero dei passi la distanza fra le due rotazioni si dimezza all’incirca.`,
  ];
  const paths = COUNTS.map(count => stepped(count, X, Math.max(3, 24 / count)));
  function show(k, t) {
    const list = paths[k].slice(0, 1 + Math.round(t * (paths[k].length - 1)));
    trail.draw(list);
    arrow.aim(list.at(-1));
  }
  return { scene, steps, show };
}
