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
  const scene = new Scene(it`Evoluzione dei fattori di fase di tre autostati di energia 1, 2 e 3,5`);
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
    it`All’istante iniziale le tre frecce coincidono perché tutti i fattori di fase valgono 1. L’operatore di evoluzione è dunque l’identità.`,
    it`Al tempo 0,6 le frecce hanno percorso in senso orario angoli proporzionali alle rispettive energie. La lunghezza di ciascuna è rimasta unitaria.`,
    it`Al tempo 2π la prima freccia ha compiuto un giro e la seconda due. La terza ha compiuto tre giri e mezzo e punta quindi in verso opposto alle altre.`,
    it`Al tempo 4π le tre frecce hanno compiuto rispettivamente due, quattro e sette giri. Tutti i fattori di fase valgono di nuovo 1 e l’operatore di evoluzione torna a essere l’identità.`,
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
  const scene = new Scene(it`Rotazione del vettore di Bloch attorno alla bisettrice fra gli assi x e z`);
  const { at, path, hand } = globe(scene);
  scene.wire([at(OBLIQUE.map(v => -1.25 * v)), at(OBLIQUE.map(v => 1.25 * v))], 'curve green');
  const trail = path('amber');
  const arrow = hand('blue');
  const angles = [0, 90, 180, 360].map(degrees => (degrees * Math.PI) / 180);
  const steps = [
    it`Il vettore di Bloch dello stato 0 punta lungo l’asse z e forma un angolo di 45° con l’asse di rotazione, indicato in verde.`,
    it`L’estremo del vettore descrive una circonferenza attorno all’asse verde. Dopo un quarto di giro l’angolo con l’asse misura ancora 45°, come in ogni punto della rotazione.`,
    it`Dopo mezzo giro il vettore punta lungo l’asse x e rappresenta lo stato +. Sullo stato iniziale la porta H produce lo stesso risultato a meno di una fase globale.`,
    it`Dopo un giro completo la matrice di evoluzione è −I, per cui il vettore di stato cambia segno e il vettore di Bloch torna nella posizione iniziale.`,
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
    it`Approssimazione di una rotazione sulla sfera di Bloch mediante rotazioni alternate attorno agli assi z e x`,
  );
  const { path, hand } = globe(scene);
  const exact = path('green');
  exact.draw(Array.from({ length: 49 }, (_, i) => turned(Z, OBLIQUE, (Math.PI * i) / 48)));
  const trail = path('amber');
  const arrow = hand('blue');
  const told = COUNTS.map(count => percent((1 + stepped(count).at(-1)[2]) / 2, 1));
  const steps = [
    it`Con un solo passo, la rotazione attorno a z lascia invariato il vettore iniziale. Dopo la rotazione attorno a x la probabilità di leggere 0 è del ${told[0]}, a fronte del 50% previsto dal calcolo esatto.`,
    it`Passando da uno a due passi si dimezza l’angolo di ogni rotazione attorno agli assi z e x e la probabilità finale di leggere 0 sale al ${told[1]}.`,
    it`Con quattro passi gli archi color ambra si avvicinano alla circonferenza verde e la probabilità di leggere 0 raggiunge il ${told[2]}.`,
    it`Con otto passi la probabilità di leggere 0 raggiunge il ${told[3]}, con uno scarto di circa mezzo punto percentuale dal valore esatto del 50%.`,
  ];
  const paths = COUNTS.map(count => stepped(count, X, Math.max(3, 24 / count)));
  function show(k, t) {
    const list = paths[k].slice(0, 1 + Math.round(t * (paths[k].length - 1)));
    trail.draw(list);
    arrow.aim(list.at(-1));
  }
  return { scene, steps, show };
}
