// Checks the answer to an exercise against its explicit constraints and the behaviour of the reference program.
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
    return no(it`Riga ${error.line}. ` + [error.message, error.hint].filter(Boolean).join(' '));
  }
  const right = compile(exercise.solution);
  if (!same(mine, right))
    return no(
      it`Mantieni invariati sia il numero di qubit sia quello di bit classici del programma iniziale.`,
    );
  for (const rule of exercise.rules) {
    if (rule.after === undefined && !allowed(mine, rule)) return no(rule.message);
    if (rule.after !== undefined && !completion(mine, right, compile(exercise.start), rule, exercise.compare))
      return no(rule.message);
  }
  if (exercise.compare === 'trasformazione') return transformation(mine, right);
  const [a, b] = [outcomes(mine), outcomes(right)];
  if (exercise.compare === 'uscita') {
    const found = new Map(a.table);
    for (const [label, p] of b.table)
      if (Math.abs((found.get(label) ?? 0) - p) > 1e-6)
        return no(
          it`Per l’esito ${label} il programma dà una probabilità pari a ${number(found.get(label) ?? 0, 3)}, mentre quella richiesta è ${number(p, 3)}.`,
        );
    if (a.table.length !== b.table.length)
      return no(it`Il programma assegna una probabilità positiva anche a esiti esclusi dall’esercizio.`);
    return ok;
  }
  if (!a.state)
    return no(
      it`Una misura intermedia o un reset ha generato più rami di esecuzione. Il correttore può confrontare gli stati finali soltanto se l’esecuzione segue un unico ramo.`,
    );
  if (a.state.overlap(b.state) > 1 - 1e-9) return ok;
  const alike =
    a.table.length === b.table.length &&
    b.table.every(([label, p], i) => a.table[i][0] === label && Math.abs(a.table[i][1] - p) < 1e-6);
  return no(
    alike
      ? it`Le probabilità nella base di calcolo coincidono con quelle richieste. Controlla le fasi relative fra le ampiezze.`
      : it`Lo stato finale è diverso da quello richiesto.`,
  );
}

// A CNOT can be written in three ways. A negative or additional control changes the gate.
function gateName(op) {
  if (op.controls.length === 0) return op.name;
  if (op.controls.length === 1 && op.controls[0].on && ['x', 'cx', 'CX'].includes(op.name)) return 'cx';
  return null;
}

// Count logical layers from dependencies on wires, not from crossings in the drawing.
function allowed(program, rule) {
  if (!rule.gates && rule.count === undefined && rule.depth === undefined) return true;
  const layers = program.qubits.map(() => 0);
  let count = 0;
  for (const op of program.ops) {
    if (op.kind === 'barrier') {
      layers.fill(Math.max(...layers));
      continue;
    }
    if (op.kind !== 'gate' || op.condition) return false;
    if (rule.gates && !rule.gates.includes(gateName(op))) return false;
    count++;
    const wires = [...op.targets, ...op.controls.map(c => c.wire)];
    const layer = 1 + Math.max(...wires.map(i => layers[i]));
    for (const wire of wires) layers[wire] = layer;
  }
  return (
    (rule.count === undefined || count === rule.count) &&
    (rule.depth === undefined || Math.max(...layers) === rule.depth)
  );
}

const act = (ops, state) => {
  for (const op of ops) if (op.kind === 'gate') state.apply(op);
  return state;
};

// Compare the fixed parts after expansion. Ignore comments, lines, grouping and notation for angles.
function sameOperation(a, b) {
  if (a.kind !== b.kind || a.condition || b.condition) return false;
  if (a.kind !== 'gate') return a.wire === b.wire && a.bit === b.bit;
  return (
    a.swap === b.swap &&
    a.targets.join() === b.targets.join() &&
    a.controls.length === b.controls.length &&
    a.controls.every(({ wire, on }, i) => wire === b.controls[i].wire && on === b.controls[i].on) &&
    (a.swap || a.matrix.flat(2).every((x, i) => Math.abs(x - b.matrix.flat(2)[i]) < 1e-10))
  );
}

