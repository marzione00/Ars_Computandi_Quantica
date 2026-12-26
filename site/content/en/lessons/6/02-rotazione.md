---
titolo: Stopping at the right moment
obiettivo: See the iteration as a rotation and count the repetitions.
simbolo: rotazione
slide: 123
fonti: Mermin, §§4.2, 4.4
---
With more boxes a single iteration is not enough, and too many spoil the result. The reason can be seen in a two-dimensional drawing.

Let $\ket{B}$ be the normalised sum of the solutions and $\ket{A}$ that of the other boxes. Throughout the algorithm the state stays in the plane of these two vectors. At the beginning it forms with $\ket{A}$ an angle $\theta$ such that

$$\sin\theta = \sqrt{\frac{M}{N}},$$

where $M$ is the number of solutions and $N$ that of the boxes. The oracle and the diffuser are two reflections, and two reflections in a row make a rotation: each iteration advances by $2\theta$. After $k$ iterations the probability of success is

$$P_k = \sin^2((2k+1)\theta).$$

```esempio vista=results
// One solution, 101, among eight boxes: two iterations.

// Three qubits: eight boxes.
qubit[3] q;
// Three bits for the box that is found.
bit[3] c;
// The oracle: flips the sign of 101.
gate oracle a, b, d {
  // In 101 the middle digit is 0: it is flipped.
  x b;
  // Flips the sign of 111, which now corresponds to 101.
  ctrl(2) @ z a, b, d;
  // Puts the middle digit back as it was.
  x b;
}
// The diffuser: reflection about the mean.
gate diffuser a, b, d {
  // Takes the mean of the amplitudes to the state 000.
  h a; h b; h d;
  // Takes 000 to 111.
  x a; x b; x d;
  // Flips the sign of 111.
  ctrl(2) @ z a, b, d;
  // Takes 111 back to 000.
  x a; x b; x d;
  // Returns to the boxes.
  h a; h b; h d;
}
// Eight equal amplitudes.
h q;
// Two iterations. Try changing 2 to 1 or to 3.
for int k in [1:2] {
  // Marks the solution.
  oracle q[2], q[1], q[0];
  // Increases its amplitude.
  diffuser q[2], q[1], q[0];
}
// Reads the box: 101 with a probability close to 0.95.
c = measure q;
```
```uscita
000 1/128
001 1/128
010 1/128
011 1/128
100 1/128
101 121/128
110 1/128
111 1/128
```

| Iterations | Success |
|---|---|
| 0 | 12.5% |
| 1 | 78.1% |
| 2 | 94.5% |
| 3 | 33.0% |

At the third iteration the state has gone past the direction $\ket{B}$ and moves away. The right number is close to $\frac{\pi}{4}\sqrt{N/M}$: it grows like the square root of the number of boxes, against the proportional growth of a classical search.

## What can be promised {#limiti}

The gain is quadratic and no other quantum procedure can do better, if the problem really has no structure. The oracle must be a circuit that verifies a solution: an arbitrary list of data would first have to be loaded, and that cost can cancel the advantage.

When $M$ is not known, one does not know where to stop. The procedure then goes by trials, with a number of iterations chosen at random in a growing interval, checking the candidate each time.

## Exercise: Two solutions out of eight {#due_su_otto}

With two solutions among eight boxes $\sin\theta = 1/2$, hence $\theta = 30°$, and a single iteration leads to 90°. The oracle marks 001 and 101. Add the diffuser.

```inizio
qubit[3] q;
bit[3] c;
h q;
// The oracle: q[1] is 0 and q[0] is 1, q[2] is free.
x q[1];
cz q[1], q[0];
x q[1];
// The diffuser on three qubits.

c = measure q;
```
```soluzione confronta=uscita
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
// H, X, a Z with two controls, X, H.
h q;
x q;
ctrl(2) @ z q[2], q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
h q;
ctrl(2) @ z q[2], q[1], q[0];
h q;
c = measure q;
```
```suggerimento
It is the same scheme as with two qubits, with one more control on the Z.
```
