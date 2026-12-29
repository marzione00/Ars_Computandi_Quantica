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
  const scene = new Scene(
    it`Percorso di un impulso a microonde attraverso gli stadi di un refrigeratore a diluizione fino al processore`,
  );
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
    it`L’elettronica di controllo genera a temperatura ambiente l’impulso a microonde che realizza una porta sul qubit. Il cavo lo conduce agli stadi più freddi del refrigeratore.`,
    it`Il primo stadio, a circa 50 K, intercetta gran parte del calore proveniente dall’esterno e limita il carico termico sugli stadi successivi.`,
    it`Allo stadio di 4 K l’attenuatore lungo il cavo riduce sia l’ampiezza dell’impulso sia il rumore termico proveniente dagli stadi più caldi.`,
    it`A temperature inferiori a 1 K il refrigeratore sfrutta il calore assorbito dall’elio-3 nel passaggio dalla fase concentrata alla fase diluita in elio-4.`,
    it`Allo stadio di 100 mK un’ulteriore attenuazione riduce il rumore termico che raggiunge il processore attraverso il cavo.`,
    it`Il processore è collegato allo stadio a circa 15 mK. All’equilibrio termico, in un modo a 5 GHz, il numero medio di fotoni è inferiore a un milionesimo. L’eccitazione termica del qubit è quindi poco probabile.`,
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
