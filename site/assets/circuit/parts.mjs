// What a part of the register looks like by itself: reduced matrices, Bloch vectors, entropies.
// A Hermitian matrix of dimension d is kept as { d, re, im }, by rows.
export function reduced(state, wires) {
  const d = 2 ** wires.length;
  const re = new Float64Array(d * d);
  const im = new Float64Array(d * d);
  const masks = wires.map(wire => state.mask(wire));
  const all = masks.reduce((a, b) => a | b, 0);
  const offsets = Array.from({ length: d }, (_, k) =>
    masks.reduce((sum, mask, j) => sum | (k & (1 << (wires.length - 1 - j)) ? mask : 0), 0),
  );
  for (let rest = 0; rest < state.size; rest++) {
    if (rest & all) continue;
    for (let a = 0; a < d; a++) {
      const i = rest | offsets[a];
      const [xr, xi] = [state.re[i], state.im[i]];
      if (!xr && !xi) continue;
      for (let b = 0; b < d; b++) {
        const j = rest | offsets[b];
        re[a * d + b] += xr * state.re[j] + xi * state.im[j];
        im[a * d + b] += xi * state.re[j] - xr * state.im[j];
      }
    }
  }
  return { d, re, im };
}
// The point of the Bloch ball: length 1 for a pure state, 0 for a qubit that holds no information by itself.
export function bloch(state, wire) {
  const { re, im } = reduced(state, [wire]);
  return [2 * re[1], -2 * im[1], re[0] - re[3]];
}
// Eigenvalues, through the real symmetric matrix [[A, −B], [B, A]], whose eigenvalues are those of A + iB taken twice.
function eigenvalues({ d, re, im }) {
  const n = 2 * d;
  const m = Array.from({ length: n }, (_, i) =>
    Float64Array.from({ length: n }, (_, j) => {
      const k = (i % d) * d + (j % d);
      if (i < d === j < d) return re[k];
      return i < d ? -im[k] : im[k];
    }),
  );
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += m[p][q] ** 2;
    if (off < 1e-24) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(m[p][q]) < 1e-16) continue;
        const angle = 0.5 * Math.atan2(2 * m[p][q], m[q][q] - m[p][p]);
        const [c, s] = [Math.cos(angle), Math.sin(angle)];
        for (let k = 0; k < n; k++) {
          const [a, b] = [m[k][p], m[k][q]];
          m[k][p] = c * a - s * b;
          m[k][q] = s * a + c * b;
        }
        for (let k = 0; k < n; k++) {
          const [a, b] = [m[p][k], m[q][k]];
          m[p][k] = c * a - s * b;
          m[q][k] = s * a + c * b;
        }
      }
  }
  return Array.from({ length: n }, (_, i) => m[i][i])
    .sort((a, b) => b - a)
    .filter((_, i) => i % 2 === 0);
}
// Von Neumann entropy, in bits.
const entropyOf = values => values.reduce((sum, v) => (v > 1e-12 ? sum - v * Math.log2(v) : sum), 0);
export const entropy = (state, wires) => Math.max(0, entropyOf(eigenvalues(reduced(state, wires))));
