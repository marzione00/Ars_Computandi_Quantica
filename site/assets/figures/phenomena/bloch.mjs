// The Bloch sphere: the state is an arrow, and every gate on a qubit is a rotation. The positions are computed by
// rotating the arrow, one gate after the other.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle } from '../engine/space.mjs';

const R = 100;
const EDGE = R * Math.sqrt(3 / 2); // the outline of the sphere on the drawing
const HALF = Math.SQRT1_2;
// The axis and the angle of each gate, from the state 0.
const GATES = [
  { name: null, axis: [0, 0, 1], angle: 0, state: '|0⟩' },
  { name: 'H', axis: [HALF, 0, HALF], angle: Math.PI, state: '|+⟩' },
  { name: 'S', axis: [0, 0, 1], angle: Math.PI / 2, state: '|+i⟩' },
  { name: 'S', axis: [0, 0, 1], angle: Math.PI / 2, state: '|−⟩' },
  { name: 'H', axis: [HALF, 0, HALF], angle: Math.PI, state: '|1⟩' },
];
/** A vector turned around an axis of length 1 (the formula of Rodrigues). */
export function turned(v, axis, angle) {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const dot = v.reduce((sum, value, i) => sum + value * axis[i], 0);
  return v.map((value, i) => {
    const [j, k] = [(i + 1) % 3, (i + 2) % 3];
    return value * c + (axis[j] * v[k] - axis[k] * v[j]) * s + axis[i] * dot * (1 - c);
  });
}
/** The arrow after each gate. */
export const arrows = () =>
  GATES.slice(1).reduce((all, { axis, angle }) => [...all, turned(all.at(-1), axis, angle)], [[0, 0, 1]]);

export function figure() {
  const scene = new Scene(it`Traiettoria del vettore di Bloch per la successione di porte H, S, S e H`);
  scene.ball([0, 0, 0], EDGE, 'glass');
  for (const across of ['xy', 'xz', 'yz']) scene.wire(circle([0, 0, 0], R, { across }), 'axis');
  const axes = [
    [[1, 0, 0], '+'],
    [[0, 1, 0], '+i'],
    [[0, 0, 1], '0'],
    [[-1, 0, 0], '−'],
    [[0, -1, 0], '−i'],
    [[0, 0, -1], '1'],
  ];
  const far = (direction, length) => direction.map(v => v * length);
  for (const [direction, name] of axes) {
    if (direction.some(v => v > 0)) scene.wire([far(direction, -R), far(direction, R)], 'axis dashed');
    scene.text(far(direction, R * 1.22), name, name.length > 1 || name === '−' ? 'quiet' : 'large');
  }
  const trail = scene.wire([[0, 0, R]], 'curve amber');
  const arrow = scene.arrow([0, 0, 0], [0, 0, R], 'arrow blue bold');
  const tip = scene.packet('blue');
  scene.points([
    [0, 0, R * 1.6],
    [R * 1.4, 0, 0],
    [0, R * 1.4, 0],
    [0, 0, -R * 1.4],
  ]);
  const places = arrows();
  const zero = k => percent((1 + places[k][2]) / 2, 0);
  const steps = [
    it`Al polo nord della sfera di Bloch si trova lo stato |0⟩, per il quale una misura nella base di calcolo dà zero con certezza.`,
    it`La porta H fa ruotare il vettore di 180° intorno alla bisettrice fra gli assi x e z. Lo stato |+⟩ così ottenuto si trova sull’equatore e la probabilità di leggere zero è del ${zero(1)}.`,
    it`La porta S aumenta di 90° la fase relativa fra le ampiezze e fa ruotare il vettore lungo l’equatore. La probabilità di leggere zero rimane quindi del ${zero(2)}.`,
    it`La seconda applicazione di S porta la fase relativa a 180° e trasforma |+⟩ nello stato ortogonale |−⟩. Nella base di calcolo i due stati danno le stesse probabilità per entrambi gli esiti.`,
    it`L’ultima porta H trasforma |−⟩ in |1⟩ e porta il vettore al polo sud, dove la misura nella base di calcolo dà uno con certezza.`,
  ];
  function show(k, t) {
    const { axis, angle, state } = GATES[k];
    const from = places[Math.max(0, k - 1)];
    const at = share => turned(from, axis, angle * share).map(v => v * R);
    arrow.aim([0, 0, 0], at(t));
    trail.draw(Array.from({ length: 25 }, (_, i) => at((t * i) / 24))).fade(k ? 1 : 0);
    tip.write(t === 1 ? state : '').place(at(t));
  }
  return { scene, steps, show };
}
