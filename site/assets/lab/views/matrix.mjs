// The matrix of the operation: how much of each input (column) reaches each output (row).
import { el, formula } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { GATES } from '../../circuit/gates.mjs';
import { State } from '../../circuit/state.mjs';
import { describe, wiresOf } from '../../circuit/drawing.mjs';
import { disc } from './shapes.mjs';

function entry([re, im]) {
  const tidy = value => {
    for (const [text, known] of [
      ['1/√2', Math.SQRT1_2],
      ['√3/2', Math.sqrt(3) / 2],
      ['1/2', 0.5],
    ])
      if (Math.abs(Math.abs(value) - known) < 1e-9) return (value < 0 ? '−' : '') + text;
    return number(value, 3);
  };
  const [zr, zi] = [Math.abs(re) < 1e-9, Math.abs(im) < 1e-9];
  if (zi) return tidy(re);
  const i = Math.abs(im - 1) < 1e-9 ? 'i' : Math.abs(im + 1) < 1e-9 ? '−i' : tidy(im) + ' i';
  return zr ? i : tidy(re) + (im < 0 ? ' ' : ' + ') + i.replace('−', '− ');
}
function grid(op, program) {
  const wires = [...new Set(wiresOf(op))].sort((a, b) => a - b);
  const k = wires.length;
  if (k > 3) return null;
  const local = {
    ...op,
    controls: op.controls.map(one => ({ ...one, wire: wires.indexOf(one.wire) })),
    targets: op.targets.map(wire => wires.indexOf(wire)),
  };
  const columns = Array.from({ length: 2 ** k }, (_, i) => {
    const state = new State(k);
    state.re[0] = 0;
    state.re[i] = 1;
    return state.apply(local);
  });
  const names = columns.map((state, i) => state.label(i));
  return el(
    'table',
    { class: `gate-matrix k${k}` },
    el(
      'caption',
      {},
      it`Le colonne corrispondono agli stati in ingresso e le righe a quelli in uscita. In entrambi i casi l’ordine è ` +
        wires.map(wire => program.qubits[wire]).join(' '),
    ),
    el(
      'thead',
      {},
      el(
        'tr',
        {},
        el('td'),
        names.map(name => el('th', { scope: 'col' }, name)),
      ),
    ),
    el(
      'tbody',
      {},
      names.map((name, row) =>
        el(
          'tr',
          {},
          el('th', { scope: 'row' }, name),
          columns.map(state => {
            const { node, set } = disc(k === 1 ? 72 : k === 2 ? 46 : 30);
            const value = [state.re[row], state.im[row]];
            set(...value);
            return el('td', { title: entry(value) }, node, k === 1 ? el('span', {}, entry(value)) : null);
          }),
        ),
      ),
    ),
  );
}
export function matrix({ op, before, chances, outcome, skipped }, program) {
  const still = () => {};
  if (!op)
    return {
      node: el(
        'p',
        { class: 'empty' },
        it`Seleziona «Passo» per esaminare la matrice della porta o i proiettori della misura.`,
      ),
      update: still,
    };
  const title = el('h3', { class: 'mono' }, describe(op, program));
  if (op.kind !== 'gate') {
    const p = chances ?? [1 - before.one(op.wire), before.one(op.wire)];
    return {
      node: el(
        'div',
        { class: 'matrix-view' },
        title,
        el(
          'p',
          {},
          op.kind === 'measure'
            ? it`A ogni esito della misura corrisponde un proiettore che conserva le componenti compatibili con l’esito e annulla le altre. Il quadrato della norma del vettore ottenuto dà la probabilità dell’esito.`
            : it`L’istruzione reset misura il qubit e applica X se l’esito è 1. In entrambi i casi il qubit si trova infine nello stato |0⟩.`,
        ),
        el(
          'ul',
          { class: 'projectors' },
          [0, 1].map(k =>
            el(
              'li',
              { class: outcome === k && !skipped ? 'chosen' : '' },
              formula(k ? 'P_1 = \\pmatrix{0 & 0 \\\\ 0 & 1}' : 'P_0 = \\pmatrix{1 & 0 \\\\ 0 & 0}'),
              el('span', {}, it`probabilità ` + percent(p[k])),
            ),
          ),
        ),
      ),
      update: still,
    };
  }
  const table = grid(op, program);
  return {
    node: el(
      'div',
      { class: 'matrix-view' },
      title,
      el(
        'p',
        {},
        it`La porta ${op.label} ${GATES[op.name].does}.` +
          (op.controls.length
            ? it` Sui vettori della base che non soddisfano i controlli, la porta agisce come l’identità.`
            : ''),
      ),
      table ??
        el(
          'p',
          { class: 'aside' },
          it`La vista mostra la matrice completa per porte su un massimo di tre qubit. Questa porta ne coinvolge di più e lascia invariati i vettori della base per i quali almeno un controllo non è soddisfatto.`,
        ),
    ),
    update: still,
  };
}
