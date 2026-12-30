// Protocols, codes and ciphers: the copy that cannot be made, the four states of Bell, a surface, a threshold, the two keys.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { row } from './parts.mjs';

const S = Math.SQRT1_2;
/** The amplitudes of 00, 01, 10, 11 after a CNOT that copies the state (a, b) on a qubit in 0, and those of two copies. */
export const copied = ([a, b]) => [a, 0, 0, b];
export const twice = ([a, b]) => [a * a, a * b, b * a, b * b];
export const fidelity = (u, v) => u.reduce((sum, a, i) => sum + a * v[i], 0) ** 2;
export function copy() {
  const scene = new Scene(
    it`Ampiezze in uscita dalla CNOT a confronto con quelle di due copie dello stato di controllo`,
  );
  const { set } = row(scene, ['00', '01', '10', '11'], { gap: 86, side: 50, size: 22 });
  const plus = [S, S];
  const moments = [copied([1, 0]), copied([0, 1]), copied(plus), twice(plus)];
  const steps = [
    it`Con il bersaglio inizialmente in |0⟩, la CNOT riproduce sul bersaglio il valore di un controllo preparato nella base di calcolo. Per il controllo in |0⟩ lo stato dei due qubit rimane |00⟩.`,
    it`Se il controllo è in |1⟩, la CNOT inverte il bersaglio e trasforma |10⟩ in |11⟩.`,
    it`Se il controllo è in |+⟩, la CNOT produce uno stato di Bell in cui soltanto |00⟩ e |11⟩ hanno ampiezza diversa da zero.`,
    it`Nel prodotto di due copie di |+⟩ le quattro ampiezze varrebbero tutte 1/2. La fedeltà fra questo stato e lo stato di Bell prodotto dalla CNOT è del ${percent(fidelity(copied(plus), twice(plus)), 0)}. Per calcolarla si eleva al quadrato il modulo del prodotto scalare fra i due vettori di stato.`,
  ];
  function show(k, t) {
    const [before, now] = [moments[Math.max(0, k - 1)], moments[k]];
    now.forEach((value, i) => {
      const height = mix(before[i], value, t);
      set(i, height, height > 0.01 ? number(height, 2) : '', k === 3 ? 'green' : k === 2 ? 'amber' : 'blue');
    });
  }
  return { scene, steps, show };
}

// One row for each state; the columns are 00, 01, 10, 11.
export const BELL = [
  { name: 'Φ⁺', gate: null, amplitudes: [S, 0, 0, S] },
  { name: 'Φ⁻', gate: 'Z', amplitudes: [S, 0, 0, -S] },
  { name: 'Ψ⁺', gate: 'X', amplitudes: [0, S, S, 0] },
  { name: 'Ψ⁻', gate: 'X, Z', amplitudes: [0, S, -S, 0] },
];
export function quartet() {
  const scene = new Scene(it`Le ampiezze dei quattro stati di Bell`);
  scene.board([430, 290]);
  const rows = BELL.map(({ name, amplitudes }, r) => {
    const y = 20 + 58 * r;
    const label = scene.engrave([44, y + 24, 0], name, { size: 26 });
    const boxes = amplitudes.map((a, c) =>
      scene.column([92 + 82 * c, y, 0], [58, 46], a > 0 ? 'blue' : a < 0 ? 'amber' : '').grow(a ? 28 : 5),
    );
    return [label, ...boxes];
  });
  ['00', '01', '10', '11'].forEach((name, c) =>
    scene.engrave([121 + 82 * c, 268, 0], name, { size: 20, name: 'quiet' }),
  );
  scene.key(
    [430, 60, 0],
    [
      ['blue', it`Ampiezza +1/√2`],
      ['amber', it`Ampiezza −1/√2`],
    ],
  );
  scene.room([92, 20, 40]);
  const steps = [
    it`A partire da |00⟩ si ottiene Φ⁺ applicando H al primo qubit e poi la CNOT con il primo qubit come controllo. Una misura nella base di calcolo dà 00 oppure 11 con uguale probabilità.`,
    it`La porta Z applicata al primo qubit di Φ⁺ cambia il segno dell’ampiezza di |11⟩. Si ottiene così Φ⁻, ortogonale a Φ⁺ e con le stesse probabilità per gli esiti della misura nella base di calcolo.`,
    it`La porta X applicata al primo qubit di Φ⁺ trasforma |00⟩ in |10⟩ e |11⟩ in |01⟩. Per lo stato Ψ⁺ così ottenuto una misura nella base di calcolo dà sempre due cifre diverse.`,
    it`Applicando Z al primo qubit di Ψ⁺ si ottiene Ψ⁻. I quattro stati sono a due a due ortogonali, perciò una misura congiunta nella base di Bell li distingue con certezza.`,
  ];
  function show(k, t) {
    rows.forEach((parts, r) => {
      const share = r === k ? mix(0.6, 1, t) : r === k - 1 ? mix(1, 0.6, t) : 0.6;
      parts.forEach(part => part.fade(share));
    });
  }
  return { scene, steps, show };
}

