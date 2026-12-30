// Density matrices: the coherences that vanish, the chords through a point of the ball, the partial trace.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { globe } from '../concepts/globe.mjs';
import { gauge } from '../concepts/parts.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { arrived, between } from '../transition/plot.mjs';
import { table } from './products.mjs';

export function coherences() {
  const scene = new Scene(
    it`Matrice densità di un qubit e probabilità dell’esito + al diminuire delle coerenze`,
  );
  scene.board([460, 210]);
  const cells = table(scene, [40, 34], 2, { side: 58, gap: 74, tall: 180 });
  const texts = [0, 1, 2, 3].map(i => scene.text([69 + 74 * (i % 2), 63 + 74 * (i >> 1), 0], ''));
  const plus = gauge(scene, [330, 60], it`probabilità di +`, { side: 58, tall: 120 });
  const kept = [1, 0.5, 0];
  const steps = [
    it`Per lo stato + tutti e quattro gli elementi della matrice densità valgono 1/2. Una misura nella base degli stati + e − dà quindi l’esito + con certezza.`,
    it`Quando gli elementi fuori diagonale si riducono a 1/4, la probabilità di ottenere + scende al ${percent(0.75)}. Le probabilità di 0 e 1, date dagli elementi diagonali, restano entrambe pari a 1/2.`,
    it`Quando le coerenze si annullano, la matrice descrive una miscela in parti uguali degli stati 0 e 1. La probabilità di ottenere + scende al ${percent(0.5)} perché in questa miscela i due esiti sono equiprobabili in ogni base ortonormale.`,
  ];
  function show(k, t) {
    const share = between(kept, k, t);
    const now = [
      [0.5, share / 2],
      [share / 2, 0.5],
    ];
    cells.set(now, now, 1);
    texts.forEach((text, i) => {
      const value = now[i >> 1][i % 2];
      text.write(number(value, 2)).shift([0, 0, value * 180 + 38]);
    });
    plus((1 + share) / 2, percent((1 + share) / 2));
  }
  return { scene, steps, show };
}

/** The point of the ball that the figure shows. */
export const INSIDE = [0.4, 0, 0.3];
/** The two ends of the chord through a point along a direction of length 1, with their weights in the mixture. */
export function chord(point, direction) {
  const along = point.reduce((sum, value, i) => sum + value * direction[i], 0);
  const half = Math.sqrt(along ** 2 + 1 - Math.hypot(...point) ** 2);
  const ends = [half - along, -half - along].map(d => point.map((value, i) => value + d * direction[i]));
  return { ends, weights: [(half + along) / (2 * half), (half - along) / (2 * half)] };
}
const CHORDS = [
  { direction: [0.8, 0, 0.6], colour: 'amber' },
  { direction: [-0.6, 0, 0.8], colour: 'teal' },
  { direction: [0, 0, 1], colour: 'green' },
];
export function ball() {
  const scene = new Scene(
    it`Tre preparazioni di uno stesso stato misto rappresentate da corde della sfera di Bloch`,
  );
  const { at, hand } = globe(scene);
  const chords = CHORDS.map(({ direction, colour }) => {
    const { ends, weights } = chord(INSIDE, direction);
    const line = scene.wire(ends.map(at), `curve ${colour}`);
    const balls = ends.map((end, i) => scene.ball(at(end), 5 + 9 * weights[i], colour));
    return { fade: share => [line, ...balls].forEach(part => part.fade(share)), weights };
  });
  hand('blue').aim(INSIDE);
  const told = chords.map(({ weights }) => weights.map(value => percent(value, 1)));
  const steps = [
    it`La lunghezza del vettore di Bloch è 1/2, per cui il suo estremo si trova all’interno della sfera e rappresenta uno stato misto.`,
    it`Gli estremi del diametro parallelo al vettore rappresentano i due autostati della matrice densità. Nella miscela i loro pesi sono rispettivamente il ${told[0][0]} e il ${told[0][1]}.`,
    it`La corda perpendicolare al vettore di Bloch ha il punto medio nell’estremo del vettore. Mescolando in parti uguali i due stati rappresentati dagli estremi della corda si ottiene quindi la stessa matrice densità.`,
    it`Sulla corda verticale i pesi sono il ${told[2][0]} e il ${told[2][1]}. Le tre preparazioni danno la stessa matrice densità e quindi le stesse probabilità per ogni misura sul qubit.`,
  ];
  function show(k, t) {
    chords.forEach((one, i) => one.fade(arrived(i + 1, k, t)));
  }
  return { scene, steps, show };
}

/** The density matrix of the first of two qubits, from that of both. */
export const reduced = rho => [0, 1].map(i => [0, 1].map(j => rho[2 * i][2 * j] + rho[2 * i + 1][2 * j + 1]));
export const WHOLE = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => (i < 3 && j < 3 ? 1 / 3 : 0)));
export function trace() {
  const scene = new Scene(
    it`Costruzione della matrice densità del primo qubit mediante la traccia parziale sul secondo`,
  );
  scene.board([480, 240]);
  const whole = table(scene, [30, 26], 4, { split: 18, tall: 150 });
  const part = table(scene, [330, 60], 2, { side: 52, gap: 66, tall: 150 });
  const texts = [0, 1, 2, 3].map(i => scene.text([356 + 66 * (i % 2), 86 + 66 * (i >> 1), 0], ''));
  const small = reduced(WHOLE);
  const none = [
    [0, 0],
    [0, 0],
  ];
  const fractions = ['2/3', '1/3', '1/3', '1/3'];
  const steps = [
    it`Nello stato considerato solo le ampiezze di 00, 01 e 10 sono diverse da zero e hanno tutte lo stesso valore. Dai loro prodotti si ottengono i nove elementi non nulli della matrice densità, ciascuno pari a 1/3.`,
    it`La posizione del blocco fissa gli indici di riga e di colonna del primo qubit. Per eseguire la traccia parziale si sommano gli elementi della diagonale interna al blocco, dove i due indici del secondo qubit coincidono.`,
    it`Le tracce dei blocchi danno 2/3 in alto a sinistra e 1/3 nelle altre tre posizioni della matrice ridotta. In uno stato puro con la stessa diagonale il modulo delle coerenze sarebbe circa ${number(Math.SQRT2 / 3, 2)}.`,
  ];
  function show(k, t) {
    whole.set(WHOLE, WHOLE, 1);
    const pale = arrived(1, k, t);
    whole.parts.forEach((column, i) => column.fade((i % 4) % 2 === (i >> 2) % 2 ? 1 : mix(1, 0.18, pale)));
    const here = arrived(2, k, t);
    part.set(none, small, here);
    texts.forEach((text, i) =>
      text
        .write(fractions[i])
        .shift([0, 0, small[i >> 1][i % 2] * 150 * here + 36])
        .fade(here),
    );
  }
  return { scene, steps, show };
}
