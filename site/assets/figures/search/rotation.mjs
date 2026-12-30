// The same algorithm in the plane of two vectors: |A⟩, the boxes without solution, and |B⟩, the solutions. The oracle
// and the diffuser are reflections, and the two together turn the state by 2θ.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const N = 8;
const UNIT = 190;
const [OX, OY] = [90, 270];
/** The angle of the initial state with |A⟩, in radians. */
export const theta = (solutions, boxes) => Math.asin(Math.sqrt(solutions / boxes));
export const success = (k, angle) => Math.sin((2 * k + 1) * angle) ** 2;

export function figure() {
  const angle = theta(1, N);
  // The angle of the state at each moment, in units of θ.
  const turns = [1, -1, 3, -3, 5];
  const scene = new Scene(
    it`Riflessioni del vettore di stato nel piano di |A⟩ e |B⟩ durante due iterazioni di Grover`,
  );
  scene.board([360, 420]);
  const at = (a, r = 1) => [OX + UNIT * r * Math.cos(a), OY - UNIT * r * Math.sin(a), 0];
  scene.wire([at(Math.PI, 0.3), at(0, 1.15)], 'axis');
  scene.wire([at(-Math.PI / 2, 0.7), at(Math.PI / 2, 1.2)], 'axis');
  scene.engrave(at(0, 1.27), '|A⟩', { size: 24 });
  scene.engrave(at(Math.PI / 2, 1.32), '|B⟩', { size: 24, name: 'green' });
  const arc = (from, to, r) => Array.from({ length: 33 }, (_, i) => at(mix(from, to, i / 32), r));
  scene.wire(arc(-Math.PI / 2.6, Math.PI / 1.6, 1), 'track dashed');
  scene.wire([at(angle, 0), at(angle, 1)], 'track blue');
  scene.plate(at(angle, 0.7), [90, 30], it`Stato iniziale`, 'blue');
  const trail = scene.wire([at(0), at(0)], 'curve amber');
  const arrow = scene.arrow(at(0, 0), at(angle), 'arrow bright bold');
  const degrees = units => number((units * angle * 180) / Math.PI, 1);
  const steps = [
    it`Con una sola soluzione fra otto elementi, la proiezione dello stato iniziale sull’asse |B⟩ vale 1/√8. Poiché questa componente è il seno dell’angolo θ con l’asse |A⟩, si ha θ ≈ ${degrees(1)}°.`,
    it`L’oracolo inverte il segno della componente lungo |B⟩ e conserva quella lungo |A⟩. La riflessione rispetto all’asse |A⟩ porta l’angolo da θ a −θ.`,
    it`Il diffusore riflette il vettore rispetto alla direzione iniziale, portando l’angolo con |A⟩ da −θ a 3θ, circa ${degrees(3)}°. Nel complesso le due riflessioni fanno ruotare il vettore di 2θ.`,
    it`Alla seconda interrogazione l’oracolo riflette di nuovo il vettore rispetto all’asse |A⟩, portando l’angolo da 3θ a −3θ.`,
    it`Dopo la seconda iterazione l’angolo misura 5θ, circa ${degrees(5)}°. Il vettore ha superato l’asse |B⟩ e la probabilità di successo è del ${percent(success(2, angle), 1)}. Una terza iterazione porterebbe l’angolo a ${degrees(7)}°, allontanando il vettore dalla direzione della soluzione.`,
  ];
  function show(k, t) {
    const [from, to] = [turns[Math.max(0, k - 1)] * angle, turns[k] * angle];
    const now = mix(from, to, t);
    arrow.aim(at(0, 0), at(now));
    trail.draw(arc(from, now, 1)).fade(k ? 1 : 0);
  }
  return { scene, steps, show };
}
