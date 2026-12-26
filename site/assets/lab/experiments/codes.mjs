// Four quantum codes, followed with the algebra of the Pauli operators: the controls, the syndrome, the recovery and
// what is left on the logical qubit. The rows and the numbering are those of module 7 of the course.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { figures, options } from './controls.mjs';

// An operator is a string with one letter per qubit, qubit 0 first.
const across = (n, letter) => letter.repeat(n);
export const CODES = {
  3: { n: 3, rows: { S21: 'IZZ', S10: 'ZZI' }, x: 'XXX', z: 'ZII', letters: 'X' },
  5: {
    n: 5,
    rows: { M0: 'IZXXZ', M1: 'ZIZXX', M2: 'XZIZX', M3: 'XXZIZ' },
    x: across(5, 'X'),
    z: across(5, 'Z'),
    letters: 'XYZ',
  },
  7: {
    n: 7,
    rows: { M0: 'XIIIXXX', M1: 'IXIXIXX', M2: 'IIXXXIX', N0: 'ZIIIZZZ', N1: 'IZIZIZZ', N2: 'IIZZZIZ' },
    x: across(7, 'X'),
    z: across(7, 'Z'),
    letters: 'XYZ',
  },
  9: {
    n: 9,
    rows: {
      Z0Z1: 'ZZIIIIIII',
      Z1Z2: 'IZZIIIIII',
      Z3Z4: 'IIIZZIIII',
      Z4Z5: 'IIIIZZIII',
      Z6Z7: 'IIIIIIZZI',
      Z7Z8: 'IIIIIIIZZ',
      'X0–X5': 'XXXXXXIII',
      'X3–X8': 'IIIXXXXXX',
    },
    x: 'ZIIZIIZII',
    z: 'XXXIIIIII',
    letters: 'XYZ',
  },
};
const BITS = { I: [0, 0], X: [1, 0], Y: [1, 1], Z: [0, 1] };
const LETTERS = ['I', 'Z', 'X', 'Y'];
export const anticommute = (a, b) =>
  [...a].reduce(
    (sum, letter, i) => sum ^ (BITS[letter][0] & BITS[b[i]][1]) ^ (BITS[letter][1] & BITS[b[i]][0]),
    0,
  ) === 1;
export const product = (a, b) =>
  [...a]
    .map((letter, i) => LETTERS[((BITS[letter][0] ^ BITS[b[i]][0]) << 1) | (BITS[letter][1] ^ BITS[b[i]][1])])
    .join('');
export const syndrome = (code, error) =>
  Object.values(code.rows)
    .map(row => (anticommute(row, error) ? '1' : '0'))
    .join('');
export const single = (n, qubit, letter) => across(qubit, 'I') + letter + across(n - 1 - qubit, 'I');
// The recovery for each syndrome: the first of the errors that the code is built for.
export function decoder(code) {
  const table = new Map([[syndrome(code, across(code.n, 'I')), across(code.n, 'I')]]);
  for (let qubit = 0; qubit < code.n; qubit++)
    for (const letter of code.letters) {
      const error = single(code.n, qubit, letter);
      const found = syndrome(code, error);
      if (!table.has(found)) table.set(found, error);
    }
  return table;
}
// After the recovery every control is satisfied again: what is left acts on the logical qubit as I, X, Y or Z.
export function outcome(code, error) {
  const found = syndrome(code, error);
  const recovery = decoder(code).get(found) ?? null;
  if (!recovery) return { found, recovery, logical: null };
  const left = product(error, recovery);
  return {
    found,
    recovery,
    logical: LETTERS[(Number(anticommute(left, code.z)) << 1) | Number(anticommute(left, code.x))],
  };
}
export const title = it`Codici di correzione`;
const NAMES = { 3: it`3 qubit`, 5: it`5 qubit`, 7: it`7 qubit, Steane`, 9: it`9 qubit, Shor` };
const spell = operator =>
  [...operator].map((letter, i) => (letter === 'I' ? '' : letter + '₀₁₂₃₄₅₆₇₈'[i])).join(' ') || 'I';

