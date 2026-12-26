// From the phenomena to the qubit: an amplitude, a bit beside a qubit, the two kinds of phase, a reading, the times of
// coherence, a pulse, a row of ions.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { dial, gauge } from './parts.mjs';

const TURN = 2 * Math.PI;
const degrees = angle => `${number((angle * 360) / TURN, 0)}°`;
/** The angle in the plane of |0⟩ and |1⟩ of the state with amplitudes 3/5 and 4/5. */
const SLOPE = Math.atan2(4, 3);
/** The value of a list at a moment, on the way from the one before. */
const between = (list, k, t) => mix(list[Math.max(0, k - 1)], list[k], t);

export function amplitude() {
  const scene = new Scene(it`Un’ampiezza come freccia nel piano complesso, con la probabilità che ne deriva`);
  scene.board([430, 240]);
  const { at, arrow } = dial(scene, [125, 125], 92);
  scene.engrave(at(0, 1.3), it`reale`, { size: 15, name: 'quiet' });
  const hand = arrow('blue');
  const chance = gauge(scene, [310, 90], it`probabilità`);
  const lengths = [0.8, 0.8, 0.5];
  const angles = [0, TURN / 3, TURN / 3];
  const steps = [
    it`L’ampiezza è un numero complesso, rappresentato da una freccia di lunghezza ${number(lengths[0])} e direzione ${degrees(angles[0])}. Il quadrato della lunghezza, ${percent(lengths[0] ** 2, 0)}, è la probabilità.`,
    it`La fase cambia da ${degrees(angles[0])} a ${degrees(angles[1])}: la freccia ruota, la lunghezza e la probabilità restano le stesse.`,
    it`Se la lunghezza si riduce a ${number(lengths[2])} la probabilità scende a ${percent(lengths[2] ** 2, 0)}.`,
  ];
  function show(k, t) {
    const length = between(lengths, k, t);
    hand.turn(between(angles, k, t), length);
    chance(length ** 2, percent(length ** 2, 0));
  }
  return { scene, steps, show };
}

export function bit() {
  const scene = new Scene(it`Un bit con le sue due posizioni accanto a un qubit con le sue ampiezze`);
  scene.board([500, 240]);
  scene.box([30, 90, 0], [150, 60, 8]);
  const slide = scene.box([34, 94, 8], [68, 52, 26], 'amber');
  scene.engrave([64, 178, 0], '0', { size: 26 });
  scene.engrave([146, 178, 0], '1', { size: 26 });
  scene.engrave([105, 214, 0], 'bit', { size: 17, name: 'quiet' });
  const { at, arrow } = dial(scene, [360, 130], 84);
  scene.engrave(at(0, 1.34), '|0⟩', { size: 20 });
  scene.engrave(at(TURN / 4, 1.3), '|1⟩', { size: 20 });
  const hand = arrow('blue');
  const angles = [0, TURN / 4, SLOPE];
  const places = [0, 1, 1];
  const steps = [
    it`Un bit occupa una di due posizioni. Il qubit possiede due stati corrispondenti, |0⟩ e |1⟩, rappresentati da due direzioni perpendicolari.`,
    it`Il bit passa da 0 a 1 scambiando posizione, il qubit con una rotazione di un quarto di giro.`,
    it`Il qubit ammette anche ogni direzione intermedia: qui le ampiezze sono 3/5 e 4/5, e una lettura restituisce 1 con probabilità ${percent(0.64, 0)}. Il bit non ha posizioni corrispondenti.`,
  ];
  function show(k, t) {
    slide.shift([between(places, k, t) * 74, 0]);
    hand.turn(between(angles, k, t));
  }
  return { scene, steps, show };
}

