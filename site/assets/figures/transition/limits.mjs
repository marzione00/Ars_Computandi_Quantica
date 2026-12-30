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
    it`Gli scarti quadratici medi della posizione e della quantità di moto valgono rispettivamente ${say(1)[0]} e ${say(1)[1]}. Il loro prodotto è 0,5, il minimo consentito nelle unità adottate.`,
    it`Il restringimento della gaussiana della posizione si accompagna all’allargamento di quella della quantità di moto. Lo scarto quadratico medio della prima scende a ${say(0.4)[0]} e quello della seconda sale a ${say(0.4)[1]}.`,
    it`Se lo scarto quadratico medio della posizione aumenta fino a ${say(2)[0]}, quello della quantità di moto si riduce a ${say(2)[1]} e il prodotto dei due scarti rimane pari a 0,5.`,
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
    it`Arco di circonferenza che lega la visibilità delle frange alla distinguibilità dei due cammini`,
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
    it`Per due cammini equiprobabili e indistinguibili la probabilità di individuare il cammino percorso è 1/2 e le frange hanno la massima visibilità.`,
    it`Nel punto intermedio dell’arco la distinguibilità dei cammini è circa il ${percent(middle.path, 0)} e la visibilità delle frange circa l’${percent(middle.fringes, 0)}. La somma dei quadrati vale esattamente 1 se si usano i valori prima dell’arrotondamento.`,
    it`All’estremo superiore dell’arco la distinguibilità raggiunge il 100%, per cui il cammino si identifica con certezza e il contrasto delle frange si annulla.`,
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
