// The state and the law of motion: a pendulum in its phase space, and a forecast that loses its digits.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { along } from '../engine/space.mjs';
import { gauge } from '../concepts/parts.mjs';
import { between } from './plot.mjs';

// ---- A pendulum of unit length and gravity: the energy is p²/2 − cos θ.
export const energy = (angle, momentum) => momentum ** 2 / 2 - Math.cos(angle);
const slope = (angle, energyOf) => Math.sqrt(Math.max(0, 2 * (energyOf + Math.cos(angle))));
/** The line of the phase space where the energy has a value: closed below 1, open above. */
function orbit(value) {
  const reach = value < 1 ? Math.acos(-value) : Math.PI;
  // Equal steps of an angle crowd the points where the pendulum turns back.
  const angles = Array.from({ length: 61 }, (_, i) => -reach * Math.cos((Math.PI * i) / 60));
  const upper = angles.map(angle => [angle, slope(angle, value)]);
  return value < 1 ? [...upper, ...upper.toReversed().map(([a, p]) => [a, -p])] : upper;
}
export function pendulum() {
  const scene = new Scene(
    it`Traiettorie di un pendolo nel piano dell’angolo e del momento coniugato per quattro valori dell’energia`,
  );
  scene.board([460, 300]);
  const at = ([angle, momentum]) => [230 + angle * 66, 150 - momentum * 52, 0];
  scene.wire([at([-Math.PI, 0]), at([Math.PI, 0])], 'axis');
  scene.wire([at([0, -2.6]), at([0, 2.6])], 'axis');
  const [slow, wide, limit, turning] = [-0.6, 0.5, 1, 1.9].map(orbit);
  const colours = ['curve blue', 'curve blue', 'curve dashed', 'curve amber'];
  [slow, wide, limit, turning].forEach((line, i) => scene.wire(line.map(at), colours[i]));
  scene.wire(
    limit.map(([a, p]) => at([a, -p])),
    'curve dashed',
  );
  scene.plate(at([Math.PI, 0]), [36, 40], it`Angolo`);
  scene.plate(at([0, -2.6]), [-50, 34], it`Momento coniugato`);
  scene.plate(at(wide[30]), [70, -74], it`Oscillazioni`, 'blue');
  scene.plate(at(turning[50]), [40, -40], it`Rotazioni`, 'amber');
  const packet = scene.packet('teal');
  const routes = [slow.slice(0, 1), slow, wide, turning];
  const steps = [
    it`Ogni punto del piano individua lo stato del pendolo mediante l’angolo e il momento coniugato. Nel punto evidenziato il pendolo raggiunge l’inclinazione massima dell’oscillazione e il momento si annulla.`,
    it`In assenza di attrito il pendolo conserva la propria energia. La traiettoria si chiude dopo un’oscillazione completa, quando l’angolo e il momento riprendono i valori iniziali.`,
    it`La seconda traiettoria chiusa corrisponde a un’energia maggiore. Le due curve non si intersecano perché a ogni coppia di valori dell’angolo e del momento corrisponde una sola energia.`,
    it`Per energie superiori a quella della separatrice tratteggiata, il momento conserva il proprio segno e il pendolo compie rotazioni complete.`,
  ];
  function show(k, t) {
    const [angle, momentum] = routes[k].length > 1 ? along(routes[k], t) : routes[k][0];
    packet.place(at([angle, momentum]));
  }
  return { scene, steps, show };
}

// ---- The map that doubles a number between 0 and 1 and drops the whole part: written in base two, it drops a digit.
const FIRST = '011010011010110100101';
const SECOND = '011010011001101011010';
const SEEN = 10;
/** The window of digits after some steps, and how far apart the two numbers are there. */
export function after(steps) {
  const [a, b] = [FIRST, SECOND].map(digits => digits.slice(steps, steps + SEEN));
  const value = digits => parseInt(digits, 2) / 2 ** SEEN;
  return { a, b, apart: Math.abs(value(a) - value(b)) };
}
export function forecast() {
  const scene = new Scene(
    it`Evoluzione di due numeri con dieci cifre binarie iniziali in comune per iterazione della mappa del raddoppiamento`,
  );
  scene.board([570, 210]);
  const rows = [30, 94].map(y =>
    Array.from({ length: SEEN }, (_, i) => ({
      box: scene.box([20 + 40 * i, y, 0], [36, 46, 10]),
      digit: scene.engrave([38 + 40 * i, y + 23, 10], '0', { size: 24, name: 'bright' }),
    })),
  );
  const distance = gauge(scene, [490, 62], it`distanza`, { tall: 120 });
  const stops = [0, 4, 8, 10];
  const steps = [
    it`I due numeri coincidono nelle prime dieci cifre binarie dopo la virgola. A ogni passo si raddoppia ciascun numero e si conserva la sola parte frazionaria.`,
    it`A ogni raddoppiamento le cifre binarie scorrono di un posto verso sinistra. La prima dopo la virgola scompare e a destra diventa visibile una cifra nuova, per cui dopo quattro passi restano sei delle dieci cifre iniziali.`,
    it`Dopo otto passi, quando del prefisso comune rimangono soltanto due cifre, la distanza fra i due numeri è circa ${number(after(8).apart, 2)}.`,
    it`Al decimo passo compaiono soltanto cifre che all’inizio si trovavano oltre la decima posizione. La conoscenza del solo prefisso comune era quindi insufficiente per prevedere i due valori attuali.`,
  ];
  function show(k, t) {
    const seen = after(stops[t < 0.5 && k ? k - 1 : k]);
    [seen.a, seen.b].forEach((digits, r) =>
      [...digits].forEach((digit, i) => {
        rows[r][i].digit.write(digit);
        rows[r][i].box.colour(seen.a[i] === seen.b[i] ? 'blue' : 'amber');
      }),
    );
    const apart = between(
      stops.map(stop => after(stop).apart),
      k,
      t,
    );
    distance(apart, number(apart, 2), 'amber');
  }
  return { scene, steps, show };
}
