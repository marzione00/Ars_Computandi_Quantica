// The gates of the language: matrix on one target, with any number of controls. A complex number is [re, im].
import { it } from '../common/i18n.mjs';

const S = Math.SQRT1_2;
const turn = angle => [Math.cos(angle), Math.sin(angle)];
const O = [0, 0];
const I = [1, 0];
const diagonal = (a, b) => [
  [a, O],
  [O, b],
];

// U(θ, φ, λ) of OpenQASM 3.
function general(theta, phi, lambda) {
  const c = Math.cos(theta / 2);
  const s = Math.sin(theta / 2);
  const times = (k, [x, y]) => [k * x, k * y];
  return [
    [[c, 0], times(-s, turn(lambda))],
    [times(s, turn(phi)), times(c, turn(phi + lambda))],
  ];
}
const HADAMARD = [
  [
    [S, 0],
    [S, 0],
  ],
  [
    [S, 0],
    [-S, 0],
  ],
];
const X = [
  [O, I],
  [I, O],
];
const Y = [
  [O, [0, -1]],
  [[0, 1], O],
];
const rx = a => [
  [
    [Math.cos(a / 2), 0],
    [0, -Math.sin(a / 2)],
  ],
  [
    [0, -Math.sin(a / 2)],
    [Math.cos(a / 2), 0],
  ],
];
const ry = a => [
  [
    [Math.cos(a / 2), 0],
    [-Math.sin(a / 2), 0],
  ],
  [
    [Math.sin(a / 2), 0],
    [Math.cos(a / 2), 0],
  ],
];
const phase = a => diagonal(I, turn(a));

// name: { label in the drawing, params, controls, matrix(...params), does }. «swap» exchanges two wires.
export const GATES = {
  id: { label: 'I', matrix: () => diagonal(I, I), does: it`lascia invariato lo stato` },
  x: { label: 'X', matrix: () => X, does: it`scambia le ampiezze di |0⟩ e |1⟩` },
  y: { label: 'Y', matrix: () => Y, does: it`trasforma le ampiezze (α, β) in (−iβ, iα)` },
  z: { label: 'Z', matrix: () => diagonal(I, [-1, 0]), does: it`cambia il segno dell’ampiezza di |1⟩` },
  h: {
    label: 'H',
    matrix: () => HADAMARD,
    does: it`calcola la somma e la differenza delle due ampiezze e divide ciascun risultato per √2`,
  },
  s: { label: 'S', matrix: () => phase(Math.PI / 2), does: it`aumenta di 90° la fase della componente |1⟩` },
  sdg: {
    label: 'S†',
    matrix: () => phase(-Math.PI / 2),
    does: it`modifica di −90° la fase della componente |1⟩`,
  },
  t: { label: 'T', matrix: () => phase(Math.PI / 4), does: it`aumenta di 45° la fase della componente |1⟩` },
  tdg: {
    label: 'T†',
    matrix: () => phase(-Math.PI / 4),
    does: it`modifica di −45° la fase della componente |1⟩`,
  },
  p: {
    label: 'P',
    params: 1,
    matrix: phase,
    does: it`aggiunge l’angolo indicato alla fase della componente |1⟩`,
  },
  rx: { label: 'Rx', params: 1, matrix: rx, does: it`ruota il vettore di Bloch attorno all’asse x` },
  ry: { label: 'Ry', params: 1, matrix: ry, does: it`ruota il vettore di Bloch attorno all’asse y` },
  rz: {
    label: 'Rz',
    params: 1,
    matrix: a => diagonal(turn(-a / 2), turn(a / 2)),
    does: it`ruota il vettore di Bloch attorno all’asse z`,
  },
  U: {
    label: 'U',
    params: 3,
    matrix: general,
    does: it`applica a un qubit la trasformazione unitaria definita dai tre angoli`,
  },
  cx: {
    label: 'X',
    controls: 1,
    matrix: () => X,
    does: it`inverte il qubit bersaglio nelle componenti in cui il controllo vale 1`,
  },
  cy: {
    label: 'Y',
    controls: 1,
    matrix: () => Y,
    does: it`applica Y al bersaglio nelle componenti in cui il controllo vale 1`,
  },
  cz: {
    label: 'Z',
    controls: 1,
    matrix: () => diagonal(I, [-1, 0]),
    does: it`cambia il segno dell’ampiezza di |11⟩`,
  },
  ch: {
    label: 'H',
    controls: 1,
    matrix: () => HADAMARD,
    does: it`applica H al bersaglio nelle componenti in cui il controllo vale 1`,
  },
  cp: {
    label: 'P',
    params: 1,
    controls: 1,
    matrix: phase,
    does: it`aggiunge l’angolo indicato alla fase della componente |11⟩`,
  },
  cry: {
    label: 'Ry',
    params: 1,
    controls: 1,
    matrix: ry,
    does: it`applica Ry al bersaglio nelle componenti in cui il controllo vale 1`,
  },
  crx: {
    label: 'Rx',
    params: 1,
    controls: 1,
    matrix: rx,
    does: it`applica Rx al bersaglio nelle componenti in cui il controllo vale 1`,
  },
  crz: {
    label: 'Rz',
    params: 1,
    controls: 1,
    matrix: a => diagonal(turn(-a / 2), turn(a / 2)),
    does: it`applica Rz al bersaglio nelle componenti in cui il controllo vale 1`,
  },
  ccx: {
    label: 'X',
    controls: 2,
    matrix: () => X,
    does: it`inverte il bersaglio nelle componenti in cui entrambi i controlli valgono 1`,
  },
  swap: { label: '×', swap: true, does: it`scambia gli stati dei due qubit` },
  cswap: {
    label: '×',
    swap: true,
    controls: 1,
    does: it`scambia i due qubit bersaglio nelle componenti in cui il controllo vale 1`,
  },
};
GATES.phase = GATES.p;
GATES.cphase = GATES.cp;
GATES.CX = GATES.cx;
export const arity = gate => (gate.controls ?? 0) + (gate.swap ? 2 : 1);

export const adjoint = m => [
  [
    [m[0][0][0], -m[0][0][1]],
    [m[1][0][0], -m[1][0][1]],
  ],
  [
    [m[0][1][0], -m[0][1][1]],
    [m[1][1][0], -m[1][1][1]],
  ],
];
const near = ([a, b]) => a * a + b * b < 1e-20;
export const isDiagonal = m => near(m[0][1]) && near(m[1][0]);
