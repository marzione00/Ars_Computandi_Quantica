// Bases: what one, two and three vectors generate, one vector in two bases, a parabola in the basis of its values.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix, mixPoint } from '../engine/space.mjs';
import { arrived, wall } from '../transition/plot.mjs';

const FIRST = [
  [150, 30, 0],
  [20, 120, 0],
  [30, 20, 130],
];
export function span() {
  const scene = new Scene(
    it`Una retta, un piano e lo spazio tridimensionale generati da uno, due e tre vettori linearmente indipendenti`,
  );
  scene.board([420, 320]);
  const origin = [130, 100, 0];
  const point = parts => origin.map((v, i) => v + parts.reduce((sum, c, j) => sum + c * FIRST[j][i], 0));
  const line = scene.wire([point([-0.7]), point([1.7])], 'track dashed');
  const plane = scene.tile([point([0]), point([1]), point([1, 1]), point([0, 1])], 'blue');
  const edges = [
    [0, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
    [0, 1, 1],
  ];
  const cage = scene.wire([...edges, edges[0]].map(point), 'track dashed');
  const posts = edges
    .slice(1)
    .map(([a, b]) => scene.wire([point([a, b, 0]), point([a, b, 1])], 'track dashed'));
  const arrows = FIRST.map((_, j) =>
    scene.arrow(origin, point([0, 1, 2].map(i => (i === j ? 1 : 0))), 'arrow blue bold'),
  );
  const made = scene.arrow(origin, point([1]), 'arrow amber bold');
  scene.key(
    [330, 0, 90],
    [
      ['blue', it`Vettori indipendenti`],
      ['amber', it`Combinazione`],
    ],
  );
  const targets = [[1.5], [0.8, 0.7], [1, 0.3, 0.6]];
  const foot = scene.wire([point([1, 0.3]), point([1, 0.3, 0.6])], 'track dashed');
  const steps = [
    it`I multipli del vettore azzurro, diverso da zero, formano una retta. Il vettore color ambra si ottiene moltiplicando quello azzurro per 1,5 e ne conserva quindi il verso.`,
    it`I due vettori azzurri formano una base del piano che generano. Il vettore color ambra è la loro combinazione lineare con coefficienti 0,8 e 0,7, le sue coordinate in questa base.`,
    it`Con il terzo vettore, esterno al piano, si ottiene una base dello spazio tridimensionale. Le coordinate del vettore color ambra sono ora 1, 0,3 e 0,6.`,
  ];
  function show(k, t) {
    line.fade(k ? 1 - arrived(1, k, t) * 0.7 : 1);
    plane.fade(arrived(1, k, t) * 0.6);
    [cage, ...posts].forEach(part => part.fade(arrived(2, k, t) * 0.7));
    foot.fade(k === 2 ? t : 0);
    arrows.forEach((arrow, j) => arrow.fade(j ? arrived(j, k, t) : 1));
    const goal = point(targets[k]);
    made.aim(origin, k ? mixPoint(point(targets[k - 1]), goal, t) : goal);
  }
  return { scene, steps, show };
}

const OBLIQUE = [
  [2, 1],
  [1, 2],
];
const VECTOR = [4, 5];
/** The coordinates of a vector of the plane in a basis. */
export function coordinates([x, y], [[a, b], [c, d]]) {
  const area = a * d - b * c;
  return [(x * d - y * c) / area, (a * y - b * x) / area];
}
export function grids() {
  const scene = new Scene(it`Coordinate dello stesso vettore nella base canonica e in una base obliqua`);
  const [unit, across, deep] = [44, 7, 6];
  scene.box([0, 0, -8], [across * unit, deep * unit, 8], 'board');
  const at = ([x, y]) => [unit * (x + 0.5), unit * (deep - 0.5 - y), 0];
  /** The lines where one coordinate is whole, inside the board. */
  const lines = ([u, v]) => {
    const inside = ([x, y]) => x >= -0.5 && y >= -0.5 && x <= across - 0.5 && y <= deep - 0.5;
    const list = [];
    for (let n = -6; n <= 7; n++)
      for (const [p, q] of [
        [u, v],
        [v, u],
      ]) {
        const points = Array.from({ length: 281 }, (_, i) => {
          const s = -7 + i / 20;
          return [n * p[0] + s * q[0], n * p[1] + s * q[1]];
        }).filter(inside);
        if (points.length > 1) list.push(scene.wire([points[0], points.at(-1)].map(at), 'axis'));
      }
    return list;
  };
  const bases = [
    [
      [1, 0],
      [0, 1],
    ],
    OBLIQUE,
  ];
  const nets = bases.map(lines);
  const path = scene.wire([at([0, 0])], 'track dashed');
  const units = [0, 1].map(() => scene.arrow(at([0, 0]), at([1, 0]), 'arrow teal bold'));
  scene.arrow(at([0, 0]), at(VECTOR), 'arrow amber bold');
  scene.key(
    [across * unit, -20, 60],
    [
      ['amber', it`Vettore`],
      ['teal', it`Vettori della base`],
    ],
  );
  const steps = [
    it`La griglia della base canonica permette di leggere le coordinate del vettore color ambra contando, a partire dall’origine, 4 unità lungo il primo asse e 5 lungo il secondo.`,
    it`Sommando al vettore (2, 1) il doppio di (1, 2) si ottiene ancora (4, 5). Nella base obliqua lo stesso vettore ha dunque coordinate 1 e 2.`,
  ];
  function show(k, t) {
    nets.forEach((net, i) => net.forEach(part => part.fade(i === k ? (k ? t : 1) : i < k ? 1 - t : 0)));
    const [u, v] = bases[k].map((goal, j) => (k ? goal.map((x, i) => mix(bases[0][j][i], x, t)) : goal));
    units[0].aim(at([0, 0]), at(u));
    units[1].aim(at([0, 0]), at(v));
    const [a] = coordinates(VECTOR, [u, v]);
    path.draw([at([0, 0]), at([a * u[0], a * u[1]]), at(VECTOR)]);
  }
  return { scene, steps, show };
}

const [PLACES, VALUES] = [
  [1, 2, 3],
  [2, 3, 1.5],
];
/** The polynomial that is 1 in one of the places and 0 in the others. */
export const single = (j, x) =>
  PLACES.reduce(
    (product, place, i) => (i === j ? product : (product * (x - place)) / (PLACES[j] - place)),
    1,
  );
export function values() {
  const scene = new Scene(it`Interpolazione di tre punti mediante la somma di tre polinomi di secondo grado`);
  const { at, curve, marks, title } = wall(scene, { from: 0.5, to: 3.5, top: 3, wide: 420, tall: 150 });
  marks(PLACES);
  title(it`Variabile x`);
  scene.room(at(0.85, 3.4));
  const parts = PLACES.map((_, j) => curve(x => VALUES[j] * single(j, x), 'teal', 0.85, 3.15));
  const whole = curve(
    x => PLACES.reduce((sum, _, j) => sum + VALUES[j] * single(j, x), 0),
    'amber',
    0.6,
    3.4,
  );
  const dots = PLACES.map((x, j) => scene.ball(at(x, VALUES[j]), 7, 'amber'));
  const told = VALUES.map(value => number(value, 1));
  const steps = [
    ...PLACES.map(
      (x, j) =>
        it`Il polinomio evidenziato vale ${told[j]} per x = ${x} e si annulla nelle altre due ascisse assegnate, per cui contribuisce a una sola delle tre ordinate.`,
    ),
    it`La curva color ambra rappresenta il polinomio interpolante, somma dei tre polinomi. Le sue coordinate nella base di Lagrange coincidono con le ordinate dei punti assegnati, ${told[0]}, ${told[1]} e ${told[2]}.`,
  ];
  function show(k, t) {
    parts.forEach((part, j) => part.fade(k === 3 ? 0.45 : j === k ? (k ? t : 1) : j < k ? 0.45 : 0));
    dots.forEach((dot, j) => dot.fade(arrived(j, k, j ? t : 1)));
    whole.fade(k === 3 ? 1 : 0).reveal(k === 3 ? t : 0);
  }
  return { scene, steps, show };
}
