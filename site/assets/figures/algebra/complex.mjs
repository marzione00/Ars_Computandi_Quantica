// Complex numbers: the product as a turn, the shadow of a number that turns, the sum of the powers of a root of unity.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { dial } from '../concepts/parts.mjs';

const TURN = 2 * Math.PI;
const radians = degrees => (degrees * TURN) / 360;
const [ONE, TWO] = [
  { length: 0.9, angle: 35 },
  { length: 1.2, angle: 70 },
];
export function product() {
  const scene = new Scene(it`Due numeri complessi e il loro prodotto`);
  scene.board([420, 330]);
  const { at, arrow } = dial(scene, [190, 190], 100);
  const names = [
    ['blue', it`Primo fattore`],
    ['teal', it`Secondo fattore`],
    ['amber', it`Prodotto`],
  ];
  scene.key([330, 0, 60], names);
  scene.engrave(at(0, 1.32), it`asse reale`, { size: 16, name: 'quiet' });
  const [first, second, made] = names.map(([colour]) => arrow(colour));
  first.turn(radians(ONE.angle), ONE.length);
  second.turn(radians(TWO.angle), TWO.length);
  const length = ONE.length * TWO.length;
  const angle = ONE.angle + TWO.angle;
  const steps = [
    it`Misurati in senso antiorario a partire dal semiasse reale positivo, gli argomenti dei due fattori sono 35° e 70°. I rispettivi moduli sono 0,9 e 1,2.`,
    it`Ruotando il secondo vettore di 35° in senso antiorario si sommano gli argomenti dei due fattori e si ottiene l’argomento del prodotto, pari a ${number(angle, 0)}°.`,
    it`La rotazione lascia invariato il modulo del secondo fattore, 1,2. Moltiplicandolo per il modulo del primo, 0,9, si ottiene il modulo del prodotto, ${number(length, 2)}.`,
  ];
  function show(k, t) {
    made.fade(k ? 1 : 0);
    made.turn(
      radians(k === 1 ? mix(TWO.angle, angle, t) : angle),
      k === 2 ? mix(TWO.length, length, t) : TWO.length,
    );
  }
  return { scene, steps, show };
}

export function shadow() {
  const scene = new Scene(
    it`Proiezione di un vettore in rotazione uniforme sull’asse reale e andamento della parte reale nel tempo`,
  );
  const [r, cx, cy, wide] = [64, 300, 96, 300];
  scene.board([400, 480]);
  const { at, arrow } = dial(scene, [cx, cy], r);
  const hand = arrow('blue');
  // The real part grows along x, and the time along y: the shadow falls on the strip beyond the circle.
  const start = cy + r + 34;
  const place = (value, turns) => [cx + r * value, start + (turns / 2) * (wide - 34), 0];
  scene.wire([place(0, 0), place(0, 2.1)], 'axis');
  scene.wire([place(-1.15, 0), place(1.15, 0)], 'axis');
  const curve = scene.wire([place(1, 0)], 'curve amber');
  const link = scene.wire([place(1, 0)], 'track dashed');
  const dot = scene.ball(place(0, 0), 6, 'amber');
  scene.engrave(place(-1.7, 1), it`tempo`, { size: 17, name: 'quiet' });
  scene.plate(at(TURN / 4, 1), [-60, -50], it`Numero complesso`, 'blue');
  scene.plate(place(1, 2), [30, -30], it`Parte reale`, 'amber');
  const ends = [0, 0.25, 1, 2];
  const steps = [
    it`All’istante iniziale la parte reale del numero complesso coincide con il modulo perché il vettore è diretto lungo il semiasse reale positivo.`,
    it`Dopo un quarto di periodo il vettore giace sull’asse immaginario e la sua proiezione sull’asse reale si annulla.`,
    it`Al termine del primo giro la parte reale ha compiuto un’oscillazione completa ed è tornata al valore massimo.`,
    it`Durante il secondo giro la curva color ambra ripete il profilo del primo, poiché a ogni rotazione completa del vettore corrisponde un periodo dell’oscillazione.`,
  ];
  function show(k, t) {
    const turns = mix(ends[Math.max(0, k - 1)], ends[k], t);
    const angle = TURN * turns;
    hand.turn(angle);
    const now = place(Math.cos(angle), turns);
    curve.draw(Array.from({ length: 121 }, (_, i) => place(Math.cos((angle * i) / 120), (turns * i) / 120)));
    link.draw([at(angle), now]);
    dot.shift([now[0] - cx, now[1] - start, 0]);
  }
  return { scene, steps, show };
}

const COUNT = 8;
/** The partial sums of the powers of a root of unity: a list of points [real, imaginary]. */
export function partial(power, count = COUNT) {
  const list = [[0, 0]];
  for (let j = 0; j < count; j++) {
    const angle = (TURN * j * power) / count;
    const [x, y] = list.at(-1);
    list.push([x + Math.cos(angle), y + Math.sin(angle)]);
  }
  return list;
}
export function roots() {
  const scene = new Scene(it`Le radici ottave dell’unità e la somma delle loro potenze`);
  scene.board([560, 260]);
  const { at } = dial(scene, [130, 130], 78);
  Array.from({ length: COUNT }, (_, j) => scene.ball(at((TURN * j) / COUNT), 5, 'blue'));
  const marks = Array.from({ length: COUNT }, () => scene.ball([130, 130, 0], 8, 'amber'));
  const [cx, cy, unit] = [350, 176, 40];
  const place = ([x, y]) => [cx + unit * x, cy - unit * y, 0];
  const arrows = Array.from({ length: COUNT }, () =>
    scene.arrow(place([0, 0]), place([0.1, 0]), 'arrow amber'),
  );
  scene.room(place([4.6, 0]), place([-0.6, 2.6]));
  scene.engrave([130, 246, 0], it`potenze`, { size: 17, name: 'quiet' });
  scene.engrave([400, 246, 0], it`somma`, { size: 17, name: 'quiet' });
  const powers = [1, 2, 3, 0];
  const steps = [
    it`Disposti l’uno di seguito all’altro, i vettori che rappresentano le otto radici formano i lati di un ottagono regolare. Poiché l’estremo dell’ultimo vettore coincide con l’origine del primo, la somma è nulla.`,
    it`Elevando al quadrato le otto radici si ottengono due volte le quattro radici quarte dell’unità. La spezzata percorre due volte il contorno del quadrato e la somma rimane nulla.`,
    it`Elevando al cubo le otto radici si ottengono le stesse radici in un ordine diverso. La spezzata assume la forma di una stella e si chiude di nuovo nel punto di partenza.`,
    it`Per l’esponente 0 ciascuna delle otto potenze vale 1 e la somma è 8, come per ogni altro esponente multiplo di 8.`,
  ];
  // The arrows have a length for each moment, so that the sum is as large as the board allows.
  const scales = [1, 1.6, 2, 0.5];
  function show(k, t) {
    const list = partial(powers[k]);
    const grown = t * COUNT;
    arrows.forEach((arrow, j) => {
      const share = Math.max(0, Math.min(1, grown - j));
      const [a, b] = [list[j], list[j + 1]].map(([x, y]) => [x * scales[k], y * scales[k]]);
      arrow.fade(share > 0.02 ? 1 : 0);
      arrow.aim(place(a), place(a.map((v, i) => mix(v, b[i], share))));
    });
    marks.forEach((mark, j) => {
      const [x, y] = at((TURN * j * powers[k]) / COUNT);
      mark.shift([x - 130, y - 130, 0]).fade(grown > j ? 0.9 : 0);
    });
  }
  return { scene, steps, show };
}
