// A symmetric matrix of the plane: the circle becomes an ellipse, and two directions keep their place.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { dial } from '../concepts/parts.mjs';

const [A, B] = [5 / 4, 3 / 4];
/** What the matrix makes of the unit vector at an angle: the angle and the length of the result. */
export function image(angle) {
  const [x, y] = [Math.cos(angle), Math.sin(angle)];
  const [u, v] = [A * x + B * y, B * x + A * y];
  return { angle: Math.atan2(v, u), length: Math.hypot(u, v) };
}
const TURN = 2 * Math.PI;
const degrees = angle => number((angle * 360) / TURN, 0) + '°';

export function figure() {
  const scene = new Scene(
    it`Immagini di tre vettori unitari per una trasformazione che manda la circonferenza unitaria in un’ellisse`,
  );
  scene.board([440, 330]);
  // The eigenvectors lie along the edges of the board, where the projection keeps the proportions of the lengths.
  const { at: drawn, arrow } = dial(scene, [205, 175], 84);
  const at = (angle, length) => drawn(angle - TURN / 8, length);
  [it`primo asse`, it`secondo asse`].forEach((name, i) => {
    const angle = (i * TURN) / 4;
    scene.wire([at(angle, -1.35), at(angle, 1.35)], 'track dashed');
    scene.engrave(at(angle, 1.62), name, { size: 17, name: 'quiet' });
  });
  scene.wire(
    Array.from({ length: 73 }, (_, i) => {
      const { angle, length } = image((TURN * i) / 72);
      return at(angle, length);
    }),
    'curve teal',
  );
  const after = arrow('amber');
  const before = arrow('blue');
  scene.key(
    [330, 0, 60],
    [
      ['blue', it`Vettore`],
      ['amber', it`Immagine`],
      ['teal', it`Tutte le immagini`],
    ],
  );
  const angles = [0, TURN / 8, (3 * TURN) / 8];
  const first = image(0);
  const steps = [
    it`La trasformazione modifica sia la lunghezza sia la direzione del primo vettore della base canonica. La sua immagine ha lunghezza ${number(first.length, 2)} e forma un angolo di ${degrees(first.angle)} con il vettore di partenza.`,
    it`Il vettore unitario inclinato di 45° è un autovettore la cui immagine conserva il verso e ha lunghezza ${number(image(angles[1]).length, 0)}, pari al semiasse maggiore dell’ellisse.`,
    it`Il vettore unitario a 135° è ortogonale al precedente ed è anch’esso un autovettore. La sua immagine ha lunghezza ${number(image(angles[2]).length, 1)}, pari al semiasse minore.`,
  ];
  function show(k, t) {
    const angle = mix(angles[Math.max(0, k - 1)], angles[k], t);
    const { angle: turned, length } = image(angle);
    before.turn(angle - TURN / 8);
    after.turn(turned - TURN / 8, length);
  }
  return { scene, steps, show };
}