/** The probability of reading 0 after a gate H, from two amplitudes of equal modulus with the given phases. */
export const zeroAfterH = (a, b) => (1 + Math.cos(a - b)) / 2;
export function phases() {
  const scene = new Scene(
    it`Le frecce delle due ampiezze di un qubit, e la probabilità dell’esito 0 dopo la porta H`,
  );
  scene.board([540, 200]);
  const hands = [90, 260].map((x, i) => {
    const { at, arrow } = dial(scene, [x, 100], 58);
    scene.engrave(at(-TURN / 4, 1.42), `|${i}⟩`, { size: 19 });
    return arrow(i ? 'amber' : 'blue');
  });
  const chance = gauge(scene, [420, 70], it`esito 0 dopo H`);
  const [first, second] = [
    [0, TURN / 4, TURN / 4],
    [0, TURN / 4, (3 * TURN) / 4],
  ];
  const steps = [
    it`Le due ampiezze hanno la stessa lunghezza e la stessa fase: dopo una porta H l’esito 0 è certo.`,
    it`Una fase globale ruota insieme le due frecce. Il loro angolo reciproco non cambia, e con esso nessuna probabilità.`,
    it`Una fase relativa ruota una sola freccia: ora le due sono opposte, e dopo la porta H l’esito 0 è impossibile.`,
  ];
  function show(k, t) {
    const [a, b] = [between(first, k, t), between(second, k, t)];
    hands[0].turn(a, Math.SQRT1_2 * 1.3);
    hands[1].turn(b, Math.SQRT1_2 * 1.3);
    chance(zeroAfterH(a, b), percent(zeroAfterH(a, b), 0));
  }
  return { scene, steps, show };
}

export function reading() {
  const scene = new Scene(it`Uno stato nel piano di |0⟩ e |1⟩ prima e dopo una lettura`);
  scene.board([480, 250]);
  const { at, arrow } = dial(scene, [130, 135], 92);
  scene.engrave(at(0, 1.32), '|0⟩', { size: 20 });
  scene.engrave(at(TURN / 4, 1.28), '|1⟩', { size: 20 });
  const old = arrow('');
  const hand = arrow('blue');
  const chances = [
    gauge(scene, [290, 80], it`esito 0`, { side: 40 }),
    gauge(scene, [380, 80], it`esito 1`, { side: 40 }),
  ];
  const angles = [SLOPE, TURN / 4, TURN / 4];
  const steps = [
    it`Con ampiezze 3/5 e 4/5 la lettura dà 0 con probabilità ${percent(0.36, 0)} e 1 con probabilità ${percent(0.64, 0)}. Quale dei due si presenterà è impossibile da prevedere.`,
    it`La lettura ha dato 1, e lo stato è diventato |1⟩. Le ampiezze precedenti non si possono più ricavare.`,
    it`Una seconda lettura immediata conferma l’esito: lo stato è già |1⟩.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    old.turn(SLOPE).fade(k ? 0.3 : 0);
    hand.turn(angle);
    const [zero, one] = [Math.cos(angle) ** 2, Math.sin(angle) ** 2];
    chances[0](zero, percent(zero, 0), 'blue');
    chances[1](one, percent(one, 0), k ? 'green' : 'blue');
  }
  return { scene, steps, show };
}

// ---- Curves on a vertical plane: x along the board, the value upwards.
const WIDE = 420;
const TALL = 130;
const curve = (of, most, from = 0, to = most) =>
  Array.from({ length: 81 }, (_, i) => {
    const x = mix(from, to, i / 80);
    return [30 + (x / most) * WIDE, 60, of(x) * TALL];
  });

const [T1, T2] = [100, 60]; // microseconds, as an example
export const left = (time, constant) => Math.exp(-time / constant);
export function times() {
  const scene = new Scene(it`La perdita di energia e la perdita di fase di un qubit nel tempo`);
  const most = 240;
  scene.board([WIDE + 60, 120]);
  scene.wire(
    [
      [30, 60, 0],
      [30, 60, TALL * 1.1],
    ],
    'axis',
  );
  const energy = scene.wire(
    curve(x => left(x, T1), most),
    'curve blue',
  );
  const phase = scene.wire(
    curve(x => left(x, T2), most),
    'curve amber',
  );
  for (const time of [0, 60, 120, 180, 240])
    scene.engrave([30 + (time / most) * WIDE, 92, 0], String(time), { size: 15, name: 'quiet' });
  scene.plate([30 + (150 / most) * WIDE, 60, left(150, T1) * TALL], [40, -40], it`Energia, T₁`, 'blue');
  scene.plate([30 + (60 / most) * WIDE, 60, left(60, T2) * TALL], [-70, 96], it`Fase, T₂`, 'amber');
  const seen = [0, T2, T1, most];
  const said = time =>
    it`Dopo ${time} microsecondi il qubit è ancora in |1⟩ con probabilità ${percent(left(time, T1), 0)}, e il contrasto dell’interferenza è ${percent(left(time, T2), 0)}.`;
  const steps = [
    it`Due qubit partono al tempo 0: uno nello stato |1⟩, l’altro in una sovrapposizione. I valori T₁ = ${T1} e T₂ = ${T2} microsecondi sono di esempio.`,
    said(T2),
    said(T1),
    said(most),
  ];
  function show(k, t) {
    const share = between(seen, k, t) / most;
    for (const wire of [energy, phase]) wire.reveal(share).fade(share > 0 ? 1 : 0);
  }
  return { scene, steps, show };
}

export const excited = angle => Math.sin(angle / 2) ** 2;
export function pulse() {
  const scene = new Scene(it`La probabilità del livello superiore in funzione della durata di un impulso`);
  const most = TURN * 1.25;
  scene.board([WIDE + 60, 120]);
  scene.wire(curve(excited, most), 'track');
  const done = scene.wire(curve(excited, most, 0, 0.01), 'curve blue');
  for (const [angle, name] of [
    [TURN / 4, 'π/2'],
    [TURN / 2, 'π'],
    [TURN, '2π'],
  ])
    scene.engrave([30 + (angle / most) * WIDE, 92, 0], name, { size: 18 });
  const packet = scene.packet('blue');
  scene.room([30, 60, TALL + 44]);
  const angles = [0, TURN / 4, TURN / 2, TURN];
  const steps = [
    it`Il qubit si trova nel livello inferiore, |0⟩, e l’impulso comincia ad agire.`,
    it`Un impulso con Ωt = π/2 porta la probabilità di |1⟩ al ${percent(excited(TURN / 4), 0)}: è una sovrapposizione con ampiezze di uguale modulo.`,
    it`Prolungato fino a π, l’impulso inverte il qubit, come la porta X.`,
    it`Con 2π il qubit è tornato al livello inferiore: la durata dell’impulso determina quale porta venga eseguita.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    done.draw(curve(excited, most, 0, Math.max(0.01, angle))).fade(angle ? 1 : 0);
    packet.write(percent(excited(angle), 0)).place([30 + (angle / most) * WIDE, 60, excited(angle) * TALL]);
  }
  return { scene, steps, show };
}

