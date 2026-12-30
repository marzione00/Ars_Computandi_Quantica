// A cavity with a hole: the light that enters is absorbed by the walls a little at a time, and hardly ever comes out.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { along } from '../engine/space.mjs';

const ABSORBED = 0.8;
/** The part of a ray that is left after some reflections, on walls that absorb the same part of it each time. */
export const remaining = (reflections, absorbed = ABSORBED) => (1 - absorbed) ** reflections;

const [WALL, HIGH, LEVEL] = [14, 46, 24];
/** Where the ray touches the walls, after the point outside from which it comes. */
const PATH = [
  [470, 176],
  [54, 118],
  [214, 226],
  [346, 78],
];

export function figure() {
  const scene = new Scene(
    it`Assorbimento progressivo di un raggio in una cavità e radiazione termica emessa attraverso il foro`,
  );
  scene.board([480, 280]);
  const walls = [
    scene.box([40, 40, 0], [320, WALL, HIGH]),
    scene.box([40, 40 + WALL, 0], [WALL, 200 - WALL, HIGH]),
    scene.box([360 - WALL, 40, 0], [WALL, 106, HIGH]),
    scene.box([360 - WALL, 172, 0], [WALL, 68, HIGH]),
    scene.box([40 + WALL, 240 - WALL, 0], [320 - 2 * WALL, WALL, HIGH]),
  ];
  const points = PATH.map(([x, y]) => [x, y, LEVEL]);
  const [rays, out] = scene.above(() => [
    points.slice(1).map((point, i) => scene.wire([points[i], point], 'beam blue')),
    [-34, 0, 34].map(side => scene.arrow([352, 159, LEVEL], [440, 159 + side, LEVEL], 'arrow amber bold')),
  ]);
  scene.plate([353, 159, 20], [60, -70], it`Foro`, 'blue');
  scene.plate([200, 47, HIGH], [30, -34], it`Parete a temperatura uniforme`);
  const packet = scene.packet('blue');
  const steps = [
    it`Per rendere visibile l’interno della cavità si è omesso dal disegno il coperchio. Le pareti sono mantenute a temperatura uniforme e il foro costituisce l’unica apertura verso l’esterno.`,
    it`Alla prima riflessione la parete assorbe l’80% dell’energia del raggio entrato dal foro e ne riflette il restante ${percent(remaining(1), 0)}.`,
    it`La seconda parete assorbe a sua volta l’80% dell’energia che riceve, per cui al raggio riflesso rimane il ${percent(remaining(2), 0)} dell’energia iniziale.`,
    it`Dopo tre riflessioni rimane lo ${percent(remaining(3), 1)} dell’energia iniziale. Poiché solo una minima parte può uscire di nuovo dal foro, l’apertura si comporta con buona approssimazione come un corpo nero.`,
    it`Le frecce uscenti dal foro rappresentano la radiazione termica delle pareti. All’equilibrio la sua distribuzione spettrale dipende soltanto dalla temperatura della cavità.`,
  ];
  function show(k, t) {
    const touched = Math.min(k, 3);
    rays.forEach((ray, i) => {
      const share = i < touched - 1 || k === 4 ? 1 : i === touched - 1 ? t : 0;
      ray.reveal(share).fade(share ? (k === 4 ? 0.12 : Math.max(0.25, remaining(i) ** 0.35)) : 0);
    });
    const moving = k > 0 && k < 4;
    packet.write(moving ? percent(remaining(t < 1 ? k - 1 : k), k === 3 && t === 1 ? 1 : 0) : '');
    packet.place(moving ? along([points[k - 1], points[k]], t) : points[0], moving ? 1 : 0);
    walls.forEach(wall => wall.colour(k === 4 ? 'amber' : ''));
    out.forEach(arrow => arrow.fade(k === 4 ? t : 0));
  }
  return { scene, steps, show };
}