function completion(mine, right, start, rule, compare) {
  const { after, controls } = rule;
  const fixed = start.ops.filter(op => op.kind !== 'barrier');
  const end = fixed.length - after;
  const cut = program => {
    const ops = program.ops.filter(op => op.kind !== 'barrier');
    if (
      ops.length <= fixed.length ||
      !fixed.every((op, i) => sameOperation(op, ops[i < after ? i : i + ops.length - fixed.length]))
    )
      return null;
    return ops.slice(after, ops.length - end);
  };
  const given = cut(mine);
  const wanted = cut(right);
  if (!given || !wanted) return false;
  const block = { ...mine, ops: given };
  if (!allowed(block, rule)) return false;
  if (rule.input !== undefined || rule.compare === 'stato') {
    if (given.some(op => op.kind !== 'gate' || op.condition)) return false;
    // The final state of the complete circuit is checked in check() after all rules.
    if (rule.compare === 'stato') return compare === 'stato';
    const wire = start.qubits.indexOf(rule.input);
    return wire >= 0 && sameOnQubit(given, wanted, start.qubits.length, wire, false);
  }
  // Compare the full transformation, including relative phases across inputs.
  if (rule.target === undefined || rule.complement !== undefined) {
    if (given.some(op => op.condition)) return false;
    const reference = { ...right, ops: wanted };
    if (rule.complement === undefined) return transformation(block, reference).passed;
    // A Boolean oracle and its complement differ by a single X on the output.
    const wire = start.qubits.indexOf(rule.complement);
    if (wire < 0) return false;
    return transformation(block, reference).passed || transformation(block, reference, wire).passed;
  }
  const target = start.qubits.indexOf(rule.target);
  if (
    given.some(
      op =>
        op.kind !== 'gate' ||
        op.condition ||
        op.targets.length !== 1 ||
        op.targets[0] !== target ||
        op.controls.some(({ wire }) => !controls.includes(start.qubits[wire])),
    )
  )
    return false;

  return sameOnQubit(given, wanted, start.qubits.length, target, true);
}

// |0> and |1> check the basis vectors, |+> checks their relative phase.
// For an encoder the other wires start at zero. For controlled corrections
// each fixed assignment of the other wires may have its own overall phase.
function sameOnQubit(given, wanted, n, wire, allAssignments) {
  const mask = 1 << (n - 1 - wire);
  const limit = allAssignments ? 2 ** n : 1;
  for (let i = 0; i < limit; i++) {
    if (i & mask) continue;
    for (const [zero, one] of [
      [1, 0],
      [0, 1],
      [Math.SQRT1_2, Math.SQRT1_2],
    ]) {
      const probe = new State(n);
      probe.re[0] = 0;
      probe.re[i] = zero;
      probe.re[i | mask] = one;
      if (act(given, probe.copy()).overlap(act(wanted, probe)) < 1 - 1e-9) return false;
    }
  }
  return true;
}

function transformation(mine, right, flip = null) {
  if ([mine, right].some(one => one.ops.some(op => op.kind !== 'gate' && op.kind !== 'barrier')))
    return no(it`In questo esercizio il circuito può contenere soltanto porte e barriere.`);
  const n = right.qubits.length;
  const matches = state => {
    const result = act(mine.ops, state.copy());
    if (flip !== null) result.flip(flip);
    return result.overlap(act(right.ops, state)) >= 1 - 1e-9;
  };
  for (let i = 0; i < 2 ** n; i++) {
    const start = new State(n);
    start.re[0] = 0;
    start.re[i] = 1;
    if (!matches(start))
      return no(it`Per l’ingresso |${start.label(i)}⟩ lo stato in uscita differisce da quello richiesto.`);
  }
  // The same phase for every input: it is checked on the sum of all of them.
  const sum = new State(n);
  sum.re.fill(2 ** (-n / 2));
  if (!matches(sum))
    return no(
      it`Il circuito trasforma correttamente ciascuno stato della base preso singolarmente. Applicato alla loro sovrapposizione uniforme, produce fasi relative diverse da quelle richieste.`,
    );
  return ok;
}
