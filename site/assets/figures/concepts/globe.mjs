// A sphere for the states of a two-level system, with its three circles, the names of the axes and an arrow.
import { circle } from '../engine/space.mjs';

const EDGE = Math.sqrt(3 / 2); // the outline of a sphere on the drawing, compared with its radius
/** at(v) is the place of a vector of length 1; path(list) and hand(v) draw a line through vectors and an arrow. */
export function globe(scene, { r = 100, centre = [0, 0, 0], names = ['x', 'y', 'z'] } = {}) {
  const at = v => v.map((value, i) => centre[i] + r * value);
  scene.ball(centre, r * EDGE, 'glass');
  for (const across of ['xy', 'xz', 'yz']) scene.wire(circle(centre, r, { across }), 'axis');
  const unit = i => [0, 1, 2].map(j => (i === j ? 1 : 0));
  names.forEach((name, i) => {
    const direction = unit(i);
    scene.wire([at(direction.map(v => -v)), at(direction)], 'axis dashed');
    scene.text(at(direction.map(v => 1.24 * v)), name, 'quiet');
  });
  scene.room(at([0, 0, 1.5]), at([1.35, 0, 0]), at([0, 1.35, 0]), at([0, 0, -1.35]));
  const path = colour => {
    const part = scene.wire([at([0, 0, 1])], `curve ${colour}`);
    return { fade: part.fade.bind(part), draw: list => part.draw(list.map(at)) };
  };
  const hand = colour => {
    const part = scene.arrow(centre, at([0, 0, 1]), `arrow ${colour} bold`);
    return { fade: part.fade.bind(part), aim: v => part.aim(centre, at(v)) };
  };
  return { at, path, hand };
}