// The surface code of distance 3: nine data qubits, numbered by rows, and eight checks.
export const CHECKS = [
  { kind: 'X', qubits: [0, 1, 3, 4], at: [0.5, 0.5] },
  { kind: 'Z', qubits: [1, 2, 4, 5], at: [0.5, 1.5] },
  { kind: 'Z', qubits: [3, 4, 6, 7], at: [1.5, 0.5] },
  { kind: 'X', qubits: [4, 5, 7, 8], at: [1.5, 1.5] },
  { kind: 'X', qubits: [1, 2], at: [-0.5, 1.5] },
  { kind: 'X', qubits: [6, 7], at: [2.5, 0.5] },
  { kind: 'Z', qubits: [0, 3], at: [0.5, -0.5] },
  { kind: 'Z', qubits: [5, 8], at: [1.5, 2.5] },
];
/** The checks of type Z that an error X on a data qubit violates. */
export const violated = qubit => CHECKS.filter(({ kind, qubits }) => kind === 'Z' && qubits.includes(qubit));
export function surface() {
  const scene = new Scene(
    it`Codice di superficie di distanza 3 con nove qubit per i dati e otto per i controlli`,
  );
  scene.board([340, 340]);
  const place = ([r, c], z = 0) => [70 + 100 * c, 70 + 100 * r, z];
  const tiles = CHECKS.map(({ kind, qubits, at: [r, c] }) => {
    // The checks on the sides cover two qubits, and are half a square.
    const [down, across] = qubits.length === 4 ? [0.5, 0.5] : r < 0 || r > 2 ? [0.25, 0.5] : [0.5, 0.25];
    const [y, x] = [r < 0 ? -0.25 : r > 2 ? 2.25 : r, c < 0 ? -0.25 : c > 2 ? 2.25 : c];
    const corner = (dr, dc) => place([y + dr * down, x + dc * across]);
    const colour = kind === 'X' ? 'blue' : 'amber';
    const tile = scene.tile([corner(-1, -1), corner(-1, 1), corner(1, 1), corner(1, -1)], colour);
    scene.engrave(place([y, x]), kind, { size: 20, name: 'bright' });
    return { kind, qubits, tile, colour };
  });
  const data = Array.from({ length: 9 }, (_, q) => scene.ball(place([Math.floor(q / 3), q % 3], 6), 10));
  scene.key(
    [340, 40, 0],
    [
      ['blue', it`Controllo di tipo X`],
      ['amber', it`Controllo di tipo Z`],
      ['red', it`Errore e controlli violati`],
    ],
  );
  const wrongs = [null, 4, 2];
  const steps = [
    it`Ai nove qubit di dati sui vertici della griglia si affiancano otto qubit ausiliari. Ciascun ausiliario serve a misurare un controllo che coinvolge quattro qubit di dati all’interno della griglia o due lungo il bordo.`,
    it`Un errore X sul qubit centrale cambia l’esito dei due controlli di tipo Z che coinvolgono quel qubit.`,
    it`Se l’errore X interessa un qubit d’angolo, cambia l’esito di un solo controllo. Il decodificatore si serve della disposizione dei controlli violati per stimare quale errore si sia verificato.`,
  ];
  function show(k, t) {
    const wrong = wrongs[k];
    const lit = wrong === null || t < 0.5 ? [] : violated(wrong).map(({ qubits }) => qubits);
    data.forEach((ball, q) => ball.colour(q === wrong && t >= 0.5 ? 'red' : ''));
    tiles.forEach(({ tile, colour, qubits }) =>
      tile.colour(lit.some(one => one.join() === qubits.join()) ? 'red' : colour),
    );
  }
  scene.room([70, 70, 30]);
  return { scene, steps, show };
}

