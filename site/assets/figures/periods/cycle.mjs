// The powers of an RSA ciphertext modulo 15: multiplying by it again and again goes round a cycle, and the message is
// one of the places of the cycle.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, circle } from '../engine/space.mjs';

const [MODULUS, CIPHER, MESSAGE] = [15, 13, 7];
const RING = 120;
/** The powers of a number modulo another one, from the first until 1. */
export function powers(base, modulus) {
  const out = [base % modulus];
  while (out.at(-1) !== 1) out.push((out.at(-1) * base) % modulus);
  return out;
}

export function figure() {
  const values = powers(CIPHER, MODULUS);
  const r = values.length;
  const scene = new Scene(it`Le potenze di 13 modulo 15 disposte lungo un ciclo`);
  scene.board([400, 400]);
  const centre = [200, 200, 0];
  const share = i => 0.625 + (i + 1) / r;
  const place = i => circle(centre, RING, { from: share(i), to: share(i) + 1 })[0];
  scene.wire(circle(centre, RING), 'track');
  const discs = values.map((value, i) => {
    const disc = scene.disc(place(i), 34, 12);
    const [x, y] = place(i);
    scene.engrave([x, y + 10, 12], String(value), { size: 28, name: 'bright' });
    return disc;
  });
  scene.engrave([200, 208, 0], it`× 13 modulo 15`, { size: 20 });
  const packet = scene.packet('blue');
  const last = values.length - 1;
  scene.plate([place(last)[0], place(last)[1] - 20, 12], [-10, -80], it`Unità`);
  scene.plate([place(2)[0] - 20, place(2)[1] + 20, 6], [-60, 50], it`Messaggio`, 'green');
  const steps = values.map((value, i) => {
    const power = i + 1;
    if (value === MESSAGE)
      return it`13 elevato a ${power} dà resto ${value}: è il messaggio, perché 3 è l’inverso dell’esponente pubblico 3 modulo 4.`;
    if (value === 1)
      return it`13 elevato a ${power} dà resto 1, e la successione ricomincia. Il periodo è ${r}, ed è questo il numero che il circuito quantistico determina.`;
    return i
      ? it`13 elevato a ${power} dà resto ${value}.`
      : it`Il cifrato intercettato è 13. Moltiplicandolo ripetutamente per sé stesso modulo 15 si percorre un ciclo.`;
  });
  function show(k, t) {
    const from = share(Math.max(-1, k - 1));
    const arc = circle(centre, RING, { from, to: share(k) });
    const [x, y] = along(arc, t);
    packet.write(`13^${k + 1}`).place([x, y, 26]);
    discs.forEach((disc, i) => {
      const reached = i < k || (i === k && t === 1);
      disc.colour(!reached ? '' : values[i] === MESSAGE ? 'green' : 'blue');
    });
  }
  return { scene, steps, show };
}
