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
  const scene = new Scene(
    it`Precessione del vettore dei valori medi dello spin intorno a un campo magnetico verticale`,
  );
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
    it`Il vettore dei valori medi dello spin forma un angolo di 60° con il campo. La probabilità di ottenere +ħ/2 è del 75% per una misura lungo il campo e di circa il ${along[0]} per una misura lungo x.`,
    it`Dopo un quarto di giro il vettore è perpendicolare all’asse x e la probabilità di ottenere +ħ/2 lungo x scende al ${along[1]}. Lungo il campo resta del 75% perché l’angolo con il campo è invariato.`,
    it`Dopo mezzo giro la componente lungo x ha segno opposto a quello iniziale e la probabilità di ottenere +ħ/2 lungo questo asse è scesa a circa il ${along[2]}.`,
    it`Dopo un giro completo il vettore dei valori medi torna nella posizione iniziale. Il cambio di segno dello spinore si manifesta nell’interferenza con un fascio di riferimento.`,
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
  const scene = new Scene(
    it`Intensità all’uscita di un interferometro per neutroni al variare dell’angolo di rotazione dello spin in un ramo`,
  );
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
    it`In assenza di campo i due fasci si ricombinano in fase e l’intensità all’uscita considerata è massima.`,
    it`Il termine d’interferenza è proporzionale al coseno di metà dell’angolo di rotazione. Per una rotazione di 180° in un ramo il termine si annulla e l’intensità si riduce alla metà del massimo.`,
    it`A 360° lo spin ha di nuovo la direzione iniziale. Il cambio di segno dello spinore rispetto al ramo di riferimento produce un’interferenza distruttiva che annulla l’intensità a questa uscita.`,
    it`Dopo una rotazione di 720° anche lo spinore riacquista il valore iniziale e i due fasci si ricombinano in fase, riportando l’intensità al massimo.`,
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
  const scene = new Scene(
    it`Traiettorie del vettore di Bloch in risonanza e per due valori dello scarto dalla pulsazione di Larmor`,
  );
  const { path, hand } = globe(scene, { names: ['x', 'y', '0'] });
  const trail = path('amber');
  const arrow = hand('blue');
  const steps = [
    it`Uno spin preparato nel livello di energia inferiore, rappresentato dal polo nord della sfera, rimane in questo stato finché agisce il solo campo statico.`,
    it`In risonanza il campo trasversale ruota alla pulsazione di Larmor. Dopo un tempo π/(2Ω), dove Ω è la pulsazione di Rabi, il vettore raggiunge l’equatore della sfera.`,
    it`Se l’impulso risonante dura π/Ω, il vettore raggiunge il polo sud e una misura dell’energia dà con certezza il valore del livello superiore.`,
    it`Quando la pulsazione del campo si discosta di Ω da quella di risonanza, il vettore raggiunge al più l’equatore e la probabilità di transizione non supera il 50%.`,
    it`Per uno scarto di 3Ω il vettore resta vicino al polo nord e la probabilità di transizione non supera il ${percent(passage(Math.PI / Math.sqrt(10), 3), 0)}, qualunque sia la durata dell’impulso.`,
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
