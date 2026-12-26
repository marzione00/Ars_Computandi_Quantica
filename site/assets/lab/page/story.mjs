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
  if (!moved.length) return it`Su questo stato la porta non produce alcun effetto.`;
  if (before.overlap(after) > 1 - 1e-10)
    return it`Cambia soltanto una fase comune a tutte le componenti, che nessuna misura può rivelare.`;
  if (p.every((value, i) => Math.abs(value - q[i]) < 1e-9)) {
    const names = moved.slice(0, 4).map(i => `|${before.label(i)}⟩`);
    return moved.length > 4
      ? it`Le probabilità rimangono invariate, ed è cambiata la fase di ${list(names)} e di altri stati.`
      : it`Le probabilità rimangono invariate, ed è cambiata la fase di ${list(names)}.`;
  }
  const [a, b] = [count(before), count(after)];
  let text =
    a === b
      ? it`Le ampiezze diverse da zero restano ${a}.`
      : it`Le ampiezze diverse da zero passano da ${a} a ${b}.`;
  if (before.n <= 6 && before.n > 1) {
    const own = state => program.qubits.map((_, wire) => entropy(state, [wire]) > 1e-6);
    const [was, is] = [own(before), own(after)];
    const bound = program.qubits.filter((_, wire) => is[wire] && !was[wire]);
    const free = program.qubits.filter((_, wire) => !is[wire] && was[wire]);
    if (bound.length > 1) text += it` Ora ${list(bound)} sono entangled.`;
    else if (bound.length) text += it` Ora anche ${bound[0]} è entangled con gli altri.`;
    if (free.length) text += it` L’entanglement di ${list(free)} con gli altri qubit è cessato.`;
  }
  return text;
}
export function story(step, program) {
  const { op } = step;
  if (!op) return it`Tutti i qubit valgono 0, lo stato da cui ha inizio ogni programma.`;
  const name = op.kind === 'gate' ? describe(op, program) : '';
  if (step.skipped) return it`La condizione sui bit classici non è soddisfatta, e l’operazione viene omessa.`;
  if (op.kind === 'measure') {
    const p = step.chances[step.outcome];
    const qubit = program.qubits[op.wire];
    return p > 1 - 1e-9
      ? it`La misura di ${qubit} dà ${step.outcome} con certezza, e lascia lo stato invariato.`
      : it`La misura di ${qubit} dà ${step.outcome}, un esito che aveva probabilità ${percent(p)}. Le componenti incompatibili si annullano, e le altre vengono normalizzate.`;
  }
  if (op.kind === 'reset') return it`${program.qubits[op.wire]} viene riportato a 0.`;
  return `${name}: ${GATES[op.name].does}. ${change(step, program)}`;
}
