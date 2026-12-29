// Composite systems: the matrix of a product of operators, the two bases of Schmidt, a row of qubits with its links.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { dial } from '../concepts/parts.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { between } from '../transition/plot.mjs';

const HALF = Math.SQRT1_2;
/** The product of two matrices, each a list of rows. */
export const times = (a, b) =>
  a.map(row => b[0].map((_, j) => row.reduce((sum, value, k) => sum + value * b[k][j], 0)));
/** The tensor product: every element of the first multiplies the whole of the second. */
export const tensor = (a, b) => a.flatMap(row => b.map(other => row.flatMap(x => other.map(y => x * y))));

/** A matrix as columns on the board: set(before, now, t). The heights are absolute values, amber is negative. */
export function table(scene, [x0, y0], n, { side = 36, gap = 44, split = 0, tall = 110 } = {}) {
  const place = i => i * gap + (split && i >= n / 2 ? split : 0);
  const parts = Array.from({ length: n * n }, (_, i) =>
    scene.column([x0 + place(i % n), y0 + place(Math.floor(i / n)), 0], [side, side]),
  );
  scene.room([x0, y0, tall]);
  const set = (before, now, t) =>
    parts.forEach((part, i) => {
      const pick = matrix => matrix?.[Math.floor(i / n)][i % n] ?? 0;
      const value = mix(pick(before), pick(now), t);
      part.grow(Math.abs(value) * tall).colour(Math.abs(value) < 0.004 ? '' : value < 0 ? 'amber' : 'blue');
    });
  return { parts, set, end: place(n - 1) + side };
}

const ONE = [
  [1, 0],
  [0, 1],
];
const FIRST = [
  [HALF, HALF],
  [HALF, -HALF],
];
const SECOND = [
  [0.8, -0.6],
  [0.6, 0.8],
];
export function blocks() {
  const scene = new Scene(it`Le matrici di due operatori e quella del loro prodotto tensoriale, a blocchi`);
  scene.board([480, 300]);
  const [a, b] = [30, 170].map(y => table(scene, [30, y], 2, { tall: 56 }));
  const whole = table(scene, [230, 50], 4, { gap: 48, split: 14, tall: 72 });
  scene.engrave([136, 74, 0], 'A', { size: 24 });
  scene.engrave([136, 214, 0], 'B', { size: 24 });
  scene.engrave([332, 284, 0], 'A ⊗ B', { size: 24 });
  const pairs = [
    [ONE, ONE],
    [FIRST, ONE],
    [ONE, SECOND],
    [FIRST, SECOND],
  ];
  const wholes = pairs.map(pair => tensor(...pair));
  const steps = [
    it`Se su ciascun qubit agisce l’identità, il prodotto tensoriale è l’identità di ordine quattro. Solo i quattro elementi diagonali valgono 1.`,
    it`Con la porta H sul primo qubit e l’identità sul secondo, ciascun blocco è la matrice identità moltiplicata per l’elemento corrispondente di H, circa 0,71 o −0,71.`,
    it`Se si ruota soltanto il secondo qubit, la matrice di rotazione compare nei due blocchi diagonali. Gli altri due blocchi sono nulli.`,
    it`Quando agiscono entrambe le porte, ogni blocco è la matrice di rotazione moltiplicata per un elemento di H. Il segno negativo in basso a destra inverte i segni dell’intero blocco.`,
  ];
  function show(k, t) {
    const last = Math.max(0, k - 1);
    a.set(pairs[last][0], pairs[k][0], t);
    b.set(pairs[last][1], pairs[k][1], t);
    whole.set(wholes[last], wholes[k], t);
  }
  return { scene, steps, show };
}

