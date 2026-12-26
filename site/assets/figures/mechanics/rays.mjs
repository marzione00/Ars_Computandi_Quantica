// Rays and waves: the ways from the air to the water with their times, the fronts at the boundary, the sum over the
// ways, the times of arrival on a grid.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { arrived, between } from '../transition/plot.mjs';

const [INDEX, DISTANCE, LIGHT] = [4 / 3, 1.5, 0.299792458]; // metres and nanoseconds
/** The time from a point one metre above the water to one a metre below, through a point of the surface. */
export const delay = x => (Math.hypot(1, x) + INDEX * Math.hypot(1, DISTANCE - x)) / LIGHT;
export const quickest = (() => {
  let [a, b] = [0, DISTANCE];
  for (let i = 0; i < 100; i++) {
    const [c, d] = [a + (b - a) / 3, b - (b - a) / 3];
    if (delay(c) < delay(d)) b = d;
    else a = c;
  }
  return (a + b) / 2;
})();
export function crossing() {
  const scene = new Scene(it`Tre percorsi della luce dall’aria all’acqua`);
  const unit = 170;
  const [long, half] = [1.9 * unit, 1.15 * unit];
  scene.box([0, 0, -8], [long, half, 8], 'board');
  scene.box([0, half, -8], [long, half, 8], 'blue');
  const at = (x, y) => [unit * (x + 0.2), half - unit * y, 0];
  const [start, end] = [at(0, 1), at(DISTANCE, -1)];
  scene.wire([at(quickest, 0.6), at(quickest, -0.6)], 'axis');
  const tries = [0.2, DISTANCE / 2, quickest];
  const ghosts = tries.slice(0, 2).map(x => scene.wire([start, at(x, 0), end], 'track dashed'));
  const way = scene.wire([start, at(tries[0], 0), end], 'curve amber');
  scene.ball(start, 7, 'amber');
  scene.ball(end, 7, 'amber');
  scene.plate(start, [-20, -40], it`Sorgente, nell’aria`);
  scene.plate(end, [20, 40], it`Osservatore, nell’acqua`);
  const told = tries.map(x => number(delay(x), 3));
  const steps = [
    it`Un percorso che entra subito nell’acqua richiede ${told[0]} nanosecondi.`,
    it`Il segmento rettilineo, che è il percorso più breve, ne richiede ${told[1]}.`,
    it`Il tempo minimo, ${told[2]} nanosecondi, si ha attraversando la superficie a ${number(quickest, 2)} metri dalla verticale della sorgente.`,
  ];
  function show(k, t) {
    way.draw([start, at(between(tries, k, t), 0), end]);
    ghosts.forEach((ghost, i) => ghost.fade(k > i ? 0.8 : 0));
  }
  return { scene, steps, show };
}

