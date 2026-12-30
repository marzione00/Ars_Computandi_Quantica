// From a program in OpenQASM 3 (the part described in docs/laboratorio/linguaggio.md) to the list of its operations.
//
// compile(text) → { registers, qubits, bits, ops }
//   registers  [{ name, kind: 'qubit' | 'bit', size, start }]
//   qubits     names of the wires, from the top of the drawing. The label of a basis state is read in this order:
//              registers as they are declared, and inside a register the highest index first, |x2 x1 x0⟩.
//   ops        [{ kind: 'gate' | 'measure' | 'reset' | 'barrier', line, group, condition, … }]
//              gate: name, label, params, matrix, controls [{ wire, on }], targets [wire…], swap
import { it } from '../common/i18n.mjs';
import { GATES, adjoint, arity } from './gates.mjs';
import { ProgramError, words } from './lexer.mjs';

export const MAX_QUBITS = 12;
export const MAX_OPS = 3000;
const MAX_DEPTH = 100; // blocks and parentheses one inside the other
const FUNCTIONS = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sqrt: Math.sqrt,
  exp: Math.exp,
  ln: Math.log,
  arcsin: Math.asin,
  arccos: Math.acos,
  arctan: Math.atan,
};
const TYPES = new Set(['int', 'uint', 'float', 'angle']);

class Reader {
  constructor(text) {
    this.words = words(text);
    this.at = 0;
    this.depth = 0;
  }
  get next() {
    return this.words[Math.min(this.at, this.words.length - 1)];
  }
  /** Reads something that can contain another of its kind. */
  inside(read) {
    if (++this.depth > MAX_DEPTH)
      this.fail(it`Le espressioni o i blocchi sono annidati oltre il limite consentito dal laboratorio.`);
    const found = read();
    this.depth--;
    return found;
  }
  is(text) {
    return this.next.text === text && this.next.kind !== 'string';
  }
  take(text) {
    if (!this.is(text)) return false;
    this.at++;
    return true;
  }
  fail(message, hint) {
    throw new ProgramError(message, this.next.line, hint);
  }
  need(text) {
    if (this.take(text)) return;
    const message =
      this.next.kind === 'end'
        ? it`Il programma termina prima di «${text}».`
        : it`Manca «${text}» prima di «${this.next.text}».`;
    // A missing semicolon belongs to the line before.
    const line = text === ';' && this.at ? this.words[this.at - 1].line : this.next.line;
    throw new ProgramError(
      message,
      line,
      text === ';' ? it`Chiudi l’istruzione con un punto e virgola.` : '',
    );
  }
  name() {
    if (this.next.kind !== 'name') this.fail(it`Inserisci un nome.`);
    return this.words[this.at++].text;
  }
}

