// Shapes shared by the views: the colour of a phase, the disc of an amplitude, the vectors of a sum, the Bloch sphere.
import { svg } from '../../common/dom.mjs';

const TAU = 2 * Math.PI;
// The colour goes round with the phase: blue 0°, green 90°, amber 180°, coral 270°. The arrow says the same thing.
export function phaseColour(re, im) {
  const quarter = (((Math.atan2(im, re) / TAU + 1) % 1) * 4) % 4;
  const from = Math.floor(quarter + 1e-9) % 4;
  const share = Math.round(Math.max(0, quarter - Math.floor(quarter + 1e-9)) * 100);
  return share
    ? `color-mix(in oklab, var(--phase-${(from + 1) % 4}) ${share}%, var(--phase-${from}))`
    : `var(--phase-${from})`;
}
const head = (x, y, angle, size) =>
  [0, 2.65, -2.65]
    .map(
      (turn, i) =>
        `${i ? 'L' : 'M'}${(x + (i ? size : 0) * Math.cos(angle + turn)).toFixed(2)} ${(y - (i ? size : 0) * Math.sin(angle + turn)).toFixed(2)}`,
    )
    .join('') + 'Z';

// A vector from one point to another, in the coordinates of the drawing (y downwards).
export function vector(options = {}) {
  const line = svg('path', {
    fill: 'none',
    'stroke-width': options.width ?? 2.4,
    'stroke-linecap': 'round',
    'stroke-dasharray': options.dashed ? '3 4' : null,
  });
  const point = svg('path', {});
  const node = svg('g', { class: 'vector' }, line, point);
  const set = (x0, y0, x1, y1, colour) => {
    const length = Math.hypot(x1 - x0, y1 - y0);
    node.style.display = length < 0.8 ? 'none' : '';
    if (length < 0.8) return;
    const size = Math.min(options.head ?? 7, length * 0.6);
    const angle = Math.atan2(y0 - y1, x1 - x0);
    const back = size * 0.8;
    line.setAttribute(
      'd',
      `M${x0.toFixed(2)} ${y0.toFixed(2)}L${(x1 - back * Math.cos(angle)).toFixed(2)} ${(y1 + back * Math.sin(angle)).toFixed(2)}`,
    );
    line.setAttribute('stroke', colour);
    point.setAttribute('d', head(x1, y1, angle, size));
    point.setAttribute('fill', colour);
  };
  return { node, set };
}
// The disc of one amplitude: radius |a| inside a circle of radius 1, and an arrow for the phase.
export function disc(size = 64) {
  const c = size / 2;
  const r = c - 2;
  const area = svg('circle', { cx: c, cy: c, 'fill-opacity': 0.26 });
  const arrow = vector({ width: size > 40 ? 2.6 : 1.8, head: size > 40 ? 8 : 5 });
  const node = svg(
    'svg',
    { class: 'disc', width: size, height: size, viewBox: `0 0 ${size} ${size}`, 'aria-hidden': 'true' },
    svg('circle', { class: 'rim', cx: c, cy: c, r }),
    area,
    arrow.node,
  );
  const set = (re, im) => {
    const length = Math.hypot(re, im);
    const colour = phaseColour(re, im);
    area.setAttribute('r', (length * r).toFixed(2));
    area.style.fill = colour;
    arrow.set(c, c, c + re * r, c - im * r, colour);
    node.classList.toggle('void', length < 1e-6);
  };
  return { node, set };
}

