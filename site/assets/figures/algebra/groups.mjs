// Groups: the powers of a remainder on a circle, the remainders by two divisors, a subgroup and its characters.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle, mix } from '../engine/space.mjs';
import { arrived } from '../transition/plot.mjs';

export const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** The remainders that have an inverse. */
export const units = n => Array.from({ length: n }, (_, a) => a).filter(a => gcd(a, n) === 1);
/** The cycle of a start under the multiplication by a: for the start 1, the powers of a. */
export function orbit(a, n, start = 1) {
  const list = [start];
  for (let x = (start * a) % n; x !== start; x = (x * a) % n) list.push(x);
  return list;
}
/** All the cycles of the invertible remainders: the cosets of the powers of a. */
export function cosets(a, n) {
  const left = new Set(units(n));
  const list = [];
  while (left.size) {
    const cycle = orbit(a, n, Math.min(...left));
    cycle.forEach(x => left.delete(x));
    list.push(cycle);
  }
  return list;
}

const N = 21;
export function cycles() {
  const scene = new Scene(it`I resti modulo 21 su una circonferenza e i cicli della moltiplicazione per 2`);
  scene.board([320, 320]);
  const at = (x, r = 116) => {
    const angle = (2 * Math.PI * x) / N - Math.PI / 2;
    return [160 + r * Math.cos(angle), 160 + r * Math.sin(angle), 0];
  };
  scene.wire(circle([160, 160, 0], 116), 'track');
  const [powers, others] = [orbit(2, N), orbit(2, N, 5)];
  const chords = [powers, others].map((list, i) =>
    list.map((x, j) => scene.wire([at(x), at(list[(j + 1) % list.length])], `curve ${i ? 'amber' : 'blue'}`)),
  );
  const invertible = new Set(units(N));
  const balls = Array.from({ length: N }, (_, x) => {
    scene.engrave(at(x, 142), String(x), { size: 17, name: invertible.has(x) ? '' : 'quiet' });
    return scene.ball(at(x), invertible.has(x) ? 8 : 4);
  });
  const steps = [
    it`I dodici punti più grandi sono i resti privi di divisori comuni con 21, che hanno un inverso.`,
    it`Partendo da 1 e moltiplicando per 2 si incontrano 2, 4 e 8.`,
    it`Seguono 16 e 11, perché 32 diviso per 21 dà resto 11, e poi di nuovo 1. L’ordine di 2 è 6.`,
    it`Partendo da 5, che non è fra le potenze di 2, si percorre un secondo ciclo di sei resti. I due insiemi esauriscono i dodici resti invertibili.`,
  ];
  /** When the j-th place of a cycle is reached, as a moment and a share of it. */
  const reached = (k, t, moment, from, count) => j => {
    const share = arrived(moment, k, t) * count;
    return Math.min(1, Math.max(0, share - (j - from)));
  };
  function show(k, t) {
    const early = reached(k, t, 1, 0, 3);
    const late = reached(k, t, 2, 3, 3);
    const second = reached(k, t, 3, 0, 6);
    chords[0].forEach((chord, j) => {
      const share = j < 3 ? early(j) : late(j);
      chord.reveal(share).fade(share > 0 ? 1 : 0);
    });
    chords[1].forEach((chord, j) => chord.reveal(second(j)).fade(second(j) > 0 ? 1 : 0));
    powers.forEach((x, j) => {
      const share = j === 0 ? arrived(1, k, t) : j <= 3 ? early(j - 1) : late(j - 1);
      balls[x].colour(share >= 1 || (j === 0 && k > 0) ? 'blue' : '');
    });
    others.forEach((x, j) => balls[x].colour((j === 0 ? k === 3 : second(j - 1) >= 1) ? 'amber' : ''));
  }
  return { scene, steps, show };
}

