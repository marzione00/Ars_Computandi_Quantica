// The erasure of a bit: a particle in a box is on the left or on the right of a wall. Taking the wall away and pushing
// a piston always brings it to the left, and the work of the piston leaves as heat (Landauer, 1961).
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix, mixPoint } from '../engine/space.mjs';

const [W, D, H] = [300, 110, 90];
// For each moment: the height of the wall, the place of the piston, that of the particle, the heat that has left.
const MOMENTS = [
  { wall: 0, piston: W, ball: [225, 55, 45], heat: 0 },
  { wall: 110, piston: W, ball: [110, 30, 60], heat: 0 },
  { wall: 110, piston: W / 2, ball: [80, 70, 30], heat: 1 },
  { wall: 0, piston: W, ball: [75, 55, 45], heat: 1 },
];
const HEAT = [0, 1, 2, 3].map(i => [60 + 60 * i, D + 10, 10]);

export function figure() {
  const scene = new Scene(
    it`Cancellazione di un bit per compressione isoterma di un gas costituito da una sola particella`,
  );
  scene.board([W + 130, D + 110]);
  scene.box([0, 0, 0], [W, D, 4]);
  scene.engrave([75, 80, 4], '0', { size: 46, name: 'quiet' });
  scene.engrave([225, 80, 4], '1', { size: 46, name: 'quiet' });
  const wall = scene.box([W / 2 - 3, 0, 4], [6, D, H], 'blue');
  const ball = scene.ball([0, 0, 0], 13, 'amber lit');
  const piston = scene.box([0, 0, 4], [10, D, H], 'teal');
  const rod = scene.box([10, D / 2 - 5, 40], [110, 10, 10], 'teal');
  scene.box([0, 0, 4], [W, D, H], 'glass');
  const waves = HEAT.map(([x, y, z]) =>
    scene.wire(
      Array.from({ length: 25 }, (_, i) => [x + 7 * Math.sin(i / 2), y + 3.4 * i, z]),
      'beam red',
    ),
  );
  const name = scene.plate([W / 2, 0, H], [-120, -70], it`Setto`, 'blue');
  scene.plate([W + 60, D / 2, 50], [30, -60], it`Pistone`, 'teal');
  const heat = scene.plate([150, D + 60, 10], [-90, 50], it`Calore: almeno kT ln 2`, 'red');
  scene.room([W / 2, 0, H + 110]);

  const steps = [
    it`La posizione della particella rispetto al setto determina il valore del bit, 0 a sinistra e 1 a destra. Inizialmente la particella si trova a destra.`,
    it`Una volta rimosso il setto, la particella può occupare l’intera scatola. All’equilibrio la sua posizione non consente più di stabilire da quale metà provenisse.`,
    it`Durante la compressione a temperatura costante T il pistone dimezza il volume accessibile alla particella e il gas cede all’ambiente una quantità di calore almeno pari a kT ln 2.`,
    it`Ripristinato il setto e ritirato il pistone, la particella rimane a sinistra. La cancellazione è logicamente irreversibile perché entrambi i valori iniziali del bit conducono a 0.`,
  ];
  function show(k, t) {
    const [now, before] = [MOMENTS[k], MOMENTS[Math.max(0, k - 1)]];
    const height = mix(before.wall, now.wall, t);
    for (const part of [wall, name]) part.shift([0, 0, height]).fade(1 - height / 110);
    const place = mix(before.piston, now.piston, t);
    piston.shift([place, 0, 0]);
    rod.shift([place, 0, 0]);
    ball.shift(mixPoint(before.ball, now.ball, t));
    const warm = mix(before.heat, now.heat, t) * (k === 3 ? 1 - t : 1);
    waves.forEach(wave => wave.reveal(warm).fade(warm ? 1 : 0));
    heat.fade(warm);
  }
  return { scene, steps, show };
}
