// Wells with walls of a finite height: the wave that goes on outside, and two wells side by side.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { arrived, between, wall } from '../transition/plot.mjs';
import { bound } from './bound.mjs';

const DEPTHS = [2, 1, 0.25];
export function walls() {
  const scene = new Scene(
    it`Energia e funzione d’onda dello stato fondamentale di un elettrone in una buca di profondità variabile`,
  );
  const { at, points, marks, title } = wall(scene, {
    from: -1.4,
    to: 1.4,
    top: 2,
    wide: 430,
    tall: 150,
    depth: 140,
  });
  marks([-0.5, 0.5], x => number(x, 1));
  title(it`Posizione, in nanometri`);
  const states = DEPTHS.map(depth => ({ depth, ...bound({ depth }) }));
  const edge = scene.wire([at(0)], 'curve');
  const level = scene.wire([at(0)], 'track dashed');
  const wave = scene.wire([at(0)], 'curve blue');
  scene.key(
    [210, 20, 220],
    [
      ['', it`Potenziale`],
      ['blue', it`Autofunzione`],
    ],
  );
  scene.room(at(0, 2.7));
  const told = states.map(({ energy }) => number(energy, 3));
  const steps = [
    it`Per una buca profonda 2 eV la linea tratteggiata indica l’energia dello stato fondamentale, circa ${told[0]} eV rispetto al fondo. Ai due lati della buca si distinguono le code della funzione d’onda.`,
    it`Quando la profondità scende a 1 eV le code esterne dell’autofunzione si allungano e l’energia fondamentale si riduce a circa ${told[1]} eV.`,
    it`Alla profondità di 0,25 eV la buca ammette ancora uno stato legato, di energia circa ${told[2]} eV rispetto al fondo. La probabilità di trovare l’elettrone fuori dalla buca supera il 20%.`,
  ];
  function show(k, t) {
    const depth = between(DEPTHS, k, t);
    const { energy, wave: law } = t === 1 ? states[k] : bound({ depth });
    edge.draw([at(-1.4, depth), at(-0.5, depth), at(-0.5), at(0.5), at(0.5, depth), at(1.4, depth)]);
    level.draw([at(-1.4, energy), at(1.4, energy)]);
    wave.draw(points(x => energy + 0.9 * law(x)));
  }
  return { scene, steps, show };
}

const PAIR = { depth: 1, barrier: 0.5 };
/** The probability density of the sum of the two states, when their phases differ by an angle. */
export const moved = (even, odd, x, phase) =>
  (even.wave(x) ** 2 + odd.wave(x) ** 2) / 2 - even.wave(x) * odd.wave(x) * Math.cos(phase);
export function pair() {
  const scene = new Scene(
    it`Autofunzioni pari e dispari in una doppia buca e trasferimento di probabilità fra le due metà`,
  );
  const reach = 2;
  const { at, points, title } = wall(scene, {
    from: -reach,
    to: reach,
    top: 1,
    wide: 460,
    tall: 110,
    depth: 140,
  });
  title(it`Posizione`);
  const [inner, outer] = [PAIR.barrier / 2, PAIR.barrier / 2 + 1];
  scene.wire(
    [
      [-reach, 1],
      [-outer, 1],
      [-outer, 0],
      [-inner, 0],
      [-inner, 1],
      [inner, 1],
      [inner, 0],
      [outer, 0],
      [outer, 1],
      [reach, 1],
    ].map(([x, v]) => at(x, v)),
    'curve',
  );
  const [even, odd] = ['even', 'odd'].map(kind => bound({ ...PAIR, kind }));
  const base = 0.62;
  const line = (law, size) => points(x => base + size * law(x), -reach, reach, 200);
  scene.wire([at(-reach, base), at(reach, base)], 'track dashed');
  const waves = [
    scene.wire(line(even.wave, 0.62), 'curve blue'),
    scene.wire(line(odd.wave, 0.62), 'curve teal'),
  ];
  const cloud = scene.wire(
    line(x => moved(even, odd, x, 0), 0.62),
    'curve amber',
  );
  scene.key(
    [230, 10, 196],
    [
      ['blue', it`Stato pari`],
      ['teal', it`Stato dispari`],
      ['amber', it`Densità di probabilità`],
    ],
  );
  scene.room(at(0, 1.6));
  const steps = [
    it`Nello stato fondamentale, di energia circa ${number(even.energy, 3)} eV, l’autofunzione è pari e mantiene lo stesso segno nelle due buche e nella barriera che le separa.`,
    it`L’autofunzione dispari cambia segno al centro della barriera. L’energia del primo stato eccitato, circa ${number(odd.energy, 3)} eV, supera di circa ${number(1000 * (odd.energy - even.energy), 1)} meV quella dello stato fondamentale.`,
    it`Nella sovrapposizione iniziale l’interferenza è costruttiva a sinistra. A destra le due autofunzioni quasi si cancellano e la probabilità di trovare l’elettrone è circa lo 0,38%.`,
    it`La differenza fra le energie dei due stati fa variare la fase relativa. Dopo una variazione di π l’interferenza è costruttiva a destra e la probabilità in questa metà sale a circa il 99,62%.`,
  ];
  function show(k, t) {
    waves[0].fade(k < 2 ? 1 : k === 2 ? 1 - 0.75 * t : 0.25);
    waves[1].fade(k === 1 ? t : k === 2 ? 1 - 0.75 * t : k > 2 ? 0.25 : 0);
    cloud.fade(arrived(2, k, t));
    cloud.draw(line(x => moved(even, odd, x, k === 3 ? Math.PI * t : 0), 0.62));
  }
  return { scene, steps, show };
}
