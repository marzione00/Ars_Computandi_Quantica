// The equation of Schrödinger: the wave as a curve in space, the probability that flows, a packet that falls.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { standing } from '../transition/mechanics.mjs';
import { between, wall } from '../transition/plot.mjs';

const TURN = 2 * Math.PI;
export function helix() {
  const scene = new Scene(it`Una funzione d’onda disegnata come una curva nello spazio`);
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
    it`Un’onda con quantità di moto definita è un’elica. La distanza dall’asse, e quindi la densità, è la stessa in ogni punto, e l’elica ruota su sé stessa.`,
    it`Con la quantità di moto opposta l’elica è avvolta nell’altro verso. La sola parte reale non permetterebbe di distinguere i due casi.`,
    it`Un pacchetto è un’elica limitata a una regione. La densità è diversa da zero soltanto dove la curva si allontana dall’asse.`,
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
  const scene = new Scene(it`La densità di probabilità e la corrente di una particella fra due pareti`);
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
    it`All’inizio la probabilità è concentrata a sinistra, e la corrente è nulla in ogni punto.`,
    it`Dopo un quarto di periodo la corrente verso destra è massima al centro. Alle pareti è sempre nulla, perché nessuna probabilità le attraversa.`,
    it`Dopo mezzo periodo la probabilità è a destra, e la corrente è di nuovo nulla.`,
    it`Nella seconda metà del periodo la corrente è diretta verso sinistra, e la distribuzione ritorna alla forma iniziale.`,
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
  const scene = new Scene(it`Un pacchetto d’onda in presenza di una forza uniforme`);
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
    it`Il pacchetto parte con una velocità diretta verso sinistra, mentre la forza agisce verso destra. La larghezza è ${told[0]}, in unità nelle quali ħ e la massa valgono 1.`,
    it`Il centro si arresta e torna indietro nello stesso istante della particella classica.`,
    it`Il moto è uniformemente accelerato. La larghezza è cresciuta a ${told[2]}.`,
    it`Il centro coincide ancora con la posizione classica. La larghezza, ${told[3]}, è quella che il pacchetto avrebbe senza alcuna forza.`,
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