// Syntax. Each instruction becomes a small object; the values are worked out later, because a loop repeats them.
function parse(text) {
  const r = new Reader(text);
  const list = (one, end) => {
    const out = [];
    while (!r.is(end)) {
      out.push(one());
      if (!r.take(',')) break;
    }
    return out;
  };
  // Expressions, from the weakest sign to the strongest.
  const LEVELS = [['||'], ['&&'], ['==', '!=', '<', '>', '<=', '>='], ['^'], ['+', '-'], ['*', '/', '%']];
  function expression(level = 0) {
    if (level === LEVELS.length) return unary();
    let left = expression(level + 1);
    while (r.next.kind === 'sign' && LEVELS[level].includes(r.next.text)) {
      const sign = r.words[r.at++].text;
      left = { sign, left, right: expression(level + 1) };
    }
    return left;
  }
  function unary() {
    if (r.take('-')) return { minus: r.inside(unary) };
    if (r.take('+')) return r.inside(unary);
    if (r.take('!')) return { not: r.inside(unary) };
    const base = atom();
    return r.take('**') ? { sign: '**', left: base, right: r.inside(unary) } : base;
  }
  function atom() {
    const { kind, text: word, line } = r.next;
    if (kind === 'number') {
      r.at++;
      return { value: Number(word) };
    }
    if (r.take('(')) {
      const inner = r.inside(expression);
      r.need(')');
      return inner;
    }
    if (kind !== 'name') r.fail(it`L’espressione richiede un numero o un nome.`);
    r.at++;
    if (r.take('(')) {
      const values = r.inside(() => list(expression, ')'));
      r.need(')');
      return { call: word, values, line };
    }
    if (r.take('[')) {
      const index = r.inside(expression);
      r.need(']');
      return { name: word, index, line };
    }
    return { name: word, line };
  }
  // q, q[1], q[0:2], q[{0, 2}]
  function operand() {
    const line = r.next.line;
    const name = r.name();
    if (!r.take('[')) return { name, line };
    let part;
    if (r.take('{')) {
      part = { set: list(expression, '}') };
      r.need('}');
    } else {
      const first = expression();
      if (r.take(':')) {
        const second = expression();
        part = r.take(':') ? { from: first, step: second, to: expression() } : { from: first, to: second };
      } else part = { index: first };
    }
    r.need(']');
    return { name, line, ...part };
  }
  function block() {
    if (!r.take('{')) return [r.inside(instruction)].filter(Boolean);
    const body = [];
    while (!r.is('}')) {
      if (r.next.kind === 'end') r.need('}');
      body.push(r.inside(instruction));
    }
    r.need('}');
    return body.filter(Boolean);
  }
  function call() {
    const line = r.next.line;
    const modifiers = [];
    while (['ctrl', 'negctrl', 'inv', 'pow'].includes(r.next.text)) {
      const kind = r.name();
      let value = null;
      if (r.take('(')) {
        value = expression();
        r.need(')');
      }
      r.need('@');
      modifiers.push({ kind, value });
    }
    const name = r.name();
    let params = [];
    if (r.take('(')) {
      params = list(expression, ')');
      r.need(')');
    }
    const operands = list(operand, ';');
    r.need(';');
    return { do: 'gate', line, modifiers, name, params, operands };
  }
  function instruction() {
    const line = r.next.line;
    const word = r.next.text;
    if (r.take(';')) return null;
    if (word === 'OPENQASM') {
      r.at += 2;
      r.need(';');
      return null;
    }
    if (word === 'include') {
      r.at += 2;
      r.need(';');
      return null;
    }
    if (word === 'qubit' || word === 'bit' || word === 'qreg' || word === 'creg') {
      r.at++;
      const kind = word === 'qubit' || word === 'qreg' ? 'qubit' : 'bit';
      let size = null;
      if (r.take('[')) {
        size = expression();
        r.need(']');
      }
      const name = r.name();
      if (r.take('[')) {
        size = expression();
        r.need(']');
      }
      let source = null;
      if (kind === 'bit' && r.take('=')) {
        r.need('measure');
        source = operand();
      }
      r.need(';');
      return { do: 'declare', line, kind, name, size, source };
    }
    if (word === 'const' || TYPES.has(word)) {
      r.take('const');
      if (!TYPES.has(r.next.text))
        r.fail(it`Dopo const specifica uno dei tipi ammessi (${[...TYPES].join(', ')}).`);
      r.at++;
      if (r.take('[')) {
        expression();
        r.need(']');
      }
      const name = r.name();
      r.need('=');
      const value = expression();
      r.need(';');
      return { do: 'let', line, name, value };
    }
    if (r.take('gate')) {
      const name = r.name();
      let params = [];
      if (r.take('(')) {
        params = list(() => r.name(), ')');
        r.need(')');
      }
      const wires = list(() => r.name(), '{');
      if (!r.is('{')) r.need('{');
      return { do: 'define', line, name, params, wires, body: block() };
    }
    if (r.take('for')) {
      if (TYPES.has(r.next.text)) r.at++;
      const name = r.name();
      r.need('in');
      let values;
      if (r.take('[')) {
        const from = expression();
        r.need(':');
        const second = expression();
        values = r.take(':') ? { from, step: second, to: expression() } : { from, to: second };
        r.need(']');
      } else {
        r.need('{');
        values = { set: list(expression, '}') };
        r.need('}');
      }
      return { do: 'for', line, name, values, body: block() };
    }
    if (r.take('if')) {
      r.need('(');
      const test = expression();
      r.need(')');
      const yes = block();
      return { do: 'if', line, test, yes, no: r.take('else') ? block() : [] };
    }
    if (r.take('measure')) {
      const source = operand();
      let to = null;
      if (r.take('->')) to = operand();
      r.need(';');
      return { do: 'measure', line, source, to };
    }
    if (r.take('reset')) {
      const target = operand();
      r.need(';');
      return { do: 'reset', line, target };
    }
    if (r.take('barrier')) {
      const operands = list(operand, ';');
      r.need(';');
      return { do: 'barrier', line, operands };
    }
    // c = measure q;   c[0] = measure q[0];
    if (r.next.kind === 'name') {
      const mark = r.at;
      if (!GATES[word] || r.words[r.at + 1].text === '=') {
        const to = operand();
        if (r.take('=')) {
          r.need('measure');
          const source = operand();
          r.need(';');
          return { do: 'measure', line, source, to };
        }
        r.at = mark;
      }
      return call();
    }
    r.fail(it`Un’istruzione non può cominciare con «${word}».`);
  }
  const out = [];
  while (r.next.kind !== 'end') {
    const one = instruction();
    if (one) out.push(one);
  }
  return out;
}

