// Three beads on a stretched thread: an irregular motion, and the three in which they swing together.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const HALF = Math.SQRT1_2;
/** The three motions: the square of the frequency, in units of ω₀, and the shape, with length 1. */
export const MODES = [
  { square: 2 - Math.SQRT2, shape: [0.5, HALF, 0.5] },
  { square: 2, shape: [HALF, 0, -HALF] },
  { square: 2 + Math.SQRT2, shape: [0.5, -HALF, 0.5] },
];
/** Where the beads are at a time, when they are let go from rest in a given position. */
export function position(start, time) {
  const parts = MODES.map(({ square, shape }) => {
    const part = shape.reduce((sum, v, j) => sum + v * start[j], 0);
    return shape.map(v => v * part * Math.cos(Math.sqrt(square) * time));
  });
  return start.map((_, j) => parts.reduce((sum, part) => sum + part[j], 0));
}
const PLUCKED = [1, 0, 0];
const LAST = 9; // the time shown at the end of the first moment, in units of 1/ω₀

export function figure() {
  const scene = new Scene(
    it`Tre perline su un filo teso, in un moto qualsiasi e nei tre modi di oscillazione`,
  );
  const [gap, y, z, size] = [112, 76, 84, 52];
  scene.board([4 * gap + 48, 152]);
  const x = j => 24 + gap * j;
  for (const j of [0, 4]) scene.box([x(j) - 9, y - 9, 0], [18, 18, z + 10]);
  scene.wire(
    [
      [x(0), y, z],
      [x(4), y, z],
    ],
    'axis',
  );
  const thread = scene.wire([[x(0), y, z]], 'curve blue');
  const beads = [1, 2, 3].map(j => scene.ball([x(j), y, z], 11, 'amber'));
  scene.room([x(2), y, z + size * 1.5], [x(2), y, 0]);
  [1, 2, 3].forEach(j => scene.engrave([x(j), y + 40, 0], String(j), { size: 20, name: 'quiet' }));
  const ends = [position(PLUCKED, LAST), ...MODES.map(({ shape }) => shape.map(v => v * Math.SQRT2))];
  const told = MODES.map(({ square }) => number(Math.sqrt(square)));
  const steps = [
    it`La sola prima perlina è stata spostata e lasciata andare. Il movimento si trasmette alle altre, e la forma del filo cambia di continuo senza una regola apparente.`,
    it`Primo modo: le tre perline oscillano nello stesso verso, con la frequenza più bassa, ${told[0]} volte ω₀. La forma si conserva, e ne varia soltanto l’ampiezza.`,
    it`Secondo modo: la perlina centrale resta ferma e le altre due si muovono in versi opposti. La frequenza è ${told[1]} volte ω₀.`,
    it`Terzo modo: ogni perlina si muove in verso opposto alle vicine. I tratti di filo sono i più inclinati, il richiamo è il più intenso, e la frequenza sale a ${told[2]} volte ω₀.`,
  ];
  function show(k, t) {
    const moving = k ? ends[k].map(v => v * Math.cos(2 * Math.PI * t)) : position(PLUCKED, LAST * t);
    const near = k ? Math.min(1, 5 * t) : 1; // the shape of before gives way at once
    const now = moving.map((v, j) => mix(ends[Math.max(0, k - 1)][j], v, near));
    beads.forEach((bead, j) => bead.shift([0, 0, size * now[j]]));
    thread.draw([0, ...now, 0].map((v, j) => [x(j), y, z + size * v]));
  }
  return { scene, steps, show };
}
