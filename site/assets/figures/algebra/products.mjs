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
  const scene = new Scene(it`Matrici di due operatori e struttura a blocchi del loro prodotto tensoriale`);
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
    it`Il prodotto tensoriale delle due identità sui singoli qubit è la matrice identità di ordine quattro, con 1 sulla diagonale e 0 in tutte le altre posizioni.`,
    it`Con la porta H sul primo qubit e l’identità sul secondo, ciascun blocco è la matrice identità moltiplicata per l’elemento corrispondente di H, circa 0,71 o −0,71.`,
    it`Se la rotazione agisce soltanto sul secondo qubit, la sua matrice occupa i due blocchi diagonali e i due blocchi fuori diagonale sono nulli.`,
    it`Quando agiscono entrambe le porte, ogni blocco si ottiene moltiplicando la matrice di rotazione per il corrispondente elemento di H. L’unico coefficiente negativo cambia il segno di tutti gli elementi del blocco in basso a destra.`,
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
    it`Nelle basi iniziali le ampiezze di 00, 01 e 10 valgono ciascuna circa ${number(THIRD, 2)}, mentre quella di 11 è nulla.`,
    it`Dopo una rotazione di 15,9° di entrambe le basi, le due ampiezze fuori diagonale scendono a circa ${half[1]} e quella in alto a sinistra sale a circa ${half[0]}.`,
    it`A 31,7° si annullano le ampiezze fuori diagonale e rimangono soltanto i due elementi diagonali, pari a circa ${full[0]} e ${full[3]}. I loro valori assoluti danno i coefficienti di Schmidt.`,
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
    it`Per uno stato prodotto il rango di Schmidt vale 1 in corrispondenza di ogni taglio, per cui bastano ${costs[0]} ampiezze per descrivere gli otto qubit, due per ciascuno.`,
    it`Nella sovrapposizione delle stringhe 00000000 e 11111111 il rango di Schmidt vale 2 per ogni taglio. Le matrici degli otto qubit contengono complessivamente ${costs[1]} elementi.`,
    it`Con i ranghi indicati il totale sale a ${costs[2]} elementi. Ciascuno dei quattro qubit centrali si trova fra due tagli di rango 4 e richiede due matrici di ordine quattro, ossia 32 dei 128 elementi riservati a questi qubit.`,
    it`Per uno stato generico il rango raddoppia a ogni taglio procedendo da ciascuna estremità fino al centro, dove raggiunge 16. In questo caso le matrici contengono ${costs[3]} elementi, più delle 256 ampiezze dello stato.`,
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