// Meaning: names, sizes, loops, definitions.
class Compiler {
  constructor() {
    this.registers = [];
    this.byName = new Map();
    this.definitions = new Map();
    this.ops = [];
    this.groups = 0;
  }
  value(node, scope) {
    if ('value' in node) return node.value;
    if ('minus' in node) return -this.value(node.minus, scope);
    if ('not' in node) throw this.wrong(node, it`Il segno ! si usa soltanto nelle condizioni.`);
    if (node.call) {
      const run = FUNCTIONS[node.call];
      if (!run) throw this.wrong(node, it`Il laboratorio non riconosce la funzione ${node.call}.`);
      return run(...node.values.map(one => this.value(one, scope)));
    }
    if (node.name) {
      if (scope.has(node.name)) return scope.get(node.name);
      if (node.name === 'pi' || node.name === 'π') return Math.PI;
      if (node.name === 'tau') return 2 * Math.PI;
      throw this.wrong(node, it`A ${node.name} non è stato assegnato alcun valore.`);
    }
    const a = this.value(node.left, scope);
    const b = this.value(node.right, scope);
    const results = {
      '+': () => a + b,
      '-': () => a - b,
      '*': () => a * b,
      '/': () => a / b,
      '%': () => ((a % b) + b) % b,
      '**': () => a ** b,
      '^': () => a ^ b,
    };
    if (!results[node.sign])
      throw new ProgramError(it`Il segno ${node.sign} si usa soltanto nelle condizioni.`, this.line);
    return results[node.sign]();
  }
  wrong(node, message, hint) {
    return new ProgramError(message, node.line ?? this.line, hint);
  }
  whole(node, scope) {
    const value = this.value(node, scope);
    if (!Number.isInteger(value))
      throw new ProgramError(it`Il valore ${value} non è un numero intero.`, this.line);
    return value;
  }
  range({ set, from, to, step }, scope) {
    if (set) return set.map(one => this.whole(one, scope));
    const [first, last] = [this.whole(from, scope), this.whole(to, scope)];
    const by = step ? this.whole(step, scope) : 1;
    if (!by) throw new ProgramError(it`Il passo dell’intervallo deve essere diverso da zero.`, this.line);
    const out = [];
    for (let i = first; by > 0 ? i <= last : i >= last; i += by) {
      out.push(i);
      if (out.length > MAX_OPS) throw this.tooLong();
    }
    return out;
  }
  tooLong() {
    return new ProgramError(
      it`Il programma supera il limite di ${MAX_OPS} operazioni.`,
      this.line,
      it`Riduci il numero di iterazioni dei cicli.`,
    );
  }
  declare({ name, kind, size, line }, scope) {
    if (this.byName.has(name) || GATES[name]) throw new ProgramError(it`Il nome ${name} è già in uso.`, line);
    const count = size ? this.whole(size, scope) : 1;
    if (count < 1) throw new ProgramError(it`Un registro deve contenere almeno un elemento.`, line);
    const start = this.registers.filter(one => one.kind === kind).reduce((sum, one) => sum + one.size, 0);
    if (start + count > (kind === 'qubit' ? MAX_QUBITS : 32))
      throw new ProgramError(
        kind === 'qubit'
          ? it`Il laboratorio simula al massimo ${MAX_QUBITS} qubit.`
          : it`Il laboratorio ammette al massimo 32 bit classici.`,
        line,
        kind === 'qubit'
          ? it`Ogni qubit aggiunto raddoppia il numero di ampiezze da conservare in memoria.`
          : '',
      );
    const register = { name, kind, size: count, start, alone: !size };
    this.registers.push(register);
    this.byName.set(name, register);
  }
  // The wires, or the bits, named by an operand: inside a register the wire of index i is start + size − 1 − i.
  places(operand, kind, scope, wires) {
    const { name, line } = operand;
    if (wires?.has(name)) {
      if (operand.index || operand.from || operand.set)
        throw new ProgramError(it`Usa il parametro ${name} senza indice, perché indica un solo qubit.`, line);
      return [wires.get(name)];
    }
    const register = this.byName.get(name);
    if (wires)
      throw new ProgramError(
        it`Il qubit ${name} non figura fra i parametri della porta.`,
        line,
        it`Nel corpo della porta usa soltanto i nomi dei qubit dichiarati come parametri.`,
      );
    if (!register)
      throw new ProgramError(
        it`Il nome ${name} non è stato dichiarato.`,
        line,
        kind === 'qubit'
          ? it`Puoi dichiarare un singolo qubit con l’istruzione qubit ${name};`
          : it`Puoi dichiarare un singolo bit con l’istruzione bit ${name};`,
      );
    if (register.kind !== kind)
      throw new ProgramError(
        kind === 'qubit'
          ? it`Il registro ${name} contiene bit classici. Per questa operazione occorre un qubit.`
          : it`Il registro ${name} contiene qubit. Per questa operazione occorre un bit classico.`,
        line,
      );
    let indices;
    if (operand.index) indices = [this.whole(operand.index, scope)];
    else if (operand.from || operand.set) indices = this.range(operand, scope);
    else indices = Array.from({ length: register.size }, (_, i) => i);
    return indices.map(i => {
      if (i < 0 || i >= register.size)
        throw new ProgramError(
          it`L’indice usato in ${name}[${i}] è fuori dall’intervallo ammesso.`,
          line,
          it`Gli indici di ${name} vanno da 0 a ${register.size - 1}.`,
        );
      return register.start + register.size - 1 - i;
    });
  }
  add(op, context) {
    if (this.ops.length >= MAX_OPS) throw this.tooLong();
    this.ops.push({
      line: context.line ?? this.line,
      group: context.group ?? null,
      condition: context.condition ?? null,
      ...op,
    });
  }
  // Modifiers are applied from the nearest to the gate to the farthest.
  gate(node, scope, context) {
    let controls = 0;
    const signs = [];
    let inverse = false;
    let times = 1;
    for (const { kind, value } of node.modifiers) {
      const n = value ? this.whole(value, scope) : 1;
      if (kind === 'ctrl' || kind === 'negctrl') {
        controls += n;
        for (let i = 0; i < n; i++) signs.push(kind === 'ctrl');
      } else if (kind === 'inv') inverse = !inverse;
      else times *= n;
    }
    if (times < 0) {
      inverse = !inverse;
      times = -times;
    }
    const params = node.params.map(one => this.value(one, scope));
    const lists = node.operands.map(one => this.places(one, 'qubit', scope, context.wires));
    const length = Math.max(...lists.map(one => one.length), 0);
    if (lists.some(one => one.length !== 1 && one.length !== length))
      throw new ProgramError(
        it`Gli operandi che indicano più qubit devono avere tutti la stessa lunghezza.`,
        node.line,
      );
    for (let i = 0; i < length; i++) {
      const wires = lists.map(one => one[one.length === 1 ? 0 : i]);
      if (new Set(wires).size !== wires.length)
        throw new ProgramError(
          it`Lo stesso qubit compare più volte fra gli argomenti della porta.`,
          node.line,
          it`Controlla i nomi e gli indici dei qubit passati alla porta.`,
        );
      const outer = wires.slice(0, controls).map((wire, k) => ({ wire, on: signs[k] }));
      for (let k = 0; k < times; k++) this.one(node, params, outer, wires.slice(controls), inverse, context);
    }
  }
  one(node, params, outer, wires, inverse, context) {
    const { name, line } = node;
    const defined = this.definitions.get(name);
    if (!defined && !GATES[name])
      throw new ProgramError(
        it`La porta ${name} non è definita.`,
        line,
        it`Verifica il nome nell’elenco delle porte della Guida oppure definisci la porta con gate.`,
      );
    const wantedWires = defined ? defined.wires.length : arity(GATES[name]);
    const wantedParams = defined ? defined.params.length : (GATES[name].params ?? 0);
    if (wires.length !== wantedWires)
      throw new ProgramError(
        wantedWires === 1
          ? it`La porta ${name} richiede un solo qubit e ne riceve ${wires.length}.`
          : it`La porta ${name} richiede ${wantedWires} qubit e ne riceve ${wires.length}.`,
        line,
      );
    if (params.length !== wantedParams)
      throw new ProgramError(
        wantedParams === 0
          ? it`La porta ${name} non ammette parametri angolari.`
          : wantedParams === 1
            ? it`La porta ${name} richiede un angolo e ne riceve ${params.length}.`
            : it`La porta ${name} richiede ${wantedParams} angoli e ne riceve ${params.length}.`,
        line,
      );
    if (!params.every(Number.isFinite))
      throw new ProgramError(it`Almeno uno degli angoli ha un valore non finito.`, line);
    if (defined) return this.expand(defined, params, outer, wires, inverse, context, line);
    const gate = GATES[name];
    const own = wires.slice(0, gate.controls ?? 0).map(wire => ({ wire, on: true }));
    const matrix = gate.swap ? null : gate.matrix(...params);
    this.add(
      {
        kind: 'gate',
        name,
        label:
          inverse && !gate.swap && !['x', 'y', 'z', 'h', 'id', 'cx', 'cy', 'cz', 'ch', 'ccx'].includes(name)
            ? inverted(gate.label)
            : gate.label,
        params,
        inverse,
        matrix: matrix && inverse ? adjoint(matrix) : matrix,
        swap: Boolean(gate.swap),
        controls: [...outer, ...own],
        targets: wires.slice(gate.controls ?? 0),
      },
      { ...context, line: context.line ?? line },
    );
  }
  expand(defined, params, outer, wires, inverse, context, line) {
    if ((context.depth ?? 0) > 12)
      throw new ProgramError(
        it`Le chiamate fra le porte definite nel programma superano il limite di annidamento del laboratorio.`,
        line,
      );
    const scope = new Map([...this.constants, ...defined.params.map((name, i) => [name, params[i]])]);
    const inner = {
      ...context,
      line: context.line ?? line,
      depth: (context.depth ?? 0) + 1,
      wires: new Map(defined.wires.map((name, i) => [name, wires[i]])),
      group: context.group ?? { id: ++this.groups, name: defined.name + (inverse ? '†' : '') },
    };
    const first = this.ops.length;
    this.run(defined.body, scope, inner);
    const made = this.ops.splice(first);
    if (inverse) {
      made.reverse();
      for (const op of made)
        if (op.matrix) {
          op.matrix = adjoint(op.matrix);
          op.inverse = !op.inverse;
          if (op.params.length || ['s', 't', 'sdg', 'tdg'].includes(op.name)) op.label = inverted(op.label);
        }
    }
    for (const op of made)
      this.ops.push(op.kind === 'gate' ? { ...op, controls: [...outer, ...op.controls] } : op);
  }
  // A condition: c == 2, c[0], c[0] == 1, !c[0]. It keeps the bits and the value to be compared.
  test(node, scope) {
    if (node.not) {
      const inner = this.test(node.not, scope);
      return { ...inner, equal: !inner.equal };
    }
    const compared = ['==', '!='].includes(node.sign);
    const side = compared ? node.left : node;
    if (!side.name || !this.byName.has(side.name) || (node.sign && !compared))
      throw new ProgramError(
        it`Specifica nella condizione un bit o un registro classico, come in if (c == 1).`,
        node.line ?? this.line,
      );
    const bits = this.places(side.index ? side : { name: side.name, line: side.line }, 'bit', scope);
    return { bits, value: compared ? this.whole(node.right, scope) : 1, equal: node.sign !== '!=' };
  }
  run(body, scope, context) {
    for (const node of body) {
      this.line = context.line ?? node.line;
      if (context.wires && !['gate', 'barrier', 'for'].includes(node.do))
        throw new ProgramError(
          it`Nel corpo di una porta puoi richiamare altre porte, inserire barriere e usare cicli for.`,
          node.line,
        );
      const { line } = node;
      if (node.do === 'declare') {
        this.declare(node, scope);
        if (node.source) this.measure({ ...node, to: { name: node.name, line } }, scope, context);
      } else if (node.do === 'let') {
        scope.set(node.name, this.value(node.value, scope));
        this.constants.set(node.name, scope.get(node.name));
      } else if (node.do === 'define') {
        if (GATES[node.name] || this.definitions.has(node.name))
          throw new ProgramError(it`Il nome ${node.name} identifica già una porta.`, line);
        this.definitions.set(node.name, node);
      } else if (node.do === 'for') {
        for (const value of this.range(node.values, scope))
          this.run(node.body, new Map([...scope, [node.name, value]]), context);
      } else if (node.do === 'if') {
        if (context.condition)
          throw new ProgramError(
            it`Il laboratorio non consente di inserire una condizione all’interno di un’altra.`,
            line,
          );
        // Both arms share an id, fresh on each expansion of a loop.
        const condition = { ...this.test(node.test, scope), block: this.ops.length };
        this.run(node.yes, scope, { ...context, condition });
        this.run(node.no, scope, { ...context, condition: { ...condition, equal: !condition.equal } });
      } else if (node.do === 'measure') this.measure(node, scope, context);
      else if (node.do === 'reset')
        for (const wire of this.places(node.target, 'qubit', scope))
          this.add({ kind: 'reset', wire }, { ...context, line });
      else if (node.do === 'barrier') this.add({ kind: 'barrier' }, { ...context, line });
      else this.gate(node, scope, context);
    }
  }
  measure({ source, to, line }, scope, context) {
    const wires = this.places(source, 'qubit', scope);
    const bits = to ? this.places(to, 'bit', scope) : wires.map(() => null);
    if (bits.length !== wires.length)
      throw new ProgramError(
        it`Il numero di qubit da misurare (${wires.length}) deve coincidere con quello dei bit in cui registrare gli esiti (${bits.length}).`,
        line,
      );
    wires.forEach((wire, i) => this.add({ kind: 'measure', wire, bit: bits[i] }, { ...context, line }));
  }
}
// Use the same name for equivalent gates in the drawing, the narration and the matrix view.
const inverseNames = { s: 'sdg', sdg: 's', t: 'tdg', tdg: 't' };
const inverted = label => (label.endsWith('†') ? label.slice(0, -1) : label + '†');

