// The code with three qubits: two parities between neighbours point to the qubit that was flipped, and say nothing of
// the value that is protected. With two errors they point to the wrong one.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';

const ERRORS = [[], [0], [1], [2], [0, 1]];
/** The two parities, q2 ⊕ q1 and q1 ⊕ q0, when some qubits are flipped. */
export function syndrome(flipped) {
  const [q0, q1, q2] = [0, 1, 2].map(i => Number(flipped.includes(i)));
  return [q2 ^ q1, q1 ^ q0];
}
/** The qubit that the recovery flips: the only one that explains the parities, or none. */
export const recovered = found =>
  [0, 1, 2].find(i => String(syndrome([i])) === String(found) && found.some(Boolean)) ?? null;

export function figure() {
  const scene = new Scene(it`Sindrome di una o due inversioni nel codice a ripetizione su tre qubit`);
  scene.board([460, 240]);
  // From left to right q2, q1, q0, as in the labels.
  const x = i => 80 + 150 * (2 - i);
  const checks = [
    { between: [2, 1], at: [155, 170] },
    { between: [1, 0], at: [305, 170] },
  ];
  const wires = checks.map(({ between, at }) =>
    between.map(i =>
      scene.wire([
        [x(i), 70, 0],
        [x(i), at[1] + 20, 0],
        [at[0], at[1] + 20, 0],
      ]),
    ),
  );
  const qubits = [2, 1, 0].map(i => {
    const disc = scene.disc([x(i), 70, 0], 38, 14);
    scene.engrave([x(i), 80, 14], `q${i}`, { size: 26, name: 'bright' });
    return { i, disc, mark: scene.above(() => scene.text([x(i), 70, 44], '', 'large red')) };
  });
  const boxes = checks.map(({ at }) => {
    const box = scene.box([at[0] - 28, at[1] - 8, 0], [56, 56, 26]);
    return { box, text: scene.engrave([at[0], at[1] + 32, 26], '', { size: 30, name: 'bright' }) };
  });
  scene.plate([155 - 28, 200, 13], [-60, 50], it`Parità di q2 e q1`, 'amber');
  scene.plate([305 + 28, 190, 13], [60, 50], it`Parità di q1 e q0`, 'amber');
  scene.room([x(1), 70, 70]);
  const steps = ERRORS.map(flipped => {
    const [left, right] = syndrome(flipped);
    const fixed = recovered([left, right]);
    if (!flipped.length)
      return it`Nei due termini |000⟩ e |111⟩ le cifre di ogni coppia adiacente coincidono. I controlli restituiscono la sindrome 00 in entrambi i casi e preservano la sovrapposizione dei due termini.`;
    if (flipped.length === 1)
      return it`L’inversione di q${flipped[0]} cambia la parità delle coppie che lo contengono. Se si ammette una sola inversione, la sindrome ${left}${right} identifica senza ambiguità il qubit q${fixed} da correggere.`;
    return it`L’inversione di q0 e q1 produce la sindrome ${left}${right}, identica a quella di un’inversione del solo q${fixed}. La correzione prevista per un errore singolo inverte quindi il terzo qubit e scambia i due stati logici.`;
  });
  function show(k, t) {
    const flipped = ERRORS[k];
    const found = syndrome(flipped);
    for (const { i, disc, mark } of qubits) {
      const hit = flipped.includes(i);
      disc.colour(hit ? 'red' : 'blue');
      mark.write(hit ? 'X' : '').shift([0, 0, hit ? 50 * (1 - t) : 0]);
    }
    boxes.forEach(({ box, text }, c) => {
      const lit = t > 0.6 ? found[c] : 0;
      box.colour(lit ? 'amber' : '');
      text.write(String(lit));
      for (const wire of wires[c]) wire.colour(lit ? 'amber' : '');
    });
  }
  return { scene, steps, show };
}
