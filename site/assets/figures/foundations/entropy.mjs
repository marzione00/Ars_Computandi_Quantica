// The entropy of a coin: a curve over the probability of heads, with a point that moves along it.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const [WIDTH, HEIGHT] = [360, 170];
const POINTS = [0.5, 0.75, 0.9, 0.99, 1];
/** The entropy, in bits, of a choice between two results of probability p and 1 − p. */
export const entropy = p => [p, 1 - p].reduce((sum, q) => (q > 0 ? sum - q * Math.log2(q) : sum), 0);

export function figure() {
  const scene = new Scene(
    it`Entropia di un lancio in funzione della probabilità di ottenere testa. Il massimo si ha per una moneta equilibrata.`,
  );
  scene.board([WIDTH + 80, 150]);
  const at = p => [40 + WIDTH * p, 40, HEIGHT * entropy(p)];
  // The curve stands on the board, as a wall seen from the front.
  scene.wire([at(0), at(1)], 'axis');
  scene.wire([at(0), [40, 40, HEIGHT + 14]], 'axis');
  scene.wire([at(0.5), [at(0.5)[0], 40, 0]], 'axis dashed');
  scene.wire(
    Array.from({ length: 121 }, (_, i) => at(i / 120)),
    'curve blue',
  );
  for (const p of [0, 0.5, 1]) scene.engrave([at(p)[0], 66, 0], number(p, 1), { size: 18, name: 'quiet' });
  const stem = scene.wire([at(0.5), [at(0.5)[0], 40, 0]], 'beam amber');
  const bar = scene.column([20, 90, 0], [30, 30], 'amber');
  const point = scene.packet('amber');
  scene.engrave([210, 124, 0], it`Probabilità di testa`, { size: 17 });
  scene.plate(at(0.12), [-40, -70], it`Entropia, in bit`, 'blue');
  scene.room(at(0.5).with(2, HEIGHT + 60));

  const steps = POINTS.map((p, k) =>
    k === 0
      ? it`Per una moneta equilibrata i due esiti hanno probabilità 1/2. Al vertice della curva l’entropia raggiunge il massimo di un bit per lancio.`
      : p === 1
        ? it`All’estremo destro della curva la probabilità di ottenere testa è 1. L’esito è certo e l’entropia si annulla.`
        : it`Quando la probabilità di ottenere testa sale a ${number(p, 2)}, l’entropia scende a circa ${number(entropy(p), 3)} bit per lancio. La colonna ha la stessa altezza del punto sulla curva.`,
  );
  function show(k, t) {
    const p = mix(k ? POINTS[k - 1] : POINTS[0], POINTS[k], t);
    const place = at(p);
    stem.draw([place, [place[0], 40, 0]]);
    bar.grow(place[2]);
    point.write(number(entropy(p), 2)).place(place);
  }
  return { scene, steps, show };
}
