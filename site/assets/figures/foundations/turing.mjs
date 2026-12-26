// A Turing machine that adds 1 to a binary number: the tape is a row of cells, the head moves above it and reads or
// writes one symbol at a time, the state is written on the head. The run is computed, not described.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during, mix } from '../engine/space.mjs';

const CELL = 46;
const BLANK = '·';
const TAPE = [BLANK, '1', '0', '1', '1', BLANK];
/** state, symbol → symbol written, movement, next state. */
const TABLE = {
  'A 0': ['0', 1, 'A'],
  'A 1': ['1', 1, 'A'],
  [`A ${BLANK}`]: [BLANK, -1, 'B'],
  'B 1': ['0', -1, 'B'],
  'B 0': ['1', 0, 'F'],
  [`B ${BLANK}`]: ['1', 0, 'F'],
};

/** Every configuration of the machine from the first to the last: { tape, head, state, rule }. */
export function run(tape) {
  const out = [{ tape, head: 1, state: 'A', rule: null }];
  while (out.at(-1).state !== 'F') {
    const { tape: before, head, state } = out.at(-1);
    const read = before[head];
    const [write, move, next] = TABLE[`${state} ${read}`];
    out.push({
      tape: before.with(head, write),
      head: head + move,
      state: next,
      rule: { read, write, move, state },
    });
  }
  return out;
}
const MOVES = { '-1': it`si sposta a sinistra`, 0: it`resta ferma`, 1: it`si sposta a destra` };
const sentence = ({ rule, state }) => {
  if (!rule)
    return it`Il nastro contiene il numero 1011. La testina si trova sulla prima cifra e la macchina è nello stato A.`;
  const text = it`Nello stato ${rule.state} la macchina legge ${rule.read}, scrive ${rule.write}, ${MOVES[rule.move]} e passa allo stato ${state}.`;
  return state === 'F'
    ? text + it` Il nastro contiene ora 1100, il successore di 1011, e il calcolo termina.`
    : text;
};

export function figure() {
  const moments = run(TAPE);
  const scene = new Scene(it`Una macchina di Turing con il nastro, la testina e la tabella delle regole`);
  scene.board([400, 210]);
  // The table of the rules lies on the board, behind the tape.
  const rules = Object.entries(TABLE).map(([key, [write, move, next]], i) => {
    const place = [36 + 118 * (i % 3), 16 + 34 * Math.floor(i / 3), 0];
    const tile = scene.box(place, [110, 26, 4]);
    const sign = { '-1': '←', 0: '•', 1: '→' }[move];
    const text = `${key.replace(' ', ',')} : ${write} ${sign} ${next}`;
    scene.engrave([place[0] + 55, place[1] + 18, 4], text, { size: 14 });
    return { key, tile };
  });
  const cells = TAPE.map((symbol, i) => {
    const corner = [40 + CELL * i, 130, 0];
    const box = scene.box(corner, [CELL - 4, CELL - 4, 16]);
    const text = scene.engrave([corner[0] + 21, corner[1] + 30, 16], symbol, { size: 27 });
    return { box, text };
  });
  // The head stands above the first cell; the state is written on its side.
  const ray = [
    [61, 151, 62],
    [61, 151, 18],
  ];
  const head = scene.above(() => ({
    beam: scene.wire(ray, 'beam amber'),
    box: scene.box([44, 134, 62], [34, 34, 30], 'amber'),
    state: scene.engrave([61, 168, 69], 'A', { side: 'left', size: 22, name: 'amber' }),
    name: scene.plate([44, 151, 92], [-30, -56], it`Testina e stato`, 'amber'),
  }));
  scene.plate([310, 172, 8], [70, 50], it`Nastro`);
  scene.plate([382, 40, 4], [40, -60], it`Regole`);

  function show(k, t) {
    const { tape, head: place, state, rule } = moments[k];
    const before = moments[Math.max(0, k - 1)];
    const at = mix(before.head, place, during(t, 0.55, 1));
    for (const part of Object.values(head)) part.shift([CELL * at, 0, 0]);
    head.state.write(t > 0.5 ? state : before.state);
    cells.forEach(({ box, text }, i) => {
      text.write(t > 0.35 ? tape[i] : before.tape[i]);
      box.colour(Math.round(at) === i ? 'amber' : rule && before.head === i ? 'blue' : '');
    });
    for (const { key, tile } of rules)
      tile.colour(rule && key === `${rule.state} ${rule.read}` ? 'blue' : '');
  }
  return { scene, steps: moments.map(sentence), show };
}
