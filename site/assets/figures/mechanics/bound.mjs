// The two lowest states of an electron in two equal wells, and in one, from the conditions at the walls. Lengths are in
// nanometres and energies in electronvolts.
const WAVE = 5.123167; // the wave number of an electron of one electronvolt, in 1/nm

/** The law of the wave number inside the well and of the fall outside, for an energy below the edge. */
const pace = (energy, depth) => [WAVE * Math.sqrt(energy), WAVE * Math.sqrt(depth - energy)];
/** How the wave leaves the barrier: even, odd, or as if the other well were not there. */
const LEAVING = { even: Math.tanh, odd: x => 1 / Math.tanh(x), alone: () => 1 };

/**
 * The lowest state of a kind: { energy, wave(x), depth, inside(x) }. The origin is the middle of the barrier, or of the
 * only well; the wave is normalised.
 */
export function bound({ depth, width = 1, barrier = 0, kind = 'alone' }) {
  const leaving = LEAVING[kind];
  const excess = energy => {
    const [k, q] = pace(energy, depth);
    return k * width - Math.atan(q / k) - Math.atan((q / k) * leaving((q * barrier) / 2));
  };
  let [low, high] = [1e-9 * depth, (1 - 1e-12) * depth];
  for (let i = 0; i < 100; i++) {
    const middle = (low + high) / 2;
    if (excess(middle) > 0) high = middle;
    else low = middle;
  }
  const energy = (low + high) / 2;
  const [k, q] = pace(energy, depth);
  const turn = Math.atan((q / k) * leaving((q * barrier) / 2));
  const start = kind === 'alone' ? -width / 2 : barrier / 2;
  const hill = {
    even: x => Math.cosh(q * x) / Math.cosh((q * barrier) / 2),
    odd: x => Math.sinh(q * x) / Math.sinh((q * barrier) / 2),
    alone: x => Math.exp(q * (x - start)),
  }[kind];
  const well = x => Math.cos(k * (x - start) - turn) / Math.cos(turn);
  const right = x => {
    if (x < start) return hill(x);
    if (x <= start + width) return well(x);
    return well(start + width) * Math.exp(-q * (x - start - width));
  };
  const shape = x => (kind === 'alone' ? right(x) : x < 0 ? (kind === 'odd' ? -1 : 1) * right(-x) : right(x));
  const reach = Math.abs(start) + width + 12 / q;
  const parts = 6000;
  let total = 0;
  for (let i = 0; i < parts; i++) total += shape(-reach + ((i + 0.5) * 2 * reach) / parts) ** 2;
  const scale = 1 / Math.sqrt((total * 2 * reach) / parts);
  return { energy, wave: x => scale * shape(x) };
}
