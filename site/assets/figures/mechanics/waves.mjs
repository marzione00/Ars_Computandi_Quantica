// Waves on a string: a pulse that comes back upside down, a plucked string, a group of waves on deep water.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { between, wall } from '../transition/plot.mjs';

const pulse = x => Math.exp(-((x / 0.07) ** 2));
/** A string that begins at 0 and has no other end: a pulse goes to the left and comes back. The speed is 1. */
export const returning = (x, time, from = 0.62) => pulse(x - from + time) - pulse(-x - from + time);
export function reflection() {
  const scene = new Scene(it`Riflessione di un impulso gaussiano all’estremo fisso di una corda`);
  const { points, at } = wall(scene, { to: 1, top: 1, wide: 440, tall: 78, depth: 110 });
  const lift = list => list.map(([x, y, z]) => [x, y, z + 96]);
  const [post] = [at(0)];
  scene.box([post[0] - 9, post[1] - 9, 0], [18, 18, 112]);
  scene.wire(lift([at(0), at(1)]), 'axis');
  const string = scene.wire(lift([at(0)]), 'curve blue');
  scene.room(...lift([at(0.6, 1.15), at(0.6, -1.05)]));
  const times = [0, 0.4, 0.62, 1.1];
  const steps = [
    it`L’impulso si propaga verso sinistra, dove un vincolo mantiene l’estremo della corda nella posizione di equilibrio.`,
    it`Finché è lontano dal vincolo, l’impulso conserva il profilo iniziale perché tutte le sue componenti si propagano alla stessa velocità.`,
    it`Nell’istante in cui il centro dell’impulso raggiunge il vincolo, i profili dell’onda incidente e di quella riflessa sono opposti e lo spostamento si annulla lungo tutta la corda.`,
    it`L’impulso riflesso si propaga verso destra conservando la larghezza e l’ampiezza dell’impulso incidente. La riflessione all’estremo fisso inverte il segno dello spostamento.`,
  ];
  function show(k, t) {
    const time = between(times, k, t);
    string.draw(lift(points(x => returning(x, time), 0, 1, 200)));
  }
  return { scene, steps, show };
}

/** A plucked string between 0 and 1, at a time counted in halves of the period. */
export function plucked(x, time, place = 1 / 3) {
  const first = s => {
    const turned = ((s % 2) + 2) % 2;
    const [y, sign] = turned > 1 ? [2 - turned, -1] : [turned, 1];
    return sign * (y < place ? y / place : (1 - y) / (1 - place));
  };
  return (first(x - time) + first(x + time)) / 2;
}
export function string() {
  const scene = new Scene(it`Quattro profili di una corda pizzicata a un terzo della lunghezza`);
  const { points, at } = wall(scene, { to: 1, top: 1, wide: 420, tall: 84, depth: 110 });
  const lift = list => list.map(([x, y, z]) => [x, y, z + 104]);
  for (const x of [0, 1]) {
    const [px, py] = at(x);
    scene.box([px - 9, py - 9, 0], [18, 18, 116]);
  }
  scene.wire(lift([at(0), at(1)]), 'axis');
  const start = scene.wire(lift(points(x => plucked(x, 0), 0, 1, 210)), 'track dashed');
  const now = scene.wire(lift([at(0)]), 'curve blue');
  scene.room(...lift([at(1 / 3, 1.1), at(2 / 3, -1.05)]));
  const times = [0, 0.2, 0.5, 1];
  const steps = [
    it`Il tratteggio indica il profilo iniziale della corda, sollevata a un terzo della distanza fra i due estremi fissi e lasciata libera con velocità nulla.`,
    it`Dal vertice del profilo iniziale si propagano in versi opposti due spigoli con velocità di modulo v. Il tratto di corda fra i due spigoli rimane rettilineo durante il moto.`,
    it`Dopo un quarto di periodo della fondamentale, lo spigolo diretto a sinistra ha già raggiunto il vincolo e si è riflesso, mentre l’altro si avvicina all’estremo destro.`,
    it`Dopo mezzo periodo il vertice si trova sotto la posizione di equilibrio, a due terzi della lunghezza della corda a partire dall’estremo sinistro. Nella seconda metà del periodo si ritrovano gli stessi profili in ordine inverso.`,
  ];
  function show(k, t) {
    start.fade(k ? 0.8 : 0);
    const time = between(times, k, t);
    now.draw(lift(points(x => plucked(x, time), 0, 1, 210)));
  }
  return { scene, steps, show };
}

// ---- A group of waves on deep water: ω = √k, with k around 1.
const [MIDDLE, SPREAD] = [1, 0.06];
const COMPONENTS = Array.from({ length: 61 }, (_, i) => {
  const k = MIDDLE + ((i - 30) / 30) * 4 * SPREAD;
  return [k, Math.exp(-((k - MIDDLE) ** 2) / (2 * SPREAD ** 2))];
});
const WHOLE = COMPONENTS.reduce((sum, [, a]) => sum + a, 0);
/** The height of the water, and that of the profile that encloses it. */
export function group(x, time) {
  let [re, im] = [0, 0];
  for (const [k, a] of COMPONENTS) {
    const phase = k * x - Math.sqrt(k) * time;
    re += a * Math.cos(phase);
    im += a * Math.sin(phase);
  }
  return [re / WHOLE, Math.hypot(re, im) / WHOLE];
}
export function packet() {
  const scene = new Scene(it`Velocità di una cresta e dell’inviluppo di un gruppo di onde in acqua profonda`);
  const { points, at } = wall(scene, { from: -45, to: 85, top: 1, wide: 520, tall: 62, depth: 110 });
  const lift = list => list.map(([x, y, z]) => [x, y, z + 84]);
  scene.wire(lift([at(-45), at(85)]), 'axis');
  const profile = scene.wire(lift([at(0)]), 'track dashed');
  const water = scene.wire(lift([at(0)]), 'curve blue');
  const crest = scene.ball([0, 0, 0], 7, 'amber');
  scene.room(...lift([at(0, 1.2), at(0, -1.1)]));
  const start = -4 * Math.PI; // two crests behind the middle
  const times = [0, 20, 55];
  const steps = [
    it`All’istante iniziale il centro dell’inviluppo coincide con l’origine. La sfera indica una cresta dell’onda centrale che si trova due lunghezze d’onda a sinistra dell’origine.`,
    it`La cresta indicata dalla sfera ha quasi raggiunto il centro dell’inviluppo perché in acqua profonda la velocità di fase delle onde di gravità è doppia della velocità di gruppo.`,
    it`Superato il centro del pacchetto, la cresta si sposta verso la parte anteriore dell’inviluppo, dove l’ampiezza diminuisce.`,
  ];
  function show(k, t) {
    const time = mix(times[Math.max(0, k - 1)], times[k], t);
    water.draw(lift(points(x => group(x, time)[0], -45, 85, 520)));
    profile.draw(lift(points(x => group(x, time)[1], -45, 85, 200)));
    // The crest is where the phase of the middle wave has not changed.
    const place = start + time;
    crest.shift(lift([at(place, group(place, time)[0])])[0]);
  }
  return { scene, steps, show };
}
