// The same lattice with two bases: the short one finds the nearest point of a target by rounding, the long one arrives
// far away.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';

const UNIT = 18;
const CENTRE = [220, 220];
// The long basis is 2·s1 + s2 and 3·s1 + 2·s2: the determinant of the coefficients is 1, so the points are the same.
export const SHORT = [
  [3, 0],
  [1, 3],
];
export const LONG = [
  [7, 3],
  [11, 6],
];
export const TARGET = [3.3, -0.9];
/** The coordinates of a point in a basis, each brought to the nearest whole number, and the point they give. */
export function rounded([[a, b], [c, d]], [x, y]) {
  const det = a * d - b * c;
  const [p, q] = [(x * d - y * c) / det, (y * a - x * b) / det].map(Math.round);
  return [p * a + q * c, p * b + q * d];
}

export function figure() {
  const scene = new Scene(it`Un reticolo di punti descritto da una base corta e da una base lunga`);
  scene.board([440, 440]);
  const at = ([x, y], z = 0) => [CENTRE[0] + UNIT * x, CENTRE[1] - UNIT * y, z];
  const inside = ([x, y]) => Math.abs(x) < 12 && Math.abs(y) < 12;
  for (let p = -9; p <= 9; p++)
    for (let q = -4; q <= 4; q++) {
      const point = [p * SHORT[0][0] + q * SHORT[1][0], p * SHORT[0][1] + q * SHORT[1][1]];
      if (inside(point)) scene.ball(at(point), 4);
    }
  const pair = (basis, name) => basis.map(v => scene.arrow(at([0, 0]), at(v), `arrow ${name} bold`));
  const arrows = { short: pair(SHORT, 'gold'), long: pair(LONG, 'violet') };
  const target = scene.ball(at(TARGET), 7, 'red');
  const answers = [
    { basis: SHORT, colour: 'green' },
    { basis: LONG, colour: 'cyan' },
  ].map(({ basis, colour }) => {
    const found = rounded(basis, TARGET);
    return {
      link: scene.above(() => scene.wire([at(TARGET, 2), at(found, 2)], `beam ${colour}`)),
      mark: scene.ball(at(found), 8, colour),
    };
  });
  const names = [
    scene.plate(at(SHORT[1]), [40, -110], it`Base corta`, 'gold'),
    scene.plate(at(LONG[0]), [90, -30], it`Base lunga`, 'violet'),
    scene.plate(at(TARGET), [70, 90], it`Punto disturbato`, 'red'),
  ];
  const steps = [
    it`I vettori della base corta sono quasi perpendicolari. Le loro combinazioni a coefficienti interi danno tutti i punti del reticolo.`,
    it`Una base lunga genera gli stessi punti, con vettori quasi paralleli.`,
    it`Un punto del reticolo viene spostato di poco. Si chiede di ritrovare quello più vicino.`,
    it`Scrivendo la posizione nelle coordinate della base corta e arrotondandole agli interi si ottiene il punto corretto.`,
    it`Lo stesso procedimento con la base lunga conduce a un punto lontano: un piccolo spostamento modifica di molto le coordinate.`,
  ];
  function show(k, t) {
    const long = k === 1 || k === 4;
    for (const arrow of arrows.short) arrow.fade(long ? 0.2 : k === 0 ? t : 1);
    for (const arrow of arrows.long) arrow.fade(long ? (k === 1 ? t : 1) : 0);
    names[0].fade(long ? 0 : 1);
    names[1].fade(long ? 1 : 0);
    target.fade(k >= 2 ? 1 : 0);
    names[2].fade(k >= 2 ? 1 : 0);
    answers.forEach(({ link, mark }, i) => {
      const share = k === 3 + i ? t : k > 3 + i ? 1 : 0;
      link.reveal(share).fade(share ? 1 : 0);
      mark.fade(share === 1 ? 1 : 0);
    });
  }
  scene.room([0, 0, 40]);
  return { scene, steps, show };
}
