// Spaces of functions: a list of amplitudes that becomes a function, a spike that picks a value, an interval that is
// measured.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { arrived, wall } from '../transition/plot.mjs';

const sum = (law, from, to, parts = 400) => {
  let total = 0;
  for (let i = 0; i < parts; i++) total += law(from + ((i + 0.5) * (to - from)) / parts);
  return (total * (to - from)) / parts;
};
/** A state between 0 and 1: the first and the third of the standing waves, with the squares of the parts 0.8 and 0.2. */
export const wave = x =>
  Math.SQRT2 * (Math.sqrt(0.8) * Math.sin(Math.PI * x) - Math.sqrt(0.2) * Math.sin(3 * Math.PI * x));
const COUNTS = [8, 16, 64];
/** The probability of each of some equal intervals, divided by their width. */
export const bins = count =>
  Array.from({ length: count }, (_, i) => count * sum(x => wave(x) ** 2, i / count, (i + 1) / count, 40));
export function list() {
  const scene = new Scene(it`La densità di probabilità su 8, 16 e 64 intervalli`);
  const [wide, tall] = [448, 44];
  scene.board([wide + 48, 120]);
  const sets = COUNTS.map(count => {
    const width = wide / count;
    return bins(count).map((height, i) => {
      const part = scene.column([24 + i * width + width * 0.06, 34, 0], [width * 0.88, 40], 'blue');
      return part.grow(Math.max(1, height * tall));
    });
  });
  scene.room([24, 34, 150], [24 + wide, 34, 150]);
  scene.engrave([24 + wide / 2, 100, 0], it`posizione`, { size: 17, name: 'quiet' });
  const steps = [
    it`Agli otto stati di base di tre qubit si associano altrettanti intervalli. L’area di ciascuna colonna dà la probabilità di trovare la particella nell’intervallo corrispondente.`,
    it`Passando da 8 a 16 intervalli si dimezza la larghezza di ciascuna colonna. Il rapporto fra la probabilità e la nuova larghezza dà l’altezza della colonna, ossia la densità media sull’intervallo.`,
    it`I sei qubit permettono di distinguere 64 intervalli, abbastanza stretti perché il profilo a gradini segua più fedelmente quello della densità continua.`,
  ];
  function show(k, t) {
    sets.forEach((parts, i) => {
      const share = i === k ? (k ? t : 1) : i === k - 1 ? 1 - t : 0;
      parts.forEach(part => part.fade(share));
    });
  }
  return { scene, steps, show };
}

const SPREADS = [0.2, 0.1, 0.05];
const bell = (x, spread) =>
  Math.exp(-((x - 0.5) ** 2) / (2 * spread ** 2)) / (spread * Math.sqrt(2 * Math.PI));
const probe = x => 0.5 + 4 * (x - 0.5) ** 2 - 0.4 * (x - 0.5);
/** The mean of the function of the figure with the weight of a bell. */
export const smeared = spread => sum(x => bell(x, spread) * probe(x), -1, 2, 3000);
export function spike() {
  const scene = new Scene(
    it`Medie di una funzione rispetto a tre gaussiane di area unitaria e diversa larghezza`,
  );
  const { at, points, title } = wall(scene, { to: 1, top: 8, wide: 420, tall: 200 });
  const curves = SPREADS.map(spread =>
    scene.wire(
      points(x => bell(x, spread), 0, 1, 240),
      'curve blue',
    ),
  );
  scene.wire(
    points(x => 2.6 * probe(x)),
    'curve amber',
  );
  scene.ball(at(0.5, 2.6 * probe(0.5)), 6, 'amber');
  title(it`Posizione`);
  scene.room(at(0.5, 8.4));
  const told = SPREADS.map(spread => number(smeared(spread), 3));
  const steps = [
    it`Con una deviazione standard di 0,2 la gaussiana attribuisce un peso apprezzabile anche ai valori della funzione lontani dal centro. La media è circa ${told[0]}.`,
    it`Quando la deviazione standard si dimezza a 0,1, il picco raddoppia in altezza e l’area sotto la gaussiana resta unitaria. La media scende a circa ${told[1]}.`,
    it`Per una deviazione standard di 0,05 la media è circa ${told[2]}. Al tendere a zero della deviazione standard, la media converge al valore della funzione nel centro comune delle tre gaussiane, pari a 0,5.`,
  ];
  function show(k, t) {
    curves.forEach((curve, i) =>
      curve.fade(i === k ? (k ? t : 1) : i < k ? (i === k - 1 ? 1 - 0.75 * t : 0.25) : 0),
    );
  }
  return { scene, steps, show };
}

const [FROM, TO] = [0.1, 0.4];
export const inside = sum(x => wave(x) ** 2, FROM, TO);
export function interval() {
  const scene = new Scene(it`Una funzione d’onda prima e dopo una misura di posizione`);
  const { at, points, title } = wall(scene, { to: 1, top: 2.6, wide: 420, tall: 150 });
  title(it`Posizione`);
  for (const x of [FROM, TO]) scene.wire([at(x, -0.4), at(x, 2.6)], 'track dashed');
  scene.room(at(0, 2.8), at(1, -0.7));
  const whole = scene.wire(points(wave), 'curve blue');
  // The area below the square of the wave, as many thin lines.
  const lines = Array.from({ length: 46 }, (_, i) => {
    const x = FROM + ((i + 0.5) * (TO - FROM)) / 46;
    return scene.wire([at(x), at(x, wave(x) ** 2)], 'track amber');
  });
  const square = scene.wire(
    points(x => wave(x) ** 2),
    'curve amber',
  );
  const scale = 1 / Math.sqrt(inside);
  const cut = scene.wire(
    [at(0), at(FROM), ...points(x => scale * wave(x), FROM, TO), at(TO), at(1)],
    'curve teal',
  );
  const steps = [
    it`Le linee tratteggiate alle ascisse 0,1 e 0,4 delimitano sul grafico della funzione d’onda l’intervallo in cui il rivelatore può segnalare la presenza della particella.`,
    it`La curva color ambra rappresenta il quadrato del modulo della funzione d’onda. L’area sottesa fra le due linee è la probabilità di rivelazione, pari al ${percent(inside)}.`,
    it`Dopo la rivelazione la funzione d’onda si annulla fuori dall’intervallo. Per normalizzarla si moltiplicano i valori al suo interno per ${number(scale, 2)}, così che l’integrale del quadrato del modulo torni a valere 1.`,
  ];
  function show(k, t) {
    const second = k === 1 ? t : k === 2 ? 1 - t : 0;
    square.fade(second);
    lines.forEach((line, i) => line.fade(Math.max(0, Math.min(1, second * 46 - i)) * 0.8));
    whole.fade(k === 2 ? 1 - 0.75 * t : 1);
    cut.fade(arrived(2, k, t));
  }
  return { scene, steps, show };
}
