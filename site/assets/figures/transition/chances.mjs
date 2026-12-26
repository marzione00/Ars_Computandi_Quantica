// Chance in a deterministic world: how molecules share two halves of a box, and an urn that forgets where it started.
import { it } from '../../common/i18n.mjs';
import { number, percent, whole } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { row } from '../concepts/parts.mjs';
import { arrived, wall } from './plot.mjs';

/** In how many ways k molecules out of n can be on the left. */
export function ways(n, k) {
  let count = 1;
  for (let i = 1; i <= k; i++) count = (count * (n - k + i)) / i;
  return count;
}
/** The probability that the share on the left, out of n molecules, falls in each tenth around 0, 0.1, … 1. */
export function shares(n) {
  const parts = new Array(11).fill(0);
  for (let k = 0; k <= n; k++) parts[Math.round((10 * k) / n)] += ways(n, k) / 2 ** n;
  return parts;
}
export function halves() {
  const scene = new Scene(
    it`La probabilità di ogni ripartizione delle molecole fra le due metà di un recipiente`,
  );
  const names = Array.from({ length: 11 }, (_, i) => `${10 * i}%`);
  const { set } = row(scene, names, { gap: 46, side: 28, tall: 170, size: 14 });
  const [few, many] = [shares(10), shares(100)];
  const near = many.slice(4, 7).reduce((a, b) => a + b, 0);
  const steps = [
    it`Sulla base è indicata la parte di molecole che si trova a sinistra. Con dieci molecole la ripartizione in parti uguali si realizza in ${whole(ways(10, 5))} modi su ${whole(1024)}, quella con tutte a sinistra in uno solo.`,
    it`Con cento molecole la probabilità si concentra: la parte a sinistra è compresa fra il 35% e il 65% nel ${percent(near, 1)} dei casi. Per un grammo di gas ogni scarto osservabile dalla metà è praticamente impossibile.`,
  ];
  function show(k, t) {
    names.forEach((_, i) => {
      const value = k ? mix(few[i], many[i], t) : few[i];
      set(i, value / 0.42, value > 0.02 ? percent(value, 0) : '', k ? 'blue' : 'teal');
    });
  }
  return { scene, steps, show };
}

// ---- The urn of Paul and Tatiana Ehrenfest: at each step a ball drawn by chance changes side.
const [BALLS, MOVES] = [40, 150];
/** How many balls are on the left at each step, from the full urn on; the draws are the same at every call. */
export function urn() {
  const left = new Array(BALLS).fill(true);
  let seed = 11;
  const counts = [BALLS];
  for (let i = 0; i < MOVES; i++) {
    seed = (seed * 48271) % 2147483647;
    const ball = Math.floor((seed / 2147483647) * BALLS);
    left[ball] = !left[ball];
    counts.push(left.filter(Boolean).length);
  }
  return counts;
}
export function forgetting() {
  const scene = new Scene(
    it`Il numero di palline a sinistra in un modello di mescolamento, e lo stesso percorso a ritroso`,
  );
  const { at, marks, title } = wall(scene, { to: 2 * MOVES, top: BALLS, wide: 430, tall: 160 });
  const counts = urn();
  const line = [...counts, ...counts.toReversed().slice(1)].map((count, i) => at(i, count));
  scene.wire([at(0, BALLS / 2), at(2 * MOVES, BALLS / 2)], 'axis dashed');
  marks([0, MOVES, 2 * MOVES]);
  title(it`Estrazioni`);
  scene.plate(at(2 * MOVES, BALLS / 2), [30, 34], it`Metà`);
  const path = scene.wire(line, 'curve blue');
  const back = scene.wire(line.slice(MOVES), 'curve red');
  const packet = scene.packet('blue');
  scene.room(at(0, BALLS + 12));
  const half = counts.findIndex(count => count <= BALLS / 2);
  const steps = [
    it`Quaranta palline numerate si trovano a sinistra. A ogni passo se ne estrae una a caso, che cambia lato.`,
    it`Il numero di quelle a sinistra scende verso la metà, raggiunta dopo ${number(half, 0)} estrazioni.`,
    it`In seguito oscilla intorno alla metà. Nessuna regola vieta il ritorno alla condizione iniziale: è soltanto improbabile, una volta ogni 2⁴⁰ passi circa.`,
    it`Ripetendo le stesse mosse nell’ordine opposto si torna all’inizio. Il percorso a ritroso è altrettanto lecito, e richiede una sequenza di estrazioni particolarissima.`,
  ];
  const stops = [0, half, MOVES, 2 * MOVES];
  function show(k, t) {
    const now = mix(stops[Math.max(0, k - 1)], stops[k], t);
    path.reveal(Math.min(1, lengthTo(line, Math.min(now, MOVES))));
    back.reveal(k === 3 ? t : 0).fade(arrived(3, k, t) ? 1 : 0);
    const i = Math.round(now);
    packet.write(String(i <= MOVES ? counts[i] : counts[2 * MOVES - i])).place(line[i]);
    packet.colour(k === 3 ? 'red' : 'blue');
  }
  return { scene, steps, show };
}
/** The share of the length of a drawn line up to one of its points, as the drawing measures it. */
function lengthTo(line, end) {
  const step = i => {
    const [dx, dy, dz] = line[i].map((v, k) => v - line[i - 1][k]);
    return Math.hypot((dx - dy) * 0.866, (dx + dy) / 2 - dz);
  };
  let [all, until] = [0, 0];
  for (let i = 1; i < line.length; i++) {
    const length = step(i);
    all += length;
    if (i <= end) until += length;
  }
  return until / all;
}
