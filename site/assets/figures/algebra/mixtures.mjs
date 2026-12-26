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
    it`La matrice densità di un qubit e la probabilità dell’esito + quando le coerenze si riducono`,
  );
  scene.board([460, 210]);
  const cells = table(scene, [40, 34], 2, { side: 58, gap: 74, tall: 180 });
  const texts = [0, 1, 2, 3].map(i => scene.text([69 + 74 * (i % 2), 63 + 74 * (i >> 1), 0], ''));
  const plus = gauge(scene, [330, 60], it`probabilità di +`, { side: 58, tall: 120 });
  const kept = [1, 0.5, 0];
  const steps = [
    it`Lo stato è la sovrapposizione +. Le quattro colonne valgono 1/2, e una lettura nella base di + e − dà + con certezza.`,
    it`Metà dei qubit ha perso la fase. Le coerenze scendono a 1/4, le probabilità sulla diagonale restano invariate, e l’esito + ha probabilità ${percent(0.75)}.`,
    it`Le coerenze sono nulle: è la miscela di 0 e 1 in parti uguali. L’esito + ha probabilità ${percent(0.5)}, e nessuna base dà un risultato prevedibile.`,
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
  const scene = new Scene(it`Un punto all’interno di una sfera e tre corde che lo attraversano`);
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
    it`La freccia ha lunghezza 1/2 e termina all’interno della sfera: lo stato è misto.`,
    it`Il prolungamento della freccia incontra la superficie nei due autovettori della matrice densità, che compaiono nella miscela con pesi ${told[0][0]} e ${told[0][1]}.`,
    it`La corda perpendicolare alla freccia dà una seconda preparazione dello stesso stato, con due stati di uguale frequenza.`,
    it`La corda verticale ne dà una terza, con pesi ${told[2][0]} e ${told[2][1]}. Nessuna misura distingue le tre.`,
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
  const scene = new Scene(it`La matrice densità di due qubit divisa in blocchi e quella ridotta del primo`);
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
    it`Lo stato contiene 00, 01 e 10 con ampiezze uguali. Nove elementi della matrice valgono 1/3, gli altri sono nulli.`,
    it`La matrice si divide in quattro blocchi, uno per ogni coppia di valori del primo qubit. Di ciascuno contano i due elementi sulla diagonale, nei quali il secondo qubit ha lo stesso valore.`,
    it`La somma dei due elementi di ogni blocco è un elemento della matrice ridotta: 2/3 per il primo, 1/3 per gli altri. Le coerenze sono minori di quelle di uno stato puro con le stesse probabilità, che sarebbero ${number(Math.SQRT2 / 3, 2)}.`,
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
