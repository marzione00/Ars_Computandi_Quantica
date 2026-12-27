// Mathematics: a row by a column, one arrow in two bases, two states to be told apart, the eigenvectors of X, the terms
// of Bell's inequality, a mixed state.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { entropy } from '../foundations/entropy.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle, mix } from '../engine/space.mjs';
import { dial, gauge, row } from './parts.mjs';

const TURN = 2 * Math.PI;
const SLOPE = Math.atan2(4, 3);
const between = (list, k, t) => mix(list[Math.max(0, k - 1)], list[k], t);

export function product() {
  const scene = new Scene(it`Il bra di uno stato moltiplicato per il suo ket, componente per componente`);
  scene.board([520, 200]);
  const cell = (x, y, text, colour) => {
    const box = scene.box([x, y, 0], [74, 52, 12], colour);
    const name = scene.engrave([x + 37, y + 26, 12], text, { size: 19, name: 'bright' });
    return { fade: share => [box, name].forEach(part => part.fade(share)), box };
  };
  const row = [cell(24, 40, '3/5', 'amber'), cell(104, 40, '−4i/5', 'amber')];
  const column = [cell(224, 40, '3/5', 'blue'), cell(224, 98, '4i/5', 'blue')];
  const sum = cell(400, 40, '1', 'green');
  const terms = [scene.text([350, 66, 12], '9/25'), scene.text([350, 124, 12], '16/25')];
  scene.engrave([100, 150, 0], '⟨ψ|', { size: 24, name: 'amber' });
  scene.engrave([261, 176, 0], '|ψ⟩', { size: 24 });
  const steps = [
    it`Il ket è la colonna delle ampiezze, qui 3/5 e 4i/5.`,
    it`Il bra è la riga delle ampiezze coniugate: il segno della parte immaginaria si inverte.`,
    it`Ogni elemento della riga si moltiplica per quello corrispondente della colonna: 9/25 e, poiché −4i per 4i è 16, 16/25.`,
    it`La somma dei due prodotti è 1. Per qualunque stato il prodotto ⟨ψ|ψ⟩ è la somma delle probabilità.`,
  ];
  function show(k, t) {
    const seen = moment => (k > moment ? 1 : k === moment ? t : 0);
    column.forEach(one => one.fade(k ? 1 : t));
    row.forEach(one => one.fade(seen(1)));
    terms.forEach(one => one.fade(seen(2)));
    sum.fade(seen(3));
  }
  return { scene, steps, show };
}

/** The probabilities of the two outcomes of a state at an angle, in a basis turned by another angle. */
export const inBasis = (angle, basis) => [Math.cos(angle - basis) ** 2, Math.sin(angle - basis) ** 2];
export function bases() {
  const scene = new Scene(it`Lo stesso stato proiettato sugli assi di due basi`);
  scene.board([540, 260]);
  const { at, arrow } = dial(scene, [135, 140], 98);
  const turned = [0, TURN / 8];
  const axes = turned.map((angle, b) => [
    scene.wire([at(angle, 0), at(angle, 1.1)], `curve ${b ? 'amber' : 'teal'}`),
    scene.wire([at(angle + TURN / 4, 0), at(angle + TURN / 4, 1.1)], `curve ${b ? 'amber' : 'teal'}`),
  ]);
  const names = [
    ['|0⟩', '|1⟩'],
    ['|+⟩', '|−⟩'],
  ].map((pair, b) =>
    pair.map((name, i) => scene.engrave(at(turned[b] + (i * TURN) / 4, 1.28), name, { size: 18 })),
  );
  const drops = [0, 1].map(() => scene.wire([at(0), at(0)], 'track dashed'));
  arrow('blue').turn(SLOPE);
  const chances = [
    gauge(scene, [350, 90], it`primo`, { side: 40 }),
    gauge(scene, [440, 90], it`secondo`, { side: 40 }),
  ];
  const told = turned.map(basis => inBasis(SLOPE, basis).map(p => percent(p, 0)));
  const steps = [
    it`Lo stato ha ampiezze 3/5 e 4/5. Nella base di |0⟩ e |1⟩ le sue proiezioni danno le probabilità ${told[0][0]} e ${told[0][1]}.`,
    it`Nella base di |+⟩ e |−⟩ la stessa freccia dà ${told[1][0]} e ${told[1][1]}. Lo stato è lo stesso, e cambia soltanto la base nella quale viene misurato.`,
  ];
  function show(k, t) {
    axes.forEach((pair, b) => pair.forEach(axis => axis.fade(b === k ? 1 : 0.15)));
    names.forEach((pair, b) => pair.forEach(name => name.fade(b === k ? 1 : 0.6)));
    drops.forEach((drop, i) => {
      const axis = turned[k] + (i * TURN) / 4;
      drop.draw([at(SLOPE), at(axis, Math.cos(SLOPE - axis))]);
    });
    const [before, now] = [inBasis(SLOPE, turned[Math.max(0, k - 1)]), inBasis(SLOPE, turned[k])];
    chances.forEach((chance, i) => {
      const value = mix(before[i], now[i], t);
      chance(value, percent(value, 0), 'blue');
    });
  }
  return { scene, steps, show };
}

