// Learning with errors: one bit encrypted with a system of equations that are slightly wrong (Regev, 2005).
// The numbers are tiny and serve only to see the mechanism.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { random } from '../../circuit/run.mjs';
import { figures, options, slider } from './controls.mjs';

export const Q = 97;
export const N = 4;
export const ROWS = 10;
const mod = x => ((x % Q) + Q) % Q;
// The representative between −48 and 48.
export const centred = x => (mod(x) > Q / 2 ? mod(x) - Q : mod(x));
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);

export function keys(noise, seed) {
  const next = random(seed);
  const whole = top => Math.floor(next() * top);
  const secret = Array.from({ length: N }, () => whole(Q));
  const a = Array.from({ length: ROWS }, () => Array.from({ length: N }, () => whole(Q)));
  const errors = Array.from({ length: ROWS }, () => whole(2 * noise + 1) - noise);
  return { secret, a, errors, b: a.map((row, i) => mod(dot(row, secret) + errors[i])) };
}
export function encrypt({ a, b }, bit, seed) {
  const next = random(seed);
  const chosen = a.map(() => next() < 0.5);
  if (!chosen.some(Boolean)) chosen[0] = true;
  const sum = column => a.reduce((total, row, i) => total + (chosen[i] ? column(row, i) : 0), 0);
  return {
    chosen,
    u: Array.from({ length: N }, (_, j) => mod(sum(row => row[j]))),
    v: mod(sum((_, i) => b[i]) + bit * Math.floor(Q / 2)),
  };
}
export function decrypt({ secret }, { u, v }) {
  const value = mod(v - dot(u, secret));
  return { value, bit: Math.abs(centred(value)) > Q / 4 ? 1 : 0 };
}
export function failures(noise, tries = 3000) {
  let wrong = 0;
  for (let k = 0; k < tries; k++) {
    const pair = keys(noise, 1000 + k);
    const bit = k % 2;
    if (decrypt(pair, encrypt(pair, bit, 9000 + k)).bit !== bit) wrong++;
  }
  return wrong / tries;
}
// Without errors the secret comes out of the first equations by elimination.
export function solve(a, b) {
  const rows = a.map((row, i) => [...row, b[i]]);
  const power = (x, e) => (e ? (power((x * x) % Q, e >> 1) * (e & 1 ? x : 1)) % Q : 1);
  for (let j = 0; j < N; j++) {
    const pivot = rows.findIndex((row, i) => i >= j && row[j]);
    if (pivot < 0) return null;
    [rows[j], rows[pivot]] = [rows[pivot], rows[j]];
    const k = power(rows[j][j], Q - 2);
    rows[j] = rows[j].map(x => (x * k) % Q);
    for (let i = 0; i < rows.length; i++)
      if (i !== j) rows[i] = rows[i].map((x, c) => mod(x - rows[i][j] * rows[j][c]));
  }
  return rows.slice(0, N).map(row => row[N]);
}
export const title = it`Equazioni con errori`;
export function mount(host) {
  const set = { noise: 2, bit: 1, seed: 4 };
  const equations = el('div', {
    class: 'wide',
    tabindex: '0',
    role: 'region',
    'aria-label': it`Chiave pubblica`,
  });
  const dial = el('div', { class: 'dial-place' });
  const numbers = el('div');
  const verdict = el('p', { class: 'verdict', role: 'status' });
  const draw = () => {
    const pair = keys(set.noise, set.seed);
    const cipher = encrypt(pair, set.bit, set.seed + 500);
    const { value, bit } = decrypt(pair, cipher);
    equations.replaceChildren(
      el(
        'table',
        { class: 'signals equations' },
        el('caption', {}, it`Chiave pubblica modulo 97, con le righe sommate in evidenza`),
        el(
          'thead',
          {},
          el(
            'tr',
            {},
            ['s₁', 's₂', 's₃', 's₄'].map(name => el('th', { scope: 'col' }, name)),
            el('th', { scope: 'col' }, 'b'),
            el('th', { scope: 'col' }, it`errore (segreto)`),
          ),
        ),
        el(
          'tbody',
          {},
          pair.a.map((row, i) =>
            el(
              'tr',
              { class: cipher.chosen[i] ? 'lit' : 'dim' },
              row.map(x => el('td', {}, String(x))),
              el('td', { class: 'cool' }, String(pair.b[i])),
              el('td', { class: 'dim' }, number(pair.errors[i])),
            ),
          ),
        ),
      ),
    );
    dial.replaceChildren(clock(value, bit));
    const solved = solve(pair.a.slice(0, N), pair.b.slice(0, N));
    const wrong = failures(set.noise);
    const exact = solved?.every((x, i) => x === pair.secret[i]);
    numbers.replaceChildren(
      figures([
        [it`Segreto s`, pair.secret.join(' ')],
        [it`Cifrato (u, v)`, `${cipher.u.join(' ')} | ${cipher.v}`],
        ['v − u·s mod 97', String(value)],
        [it`Bit decifrato`, String(bit), bit === set.bit ? 'cool' : 'hot'],
        [it`Decifrazioni sbagliate`, percent(wrong, 2), wrong ? 'hot' : 'cool'],
        [it`Soluzione delle prime 4 equazioni`, solved ? solved.join(' ') : '–', exact ? 'hot' : ''],
      ]),
    );
    verdict.textContent = !set.noise
      ? it`In assenza di errori il sistema si risolve per eliminazione, e la chiave pubblica rivela il segreto.`
      : ROWS * set.noise > Q / 4
        ? it`Con errori di questa grandezza la loro somma può superare un quarto di 97, e in tal caso il bit viene decifrato in modo errato.`
        : it`Con errori di questa grandezza chi possiede s decifra sempre correttamente, mentre la soluzione del sistema approssimato fornisce un vettore diverso dal segreto.`;
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`Il segreto è un vettore di quattro numeri. La chiave pubblica contiene dieci equazioni lineari in quelle incognite, a ciascuna delle quali è stato aggiunto un piccolo errore. Per cifrare un bit si sommano alcune equazioni scelte a caso e, se il bit vale 1, si aggiunge 48, la metà di 97.`,
    ),
    el(
      'div',
      { class: 'tools' },
      options(
        it`Bit da cifrare`,
        [
          [0, it`Bit 0`],
          [1, it`Bit 1`],
        ],
        1,
        value => {
          set.bit = value;
          draw();
        },
      ),
      button(it`Nuove chiavi`, () => {
        set.seed++;
        draw();
      }),
    ),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Errore massimo di ogni equazione`,
        min: 0,
        max: 12,
        step: 1,
        value: set.noise,
        show: value => (value ? '±' + value : '0'),
        change: value => {
          set.noise = value;
          draw();
        },
      }),
    ),
    el('div', { class: 'two' }, equations, dial),
    numbers,
    verdict,
    el(
      'p',
      { class: 'aside' },
      it`Con quattro incognite e modulo 97 il segreto si trova anche esaminando tutte le possibilità, e l’esperimento ha soltanto valore illustrativo. ML-KEM applica lo stesso principio a polinomi, con dimensioni da 512 a 1024 e modulo 3329.`,
    ),
  );
  draw();
}
// The numbers modulo 97 on a circle: near 0 the bit is 0, near 48 it is 1.
function clock(value, bit) {
  const [c, r] = [130, 96];
  const at = (x, far = r) => {
    const angle = (x / Q) * 2 * Math.PI - Math.PI / 2;
    return [c + far * Math.cos(angle), c + far * Math.sin(angle)];
  };
  const arc = (from, to) => {
    const [[x0, y0], [x1, y1]] = [at(from), at(to)];
    return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  const [x, y] = at(value);
  return svg(
    'svg',
    { class: 'clock', viewBox: '0 0 260 260', role: 'img', 'aria-label': it`Risultato ${value}: bit ${bit}` },
    svg('path', { class: 'zero', d: arc(-Q / 4, Q / 4) }),
    svg('path', { class: 'one', d: arc(Q / 4, (3 * Q) / 4) }),
    Array.from({ length: Q }, (_, k) =>
      svg('circle', { class: 'tick', cx: at(k, r - 12)[0], cy: at(k, r - 12)[1], r: 1.1 }),
    ),
    svg('path', { class: 'hand', d: `M${c} ${c}L${x} ${y}` }),
    svg('circle', { class: 'tip', cx: x, cy: y, r: 6 }),
    svg('text', { x: c, y: 18, 'text-anchor': 'middle', class: 'pole' }, 'bit 0'),
    svg('text', { x: c, y: 254, 'text-anchor': 'middle', class: 'pole' }, 'bit 1'),
    svg('text', { x: c, y: c + 26, 'text-anchor': 'middle', class: 'pole big' }, String(value)),
  );
}
