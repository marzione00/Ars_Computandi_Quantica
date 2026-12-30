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
  const scene = new Scene(it`Calcolo del prodotto scalare ⟨ψ|ψ⟩ a partire dalle due ampiezze complesse`);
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
    it`Nella base scelta le ampiezze 3/5 e 4i/5 formano la colonna che rappresenta il ket |ψ⟩.`,
    it`Per ottenere il bra ⟨ψ| si traspone la colonna e si coniuga ciascuna ampiezza. Il coefficiente reale 3/5 rimane invariato, mentre 4i/5 diventa −4i/5.`,
    it`I prodotti delle due ampiezze per i rispettivi complessi coniugati valgono 9/25 e 16/25. Nel secondo prodotto il fattore (−i)i vale 1.`,
    it`I due addendi rappresentano le probabilità degli esiti della misura nella base scelta. La loro somma, 9/25 + 16/25 = 1, conferma che il vettore |ψ⟩ è normalizzato.`,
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
  const scene = new Scene(it`Proiezioni dello stesso vettore di stato nelle basi di calcolo e di Hadamard`);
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
    it`Nella base di calcolo il vettore ha componenti 3/5 e 4/5. I quadrati dei loro moduli danno le probabilità di leggere 0 e 1, rispettivamente ${told[0][0]} e ${told[0][1]}.`,
    it`Nella base di Hadamard cambiano le componenti dello stesso vettore. I quadrati dei loro moduli danno ora una probabilità del ${told[1][0]} per l’esito |+⟩ e del ${told[1][1]} per l’esito |−⟩.`,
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
    it`Prodotto scalare di due stati equiprobabili e probabilità massima di distinguerli con una misura`,
  );
  scene.board([500, 250]);
  const { at, arrow } = dial(scene, [130, 135], 94);
  arrow('blue').turn(0);
  const other = arrow('amber');
  const shadow = scene.wire([at(0), at(0)], 'track dashed');
  const values = [
    gauge(scene, [300, 85], it`prodotto`, { side: 42 }),
    gauge(scene, [400, 85], it`successo`, { side: 42 }),
  ];
  const angles = [TURN / 4, TURN / 8, TURN / 36];
  const steps = [
    it`I due stati hanno la stessa probabilità di essere preparati. Se i loro vettori sono ortogonali, il prodotto scalare è nullo e una misura nella base formata dai due vettori identifica con certezza lo stato preparato.`,
    it`Quando l’angolo fra i vettori è di 45°, il prodotto scalare vale circa ${number(Math.cos(TURN / 8), 3)} e la misura ottimale identifica lo stato preparato con una probabilità di circa l’${percent(told(TURN / 8), 0)}.`,
    it`Quando l’angolo si riduce a 10° il prodotto scalare sale a circa ${number(Math.cos(TURN / 36), 3)} e la probabilità di successo scende al ${percent(told(TURN / 36), 0)}, poco al di sopra del 50% di una scelta casuale.`,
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
  const scene = new Scene(it`Azione della porta X su quattro vettori nel piano delle ampiezze reali`);
  scene.board([330, 300]);
  const { at, arrow } = dial(scene, [165, 150], 112);
  scene.wire([at(TURN / 8, -1.1), at(TURN / 8, 1.1)], 'axis dashed');
  scene.engrave(at(0, 1.22), '|0⟩', { size: 18, name: 'quiet' });
  scene.engrave(at(TURN / 4, 1.2), '|1⟩', { size: 18, name: 'quiet' });
  const image = arrow('amber');
  const state = arrow('blue');
  scene.key(at(-TURN / 8, 1.75), [
    ['blue', it`Stato`],
    ['amber', it`Immagine tramite X`],
  ]);
  const angles = [0, TURN / 18, TURN / 8, -TURN / 8];
  const steps = [
    it`La porta X scambia le componenti del vettore. Poiché manda |0⟩ nel vettore ortogonale |1⟩, lo stato |0⟩ non è un autovettore di X.`,
    it`Nel piano delle ampiezze reali lo scambio delle componenti equivale a una riflessione rispetto alla bisettrice a 45°. L’angolo del vettore con l’asse orizzontale passa così da 20° a 70°.`,
    it`La porta X lascia invariato il vettore |+⟩ perché sulla bisettrice a 45° le due componenti coincidono. Il vettore è dunque un autovettore di X con autovalore +1.`,
    it`Scambiando le due componenti di |−⟩, uguali in modulo e opposte in segno, si ottiene il vettore opposto. L’autovalore di X associato a |−⟩ è quindi −1.`,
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
  const scene = new Scene(it`I quattro contributi alla somma di Bell nella formulazione CHSH`);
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
  scene.plate([382, 47, 80], [40, -40], it`Limite locale, 2`, 'red');
  scene.room([336, 24, 175]);
  const steps = [
    it`Se A, A′, B e B′ valgono tutti 1, i quattro contributi sono 1, 1, 1 e −1. La somma S = 2 raggiunge il massimo consentito da un modello locale a variabili nascoste.`,
    it`Per la coppia di Bell e le direzioni di misura scelte, ciascuno dei quattro termini contribuisce alla somma per circa ${number(ANGLE, 3)}. Nel quarto termine il segno meno compensa il segno negativo della correlazione, per cui S vale circa ${number(total(TERMS.quantum), 2)}.`,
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
  const scene = new Scene(it`Lunghezza del vettore di Bloch ed entropia di un qubit`);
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
    it`Il vettore di lunghezza 1 termina sulla superficie della sfera di Bloch e rappresenta uno stato puro, la cui entropia è nulla.`,
    it`Per il vettore di Bloch di lunghezza 0,6 la matrice densità ha autovalori 0,8 e 0,2, dai quali si ricava un’entropia di circa ${number(uncertainty(0.6), 2)} bit.`,
    it`Al centro della sfera lo stato massimamente misto ha entropia di 1 bit e dà esiti equiprobabili in ogni base. È lo stato che si ottiene considerando separatamente ciascuno dei due qubit di una coppia di Bell.`,
  ];
  function show(k, t) {
    const length = between(lengths, k, t);
    arrow.aim([0, 0, 0], [0, R * length * 0.8, R * length * 0.6]).fade(length > 0.02 ? 1 : 0);
    doubt(uncertainty(length), number(uncertainty(length), 2), 'amber');
  }
  return { scene, steps, show };
}
