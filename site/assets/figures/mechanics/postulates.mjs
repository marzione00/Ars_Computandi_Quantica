// The postulates: a projection on a plane or on a line, the three squares of Pythagoras, a system that is watched.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { gauge } from '../concepts/parts.mjs';
import { Scene } from '../engine/scene.mjs';
import { mixPoint } from '../engine/space.mjs';
import { turned } from '../phenomena/bloch.mjs';
import { wall } from '../transition/plot.mjs';

export const STATE = [0.64, -0.48, 0.6];
export function subspace() {
  const scene = new Scene(
    it`Proiezione del vettore di stato sui due autospazi di un’osservabile, un piano e la retta a esso perpendicolare`,
  );
  const r = 170;
  const at = v => v.map(value => value * r);
  scene.board([240, 240], 48, [-40, -180]);
  scene.wire([at([0, 0, 0]), at([0, 0, 1.15])], 'curve');
  scene.plate(at([0, 0, 1.15]), [-30, -10], it`Secondo autovalore`, 'amber');
  scene.plate([200, 20, 0], [30, 20], it`Primo autovalore`, 'teal');
  const ghost = scene.arrow([0, 0, 0], at(STATE), 'arrow bold');
  const drop = scene.wire([at(STATE), at(STATE)], 'track dashed');
  const vector = scene.arrow([0, 0, 0], at(STATE), 'arrow blue bold');
  scene.room(at([0, 0, 1.2]), at([0.8, -0.6, 0.1]));
  const [x, y, z] = STATE;
  const flat = x * x + y * y;
  const ends = [STATE, [x, y, 0], [0, 0, z], [x, 0, 0]].map(v => {
    const size = Math.hypot(...v);
    return [v, v.map(value => value / size)];
  });
  const steps = [
    it`Al primo autovalore è associato il piano orizzontale, al secondo la retta verticale. Nella base della figura il vettore di stato ha componenti 0,64, −0,48 e 0,60.`,
    it`Sommando i quadrati delle prime due componenti si ottiene la probabilità del primo esito, pari a ${number(flat, 2)}. Nella misura di Lüders la proiezione sul piano e la successiva normalizzazione conservano il rapporto fra le due componenti.`,
    it`Al secondo esito corrisponde la probabilità ${number(1 - flat, 2)}, pari al quadrato della terza componente. La proiezione sulla retta verticale, una volta normalizzata, dà il versore di quella retta.`,
    it`Una misura più fine distingue anche due direzioni ortogonali nel piano. La proiezione sull’asse indicato elimina la componente lungo l’altro asse, che la misura di Lüders conservava.`,
  ];
  function show(k, t) {
    const [near, far] = ends[k];
    // In the first half the vector falls on the plane or on the line, in the second it recovers its length.
    const now = k ? (t < 0.5 ? mixPoint(STATE, near, 2 * t) : mixPoint(near, far, 2 * t - 1)) : STATE;
    vector.aim([0, 0, 0], at(now));
    ghost.fade(k ? 0.5 : 0);
    drop.draw([at(STATE), at(near)]).fade(k ? 1 : 0);
  }
  return { scene, steps, show };
}

const FIXED = [0.64, -0.48, 0.6];
/** The three perpendicular axes at some moments: each is a turn of the first one. */
export function triad(moment) {
  const angle = [0, 40, 85, 130][moment] * (Math.PI / 180);
  const axis = [1 / 3, 2 / 3, 2 / 3];
  return [0, 1, 2].map(i =>
    turned(
      [0, 1, 2].map(j => (i === j ? 1 : 0)),
      axis,
      angle,
    ),
  );
}
export const squares = axes =>
  axes.map(axis => axis.reduce((sum, value, i) => sum + value * FIXED[i], 0) ** 2);
