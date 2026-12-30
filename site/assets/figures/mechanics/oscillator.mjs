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
  const scene = new Scene(it`Potenziale armonico, primi quattro livelli di energia e relative autofunzioni`);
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
    it`La funzione d’onda dello stato fondamentale, di energia ħω/2, è una gaussiana priva di nodi e centrata nel minimo del potenziale.`,
    it`L’operatore di creazione trasforma lo stato fondamentale nel primo stato eccitato, di energia 3ħω/2, la cui funzione d’onda ha un nodo al centro.`,
    it`Nel secondo stato eccitato, di energia 5ħω/2, la funzione d’onda presenta due nodi simmetrici rispetto al centro.`,
    it`Al livello n = 3 si contano tre nodi. Per tutti e quattro i livelli la funzione d’onda si estende oltre i punti di inversione del moto classico, segnati dagli estremi dei segmenti tratteggiati.`,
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
  const scene = new Scene(
    it`Confronto fra le larghezze di uno stato coerente e di un pacchetto gaussiano inizialmente compresso`,
  );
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
      ['amber', it`Stato compresso`],
    ],
  );
  scene.room(at(-3, 1.2));
  const angles = [0, TURN / 4, TURN / 2, TURN];
  const ratio = breathing(widths[1], TURN / 4) / widths[1];
  const steps = [
    it`I due pacchetti hanno inizialmente lo stesso centro e velocità media nulla. Il pacchetto color ambra è largo la metà di quello blu, che rappresenta lo stato coerente.`,
    it`Dopo un quarto di periodo i due centri attraversano insieme la posizione di equilibrio. Lo stato coerente conserva la propria larghezza, mentre quella del pacchetto color ambra è ${number(ratio, 0)} volte la larghezza iniziale.`,
    it`Dopo mezzo periodo i due centri raggiungono il punto di inversione opposto. Il pacchetto color ambra ha già riacquistato la larghezza iniziale, che si ripresenta due volte per periodo.`,
    it`Al termine del periodo le due densità riprendono il profilo iniziale. Poiché i livelli di energia sono equidistanti, dopo un periodo si ritrovano le fasi relative iniziali per qualunque sovrapposizione di autostati.`,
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
  const scene = new Scene(
    it`Popolazioni dei livelli durante un impulso risonante in un oscillatore armonico e in un sistema a due livelli`,
  );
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
  scene.plate([shift + 90, deep, 0], [-30, 46], it`Due livelli`, 'amber');
  scene.room([28, 30, tall], [shift + 28, 30, tall]);
  const angles = [0, TURN / 4, TURN / 2, TURN];
  const told = angles.map(angle => filled(angle, count));
  const beyond = 1 - told[3][0].reduce((sum, p) => sum + p, 0);
  const steps = [
    it`Le colonne indicano le probabilità di occupazione dei singoli livelli. In entrambi i sistemi, preparati nello stato fondamentale, tutta la probabilità è inizialmente concentrata sul livello 0.`,
    it`Con un impulso di area π/2 i due livelli del sistema a destra sono equiprobabili. Nell’oscillatore, a sinistra, la probabilità di occupare il livello 2 è già circa il ${percent(told[1][0][2], 0)}.`,
    it`Con un impulso di area π il sistema a destra raggiunge con certezza il livello 1. Nell’oscillatore lo stesso livello ha una probabilità di occupazione di circa il ${percent(told[2][0][1], 0)}, poiché l’impulso eccita più transizioni.`,
    it`Quando l’area dell’impulso raggiunge 2π, il sistema a destra torna al livello 0. Nell’oscillatore la probabilità di occupare uno dei livelli superiori al 7, esclusi dal grafico, è circa il ${percent(beyond, 0)}.`,
  ];
  function show(k, t) {
    filled(between(angles, k, t), count).forEach((row, i) =>
      row.forEach((p, n) => bars[i][n].grow(tall * p)),
    );
  }
  return { scene, steps, show };
}
