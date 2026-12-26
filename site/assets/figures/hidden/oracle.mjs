// The oracle: a closed box that writes f(x) next to x. A classical procedure asks one value at a time; a quantum one
// sends all the values together, and a reading leaves a single pair.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during, mix } from '../engine/space.mjs';

const INPUTS = ['00', '01', '10', '11'];
export const value = x => Number(x[0]) & Number(x[1]); // the function of the lesson: AND
const lane = i => 40 + 50 * i;
const [IN, BOX, OUT] = [30, 210, 420];

export function figure() {
  const scene = new Scene(it`Un oracolo interrogato con un ingresso alla volta e con una sovrapposizione`);
  scene.board([470, 250]);
  INPUTS.forEach((x, i) => {
    scene.wire([
      [IN, lane(i), 0],
      [OUT + 20, lane(i), 0],
    ]);
  });
  scene.box([BOX, 14, 0], [90, 210, 78], 'violet');
  scene.engrave([BOX + 45, 128, 78], 'Uf', { size: 38, name: 'bright' });
  const asking = INPUTS.map(() => scene.packet('gold'));
  const answers = INPUTS.map(() => scene.packet('cyan'));
  scene.plate([BOX + 90, 14, 70], [60, -60], it`Oracolo`, 'violet');
  scene.room([IN, lane(0), 60]);
  const steps = [
    it`L’oracolo riceve un ingresso x e restituisce la coppia formata da x e da f(x), qui la congiunzione delle due cifre.`,
    it`Un procedimento classico lo interroga con un ingresso per volta: per x = 01 ottiene f(x) = 0.`,
    it`Un’altra interrogazione, con x = 11, dà f(x) = 1. Ogni valore richiede una consultazione.`,
    it`Un procedimento quantistico può interrogarlo con la sovrapposizione dei quattro ingressi: lo stato in uscita contiene le quattro coppie.`,
    it`La misura ne conserva una sola, estratta a caso. L’informazione su tutti i valori si perde, se prima non si fanno interferire i termini.`,
  ];
  const ASKED = [[], [1], [3], [0, 1, 2, 3], [0, 1, 2, 3]];
  function show(k, t) {
    INPUTS.forEach((x, i) => {
      const here = ASKED[k].includes(i);
      const together = k >= 3;
      const enter = k === 4 ? 1 : during(t, 0, 0.45);
      const leave = k === 4 ? 1 : during(t, 0.55, 1);
      const kept = k < 4 || i === 2 ? 1 : 1 - t;
      const strength = together ? (k === 4 && i === 2 ? mix(0.6, 1, t) : 0.6 * kept) : 1;
      asking[i].write(x).place([mix(IN, BOX - 20, enter), lane(i), 0], here && enter < 1 ? strength : 0);
      answers[i]
        .write(`${x} ${value(x)}`)
        .place([mix(BOX + 110, OUT, leave), lane(i), 0], here && leave > 0 ? strength : 0);
    });
  }
  return { scene, steps, show };
}
