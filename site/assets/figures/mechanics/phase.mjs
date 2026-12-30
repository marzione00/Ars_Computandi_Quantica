// The state of a classical system: a potential with its phase plane, the oscillator as a number that turns, a region of
// states carried by the motion.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { dial } from '../concepts/parts.mjs';
import { between } from '../transition/plot.mjs';

const TURN = 2 * Math.PI;
/** One step of a motion with unit mass, by a method that keeps the areas. */
export function step([x, p], force, h) {
  const half = p + (h / 2) * force(x);
  const next = x + h * half;
  return [next, half + (h / 2) * force(next)];
}
export function motion(start, force, time, h = 0.01) {
  const list = [start];
  for (let i = 0; i < Math.round(time / h); i++) list.push(step(list.at(-1), force, h));
  return list;
}

export const potential = x => x ** 4 / 4 - x ** 2 / 2;
const push = x => x - x ** 3;
const LEVELS = [-0.15, 0, 0.3];
/** The furthest point on the right for an energy. */
const reach = energy => Math.sqrt(1 + Math.sqrt(1 + 4 * energy));
export function landscape() {
  const scene = new Scene(it`Moto in un potenziale a due minimi e tre orbite nel piano delle fasi`);
  scene.board([440, 330]);
  const across = x => 220 + 112 * x;
  const at = ([x, p]) => [across(x), 215 - 78 * p, 0];
  const above = x => [across(x), 24, 70 + 190 * potential(x)];
  scene.wire([at([-1.8, 0]), at([1.8, 0])], 'axis');
  scene.wire([at([0, -1.25]), at([0, 1.25])], 'axis');
  const curve = (law, from, to) => Array.from({ length: 121 }, (_, i) => law(from + ((to - from) * i) / 120));
  scene.wire(curve(above, -1.72, 1.72), 'curve teal');
  scene.plate(above(-1.72), [-20, -30], it`Energia potenziale`, 'teal');
  scene.plate(at([1.8, 0]), [30, 30], it`Posizione`);
  scene.plate(at([0, -1.25]), [-60, 40], it`Quantità di moto`);
  // The level lines, from the formula: the angle crowds the points where the particle turns back.
  const loop = (energy, from, to) => {
    const upper = curve(
      angle => {
        const x = (from + to) / 2 - ((to - from) / 2) * Math.cos(angle);
        return [x, Math.sqrt(Math.max(0, 2 * (energy - potential(x))))];
      },
      0,
      Math.PI,
    );
    return [...upper, ...upper.toReversed().map(([x, p]) => [x, -p])].map(at);
  };
  const inner = Math.sqrt(1 - Math.sqrt(1 + 4 * LEVELS[0]));
  const outer = reach(LEVELS[0]);
  scene.wire(loop(LEVELS[0], inner, outer), 'curve blue');
  scene.wire(loop(LEVELS[0], -outer, -inner), 'curve blue');
  scene.wire(loop(0, -reach(0), 0), 'curve dashed');
  scene.wire(loop(0, 0, reach(0)), 'curve dashed');
  scene.wire(loop(LEVELS[2], -reach(LEVELS[2]), reach(LEVELS[2])), 'curve amber');
  const ball = scene.ball([0, 0, 0], 8, 'blue');
  const packet = scene.packet('blue');
  // The motions are computed once, for a whole period.
  const period = path => {
    let turns = 0;
    const end = path.findIndex(([, p], i) => i > 5 && p * path[i - 1][1] < 0 && ++turns === 2);
    return path.slice(0, end + 1);
  };
  const paths = [
    period(motion([outer, 0], push, 12)),
    period(motion([-outer, 0], push, 12)),
    period(motion([reach(LEVELS[2]), 0], push, 14)),
  ];
  const steps = [
    it`La sfera rappresenta la particella che oscilla attorno al minimo di destra. Le coordinate del cubo nel piano delle fasi ne indicano in ogni istante la posizione e la quantità di moto.`,
    it`Alla stessa energia è possibile anche un’oscillazione attorno al minimo di sinistra. Poiché l’energia è inferiore al massimo del potenziale fra le due buche, le due orbite sono separate da una regione classicamente inaccessibile.`,
    it`Quando l’energia supera il massimo del potenziale fra le due buche, la particella passa dall’una all’altra rallentando presso l’origine. L’orbita racchiude ora entrambi i punti di equilibrio stabile.`,
  ];
  function show(k, t) {
    const path = paths[k];
    const [x, p] = path[Math.min(path.length - 1, Math.round(t * (path.length - 1)))];
    ball.shift(above(x)).colour(k === 2 ? 'amber' : 'blue');
    packet.colour(k === 2 ? 'amber' : 'blue').place(at([x, p]));
  }
  return { scene, steps, show };
}

