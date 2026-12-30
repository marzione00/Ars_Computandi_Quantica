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
  const scene = new Scene(
    it`Rotazione di un triangolo e dilatazione orizzontale applicate in ordine inverso nelle due immagini`,
  );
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
  scene.plate(planes[0]([0, 2.4]), [-30, -30], it`Prima la rotazione`, 'blue');
  scene.plate(planes[1]([0, 2.4]), [30, -40], it`Prima la dilatazione`, 'amber');
  const steps = [
    it`Ai due triangoli di base 1 e altezza 0,7 si applicano le stesse trasformazioni in ordine inverso.`,
    it`A sinistra si applica una rotazione di 90°, a destra una dilatazione orizzontale di fattore ${number(WIDER, 1)}.`,
    it`Dopo la seconda operazione il triangolo a sinistra ha larghezza ${number(0.7 * WIDER, 2)} e altezza 1, quello a destra larghezza 0,7 e altezza ${number(WIDER, 1)}. Invertendo l’ordine delle trasformazioni si ottengono quindi triangoli di forma diversa e di uguale area.`,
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
  const scene = new Scene(
    it`Immagini del quadrato unitario per tre trasformazioni con determinante positivo, negativo e nullo`,
  );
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
    it`Le colonne della prima matrice rappresentano i due lati del parallelogramma uscenti dall’origine. Poiché il determinante è positivo, il suo valore coincide con l’area, pari a ${told[0]}.`,
    it`La seconda matrice ha determinante ${told[1]}. Il segno negativo indica che la trasformazione inverte l’orientamento, mentre il valore assoluto dà l’area del parallelogramma.`,
    it`Poiché le colonne della terza matrice sono parallele, l’immagine del quadrato si riduce a un segmento. Il determinante si annulla e la trasformazione non è invertibile.`,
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
  const scene = new Scene(it`Composizione di due riflessioni rispetto ad assi inclinati di 22,5° fra loro`);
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
    it`In entrambe le immagini il vettore iniziale forma un angolo di 50° con l’orizzontale. Le rette tratteggiate sono gli assi di riflessione.`,
    it`A sinistra la riflessione rispetto all’asse orizzontale porta l’angolo del vettore a ${degrees(plans[0].angles[1])}, mentre a destra la riflessione rispetto all’asse inclinato lo porta a ${degrees(plans[1].angles[1])}.`,
    it`Dopo la seconda riflessione il vettore forma con l’orizzontale un angolo di ${degrees(plans[0].angles[2])} a sinistra e di ${degrees(plans[1].angles[2])} a destra. Invertendo l’ordine delle riflessioni si inverte il verso della rotazione di 45°.`,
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
