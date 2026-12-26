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
  const scene = new Scene(it`Un vettore proiettato su un piano e su una retta perpendicolare`);
  const r = 170;
  const at = v => v.map(value => value * r);
  scene.board([240, 240], 48, [-40, -180]);
  scene.wire([at([0, 0, 0]), at([0, 0, 1.15])], 'curve');
  scene.plate(at([0, 0, 1.15]), [-30, -10], it`Secondo valore`, 'amber');
  scene.plate([200, 20, 0], [30, 20], it`Primo valore`, 'teal');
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
    it`Lo stato ha componenti 0,64, −0,48 e 0,60. La grandezza vale lo stesso su tutto il piano, e ha un altro valore sulla retta verticale.`,
    it`Se la misura dà il primo valore, con probabilità ${number(flat, 2)}, lo stato si proietta sul piano e poi riprende lunghezza 1. Le due componenti nel piano conservano il loro rapporto, e la sovrapposizione rimane.`,
    it`Se dà il secondo, con probabilità ${number(1 - flat, 2)}, lo stato diventa verticale.`,
    it`Nella versione di von Neumann il primo valore ridurrebbe lo stato a un solo asse del piano, per esempio questo. Il rapporto fra le due componenti andrebbe perduto senza che il risultato lo richieda.`,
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
    it`Un vettore fisso, tre assi perpendicolari che ruotano e i quadrati delle proiezioni`,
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
    it`I quadrati delle tre proiezioni sono ${told[0][0]}, ${told[0][1]} e ${told[0][2]}, e la loro somma è 1.`,
    it`La terna è ruotata, e le probabilità sono diventate ${told[1][0]}, ${told[1][1]} e ${told[1][2]}. La somma è ancora 1.`,
    it`Per una terza terna si trova ${told[2][0]}, ${told[2][1]} e ${told[2][2]}. Ogni asse appartiene a infinite terne, e in tutte riceve la stessa probabilità.`,
    it`Con ${told[3][0]}, ${told[3][1]} e ${told[3][2]} la somma è di nuovo 1. Il teorema esclude che un’altra regola abbia questa proprietà per tutte le terne.`,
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

/** The probability of never having left, at a share of the time that a passage takes, with n measurements in it. */
export function stayed(share, count) {
  const done = Math.min(count - 1, Math.floor(share * count + 1e-9));
  const kept = Math.cos(Math.PI / (2 * count)) ** 2;
  return kept ** done * Math.cos((Math.PI * (share - done / count)) / 2) ** 2;
}
const WATCHES = [1, 2, 4, 16];
export function watched() {
  const scene = new Scene(
    it`La probabilità di restare nello stato iniziale con un numero crescente di misure`,
  );
  const { at, points, marks, title } = wall(scene, { to: 1, wide: 440, tall: 170, depth: 130 });
  marks([0, 0.5, 1], x => number(x, 1));
  title(it`Tempo, rispetto alla durata del passaggio`);
  scene.wire([at(0, 1), at(1, 1)], 'track dashed');
  const lines = WATCHES.map(count =>
    scene.wire(
      points(x => stayed(x, count), 0, 1, 320),
      'curve blue',
    ),
  );
  scene.room(at(0, 1.1));
  const told = WATCHES.map(count => percent(stayed(1, count), 0));
  const steps = [
    it`Con la sola misura finale la probabilità scende a zero: il passaggio si compie.`,
    it`Una misura a metà del tempo riporta il sistema all’inizio, e la probabilità finale è ${told[1]}.`,
    it`Con quattro misure è ${told[2]}. Dopo ciascuna la discesa ricomincia lentamente, perché per tempi brevi dipende dal quadrato del tempo.`,
    it`Con sedici misure la probabilità finale è ${told[3]}.`,
  ];
  function show(k, t) {
    lines.forEach((one, i) => one.fade(i === k ? 1 : i < k ? 0.35 : 0).reveal(i === k ? t : 1));
  }
  return { scene, steps, show };
}