// The names of the places of one kind, in the order of the drawing.
const names = (registers, kind) =>
  registers
    .filter(one => one.kind === kind)
    .flatMap(({ name, size, alone }) =>
      alone ? [name] : Array.from({ length: size }, (_, i) => `${name}[${size - 1 - i}]`),
    );

export function compile(text) {
  const compiler = new Compiler();
  compiler.constants = new Map();
  try {
    compiler.run(parse(text), new Map(), {});
  } catch (error) {
    // The memory of the calls is over: an expression with tens of thousands of terms.
    if (error instanceof RangeError)
      throw new ProgramError(it`Il programma contiene un’espressione troppo lunga.`, 1);
    throw error;
  }
  const { registers, ops } = compiler;
  if (!registers.some(one => one.kind === 'qubit'))
    throw new ProgramError(
      it`Il programma non dichiara nessun qubit.`,
      1,
      it`Per dichiarare un registro di due qubit puoi scrivere qubit[2] q;`,
    );
  // Resolve named inverses after expanding all user-defined gates, including double inversions.
  for (const op of ops)
    if (op.inverse && Object.hasOwn(inverseNames, op.name)) {
      op.name = inverseNames[op.name];
      op.inverse = false;
    }
  return { registers, qubits: names(registers, 'qubit'), bits: names(registers, 'bit'), ops };
}
