// The interpretations: three claims that cannot stand together, the branches of a measurement, the paths of de Broglie.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { arrived } from './plot.mjs';

export function trilemma() {
  const scene = new Scene(it`Tre affermazioni sulla teoria quantistica, che non possono essere vere insieme`);
  scene.board([460, 200]);
  const names = [it`Stato completo`, it`Evoluzione lineare`, it`Esiti unici`];
  const blocks = names.map((name, i) => {
    const [x, y] = [40 + 140 * i, 60];
    const base = scene.box([x, y, 0], [100, 80, 46], 'blue');
    scene.plate(
      [x + 50, y + 40, 46],
      [
        [-20, -70],
        [30, -84],
        [40, -50],
      ][i],
      name,
      'blue',
    );
    return base;
  });
  const steps = [
    it`La prima affermazione dice che il vettore di stato descrive il sistema per intero, la seconda che evolve sempre secondo un’equazione lineare, la terza che ogni misura ha un solo esito. Insieme si contraddicono.`,
    it`La teoria di de Broglie e Bohm rinuncia alla completezza: oltre allo stato esistono le posizioni delle particelle.`,
    it`Le teorie del collasso modificano l’equazione: lo stato di un corpo macroscopico si riduce spontaneamente a una sola alternativa.`,
    it`L’interpretazione di Everett rinuncia all’unicità degli esiti: tutti si realizzano, ciascuno rispetto a un diverso stato dell’osservatore.`,
  ];
  function show(k, t) {
    blocks.forEach((block, i) => {
      const dropped = i === k - 1;
      block.colour(!k ? 'red' : dropped ? '' : 'blue');
      block.fade(dropped ? 1 - 0.7 * t : i === k - 2 ? 0.3 + 0.7 * t : 1);
    });
  }
  return { scene, steps, show };
}

const WEIGHTS = [0.36, 0.64];
/** The weights of the branches after some measurements of qubits prepared with amplitudes 3/5 and 4/5. */
export const branches = count =>
  Array.from({ length: count }).reduce(list => list.flatMap(w => WEIGHTS.map(p => w * p)), [1]);
export function tree() {
  const scene = new Scene(it`Le alternative che si formano con due misure successive, e il loro peso`);
  scene.board([460, 280]);
  const levels = [
    [[40, 140]],
    [
      [180, 80],
      [180, 200],
    ],
    [40, 110, 170, 240].map(y => [340, y]),
  ];
  const wires = [1, 2].map(depth =>
    levels[depth].map((end, i) => scene.wire([levels[depth - 1][i >> 1], end], 'curve blue')),
  );
  const nodes = levels.map((list, depth) =>
    list.map(([x, y], i) => ({
      column: scene.column([x - 15, y - 15, 0], [30, 30], 'blue').grow(8 + 100 * branches(depth)[i]),
      text: scene.text([x, y, 30 + 100 * branches(depth)[i]], depth ? percent(branches(depth)[i], 0) : ''),
    })),
  );
  scene.plate([40, 140, 108], [-20, -40], it`Prima della misura`);
  const steps = [
    it`Un qubit ha ampiezze 3/5 e 4/5. Prima della misura l’osservatore si trova in un solo stato, qui rappresentato dalla colonna di peso 1.`,
    it`Trattando la misura come un’interazione ordinaria si ottengono due termini, in ciascuno dei quali l’osservatore ha registrato un esito. I pesi sono i quadrati delle ampiezze.`,
    it`La misura di un secondo qubit preparato allo stesso modo divide di nuovo ogni termine. I termini non interferiscono più fra loro, e i pesi continuano a sommare a 1.`,
  ];
  function show(k, t) {
    wires.forEach((list, i) =>
      list.forEach(wire => wire.reveal(arrived(i + 1, k, t)).fade(arrived(i + 1, k, t) ? 1 : 0)),
    );
    nodes.forEach((list, depth) =>
      list.forEach(({ column, text }) => {
        column.fade(depth ? arrived(depth, k, t) : 1);
        text.fade(depth ? arrived(depth, k, t) : 1);
      }),
    );
  }
  return { scene, steps, show };
}

