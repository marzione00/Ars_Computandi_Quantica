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
  const scene = new Scene(
    it`Dispersione di due pacchetti gaussiani liberi con uguale velocità media e diverse larghezze iniziali`,
  );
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
    it`I due pacchetti hanno la stessa velocità media e si distinguono per la dispersione iniziale delle posizioni. Nelle unità in cui ħ e la massa valgono uno, i rispettivi scarti quadratici medi sono ${say(0)[0]} e ${say(0)[1]}.`,
    it`Il pacchetto inizialmente più stretto si allarga più rapidamente dell’altro per la maggiore dispersione delle velocità. Al tempo 3 la sua larghezza è circa ${say(3)[0]} e quella dell’altro è ancora prossima a ${say(3)[1]}.`,
    it`Al tempo 6 i due pacchetti hanno la stessa larghezza, circa ${say(6)[0]}. Poiché hanno anche lo stesso centro, le densità gaussiane coincidono in ogni punto.`,
    it`Al tempo 12 la larghezza del pacchetto inizialmente più stretto è circa ${say(12)[0]} e supera quella dell’altro, pari a circa ${say(12)[1]}. I centri dei due pacchetti continuano a coincidere.`,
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
  const scene = new Scene(it`Evoluzione dell’ellisse di un pacchetto gaussiano libero nel piano delle fasi`);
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
    it`Gli assi dell’ellisse iniziale sono paralleli agli assi delle coordinate perché posizione e quantità di moto sono incorrelate. L’area dell’ellisse è circa ${told[0]} ħ.`,
    it`A parità di tempo trascorso, lo spostamento cresce con la quantità di moto. L’ellisse si inclina e si allarga lungo l’asse delle posizioni, mentre la dispersione delle quantità di moto rimane costante.`,
    it`L’ellisse allungata racchiude ancora un’area di circa ${told[2]} ħ. La sua inclinazione indica una correlazione positiva fra posizione e quantità di moto.`,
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
  const scene = new Scene(
    it`Profilo dell’intensità relativa della luce diffratta per tre larghezze della fenditura`,
  );
  const [wide, wallAt, screen] = [460, 40, 240];
  scene.board([wide, 280]);
  const middle = wide / 2;
  const halves = [0, 1].map(() => scene.column([0, wallAt, 0], [10, 12]));
  const at = (sine, height = 0) => [middle + sine * 200, screen, height * 110];
  scene.wire([at(-1), at(1)], 'axis');
  const curve = scene.wire([at(0)], 'curve blue');
  const edges = [-1, 1].map(() => scene.wire([at(0)], 'track dashed'));
  scene.plate([wide, wallAt + 6, 20], [20, -30], it`Fenditura`);
  scene.plate(at(1), [30, 30], it`sin θ`, 'blue');
  scene.room(at(0, 1.1));
  const unit = 9; // the drawing of one wavelength
  const steps = SLITS.map((width, i) => {
    const angle = number((Math.asin(1 / width) * 360) / TURN, 0);
    return [
      it`Se la fenditura è larga otto lunghezze d’onda, i primi due minimi si trovano a circa ${angle}° dall’asse, uno per lato. La loro distanza angolare misura la larghezza del massimo centrale.`,
      it`Con una fenditura larga quattro lunghezze d’onda, il massimo centrale si estende su ciascun lato dell’asse fino al primo minimo, a circa ${angle}°.`,
      it`Con una fenditura larga due lunghezze d’onda il primo minimo dista ${angle}° dall’asse. Al restringersi della fenditura aumenta dunque la dispersione delle direzioni di propagazione.`,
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
