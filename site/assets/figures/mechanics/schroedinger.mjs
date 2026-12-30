// The equation of Schrödinger: the wave as a curve in space, the probability that flows, a packet that falls.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { standing } from '../transition/mechanics.mjs';
import { between, wall } from '../transition/plot.mjs';

const TURN = 2 * Math.PI;
export function helix() {
  const scene = new Scene(
    it`Parte reale e parte immaginaria della funzione d’onda lungo l’asse della posizione e corrispondente densità di probabilità`,
  );
  const [wide, r, axis, height] = [440, 42, 84, 74];
  scene.board([wide + 40, 230]);
  const along = x => 20 + wide * x;
  scene.wire(
    [
      [along(0), axis, height],
      [along(1), axis, height],
    ],
    'axis',
  );
  scene.wire(
    [
      [along(0), 190, 0],
      [along(1), 190, 0],
    ],
    'axis',
  );
  const curve = scene.wire([[along(0), axis, height]], 'curve blue');
  const density = scene.wire([[along(0), 190, 0]], 'curve amber');
  const marks = Array.from({ length: 23 }, () => scene.wire([[0, 0, 0]], 'track'));
  scene.plate([along(1), axis, height], [10, -50], it`Funzione d’onda`, 'blue');
  scene.plate([along(1), 190, 0], [10, 40], it`Densità`, 'amber');
  scene.room([along(0), axis, height + r + 14]);
  const states = [
    { turns: 4, width: 9, middle: 0.5 },
    { turns: -4, width: 9, middle: 0.5 },
    { turns: 8, width: 0.13, middle: 0.55 },
  ];
  const steps = [
    it`Per un’onda piana la fase varia linearmente con la posizione e il modulo rimane costante. L’elica ha quindi raggio costante e il quadrato del raggio dà la densità di probabilità.`,
    it`Se la quantità di moto cambia segno, l’elica si avvolge in senso opposto conservando lo stesso raggio. Rimane quindi invariata anche la densità di probabilità.`,
    it`Nel pacchetto gaussiano il raggio dell’elica si riduce con la distanza dal centro. Il suo quadrato, tracciato in ambra in funzione della posizione, dà il profilo della densità di probabilità.`,
  ];
  function show(k, t) {
    const [a, b] = [states[Math.max(0, k - 1)], states[k]];
    const turns = mix(a.turns, b.turns, k ? t : 1);
    const width = Math.exp(mix(Math.log(a.width), Math.log(b.width), k ? t : 1));
    const clock = -TURN * 0.8 * (k + t);
    const value = x => {
      const size = Math.exp(-((x - b.middle) ** 2) / (4 * width ** 2));
      const phase = TURN * turns * x + clock;
      return [size * Math.cos(phase), size * Math.sin(phase), size * size];
    };
    const place = x => {
      const [re, im] = value(x);
      return [along(x), axis + r * im, height + r * re];
    };
    const places = Array.from({ length: 401 }, (_, i) => i / 400);
    curve.draw(places.map(place));
    density.draw(places.map(x => [along(x), 190, 46 * value(x)[2]]));
    marks.forEach((mark, i) => {
      const x = (i + 0.5) / marks.length;
      mark.draw([[along(x), axis, height], place(x)]);
    });
  }
  return { scene, steps, show };
}

