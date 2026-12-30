// A finite automaton that recognises the multiples of 3 written in binary: the state is the remainder of the number
// read so far, and each digit moves the automaton along an arc.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, bow, circle } from '../engine/space.mjs';

const INPUT = '10010';
const PLACES = [
  [90, 90, 0],
  [270, 90, 0],
  [270, 270, 0],
];
const R = 32;
const step = (state, digit) => (2 * state + Number(digit)) % 3;
/** The states crossed while a word is read, from the first. */
export const path = word => [...word].reduce((states, digit) => [...states, step(states.at(-1), digit)], [0]);

/** The arc from a state to another: a ring beside the state when they are the same. */
function arc(from, to) {
  const [a, b] = [PLACES[from], PLACES[to]];
  if (from !== to) return bow(a, b, 0.16);
  const side = from === 0 ? [-34, -34] : [34, 34];
  const start = from === 0 ? 0.125 : 0.625;
  return circle([a[0] + side[0], a[1] + side[1], 0], 26, { from: start, to: start + 1 });
}

export function figure() {
  const states = path(INPUT);
  const scene = new Scene(it`Un automa a tre stati che riconosce i multipli di 3 scritti in base due`);
  scene.board([360, 360]);
  const arcs = {};
  for (const from of [0, 1, 2])
    for (const digit of '01') {
      const points = arc(from, step(from, digit));
      const wire = scene.wire(points);
      const middle = points[Math.round(points.length / 2)];
      scene.engrave([middle[0], middle[1] + 5, 0], digit, { size: 20 });
      arcs[from + digit] = { points, wire };
    }
  const discs = PLACES.map((place, i) => {
    const disc = scene.disc(place, R, 12);
    scene.engrave([place[0], place[1] + 8, 12], String(i), { size: 24 });
    return disc;
  });
  const cells = [...INPUT].map((digit, i) => {
    const corner = [60 + 44 * i, 380, 0];
    const box = scene.box(corner, [40, 34, 10]);
    scene.engrave([corner[0] + 20, corner[1] + 25, 10], digit, { size: 21 });
    return box;
  });
  const walker = scene.packet('amber');
  scene.room([90, 90, 90]);
  scene.plate([90, 90, 12], [-70, -50], it`Resto 0: accettazione`, 'green');
  scene.plate([260, 397, 10], [60, 30], it`Parola letta`);

  const steps = states.map((state, k) => {
    if (!k)
      return it`A partire dallo stato 0 l’automa legge le cifre di 10010 da sinistra a destra. Dopo ogni lettura lo stato indica il resto della divisione per 3 del numero rappresentato dalle cifre già lette.`;
    const read = INPUT.slice(0, k);
    const text = it`Il prefisso binario ${read} rappresenta il numero ${parseInt(read, 2)}. Dividendo questo numero per 3 si ottiene il resto ${state}, indicato dallo stato evidenziato.`;
    return k < states.length - 1
      ? text
      : text + it` L’automa accetta dunque la parola 10010, che rappresenta un multiplo di 3.`;
  });
  function show(k, t) {
    const moving = k > 0 && t < 1;
    const from = states[Math.max(0, k - 1)];
    const used = k ? arcs[from + INPUT[k - 1]] : null;
    for (const { wire } of Object.values(arcs)) wire.colour(wire === used?.wire ? 'blue' : '');
    discs.forEach((disc, i) => disc.colour(!moving && i === states[k] ? (i ? 'amber' : 'green') : ''));
    cells.forEach((cell, i) => cell.colour(i === k - 1 ? 'blue' : ''));
    const [x, y] = used ? along(used.points, t) : PLACES[0];
    walker.write(String(moving ? from : states[k])).place([x, y, moving ? 4 : 14]);
  }
  return { scene, steps, show };
}
