// An interferometer: a particle is divided between two paths and the paths meet again. The probability of each exit
// depends on the difference of phase; when a path is closed the interference disappears.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, during, mix } from '../engine/space.mjs';

const TALL = 90; // the height of a probability equal to 1
const [NEAR, FAR] = [70, 230]; // the two lines of the square, along y
const [LEFT, RIGHT] = [110, 310]; // and along x
const PATHS = [
  [
    [LEFT, FAR, 0],
    [LEFT, NEAR, 0],
    [RIGHT, NEAR, 0],
  ],
  [
    [LEFT, FAR, 0],
    [RIGHT, FAR, 0],
    [RIGHT, NEAR, 0],
  ],
];
const START = [20, FAR, 0];
const EXITS = [
  [430, NEAR, 0],
  [RIGHT, -40, 0],
];
/** The probabilities of the two exits. */
export const exits = phase => [(1 + Math.cos(phase)) / 2, (1 - Math.cos(phase)) / 2];

const TRIALS = [
  { phase: null, exit: [0, 0] },
  { phase: '0°', exit: exits(0) },
  { phase: '90°', exit: exits(Math.PI / 2) },
  { phase: '180°', exit: exits(Math.PI) },
  { phase: null, exit: [1 / 4, 1 / 4], closed: true },
];

export function figure() {
  const scene = new Scene(
    it`Probabilità di rivelazione alle uscite di un interferometro al variare della fase relativa e alla chiusura di uno dei due cammini`,
  );
  scene.board([500, 290]);
  scene.wire([START, PATHS[0][0]]);
  for (const path of PATHS) scene.wire(path);
  scene.wire([PATHS[0][2], EXITS[0]]);
  scene.wire([PATHS[0][2], [RIGHT, 20, 0]]);
  // Drawn from the back to the front.
  const mirror = (x, y) => scene.box([x - 16, y - 16, 0], [32, 32, 14]);
  const splitter = (x, y) => scene.box([x - 18, y - 18, 0], [36, 36, 22], 'glass');
  mirror(LEFT, NEAR);
  const second = scene.column([RIGHT - 18, 4, 0], [36, 30], 'teal');
  splitter(RIGHT, NEAR);
  const first = scene.column([420, NEAR - 18, 0], [36, 36], 'green');
  splitter(LEFT, FAR);
  const delay = scene.box([190, FAR - 16, 0], [40, 32, 16], 'blue');
  const angle = scene.engrave([210, FAR + 5, 16], '', { size: 17, name: 'bright' });
  const stop = scene.box([245, FAR - 20, 0], [12, 40, 44], 'red');
  mirror(RIGHT, FAR);
  const packets = [0, 1, 2, 3].map(() => scene.packet('blue'));
  const names = [
    scene.above(() => scene.text([438, NEAR, 0], '', 'large')),
    scene.above(() => scene.text([RIGHT, 18, 0], '', 'large')),
  ];
  scene.plate([LEFT, FAR, 22], [-20, -90], it`Divisore`, 'amber');
  scene.plate([438, NEAR + 18, 10], [30, 60], it`Uscita 0`, 'green');
  scene.plate([RIGHT + 18, 19, 40], [90, -70], it`Uscita 1`, 'teal');
  scene.plate([210, FAR + 16, 8], [-40, 60], it`Sfasamento`, 'blue');
  scene.room([RIGHT, 19, TALL + 30], [438, NEAR, TALL + 30]);

  const steps = [
    it`Il primo divisore prepara una sovrapposizione dei due cammini. Al secondo divisore le ampiezze si ricombinano e determinano le probabilità di rivelazione alle due uscite.`,
    it`A parità di cammino ottico le due ampiezze all’uscita 1 si cancellano perché hanno lo stesso modulo e segno opposto. Tutte le particelle raggiungono quindi l’uscita 0.`,
    it`Uno sfasamento di 90° fra i due cammini annulla il termine d’interferenza, per cui ciascun rivelatore registra in media metà delle particelle incidenti.`,
    it`Con uno sfasamento di 180° l’interferenza diventa distruttiva all’uscita 0 e costruttiva all’uscita 1, dove si registrano tutte le particelle.`,
    it`Quando si chiude un cammino, metà del fascio incidente viene assorbita. Il secondo divisore ripartisce a metà il fascio residuo e a ciascuna uscita giunge quindi un quarto delle particelle incidenti.`,
  ];
  function show(k, t) {
    const { phase, exit, closed } = TRIALS[k];
    delay.fade(phase ? 1 : 0.25);
    angle.write(phase ?? '').fade(phase ? 1 : 0);
    stop.fade(closed ? 1 : 0);
    // Before the first splitter one particle, then a contribution on each path, then the exits.
    const travel = k ? t : 0;
    const enter = during(travel, 0, 0.25);
    const cross = during(travel, 0.25, 0.7);
    const leave = during(travel, 0.7, 0.95);
    packets[0].place(along([START, PATHS[0][0]], enter), enter < 1 ? 1 : 0);
    PATHS.forEach((path, i) => {
      const shut = closed && i === 1 && cross > 0.24;
      packets[i + 1].colour(i ? 'amber' : 'blue');
      packets[i + 1].place(along(path, cross), enter === 1 && cross < 1 && !shut ? 0.75 : 0);
    });
    const middle = PATHS[0][2];
    packets[3].place(
      along([middle, exit[1] > exit[0] ? [RIGHT, 34, 0] : EXITS[0]], leave),
      cross === 1 && leave < 1 && exit[0] !== exit[1] ? 1 : 0,
    );
    const before = TRIALS[Math.max(0, k - 1)].exit;
    [first, second].forEach((column, i) => {
      const height = mix(before[i], exit[i], during(travel, 0.9, 1)) * TALL;
      column.grow(4 + height);
      names[i].write(k ? percent(exit[i], 0) : '').shift([0, 0, height + 26]);
      names[i].fade(k && travel === 1 ? 1 : 0);
    });
  }
  return { scene, steps, show };
}
