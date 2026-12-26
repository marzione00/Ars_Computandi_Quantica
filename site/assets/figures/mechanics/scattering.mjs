// An electron that meets a potential made of flat pieces, and a packet that meets a barrier. Lengths in nanometres,
// energies in electronvolts, times in femtoseconds.
const WAVE = 5.1231673; // √(2m · 1 eV)/ħ, in 1/nm
const [PACE, ACTION] = [0.1157676, 0.6582120]; // prettier-ignore

/** The function and its derivative after a distance, where the potential is flat: curve is 2m(E − V)/ħ². */
function carry([value, slope], curve, distance) {
  const rate = Math.sqrt(Math.abs(curve));
  if (rate * Math.abs(distance) < 1e-9) return [value + slope * distance, slope];
  const [c, s] =
    curve > 0
      ? [Math.cos(rate * distance), Math.sin(rate * distance)]
      : [Math.cosh(rate * distance), Math.sinh(rate * distance)];
  return [value * c + (slope * s) / rate, slope * c - Math.sign(curve) * rate * value * s];
}
/**
 * The stationary state for an energy, with the electron that arrives from the left with amplitude 1.
 * pieces: [from, to, height] one after the other. after: the potential beyond the last one.
 * back and through are the probabilities, size(x) is the square of the wave.
 */
export function scatter(energy, pieces, after = 0) {
  const curve = height => WAVE ** 2 * (energy - height);
  const [k, beyond] = [WAVE * Math.sqrt(energy), Math.sqrt(Math.abs(curve(after)))];
  const free = curve(after) > 0;
  const last = pieces.at(-1)[1];
  // The matrices are real: the real part of the wave and the imaginary one go back through the pieces separately.
  const end = free ? [[1, 0], [0, beyond]] : [[1, -beyond], [0, 0]]; // prettier-ignore
  const marks = [end];
  for (const [from, to, height] of pieces.toReversed())
    marks.unshift(marks[0].map(part => carry(part, curve(height), from - to)));
  const [[a, da], [b, db]] = marks[0];
  // The wave on the left is in + out: each is half of the value, plus or minus the slope divided by ik.
  const arriving = [(a + db / k) / 2, (b - da / k) / 2];
  const leaving = [(a - db / k) / 2, (b + da / k) / 2];
  const whole = Math.hypot(...arriving) ** 2;
  const first = pieces[0][0];
  const size = x => {
    let i = pieces.findIndex(([, to]) => x < to);
    if (i < 0) return (free ? 1 : Math.exp(-2 * beyond * (x - last))) / whole;
    const [start, height] = x < first ? [first, 0] : [pieces[i][1], pieces[i][2]];
    if (x >= first) i += 1;
    return Math.hypot(...marks[i].map(part => carry(part, curve(height), x - start)[0])) ** 2 / whole;
  };
  return {
    back: Math.hypot(...leaving) ** 2 / whole,
    through: free ? beyond / k / whole : 0,
    size,
  };
}

export const COLLISION = {
  width: 1.5,
  energy: 0.5,
  start: -8,
  height: 1,
  thick: 0.25,
  reach: 17,
  step: 0.05,
};
/**
 * The density of a packet at every half femtosecond, by the method of Crank and Nicolson.
 * Each moment is a list of densities at the points from −reach to reach.
 */
export function collide(moments, { width, energy, start, height, thick, reach, step } = COLLISION) {
  const count = Math.round((2 * reach) / step) + 1;
  const places = Array.from({ length: count }, (_, i) => i * step - reach);
  const number = WAVE * Math.sqrt(energy);
  const norm = (2 * Math.PI * width ** 2) ** -0.25;
  const wall = places.map(x => {
    const inside = thick / 2 - Math.abs(x);
    return Math.abs(inside) < step / 4 ? height / 2 : inside > 0 ? height : 0;
  });
  const re = Float64Array.from(
    places,
    x => norm * Math.exp(-((x - start) ** 2) / (4 * width ** 2)) * Math.cos(number * x),
  );
  const im = Float64Array.from(
    places,
    x => norm * Math.exp(-((x - start) ** 2) / (4 * width ** 2)) * Math.sin(number * x),
  );
  const tick = 0.05;
  const beside = (-PACE * tick) / (4 * step ** 2); // half a step of H/ħ, outside the diagonal
  const middle = wall.map(v => -2 * beside + (v * tick) / (2 * ACTION));
  // (1 + iA)ψ′ = (1 − iA)ψ, with A of three diagonals: elimination from the left, then substitution from the right.
  const [cr, ci, dr, di] = Array.from({ length: 4 }, () => new Float64Array(count));
  const advance = () => {
    for (let i = 0; i < count; i++) {
      const sum = part => middle[i] * part[i] + beside * ((part[i - 1] ?? 0) + (part[i + 1] ?? 0));
      const [right, left] = [re[i] + sum(im), im[i] - sum(re)];
      // The pivot is 1 + iA(i,i) − i·beside·c(i−1).
      const pr = 1 + (i ? beside * ci[i - 1] : 0);
      const pi = middle[i] - (i ? beside * cr[i - 1] : 0);
      const size = pr * pr + pi * pi;
      cr[i] = (beside * pi) / size;
      ci[i] = (beside * pr) / size;
      const ur = right + (i ? beside * di[i - 1] : 0);
      const ui = left - (i ? beside * dr[i - 1] : 0);
      dr[i] = (ur * pr + ui * pi) / size;
      di[i] = (ui * pr - ur * pi) / size;
    }
    for (let i = count - 1; i >= 0; i--) {
      const [nr, ni] = i < count - 1 ? [re[i + 1], im[i + 1]] : [0, 0];
      re[i] = dr[i] - (cr[i] * nr - ci[i] * ni);
      im[i] = di[i] - (cr[i] * ni + ci[i] * nr);
    }
  };
  const density = () => places.map((_, i) => re[i] ** 2 + im[i] ** 2);
  const list = [density()];
  while (list.length < moments) {
    for (let i = 0; i < Math.round(0.5 / tick); i++) advance();
    list.push(density());
  }
  return { places, list };
}
