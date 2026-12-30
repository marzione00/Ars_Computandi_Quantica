// The experiment of Stern and Gerlach repeated: every magnet divides the beam according to one direction and lets only
// the upper half go on. A measurement along x destroys what was known along z.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, mix } from '../engine/space.mjs';

const Y = 100;
const SPLIT = 46; // how far the two beams are at the end of a magnet
const HIGH = 60;
const SETUPS = [['Z'], ['Z', 'Z'], ['Z', 'X'], ['Z', 'X', 'Z']];
const xOf = i => 90 + 170 * i;
/** The share of particles that go up in each magnet, for those that reach it. */
export const shares = directions =>
  directions.map((direction, i) => (i && directions[i - 1] === direction ? 1 : 1 / 2));

export function figure() {
  const scene = new Scene(
    it`Selezione dei fasci in misure successive delle componenti dello spin lungo z e lungo x`,
  );
  scene.board([600, 200]);
  scene.wire(
    [
      [20, Y, HIGH],
      [xOf(0), Y, HIGH],
    ],
    'beam blue',
  );
  const parts = [0, 1, 2].map(i => {
    const x = xOf(i);
    // The two beams leave the magnet, and the lower one is stopped.
    const low = scene.wire(
      [
        [x + 70, Y, HIGH],
        [x + 130, Y + SPLIT, HIGH - 34],
      ],
      'beam amber',
    );
    const stop = scene.box([x + 126, Y + SPLIT - 16, 0], [10, 32, 40]);
    const high = scene.wire(
      [
        [x + 70, Y, HIGH],
        [x + 120, Y, HIGH],
        [x + 170, Y, HIGH],
      ],
      'beam blue',
    );
    const magnet = [
      scene.box([x, Y - 34, 0], [70, 68, 34], 'teal'),
      scene.box([x, Y - 34, HIGH + 26], [70, 68, 24], 'teal'),
    ];
    const letter = scene.engrave([x + 35, Y + 12, HIGH + 50], '', { size: 34, name: 'bright' });
    const share = scene.above(() => scene.text([x + 142, Y + SPLIT, 66], '', 'amber'));
    return { low, stop, high, magnet, letter, share };
  });
  const last = scene.above(() => scene.text([0, Y, HIGH + 24], '', 'large'));
  const packet = scene.packet('blue');
  scene.plate([20, Y, HIGH], [-10, -80], it`Fascio`, 'blue');
  scene.room([xOf(2) + 200, Y, HIGH + 40]);
  const steps = [
    it`Il primo magnete separa gli atomi secondo la componente dello spin lungo z. Dei due fasci di uguale intensità si lascia proseguire soltanto quello superiore.`,
    it`Quando anche il secondo magnete è orientato lungo z, tutti gli atomi del fascio selezionato vengono deviati verso l’alto. La misura ripetuta nella stessa base conferma quindi il primo esito.`,
    it`Orientando il secondo magnete lungo x si ottengono due fasci di uguale intensità perché nella base di x lo stato selezionato lungo z ha due ampiezze di uguale modulo.`,
    it`Al terzo magnete si invia soltanto il fascio superiore ottenuto nella misura lungo x. Una nuova misura lungo z dà ora i due esiti con uguale probabilità.`,
  ];
  function show(k, t) {
    const setup = SETUPS[k];
    const split = shares(setup);
    parts.forEach(({ low, stop, high, magnet, letter, share }, i) => {
      const here = i < setup.length ? 1 : 0;
      const divided = here && split[i] < 1 ? 1 : 0;
      for (const part of [...magnet, letter, high]) part.fade(here);
      for (const part of [low, stop, share]) part.fade(divided);
      letter.write(setup[i] ?? '');
      share.write(percent(1 / 2, 0));
      for (const part of magnet) part.colour(setup[i] === 'X' ? 'green' : 'teal');
    });
    const end = [xOf(setup.length - 1) + 190, Y, HIGH];
    last.write(percent(split.at(-1), 0)).shift([end[0], 0, 0]);
    packet.place(along([[20, Y, HIGH], end], mix(0, 1, t)), t < 1 ? 1 : 0);
  }
  return { scene, steps, show };
}
