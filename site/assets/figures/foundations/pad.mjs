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
  const scene = new Scene(
    it`Messaggio, chiave e cifrato di otto bit disposti in tre righe con le cifre corrispondenti allineate`,
  );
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
  const rows = [row(it`Messaggio`, 24, 'blue'), row(it`Chiave`, 94, 'teal'), row(it`Cifrato`, 164, 'amber')];
  scene.room([128 + CELL * 4, 24, 90]);
  const steps = [
    it`La prima riga contiene il messaggio 10110010. A ciascuna delle otto cifre corrisponde una colonna.`,
    it`Nella seconda riga compare la chiave, scelta con probabilità uniforme fra le stringhe di otto bit, indipendentemente dal messaggio, e utilizzata una sola volta.`,
    it`Nella terza riga lo XOR produce 1 nelle colonne in cui le cifre superiori sono diverse. Applicando di nuovo lo XOR con la stessa chiave, il destinatario recupera il messaggio.`,
    it`Le prime due righe sono cambiate, mentre il cifrato è rimasto invariato. Con una chiave uniforme usata una sola volta, osservare il cifrato lascia inalterata la probabilità di ciascun messaggio.`,
  ];
  function show(k, t) {
    const fake = k === 3;
    const values = [fake ? OTHER : MESSAGE, fake ? xor(OTHER, cipher) : KEY, cipher];
    rows.forEach((cells, r) =>
      cells.forEach((put, i) => {
        const falls = during(t, i / 12, (i + 5) / 12);
        const drop = fake ? (r < 2 ? falls : 1) : r < k ? 1 : r === k ? falls : 0;
        put(values[r][i], drop, fake && r < 2 ? 'red' : ['blue', 'teal', 'amber'][r]);
      }),
    );
  }
  return { scene, steps, show };
}
