// Wells with walls of a finite height: the wave that goes on outside, and two wells side by side.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { arrived, between, wall } from '../transition/plot.mjs';
import { bound } from './bound.mjs';

const DEPTHS = [2, 1, 0.25];
export function walls() {
  const scene = new Scene(it`L’onda di un elettrone in una buca di profondità decrescente, e il suo livello`);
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
      ['blue', it`Onda`],
    ],
  );
  scene.room(at(0, 2.7));
  const told = states.map(({ energy }) => number(energy, 3));
  const steps = [
    it`Pareti di 2 elettronvolt: l’onda oltrepassa di poco i bordi della buca, e il livello, tratteggiato, è a ${told[0]} elettronvolt.`,
    it`Pareti di 1 elettronvolt: le code si allungano, l’onda è meno curva e l’energia scende a ${told[1]} elettronvolt.`,
    it`Pareti di un quarto di elettronvolt: la probabilità di trovare l’elettrone fuori della buca supera un quinto, e il livello, a ${told[2]} elettronvolt, esiste ancora.`,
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
  const scene = new Scene(it`I due stati inferiori di una doppia buca e il passaggio dall’una all’altra`);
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
      ['amber', it`Densità della somma`],
    ],
  );
  scene.room(at(0, 1.6));
  const steps = [
    it`Lo stato pari occupa le due buche con lo stesso segno, e non si annulla nella barriera. La sua energia è ${number(even.energy, 3)} elettronvolt.`,
    it`Lo stato dispari cambia segno al centro. L’energia è ${number(odd.energy, 3)} elettronvolt, di poco superiore: la distanza è ${number(1000 * (odd.energy - even.energy), 1)} millielettronvolt.`,
    it`Sommando i due stati le onde si annullano a destra e si rinforzano a sinistra: la particella è nella prima buca.`,
    it`Le due fasi avanzano a velocità diverse. Quando differiscono di mezzo giro la somma è diventata una differenza, e la particella è nella seconda buca, senza che la sua energia abbia mai raggiunto l’altezza della barriera.`,
  ];
  function show(k, t) {
    waves[0].fade(k < 2 ? 1 : k === 2 ? 1 - 0.75 * t : 0.25);
    waves[1].fade(k === 1 ? t : k === 2 ? 1 - 0.75 * t : k > 2 ? 0.25 : 0);
    cloud.fade(arrived(2, k, t));
    cloud.draw(line(x => moved(even, odd, x, k === 3 ? Math.PI * t : 0), 0.62));
  }
  return { scene, steps, show };
}
