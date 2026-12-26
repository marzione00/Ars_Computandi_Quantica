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
  const scene = new Scene(it`Una particella in una scatola, un setto e un pistone che la riporta a sinistra`);
  scene.board([W + 130, D + 110]);
  scene.box([0, 0, 0], [W, D, 4]);
  scene.engrave([75, 80, 4], '0', { size: 46, name: 'quiet' });
  scene.engrave([225, 80, 4], '1', { size: 46, name: 'quiet' });
  const wall = scene.box([W / 2 - 3, 0, 4], [6, D, H], 'gold');
  const ball = scene.ball([0, 0, 0], 13, 'cyan lit');
  const piston = scene.box([0, 0, 4], [10, D, H], 'violet');
  const rod = scene.box([10, D / 2 - 5, 40], [110, 10, 10], 'violet');
  scene.box([0, 0, 4], [W, D, H], 'glass');
  const waves = HEAT.map(([x, y, z]) =>
    scene.wire(
      Array.from({ length: 25 }, (_, i) => [x + 7 * Math.sin(i / 2), y + 3.4 * i, z]),
      'beam red',
    ),
  );
  const name = scene.plate([W / 2, 0, H], [-120, -70], it`Setto`, 'gold');
  scene.plate([W + 60, D / 2, 50], [30, -60], it`Pistone`, 'violet');
  const heat = scene.plate([150, D + 60, 10], [-90, 50], it`Calore: almeno kT ln 2`, 'red');
  scene.room([W / 2, 0, H + 110]);

  const steps = [
    it`La particella si trova a sinistra o a destra del setto, e la sua posizione rappresenta un bit, di valore 0 oppure 1. Qui vale 1.`,
    it`Rimosso il setto, la particella può muoversi in tutta la scatola: il valore precedente è perduto.`,
    it`Il pistone comprime il volume fino alla metà sinistra. Il lavoro compiuto, che a temperatura costante è almeno kT ln 2, viene ceduto all’ambiente come calore.`,
    it`Rimesso il setto e ritirato il pistone, il bit vale 0 qualunque fosse il valore iniziale: due stati diversi hanno avuto lo stesso esito, e l’operazione è irreversibile.`,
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
