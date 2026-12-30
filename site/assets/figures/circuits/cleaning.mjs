// Compute, copy, undo: the auxiliary qubits receive the intermediate values, the result is copied, and the same gates in
// the opposite order bring the auxiliary qubits back to 0.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const ROWS = [
  { name: it`Ingresso`, y: 30 },
  { name: it`Ausiliari`, y: 100 },
  { name: it`Risultato`, y: 170 },
];
const BLOCKS = [
  { x: 150, y: 24, d: 112, name: 'C', colour: 'teal' },
  { x: 280, y: 94, d: 112, name: 'XOR', colour: 'green' },
  { x: 410, y: 24, d: 112, name: 'C†', colour: 'teal' },
];
const STOPS = [120, 250, 380, 520];
/** What each row contains after each block: the input, the auxiliary qubits, the result. */
export const CONTENTS = [
  ['x', '0', '0'],
  ['x', 'g(x)', '0'],
  ['x', 'g(x)', 'f(x)'],
  ['x', '0', 'f(x)'],
];

export function figure() {
  const scene = new Scene(
    it`Calcolo reversibile di una funzione e ripristino degli ausiliari mediante il circuito inverso`,
  );
  scene.board([580, 220]);
  for (const { name, y } of ROWS) {
    scene.engrave([56, y + 26, 0], name, { size: 16 });
    scene.wire([
      [104, y + 20, 0],
      [560, y + 20, 0],
    ]);
  }
  for (const { x, y, d, name, colour } of BLOCKS) {
    scene.box([x, y, 0], [70, d, 30], colour);
    scene.engrave([x + 35, y + d / 2 + 8, 30], name, { size: 24, name: 'bright' });
  }
  const packets = ROWS.map(() => scene.packet('blue'));
  scene.room([120, 30, 60]);
  const steps = [
    it`All’ingresso del circuito il primo registro contiene x, mentre il registro ausiliario e quello destinato al risultato contengono entrambi zero.`,
    it`Il blocco C scrive nel registro ausiliario i dati g(x), che comprendono i risultati intermedi e il valore f(x) da trasferire al terzo registro.`,
    it`La CNOT somma f(x) modulo due al contenuto del terzo registro, inizialmente nullo. Si ottiene così f(x) nel terzo registro senza modificare i dati g(x) conservati nel registro ausiliario.`,
    it`Il blocco C† annulla una alla volta le operazioni di C, a partire dall’ultima. Il registro ausiliario torna così a zero e negli altri due registri rimangono x e f(x).`,
  ];
  const colours = { x: 'blue', 0: '', 'g(x)': 'red', 'f(x)': 'green' };
  function show(k, t) {
    const x = mix(STOPS[Math.max(0, k - 1)], STOPS[k], t);
    const contents = CONTENTS[t < 0.55 ? Math.max(0, k - 1) : k];
    packets.forEach((packet, i) => {
      packet.colour(colours[contents[i]] || 'amber').write(contents[i]);
      packet.place([x, ROWS[i].y + 20, 30]);
    });
  }
  return { scene, steps, show };
}