/** The square roots of 1. */
export const roots = n => units(n).filter(x => (x * x) % n === 1);
export function square() {
  const scene = new Scene(it`I resti modulo 21 in una tabella di tre righe e sette colonne`);
  const [GAP, SIDE] = [62, 48];
  scene.board([7 * GAP + 24, 3 * GAP + 54]);
  const place = x => [20 + (x % 7) * GAP, 20 + (x % 3) * GAP];
  for (let j = 0; j < 7; j++)
    scene.engrave([44 + j * GAP, 3 * GAP + 36, 0], String(j), { size: 18, name: 'quiet' });
  const marked = new Set(roots(N));
  const parts = Array.from({ length: N }, (_, x) => ({ x, order: (x % 3) * 7 + (x % 7) }))
    .sort((a, b) => a.order - b.order)
    .map(({ x }) => {
      const [left, top] = place(x);
      return { x, part: scene.column([left, top, 0], [SIDE, SIDE]) };
    });
  const texts = parts.map(({ x }) => {
    const [left, top] = place(x);
    return scene.text([left + SIDE / 2, top + SIDE / 2, 0], String(x));
  });
  scene.room([20, 20, 80]);
  const limits = [3, 7, N, N];
  const steps = [
    it`La riga indica il resto per 3, la colonna quello per 7. I numeri 0, 1 e 2 scendono in diagonale.`,
    it`Il numero 3 torna alla prima riga e prosegue verso destra, fino a 6.`,
    it`Il numero 7 torna alla prima colonna, e così di seguito. Al termine ogni casella contiene un solo numero.`,
    it`Le radici quadrate di 1 hanno resti 1 o −1 nelle due direzioni: sono 1, 8, 13 e 20.`,
  ];
  function show(k, t) {
    const seen = mix(k ? limits[k - 1] : 0, limits[k], t);
    parts.forEach(({ x, part }, i) => {
      const here = Math.min(1, Math.max(0, seen - x));
      const raised = marked.has(x) ? arrived(3, k, t) : 0;
      const height = here * (14 + 40 * raised);
      part.grow(height).colour(here < 0.01 ? '' : raised > 0.02 ? 'amber' : 'blue');
      texts[i].shift([0, 0, height + 26]).fade(here);
    });
  }
  return { scene, steps, show };
}

/** The probabilities of the characters when the elements of a list are superposed in the group of n remainders. */
export const characters = (list, n) =>
  Array.from({ length: n }, (_, k) => {
    const angles = list.map(x => (2 * Math.PI * k * x) / n);
    const [re, im] = [Math.cos, Math.sin].map(f => angles.reduce((sum, angle) => sum + f(angle), 0));
    return (re * re + im * im) / (n * list.length);
  });
const LISTS = [[0, 4], [1, 5], [1, 3, 5, 7], [3]];
export function dual() {
  const scene = new Scene(it`Gli elementi sovrapposti di un gruppo e le probabilità dei suoi caratteri`);
  const [GAP, SIDE, TALL] = [54, 36, 130];
  scene.board([8 * GAP + 24, 230]);
  const rows = [22, 126].map(y => {
    const parts = Array.from({ length: 8 }, (_, i) => scene.column([22 + i * GAP, y, 0], [SIDE, SIDE]));
    for (let i = 0; i < 8; i++)
      scene.engrave([40 + i * GAP, y + SIDE + 20, 0], String(i), { size: 16, name: 'quiet' });
    return parts;
  });
  scene.room([22, 22, TALL]);
  const before = LISTS.map(list => rows[0].map((_, i) => (list.includes(i) ? 1 / list.length : 0)));
  const after = LISTS.map(list => characters(list, 8));
  const steps = [
    it`Nella fila posteriore sono sovrapposti gli elementi 0 e 4, che formano un sottogruppo. In quella anteriore compaiono i caratteri 0, 2, 4 e 6, ciascuno con probabilità ${percent(0.25)}.`,
    it`Con la classe laterale formata da 1 e 5 le probabilità dei caratteri restano le stesse.`,
    it`Con i quattro numeri dispari, classe del sottogruppo dei pari, restano due caratteri, 0 e 4, con probabilità ${percent(0.5)}.`,
    it`Con un solo elemento i caratteri sono tutti possibili, con probabilità ${percent(0.125)}. Più grande è il sottogruppo, meno sono i caratteri: il prodotto dei due numeri è sempre ${number(8, 0)}.`,
  ];
  function show(k, t) {
    const last = Math.max(0, k - 1);
    [before, after].forEach((lists, side) =>
      rows[side].forEach((part, i) => {
        const value = mix(lists[last][i], lists[k][i], t);
        part.grow(value * TALL).colour(value < 0.004 ? '' : side ? 'amber' : 'blue');
      }),
    );
  }
  return { scene, steps, show };
}
