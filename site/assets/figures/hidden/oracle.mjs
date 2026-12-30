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
  const scene = new Scene(
    it`Valutazione della congiunzione logica su ingressi singoli e su una sovrapposizione uniforme di ingressi`,
  );
  scene.board([470, 250]);
  INPUTS.forEach((x, i) => {
    scene.wire([
      [IN, lane(i), 0],
      [OUT + 20, lane(i), 0],
    ]);
  });
  scene.box([BOX, 14, 0], [90, 210, 78], 'teal');
  scene.engrave([BOX + 45, 128, 78], 'Uf', { size: 38, name: 'bright' });
  const asking = INPUTS.map(() => scene.packet('blue'));
  const answers = INPUTS.map(() => scene.packet('amber'));
  scene.plate([BOX + 90, 14, 70], [60, -60], it`Oracolo`, 'teal');
  scene.room([IN, lane(0), 60]);
  const steps = [
    it`Il primo registro contiene l’ingresso x di due bit e il secondo è inizialmente a zero. L’oracolo lascia invariato x e scrive nel secondo registro la congiunzione logica f(x) delle due cifre.`,
    it`Alla prima interrogazione classica si ottiene f(01) = 0 perché la prima cifra dell’ingresso è zero.`,
    it`La seconda interrogazione dà f(11) = 1, poiché 11 è l’unico ingresso in cui entrambe le cifre valgono uno.`,
    it`Interrogando l’oracolo sulla sovrapposizione uniforme dei quattro ingressi si ottengono quattro termini di uguale ampiezza. Soltanto nel termine associato a 11 il secondo registro passa da zero a uno.`,
    it`Le quattro coppie di valori dei registri sono equiprobabili. In questa prova si legge 100, dove le prime due cifre indicano l’ingresso 10 e l’ultima il valore f(10) = 0.`,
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
