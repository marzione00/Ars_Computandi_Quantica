// Groups: the powers of a remainder on a circle, the remainders by two divisors, a subgroup and its characters.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle, mix } from '../engine/space.mjs';
import { arrived } from '../transition/plot.mjs';

export const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** The remainders that have an inverse. */
export const units = n => Array.from({ length: n }, (_, a) => a).filter(a => gcd(a, n) === 1);
/** The cycle of a start under the multiplication by a: for the start 1, the powers of a. */
export function orbit(a, n, start = 1) {
  const list = [start];
  for (let x = (start * a) % n; x !== start; x = (x * a) % n) list.push(x);
  return list;
}
/** All the cycles of the invertible remainders: the cosets of the powers of a. */
export function cosets(a, n) {
  const left = new Set(units(n));
  const list = [];
  while (left.size) {
    const cycle = orbit(a, n, Math.min(...left));
    cycle.forEach(x => left.delete(x));
    list.push(cycle);
  }
  return list;
}

const N = 21;
export function cycles() {
  const scene = new Scene(it`I resti modulo 21 su una circonferenza e i cicli della moltiplicazione per 2`);
  scene.board([320, 320]);
  const at = (x, r = 116) => {
    const angle = (2 * Math.PI * x) / N - Math.PI / 2;
    return [160 + r * Math.cos(angle), 160 + r * Math.sin(angle), 0];
  };
  scene.wire(circle([160, 160, 0], 116), 'track');
  const [powers, others] = [orbit(2, N), orbit(2, N, 5)];
  const chords = [powers, others].map((list, i) =>
    list.map((x, j) => scene.wire([at(x), at(list[(j + 1) % list.length])], `curve ${i ? 'amber' : 'blue'}`)),
  );
  const invertible = new Set(units(N));
  const balls = Array.from({ length: N }, (_, x) => {
    scene.engrave(at(x, 142), String(x), { size: 17, name: invertible.has(x) ? '' : 'quiet' });
    return scene.ball(at(x), invertible.has(x) ? 8 : 4);
  });
  const steps = [
    it`I dodici punti di diametro maggiore rappresentano le classi dei numeri primi con 21. Sono precisamente le classi che ammettono inverso rispetto alla moltiplicazione.`,
    it`Le prime tre frecce a partire da 1 conducono nell’ordine a 2, 4 e 8. Ogni freccia rappresenta la stessa moltiplicazione per 2.`,
    it`Con le tre frecce successive si passa per 16 e 11 e si ritorna a 1. La lunghezza del ciclo coincide con l’ordine di 2 nel gruppo, pari a 6.`,
    it`Il ciclo che contiene 5 comprende i sei elementi rimasti. I dodici elementi del gruppo si ripartiscono così in due cicli disgiunti della stessa lunghezza.`,
  ];
  /** When the j-th place of a cycle is reached, as a moment and a share of it. */
  const reached = (k, t, moment, from, count) => j => {
    const share = arrived(moment, k, t) * count;
    return Math.min(1, Math.max(0, share - (j - from)));
  };
  function show(k, t) {
    const early = reached(k, t, 1, 0, 3);
    const late = reached(k, t, 2, 3, 3);
    const second = reached(k, t, 3, 0, 6);
    chords[0].forEach((chord, j) => {
      const share = j < 3 ? early(j) : late(j);
      chord.reveal(share).fade(share > 0 ? 1 : 0);
    });
    chords[1].forEach((chord, j) => chord.reveal(second(j)).fade(second(j) > 0 ? 1 : 0));
    powers.forEach((x, j) => {
      const share = j === 0 ? arrived(1, k, t) : j <= 3 ? early(j - 1) : late(j - 1);
      balls[x].colour(share >= 1 || (j === 0 && k > 0) ? 'blue' : '');
    });
    others.forEach((x, j) => balls[x].colour((j === 0 ? k === 3 : second(j - 1) >= 1) ? 'amber' : ''));
  }
  return { scene, steps, show };
}

