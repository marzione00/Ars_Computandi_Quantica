// The state of n qubits: 2ⁿ complex amplitudes. Wire 0 is the first of the drawing and the leftmost digit of a label,
// so it is the most significant bit of the index.
export class State {
  constructor(n, re = null, im = null) {
    this.n = n;
    this.size = 2 ** n;
    this.re = re ?? new Float64Array(this.size);
    this.im = im ?? new Float64Array(this.size);
    if (!re) this.re[0] = 1;
  }
  copy() {
    return new State(this.n, this.re.slice(), this.im.slice());
  }
  mask(wire) {
    return 1 << (this.n - 1 - wire);
  }
  probability(i) {
    return this.re[i] ** 2 + this.im[i] ** 2;
  }
  probabilities() {
    return Float64Array.from({ length: this.size }, (_, i) => this.probability(i));
  }
  label(i) {
    return i.toString(2).padStart(this.n, '0');
  }
  // The indices touched by a gate: those where every control has the required value.
  filter(controls) {
    let care = 0;
    let want = 0;
    for (const { wire, on } of controls) {
      care |= this.mask(wire);
      if (on) want |= this.mask(wire);
    }
    return i => (i & care) === want;
  }
  apply(op) {
    const { re, im, size } = this;
    const active = this.filter(op.controls);
    if (op.swap) {
      const [a, b] = op.targets.map(wire => this.mask(wire));
      for (let i = 0; i < size; i++)
        if (i & a && !(i & b) && active(i)) {
          const j = i ^ a ^ b;
          [re[i], re[j]] = [re[j], re[i]];
          [im[i], im[j]] = [im[j], im[i]];
        }
      return this;
    }
    const bit = this.mask(op.targets[0]);
    const [[[ar, ai], [br, bi]], [[cr, ci], [dr, di]]] = op.matrix;
    for (let i = 0; i < size; i++) {
      if (i & bit || !active(i)) continue;
      const j = i | bit;
      const [xr, xi, yr, yi] = [re[i], im[i], re[j], im[j]];
      re[i] = ar * xr - ai * xi + br * yr - bi * yi;
      im[i] = ar * xi + ai * xr + br * yi + bi * yr;
      re[j] = cr * xr - ci * xi + dr * yr - di * yi;
      im[j] = cr * xi + ci * xr + dr * yi + di * yr;
    }
    return this;
  }
  // The probability of reading 1 on a wire.
  one(wire) {
    const bit = this.mask(wire);
    let p = 0;
    for (let i = 0; i < this.size; i++) if (i & bit) p += this.probability(i);
    return Math.min(1, Math.max(0, p));
  }
  // The state after an outcome: the other components vanish, the remaining ones are normalised.
  project(wire, outcome) {
    const bit = this.mask(wire);
    const p = outcome ? this.one(wire) : 1 - this.one(wire);
    const k = 1 / Math.sqrt(p);
    for (let i = 0; i < this.size; i++) {
      const keep = Boolean(i & bit) === Boolean(outcome);
      this.re[i] = keep ? this.re[i] * k : 0;
      this.im[i] = keep ? this.im[i] * k : 0;
    }
    return this;
  }
  flip(wire) {
    return this.apply({
      controls: [],
      targets: [wire],
      matrix: [
        [
          [0, 0],
          [1, 0],
        ],
        [
          [1, 0],
          [0, 0],
        ],
      ],
    });
  }
  overlap(other) {
    let re = 0;
    let im = 0;
    for (let i = 0; i < this.size; i++) {
      re += this.re[i] * other.re[i] + this.im[i] * other.im[i];
      im += this.re[i] * other.im[i] - this.im[i] * other.re[i];
    }
    return re * re + im * im;
  }
}
