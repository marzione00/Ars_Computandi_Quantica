// A spin in a magnetic field: the precession, the change of sign after one turn, the passage during a resonant signal.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { globe } from '../concepts/globe.mjs';
import { dial } from '../concepts/parts.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { turned } from '../phenomena/bloch.mjs';
import { between, wall } from '../transition/plot.mjs';

const TURN = 2 * Math.PI;
const UP = [0, 0, 1];
const LEANING = [Math.sqrt(3) / 2, 0, 0.5];
export function precession() {
  const scene = new Scene(it`Uno spin che descrive un cono attorno a un campo verticale`);
  const { at, path, hand } = globe(scene);
  scene.wire([at([0, 0, -1.3]), at([0, 0, 1.3])], 'curve green');
  scene.plate(at([0, 0, 1.3]), [40, -8], it`Campo`, 'green');
  const trail = path('amber');
  const shade = hand('teal');
  const arrow = hand('blue');
  const drop = scene.wire([at(UP), at(UP)], 'track dashed');
  const turns = [0, 0.25, 0.5, 1];
  const along = turns.map(share => percent((1 + LEANING[0] * Math.cos(TURN * share)) / 2, 0));
  const steps = [
    it`Lo spin forma con il campo un angolo di 60 gradi. Una misura lungo il campo lo trova verso l’alto con probabilità 75%, una lungo x con probabilità ${along[0]}.`,
    it`Dopo un quarto di giro la probabilità lungo il campo è la stessa, quella lungo x è scesa a ${along[1]}.`,
    it`Dopo mezzo giro lo spin è inclinato dalla parte opposta, e la probabilità lungo x è ${along[2]}.`,
    it`Dopo un giro i valori medi sono tornati quelli iniziali. L’ampiezza ha cambiato segno, e la figura non può mostrarlo.`,
  ];
  function show(k, t) {
    const angle = TURN * between(turns, k, t);
    const now = share => turned(LEANING, UP, -angle * share);
    const [x, y, z] = now(1);
    trail.draw(Array.from({ length: 73 }, (_, i) => now(i / 72))).fade(angle ? 1 : 0);
    arrow.aim([x, y, z]);
    shade.aim([x, y, 0]);
    drop.draw([at([x, y, z]), at([x, y, 0])]);
  }
  return { scene, steps, show };
}

/** The intensity after the two halves of the beam are joined, when one of them has turned by an angle. */
export const joined = angle => (1 + Math.cos(angle / 2)) / 2;
export function twice() {
  const scene = new Scene(it`L’intensità di un interferometro per neutroni durante due giri dello spin`);
  const { at, points, marks, title } = wall(scene, {
    to: 720,
    wide: 400,
    tall: 130,
    depth: 170,
    beside: 200,
  });
  marks([0, 360, 720], x => x + '°');
  title(it`Angolo di precessione`);
  const law = x => joined((x * TURN) / 360);
  const light = scene.wire(points(law), 'curve blue');
  const spot = scene.wire([at(0), at(0, 1)], 'track dashed');
  const { arrow } = dial(scene, [570, 88], 62);
  const hand = arrow('amber');
  scene.room(at(0, 1.15));
  const angles = [0, 180, 360, 720];
  const steps = [
    it`Senza campo le due metà del fascio sono in fase, e l’intensità è massima.`,
    it`Dopo mezzo giro lo spin ha la direzione opposta. L’intensità è la metà.`,
    it`Dopo un giro lo spin punta di nuovo nella direzione iniziale, e tuttavia le due metà si cancellano: l’ampiezza ha cambiato segno.`,
    it`Dopo un secondo giro anche l’ampiezza è quella iniziale, e l’intensità torna al massimo.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    light.draw(points(law, 0, angle, 160));
    spot.draw([at(angle), at(angle, law(angle))]);
    hand.turn(TURN / 4 - (angle * TURN) / 360);
  }
  return { scene, steps, show };
}

const FAST = 10; // the precession, compared with the turn made by the weak field
/** The vector of the spin at a time, in units of 1/Ω: seen by who turns with the field, or by who stands still. */
export function driven(time, detuning, frame = 'still') {
  const whole = Math.hypot(1, detuning);
  const inside = turned(UP, [1 / whole, 0, detuning / whole], -whole * time);
  return frame === 'still' ? turned(inside, UP, -(FAST - detuning) * time) : inside;
}
/** The probability of the other level, by the formula of Rabi. */
export const passage = (time, detuning) => {
  const whole = Math.hypot(1, detuning);
  return Math.sin((whole * time) / 2) ** 2 / whole ** 2;
};
// The difference between the two frequencies and the time at the beginning and at the end of each moment.
const RUNS = [
  [0, 0, 0],
  [0, 0, Math.PI / 2],
  [0, Math.PI / 2, Math.PI],
  [1, 0, Math.PI / Math.SQRT2],
  [3, 0, Math.PI / Math.sqrt(10)],
];
export function spiral() {
  const scene = new Scene(it`Il percorso di uno spin fra i due poli della sfera durante un segnale`);
  const { path, hand } = globe(scene, { names: ['x', 'y', '0'] });
  const trail = path('amber');
  const arrow = hand('blue');
  const steps = [
    it`Lo spin è nel livello inferiore, al polo superiore della sfera. Il campo principale, da solo, lo lascerebbe fermo.`,
    it`Un campo debole che ruota alla frequenza giusta lo allontana dal polo un poco a ogni giro. Dopo il tempo π/2Ω è sull’orizzonte.`,
    it`Continuando il segnale, dopo il tempo π/Ω lo spin è rovesciato.`,
    it`Se le due frequenze differiscono di una quantità pari a Ω, lo spin arriva a metà strada e poi torna indietro.`,
    it`Con una differenza di 3Ω si scosta appena, e la probabilità di trovarlo rovesciato non supera ${percent(passage(Math.PI / Math.sqrt(10), 3), 0)}.`,
  ];
  function show(k, t) {
    const [detuning, from, to] = RUNS[k];
    const time = mix(from, to, t);
    const count = 2 + Math.ceil(60 * time);
    trail
      .draw(Array.from({ length: count }, (_, i) => driven((time * i) / (count - 1), detuning)))
      .fade(k ? 1 : 0);
    arrow.aim(driven(time, detuning));
  }
  return { scene, steps, show };
}
