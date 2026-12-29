// The drawing of the circuit. Wires go from top to bottom in the order of the labels; time goes from left to right.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { isDiagonal } from './gates.mjs';

const CELL = 46;
const LEFT = 64;
const TOP = 26;

// The angle as it would be written by hand: π/4, −3π/2, 0,6.
function angleText(value) {
  if (Math.abs(value) < 1e-12) return '0';
  for (const below of [1, 2, 3, 4, 6, 8, 12, 16, 32, 64]) {
    const above = (value / Math.PI) * below;
    if (Math.abs(above - Math.round(above)) < 1e-9 && Math.abs(above) < 64) {
      const k = Math.round(above);
      return `${k < 0 ? '−' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}π${below === 1 ? '' : '/' + below}`;
    }
  }
  return number(value, 2);
}
export const wiresOf = op =>
  op.kind === 'gate'
    ? [...op.controls.map(one => one.wire), ...op.targets]
    : op.kind === 'barrier'
      ? []
      : [op.wire];

// The column of each operation: the first one free on all the wires it crosses.
function columns(program) {
  const free = new Array(program.qubits.length).fill(0);
  const whole = [0, program.qubits.length - 1];
  const groups = new Map();
  for (const op of program.ops) {
    if (!op.group) continue;
    const used = wiresOf(op);
    const found = groups.get(op.group.id) ?? { name: op.group.name, from: Infinity, to: -1 };
    groups.set(op.group.id, {
      ...found,
      from: Math.min(found.from, ...used),
      to: Math.max(found.to, ...used),
    });
  }
  const next = (from, to) => Math.max(...free.slice(from, to + 1));
  const close = (from, to, value) => free.fill(value, from, to + 1);
  let open = null;
  let classical = 0;
  const places = program.ops.map(op => {
    const id = op.group?.id ?? null;
    if (open !== id) {
      if (open !== null) {
        const { from, to } = groups.get(open);
        groups.get(open).last = next(from, to);
        close(from, to, next(from, to));
      }
      if (id !== null) {
        const { from, to } = groups.get(id);
        groups.get(id).first = next(from, to);
        close(from, to, next(from, to));
      }
      open = id;
    }
    const used = wiresOf(op);
    let [from, to] = used.length ? [Math.min(...used), Math.max(...used)] : whole;
    if (op.condition || op.kind === 'measure') to = whole[1];
    let column = next(from, to);
    if (op.condition) column = Math.max(column, classical);
    close(from, to, column + (op.kind === 'barrier' ? 0.4 : 1));
    if (op.kind === 'measure') classical = column + 1;
    return column;
  });
  if (open !== null) {
    const { from, to } = groups.get(open);
    groups.get(open).last = next(from, to);
  }
  return { places, groups: [...groups.values()], width: Math.max(1, ...free) };
}

