// What cannot be had together: the widths of position and momentum, the knowledge of the path and the fringes.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { gauge } from '../concepts/parts.mjs';
import { between } from './plot.mjs';

const bell = (x, width) => Math.exp((-x * x) / (2 * width * width));
/** The least width of the momentum, in units of h/2π, when the position has a given width. */
export const least = width => 1 / (2 * width);

export function packet() {
  const scene = new Scene(it`Le distribuzioni della posizione e della quantità di moto di una particella`);
  scene.board([470, 230]);
  const line = (y, width) =>
    Array.from({ length: 121 }, (_, i) => {
      const x = -5 + i / 12;
      return [235 + x * 42, y, 110 * bell(x, width)];
    });
  const [near, far] = [62, 168];
  for (const y of [near, far])
    scene.wire(
      [
        [25, y],
        [445, y],
      ],
      'axis',
    );
  const place = scene.wire(line(near, 1), 'curve blue');
  const speed = scene.wire(line(far, 0.5), 'curve amber');
  scene.engrave([350, near + 26, 0], it`posizione`, { size: 18 });
  scene.engrave([330, far + 28, 0], it`quantità di moto`, { size: 18 });
  scene.room([235, near, 130]);
  const widths = [1, 0.4, 2];
  const say = width => [number(width, 1), number(least(width), 2)];
  const steps = [
    it`Uno stato di minima indeterminazione: le due curve sono le distribuzioni degli esiti di molte misure. Le larghezze sono ${say(1)[0]} e ${say(1)[1]}, in unità scelte in modo che il loro prodotto non possa scendere sotto 0,5.`,
    it`Uno stato nel quale la posizione è meglio definita, ${say(0.4)[0]}, ha una quantità di moto più dispersa, ${say(0.4)[1]}.`,
    it`Nel caso opposto, con una posizione larga ${say(2)[0]}, la quantità di moto è concentrata: ${say(2)[1]}. Il prodotto è lo stesso nei tre casi.`,
  ];
  function show(k, t) {
    const width = Math.exp(between(widths.map(Math.log), k, t));
    place.draw(line(near, width));
    speed.draw(line(far, least(width)));
  }
  return { scene, steps, show };
}

/** The contrast of the fringes and the knowledge of the path, when the two marks of the path form an angle. */
export const pair = angle => ({ fringes: Math.cos(angle), path: Math.sin(angle) });
export function duality() {
  const scene = new Scene(
    it`Il contrasto delle frange e la conoscenza del cammino, legati da una circonferenza`,
  );
  scene.board([500, 250]);
  const at = angle => [40 + 180 * pair(angle).fringes, 215 - 180 * pair(angle).path, 0];
  scene.wire(
    [
      [40, 215],
      [240, 215],
    ],
    'axis',
  );
  scene.wire(
    [
      [40, 215],
      [40, 15],
    ],
    'axis',
  );
  scene.wire(
    Array.from({ length: 41 }, (_, i) => at((i / 40) * (Math.PI / 2))),
    'curve blue',
  );
  scene.engrave([130, 233, 0], it`frange`, { size: 16, name: 'quiet' });
  scene.plate([40, 90, 0], [-24, -40], it`Cammino`);
  const ray = scene.arrow([40, 215], at(0), 'arrow amber bold');
  const [fringes, path] = [
    gauge(scene, [300, 90], it`frange`, { side: 44 }),
    gauge(scene, [400, 90], it`cammino`, { side: 44 }),
  ];
  const angles = [0, Math.PI / 5, Math.PI / 2];
  const middle = pair(angles[1]);
  const steps = [
    it`Se nulla distingue i due cammini le frange hanno contrasto massimo, e un’ipotesi sul cammino percorso è corretta in metà dei casi.`,
    it`Una traccia parziale offre una conoscenza parziale: qui il ${percent(middle.path, 0)} di quella possibile, con frange ancora visibili al ${percent(middle.fringes, 0)}. I quadrati delle due quantità sommano a 1.`,
    it`Quando la traccia identifica il cammino con certezza le frange scompaiono. Fra i due estremi il passaggio è continuo.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    const now = pair(angle);
    ray.aim([40, 215, 0], at(angle));
    fringes(now.fringes, percent(now.fringes, 0), 'blue');
    path(now.path, percent(now.path, 0), 'amber');
  }
  return { scene, steps, show };
}
