---
titolo: Geometry and limits of quantum search
obiettivo: Interpret the iteration as a rotation, count the repetitions and prove that the advantage is the greatest possible.
simbolo: rotazione
slide: 123
fonti: M. Boyer, G. Brassard, P. Høyer, A. Tapp, Tight Bounds on Quantum Searching, 1998 | C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, Strengths and Weaknesses of Quantum Computing, 1997 | C. Zalka, Grover’s Quantum Searching Algorithm Is Optimal, 1999 | Mermin, §§4.2, 4.4
---
In lesson 6.1 a second iteration raises the probability of reading 101 from 78.1% to 94.5%. A third would lower it to 33.0%. In 1996 Michel Boyer, Gilles Brassard, Peter Høyer and Alain Tapp derived the probability of success as a function of the iteration count. Their paper, published in 1998, also treats the case of an unknown number of solutions.

## The plane of the search {#piano}

Suppose that $M$ of the $N$ elements are solutions and that both groups are nonempty. Let $\ket{B}$ be the uniform superposition of solutions and $\ket{A}$ the uniform superposition of the remaining elements. These normalised vectors are orthogonal because the groups are disjoint. Measuring the angle from the horizontal axis of unmarked elements gives

$$\ket{u} = \cos\theta \ket{A} + \sin\theta \ket{B}, \quad \sin\theta = \sqrt{\frac{M}{N}}.$$

The oracle reverses the sign of the component along $\ket{B}$ and hence reflects the vector about the axis spanned by $\ket{A}$. The diffuser then reflects it about the line through $\ket{u}$. Composing the reflections gives a rotation by $2\theta$ in the direction from the horizontal axis to $\ket{B}$. This rotation continues in the same direction even after the vector crosses the vertical axis. After $k$ iterations the directed angle from $\ket{A}$ is $(2k+1)\theta$, so the squared vertical component gives the probability of success

$$P_k = \sin^2\left((2k+1)\,\theta\right).$$

```figura nome=rotazione
The first two iterations with one solution among eight elements. Every reflection about A is the work of the oracle, every reflection about the initial state that of the diffuser.
```

## The number of iterations {#iterazioni}

The first peak of the continuous curve occurs when $(2k+1)\theta$ equals 90°. Choose the integer closest to the expression on the left in (3). For a small fraction of solutions, $\theta \approx \sqrt{M/N}$ in radians, giving the leading approximation on the right.

$$\frac{\pi}{4\theta} - \frac{1}{2} \approx \frac{\pi}{4}\sqrt{\frac{N}{M}}.$$

The final angle differs from 90° by at most $\theta$, so the error probability is at most $\sin^2\theta = M/N$. Equality holds, for example, when exactly half of the elements are solutions.

The following program looks for the solution 101 among eight elements. With $\sin\theta = 1/\sqrt{8}$ one has $\theta \approx 20.7°$, and (3) indicates two iterations.

