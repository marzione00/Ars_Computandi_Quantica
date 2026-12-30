// A half adder built with two logic gates. The four pairs of inputs cross it one after the other.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, during } from '../engine/space.mjs';

const GATES = {
  xor: { place: [190, 40], name: 'XOR', run: (a, b) => a ^ b },
  and: { place: [190, 170], name: 'AND', run: (a, b) => a & b },
};
// Each input goes to both gates; each gate has its own output.
const WIRES = {
  aXor: [
    [40, 60],
    [190, 60],
  ],
  bXor: [
    [40, 190],
    [110, 190],
    [110, 90],
    [190, 90],
  ],
  aAnd: [
    [40, 60],
    [150, 60],
    [150, 190],
    [190, 190],
  ],
  bAnd: [
    [40, 190],
    [80, 190],
    [80, 220],
    [190, 220],
  ],
  sum: [
    [260, 75],
    [390, 75],
  ],
  carry: [
    [260, 205],
    [390, 205],
  ],
};
const PAIRS = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
];
export const add = ([a, b]) => ({ sum: GATES.xor.run(a, b), carry: GATES.and.run(a, b) });

export function figure() {
  const scene = new Scene(
    it`Semisommatore a due ingressi con uscite distinte per la cifra delle unità e per il riporto`,
  );
  scene.board([430, 280]);
  const lines = Object.fromEntries(Object.entries(WIRES).map(([name, points]) => [name, scene.wire(points)]));
  const pad = (point, colour) => scene.disc([...point, 0], 15, 6, colour);
  const [padA, padB] = [pad([40, 60]), pad([40, 190])];
  scene.engrave([40, 66, 6], 'a', { size: 19 });
  scene.engrave([40, 196, 6], 'b', { size: 19 });
  const boxes = Object.fromEntries(
    Object.entries(GATES).map(
      ([
        id,
        {
          place: [x, y],
          name,
        },
      ]) => {
        const box = scene.box([x, y, 0], [70, 70, 34]);
        scene.engrave([x + 35, y + 41, 34], name, { size: 21 });
        return [id, box];
      },
    ),
  );
  const lamps = { sum: pad([390, 75]), carry: pad([390, 205]) };
  scene.plate([390, 75, 6], [40, -50], it`Somma`);
  scene.plate([390, 205, 6], [-10, 64], it`Riporto`);
  const packets = ['aXor', 'aAnd', 'bXor', 'bAnd'].map(wire => ({ wire, packet: scene.packet('blue') }));
  const results = ['sum', 'carry'].map(wire => ({ wire, packet: scene.packet('amber') }));
  scene.room([190, 40, 90]);

  const steps = PAIRS.map(pair => {
    const { sum, carry } = add(pair);
    return it`Con a = ${pair[0]} e b = ${pair[1]} la porta XOR restituisce ${sum} come cifra delle unità e la porta AND dà il riporto ${carry}. Scrivendo il riporto a sinistra delle unità si ottiene la somma binaria ${carry}${sum}.`;
  });
  function show(k, t) {
    const pair = PAIRS[k];
    const result = add(pair);
    const [going, coming] = [during(t, 0, 0.5), during(t, 0.55, 0.95)];
    padA.colour(pair[0] ? 'blue' : '');
    padB.colour(pair[1] ? 'blue' : '');
    for (const { wire, packet } of packets) {
      const value = pair[wire[0] === 'a' ? 0 : 1];
      packet.write(String(value)).place([...along(WIRES[wire], going), 0], going > 0 && going < 1 ? 1 : 0);
      lines[wire].colour(value ? 'blue' : '');
    }
    for (const { wire, packet } of results) {
      packet.write(String(result[wire])).place([...along(WIRES[wire], coming), 0], coming > 0 ? 1 : 0);
      lines[wire].colour(t === 1 && result[wire] ? 'amber' : '');
      lamps[wire].colour(t === 1 && result[wire] ? 'amber' : '');
    }
    boxes.xor.colour(going === 1 && result.sum ? 'blue' : '');
    boxes.and.colour(going === 1 && result.carry ? 'blue' : '');
  }
  return { scene, steps, show };
}
