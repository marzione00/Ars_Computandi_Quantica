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
    it`Distribuzione di probabilità della frazione di molecole nella metà sinistra di un recipiente, per 10 e per 100 molecole`,
  );
  const names = Array.from({ length: 11 }, (_, i) => `${10 * i}%`);
  const { set } = row(scene, names, { gap: 46, side: 28, tall: 170, size: 14 });
  const [few, many] = [shares(10), shares(100)];
  const near = many.slice(4, 7).reduce((a, b) => a + b, 0);
  const steps = [
    it`In ${whole(ways(10, 5))} delle ${whole(1024)} configurazioni equiprobabili le dieci molecole si distribuiscono in parti uguali fra le due metà del recipiente. In una sola si trovano tutte a sinistra.`,
    it`Con cento molecole le tre colonne centrate sul 40%, sul 50% e sul 60% riuniscono i casi in cui la metà sinistra del recipiente contiene da 35 a 64 molecole, con una probabilità complessiva di circa il ${percent(near, 1)}.`,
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
    it`Numero di palline nell’urna di sinistra durante le estrazioni e durante la loro ripetizione in ordine inverso`,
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
    it`Inizialmente l’urna di sinistra contiene tutte le 40 palline. A ogni estrazione si sceglie a caso un numero da 1 a 40 e si trasferisce la pallina corrispondente nell’altra urna.`,
    it`Dopo ${number(half, 0)} estrazioni si osserva per la prima volta in questa sequenza una ripartizione uniforme, con 20 palline in ciascuna urna.`,
    it`Il numero di palline a sinistra oscilla intorno a 20. Il tempo medio di ritorno alla configurazione con tutte le palline a sinistra è di 2⁴⁰ estrazioni.`,
    it`Se si ripetono le estrazioni in ordine inverso, a ogni trasferimento la pallina torna nell’urna di provenienza. Il tratto rosso del grafico riproduce così a ritroso le variazioni del tratto blu.`,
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