```esempio vista=results
// Finds the solution 101 among eight elements with two iterations.

// The register distinguishes eight elements.
qubit[3] q;
// Three bits keep the element found.
bit[3] c;
// Defines the oracle, which changes the sign of the amplitude of 101.
gate oracle a, b, d {
  // Inverts the central digit, and transforms 101 into 111.
  x b;
  // Changes the sign when the three digits are 1.
  ctrl(2) @ z a, b, d;
  // Restores the central digit.
  x b;
}
// The diffuser differs from the reflection about the uniform state by a global sign.
gate diffuser a, b, d {
  // Takes the uniform state back to 000.
  h a; h b; h d;
  // Transforms 000 into 111.
  x a; x b; x d;
  // Changes the sign when the three digits are 1.
  ctrl(2) @ z a, b, d;
  // Takes 111 back to 000.
  x a; x b; x d;
  // Concludes the reflection.
  h a; h b; h d;
}
// Prepares eight equal amplitudes.
h q;
// Repeats the following instructions twice; 2 can be replaced with 1 or with 3 to compare the outcomes.
for int k in [1:2] {
  // Applies the oracle.
  oracle q[2], q[1], q[0];
  // Applies the diffuser.
  diffuser q[2], q[1], q[0];
}
// Reads the solution with probability 121/128, about 0.945.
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

| Iterations | Angle | Probability of success |
|---|---|---|
| 0 | 20.7° | 12.5% |
| 1 | 62.1° | 78.1% |
| 2 | 103.5° | 94.5% |
| 3 | 144.9° | 33.0% |

When the number $M$ of solutions is unknown, the initial angle is unknown as well. Boyer and colleagues selected the iteration count at random, checked each candidate and restarted with a gradually wider range of counts after failure. If a solution exists, the expected number of queries is of order $\sqrt{N/M}$.

```figura nome=tentativi
The probability of success with one solution among 64 elements, for Grover’s algorithm and for a classical search that chooses at the end an element not yet examined.
```

## The impossibility of doing better {#limite}

The quadratic advantage is the greatest obtainable, as Charles Bennett, Ethan Bernstein, Gilles Brassard and Umesh Vazirani proved even before the algorithm was found, with an argument that can be summarised as follows.

Consider a circuit making $T$ queries to an oracle that always returns zero. Just before the $t$-th query, take the component for which the input register contains $y$. Let $\alpha_{y,t}$ be its norm, including all possible states of the work registers. Compare this run with one in which $y$ is the unique solution. By the triangle inequality and preservation of distance under each unitary, the distance between final states is at most

$$2 \sum_{t=1}^{T} \alpha_{y,t},$$

because the two oracles differ only on input $y$. If both cases are distinguished with probability at least 2/3, the probabilities of a positive answer differ by at least 1/3, so the distance must be bounded below by a positive constant independent of $y$. A search algorithm gives such a decision procedure with one extra query to check its candidate. Squaring (4), applying Cauchy–Schwarz and summing over the inputs, with $\sum_y \alpha_{y,t}^2 = 1$ at each step, gives

$$N \cdot \text{constant} \leq \sum_y 4\, T \sum_{t=1}^{T} \alpha_{y,t}^2 = 4\, T^2,$$

and therefore $T$ must be at least of the order of $\sqrt{N}$. In 1999 Christof Zalka proved that Grover’s algorithm is optimal also as regards the constant, and that the search cannot be divided advantageously: $K$ computers working in parallel reduce the time by a factor $\sqrt{K}$, while in classical search the reduction is by a factor $K$.

## The classical counterpart {#classico}

The theorem also limits what quantum computation can offer for NP-complete problems. Every problem in NP can be treated as a search among the certificates, and if the structure of the verification is disregarded Grover’s algorithm reduces its cost from $2^n$ to $2^{n/2}$, which remains exponential. The limitation holds for the procedures that treat the verification as a closed box, and in terms of oracles it establishes that there is an oracle relative to which NP is not contained in BQP. An efficient quantum algorithm for satisfiability, if there were one, would therefore have to exploit the form of the formulas, and nobody knows whether this is possible.

A classical algorithm may use the structure of the formula to rule out many assignments at once. Its cost is then the relevant point of comparison. Lesson 6.3 examines how to incorporate an initial procedure that already favours solutions into a quantum circuit.

## Exercise: Two solutions among eight {#due_su_otto}

The oracle recognises 001 and 101. Since $\sin\theta = 1/2$, the initial angle is 30° and one iteration takes it to 90°. Insert the three-qubit diffuser just before the measurement without changing the existing instructions. The two solutions should have equal probabilities.

```inizio
qubit[3] q;
bit[3] c;
h q;
// The oracle changes the sign when q[1] is 0 and q[0] is 1.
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
// The reflection about the uniform state.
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
```regola dopo=6
Keep the preparation, oracle and measurement unchanged. The diffuser must reflect about the uniform state for every input, up to a global phase.
```
```suggerimento
The scheme is the one used for two qubits, with a phase controlled by two qubits.
```
