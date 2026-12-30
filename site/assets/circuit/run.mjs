// The execution of a compiled program, in two ways.
//   outcomes(program)       the exact probability of every classical result, following every branch of the measurements
//   record(program, …)      one execution, step by step, with the state before and after each operation
import { it } from '../common/i18n.mjs';
import { ProgramError } from './lexer.mjs';
import { State } from './state.mjs';

const TINY = 1e-12;
const MAX_BRANCHES = 1024;
const MAX_WORK = 6e8;

// A measurement can rewrite the tested bits and split a trajectory. Both children
// inherit the comparison made on entry. The compiler disallows nested conditions.
function holds(condition, path) {
  if (!condition) return true;
  if (path.decision?.block !== condition.block) {
    // The list of the bits begins with index 0, the least significant.
    const value = condition.bits.reduce((sum, bit, i) => sum + path.bits[bit] * 2 ** i, 0);
    path.decision = { block: condition.block, equal: value === condition.value };
  }
  return path.decision.equal === condition.equal;
}

// The last measurements of a program, when nothing follows them, are read from the final probabilities.
function tail(ops) {
  let at = ops.length;
  const wires = new Set();
  const written = new Set();
  while (at > 0) {
    const op = ops[at - 1];
    if (op.kind === 'barrier') {
      at--;
      continue;
    }
    if (
      op.kind !== 'measure' ||
      op.condition ||
      wires.has(op.wire) ||
      (op.bit !== null && written.has(op.bit))
    )
      break;
    wires.add(op.wire);
    if (op.bit !== null) written.add(op.bit);
    at--;
  }
  return at;
}

export function outcomes(program) {
  const { ops, qubits, bits } = program;
  const n = qubits.length;
  const end = tail(ops);
  let branches = [{ p: 1, bits: new Uint8Array(bits.length), state: new State(n) }];
  let work = 0;
  for (const op of ops.slice(0, end)) {
    if (op.kind === 'barrier') continue;
    work += branches.length * 2 ** n;
    if (work > MAX_WORK || branches.length * 2 ** n > 2 ** 21)
      throw new ProgramError(
        it`Le risorse del simulatore non bastano per calcolare le probabilità esatte di tutti gli esiti.`,
        op.line,
        it`Riduci il numero di qubit, di operazioni o di misure intermedie.`,
      );
    const next = [];
    for (const branch of branches) {
      if (!holds(op.condition, branch)) next.push(branch);
      else if (op.kind === 'gate') {
        branch.state.apply(op);
        next.push(branch);
      } else {
        const one = branch.state.one(op.wire);
        for (const [outcome, p] of [
          [0, 1 - one],
          [1, one],
        ]) {
          if (p < TINY) continue;
          const state = p > 1 - TINY ? branch.state : branch.state.copy();
          const own = branch.bits.slice();
          if (op.kind === 'measure' && op.bit !== null) own[op.bit] = outcome;
          state.project(op.wire, outcome);
          if (op.kind === 'reset' && outcome) state.flip(op.wire);
          next.push({ p: branch.p * p, bits: own, state, decision: branch.decision });
        }
      }
    }
    branches = next;
    if (branches.length > MAX_BRANCHES)
      throw new ProgramError(
        it`Le misure intermedie o le operazioni di reset hanno generato più rami di quanti il laboratorio possa seguire.`,
        op.line,
      );
  }
  const last = ops.slice(end).filter(op => op.kind === 'measure');
  const measured = ops.some(op => op.kind === 'measure' && op.bit !== null);
  const table = new Map();
  for (const { p, bits: own, state } of branches)
    for (let i = 0; i < state.size; i++) {
      const weight = p * state.probability(i);
      if (weight < TINY) continue;
      let label;
      if (measured) {
        const result = own.slice();
        for (const op of last) if (op.bit !== null) result[op.bit] = i & state.mask(op.wire) ? 1 : 0;
        label = result.join('');
      } else label = state.label(i);
      table.set(label, (table.get(label) ?? 0) + weight);
    }
  return {
    // Without measurements the table holds the probabilities of the final state.
    measured,
    names: measured ? bits : qubits,
    table: [...table].sort(([a], [b]) => (a < b ? -1 : 1)),
    state: branches.length === 1 ? branches[0].state : null,
  };
}

// A small reproducible generator (mulberry32): good for a simulation, never for cryptography.
export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), a | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
export function sample(table, shots, seed) {
  const next = random(seed);
  const counts = new Map(table.map(([label]) => [label, 0]));
  const total = table.reduce((sum, [, p]) => sum + p, 0);
  for (let k = 0; k < shots; k++) {
    let u = next() * total;
    let chosen = table.at(-1)[0];
    for (const [label, p] of table) {
      u -= p;
      if (u < 0) {
        chosen = label;
        break;
      }
    }
    counts.set(chosen, counts.get(chosen) + 1);
  }
  return counts;
}

// A step can be replayed without drawing again or re-evaluating the condition.
function advance(state, { op, outcome }) {
  if (op.kind === 'gate') state.apply(op);
  else {
    state.project(op.wire, outcome);
    if (op.kind === 'reset' && outcome) state.flip(op.wire);
  }
  return state;
}

// For long traces keep one block of intermediate states in addition to the checkpoints.
// The getters capture only the step number, never a discarded state vector.
function replay(steps, saved, stride) {
  let first = -1;
  let block = [];
  function at(i) {
    const offset = i % stride;
    const checkpoint = saved[(i - offset) / stride];
    if (!offset) return checkpoint;
    if (first !== i - offset) {
      first = i - offset;
      block = [checkpoint];
    }
    while (block.length <= offset) {
      const step = steps[first + block.length - 1];
      const last = block.at(-1);
      block.push(step.skipped ? last : advance(last.copy(), step));
    }
    return block[offset];
  }
  steps.forEach((step, i) => {
    Object.defineProperties(step, {
      before: { enumerable: true, get: () => at(i) },
      after: { enumerable: true, get: () => at(i + 1) },
    });
  });
}

// One execution. «choices» fixes the outcome of the operation with that index; the others are drawn with the seed.
export function record(program, { seed = 1, choices = new Map() } = {}) {
  const { ops, qubits, bits } = program;
  const next = random(seed);
  let state = new State(qubits.length);
  // A complex amplitude uses 16 bytes. Space the checkpoints to keep around 16 MiB at most.
  const stride = Math.max(1, Math.ceil((ops.length * state.size) / 2 ** 20));
  const saved = [state];
  const path = { bits: new Uint8Array(bits.length) };
  const steps = [];
  ops.forEach((op, index) => {
    if (op.kind === 'barrier') return;
    const step = { op, index, bitsBefore: path.bits, skipped: !holds(op.condition, path) };
    if (stride === 1) step.before = state;
    const draw = op.kind === 'gate' ? 0 : next();
    if (!step.skipped) {
      if (op.kind !== 'gate') {
        const one = state.one(op.wire);
        const wanted = choices.get(index);
        const possible = wanted === undefined ? false : (wanted ? one : 1 - one) > TINY;
        step.outcome = possible ? wanted : draw < one ? 1 : 0;
        step.chances = [1 - one, one];
        if (op.kind === 'measure' && op.bit !== null) {
          path.bits = path.bits.slice();
          path.bits[op.bit] = step.outcome;
        }
      }
      if (state === saved.at(-1)) state = state.copy();
      advance(state, step);
    }
    if (stride === 1) step.after = state;
    step.bitsAfter = path.bits;
    steps.push(step);
    if (steps.length % stride === 0) saved.push(state);
  });
  if (stride > 1) replay(steps, saved, stride);
  return { steps, start: saved[0] };
}