export function mount(host) {
  let code = CODES[3];
  let error = 'III';
  const wires = el('div', { class: 'code-qubits', role: 'group', 'aria-label': it`Errore su ciascun qubit` });
  const table = el('div', {
    class: 'wide',
    tabindex: '0',
    role: 'region',
    'aria-label': it`Controlli del codice`,
  });
  const numbers = el('div');
  const verdict = el('p', { class: 'verdict', role: 'status' });
  const draw = focus => {
    const { found, recovery, logical } = outcome(code, error);
    wires.replaceChildren(
      ...[...error].map((letter, i) =>
        button(
          el('span', {}, el('small', {}, String(i)), ' ', el('strong', {}, letter)),
          () => {
            const order = 'IXYZ';
            error = error.slice(0, i) + order[(order.indexOf(letter) + 1) % 4] + error.slice(i + 1);
            draw(i);
          },
          {
            class: letter === 'I' ? 'code-qubit' : 'code-qubit hit',
            'aria-label': it`${i} ${letter}: errore sul qubit ${i}. Premi per cambiarlo`,
          },
        ),
      ),
    );
    if (focus !== undefined) wires.children[focus].focus();
    table.replaceChildren(
      el(
        'table',
        { class: 'controls' },
        el(
          'thead',
          {},
          el(
            'tr',
            {},
            el('th', { scope: 'col' }, it`Controllo`),
            [...error].map((_, i) => el('th', { scope: 'col' }, String(i))),
            el('th', { scope: 'col' }, it`Bit letto`),
          ),
        ),
        el(
          'tbody',
          {},
          Object.entries(code.rows).map(([name, row], k) =>
            el(
              'tr',
              { class: found[k] === '1' ? 'hot' : '' },
              el('th', { scope: 'row' }, name),
              [...row].map((letter, i) =>
                el(
                  'td',
                  {
                    class:
                      letter === 'I' ? 'dim' : error[i] !== 'I' && error[i] !== letter ? 'clash' : 'part',
                  },
                  letter,
                ),
              ),
              el('td', { class: 'bit' }, found[k]),
            ),
          ),
        ),
      ),
    );
    const weight = [...error].filter(letter => letter !== 'I').length;
    numbers.replaceChildren(
      figures([
        [it`Errore`, spell(error), weight ? 'hot' : ''],
        [it`Sindrome`, found],
        [it`Recupero`, recovery ? spell(recovery) : '?', 'cool'],
        [
          it`Effetto sul qubit logico`,
          logical === null ? '?' : logical === 'I' ? it`nessuno` : logical,
          logical && logical !== 'I' ? 'hot' : 'cool',
        ],
      ]),
    );
    verdict.textContent = message(weight, recovery, logical);
  };
  const message = (weight, recovery, logical) => {
    if (!weight)
      return it`Nessun errore: tutti i controlli leggono 0. Premi un qubit per alterarlo: ogni pressione passa da I a X, Y, Z.`;
    if (!recovery)
      return it`Questa sindrome non corrisponde a nessun errore previsto: il codice segnala il guasto, ma non sa ripararlo.`;
    if (logical === 'I')
      return weight > 1
        ? it`Gli errori sono più di uno, eppure il recupero riporta lo stato logico: ciò che resta è un prodotto di controlli, che non altera il codice.`
        : it`Il recupero riporta lo stato logico, qualunque siano le sue ampiezze.`;
    return code.n === 3 && weight === 1
      ? it`Il codice a tre qubit controlla soltanto le parità dei bit: un cambio di fase non lascia traccia nella sindrome e altera il qubit logico.`
      : it`La sindrome è quella di un errore singolo diverso. Il recupero la obbedisce e sul qubit logico resta un’operazione ${logical}.`;
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`Scegli un codice e altera uno o più qubit. I controlli misurano parità, mai il valore del qubit logico; la sindrome che ne risulta decide il recupero.`,
    ),
    el(
      'div',
      { class: 'tools' },
      options(it`Codice`, Object.entries(NAMES), '3', key => {
        code = CODES[key];
        error = across(code.n, 'I');
        draw();
      }),
      button(it`Togli gli errori`, () => {
        error = across(code.n, 'I');
        draw();
      }),
    ),
    wires,
    table,
    numbers,
    verdict,
    el(
      'p',
      { class: 'aside' },
      it`In rosso le lettere che anticommutano con l’errore. Un controllo legge 1 quando sono in numero dispari. Le posizioni seguono l’indice crescente da sinistra a destra, come nelle griglie delle slide.`,
    ),
  );
  draw();
}