// ---- Two packets that spread and meet, in units where h/2π and the mass are 1.
const [APART, NARROW] = [3, 0.6];
/** The wave at a point and a time, as [real, imaginary], and its derivative along the screen. */
function wave(y, time) {
  // Each packet is exp(−(y ∓ a)²/(4s²(1 + iτ))), with τ = t/(2s²).
  const tau = time / (2 * NARROW ** 2);
  const scale = 1 / (4 * NARROW ** 2 * (1 + tau ** 2));
  const sum = [0, 0, 0, 0];
  for (const centre of [APART, -APART]) {
    const d = y - centre;
    const size = Math.exp(-d * d * scale);
    const [re, im] = [size * Math.cos(d * d * scale * tau), size * Math.sin(d * d * scale * tau)];
    const [gr, gi] = [-2 * d * scale, 2 * d * scale * tau];
    sum[0] += re;
    sum[1] += im;
    sum[2] += gr * re - gi * im;
    sum[3] += gr * im + gi * re;
  }
  return sum;
}
/** The velocity that the wave gives to a particle: the imaginary part of ψ′/ψ. */
export function velocity(y, time) {
  const [a, b, c, d] = wave(y, time);
  return (d * a - c * b) / (a * a + b * b);
}
/** The path of a particle from its starting point, as a list of positions at equal times. */
export function trail(start, { end = 5, parts = 100, inside = 24 } = {}) {
  const list = [start];
  const dt = end / parts / inside;
  let y = start;
  for (let i = 0; i < parts; i++) {
    for (let j = 0; j < inside; j++) {
      const time = (i * inside + j) * dt;
      const half = y + (velocity(y, time) * dt) / 2;
      y += velocity(half, time + dt / 2) * dt;
    }
    list.push(y);
  }
  return list;
}
const STARTS = [-1.1, -0.8, -0.55, -0.35, -0.17, 0, 0.17, 0.35, 0.55, 0.8, 1.1];
export function guided() {
  const scene = new Scene(
    it`Le traiettorie delle particelle dopo due fenditure, nella teoria di de Broglie e Bohm`,
  );
  scene.board([480, 320]);
  const at = (time, y) => [30 + (time / 5) * 420, 160 - y * 15, 0];
  const paths = [APART, -APART].flatMap((centre, side) =>
    STARTS.map(offset =>
      scene.wire(
        trail(centre + offset).map((y, i) => at(i / 20, y)),
        `curve ${side ? 'amber' : 'blue'}`,
      ),
    ),
  );
  scene.wire([at(0, 0), at(5, 0)], 'axis dashed');
  scene.engrave([110, 40, 0], it`prima fenditura`, { size: 15 });
  scene.engrave([110, 284, 0], it`seconda fenditura`, { size: 15 });
  const starts = scene.dots(
    [APART, -APART].flatMap(centre => STARTS.map(offset => at(0, centre + offset))),
    'green',
  );
  starts.first(2 * STARTS.length);
  const steps = [
    it`Ogni particella parte da un punto preciso di una delle due fenditure. La posizione iniziale è ignota, e le possibili posizioni sono distribuite secondo la regola di Born.`,
    it`La velocità in ogni punto è determinata dall’onda, che ha attraversato entrambe le fenditure. Le traiettorie si addensano nelle direzioni delle frange chiare.`,
    it`Le traiettorie delle due fenditure non attraversano mai l’asse centrale: dalla posizione dell’arrivo si risale alla fenditura. Le previsioni sull’insieme degli arrivi sono quelle della teoria ordinaria.`,
  ];
  function show(k, t) {
    for (const path of paths) path.reveal(arrived(1, k, t)).fade(k ? 1 : 0);
  }
  return { scene, steps, show };
}
