// The eigenvalues and the eigenvectors of a symmetric matrix that has elements only on the diagonal and beside it: the
// matrix of a chain, and that of a particle on a line of points. The eigenvalues are found by counting how many lie
// below a number, the eigenvectors by solving the system twice with that number taken away from the diagonal.

/** How many eigenvalues are smaller than x: the signs of the pivots of the elimination on A − xI. */
function below(diagonal, beside, x) {
  let count = 0;
  let pivot = Infinity; // nothing is taken away from the first element
  for (const value of diagonal) {
    pivot = value - x - (beside * beside) / pivot || 1e-300;
    if (pivot < 0) count++;
  }
  return count;
}
/** The k-th eigenvalue, counted from 0, by halving an interval that holds all of them. */
function eigenvalue(diagonal, beside, k) {
  const reach = 2 * Math.abs(beside);
  let low = Math.min(...diagonal) - reach;
  let high = Math.max(...diagonal) + reach;
  for (let i = 0; i < 100 && high > low; i++) {
    const middle = (low + high) / 2;
    if (middle === low || middle === high) break;
    if (below(diagonal, beside, middle) > k) high = middle;
    else low = middle;
  }
  return (low + high) / 2;
}
/** Solves the system (A − xI)v = given. */
function solve(diagonal, beside, x, given) {
  const n = diagonal.length;
  const pivots = new Array(n);
  const v = [...given];
  for (let i = 0; i < n; i++) {
    pivots[i] = diagonal[i] - x - (i ? (beside * beside) / pivots[i - 1] : 0);
    if (Math.abs(pivots[i]) < 1e-14) pivots[i] = 1e-14;
    if (i) v[i] -= (beside / pivots[i - 1]) * v[i - 1];
  }
  for (let i = n - 1; i >= 0; i--) v[i] = (v[i] - (i < n - 1 ? beside * v[i + 1] : 0)) / pivots[i];
  return v;
}
/** The first «count» eigenvalues with their eigenvectors of length 1: [{ value, vector }]. */
export function lowest(diagonal, beside, count) {
  return Array.from({ length: count }, (_, k) => {
    const value = eigenvalue(diagonal, beside, k);
    // A start without symmetries has a part along every eigenvector.
    let vector = diagonal.map((_, i) => 1 + (((i + 1) * 7919) % 101) / 101);
    for (let i = 0; i < 4; i++) {
      const next = solve(diagonal, beside, value, vector);
      const length = Math.hypot(...next);
      vector = next.map(x => x / length);
    }
    return { value, vector: vector.find(x => Math.abs(x) > 1e-6) < 0 ? vector.map(x => -x) : vector };
  });
}