const DISTANCES = [3, 5, 7, 9];
/** How the logical error changes with the distance d, but for a constant, when the physical error is p thresholds. */
export const logical = (p, d) => p ** ((d + 1) / 2);
export function threshold() {
  const scene = new Scene(
    it`Andamento dell’errore logico in funzione della distanza del codice per due valori dell’errore fisico`,
  );
  const { set } = row(scene, DISTANCES.map(String), { gap: 86, side: 50, size: 22 });
  const [below, over] = [2 / 3, 1.25];
  const list = p => DISTANCES.map(d => logical(p, d));
  const moments = [list(below), list(over)];
  const steps = [
    it`Nel modello il tasso di errore fisico è pari a due terzi della soglia. Tra le distanze ${DISTANCES[0]} e ${DISTANCES.at(-1)}, ogni incremento di due unità riduce l’errore logico a due terzi del valore precedente.`,
    it`Se il tasso di errore fisico è pari a 1,25 volte il valore di soglia, a ogni aumento di due unità della distanza l’altezza delle barre cresce del 25%. Le altezze possono superare l’unità perché esprimono valori relativi del modello.`,
  ];
  function show(k, t) {
    const [before, now] = [moments[Math.max(0, k - 1)], moments[k]];
    now.forEach((value, i) => {
      const height = k ? mix(before[i], value, t) : value * t;
      set(i, height / 3.1, number(height, 2), k ? 'red' : 'green');
    });
  }
  return { scene, steps, show };
}

export function keys() {
  const scene = new Scene(
    it`Un messaggio cifrato con la chiave pubblica di Bob e decifrato con quella privata`,
  );
  scene.board([560, 190]);
  scene.box([24, 45, 0], [90, 100, 46], 'blue');
  scene.box([446, 45, 0], [90, 100, 46], 'blue');
  scene.engrave([69, 95, 46], 'Alice', { size: 20, name: 'bright' });
  scene.engrave([491, 95, 46], 'Bob', { size: 20, name: 'bright' });
  const lane = [
    [130, 95, 0],
    [430, 95, 0],
  ];
  scene.wire(lane, 'track');
  scene.plate([230, 95, 0], [-70, 100], it`Linea intercettata`, 'red');
  const secret = scene.disc([491, 166, 0], 13, 8, 'amber');
  const name = scene.plate([491, 166, 8], [50, 30], it`Chiave privata`, 'amber');
  const packet = scene.packet('green');
  scene.room([69, 95, 120], [491, 95, 120]);
  const steps = [
    it`Bob genera una coppia di chiavi e mantiene segreta la chiave privata.`,
    it`Bob rende disponibile la chiave pubblica a chiunque abbia accesso al canale.`,
    it`Alice cifra il messaggio con la chiave pubblica di Bob. Sul canale di comunicazione transitano la chiave pubblica e il testo cifrato.`,
    it`Con la chiave privata corrispondente Bob decifra il testo ricevuto e recupera il messaggio di Alice.`,
  ];
  function show(k, t) {
    secret.fade(k ? 1 : t).colour(k === 3 ? 'green' : 'amber');
    name.fade(k ? 1 : t);
    if (k === 0) packet.fade(0);
    if (k === 1)
      packet
        .colour('green')
        .write(it`chiave pubblica`)
        .place([mix(430, 130, t), 95, 0]);
    if (k === 2)
      packet
        .colour('red')
        .write(it`cifrato`)
        .place([mix(130, 430, t), 95, 0]);
    if (k === 3)
      packet
        .colour('green')
        .write(it`messaggio`)
        .place([491, 95, mix(0, 56, t)]);
  }
  return { scene, steps, show };
}
