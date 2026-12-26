// What the diagrams of this part have in common: a curve that stands on a board as a wall, with its axis and its marks.
/**
 * scene: the drawing. from, to: the ends of the axis. top: the value that is as high as «tall». at(x, v) is a point.
 * rising: the axis goes up to the right of the drawing, so that what grows is seen to rise. beside: more board after it.
 */
export function wall(
  scene,
  { from = 0, to, top = 1, wide = 400, tall = 150, deep = 40, depth = 130, rising = false, beside = 0 } = {},
) {
  const across = x => 34 + ((x - from) / (to - from)) * wide;
  const long = wide + 68 + beside;
  const place = (along, deep, z = 0) => (rising ? [deep, long - along, z] : [along, deep, z]);
  const at = (x, value = 0) => place(across(x), deep, (value / top) * tall);
  const points = (law, a = from, b = to, parts = 120) =>
    Array.from({ length: parts + 1 }, (_, i) => {
      const x = a + ((b - a) * i) / parts;
      return at(x, law(x));
    });
  scene.board(rising ? [depth, long] : [long, depth]);
  scene.wire([at(from), at(to)], 'axis');
  return {
    at,
    points,
    curve: (law, name, a, b) => scene.wire(points(law, a, b), `curve ${name}`),
    marks: (list, say = String) => {
      for (const x of list)
        scene.engrave(place(across(x), deep + (rising ? 40 : 28)), say(x), { size: 17, name: 'quiet' });
    },
    title: text =>
      rising
        ? scene.plate(at((from + to) / 2), [80, 110], text)
        : scene.engrave(place(34 + wide / 2, deep + 66), text, { size: 17 }),
  };
}
/** The value of a list at a moment, on the way from the one before. */
export const between = (list, k, t) => {
  const before = list[Math.max(0, k - 1)];
  return before + (list[k] - before) * t;
};
/** How much of the thing that arrives at the moment «when» is there: all after it, nothing before. */
export const arrived = (when, k, t) => (k > when ? 1 : k === when ? t : 0);
