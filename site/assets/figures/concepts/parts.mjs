// What the figures of the glossary have in common: a row of columns with their names, a dial with its arrows.
import { circle } from '../engine/space.mjs';

/** Columns on a board, each with its name in front: set(i, height, text, colour), where 1 is the greatest height. */
export function row(scene, names, { gap = 66, side = 40, depth = 126, tall = 130, size = 18 } = {}) {
  scene.board([names.length * gap + 24, depth]);
  const left = i => 24 + i * gap;
  const parts = names.map((name, i) => {
    scene.engrave([left(i) + side / 2, depth - 24, 0], name, { size });
    return scene.column([left(i), 24, 0], [side, side]);
  });
  const texts = names.map((_, i) => scene.text([left(i) + side / 2, 24 + side / 2, 0], ''));
  scene.room([left(0), 24, tall + 24], [left(names.length - 1), 24, tall + 24]);
  function set(i, height, text = '', colour = 'blue') {
    parts[i].grow(height * tall).colour(Math.abs(height) > 0.004 ? colour : '');
    texts[i].write(text).shift([0, 0, Math.max(0, height) * tall + side * 0.72]);
  }
  return { set, count: names.length };
}

/** A column that stands alone, with its value above and its name in front. */
export function gauge(scene, [x, y], name, { side = 46, tall = 130 } = {}) {
  const part = scene.column([x, y, 0], [side, side]);
  const text = scene.text([x + side / 2, y + side / 2, 0], '');
  scene.engrave([x + side / 2, y + side + 22, 0], name, { size: 16, name: 'quiet' });
  scene.room([x, y, tall + 24]);
  return (value, label, colour = 'green') => {
    part.grow(value * tall).colour(value > 0.004 ? colour : '');
    text.write(label).shift([0, 0, value * tall + side * 0.72]);
  };
}

/** A circle of radius 1 lying on the board, with its axes: at(angle, length) is a point of it. */
export function dial(scene, [cx, cy], r) {
  const at = (angle, length = 1) => [cx + r * length * Math.cos(angle), cy - r * length * Math.sin(angle), 0];
  scene.wire(circle([cx, cy, 0], r), 'track');
  scene.wire([at(Math.PI, 1.12), at(0, 1.12)], 'axis');
  scene.wire([at(-Math.PI / 2, 1.12), at(Math.PI / 2, 1.12)], 'axis');
  /** An arrow from the centre: turn(angle, length). */
  const arrow = name => {
    const part = scene.arrow([cx, cy, 0], at(0), `arrow ${name} bold`);
    part.turn = (angle, length = 1) => part.aim([cx, cy, 0], at(angle, length));
    return part;
  };
  return { at, arrow };
}
