// The refrigerator of a superconducting processor: plates colder and colder, and a pulse that goes down to the chip and
// is weakened at every plate. The temperatures are those of a typical machine.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const PLATES = [
  { r: 116, temperature: '50 K', colour: 'red' },
  { r: 104, temperature: '4 K', colour: 'blue' },
  { r: 92, temperature: '1 K', colour: 'blue' },
  { r: 78, temperature: '100 mK', colour: 'amber' },
  { r: 64, temperature: '15 mK', colour: 'amber' },
];
const GAP = 84;
const level = i => GAP * (PLATES.length - i);
/** The mean number of thermal photons in a mode of a given frequency (Planck): GHz and kelvin. */
export const photons = (frequency, temperature) => 1 / (Math.exp((0.0479924 * frequency) / temperature) - 1);

export function figure() {
  const scene = new Scene(it`I piani di un refrigeratore a diluizione, con il processore appeso all’ultimo`);
  // From below, because every plate hides a part of what hangs under it.
  const chip = scene.box([-26, -26, 26], [52, 52, 10]);
  scene.engrave([0, 6, 36], 'QPU', { size: 18, name: 'bright' });
  const plates = PLATES.toReversed()
    .map(({ r, temperature }, j) => {
      const i = PLATES.length - 1 - j;
      const z = level(i);
      for (const [x, y] of [
        [-0.6, 0.35],
        [0.35, -0.6],
        [0.45, 0.45],
      ])
        scene.wire(
          [
            [x * r, y * r, z - GAP + 8],
            [x * r, y * r, z],
          ],
          'track',
        );
      const plate = scene.disc([0, 0, z], r, 8);
      scene.plate([r * 0.72, -r * 0.72, z + 6], [44, -6], temperature, PLATES[i].colour);
      return plate;
    })
    .reverse();
  const cable = scene.above(() =>
    scene.wire(
      [
        [0, 0, level(0) + 60],
        [0, 0, 36],
      ],
      'track dashed',
    ),
  );
  const pulse = scene.packet('blue');
  scene.room([0, 0, level(0) + 110]);
  const steps = [
    it`L’impulso a microonde che comanda una porta parte dall’elettronica a temperatura ambiente e scende lungo un cavo.`,
    it`Il primo piano, a circa 50 kelvin, intercetta la maggior parte del calore che proviene dall’esterno.`,
    it`Il secondo è alla temperatura dell’elio liquido, 4 kelvin. Il cavo contiene attenuatori che riducono, insieme al segnale, il rumore termico che lo accompagna.`,
    it`Sotto 1 kelvin il freddo è prodotto facendo passare l’elio-3 da una fase liquida ricca a una diluita in elio-4.`,
    it`A 100 millikelvin il segnale viene attenuato un’altra volta.`,
    it`Il processore si trova a circa 15 millikelvin. A 5 gigahertz, la frequenza tipica di un qubit superconduttore, il numero medio di fotoni termici è inferiore a uno su un milione, e il qubit rimane nello stato fondamentale finché un impulso non lo modifica.`,
  ];
  const stop = k => (k ? level(k - 1) + 14 : level(0) + 60);
  function show(k, t) {
    const last = k === steps.length - 1;
    const z = mix(stop(Math.max(0, k - 1)), last ? 42 : stop(k), t);
    pulse.place([0, 0, z], last && t === 1 ? 0 : 1);
    plates.forEach((plate, i) => plate.colour(i === k - 1 && t === 1 ? PLATES[i].colour : ''));
    chip.colour(last && t === 1 ? 'amber' : '');
    cable.fade(0.7);
  }
  return { scene, steps, show };
}