// The Bloch sphere, seen from above and from the side: x comes towards the reader, y goes to the right, z up.
const AZIMUTH = 0.62;
const HEIGHT = 0.34;
const [ca, sa, ch, sh] = [Math.cos(AZIMUTH), Math.sin(AZIMUTH), Math.cos(HEIGHT), Math.sin(HEIGHT)];
function project([x, y, z]) {
  const across = -x * sa + y * ca;
  const near = x * ca + y * sa;
  return [across, z * ch - near * sh, near * ch + z * sh];
}
export function sphere(size = 190) {
  const c = size / 2;
  const r = c - 24;
  const at = v => {
    const [x, y] = project(v);
    return [c + x * r, c - y * r];
  };
  // A circle of the sphere is drawn in two strokes: what is behind is fainter.
  const circle = (point, name) => {
    const strokes = { front: '', back: '' };
    let last = null;
    for (let k = 0; k <= 96; k++) {
      const v = point((k / 96) * TAU);
      const side = project(v)[2] >= 0 ? 'front' : 'back';
      const [x, y] = at(v);
      strokes[side] += `${side === last ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      last = side;
    }
    return ['back', 'front'].map(side => svg('path', { class: `${name} ${side}`, d: strokes[side] }));
  };
  const ring = z => angle => [
    Math.sqrt(1 - z * z) * Math.cos(angle),
    Math.sqrt(1 - z * z) * Math.sin(angle),
    z,
  ];
  const meridian = turn => angle => [
    Math.sin(angle) * Math.cos(turn),
    Math.sin(angle) * Math.sin(turn),
    Math.cos(angle),
  ];
  const axis = (v, label, dx, dy) => {
    const [x, y] = at(v);
    const [x0, y0] = at(v.map(k => -k));
    return [
      svg('path', { class: 'axis', d: `M${x0} ${y0}L${x} ${y}` }),
      svg('text', { x: x + dx, y: y + dy, class: 'pole' }, label),
    ];
  };
  const trail = svg('path', { class: 'trail' });
  const drop = svg('path', { class: 'drop' });
  const arrow = vector({ width: 3.2, head: 11 });
  const dot = svg('circle', { class: 'tip', r: 3.4 });
  const node = svg(
    'svg',
    { class: 'sphere', viewBox: `0 0 ${size} ${size}`, 'aria-hidden': 'true' },
    svg('circle', { class: 'ball', cx: c, cy: c, r }),
    circle(ring(0.5), 'thin'),
    circle(ring(-0.5), 'thin'),
    [0.25, 0.75].map(k => circle(meridian(k * Math.PI), 'thin')),
    circle(meridian(0), 'thin'),
    circle(meridian(Math.PI / 2), 'thin'),
    circle(ring(0), 'equator'),
    axis([0, 0, 1], '0', -4, -8),
    axis([1, 0, 0], '+', -12, 14),
    axis([0, 1, 0], '+i', 6, 6),
    svg('text', { x: at([0, 0, -1])[0] - 4, y: at([0, 0, -1])[1] + 18, class: 'pole' }, '1'),
    trail,
    drop,
    arrow.node,
    dot,
  );
  const set = (v, path = []) => {
    const [x, y] = at(v);
    const [fx, fy] = at([v[0], v[1], 0]);
    arrow.set(c, c, x, y, 'var(--accent)');
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', y);
    drop.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)}L${fx.toFixed(1)} ${fy.toFixed(1)}L${c} ${c}`);
    trail.setAttribute(
      'd',
      path
        .map(
          (p, i) =>
            (i ? 'L' : 'M') +
            at(p)
              .map(k => k.toFixed(1))
              .join(' '),
        )
        .join(''),
    );
  };
  return { node, set };
}
// The rotation of the sphere made by a one-qubit gate: axis and angle.
export function rotation(m) {
  // U = e^{iα}(cos(θ/2) I − i sin(θ/2) n·σ); α comes from the determinant.
  const times = ([a, b], [p, q]) => [a * p - b * q, a * q + b * p];
  const d1 = times(m[0][0], m[1][1]);
  const d2 = times(m[0][1], m[1][0]);
  const alpha = Math.atan2(d1[1] - d2[1], d1[0] - d2[0]) / 2;
  const back = [Math.cos(alpha), -Math.sin(alpha)];
  const [a, b, c, d] = [m[0][0], m[0][1], m[1][0], m[1][1]].map(one => times(back, one));
  const cos = (a[0] + d[0]) / 2;
  const n = [-(b[1] + c[1]) / 2, (c[0] - b[0]) / 2, (d[1] - a[1]) / 2];
  const sin = Math.hypot(...n);
  return sin < 1e-9
    ? { axis: [0, 0, 1], angle: 0 }
    : { axis: n.map(k => k / sin), angle: 2 * Math.atan2(sin, cos) };
}
export function rotate(v, { axis: n, angle }, share = 1) {
  const [c, s] = [Math.cos(angle * share), Math.sin(angle * share)];
  const dot = v.reduce((sum, k, i) => sum + k * n[i], 0);
  const cross = [n[1] * v[2] - n[2] * v[1], n[2] * v[0] - n[0] * v[2], n[0] * v[1] - n[1] * v[0]];
  return v.map((k, i) => k * c + cross[i] * s + n[i] * dot * (1 - c));
}
