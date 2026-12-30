// The screen behind two slits: the particles arrive one at a time, each in one place, and the fringes appear when they
// are many. The places are drawn from the distribution that the theory gives.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const [WIDTH, HEIGHT] = [330, 170]; // of the screen
const SCREEN = 250; // its distance from the wall
const COUNTS = [0, 12, 120, 1200];
/** The density at a place of the screen between −1 and 1: fringes under the envelope of a single slit. */
export function density(u) {
  const slit = u ? Math.sin(4 * u) / (4 * u) : 1;
  return Math.cos(11 * u) ** 2 * slit ** 2;
}
/** Always the same places, from a generator with a fixed start. */
export function arrivals(count) {
  let seed = 7;
  const chance = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const out = [];
  while (out.length < count) {
    const [u, level, height] = [2 * chance() - 1, chance(), chance()];
    if (level < density(u)) out.push([u, height]);
  }
  return out;
}

export function figure() {
  const scene = new Scene(
    it`Distribuzione degli arrivi di singole particelle sullo schermo posto oltre due fenditure`,
  );
  scene.board([SCREEN + 40, WIDTH + 20]);
  // The screen stands at the back, seen from the front; the wall is in front of it and lets it be seen.
  const at = (u, z) => [20, 10 + (WIDTH * (u + 1)) / 2, z];
  scene.box([8, 10, 0], [12, WIDTH, HEIGHT]);
  const curve = scene.wire(
    Array.from({ length: 161 }, (_, i) => at(i / 80 - 1, HEIGHT + 8 + 46 * density(i / 80 - 1))),
    'curve amber',
  );
  const places = arrivals(COUNTS.at(-1)).map(([u, height]) => at(u, 10 + (HEIGHT - 20) * height));
  const dots = scene.dots(places, 'blue');
  const middle = 10 + WIDTH / 2;
  const wall = [
    [10, middle - 30],
    [middle - 18, middle + 18],
    [middle + 30, WIDTH + 10],
  ];
  for (const [from, to] of wall) scene.box([SCREEN, from, 0], [8, to - from, 70], 'glass');
  const packet = scene.packet('blue');
  scene.plate([20, 40, HEIGHT - 20], [-60, -40], it`Schermo`);
  scene.plate([SCREEN + 8, middle + 60, 40], [40, 60], it`Due fenditure`, 'amber');
  scene.room([SCREEN + 90, middle, 40]);
  const steps = [
    it`La sorgente invia verso le due fenditure una particella alla volta e sullo schermo compare un punto nella posizione in cui la particella viene rivelata.`,
    it`I primi ${COUNTS[1]} punti sullo schermo indicano le posizioni di altrettante particelle. Con così poche rivelazioni è ancora difficile riconoscere le frange.`,
    it`Dopo ${COUNTS[2]} arrivi si cominciano a distinguere sullo schermo fasce in cui i punti si addensano, separate da zone con poche rivelazioni.`,
    it`Con ${whole(COUNTS[3])} arrivi le frange sono ben visibili. I punti si addensano in corrispondenza dei massimi della distribuzione di probabilità da cui la simulazione estrae le posizioni.`,
  ];
  function show(k, t) {
    const count = Math.round(mix(COUNTS[Math.max(0, k - 1)], COUNTS[k], t));
    dots.first(count);
    curve.reveal(k === 3 ? t : 0).fade(k === 3 ? 1 : 0);
    const start = [SCREEN + 90, middle, 30];
    const flight = k ? (t * 3) % 1 : 0;
    const slit = Math.floor(t * 3) % 2 ? 24 : -24;
    packet.place([mix(start[0], 30, flight), mix(start[1], middle + slit, Math.min(1, flight * 2.6)), 30]);
    if (k && t === 1) packet.fade(0);
  }
  return { scene, steps, show };
}
