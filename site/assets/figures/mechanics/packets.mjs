// The free particle: two packets that spread, the region that a packet fills in the phase plane, a slit.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { between, wall } from '../transition/plot.mjs';
import { area } from './phase.mjs';

const TURN = 2 * Math.PI;
/** The width of a free packet at a time, with ħ = m = 1. */
export const spread = (start, time) => Math.hypot(start, time / (2 * start));
const bell = (x, middle, width) =>
  Math.exp(-((x - middle) ** 2) / (2 * width ** 2)) / (width * Math.sqrt(TURN));
const STARTS = [1, 3];
const SPEED = 2;
export function widening() {
  const scene = new Scene(it`Due pacchetti che si muovono con la stessa velocità e si allargano`);
  const { at, points, title } = wall(scene, {
    from: -9,
    to: 42,
    top: 0.42,
    wide: 500,
    tall: 160,
    depth: 130,
  });
  title(it`Posizione`);
  const curves = ['blue', 'amber'].map(colour => scene.wire([at(0)], `curve ${colour}`));
  scene.key(
    [330, 0, 190],
    [
      ['blue', it`Stretto all’inizio`],
      ['amber', it`Largo all’inizio`],
    ],
  );
  scene.room(at(0, 0.44));
  const times = [0, 3, 6, 12];
  const say = time => STARTS.map(start => number(spread(start, time), 1));
  const steps = [
    it`I due pacchetti hanno larghezze ${say(0)[0]} e ${say(0)[1]}, in unità nelle quali ħ e la massa valgono 1, e la stessa velocità media.`,
    it`Il più stretto contiene velocità più diverse fra loro, e si allarga rapidamente: la sua larghezza è ${say(3)[0]}, quella dell’altro è ancora ${say(3)[1]}.`,
    it`Al tempo 6 le larghezze sono uguali, ${say(6)[0]}.`,
    it`In seguito il pacchetto che era più stretto è il più largo: ${say(12)[0]} contro ${say(12)[1]}. I centri hanno percorso la stessa distanza.`,
  ];
  function show(k, t) {
    const time = between(times, k, t);
    curves.forEach((curve, i) =>
      curve.draw(points(x => bell(x, SPEED * time, spread(STARTS[i], time)), -9, 42, 300)),
    );
  }
  return { scene, steps, show };
}

const CLOUD = { width: 0.8, speed: 1.1 };
/** The line that encloses the states within one deviation from the middle, after a time. */
export const cloud = time =>
  Array.from({ length: 120 }, (_, i) => {
    const angle = (TURN * i) / 120;
    const p = CLOUD.speed + Math.sin(angle) / (2 * CLOUD.width);
    return [CLOUD.width * Math.cos(angle) + p * time, p];
  });
export function region() {
  const scene = new Scene(it`La regione del piano delle fasi occupata da un pacchetto libero`);
  const [ux, up] = [52, 88];
  scene.board([480, 270]);
  const at = ([x, p]) => [70 + ux * x, 222 - up * p, 0];
  scene.wire([at([-1.1, 0]), at([7.6, 0])], 'axis');
  scene.wire([at([0, -0.3]), at([0, 2.3])], 'axis');
  const shape = scene.tile(cloud(0).map(at), 'blue');
  const rulers = [scene.wire([at([0, 0])], 'curve teal'), scene.wire([at([0, 0])], 'curve amber')];
  scene.plate(at([7.6, 0]), [20, 30], it`Posizione`, 'teal');
  scene.plate(at([0, 2.3]), [-40, -30], it`Quantità di moto`, 'amber');
  const times = [0, 1.5, 4];
  const told = times.map(time => number(area(cloud(time)), 2));
  const steps = [
    it`All’inizio posizione e quantità di moto sono indipendenti. La regione è un’ellisse con area ${told[0]}, in unità di ħ.`,
    it`Gli stati con quantità di moto maggiore avanzano di più, e la regione si inclina. L’altezza è costante, la larghezza cresce.`,
    it`L’ellisse è lunga e sottile, con area ${told[2]}. Chi trova la particella più avanti sa che la sua quantità di moto è maggiore: le due grandezze sono diventate correlate.`,
  ];
  function show(k, t) {
    const time = between(times, k, t);
    shape.draw(cloud(time).map(at));
    const middle = CLOUD.speed * time;
    const wide = spread(CLOUD.width, time);
    const tall = 1 / (2 * CLOUD.width);
    rulers[0].draw([at([middle - wide, -0.12]), at([middle + wide, -0.12])]);
    rulers[1].draw([at([-0.18, CLOUD.speed - tall]), at([-0.18, CLOUD.speed + tall])]);
  }
  return { scene, steps, show };
}

const SLITS = [8, 4, 2];
/** The intensity behind a slit, as a part of the greatest: the width is in wavelengths, the place is sin θ. */
export function behind(width, sine) {
  const angle = Math.PI * width * sine;
  return Math.abs(angle) < 1e-9 ? 1 : (Math.sin(angle) / angle) ** 2;
}
export function slit() {
  const scene = new Scene(it`L’onda diffratta da una fenditura di tre larghezze`);
  const [wide, wallAt, screen] = [460, 40, 240];
  scene.board([wide, 280]);
  const middle = wide / 2;
  const halves = [0, 1].map(() => scene.column([0, wallAt, 0], [10, 12]));
  const at = (sine, height = 0) => [middle + sine * 200, screen, height * 110];
  scene.wire([at(-1), at(1)], 'axis');
  const curve = scene.wire([at(0)], 'curve blue');
  const edges = [-1, 1].map(() => scene.wire([at(0)], 'track dashed'));
  scene.plate([wide, wallAt + 6, 20], [20, -30], it`Fenditura`);
  scene.plate(at(1), [30, 30], it`Direzione`, 'blue');
  scene.room(at(0, 1.1));
  const unit = 9; // the drawing of one wavelength
  const steps = SLITS.map((width, i) => {
    const angle = number((Math.asin(1 / width) * 360) / TURN, 0);
    return [
      it`Con una fenditura larga 8 lunghezze d’onda il primo zero si trova a ${angle}°, e quasi tutta l’intensità è concentrata in avanti.`,
      it`Dimezzando la larghezza il massimo centrale si allarga, fino a ${angle}°.`,
      it`Con 2 lunghezze d’onda il primo zero è a ${angle}°. Localizzare meglio la particella ha reso più incerta la sua quantità di moto trasversale.`,
    ][i];
  });
  function show(k, t) {
    const width = Math.exp(between(SLITS.map(Math.log), k, t));
    const gap = (width * unit) / 2;
    halves[0].lay([0, wallAt], [middle - gap, 12], 44);
    halves[1].lay([middle + gap, wallAt], [middle - gap, 12], 44);
    curve.draw(
      Array.from({ length: 321 }, (_, i) => {
        const sine = -1 + i / 160;
        return at(sine, behind(width, sine));
      }),
    );
    edges.forEach((edge, i) => {
      const sign = i ? 1 : -1;
      edge.draw([[middle + sign * gap, wallAt + 12, 0], at(sign / width)]);
    });
  }
  return { scene, steps, show };
}