const TILT = Math.PI / 4;
export function fronts() {
  const scene = new Scene(it`I fronti di un’onda che si rifrange`);
  const [long, half, gap] = [420, 170, 44];
  scene.box([0, 0, -8], [long, half, 8], 'board');
  scene.box([0, half, -8], [long, half, 8], 'blue');
  const inner = Math.asin(Math.sin(TILT) / INDEX);
  const along = gap / Math.sin(TILT); // the distance of the crests on the surface
  /** The part inside a half of the board of the line through a point of the surface. */
  const cut = (x0, angle, side) => {
    const [dx, dy] = [-Math.cos(angle), -Math.sin(angle)].map(v => v * side);
    const list = [];
    for (let s = 0; s <= 460; s += 2) {
      const [x, y] = [x0 + s * dx, half + s * dy];
      if (x >= 0 && x <= long && y >= (side > 0 ? 0 : half) && y <= (side > 0 ? half : 2 * half))
        list.push([x, y, 0]);
    }
    return list.length > 1 ? [list[0], list.at(-1)] : null;
  };
  const count = 18;
  const outside = Array.from({ length: count }, () => scene.wire([[0, 0, 0]], 'curve amber'));
  const inside = Array.from({ length: count }, () => scene.wire([[0, 0, 0]], 'curve teal'));
  const middle = long / 2;
  const ray = (angle, side) => {
    const [dx, dy] = [Math.sin(angle), -Math.cos(angle)];
    return [
      [middle - (side > 0 ? 150 : 0) * dx, half + (side > 0 ? 150 : 0) * dy, 0],
      [middle + (side > 0 ? 0 : 150) * dx, half - (side > 0 ? 0 : 150) * dy, 0],
    ];
  };
  const rays = [
    scene.arrow(...ray(TILT, 1), 'arrow bright bold'),
    scene.arrow(...ray(inner, -1), 'arrow bright bold'),
  ];
  scene.key(
    [long, 20, 50],
    [
      ['amber', it`Fronti nell’aria`],
      ['teal', it`Fronti nell’acqua`],
    ],
  );
  const steps = [
    it`Nell’aria i fronti avanzano inclinati di 45° rispetto alla superficie.`,
    it`Nell’acqua l’onda è più lenta e i fronti sono più vicini. Sulla superficie le due serie devono coincidere, e l’inclinazione scende a ${number((inner * 180) / Math.PI, 0)}°.`,
    it`I raggi, perpendicolari ai fronti, cambiano direzione secondo la legge della rifrazione.`,
  ];
  function show(k, t) {
    const moved = ((k + t) * 2) % 1;
    const draw = (parts, angle, side, share) =>
      parts.forEach((part, i) => {
        const line = cut((i - 6 + moved) * along, angle, side);
        part.fade(line ? share : 0);
        if (line) part.draw(line);
      });
    draw(outside, TILT, 1, 1);
    draw(inside, inner, -1, arrived(1, k, t));
    rays.forEach(one => one.fade(arrived(2, k, t)));
  }
  return { scene, steps, show };
}

const WAYS = 121;
const ROUNDS = 14; // oscillations in the time that light takes to cross one metre: far fewer than for real light
/** The phases, in turns, of the ways that cross the surface at equal distances around the quickest. */
export const phases = Array.from({ length: WAYS }, (_, j) => {
  const x = quickest + ((j - (WAYS - 1) / 2) / ((WAYS - 1) / 2)) * 0.7;
  return (delay(x) - delay(quickest)) * LIGHT * ROUNDS;
});
/** The corners of the line made by the arrows, one after the other. */
export function chain(list) {
  const points = [[0, 0]];
  for (const turns of list) {
    const [x, y] = points.at(-1);
    points.push([x + Math.cos(2 * Math.PI * turns), y + Math.sin(2 * Math.PI * turns)]);
  }
  return points;
}
export function ways() {
  const scene = new Scene(it`Le ampiezze di molti percorsi, disposte una di seguito all’altra`);
  scene.board([460, 300]);
  const points = chain(phases);
  const end = points.at(-1);
  const near = phases.flatMap((turns, j) => (turns < 0.5 ? [j] : []));
  const [first, last] = [near[0], near.at(-1) + 1];
  const [mx, my] = [end[0] / 2, end[1] / 2];
  const unit = 9;
  const at = ([x, y]) => [230 + unit * (x - mx), 150 - unit * (y - my), 0];
  const [before, middle, after] = [
    [0, first],
    [first, last],
    [last, WAYS],
  ].map(([a, b], i) => scene.wire(points.slice(a, b + 1).map(at), i === 1 ? 'curve amber' : 'curve blue'));
  const sum = scene.arrow(at([0, 0]), at(end), 'arrow teal bold');
  scene.key(
    [400, 0, 60],
    [
      ['blue', it`Percorsi lontani`],
      ['amber', it`Percorsi vicini al minimo`],
      ['teal', it`Somma`],
    ],
  );
  const part = Math.hypot(points[last][0] - points[first][0], points[last][1] - points[first][1]);
  const whole = Math.hypot(...end);
  const steps = [
    it`I percorsi lontani da quello di tempo minimo hanno fasi che variano rapidamente. Le loro frecce si avvolgono in una spirale e avanzano di poco.`,
    it`I ${number(near.length, 0)} percorsi che differiscono dal minimo per meno di mezza oscillazione hanno direzioni simili, e la loro somma è lunga ${number(part, 1)}.`,
    it`Gli altri percorsi formano una seconda spirale. La somma di tutte le ${number(WAYS, 0)} frecce è lunga ${number(whole, 1)}.`,
  ];
  function show(k, t) {
    before.reveal(k ? 1 : t);
    middle.reveal(arrived(1, k, t)).fade(k ? 1 : 0);
    after.reveal(arrived(2, k, t)).fade(k > 1 ? 1 : 0);
    sum.fade(k > 1 ? Math.max(0, 2 * t - 1) : 0);
  }
  return { scene, steps, show };
}

