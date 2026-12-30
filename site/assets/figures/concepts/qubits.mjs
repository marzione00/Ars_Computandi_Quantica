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
  const scene = new Scene(
    it`Modulo e fase di un’ampiezza nel piano complesso e probabilità dell’esito corrispondente`,
  );
  scene.board([430, 240]);
  const { at, arrow } = dial(scene, [125, 125], 92);
  scene.engrave(at(0, 1.3), it`reale`, { size: 15, name: 'quiet' });
  const hand = arrow('blue');
  const chance = gauge(scene, [310, 90], it`probabilità`);
  const lengths = [0.8, 0.8, 0.5];
  const angles = [0, TURN / 3, TURN / 3];
  const steps = [
    it`La freccia rappresenta un’ampiezza di modulo ${number(lengths[0])} e fase ${degrees(angles[0])}. Elevando al quadrato il modulo si ottiene la probabilità dell’esito corrispondente, pari al ${percent(lengths[0] ** 2, 0)}.`,
    it`Nel passaggio da ${degrees(angles[0])} a ${degrees(angles[1])} la variazione della fase fa ruotare la freccia senza modificarne la lunghezza. La probabilità dell’esito resta quindi la stessa.`,
    it`A parità di fase, se il modulo diminuisce fino a ${number(lengths[2])}, la probabilità scende al ${percent(lengths[2] ** 2, 0)}.`,
  ];
  function show(k, t) {
    const length = between(lengths, k, t);
    hand.turn(between(angles, k, t), length);
    chance(length ** 2, percent(length ** 2, 0));
  }
  return { scene, steps, show };
}

export function bit() {
  const scene = new Scene(it`Valori di un bit e stati di un qubit con ampiezze reali`);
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
    it`Ai valori 0 e 1 del bit corrispondono i due stati ortogonali |0⟩ e |1⟩ della base di calcolo. Inizialmente il bit vale 0 e il qubit si trova in |0⟩.`,
    it`Mentre il bit passa a 1, il vettore di stato ruota di un quarto di giro nel piano delle ampiezze e raggiunge |1⟩.`,
    it`Il vettore in posizione intermedia rappresenta la sovrapposizione con ampiezze 3/5 e 4/5. Il quadrato della seconda ampiezza dà la probabilità di leggere 1, pari al ${percent(0.64, 0)}.`,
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
    it`Effetto della fase relativa fra due ampiezze sulla probabilità di leggere 0 dopo la porta H`,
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
    it`Quando le due ampiezze hanno lo stesso modulo e la stessa fase, i loro contributi all’esito 0 si sommano e dopo la porta H si legge 0 con certezza.`,
    it`La rotazione simultanea delle due frecce di 90° modifica soltanto la fase globale. La differenza di fase resta nulla e dopo H si legge ancora 0 con certezza.`,
    it`Se la seconda freccia ruota di altri 180°, le due ampiezze diventano opposte e la loro somma si annulla. Dopo H si legge quindi 1 con certezza.`,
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
  const scene = new Scene(it`Stato di un qubit prima e dopo due misure consecutive nella base di calcolo`);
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
    it`Per lo stato con ampiezze 3/5 e 4/5, i quadrati dei moduli danno le probabilità dei due esiti nella base di calcolo, ${percent(0.36, 0)} per 0 e ${percent(0.64, 0)} per 1.`,
    it`In questa prova la misura dà 1 e proietta il qubit nello stato |1⟩. Lo stesso esito è possibile per stati iniziali diversi, perciò da questa sola misura non si possono ricostruire le ampiezze di partenza.`,
    it`Poiché il qubit si trova già in |1⟩, una seconda misura immediata nella stessa base dà 1 con certezza.`,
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
  const scene = new Scene(
    it`Decadimento della popolazione del livello eccitato e del contrasto d’interferenza nel tempo`,
  );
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
  scene.plate([30 + (150 / most) * WIDE, 60, left(150, T1) * TALL], [40, -40], it`Popolazione, T₁`, 'blue');
  scene.plate([30 + (60 / most) * WIDE, 60, left(60, T2) * TALL], [-70, 96], it`Contrasto, T₂`, 'amber');
  const seen = [0, T2, T1, most];
  const said = time =>
    it`Dopo ${time} microsecondi la probabilità di trovare il primo qubit in |1⟩ è scesa al ${percent(left(time, T1), 0)}, mentre il contrasto d’interferenza del secondo qubit si è ridotto al ${percent(left(time, T2), 0)} del valore iniziale.`;
  const steps = [
    it`Del primo qubit, preparato in |1⟩, si segue il rilassamento con tempo caratteristico T₁ = ${T1} μs. Per il secondo, preparato in sovrapposizione, si osserva la perdita di coerenza con tempo caratteristico T₂ = ${T2} μs.`,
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
  const scene = new Scene(it`Probabilità di eccitazione del qubit in funzione dell’area dell’impulso`);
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
    it`All’inizio dell’impulso il qubit si trova nel livello inferiore |0⟩. L’ascissa Ωt indica l’area dell’impulso fino all’istante t.`,
    it`Per Ωt = π/2 i due livelli hanno ampiezze di uguale modulo, quindi la probabilità di trovare il qubit in |1⟩ è del ${percent(excited(TURN / 4), 0)}.`,
    it`Quando l’area dell’impulso raggiunge π, il qubit passa interamente al livello eccitato |1⟩.`,
    it`Per Ωt = 2π si completa un’oscillazione e la probabilità di ritrovare il qubit nel livello iniziale torna al 100%.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    done.draw(curve(excited, most, 0, Math.max(0.01, angle))).fade(angle ? 1 : 0);
    packet.write(percent(excited(angle), 0)).place([30 + (angle / most) * WIDE, 60, excited(angle) * TALL]);
  }
  return { scene, steps, show };
}

export function ions() {
  const scene = new Scene(
    it`Catena di ioni fra gli elettrodi di una trappola e impulsi laser diretti su singoli ioni`,
  );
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
    it`Per effetto del confinamento elettrico e della repulsione reciproca, gli ioni si dispongono in fila. In ciascuno ione due livelli interni rappresentano gli stati |0⟩ e |1⟩.`,
    it`Un impulso laser diretto su un singolo ione fa ruotare lo stato del qubit e realizza così una porta a un qubit.`,
    it`Quando i due impulsi laser agiscono su ioni distinti, una vibrazione collettiva della catena permette di accoppiare gli stati interni dei due ioni e di realizzare una porta a due qubit.`,
  ];
  function show(k, t) {
    beams[0].fade(k === 1 ? t : k ? 1 : 0);
    beams[1].fade(k === 2 ? t : 0);
    spring.fade(k === 2 ? t : 0);
    row.forEach((ion, i) => ion.colour((k && i === 1) || (k === 2 && i === 4) ? 'amber' : 'blue'));
  }
  return { scene, steps, show };
}
