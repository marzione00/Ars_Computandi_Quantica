// Linear algebra on bits: the elimination, a subspace of the cube with the orthogonal one, the words of a code.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { arrived } from '../transition/plot.mjs';

/** The elimination on the first «width» columns: the matrix before the start and after each of the chosen
 *  coefficients, with their places. The rows are never exchanged. */
export function eliminated(matrix, width) {
  const stages = [{ matrix, chosen: [] }];
  for (let column = 0; column < width; column++) {
    const { matrix: now, chosen } = stages.at(-1);
    const row = now.findIndex((line, i) => line[column] && !chosen.some(([used]) => used === i));
    if (row < 0) continue;
    stages.push({
      matrix: now.map((line, i) =>
        i !== row && line[column] ? line.map((bit, j) => bit ^ now[row][j]) : line,
      ),
      chosen: [...chosen, [row, column]],
    });
  }
  return stages;
}
export const SYSTEM = [
  [1, 1, 0, 1, 1],
  [1, 0, 1, 1, 0],
  [0, 1, 1, 1, 0],
  [1, 0, 1, 0, 1],
];
export function elimination() {
  const scene = new Scene(it`Un sistema di quattro equazioni sui bit durante l’eliminazione`);
  const [GAP, SIDE, TALL] = [64, 46, 40];
  scene.board([5 * GAP + 50, 4 * GAP + 44]);
  const left = j => 24 + j * GAP + (j === 4 ? 22 : 0);
  const parts = SYSTEM.map((line, i) =>
    line.map((_, j) => scene.column([left(j), 20 + i * GAP, 0], [SIDE, SIDE])),
  );
  ['1', '2', '3', '4', 'b'].forEach((name, j) =>
    scene.engrave([left(j) + SIDE / 2, 4 * GAP + 26, 0], name, { size: 18, name: 'quiet' }),
  );
  scene.room([24, 20, TALL + 10]);
  const stages = eliminated(SYSTEM, 4);
  const steps = [
    it`Le colonne alte sono i coefficienti uguali a 1. La prima incognita compare in tre equazioni.`,
    it`La prima equazione viene sommata alla seconda e alla quarta, e la prima incognita vi scompare. La terza e la quarta sono ora uguali.`,
    it`La seconda equazione viene sommata alle altre tre. Nella terza e nella quarta rimane una sola incognita.`,
    it`La terza equazione viene sommata alla prima e alla quarta, che si annulla. Restano x₁ + x₃ = 1, x₂ + x₃ = 1 e x₄ = 1.`,
  ];
  function show(k, t) {
    const [was, is] = [stages[Math.max(0, k - 1)], stages[k]];
    parts.forEach((line, i) =>
      line.forEach((part, j) => {
        const value = mix(was.matrix[i][j], is.matrix[i][j], t);
        const picked = is.chosen.some(([row, column]) => row === i && column === j);
        part.grow(value * TALL).colour(value < 0.02 ? '' : picked ? 'amber' : 'blue');
      }),
    );
  }
  return { scene, steps, show };
}

/** The remainder of the number of places where both strings have a 1. */
export const parity = (x, y) => [...(x & y).toString(2)].reduce((sum, bit) => sum ^ Number(bit), 0);
/** The strings of n bits orthogonal to all those of a list. */
export const orthogonal = (list, n) =>
  Array.from({ length: 2 ** n }, (_, y) => y).filter(y => list.every(x => !parity(x, y)));

const SIZES = [190, 80, 130];
/** A cube with the eight strings: the three measures differ, so that no corner hides another one. */
function cube(scene, lines = () => []) {
  const at = x => [2, 1, 0].map((shift, i) => ((x >> shift) & 1) * SIZES[i]);
  for (let x = 0; x < 8; x++)
    for (const bit of [1, 2, 4]) if (!(x & bit)) scene.wire([at(x), at(x | bit)], 'track');
  const extra = lines(at); // drawn before the balls, which cover their ends
  const balls = Array.from({ length: 8 }, (_, x) => scene.ball(at(x), 13));
  for (let x = 0; x < 8; x++) {
    const [a, b, c] = at(x);
    scene.text([a, b, c + 26], x.toString(2).padStart(3, '0'));
  }
  scene.room([0, 0, SIZES[2] + 50], [SIZES[0], SIZES[1], -30], [SIZES[0] + 20, 0, 0], [0, SIZES[1] + 20, 0]);
  return { balls, extra };
}
export function subspaces() {
  const scene = new Scene(
    it`Le stringhe di tre bit ai vertici di un cubo, con un sottospazio e quello ortogonale`,
  );
  const { balls } = cube(scene);
  const cases = [
    { first: [0, 6], second: [] },
    { first: [0, 6], second: orthogonal([0, 6], 3) },
    { first: [0, 7], second: orthogonal([0, 7], 3) },
    { first: [0], second: orthogonal([0], 3) },
  ];
  const steps = [
    it`Le stringhe 000 e 110 formano un sottospazio di dimensione 1.`,
    it`Le stringhe ortogonali a 110 hanno le prime due cifre uguali: sono 000, 001, 110 e 111. Anche 110 vi appartiene.`,
    it`Il sottospazio formato da 000 e 111 ha per ortogonale quello delle stringhe con un numero pari di 1. In comune resta la sola stringa 000.`,
    it`Il sottospazio nullo è ortogonale a tutte le stringhe. In ogni caso il prodotto dei due numeri di elementi è 8.`,
  ];
  function show(k) {
    const { first, second } = cases[k];
    balls.forEach((ball, x) => {
      const [here, there] = [first.includes(x), second.includes(x)];
      ball.colour(here && there ? 'green' : here ? 'blue' : there ? 'amber' : '');
    });
  }
  return { scene, steps, show };
}
export function neighbours() {
  const scene = new Scene(it`Il codice a ripetizione di tre bit sul cubo delle stringhe`);
  const { balls, extra: around } = cube(scene, at =>
    [0, 7].map((word, i) =>
      [1, 2, 4].map(bit => ({
        end: word ^ bit,
        wire: scene.wire([at(word), at(word ^ bit)], `curve ${i ? 'amber' : 'blue'}`),
      })),
    ),
  );
  const steps = [
    it`Le parole del codice sono 000 e 111, e distano tre bit.`,
    it`Alterando un bit di 000 si raggiungono 100, 010 e 001.`,
    it`Alterando un bit di 111 si raggiungono 011, 101 e 110. Gli otto vertici sono divisi in due gruppi di quattro, e un errore singolo si corregge tornando al centro del proprio gruppo.`,
  ];
  function show(k, t) {
    balls.forEach(ball => ball.colour(''));
    balls[0].colour('blue');
    balls[7].colour('amber');
    around.forEach((list, i) => {
      const share = arrived(i + 1, k, t);
      for (const { end, wire } of list) {
        wire.reveal(share).fade(share > 0 ? 1 : 0);
        if (share >= 1) balls[end].colour(i ? 'amber' : 'blue');
      }
    });
  }
  return { scene, steps, show };
}