/** The best probability of telling which of two equally likely states was prepared, from the angle between them. */
export const told = angle => (1 + Math.sqrt(1 - Math.cos(angle) ** 2)) / 2;
export function overlap() {
  const scene = new Scene(
    it`Due stati nel piano delle ampiezze, il loro prodotto scalare e la possibilità di distinguerli`,
  );
  scene.board([500, 250]);
  const { at, arrow } = dial(scene, [130, 135], 94);
  arrow('blue').turn(0);
  const other = arrow('amber');
  const shadow = scene.wire([at(0), at(0)], 'track dashed');
  const values = [
    gauge(scene, [300, 85], it`prodotto`, { side: 42 }),
    gauge(scene, [400, 85], it`riconoscerli`, { side: 42 }),
  ];
  const angles = [TURN / 4, TURN / 8, TURN / 36];
  const steps = [
    it`I due stati sono perpendicolari: il prodotto scalare è 0, e una misura li distingue con certezza.`,
    it`Con un angolo di 45° il prodotto è ${number(Math.cos(TURN / 8), 3)}, e la migliore misura riconosce lo stato preparato con probabilità ${percent(told(TURN / 8), 0)}.`,
    it`Con un angolo di 10° il prodotto è ${number(Math.cos(TURN / 36), 3)}. La probabilità è ${percent(told(TURN / 36), 0)}, vicina a quella di una risposta a caso.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    other.turn(angle);
    shadow.draw([at(angle), at(0, Math.cos(angle))]);
    values[0](Math.cos(angle), number(Math.cos(angle), 2), 'teal');
    values[1](told(angle), percent(told(angle), 0));
  }
  return { scene, steps, show };
}

/** The gate X exchanges the two amplitudes: in the plane it reflects an arrow about the bisector. */
export const exchanged = angle => TURN / 4 - angle;
export function eigenvectors() {
  const scene = new Scene(
    it`Quattro stati nel piano delle ampiezze e le loro immagini attraverso la porta X`,
  );
  scene.board([330, 300]);
  const { at, arrow } = dial(scene, [165, 150], 112);
  scene.wire([at(TURN / 8, -1.1), at(TURN / 8, 1.1)], 'axis dashed');
  scene.engrave(at(0, 1.22), '|0⟩', { size: 18, name: 'quiet' });
  scene.engrave(at(TURN / 4, 1.2), '|1⟩', { size: 18, name: 'quiet' });
  const image = arrow('amber');
  const state = arrow('blue');
  scene.key(at(-TURN / 8, 1.75), [
    ['blue', it`Stato`],
    ['amber', it`Immagine attraverso X`],
  ]);
  const angles = [0, TURN / 18, TURN / 8, -TURN / 8];
  const steps = [
    it`La porta X trasforma |0⟩ in |1⟩: l’immagine ha un’altra direzione, e |0⟩ non è un autovettore.`,
    it`Uno stato a 20° viene portato a 70°. Per quasi tutte le direzioni l’immagine è diversa dallo stato.`,
    it`Lo stato |+⟩, a 45°, coincide con la propria immagine: è un autovettore, con autovalore +1.`,
    it`Lo stato |−⟩ viene rovesciato e conserva la propria retta: è un autovettore, con autovalore −1.`,
  ];
  function show(k, t) {
    const angle = between(angles, k, t);
    state.turn(angle, k === 2 && t === 1 ? 0.7 : 1);
    image.turn(exchanged(angle));
  }
  return { scene, steps, show };
}

// The four averages of the inequality, the last one with the sign it has in the sum.
const ANGLE = Math.SQRT1_2;
export const TERMS = { classical: [1, 1, 1, -1], quantum: [ANGLE, ANGLE, ANGLE, ANGLE] };
export const total = terms => terms.reduce((sum, term) => sum + term, 0);
export function inequality() {
  const scene = new Scene(it`I quattro termini della disuguaglianza di Bell e la loro somma`);
  const { set } = row(scene, ['AB', 'AB′', 'A′B', '−A′B′', 'S'], { gap: 78, side: 46, tall: 120 });
  scene.above(() =>
    scene.wire(
      [
        [336, 70, 80],
        [382, 70, 80],
        [382, 24, 80],
      ],
      'curve red',
    ),
  );
  scene.plate([382, 47, 80], [40, -40], it`Limite classico, 2`, 'red');
  scene.room([336, 24, 175]);
  const steps = [
    it`Se le quattro grandezze hanno valori fissati in anticipo, per esempio tutti uguali a 1, i termini sono 1, 1, 1 e −1. La somma S è 2, e nessuna scelta la supera.`,
    it`Una coppia di Bell dà a ciascun termine il valore ${number(ANGLE, 3)}, con il segno che compare nella somma: S raggiunge ${number(total(TERMS.quantum), 2)} e supera il limite.`,
  ];
  function show(k, t) {
    const lists = [TERMS.classical, TERMS.quantum];
    const [before, now] = [lists[Math.max(0, k - 1)], lists[k]];
    const values = now.map((value, i) => mix(before[i], value, t));
    values.forEach((value, i) => set(i, value / 3, number(value, 2), value < 0 ? 'amber' : 'blue'));
    set(4, total(values) / 3, number(total(values), 2), total(values) > 2.01 ? 'green' : 'teal');
  }
  return { scene, steps, show };
}

/** The entropy of a qubit whose arrow in the Bloch sphere has the given length. */
export const uncertainty = length => entropy((1 + length) / 2);
export function mixed() {
  const R = 92;
  const scene = new Scene(
    it`La freccia di un qubit nella sfera di Bloch, che si accorcia quando il qubit è legato ad altri`,
  );
  scene.ball([0, 0, 0], R * Math.sqrt(3 / 2), 'glass');
  for (const across of ['xy', 'xz', 'yz']) scene.wire(circle([0, 0, 0], R, { across }), 'axis');
  scene.text([0, 0, R * 1.2], '0', 'large');
  scene.text([0, 0, -R * 1.2], '1', 'large');
  const arrow = scene.arrow([0, 0, 0], [0, 0, R], 'arrow blue bold');
  const doubt = gauge(scene, [180, -40], it`entropia, in bit`, { side: 44, tall: 120 });
  scene.points([
    [0, 0, R * 1.5],
    [0, 0, -R * 1.5],
    [0, R * 1.5, 0],
  ]);
  const lengths = [1, 0.6, 0];
  const steps = [
    it`Una freccia di lunghezza 1 termina sulla superficie: il qubit possiede uno stato proprio, e la sua entropia è nulla.`,
    it`Una freccia di lunghezza 0,6 rappresenta uno stato misto. L’entropia è ${number(uncertainty(0.6), 2)} bit.`,
    it`Al centro la freccia si annulla e ogni misura dà esiti equiprobabili: è la condizione di ciascun qubit di una coppia di Bell, con entropia 1 bit.`,
  ];
  function show(k, t) {
    const length = between(lengths, k, t);
    arrow.aim([0, 0, 0], [0, R * length * 0.8, R * length * 0.6]).fade(length > 0.02 ? 1 : 0);
    doubt(uncertainty(length), number(uncertainty(length), 2), 'amber');
  }
  return { scene, steps, show };
}
