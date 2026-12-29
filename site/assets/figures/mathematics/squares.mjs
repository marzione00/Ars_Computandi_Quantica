// The state of a qubit with real amplitudes, drawn in its plane: the amplitudes are the projections of the arrow, the
// probabilities are the squares built on them, and their sum is the square of the arrow.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const UNIT = 150; // the length of the arrow
const ORIGIN = [190, 200];
const ANGLES = [0, 45, 53.130102, 90, 30]; // degrees between the state and |0⟩

export function figure() {
  const scene = new Scene(
    it`Probabilità di misura come aree dei quadrati costruiti sulle componenti reali del vettore di stato`,
  );
  scene.board([400, 400]);
  const [ox, oy] = ORIGIN;
  // |0⟩ goes to the right, |1⟩ away from who looks.
  const at = (a, b) => [ox + UNIT * a, oy - UNIT * b, 0];
  scene.wire([at(-0.1, 0), at(1.25, 0)], 'axis');
  scene.wire([at(0, -0.1), at(0, 1.25)], 'axis');
  const zero = scene.column([ox, oy + 4, 0], [1, 1], 'blue');
  const one = scene.column([ox - 4, oy, 0], [1, 1], 'amber');
  const rim = Array.from({ length: 33 }, (_, i) => (i / 32) * (Math.PI / 2));
  scene.wire(
    rim.map(angle => at(Math.cos(angle), Math.sin(angle))),
    'track dashed',
  );
  const sides = [scene.wire([at(0, 0), at(1, 0)], 'axis'), scene.wire([at(0, 0), at(0, 1)], 'axis')];
  const arrow = scene.arrow(at(0, 0), at(1, 0), 'arrow bright bold');
  scene.engrave(at(1.38, 0), '|0⟩', { size: 22 });
  scene.engrave(at(0, 1.38), '|1⟩', { size: 22 });
  const texts = [0, 1].map(() => scene.engrave([0, 0, 0], '', { size: 24, name: 'bright' }));
  const steps = ANGLES.map((degrees, k) => {
    const angle = (degrees * Math.PI) / 180;
    const [a, b] = [Math.cos(angle), Math.sin(angle)];
    const p = number(a * a, 3);
    const q = number(b * b, 3);
    if (k === 0)
      return it`Nello stato |0⟩ il vettore coincide con il primo asse. Il quadrato su questo asse ha area ${p}, mentre la proiezione sull’altro asse è nulla.`;
    if (k === 1)
      return it`A 45° le due proiezioni hanno entrambe lunghezza 1/√2. Le aree dei quadrati sono uguali e ciascun esito ha probabilità ${p}.`;
    if (k === 2)
      return it`Le ampiezze ${number(a, 3)} e ${number(b, 3)} sono le proiezioni del vettore sui due assi. Le aree dei quadrati corrispondenti danno le probabilità di leggere 0 e 1, rispettivamente ${number(a * a, 3)} e ${number(b * b, 3)}.`;
    if (k === 3)
      return it`Quando il vettore coincide con il secondo asse, il quadrato sul primo scompare. La probabilità di leggere 1 è ora ${q}.`;
    return it`A 30° le aree dei due quadrati sono ${p} e ${q}. Per il teorema di Pitagora la loro somma è il quadrato della lunghezza del vettore di stato, che vale sempre uno.`;
  });
  function show(k, t) {
    const angle = (mix(ANGLES[Math.max(0, k - 1)], ANGLES[k], t) * Math.PI) / 180;
    const [a, b] = [Math.cos(angle), Math.sin(angle)];
    arrow.aim(at(0, 0), at(a, b));
    sides[0].draw([at(a, 0), at(a, b)]);
    sides[1].draw([at(0, b), at(a, b)]);
    // The square on each projection lies outside the triangle.
    zero.lay([ox, oy + 6], [UNIT * a, UNIT * a]).fade(a > 0.01 ? 1 : 0);
    one.lay([ox - 6 - UNIT * b, oy - UNIT * b], [UNIT * b, UNIT * b]).fade(b > 0.01 ? 1 : 0);
    texts[0].write(percent(a * a, 0)).shift([ox + (UNIT * a) / 2, oy + 12 + (UNIT * a) / 2, 6]);
    texts[1].write(percent(b * b, 0)).shift([ox - 6 - (UNIT * b) / 2, oy - (UNIT * b) / 2 + 6, 6]);
    texts[0].fade(a > 0.3 ? 1 : 0);
    texts[1].fade(b > 0.3 ? 1 : 0);
  }
  return { scene, steps, show };
}