export function axes() {
  const scene = new Scene(
    it`Probabilità di tre esiti al ruotare di una base ortonormale rispetto a un vettore di stato fisso`,
  );
  const r = 120;
  const colours = ['blue', 'teal', 'green'];
  const at = v => v.map(value => value * r);
  const hands = colours.map(colour => scene.arrow([0, 0, 0], at([0, 0, 1]), `arrow ${colour} bold`));
  const vector = scene.arrow([0, 0, 0], at(FIXED), 'arrow amber bold');
  vector.fade(1);
  scene.plate(at(FIXED), [16, -30], it`Stato`, 'amber');
  // The farthest places that an axis can reach on the drawing, on the four sides.
  scene.room(at([-0.71, 0.71, 0]), at([0.71, -0.71, 0]), at([-0.41, -0.41, 0.82]), at([0.41, 0.41, -0.82]));
  // The bars stand on a board to the right, on the same level as the origin.
  const [bx, by] = [270, -110];
  scene.board([230, 100], 46, [bx, by]);
  const bars = ['1', '2', '3'].map((name, i) =>
    gauge(scene, [bx + 20 + 68 * i, by + 16], name, { tall: 120 }),
  );
  const told = [0, 1, 2, 3].map(k => squares(triad(k)).map(value => number(value, 2)));
  const steps = [
    it`Le barre indicano i quadrati delle lunghezze delle proiezioni del vettore di stato sui tre assi. Le probabilità così ottenute valgono, ai centesimi, ${told[0][0]}, ${told[0][1]} e ${told[0][2]}.`,
    it`Dopo la rotazione le barre indicano ${told[1][0]}, ${told[1][1]} e ${told[1][2]}. Poiché il primo asse è quasi perpendicolare al vettore di stato, la probabilità del primo esito è circa 0,0025 e si arrotonda a zero.`,
    it`Nella terza base si ottengono le probabilità ${told[2][0]}, ${told[2][1]} e ${told[2][2]}. Se due assi ruotano attorno al terzo, la proiezione su quest’ultimo resta invariata e con essa la probabilità corrispondente.`,
    it`La quarta terna dà ${told[3][0]}, ${told[3][1]} e ${told[3][2]}. Per il teorema di Gleason, se la probabilità di ciascun asse è indipendente dalla terna e la somma vale uno per ogni terna, le probabilità seguono la regola di Born.`,
  ];
  function show(k, t) {
    const [from, to] = [triad(Math.max(0, k - 1)), triad(k)];
    // Between two moments the axes turn: a mean of the two, made perpendicular again, is close enough to the turn.
    const now = perpendicular(from.map((axis, i) => mixPoint(axis, to[i], t)));
    hands.forEach((hand, i) => hand.aim([0, 0, 0], at(now[i])));
    squares(now).forEach((value, i) => bars[i](value, number(value, 2), colours[i]));
  }
  return { scene, steps, show };
}
/** Three vectors made perpendicular and of length 1, one after the other. */
export function perpendicular(list) {
  const made = [];
  for (const vector of list) {
    const rest = made.reduce((left, one) => {
      const dot = left.reduce((sum, value, i) => sum + value * one[i], 0);
      return left.map((value, i) => value - dot * one[i]);
    }, vector);
    const size = Math.hypot(...rest);
    made.push(rest.map(value => value / size));
  }
  return made;
}

/** Joint probability of zero at each earlier scheduled measurement and at the indicated time. */
export function stayed(share, count) {
  const done = Math.min(count - 1, Math.floor(share * count + 1e-9));
  const kept = Math.cos(Math.PI / (2 * count)) ** 2;
  return kept ** done * Math.cos((Math.PI * (share - done / count)) / 2) ** 2;
}
const WATCHES = [1, 2, 4, 16];
export function watched() {
  const scene = new Scene(
    it`Effetto Zenone in un sistema a due livelli e probabilità di ottenere solo zeri con una, due, quattro e sedici misure`,
  );
  const { at, points, marks, title } = wall(scene, { to: 1, wide: 440, tall: 170, depth: 130 });
  marks([0, 0.5, 1], x => number(x, 1));
  title(it`Tempo in unità di T`);
  scene.wire([at(0, 1), at(1, 1)], 'track dashed');
  const lines = WATCHES.map(count =>
    scene.wire(
      points(x => stayed(x, count), 0, 1, 320),
      'curve blue',
    ),
  );
  scene.room(at(0, 1.1));
  const told = WATCHES.map(count => percent(stayed(1, count), 1));
  const steps = [
    it`In assenza di misure intermedie l’impulso trasferisce il sistema da |0⟩ a |1⟩ nel tempo T, per cui la probabilità di leggere zero all’istante T è nulla.`,
    it`A metà dell’impulso si ottiene zero con probabilità 1/2. Se si è ottenuto zero, la probabilità di leggerlo di nuovo alla fine è 1/2, per cui la sequenza 00 ha probabilità 1/4, ossia il ${told[1]}.`,
    it`Con quattro misure a intervalli uguali la probabilità di ottenere sempre zero sale a circa il ${told[2]}. Dopo ciascuno zero il sistema riparte da |0⟩ e la probabilità di transizione cresce inizialmente come il quadrato del tempo.`,
    it`Con sedici misure la probabilità di ottenere sempre zero è circa l’${told[3]}. Quella di leggere zero all’ultima misura è maggiore, circa l’86,7%, perché comprende anche i ritorni a |0⟩ dopo un esito 1.`,
  ];
  function show(k, t) {
    lines.forEach((one, i) => one.fade(i === k ? 1 : i < k ? 0.35 : 0).reveal(i === k ? t : 1));
  }
  return { scene, steps, show };
}
