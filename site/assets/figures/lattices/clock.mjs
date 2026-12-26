// The decryption of one bit with learning with errors, on the circle of the numbers modulo 97: the errors move the
// result a little from 0 or from the opposite point, and the half of the circle says the bit.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle } from '../engine/space.mjs';

const Q = 97;
const RING = 130;
const CENTRE = [180, 180, 0];
const CASES = [
  { bit: 0, errors: [] },
  { bit: 1, errors: [] },
  { bit: 1, errors: [2, -1, 1, 2, -2, 1] },
  { bit: 0, errors: [2, -1, 1, 2, -2, 1] },
  { bit: 0, errors: [9, 4, 8, -3, 7, 5] },
];
/** What is left when the secret is removed, and the bit that is read. */
export function decrypted({ bit, errors }) {
  const sum = errors.reduce((total, e) => total + e, 0) + bit * Math.floor(Q / 2);
  const value = ((sum % Q) + Q) % Q;
  return { value, bit: Number(value > Q / 4 && value < (3 * Q) / 4) };
}

export function figure() {
  const scene = new Scene(
    it`I numeri modulo 97 disposti lungo una circonferenza, con le zone dei due valori del bit`,
  );
  scene.board([360, 360]);
  // The value 0 is at the top of the drawing, and the numbers go round clockwise.
  const share = value => 0.625 + value / Q;
  const place = (value, r = RING) => circle(CENTRE, r, { from: share(value), to: share(value) + 1 })[0];
  const sector = (from, to, name) =>
    scene.wire(circle(CENTRE, RING, { from: share(from), to: share(to) }), `curve ${name}`);
  sector(-Q / 4, Q / 4, 'blue');
  sector(Q / 4, (3 * Q) / 4, 'amber');
  for (const value of [0, 24, 48, 73]) {
    const [x, y] = place(value, RING * 0.8);
    scene.engrave([x, y + 6, 0], String(value), { size: 19, name: 'quiet' });
  }
  scene.engrave([180, 346, 0], it`modulo 97`, { size: 20, name: 'quiet' });
  const hand = scene.wire([CENTRE, place(0)], 'beam green');
  const packet = scene.packet('green');
  scene.plate(place(-6), [-70, -50], it`Zona del bit 0`, 'blue');
  scene.plate(place(54), [70, 60], it`Zona del bit 1`, 'amber');
  scene.room([...place(0).slice(0, 2), 60]);
  const steps = CASES.map(one => {
    const { value, bit } = decrypted(one);
    if (!one.errors.length)
      return one.bit
        ? it`Per il bit 1 chi cifra aggiunge 48, la metà di 97, e il risultato cade nel punto opposto.`
        : it`Senza errori la sottrazione del segreto lascia 0 per il bit 0.`;
    if (bit === one.bit)
      return it`Con errori piccoli, la cui somma è ${one.errors.reduce((sum, e) => sum + e, 0)}, il risultato è ${value}: si sposta di poco e resta nella zona del bit ${bit}.`;
    return it`Se gli errori sono troppo grandi la loro somma, qui ${one.errors.reduce((sum, e) => sum + e, 0)}, supera un quarto di 97, e il bit ${one.bit} viene letto come ${bit}.`;
  });
  const ends = CASES.map(one => decrypted(one).value);
  function show(k, t) {
    const from = ends[Math.max(0, k - 1)];
    const value = from + (ends[k] - from) * t;
    const right = decrypted(CASES[k]).bit === CASES[k].bit;
    hand.colour(right ? 'green' : 'red').draw([CENTRE, place(value)]);
    packet.colour(right ? 'green' : 'red').write(String(Math.round(value)));
    packet.place(place(value));
  }
  return { scene, steps, show };
}
