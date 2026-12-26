// Linear mappings of the plane: a turn and a stretch in the two orders, the area of the image of a square, two mirrors.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { dial } from '../concepts/parts.mjs';

const TURN = 2 * Math.PI;
/** The product of two matrices of the plane, written by rows. */
export const multiply = ([[a, b], [c, d]], [[e, f], [g, h]]) => [
  [a * e + b * g, a * f + b * h],
  [c * e + d * g, c * f + d * h],
];
export const apply = ([[a, b], [c, d]], [x, y]) => [a * x + b * y, c * x + d * y];
export const turn = angle => [
  [Math.cos(angle), -Math.sin(angle)],
  [Math.sin(angle), Math.cos(angle)],
];
const stretch = factor => [
  [factor, 0],
  [0, 1],
];

const SHAPE = [
  [0, 0],
  [1, 0],
  [0.25, 0.7],
];
const WIDER = 1.8;
export function orders() {
  const scene = new Scene(it`Un triangolo ruotato e allungato nei due ordini`);
  const [unit, side] = [72, 300];
  scene.board([side, side]);
  scene.board([side, side], 40, [side + 24, 0]);
  const planes = [0, side + 24].map(left => ([x, y]) => [left + 130 + unit * x, 190 - unit * y, 0]);
  const shapes = planes.map((at, i) => {
    scene.wire([at([-1.7, 0]), at([2.2, 0])], 'axis');
    scene.wire([at([0, -1.3]), at([0, 2.4])], 'axis');
    scene.wire([...SHAPE, SHAPE[0]].map(at), 'track dashed');
    return scene.tile(SHAPE.map(at), i ? 'amber' : 'blue');
  });
  scene.plate(planes[0]([0, 2.4]), [-30, -30], it`Prima ruota`, 'blue');
  scene.plate(planes[1]([0, 2.4]), [30, -40], it`Prima allunga`, 'amber');
  const steps = [
    it`Le due copie dello stesso triangolo si trovano nella posizione di partenza.`,
    it`La prima viene ruotata di 90°, la seconda viene allungata in orizzontale nel rapporto ${number(WIDER, 1)}.`,
    it`Si esegue l’altra operazione. La prima copia è alta 1 e larga ${number(0.7 * WIDER, 2)}, la seconda è alta ${number(WIDER, 1)} e larga 0,7.`,
  ];
  function show(k, t) {
    const [one, two] = [k === 1 ? t : k ? 1 : 0, k === 2 ? t : 0];
    const quarter = share => turn((share * TURN) / 4);
    const wide = share => stretch(mix(1, WIDER, share));
    const maps = [multiply(wide(two), quarter(one)), multiply(quarter(two), wide(one))];
    shapes.forEach((shape, i) => shape.draw(SHAPE.map(point => planes[i](apply(maps[i], point)))));
  }
  return { scene, steps, show };
}

const SQUARE = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];
const MAPS = [
  [
    [1.4, 0.6],
    [0.3, 1.2],
  ],
  [
    [0.5, 1.3],
    [1.2, 0.4],
  ],
  [
    [1.2, 0.6],
    [0.8, 0.4],
  ],
];
export const determinant = ([[a, b], [c, d]]) => a * d - b * c;
export function areas() {
  const scene = new Scene(it`Un quadrato e le sue immagini per tre matrici`);
  const unit = 116;
  scene.board([2.9 * unit, 2.5 * unit]);
  const at = ([x, y]) => [unit * (x + 0.4), unit * (2.1 - y), 0];
  scene.wire([at([-0.3, 0]), at([2.4, 0])], 'axis');
  scene.wire([at([0, -0.3]), at([0, 2])], 'axis');
  scene.wire([...SQUARE, SQUARE[0]].map(at), 'track dashed');
  const shape = scene.tile(SQUARE.map(at), 'blue');
  const sides = ['amber', 'teal'].map(name => scene.arrow(at([0, 0]), at([1, 0]), `arrow ${name} bold`));
  scene.key(
    [2.9 * unit, 0, 50],
    [
      ['amber', it`Prima colonna`],
      ['teal', it`Seconda colonna`],
    ],
  );
  const told = MAPS.map(map => number(determinant(map), 2));
  const steps = [
    it`Le colonne della prima matrice sono i lati di un parallelogramma di area ${told[0]}. Tutte le figure del piano vengono ingrandite in questa proporzione.`,
    it`Con la seconda matrice i due lati si sono scambiati di posto. Il determinante è ${told[1]}: il segno indica che l’orientamento è rovesciato.`,
    it`Le colonne della terza matrice sono parallele. Il parallelogramma si riduce a un segmento, il determinante è zero e la trasformazione non si può invertire.`,
  ];
  const identity = [
    [1, 0],
    [0, 1],
  ];
  function show(k, t) {
    const from = k ? MAPS[k - 1] : identity;
    const now = MAPS[k].map((row, i) => row.map((v, j) => mix(from[i][j], v, t)));
    shape.draw(SQUARE.map(point => at(apply(now, point))));
    sides.forEach((arrow, j) => arrow.aim(at([0, 0]), at([now[0][j], now[1][j]])));
  }
  return { scene, steps, show };
}

