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
    return it`Tutte le ampiezze acquistano la stessa fase globale, che non influisce sulle probabilità di alcuna misura.`;
  if (p.every((value, i) => Math.abs(value - q[i]) < 1e-9)) {
    const names = moved.slice(0, 4).map(i => `|${before.label(i)}⟩`);
    return moved.length > 4
      ? it`La fase cambia per più di quattro componenti, fra cui ${list(names)}. Le probabilità nella base di calcolo restano invariate.`
      : it`La variazione di fase interessa ${list(names)} e lascia invariate le probabilità nella base di calcolo.`;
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
      text += it` Dopo la porta, ciascuno dei qubit ${list(bound)} è entangled con il resto del registro.`;
    else if (bound.length)
      text += it` Dopo la porta, il qubit ${bound[0]} è entangled con il resto del registro.`;
    if (free.length)
      text += it` L’operazione elimina l’entanglement di ${list(free)} con il resto del registro.`;
  }
  return text;
}
export function story(step, program) {
  const { op } = step;
  if (!op) return it`All’inizio dell’esecuzione ogni qubit si trova nello stato |0⟩.`;
  const name = op.kind === 'gate' ? describe(op, program) : '';
  if (step.skipped)
    return it`L’operazione viene omessa perché la condizione sui bit classici non è soddisfatta.`;
  if (op.kind === 'measure') {
    const p = step.chances[step.outcome];
    const qubit = program.qubits[op.wire];
    return p > 1 - 1e-9
      ? it`La misura di ${qubit} dà ${step.outcome} con certezza e lascia invariato lo stato.`
      : it`La misura di ${qubit} dà ${step.outcome}, esito che prima della misura aveva probabilità ${percent(p)}. Per ottenere il nuovo stato si conservano le componenti compatibili con l’esito e si normalizza il vettore risultante.`;
  }
  if (op.kind === 'reset')
    return it`Dopo il reset il qubit ${program.qubits[op.wire]} si trova nello stato |0⟩.`;
  return it`L’istruzione ${name} ${GATES[op.name].does}. ${change(step, program)}`;
}
