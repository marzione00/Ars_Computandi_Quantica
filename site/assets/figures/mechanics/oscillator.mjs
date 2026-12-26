// The harmonic oscillator, with ħ = m = ω = 1: its levels, two packets that swing, the levels that a signal fills.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { between, wall } from '../transition/plot.mjs';

const TURN = 2 * Math.PI;
/** The first functions of the oscillator at a point, each from the two before it. */
export function functions(x, count) {
  const list = [Math.PI ** -0.25 * Math.exp(-(x ** 2) / 2)];
  for (let n = 0; n < count - 1; n++)
    list.push(Math.sqrt(2 / (n + 1)) * x * list[n] - (n ? Math.sqrt(n / (n + 1)) * list[n - 1] : 0));
  return list;
}
export function levels() {
  const scene = new Scene(it`La parabola dell’oscillatore con i primi quattro livelli e le loro onde`);
  const reach = 3.9;
  const { at, points, curve, title } = wall(scene, {
    from: -reach,
    to: reach,
    top: 4.4,
    wide: 420,
    tall: 230,
    depth: 120,
  });
  title(it`Posizione`);
  const end = Math.sqrt(2 * 4.4);
  curve(x => x ** 2 / 2, '', -end, end);
  const count = 4;
  const lines = Array.from({ length: count }, (_, n) => {
    const turn = Math.sqrt(2 * n + 1);
    return scene.wire([at(-turn, n + 0.5), at(turn, n + 0.5)], 'track dashed');
  });
  const wave = n => x => n + 0.5 + 0.55 * functions(x, count)[n];
  const still = lines.map((_, n) => scene.wire(points(wave(n), -reach, reach, 160), 'curve teal'));
  const moving = scene.wire([at(0)], 'curve blue');
  scene.room(at(0, 4.6));
  const steps = [
    it`Il livello inferiore ha energia ħω/2, e la sua onda è una gaussiana priva di nodi.`,
    it`L’operatore di creazione aggiunge un quanto: l’energia è 3ħω/2, e l’onda ha un nodo al centro.`,
    it`Un secondo quanto porta l’energia a 5ħω/2 e i nodi a due.`,
    it`Al livello 3 i nodi sono tre. Le distanze fra i livelli sono uguali, e ogni onda oltrepassa di poco i punti in cui la particella classica si arresta.`,
  ];
  function show(k, t) {
    // From a level to the next the wave turns, in the plane of the two functions, from one to the other.
    const angle = (Math.PI / 2) * t;
    const level = Math.max(0, k - 1);
    moving.draw(
      points(
        x => {
          const list = functions(x, count);
          return (
            between([0, 1, 2, 3], k, t) +
            0.5 +
            0.55 * (k ? Math.cos(angle) * list[level] + Math.sin(angle) * list[k] : list[0])
          );
        },
        -reach,
        reach,
        160,
      ),
    );
    lines.forEach((one, n) => one.fade(n < k ? 1 : n === k ? (k ? t : 1) : 0));
    still.forEach((one, n) => one.fade(n < k ? 0.55 : 0));
  }
  return { scene, steps, show };
}

const NATURAL = Math.SQRT1_2;
/** The width of a gaussian packet after an angle of the swing. */
export const breathing = (width, angle) => Math.hypot(width * Math.cos(angle), Math.sin(angle) / (2 * width));
const bell = (x, middle, width) =>
  Math.exp(-((x - middle) ** 2) / (2 * width ** 2)) / (width * Math.sqrt(TURN));