/** The mirror whose axis is at an angle. */
export const mirror = angle => [
  [Math.cos(2 * angle), Math.sin(2 * angle)],
  [Math.sin(2 * angle), -Math.cos(2 * angle)],
];
const AXES = [0, TURN / 16];
const START = (50 * TURN) / 360;
/** The angles of a vector after two mirrors, in degrees. */
export const reflected = (start, axes) =>
  axes.reduce((list, axis) => [...list, 2 * axis - list.at(-1)], [start]);
export function mirrors() {
  const scene = new Scene(it`Un vettore riflesso rispetto a due rette, nei due ordini`);
  const [side, r] = [270, 88];
  scene.board([side, side]);
  scene.board([side, side], 40, [side + 24, 0]);
  const plans = [
    { left: 0, axes: AXES, colour: 'blue' },
    { left: side + 24, axes: [...AXES].reverse(), colour: 'amber' },
  ].map(({ left, axes, colour }) => {
    const { at, arrow } = dial(scene, [left + side / 2, side / 2], r);
    const lines = AXES.map(axis => scene.wire([at(axis + TURN / 2, 1.3), at(axis, 1.3)], 'curve dashed'));
    const ghost = arrow('');
    ghost.turn(START).fade(0.5);
    return { angles: reflected(START, axes), hand: arrow(colour), lines, axes };
  });
  scene.plate([side / 2, 14, 0], [-20, -40], it`Prima l’asse a 0°`, 'blue');
  scene.plate([1.5 * side + 24, 14, 0], [30, -40], it`Prima l’asse a 22,5°`, 'amber');
  const degrees = angle => number((angle * 360) / TURN, 0) + '°';
  const steps = [
    it`Il vettore di partenza forma un angolo di 50° con il primo asse. Le linee tratteggiate sono gli assi delle due riflessioni.`,
    it`La prima riflessione lo porta a ${degrees(plans[0].angles[1])} in un caso e a ${degrees(plans[1].angles[1])} nell’altro.`,
    it`Dopo la seconda gli angoli sono ${degrees(plans[0].angles[2])} e ${degrees(plans[1].angles[2])}. Rispetto alla partenza il vettore ha ruotato di 45° in versi opposti.`,
  ];
  function show(k, t) {
    for (const { angles, hand, lines, axes } of plans) {
      // A mirror is seen as a turn around its axis: the vector shortens, crosses the axis and grows again.
      const from = angles[Math.max(0, k - 1)];
      const axis = axes[Math.max(0, k - 1)];
      const away = from - axis;
      const height = Math.sin(away) * (k ? Math.cos(Math.PI * t) : 1);
      const along = Math.cos(away);
      if (k) hand.turn(axis + Math.atan2(height, along), Math.hypot(height, along));
      else hand.turn(START);
      lines.forEach((line, i) => line.colour(k && AXES[i] === axis ? 'teal' : ''));
    }
  }
  return { scene, steps, show };
}
