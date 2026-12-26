// The one-time pad: the message, the key and the ciphertext are three rows of bits, each the XOR of the other two.
// With another key the same ciphertext becomes another message.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during } from '../engine/space.mjs';

const CELL = 42;
const MESSAGE = [1, 0, 1, 1, 0, 0, 1, 0];
const KEY = [0, 1, 1, 0, 1, 0, 1, 1];
const OTHER = [0, 1, 0, 0, 1, 1, 0, 1]; // another message of the same length
export const xor = (a, b) => a.map((bit, i) => bit ^ b[i]);

export function figure() {
  const cipher = xor(MESSAGE, KEY);
  const scene = new Scene(it`Messaggio, chiave e cifrato come tre righe di bit`);
  scene.board([150 + CELL * MESSAGE.length, 230]);
  const row = (name, y, colour) => {
    scene.engrave([62, y + 27, 0], name, { size: 17, name: colour });
    return MESSAGE.map((_, i) => {
      const corner = [128 + CELL * i, y, 0];
      const box = scene.box(corner, [CELL - 5, CELL - 5, 12]);
      const text = scene.engrave([corner[0] + 18, corner[1] + 26, 12], '', { size: 20 });
      const put = (bit, drop, tint) => {
        for (const part of [box, text]) part.shift([0, 0, (1 - drop) * 70]).fade(drop);
        box.colour(bit ? tint : '');
        text.write(String(bit));
      };
      return put;
    });
  };
  const rows = [row(it`Messaggio`, 24, 'gold'), row(it`Chiave`, 94, 'violet'), row(it`Cifrato`, 164, 'cyan')];
  scene.room([128 + CELL * 4, 24, 90]);
  const steps = [
    it`Il messaggio è una stringa di otto bit.`,
    it`La chiave è una stringa della stessa lunghezza, scelta a caso e usata una volta sola.`,
    it`Il cifrato è lo XOR delle due righe, bit per bit. Chi possiede la chiave lo somma di nuovo e ritrova il messaggio.`,
    it`Chi intercetta il solo cifrato può immaginare una chiave diversa, altrettanto probabile, che lo trasforma in un altro messaggio: il cifrato è compatibile con tutti i messaggi di quella lunghezza.`,
  ];
  function show(k, t) {
    const fake = k === 3;
    const values = [fake ? OTHER : MESSAGE, fake ? xor(OTHER, cipher) : KEY, cipher];
    rows.forEach((cells, r) =>
      cells.forEach((put, i) => {
        const falls = during(t, i / 12, (i + 5) / 12);
        const drop = fake ? (r < 2 ? falls : 1) : r < k ? 1 : r === k ? falls : 0;
        put(values[r][i], drop, fake && r < 2 ? 'red' : ['gold', 'violet', 'cyan'][r]);
      }),
    );
  }
  return { scene, steps, show };
}
