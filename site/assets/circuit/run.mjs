// The execution of a compiled program, in two ways.
//   outcomes(program)       the exact probability of every classical result, following every branch of the measurements
//   record(program, …)      one execution, step by step, with the state before and after each operation
import { it } from '../common/i18n.mjs';
import { ProgramError } from './lexer.mjs';
import { State } from './state.mjs';

const TINY = 1e-12;
const MAX_BRANCHES = 1024;
const MAX_WORK = 6e8;

const holds = (condition, bits) => {
  if (!condition) return true;
  // The list of the bits begins with index 0, the least significant.
  const value = condition.bits.reduce((sum, bit, i) => sum + bits[bit] * 2 ** i, 0);
  return (value === condition.value) === condition.equal;
};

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
        it`Le misure intermedie dividono il programma in troppi casi.`,
        op.line,
        it`Riduci i qubit misurati prima della fine.`,
      );
    const next = [];
    for (const branch of branches) {
      if (!holds(op.condition, branch.bits)) next.push(branch);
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
          next.push({ p: branch.p * p, bits: own, state });
        }
      }
    }
    branches = next;
    if (branches.length > MAX_BRANCHES)
      throw new ProgramError(it`Le misure intermedie dividono il programma in troppi casi.`, op.line);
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

// One execution. «choices» fixes the outcome of the operation with that index; the others are drawn with the seed.
export function record(program, { seed = 1, choices = new Map() } = {}) {
  const { ops, qubits, bits } = program;
  const next = random(seed);
  let state = new State(qubits.length);
  let own = new Uint8Array(bits.length);
  const steps = [];
  ops.forEach((op, index) => {
    if (op.kind === 'barrier') return;
    const step = { op, index, before: state, bitsBefore: own, skipped: !holds(op.condition, own) };
    const draw = op.kind === 'gate' ? 0 : next();
    if (!step.skipped) {
      state = state.copy();
      if (op.kind === 'gate') state.apply(op);
      else {
        const one = state.one(op.wire);
        const wanted = choices.get(index);
        const possible = wanted === undefined ? false : (wanted ? one : 1 - one) > TINY;
        step.outcome = possible ? wanted : draw < one ? 1 : 0;
        step.chances = [1 - one, one];
        state.project(op.wire, step.outcome);
        if (op.kind === 'reset' && step.outcome) state.flip(op.wire);
        if (op.kind === 'measure' && op.bit !== null) {
          own = own.slice();
          own[op.bit] = step.outcome;
        }
      }
    }
    step.after = state;
    step.bitsAfter = own;
    steps.push(step);
  });
  return { steps, start: new State(qubits.length) };
}