// ---- The times of arrival on a grid: the slow part begins at a column, and costs three times as much.
const [COLUMNS, ROWS, BORDER, SLOW] = [12, 8, 6, 3];
const cost = x => (x < BORDER ? 1 : SLOW);
/** The algorithm of Dijkstra from a cell: the time of each cell, and the cell it was reached from. */
export function arrivals([sx, sy] = [0, 7]) {
  const time = new Map([[`${sx},${sy}`, 0]]);
  const from = new Map();
  const open = new Set(time.keys());
  while (open.size) {
    const now = [...open].reduce((a, b) => (time.get(b) < time.get(a) ? b : a));
    open.delete(now);
    const [x, y] = now.split(',').map(Number);
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++) {
        const [u, v] = [x + dx, y + dy];
        if ((!dx && !dy) || u < 0 || v < 0 || u >= COLUMNS || v >= ROWS) continue;
        const next = `${u},${v}`;
        const reached = time.get(now) + (Math.hypot(dx, dy) * (cost(x) + cost(u))) / 2;
        if (reached >= (time.get(next) ?? Infinity) - 1e-9) continue;
        time.set(next, reached);
        from.set(next, now);
        open.add(next);
      }
  }
  return { time, from };
}
export function grid() {
  const scene = new Scene(it`I tempi di arrivo a partire da una casella di una griglia`);
  const size = 34;
  scene.board([COLUMNS * size + 8, ROWS * size + 8], size);
  const { time, from } = arrivals();
  const goal = '11,0';
  const way = [goal];
  while (from.has(way[0])) way.unshift(from.get(way[0]));
  const cells = [];
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLUMNS; x++) {
      const name = `${x},${y}`;
      cells.push([name, x, scene.column([4 + x * size + 3, 4 + y * size + 3, 0], [size - 6, size - 6])]);
    }
  const most = Math.max(...time.values());
  scene.room([COLUMNS * size, 0, 70], [0, 0, 70]);
  scene.plate([4 + size / 2, 4 + 7.5 * size, 4], [-30, 40], it`Partenza`, 'amber');
  scene.plate([4 + 11.5 * size, 4 + size / 2, 60], [30, -40], it`Arrivo`, 'amber');
  const limits = [5, 12, most, most];
  const steps = [
    it`Il fronte avanza a partire dalla casella iniziale. L’altezza di ogni colonna è il tempo di arrivo, e finora è inferiore a ${number(limits[0], 0)}.`,
    it`Nella zona lenta, a destra, le altezze crescono più rapidamente. Il fronte vi avanza di una casella mentre altrove ne percorre tre.`,
    it`Tutte le caselle sono state raggiunte. La più lontana richiede un tempo di ${number(most, 1)}.`,
    it`Risalendo dalla casella di arrivo si trova il percorso minimo: più lungo nella zona veloce, quasi diritto in quella lenta.`,
  ];
  function show(k, t) {
    const limit = mix(k ? limits[k - 1] : 0, limits[k], t);
    for (const [name, x, cell] of cells) {
      const reached = time.get(name);
      const chosen = k === 3 && way.indexOf(name) >= 0 && way.indexOf(name) <= t * way.length;
      cell.grow(reached <= limit + 1e-9 ? 4 + (reached / most) * 66 : 2);
      cell.colour(chosen ? 'amber' : reached <= limit + 1e-9 ? (x < BORDER ? 'blue' : 'teal') : '');
    }
  }
  return { scene, steps, show };
}