const THIRD = 1 / Math.sqrt(3);
/** The amplitudes of (|00⟩ + |01⟩ + |10⟩)/√3 as a table. */
export const THREE = [
  [THIRD, THIRD],
  [THIRD, 0],
];
/** The angle of the first vector of Schmidt for that state. */
export const BEST = Math.atan(2) / 2;
/** The same table when both bases have turned by an angle. */
export function seen(matrix, angle) {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const turn = [
    [c, s],
    [-s, c],
  ];
  const back = [
    [c, -s],
    [s, c],
  ];
  return times(times(turn, matrix), back);
}
export function schmidt() {
  const scene = new Scene(
    it`Ampiezze di uno stato di due qubit al variare delle basi locali fino alle basi di Schmidt`,
  );
  scene.board([500, 230]);
  const { arrow } = dial(scene, [120, 115], 82);
  const [first, second] = ['blue', 'teal'].map(arrow);
  const cells = table(scene, [280, 40], 2, { side: 62, gap: 78, tall: 130 });
  const texts = [0, 1, 2, 3].map(i => scene.text([311 + 78 * (i % 2), 71 + 78 * (i >> 1), 0], ''));
  const angles = [0, BEST / 2, BEST];
  const lists = angles.map(angle => seen(THREE, angle));
  const told = list => list.flat().map(value => number(value, 2));
  const [, half, full] = lists.map(told);
  const steps = [
    it`Nelle basi iniziali le ampiezze di 00, 01 e 10 valgono circa ${number(THIRD, 2)} ciascuna. L’ampiezza di 11 è nulla.`,
    it`Dopo una rotazione di 15,9° di entrambe le basi, le due ampiezze fuori diagonale scendono a circa ${half[1]} e quella in alto a sinistra sale a circa ${half[0]}.`,
    it`A 31,7° si annullano le ampiezze fuori diagonale. I due elementi diagonali valgono circa ${full[0]} e ${full[3]}. I loro valori assoluti sono i coefficienti di Schmidt.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    first.turn(angle);
    second.turn(angle + Math.PI / 2);
    const now = seen(THREE, angle);
    cells.set(now, now, 1);
    texts.forEach((text, i) => {
      const value = now[i >> 1][i % 2];
      text.write(number(value, 2)).shift([0, 0, Math.abs(value) * 130 + 40]);
    });
  }
  return { scene, steps, show };
}

/** How many numbers hold a state of qubits in a row, given the rank of Schmidt of every cut. */
export const cost = ranks =>
  [...ranks, 1].reduce((sum, right, i) => sum + 2 * (i ? ranks[i - 1] : 1) * right, 0);
export const ROWS = [
  [1, 1, 1, 1, 1, 1, 1],
  [2, 2, 2, 2, 2, 2, 2],
  [2, 4, 4, 4, 4, 4, 2],
  [2, 4, 8, 16, 8, 4, 2],
];
export function chain() {
  const scene = new Scene(
    it`Ranghi di Schmidt per i sette tagli fra qubit consecutivi di un registro di otto qubit`,
  );
  const GAP = 72;
  scene.board([8 * GAP, 100]);
  const links = ROWS[0].map((_, i) => scene.column([(i + 0.76) * GAP, 32, 0], [36, 36]));
  for (let i = 0; i < 8; i++) scene.ball([(i + 0.5) * GAP, 50, 8], 13, 'amber');
  const texts = ROWS[0].map((_, i) => scene.text([(i + 1) * GAP, 50, 0], ''));
  const tall = rank => 28 * Math.log2(rank);
  scene.room([4 * GAP, 50, tall(16) + 50]);
  const costs = ROWS.map(ranks => number(cost(ranks), 0));
  const steps = [
    it`In uno stato prodotto il rango di Schmidt è 1 per ogni taglio. Per gli otto qubit bastano quindi ${costs[0]} ampiezze, due per qubit.`,
    it`Per la sovrapposizione delle due stringhe di tutti 0 e di tutti 1, ciascun taglio ha rango 2. Le matrici associate agli otto qubit contengono in totale ${costs[1]} elementi.`,
    it`Con i ranghi indicati, il numero di elementi sale a ${costs[2]}. Un qubit inserito fra due tagli di rango 4 richiede due matrici di ordine quattro, ossia altri 32 elementi.`,
    it`Per uno stato generico il rango raddoppia a ogni taglio fino a raggiungere 16 al centro. La rappresentazione matriciale richiede allora ${costs[3]} elementi, più delle 256 ampiezze dello stato.`,
  ];
  function show(k, t) {
    links.forEach((link, i) => {
      const height = mix(tall(ROWS[Math.max(0, k - 1)][i]), tall(ROWS[k][i]), t);
      link.grow(height).colour(height > 0.5 ? 'blue' : '');
      texts[i].write(number(ROWS[k][i], 0)).shift([0, 0, height + 26]);
    });
  }
  return { scene, steps, show };
}

/** The decomposition of a real table of numbers: the vectors v of the columns, the images u·s of the rows, the values
 *  s in decreasing order. Pairs of columns are turned until all of them are perpendicular (Jacobi's method). */
export function decomposed(matrix) {
  const n = matrix[0].length;
  const columns = matrix[0].map((_, j) => matrix.map(row => row[j]));
  const turns = columns.map((_, j) => columns.map((_, i) => (i === j ? 1 : 0)));
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  for (let round = 0, moved = true; moved && round < 60; round++) {
    moved = false;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const [a, b, c] = [
          dot(columns[p], columns[p]),
          dot(columns[q], columns[q]),
          dot(columns[p], columns[q]),
        ];
        if (Math.abs(c) <= 1e-13 * Math.sqrt(a * b) + 1e-26) continue;
        moved = true;
        const angle = Math.atan2(2 * c, a - b) / 2;
        const [co, si] = [Math.cos(angle), Math.sin(angle)];
        for (const list of [columns, turns]) {
          const [x, y] = [list[p], list[q]];
          list[p] = x.map((value, i) => co * value + si * y[i]);
          list[q] = y.map((value, i) => co * value - si * x[i]);
        }
      }
  }
  return columns
    .map((image, j) => ({ value: Math.sqrt(dot(image, image)), image, vector: turns[j] }))
    .sort((a, b) => b.value - a.value);
}
/** The table made of the first terms only. */
export const rebuilt = (terms, count) =>
  terms[0].image.map((_, i) =>
    terms[0].vector.map((_, j) =>
      terms.slice(0, count).reduce((sum, { image, vector }) => sum + image[i] * vector[j], 0),
    ),
  );
