// The inequality of Mosca: how long a secret must last and how long the migration takes, against the time that is left
// before a quantum computer capable of attacking today's ciphers.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const YEAR = 24;
const CASES = [
  { x: 5, y: 6, z: 15 },
  { x: 10, y: 6, z: 15 },
  { x: 10, y: 6, z: 10 },
  { x: 10, y: 0, z: 10 },
];
/** The years in which the secret can be read, when it had to be kept. */
export const exposed = ({ x, y, z }) => Math.max(0, x + y - z);

export function figure() {
  const scene = new Scene(
    it`Durata della migrazione e periodo di riservatezza dell’ultimo documento a confronto con il tempo disponibile`,
  );
  scene.board([20 + YEAR * 20, 190], YEAR);
  const bar = (y, colour) => scene.column([10, y, 0], [1, 1], colour);
  const [migration, secret, danger, machine] = [
    bar(24, 'teal'),
    bar(24, 'blue'),
    bar(24, 'red'),
    bar(104, 'amber'),
  ];
  for (let n = 0; n <= 20; n += 5)
    scene.engrave([10 + YEAR * n, 176, 0], String(n), { size: 17, name: 'quiet' });
  scene.plate([10 + YEAR * 2, 24, 26], [-10, -80], it`Migrazione, y`, 'teal');
  scene.plate([10 + YEAR * 9, 24, 26], [30, -100], it`Riservatezza, x`, 'blue');
  scene.plate([10 + YEAR * 3, 144, 13], [-90, 60], it`Tempo disponibile, z`, 'amber');
  scene.plate([10 + YEAR * 16, 176, 0], [-10, 60], it`Anni`);
  const steps = CASES.map(one => {
    const { x, y, z } = one;
    const late = exposed(one);
    if (y === 0)
      return it`Se la migrazione è già conclusa, il periodo di riservatezza di ${x} anni coincide con i ${z} anni disponibili. Le due fasce terminano nello stesso punto.`;
    if (late === 1)
      return it`Ai ${x} anni di riservatezza dell’ultimo documento si aggiungono i ${y} anni di migrazione. Occorrono quindi sedici anni, uno in più dei ${z} disponibili, come indica il tratto rosso.`;
    return late
      ? it`Se la riservatezza richiesta dura ${x} anni e la migrazione ne richiede ${y}, la durata complessiva supera i ${z} anni disponibili. Il tratto rosso indica i ${late} anni in eccesso.`
      : it`Il periodo di riservatezza di ${x} anni per l’ultimo documento decorre dalla fine dei ${y} anni di migrazione. Dei ${z} anni disponibili restano quindi quattro anni di margine.`;
  });
  function show(k, t) {
    const [before, now] = [CASES[Math.max(0, k - 1)], CASES[k]];
    const [x, y, z] = ['x', 'y', 'z'].map(name => mix(before[name], now[name], t));
    const late = Math.max(0, x + y - z);
    migration.lay([10, 24], [YEAR * y, 44], 26).fade(y > 0.05 ? 1 : 0);
    secret.lay([10 + YEAR * y, 24], [YEAR * (x - late), 44], 26);
    danger.lay([10 + YEAR * (x + y - late), 24], [YEAR * late, 44], 26).fade(late > 0.05 ? 1 : 0);
    machine.lay([10, 104], [YEAR * z, 44], 26);
  }
  return { scene, steps, show };
}
