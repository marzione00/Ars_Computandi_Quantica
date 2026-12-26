// Post-quantum cryptography: what remains of a symmetric key, a basis that becomes shorter, the matrices of ML-KEM.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { LONG } from '../lattices/bases.mjs';
import { row } from './parts.mjs';

const LENGTHS = [128, 192, 256];
const raised = value => [...String(value)].map(digit => '⁰¹²³⁴⁵⁶⁷⁸⁹'[digit]).join('');
export function margin() {
  const scene = new Scene(
    it`Il numero di prove necessarie contro una chiave simmetrica, come esponente di 2`,
  );
  const { set } = row(scene, LENGTHS.map(String), { gap: 100, side: 56, tall: 150, size: 24 });
  const steps = [
    it`Una ricerca classica esamina tutte le chiavi: con n bit occorrono fino a 2ⁿ prove.`,
    it`L’algoritmo di Grover dimezza l’esponente. Una chiave di 256 bit conserva un margine di 128, le cui prove vanno inoltre eseguite una dopo l’altra.`,
  ];
  function show(k, t) {
    LENGTHS.forEach((bits, i) => {
      const left = k ? mix(bits, bits / 2, t) : bits * t;
      set(i, left / 256, `2${raised(Math.round(left))}`, k ? 'amber' : 'blue');
    });
  }
  return { scene, steps, show };
}

const dot = ([a, b], [c, d]) => a * c + b * d;
/** The bases met by the procedure of Lagrange and Gauss, from a given one to the shortest. */
export function shortened(basis) {
  let [u, v] = basis;
  const met = [basis];
  for (;;) {
    if (dot(u, u) > dot(v, v)) [u, v] = [v, u];
    const times = Math.round(dot(u, v) / dot(u, u));
    if (!times) return met;
    v = [v[0] - times * u[0], v[1] - times * u[1]];
    met.push([u, v]);
  }
}
export function shorter() {
  const UNIT = 18;
  const scene = new Scene(
    it`Una base di un reticolo che si accorcia sottraendo multipli di un vettore dall’altro`,
  );
  scene.board([440, 440]);
  const at = ([x, y]) => [220 + UNIT * x, 220 - UNIT * y, 0];
  for (let p = -9; p <= 9; p++)
    for (let q = -4; q <= 4; q++) {
      const point = [3 * p + q, 3 * q];
      if (point.every(v => Math.abs(v) < 12)) scene.ball(at(point), 4);
    }
  const met = shortened(LONG);
  const arrows = [
    scene.arrow(at([0, 0]), at(LONG[0]), 'arrow blue bold'),
    scene.arrow(at([0, 0]), at(LONG[1]), 'arrow amber bold'),
  ];
  // The vector that does not change keeps its colour, from one basis to the next.
  const pairs = met.reduce((all, [u, v]) => {
    const [first] = all.at(-1) ?? [u];
    return [...all, first.join() === u.join() ? [u, v] : [v, u]];
  }, []);
  const size = v => number(Math.hypot(...v), 2);
  const steps = [
    it`I due vettori sono lunghi ${size(pairs[0][0])} e ${size(pairs[0][1])}, e quasi paralleli.`,
    it`Dal più lungo si sottrae il multiplo intero dell’altro che lo accorcia di più, qui il doppio: la sua lunghezza diventa ${size(pairs[1][1])}, e il reticolo resta lo stesso.`,
    it`Ora si accorcia l’altro vettore, fino a ${size(pairs[2][0])}. Nessuna sottrazione migliora più il risultato, e in due dimensioni la base trovata è la più corta.`,
  ];
  function show(k, t) {
    const [before, now] = [pairs[Math.max(0, k - 1)], pairs[k]];
    arrows.forEach((arrow, i) => arrow.aim(at([0, 0]), at(now[i].map((v, j) => mix(before[i][j], v, t)))));
  }
  scene.room([0, 0, 30]);
  return { scene, steps, show };
}

export function matrices() {
  const scene = new Scene(
    it`La chiave di ML-KEM: una matrice pubblica, un segreto, un errore e il loro risultato`,
  );
  scene.board([600, 210]);
  const block = (x, columns, colour, name) => {
    const boxes = Array.from({ length: 3 * columns }, (_, i) =>
      scene.box([x + 44 * (i % columns), 24 + 44 * Math.floor(i / columns), 0], [38, 38, 14], colour),
    );
    const label = scene.engrave([x + 22 * columns - 3, 178, 0], name, { size: 24, name: colour });
    return share => [...boxes, label].forEach(part => part.fade(share));
  };
  const A = block(24, 3, 'blue', 'A');
  const s = block(216, 1, 'amber', 's');
  scene.engrave([296, 84, 0], '+', { size: 30, name: 'bright' });
  const e = block(332, 1, 'red', 'e');
  scene.engrave([412, 84, 0], '=', { size: 30, name: 'bright' });
  const b = block(452, 1, 'green', 'b');
  const steps = [
    it`La matrice A è pubblica e casuale. Nella versione ML-KEM-768 ha tre righe e tre colonne, e ogni casella è un polinomio con 256 coefficienti modulo 3329.`,
    it`Il segreto s e l’errore e contengono coefficienti molto piccoli, e restano nascosti.`,
    it`Il risultato b si pubblica insieme ad A. Ricavarne s è un problema di equazioni con errori, con una struttura che permette di abbreviare le chiavi.`,
  ];
  function show(k, t) {
    A(k ? 1 : t);
    for (const part of [s, e]) part(k > 1 ? 0.45 : k ? t : 0);
    b(k === 2 ? t : 0);
  }
  scene.room([24, 24, 40]);
  return { scene, steps, show };
}
