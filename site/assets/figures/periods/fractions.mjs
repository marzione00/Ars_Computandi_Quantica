// The continued fraction of 11/16 as a tiling: a rectangle of sides 16 and 11 is filled with the greatest squares, and
// the number of squares of each size gives the terms of the fraction (the algorithm of Euclid).
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during } from '../engine/space.mjs';

const [M, Q] = [11, 16];
const UNIT = 24;
/** The terms of the continued fraction of a/b, and the convergents as [numerator, denominator]. */
export function expansion(a, b) {
  const terms = [];
  while (b) {
    terms.push(Math.floor(a / b));
    [a, b] = [b, a % b];
  }
  const convergents = [];
  let [p, before, q, below] = [1, 0, 0, 1];
  for (const term of terms) {
    [p, before] = [term * p + before, p];
    [q, below] = [term * q + below, q];
    convergents.push([p, q]);
  }
  return { terms, convergents };
}
/** The squares, from the greatest: { x, y, side, round }. */
export function squares(width, height) {
  const out = [];
  let [x, y, w, h, round] = [0, 0, width, height, 0];
  while (w && h) {
    const side = Math.min(w, h);
    const along = w > h;
    out.push({ x, y, side, round });
    if (along) [x, w] = [x + side, w - side];
    else [y, h] = [y + side, h - side];
    if (Math.min(w, h) < side) round++;
  }
  return out;
}

export function figure() {
  const scene = new Scene(it`Un rettangolo di lati 16 e 11 riempito con quadrati`);
  scene.board([Q * UNIT + 40, M * UNIT + 40], UNIT);
  const colours = ['blue', 'amber', 'green'];
  const tiles = squares(Q, M).map(({ x, y, side, round }) => {
    const box = scene.box(
      [20 + x * UNIT, 20 + y * UNIT, 0],
      [side * UNIT - 2, side * UNIT - 2, 8],
      colours[round],
    );
    const place = [20 + (x + side / 2) * UNIT, 20 + (y + side / 2) * UNIT + 8, 8];
    const text = scene.engrave(place, side > 1 ? String(side) : '', { size: 8 + 3 * side, name: 'bright' });
    return { parts: [box, text], round };
  });
  scene.engrave([20 + (Q * UNIT) / 2, 20 + M * UNIT + 16, 0], '16', { size: 16, name: 'quiet' });
  scene.plate([20 + Q * UNIT, 20 + (M * UNIT) / 2, 0], [50, 70], it`Lato 11`);
  const steps = [
    it`La lettura 11 su 16 dà la frazione 11/16, rappresentata da un rettangolo di lati 16 e 11.`,
    it`Nel rettangolo entra un quadrato di lato 11: il primo termine è 1, e l’approssimazione corrispondente è 1/1.`,
    it`Nella parte rimasta, di lati 5 e 11, entrano due quadrati di lato 5. Il secondo termine è 2, e l’approssimazione 1/(1 + 1/2) = 2/3 ha denominatore 3, che è il periodo.`,
    it`Rimane una striscia di lati 5 e 1, che contiene cinque quadrati: il terzo termine è 5 e si ritrova la frazione 11/16, il cui denominatore è troppo grande per essere un periodo modulo 7.`,
  ];
  function show(k, t) {
    for (const { parts, round } of tiles) {
      const share = round < k - 1 ? 1 : round === k - 1 ? during(t, 0, 0.9) : 0;
      for (const part of parts) part.shift([0, 0, 60 * (1 - share)]).fade(share);
    }
  }
  scene.room([20, 20, 70]);
  return { scene, steps, show };
}