export function ions() {
  const scene = new Scene(it`Una fila di ioni sospesi fra gli elettrodi di una trappola`);
  scene.board([500, 190]);
  scene.box([20, 16, 0], [460, 26, 26]);
  const place = i => [70 + 72 * i, 95, 40];
  const row = Array.from({ length: 6 }, (_, i) => scene.ball(place(i), 11, 'blue'));
  const spring = scene.wire([place(1), place(4)], 'curve teal');
  scene.box([20, 148, 0], [460, 26, 26]);
  const beams = [1, 4].map(i => {
    const [x, y, z] = place(i);
    return scene.above(() => scene.arrow([x, y, z + 120], [x, y, z + 14], 'beam amber'));
  });
  scene.plate([420, 30, 26], [30, -40], it`Elettrodo`);
  scene.plate([70 + 72 * 4, 95, 130], [50, -10], it`Laser`, 'amber');
  const steps = [
    it`I campi elettrici tengono sospesi nel vuoto alcuni ioni, che si respingono e si dispongono in fila. Due livelli interni di ciascuno rappresentano 0 e 1.`,
    it`Un impulso laser diretto su un solo ione ne ruota lo stato: è una porta su un qubit.`,
    it`Due impulsi su ioni diversi ne accoppiano gli stati attraverso la vibrazione comune della fila, e realizzano una porta su due qubit.`,
  ];
  function show(k, t) {
    beams[0].fade(k === 1 ? t : k ? 1 : 0);
    beams[1].fade(k === 2 ? t : 0);
    spring.fade(k === 2 ? t : 0);
    row.forEach((ion, i) => ion.colour((k && i === 1) || (k === 2 && i === 4) ? 'amber' : 'blue'));
  }
  return { scene, steps, show };
}