/** The square roots of 1. */
export const roots = n => units(n).filter(x => (x * x) % n === 1);
export function square() {
  const scene = new Scene(it`I resti modulo 21 in una tabella di tre righe e sette colonne`);
  const [GAP, SIDE] = [62, 48];
  scene.board([7 * GAP + 24, 3 * GAP + 54]);
  const place = x => [20 + (x % 7) * GAP, 20 + (x % 3) * GAP];
  for (let j = 0; j < 7; j++)
    scene.engrave([44 + j * GAP, 3 * GAP + 36, 0], String(j), { size: 18, name: 'quiet' });
  const marked = new Set(roots(N));
  const parts = Array.from({ length: N }, (_, x) => ({ x, order: (x % 3) * 7 + (x % 7) }))
    .sort((a, b) => a.order - b.order)
    .map(({ x }) => {
      const [left, top] = place(x);
      return { x, part: scene.column([left, top, 0], [SIDE, SIDE]) };
    });
  const texts = parts.map(({ x }) => {
    const [left, top] = place(x);
    return scene.text([left + SIDE / 2, top + SIDE / 2, 0], String(x));
  });
  scene.room([20, 20, 80]);
  const limits = [3, 7, N, N];
  const steps = [
    it`La riga indica il resto modulo 3 e la colonna il resto modulo 7. Per 0, 1 e 2 i due resti coincidono e le caselle occupate si dispongono in diagonale.`,
    it`A 3 il resto modulo 3 torna a zero. Fino a 6 la colonna avanza di un posto a ogni passo, mentre le righe si ripetono ogni tre passi.`,
    it`A 7 si torna alla prima colonna. Quando si arriva a 20, ciascuna delle 21 coppie di resti individua una sola casella occupata.`,
    it`Le quattro caselle color ambra corrispondono ai resti 1 e −1 su ciascun asse. I numeri che vi compaiono, 1, 8, 13 e 20, hanno quadrato congruo a 1 modulo 21.`,
  ];
  function show(k, t) {
    const seen = mix(k ? limits[k - 1] : 0, limits[k], t);
    parts.forEach(({ x, part }, i) => {
      const here = Math.min(1, Math.max(0, seen - x));
      const raised = marked.has(x) ? arrived(3, k, t) : 0;
      const height = here * (14 + 40 * raised);
      part.grow(height).colour(here < 0.01 ? '' : raised > 0.02 ? 'amber' : 'blue');
      texts[i].shift([0, 0, height + 26]).fade(here);
    });
  }
  return { scene, steps, show };
}

/** The probabilities of the characters when the elements of a list are superposed in the group of n remainders. */
export const characters = (list, n) =>
  Array.from({ length: n }, (_, k) => {
    const angles = list.map(x => (2 * Math.PI * k * x) / n);
    const [re, im] = [Math.cos, Math.sin].map(f => angles.reduce((sum, angle) => sum + f(angle), 0));
    return (re * re + im * im) / (n * list.length);
  });
const LISTS = [[0, 4], [1, 5], [1, 3, 5, 7], [3]];
export function dual() {
  const scene = new Scene(
    it`Probabilità di misura nella base dei caratteri per diverse sovrapposizioni nel gruppo dei resti modulo 8`,
  );
  const [GAP, SIDE, TALL] = [54, 36, 130];
  scene.board([8 * GAP + 24, 230]);
  const rows = [22, 126].map(y => {
    const parts = Array.from({ length: 8 }, (_, i) => scene.column([22 + i * GAP, y, 0], [SIDE, SIDE]));
    for (let i = 0; i < 8; i++)
      scene.engrave([40 + i * GAP, y + SIDE + 20, 0], String(i), { size: 16, name: 'quiet' });
    return parts;
  });
  scene.room([22, 22, TALL]);
  const before = LISTS.map(list => rows[0].map((_, i) => (list.includes(i) ? 1 / list.length : 0)));
  const after = LISTS.map(list => characters(list, 8));
  const steps = [
    it`La fila posteriore rappresenta la sovrapposizione uniforme degli elementi 0 e 4. Nella base dei caratteri si ottengono gli indici 0, 2, 4 e 6, ciascuno con probabilità del ${percent(0.25)}.`,
    it`Traslando di una posizione il sottogruppo si ottiene la classe laterale formata da 1 e 5. Nella fila anteriore le quattro probabilità rimangono invariate.`,
    it`I quattro resti dispari formano una classe laterale del sottogruppo dei resti pari. Nella base dei caratteri i soli esiti possibili sono 0 e 4, ciascuno con probabilità del ${percent(0.5)}.`,
    it`Se lo stato iniziale corrisponde a un solo elemento, ciascun carattere ha probabilità del ${percent(0.125)}. Nei quattro esempi il prodotto fra la cardinalità del sottogruppo e il numero degli esiti possibili vale ${number(8, 0)}.`,
  ];
  function show(k, t) {
    const last = Math.max(0, k - 1);
    [before, after].forEach((lists, side) =>
      rows[side].forEach((part, i) => {
        const value = mix(lists[last][i], lists[k][i], t);
        part.grow(value * TALL).colour(value < 0.004 ? '' : side ? 'amber' : 'blue');
      }),
    );
  }
  return { scene, steps, show };
}
