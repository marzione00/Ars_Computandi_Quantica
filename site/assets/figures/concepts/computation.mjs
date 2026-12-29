// The classical foundations: the paths of a calculation, a reduction, the vote of a majority, a one-way function.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { row } from './parts.mjs';

// ---- Two steps, two paths for each of the two ends: the amplitudes are those of two gates H in succession.
const PATHS = [
  [0.5, 0.5],
  [0.5, -0.5],
];
/** What each kind of machine assigns to the two ends: whether they are reached, or with what probability. */
export const ends = {
  choice: PATHS.map(paths => Number(paths.some(a => a !== 0))),
  chance: PATHS.map(paths => paths.reduce((sum, a) => sum + a * a, 0)),
  quantum: PATHS.map(paths => paths.reduce((sum, a) => sum + a, 0) ** 2),
};
export function paths() {
  const scene = new Scene(it`Quattro cammini di un calcolo in due passi con esiti 0 e 1`);
  scene.board([470, 260]);
  const start = [50, 130];
  const middle = [
    [180, 60],
    [180, 200],
  ];
  const goals = [
    [330, 60],
    [330, 200],
  ];
  const wires = middle.flatMap(through => {
    scene.wire([start, through], 'track');
    return goals.map(goal => scene.wire([through, goal], 'curve'));
  });
  for (const [x, y] of [start, ...middle]) scene.disc([x, y, 0], 15, 8, 'blue');
  const columns = goals.map(([x, y], g) => {
    scene.engrave([x + 78, y, 0], String(g), { size: 26 });
    return scene.column([x - 22, y - 22, 0], [44, 44]);
  });
  const texts = goals.map(([x, y]) => scene.text([x, y, 32], ''));
  scene.room([330, 60, 150]);
  const kinds = ['choice', 'chance', 'quantum'];
  const steps = [
    it`Nel modello non deterministico un esito è possibile se almeno un cammino lo raggiunge. Qui due cammini conducono a 0 e due a 1.`,
    it`Nel modello probabilistico i quattro cammini sono equiprobabili. Sommando le probabilità dei due cammini che conducono allo stesso esito si ottiene il ${percent(ends.chance[0], 0)} per ciascun esito.`,
    it`Nel calcolo quantistico si sommano le ampiezze. Per l’esito 1 l’ampiezza negativa, in rosso, annulla quella positiva, per cui la misura dà 0 con certezza.`,
  ];
  function show(k, t) {
    wires.forEach((wire, i) => wire.colour(k === 2 && i === 3 ? 'red' : k === 2 ? 'blue' : ''));
    columns.forEach((column, g) => {
      const value = mix(k ? ends[kinds[k - 1]][g] : 0, ends[kinds[k]][g], t);
      column.grow(value * 110).colour(value > 0.01 ? (k ? 'blue' : 'green') : '');
      texts[g].write(k ? percent(value, 0) : it`sì`).shift([0, 0, value * 110]);
    });
  }
  return { scene, steps, show };
}

export function reduction() {
  const scene = new Scene(it`Riduzione di un problema di decisione A a un problema B`);
  scene.board([560, 170]);
  scene.wire(
    [
      [20, 85],
      [540, 85],
    ],
    'track',
  );
  scene.box([130, 45, 0], [90, 80, 34], 'blue');
  scene.box([320, 45, 0], [90, 80, 62], 'amber');
  scene.plate([175, 85, 34], [-40, -90], it`Traduttore`, 'blue');
  scene.plate([365, 85, 62], [70, -60], it`Solutore di B`, 'amber');
  const packet = scene.packet('teal');
  scene.room([60, 85, 60], [500, 85, 60]);
  const stops = [60, 270, 480];
  const tags = [it`istanza di A`, it`istanza di B`, it`risposta`];
  const steps = [
    it`Per decidere se un’istanza di A ammetta risposta affermativa si dispone di un algoritmo che risolve B.`,
    it`Il traduttore costruisce un’istanza di B che ammette risposta affermativa se e solo se la ammette l’istanza di A.`,
    it`La risposta del solutore di B vale anche per l’istanza di A. Se entrambe le operazioni richiedono tempo polinomiale, la loro composizione risolve A in tempo polinomiale.`,
  ];
  function show(k, t) {
    const at = mix(stops[Math.max(0, k - 1)], stops[k], t);
    packet.write(tags[t < 0.5 && k ? k - 1 : k]).place([at, 85, 12]);
  }
  return { scene, steps, show };
}

/** The probability that more than half of m independent trials are wrong, when each is with probability p. */
export function wrong(m, p) {
  let sum = 0;
  let ways = 1; // the binomial coefficient of m over k
  for (let k = 0; k <= m; k++) {
    if (2 * k > m) sum += ways * p ** k * (1 - p) ** (m - k);
    ways = (ways * (m - k)) / (k + 1);
  }
  return sum;
}
const TRIALS = [1, 3, 5, 11, 21, 41];
export function majority() {
  const scene = new Scene(it`Probabilità di errore del voto a maggioranza in prove indipendenti`);
  const { set } = row(scene, TRIALS.map(String));
  const errors = TRIALS.map(m => wrong(m, 1 / 3));
  const shown = [1, 2, TRIALS.length];
  const steps = [
    it`In una singola prova l’algoritmo dà una risposta errata con probabilità 1/3, pari a circa il ${percent(errors[0])}.`,
    it`Su tre prove indipendenti la maggioranza sbaglia se almeno due risposte sono errate. La probabilità di errore scende così al ${percent(errors[1])}.`,
    it`Su 41 prove occorrono almeno 21 risposte errate perché la maggioranza sbagli. La probabilità di questo evento è circa l’${percent(errors.at(-1))} e decresce esponenzialmente al crescere del numero di prove.`,
  ];
  function show(k, t) {
    errors.forEach((error, i) => {
      const share = i < (k ? shown[k - 1] : 0) ? 1 : i < shown[k] ? t : 0;
      set(i, share * error * 3, share ? percent(error, 0) : '', 'red');
    });
  }
  return { scene, steps, show };
}

/** The powers of 3 modulo 17: every remainder appears once, in an order without a visible rule. */
export const powers = Array.from({ length: 16 }, (_, i) => 3 ** (i + 1) % 17);
export function oneWay() {
  const scene = new Scene(it`I resti delle potenze di 3 modulo 17, un esponente dopo l’altro`);
  const { set } = row(
    scene,
    powers.map((_, i) => String(i + 1)),
    { gap: 33, side: 22, size: 13, depth: 100, tall: 120 },
  );
  const chosen = 11;
  const value = powers[chosen - 1];
  const steps = [
    it`L’altezza di ogni colonna è il resto di 3ˣ nella divisione per 17. I resti compaiono tutti una volta, senza un ordine riconoscibile.`,
    it`Nel verso diretto il calcolo è rapido: per x = ${chosen} bastano poche moltiplicazioni e si trova ${value}.`,
    it`Nel verso opposto, dato ${value}, si chiede l’esponente. Qui si esaminano le potenze una dopo l’altra; con numeri di centinaia di cifre nessun procedimento classico conosciuto è efficiente.`,
  ];
  function show(k, t) {
    powers.forEach((power, i) => {
      const found = i === chosen - 1;
      const tried = k === 2 && i < chosen * t;
      const colour = found && (k === 1 || (k === 2 && t === 1)) ? 'green' : tried ? 'amber' : 'blue';
      set(i, ((k ? 1 : t) * power) / 17, found && k ? number(power, 0) : '', colour);
    });
  }
  return { scene, steps, show };
}
