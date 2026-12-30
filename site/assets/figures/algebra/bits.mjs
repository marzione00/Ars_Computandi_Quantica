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
  const scene = new Scene(
    it`Eliminazione di Gauss nella matrice completa di un sistema di quattro equazioni sul campo di due elementi`,
  );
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
    it`I rilievi della figura corrispondono agli elementi della matrice completa che valgono 1. Nella prima colonna si trovano sulle righe 1, 2 e 4, perché la prima incognita compare in queste tre equazioni.`,
    it`Sommando modulo 2 la prima riga alla seconda e alla quarta si elimina da entrambe la prima incognita. Dopo l’operazione la quarta riga coincide con la terza.`,
    it`La seconda riga si somma alla prima, alla terza e alla quarta per eliminare la seconda incognita dalle rispettive equazioni. Nelle ultime due rimane soltanto x₄.`,
    it`Sommando la terza riga alla prima e alla quarta si ottengono x₁ + x₃ = 1, x₂ + x₃ = 1 e x₄ = 1. La quarta riga si annulla e x₃ rimane libera.`,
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
    it`Un sottospazio delle stringhe di tre bit e il suo complemento ortogonale ai vertici del cubo`,
  );
  const { balls } = cube(scene);
  const cases = [
    { first: [0, 6], second: [] },
    { first: [0, 6], second: orthogonal([0, 6], 3) },
    { first: [0, 7], second: orthogonal([0, 7], 3) },
    { first: [0], second: orthogonal([0], 3) },
  ];
  const steps = [
    it`Sul campo di due elementi i soli multipli di 110 sono 000 e 110. I due vertici evidenziati rappresentano il sottospazio di dimensione 1 generato da 110.`,
    it`Una stringa è ortogonale a 110 se e solo se le prime due cifre sono uguali. Fra le quattro stringhe che soddisfano la condizione figura 110, che risulta quindi ortogonale a sé stessa.`,
    it`Le stringhe con un numero pari di 1 formano il complemento ortogonale del sottospazio generato da 111. L’unico vertice che i due sottospazi hanno in comune è ora 000.`,
    it`Il complemento ortogonale del sottospazio nullo comprende tutti gli otto vertici. Come nei casi precedenti, moltiplicando le cardinalità dei due sottospazi si ottiene 8.`,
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
    it`I vertici opposti 000 e 111 rappresentano le due parole del codice. Poiché differiscono in tutte e tre le posizioni, la loro distanza di Hamming è 3.`,
    it`I tre spigoli che partono da 000 conducono alle stringhe 100, 010 e 001, ciascuna delle quali differisce da 000 in una sola posizione.`,
    it`Intorno a 111 si trovano i vertici 011, 101 e 110. Poiché i due gruppi di quattro vertici sono disgiunti, da ogni stringa ricevuta si risale a un’unica parola del codice se si ammette al più un errore.`,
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
