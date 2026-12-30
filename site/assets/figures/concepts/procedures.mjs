// The algorithms: the powers of 2 on a ring, the angle that amplification multiplies by three, the queries of Simon.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { bow, mix } from '../engine/space.mjs';
import { dial, gauge } from './parts.mjs';

const TURN = 2 * Math.PI;
const N = 15;
/** The powers of 2 modulo 15, until they come back to 1. */
export function orbit() {
  const list = [1];
  while (list.length < 2 || list.at(-1) !== 1) list.push((list.at(-1) * 2) % N);
  return list;
}
export function ring() {
  const scene = new Scene(it`I numeri modulo 15 su una circonferenza e le potenze successive di 2`);
  scene.board([330, 330]);
  const at = (n, r = 120) => {
    const angle = TURN / 4 - (n / N) * TURN;
    return [165 + r * Math.cos(angle), 165 - r * Math.sin(angle), 0];
  };
  const marks = Array.from({ length: N }, (_, n) => {
    scene.engrave(at(n, 146), String(n), { size: 16, name: 'quiet' });
    return scene.disc(at(n), 9, 5);
  });
  const list = orbit();
  const jumps = list
    .slice(1)
    .map((to, i) => scene.above(() => scene.wire(bow(at(list[i]), at(to), -0.16), 'beam amber')));
  const steps = [
    it`Nell’aritmetica modulo 15 contano i soli resti, da 0 a 14: dopo il 14 si ricomincia da 0. Si parte da 1 e si moltiplica ripetutamente per 2.`,
    it`Le prime potenze sono 2, 4 e 8.`,
    it`Il doppio di 8 è 16, che ha resto 1: il ciclo si chiude dopo ${list.length - 1} moltiplicazioni, e ${list.length - 1} è l’ordine di 2 modulo 15.`,
  ];
  const seen = [0, 3, 4];
  function show(k, t) {
    const reached = mix(seen[Math.max(0, k - 1)], seen[k], t);
    jumps.forEach((jump, i) => {
      const share = Math.max(0, Math.min(1, reached - i));
      jump.reveal(share).fade(share ? 1 : 0);
    });
    marks.forEach((mark, n) => {
      const place = list.indexOf(n);
      mark.colour(place === 0 ? 'green' : place > 0 && place <= reached ? 'amber' : '');
    });
  }
  return { scene, steps, show };
}

/** The angle whose sine is the root of the initial probability. */
export const slope = p => Math.asin(Math.sqrt(p));
export function amplified() {
  const start = slope(0.1);
  const scene = new Scene(
    it`Angolo del vettore di stato e probabilità di successo durante l’amplificazione di ampiezza`,
  );
  scene.board([460, 260]);
  const { at, arrow } = dial(scene, [130, 145], 98);
  scene.engrave(at(0, 1.26), '|A⟩', { size: 18 });
  scene.engrave(at(TURN / 4, 1.26), '|B⟩', { size: 18, name: 'green' });
  const old = [0, 1].map(i => {
    const part = arrow('');
    part.turn(start * (2 * i + 1));
    return part;
  });
  const hand = arrow('blue');
  const chance = gauge(scene, [340, 90], it`successo`);
  const angle = k => start * (2 * k + 1);
  const degrees = k => number((angle(k) * 360) / TURN, 1) + '°';
  const said = k => percent(Math.sin(angle(k)) ** 2, 1);
  const steps = [
    it`La probabilità iniziale di successo è del ${said(0)}. Nel piano della figura il vettore di stato forma un angolo di ${degrees(0)} con la direzione |A⟩ associata agli insuccessi.`,
    it`La prima iterazione triplica l’angolo iniziale, portandolo a ${degrees(1)}. Il quadrato del seno di questo angolo dà la nuova probabilità di successo, pari al ${said(1)}.`,
    it`Alla seconda iterazione l’angolo raggiunge ${degrees(2)} e il vettore di stato supera di poco la direzione |B⟩. La probabilità di successo è ora del ${said(2)}.`,
  ];
  function show(k, t) {
    const now = mix(angle(Math.max(0, k - 1)), angle(k), t);
    old.forEach((part, i) => part.fade(k > i ? 0.35 : 0));
    hand.turn(now);
    chance(Math.sin(now) ** 2, percent(Math.sin(now) ** 2, 0));
  }
  return { scene, steps, show };
}

const SIZES = [4, 6, 8, 10, 12];
/** The queries for the problem of Simon on n bits, but for a constant: with a classical procedure and with the circuit. */
export const queries = n => ({ classical: 2 ** (n / 2), quantum: n });
export function advantage() {
  const scene = new Scene(
    it`Crescita del numero di interrogazioni classiche e quantistiche nel problema di Simon`,
  );
  scene.board([430, 230]);
  const lines = [
    { key: 'classical', y: 24, colour: 'amber', name: it`Classico` },
    { key: 'quantum', y: 136, colour: 'blue', name: it`Quantistico` },
  ].map(({ key, y, colour, name }) => {
    scene.plate([430, y + 22, 0], [34, -10], name, colour);
    return SIZES.map((n, i) => {
      const x = 28 + 78 * i;
      return {
        column: scene.column([x, y, 0], [44, 44], colour),
        text: scene.text([x + 22, y + 22, 0], ''),
        value: queries(n)[key],
      };
    });
  });
  SIZES.forEach((n, i) => scene.engrave([50 + 78 * i, 206, 0], String(n), { size: 18, name: 'quiet' }));
  scene.room([28 + 78 * 4, 24, 190]);
  const steps = [
    it`Le due curve rappresentano la crescita del numero di interrogazioni a meno di fattori costanti. Per n = 4 le funzioni di confronto 2^(n/2) e n assumono entrambe il valore 4.`,
    it`Per stringhe di 8 bit l’ordinata della curva classica è ${queries(8).classical}, quella della curva quantistica è ${queries(8).quantum}.`,
    it`Per stringhe di 12 bit le ordinate delle due curve sono rispettivamente ${queries(12).classical} e ${queries(12).quantum}. Quando la lunghezza della stringa aumenta di due bit, l’ordinata della curva classica raddoppia e quella della curva quantistica aumenta di due unità.`,
  ];
  const seen = [1, 3, 5];
  function show(k, t) {
    const count = mix(k ? seen[k - 1] : 0, seen[k], t);
    for (const line of lines)
      line.forEach(({ column, text, value }, i) => {
        const share = Math.max(0, Math.min(1, count - i));
        column.grow((share * value * 160) / 64).fade(share);
        text
          .write(String(value))
          .shift([0, 0, (value * 160) / 64 + 30])
          .fade(share === 1 ? 1 : 0);
      });
  }
  return { scene, steps, show };
}
