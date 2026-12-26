// Checks the answer to an exercise by comparing what the two programs do, never how they are written.
//   stato           the same final state, up to a phase common to every amplitude
//   uscita          the same probability for every classical result
//   trasformazione  the same effect on every input, up to a common phase
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { compile } from '../../circuit/compile.mjs';
import { outcomes } from '../../circuit/run.mjs';
import { State } from '../../circuit/state.mjs';

const ok = { passed: true, message: it`Corretto.` };
const no = message => ({ passed: false, message });
const same = (a, b) => a.qubits.length === b.qubits.length && a.bits.length === b.bits.length;

export function check(text, exercise) {
  const code = text.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
  for (const { refuse, demand, message } of exercise.rules)
    if ((refuse && new RegExp(refuse).test(code)) || (demand && !new RegExp(demand).test(code)))
      return no(message);
  let mine;
  try {
    mine = compile(text);
  } catch (error) {
    if (error.name !== 'ProgramError') throw error;
    return no(it`Riga ${error.line}. ` + error.message);
  }
  const right = compile(exercise.solution);
  if (!same(mine, right))
    return no(it`Le dichiarazioni dei qubit e dei bit devono rimanere quelle del testo di partenza.`);
  if (exercise.compare === 'trasformazione') return transformation(mine, right);
  const [a, b] = [outcomes(mine), outcomes(right)];
  if (exercise.compare === 'uscita') {
    const found = new Map(a.table);
    for (const [label, p] of b.table)
      if (Math.abs((found.get(label) ?? 0) - p) > 1e-6)
        return no(
          it`L’esito ${label} ha probabilità ${number(found.get(label) ?? 0, 3)}, mentre quella richiesta è ${number(p, 3)}.`,
        );
    if (a.table.length !== b.table.length) return no(it`Il programma produce esiti che non sono previsti.`);
    return ok;
  }
  if (!a.state) return no(it`L’esercizio non prevede misure intermedie.`);
  if (a.state.overlap(b.state) > 1 - 1e-9) return ok;
  const alike =
    a.table.length === b.table.length &&
    b.table.every(([label, p], i) => a.table[i][0] === label && Math.abs(a.table[i][1] - p) < 1e-6);
  return no(
    alike
      ? it`Le probabilità sono corrette, mentre le fasi sono diverse da quelle richieste.`
      : it`Lo stato finale è diverso da quello richiesto.`,
  );
}
function transformation(mine, right) {
  if ([mine, right].some(one => one.ops.some(op => op.kind !== 'gate' && op.kind !== 'barrier')))
    return no(it`L’esercizio richiede soltanto porte, senza misure.`);
  const n = right.qubits.length;
  const act = (program, state) => {
    for (const op of program.ops) if (op.kind === 'gate') state.apply(op);
    return state;
  };
  for (let i = 0; i < 2 ** n; i++) {
    const start = new State(n);
    start.re[0] = 0;
    start.re[i] = 1;
    if (act(mine, start.copy()).overlap(act(right, start.copy())) < 1 - 1e-9)
      return no(it`Con l’ingresso |${start.label(i)}⟩ il risultato è diverso da quello richiesto.`);
  }
  // The same phase for every input: it is checked on the sum of all of them.
  const sum = new State(n);
  sum.re.fill(2 ** (-n / 2));
  if (act(mine, sum.copy()).overlap(act(right, sum.copy())) < 1 - 1e-9)
    return no(
      it`La trasformazione è corretta sui singoli stati di base, mentre le fasi relative sono diverse da quelle richieste.`,
    );
  return ok;
}
