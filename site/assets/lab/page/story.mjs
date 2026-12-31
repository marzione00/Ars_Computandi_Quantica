// A step in words: what the operation does and what changed in this state.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { GATES } from '../../circuit/gates.mjs';
import { entropy } from '../../circuit/parts.mjs';
import { describe } from '../../circuit/drawing.mjs';

const count = state => state.probabilities().filter(p => p > 1e-9).length;
const list = names =>
  names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + it` e ` + names.at(-1);

function change({ before, after }, program) {
  const [p, q] = [before.probabilities(), after.probabilities()];
  const moved = [];
  for (let i = 0; i < before.size; i++)
    if (Math.hypot(before.re[i] - after.re[i], before.im[i] - after.im[i]) > 1e-9) moved.push(i);
  if (!moved.length) return it`La porta lascia invariato lo stato corrente.`;
  if (before.overlap(after) > 1 - 1e-10)
    return it`La porta moltiplica tutte le ampiezze per lo stesso fattore di fase. Questa fase globale lascia invariate le probabilità degli esiti di qualunque misura.`;
  if (p.every((value, i) => Math.abs(value - q[i]) < 1e-9)) {
    const names = moved.slice(0, 4).map(i => `|${before.label(i)}⟩`);
    return moved.length > 4
      ? it`La porta modifica la fase di più di quattro componenti, fra cui ${list(names)}, conservando i moduli delle ampiezze e quindi le probabilità nella base di calcolo.`
      : it`La porta modifica la fase di ${list(names)} senza alterare i moduli delle ampiezze. Le probabilità nella base di calcolo restano quindi invariate.`;
  }
  const [a, b] = [count(before), count(after)];
  let text =
    a === b
      ? it`Il numero di ampiezze non nulle rimane pari a ${a}.`
      : it`Il numero di ampiezze non nulle passa da ${a} a ${b}.`;
  if (before.n <= 6 && before.n > 1) {
    const own = state => program.qubits.map((_, wire) => entropy(state, [wire]) > 1e-6);
    const [was, is] = [own(before), own(after)];
    const bound = program.qubits.filter((_, wire) => is[wire] && !was[wire]);
    const free = program.qubits.filter((_, wire) => !is[wire] && was[wire]);
    if (bound.length > 1)
      text += it` Per effetto della porta, ciascuno dei qubit ${list(bound)} risulta entangled con il resto del registro.`;
    else if (bound.length)
      text += it` Per effetto della porta, il qubit ${bound[0]} risulta entangled con il resto del registro.`;
    if (free.length)
      text += it` L’operazione elimina l’entanglement di ${list(free)} con il resto del registro.`;
  }
  return text;
}
export function story(step, program) {
  const { op } = step;
  if (!op) return it`All’inizio dell’esecuzione tutti i qubit del registro sono nello stato |0⟩.`;
  const name = op.kind === 'gate' ? describe(op, program) : '';
  if (step.skipped)
    return it`La condizione sui bit classici non è soddisfatta, perciò il simulatore omette l’operazione.`;
  if (op.kind === 'measure') {
    const p = step.chances[step.outcome];
    const qubit = program.qubits[op.wire];
    if (step.chances[1 - step.outcome] <= 0)
      return it`La misura di ${qubit} dà ${step.outcome} con certezza e lascia invariato lo stato.`;
    // At one decimal place a nonzero probability can round to 0% or its complement to 100%.
    const rare = p < 0.5 ? step.outcome : 1 - step.outcome;
    if (step.chances[rare] <= 0.0005)
      return it`La misura di ${qubit} ha dato ${step.outcome}. Prima della misura la probabilità di ottenere ${rare} non superava lo 0,05%.`;
    return it`La misura di ${qubit} ha dato ${step.outcome}, esito che aveva probabilità ${percent(p)} subito prima della misura. Lo stato successivo si ottiene conservando le sole componenti compatibili con l’esito e normalizzando il vettore risultante.`;
  }
  if (op.kind === 'reset') return it`Il reset riporta il qubit ${program.qubits[op.wire]} nello stato |0⟩.`;
  return it`L’istruzione ${name} ${GATES[op.name].does}. ${change(step, program)}`;
}