export function swing() {
  const scene = new Scene(it`Due pacchetti che oscillano nella stessa parabola`);
  const reach = 5.6;
  const { at, points, curve, title } = wall(scene, {
    from: -reach,
    to: reach,
    top: 1.15,
    wide: 460,
    tall: 190,
    depth: 120,
  });
  title(it`Posizione`);
  curve(x => x ** 2 / 14, '', -4, 4);
  const widths = [NATURAL, NATURAL / 2];
  const clouds = ['blue', 'amber'].map(colour => scene.wire([at(0)], `curve ${colour}`));
  scene.key(
    [360, 10, 214],
    [
      ['blue', it`Stato coerente`],
      ['amber', it`Pacchetto più stretto`],
    ],
  );
  scene.room(at(-3, 1.2));
  const angles = [0, TURN / 4, TURN / 2, TURN];
  const ratio = breathing(widths[1], TURN / 4) / widths[1];
  const steps = [
    it`I due pacchetti sono fermi a sinistra, alla stessa distanza dal centro.`,
    it`Dopo un quarto di periodo passano per il centro. Lo stato coerente ha conservato la propria forma, l’altro è diventato ${number(ratio, 0)} volte più largo.`,
    it`Dopo mezzo periodo sono dalla parte opposta, e il secondo è tornato alla larghezza iniziale: si restringe e si allarga due volte in ogni oscillazione.`,
    it`Dopo un periodo tutto è come all’inizio, qualunque sia la forma del pacchetto, perché i livelli sono equidistanti.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    clouds.forEach((cloud, i) =>
      cloud.draw(points(x => bell(x, -3 * Math.cos(angle), breathing(widths[i], angle)), -reach, reach, 260)),
    );
  }
  return { scene, steps, show };
}

/** The probabilities of the levels after a signal: with equal distances, and when it joins only the first two. */
export function filled(angle, count) {
  const mean = (angle / 2) ** 2;
  let share = Math.exp(-mean);
  const equal = Array.from({ length: count }, (_, n) => {
    if (n) share *= mean / n;
    return share;
  });
  const pair = Array.from({ length: count }, (_, n) =>
    n === 0 ? Math.cos(angle / 2) ** 2 : n === 1 ? Math.sin(angle / 2) ** 2 : 0,
  );
  return [equal, pair];
}
export function climb() {
  const scene = new Scene(it`I livelli occupati durante un segnale, in due circuiti`);
  const [count, gap, side] = [8, 34, 24];
  const [long, deep] = [count * gap + 22, 92];
  const [shift, tall] = [long + 26, 150];
  const starts = [0, shift];
  const bars = starts.map(x => {
    scene.board([long, deep], 40, [x, 0]);
    const row = Array.from({ length: count }, (_, n) => {
      scene.engrave([x + 28 + gap * n, 76, 0], String(n), { size: 15, name: 'quiet' });
      return scene.column([x + 16 + gap * n, 20, 0], [side, side], x ? 'amber' : 'blue');
    });
    return row;
  });
  scene.plate([90, deep, 0], [-30, 46], it`Livelli equidistanti`, 'blue');
  scene.plate([shift + 90, deep, 0], [-30, 46], it`Livelli diversi`, 'amber');
  scene.room([28, 30, tall], [shift + 28, 30, tall]);
  const angles = [0, TURN / 4, TURN / 2, TURN];
  const told = angles.map(angle => filled(angle, count));
  const beyond = 1 - told[3][0].reduce((sum, p) => sum + p, 0);
  const steps = [
    it`All’inizio i due circuiti sono al livello 0.`,
    it`Il segnale trasferisce la probabilità verso l’alto. Nel primo circuito il livello 2 contiene già il ${percent(told[1][0][2], 0)}.`,
    it`A destra tutta la probabilità è al livello 1: il segnale ha invertito il qubit. A sinistra i livelli occupati sono molti, e il livello 1 contiene il ${percent(told[2][0][1], 0)}.`,
    it`Prolungando il segnale, il circuito di destra torna al livello 0. In quello di sinistra l’energia continua ad aumentare, e il ${percent(beyond, 0)} della probabilità si trova oltre il livello 7.`,
  ];
  function show(k, t) {
    filled(between(angles, k, t), count).forEach((row, i) =>
      row.forEach((p, n) => bars[i][n].grow(tall * p)),
    );
  }
  return { scene, steps, show };
}