export function turning() {
  const scene = new Scene(
    it`Orbite circolari di due oscillatori armonici di uguale frequenza e diversa ampiezza`,
  );
  scene.board([400, 360]);
  const { at, arrow } = dial(scene, [190, 180], 78);
  const wide = 1.7;
  scene.wire(
    Array.from({ length: 73 }, (_, i) => at((TURN * i) / 72, wide)),
    'track',
  );
  const [large, small] = ['amber', 'blue'].map(arrow);
  scene.plate(at(0, 1.95), [30, 20], it`Posizione`);
  scene.plate(at(TURN / 4, 1.95), [-30, -40], it`Quantità di moto`);
  scene.wire([at(Math.PI, 1.95), at(0, 1.95)], 'axis');
  scene.wire([at(-TURN / 4, 1.95), at(TURN / 4, 1.95)], 'axis');
  const drops = [0, 1].map(() => scene.wire([at(0)], 'track dashed'));
  const turns = [0, 0.125, 0.25, 1];
  const steps = [
    it`I due oscillatori partono da fermi a distanze diverse dalla posizione di equilibrio. Nelle coordinate scelte l’energia di ciascuno è proporzionale al quadrato del raggio della sua orbita.`,
    it`In un ottavo di periodo i due vettori ruotano di 45° in senso orario e le loro proiezioni sull’asse orizzontale indicano di quanto ciascun oscillatore si discosta dall’equilibrio.`,
    it`Dopo un quarto di periodo entrambi gli oscillatori attraversano la posizione di equilibrio. I vettori giacciono sull’asse della quantità di moto, che in quell’istante è massima in modulo.`,
    it`Il periodo dell’oscillatore armonico è indipendente dall’ampiezza. I due vettori completano quindi un giro nello stesso tempo e, nelle coordinate scelte, l’intero piano delle fasi ruota rigidamente.`,
  ];
  function show(k, t) {
    const angle = -TURN * between(turns, k, t);
    [
      [small, 1],
      [large, wide],
    ].forEach(([hand, r], i) => {
      hand.turn(angle, r);
      drops[i].draw([at(angle, r), at(0, r * Math.cos(angle))]);
    });
  }
  return { scene, steps, show };
}

/** The area inside a closed line, from its corners. */
export const area = list =>
  Math.abs(
    list.reduce((sum, [x, p], i) => {
      const [x2, p2] = list[(i + 1) % list.length];
      return sum + x * p2 - x2 * p;
    }, 0),
  ) / 2;
const swing = angle => -Math.sin(angle);
const BLOB = Array.from({ length: 160 }, (_, i) => {
  const angle = (TURN * i) / 160;
  return [0.2 + 0.55 * Math.cos(angle), 1.25 + 0.4 * Math.sin(angle)];
});
const TIMES = [0, 2, 5, 9];
/** Where the region is at the times of the figure and between them. */
export function carried(time) {
  return BLOB.map(start => motion(start, swing, time, 0.02).at(-1));
}
export function region() {
  const scene = new Scene(it`Deformazione di una regione del piano delle fasi del pendolo a parità di area`);
  scene.board([480, 300]);
  const at = ([angle, momentum]) => [240 + angle * 66, 150 - momentum * 52, 0];
  scene.wire([at([-3.4, 0]), at([3.4, 0])], 'axis');
  scene.wire([at([0, -2.6]), at([0, 2.6])], 'axis');
  const orbit = value =>
    Array.from({ length: 121 }, (_, i) => {
      const end = value < 1 ? Math.acos(-value) : Math.PI;
      const angle = -end * Math.cos((TURN * i) / 120);
      const p = Math.sqrt(Math.max(0, 2 * (value + Math.cos(angle))));
      return at([angle, i <= 60 ? p : -p]);
    });
  for (const value of [-0.6, 0.2, 1]) scene.wire(orbit(value), 'track');
  const shape = scene.tile(BLOB.map(at), 'blue');
  scene.plate(at([3.4, 0]), [20, 40], it`Angolo`);
  scene.plate(at([0, -2.6]), [-50, 34], it`Momento coniugato`);
  // One position every fifth of a unit of time, found when the figure is made.
  const every = 0.1;
  const paths = BLOB.map(start => motion(start, swing, TIMES.at(-1), 0.02));
  const frame = time => {
    const i = Math.round(time / every) * Math.round(every / 0.02);
    return paths.map(path => path[Math.min(i, path.length - 1)]);
  };
  const told = TIMES.map(time => number(area(frame(time)), 2));
  const steps = [
    it`Ogni punto dell’ellisse rappresenta uno stato iniziale del pendolo, individuato dall’angolo e dal momento coniugato. L’area racchiusa dal contorno è ${told[0]}.`,
    it`Il periodo cresce con l’ampiezza delle oscillazioni, per cui l’ellisse comincia ad allungarsi pur conservando un’area pari a ${told[1]}.`,
    it`Sul bordo interno, dove le oscillazioni hanno ampiezza minore, i punti avanzano più rapidamente che sul bordo esterno. L’area racchiusa dal contorno rimane pari a ${told[2]}.`,
    it`L’ellisse iniziale si è deformata in una fascia ricurva di area ancora pari a ${told[3]}, come prevede il teorema di Liouville.`,
  ];
  function show(k, t) {
    shape.draw(frame(mix(TIMES[Math.max(0, k - 1)], TIMES[k], t)).map(at));
  }
  return { scene, steps, show };
}