/** The density and the current of the sum of the first two levels in a box of width 1, with ħ = m = 1. */
export function flow(x, share) {
  const [one, two] = [standing(1, x), standing(2, x)];
  const [d1, d2] = [1, 2].map(n => Math.SQRT2 * n * Math.PI * Math.cos(n * Math.PI * x));
  const angle = TURN * share;
  return [
    (one * one + two * two) / 2 + one * two * Math.cos(angle),
    ((two * d1 - one * d2) * Math.sin(angle)) / 2,
  ];
}
export function current() {
  const scene = new Scene(
    it`Densità e corrente di probabilità per la sovrapposizione dei due livelli più bassi di una buca a pareti impenetrabili`,
  );
  const { at, points, title } = wall(scene, { to: 1, top: 3.4, wide: 420, tall: 150, depth: 130 });
  for (const x of [0, 1]) scene.wire([at(x), at(x, 3.4)], 'track');
  title(it`Posizione fra le pareti`);
  const density = scene.wire([at(0)], 'curve blue');
  const arrows = Array.from({ length: 9 }, (_, i) => {
    const x = (i + 1) / 10;
    const [px, py] = at(x);
    return { x, place: [px, py - 26, 0], arrow: scene.arrow([0, 0, 0], [1, 0, 0], 'arrow teal') };
  });
  scene.key(
    [250, 20, 205],
    [
      ['blue', it`Densità`],
      ['teal', it`Corrente`],
    ],
  );
  const shares = [0, 0.25, 0.5, 0.75];
  const steps = [
    it`All’istante iniziale la densità è maggiore nella metà sinistra della buca. La corrente di probabilità si annulla in ogni punto perché la funzione d’onda è reale.`,
    it`Dopo un quarto di periodo la corrente di probabilità è diretta verso destra e raggiunge il massimo al centro della buca. Sulle pareti impenetrabili resta nulla durante tutto il moto.`,
    it`Dopo mezzo periodo la corrente si annulla di nuovo in tutta la buca. Il profilo della densità è il riflesso di quello iniziale rispetto al centro, con il massimo nella metà destra.`,
    it`A tre quarti del periodo la densità ha di nuovo il profilo osservato dopo un quarto di periodo. La corrente è ora diretta verso sinistra e cresce la probabilità di trovare la particella in quella metà della buca.`,
  ];
  function show(k, t) {
    const share = between(shares, k, t);
    density.draw(points(x => flow(x, share)[0]));
    for (const { x, place, arrow } of arrows) {
      const length = 7.5 * flow(x, share)[1];
      const [px, py] = place;
      arrow.fade(Math.abs(length) > 1.5 ? 1 : 0).aim([px - length / 2, py, 0], [px + length / 2, py, 0]);
    }
  }
  return { scene, steps, show };
}

/** A packet pushed by a constant force, with ħ = m = 1: its middle and its width at a time. */
export const FALL = { start: 0, speed: -1.2, push: 0.9, width: 0.8 };
export const falling = time => ({
  middle: FALL.start + FALL.speed * time + (FALL.push * time * time) / 2,
  width: Math.hypot(FALL.width, time / (2 * FALL.width)),
});
export function fall() {
  const scene = new Scene(
    it`Centro e larghezza di un pacchetto gaussiano soggetto a una forza uniforme, a confronto con la traiettoria classica`,
  );
  const { at, points, title } = wall(scene, {
    from: -5,
    to: 14,
    top: 0.52,
    wide: 460,
    tall: 150,
    depth: 130,
  });
  title(it`Posizione`);
  const curve = scene.wire([at(0)], 'curve blue');
  const ball = scene.ball([0, 0, 0], 8, 'amber');
  const push = scene.arrow([0, 0, 0], [1, 0, 0], 'arrow teal bold');
  const [fx, fy] = at(1);
  push.aim([fx, fy - 26, 0], [fx + 60, fy - 26, 0]);
  scene.room(at(0, 0.56));
  scene.key(
    [330, 0, 190],
    [
      ['blue', it`Densità di probabilità`],
      ['amber', it`Particella classica`],
      ['teal', it`Forza`],
    ],
  );
  const times = [0, 4 / 3, 3, 5];
  const told = times.map(time => number(falling(time).width, 1));
  const steps = [
    it`Il centro del pacchetto si muove inizialmente verso sinistra, in verso opposto alla forza applicata. Nelle unità in cui ħ e la massa valgono uno, la larghezza iniziale è ${told[0]}.`,
    it`Nel punto di inversione si annullano insieme la velocità della particella classica e quella del centro del pacchetto. La larghezza del pacchetto continua a crescere.`,
    it`Dopo l’inversione del moto il centro del pacchetto e la particella classica procedono verso destra con la stessa accelerazione. La larghezza del pacchetto è salita a circa ${told[2]}.`,
    it`La forza uniforme modifica la traiettoria del centro e lascia invariata la legge di dispersione del pacchetto. La larghezza, circa ${told[3]}, è quella che si avrebbe allo stesso istante nel moto libero.`,
  ];
  function show(k, t) {
    const { middle, width } = falling(between(times, k, t));
    curve.draw(
      points(x => Math.exp(-((x - middle) ** 2) / (2 * width ** 2)) / (width * Math.sqrt(TURN)), -5, 14, 240),
    );
    ball.shift(at(middle));
  }
  return { scene, steps, show };
}