export function drawCircuit(program, { onpick = null, compact = false } = {}) {
  const n = program.qubits.length;
  const ROW = compact || n > 7 ? 32 : 40;
  const { places, groups, width } = columns(program);
  const measured = program.bits.length > 0;
  const top = groups.length ? TOP + 14 : TOP;
  const y = wire => top + wire * ROW;
  const x = column => LEFT + column * CELL + CELL / 2 + 8;
  const foot = y(n - 1) + ROW + 4;
  const W = LEFT + width * CELL + 28;
  const H = (measured ? foot + 24 : y(n - 1) + ROW / 2 + 12) + 2;
  const box = ROW > 34 ? 30 : 25;
  const cursor = svg('rect', { class: 'cursor', y: 4, width: CELL - 4, height: H - 8 });
  const nodes = [];
  program.qubits.forEach((name, wire) => {
    nodes.push(
      svg('path', { class: 'wire', d: `M${LEFT} ${y(wire)}H${W - 8}` }),
      svg('text', { class: 'wire-name', x: LEFT - 8, y: y(wire) + 4.5, 'text-anchor': 'end' }, name),
    );
  });
  if (measured)
    nodes.push(
      svg('path', { class: 'bits', d: `M${LEFT} ${foot - 1.5}H${W - 8}M${LEFT} ${foot + 1.5}H${W - 8}` }),
      svg('text', { class: 'wire-name', x: LEFT - 8, y: foot + 4.5, 'text-anchor': 'end' }, it`bit`),
    );
  for (const { name, from, to, first, last } of groups)
    nodes.push(
      svg('rect', {
        class: 'group',
        x: x(first) - CELL / 2 + 1,
        y: y(from) - ROW / 2 - 1,
        width: (last - first) * CELL - 2,
        height: (to - from + 1) * ROW + 2,
      }),
      svg('text', { class: 'group-name', x: x(first) - CELL / 2 + 3, y: y(from) - ROW / 2 - 6 }, name),
    );
  const drawn = program.ops.map((op, index) => {
    const cx = x(places[index]);
    if (op.kind === 'barrier') {
      nodes.push(
        svg('path', { class: 'barrier', d: `M${cx - CELL / 2 + 9} ${top - ROW / 2}V${y(n - 1) + ROW / 2}` }),
      );
      return null;
    }
    const parts = [];
    const used = wiresOf(op);
    if (op.condition) {
      const names = op.condition.bits.map(bit => program.bits[bit]);
      const label = names.length === 1 ? names[0] : names[0].replace(/\[\d+\]$/, '');
      parts.push(
        svg('path', {
          class: 'bond classical',
          d: `M${cx - 1.5} ${foot}V${y(Math.max(...used))}M${cx + 1.5} ${foot}V${y(Math.max(...used))}`,
        }),
        svg('circle', { class: 'dot classical', cx, cy: foot, r: 4 }),
      );
      parts.push(
        svg(
          'text',
          { class: 'note', x: cx, y: foot + 17, 'text-anchor': 'middle' },
          `${label}${op.condition.equal ? '=' : '≠'}${op.condition.value}`,
        ),
      );
    }
    if (used.length > 1)
      parts.push(svg('path', { class: 'bond', d: `M${cx} ${y(Math.min(...used))}V${y(Math.max(...used))}` }));
    if (op.kind === 'gate') {
      for (const { wire, on } of op.controls)
        parts.push(svg('circle', { class: on ? 'dot' : 'dot empty', cx, cy: y(wire), r: 5 }));
      for (const wire of op.targets) {
        const cy = y(wire);
        if (op.swap)
          parts.push(
            svg('path', { class: 'cross', d: `M${cx - 6} ${cy - 6}l12 12M${cx + 6} ${cy - 6}l-12 12` }),
          );
        else if (op.controls.length && op.label === 'X')
          parts.push(
            svg('circle', { class: 'plus', cx, cy, r: 10 }),
            svg('path', { class: 'plus', d: `M${cx - 10} ${cy}h20M${cx} ${cy - 10}v20` }),
          );
        else if (op.controls.length && op.label === 'Z')
          parts.push(svg('circle', { class: 'dot', cx, cy, r: 5 }));
        else {
          const wide = op.params.length || op.label.length > 2 ? 38 : box;
          parts.push(
            svg('rect', {
              class: isDiagonal(op.matrix) ? 'box turn' : 'box',
              x: cx - wide / 2,
              y: cy - box / 2,
              width: wide,
              height: box,
            }),
          );
          const [up, low] = op.params.length ? [-1.5, 9.5] : [4.8, 0];
          parts.push(
            svg('text', { class: 'gate-name', x: cx, y: cy + up, 'text-anchor': 'middle' }, op.label),
          );
          if (op.params.length)
            parts.push(
              svg(
                'text',
                { class: 'angle', x: cx, y: cy + low, 'text-anchor': 'middle' },
                op.params.length > 1 ? '…' : angleText(op.inverse ? -op.params[0] : op.params[0]),
              ),
            );
        }
      }
    } else {
      const cy = y(op.wire);
      if (op.kind === 'measure') {
        if (op.bit !== null) {
          const name = program.bits[op.bit];
          parts.push(
            svg('path', {
              class: 'bond classical',
              d: `M${cx - 1.5} ${cy}V${foot - 7}M${cx + 1.5} ${cy}V${foot - 7}`,
            }),
            svg('path', { class: 'fall', d: `M${cx - 5} ${foot - 8}h10l-5 7Z` }),
          );
          parts.push(svg('text', { class: 'note', x: cx, y: foot + 17, 'text-anchor': 'middle' }, name));
        }
        parts.push(
          svg('rect', { class: 'box meter', x: cx - box / 2, y: cy - box / 2, width: box, height: box }),
          svg('path', { class: 'dial', d: `M${cx - 9} ${cy + 5}a9 9 0 0 1 18 0M${cx} ${cy + 5}l6 -10` }),
        );
      } else
        parts.push(
          svg('rect', { class: 'box', x: cx - 15, y: cy - box / 2, width: 30, height: box }),
          svg('text', { class: 'gate-name', x: cx, y: cy + 5, 'text-anchor': 'middle' }, '|0⟩'),
        );
    }
    const node = svg('g', { class: 'op', data: { index } }, svg('title', {}, describe(op, program)), parts);
    if (onpick) node.addEventListener('click', () => onpick(index));
    nodes.push(node);
    return node;
  });
  const drawing = svg(
    'svg',
    {
      class: onpick ? 'circuit live' : 'circuit',
      width: W,
      height: H,
      viewBox: `0 0 ${W} ${H}`,
      role: 'img',
      'aria-label': summary(program),
    },
    cursor,
    nodes,
  );
  // The operation in progress is lit; those already done are full, the others fainter.
  const mark = index => {
    drawing.classList.toggle('stepping', index !== null);
    cursor.style.display = index === null || index < 0 ? 'none' : '';
    if (index !== null && index >= 0) cursor.setAttribute('x', x(places[index]) - CELL / 2 + 2);
    drawn.forEach((node, i) => {
      node?.classList.toggle('now', i === index);
      node?.classList.toggle('done', index !== null && i < index);
    });
    return index === null || index < 0 ? 0 : x(places[index]);
  };
  mark(null);
  return { node: drawing, mark };
}
// One operation in words, with the names of the program: «cx q[1], q[0]».
export function describe(op, program) {
  if (op.kind === 'barrier') return 'barrier';
  if (op.kind === 'measure')
    return `${op.bit === null ? '' : program.bits[op.bit] + ' = '}measure ${program.qubits[op.wire]}`;
  if (op.kind === 'reset') return `reset ${program.qubits[op.wire]}`;
  const angles = op.params.length
    ? `(${op.params.map(one => angleText(op.inverse && !op.swap ? -one : one)).join(', ')})`
    : '';
  const signs = op.controls.length
    ? op.controls.map(({ wire, on }) => (on ? '' : '¬') + program.qubits[wire])
    : [];
  const name = op.controls.length > 2 ? `${op.label}` : op.name;
  return `${name}${angles} ${[...signs, ...op.targets.map(wire => program.qubits[wire])].join(', ')}`;
}
export function circuitSize(qubits, operations) {
  return {
    size: qubits === 1 ? it`un qubit` : it`${qubits} qubit`,
    count: operations === 1 ? it`una sola operazione` : it`${operations} operazioni`,
  };
}
function summary(program) {
  const ops = program.ops.filter(op => op.kind !== 'barrier');
  const { size, count } = circuitSize(program.qubits.length, ops.length);
  const some = ops.slice(0, 30).map(op => describe(op, program));
  return it`Il circuito comprende ${size} e ${count}. ` + some.join('; ') + (ops.length > 30 ? '…' : '');
}
