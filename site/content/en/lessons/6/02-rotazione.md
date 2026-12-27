---
titolo: Geometry and limits of quantum search
obiettivo: Interpret the iteration as a rotation, count the repetitions and prove that the advantage is the greatest possible.
simbolo: rotazione
slide: 123
fonti: M. Boyer, G. Brassard, P. Høyer, A. Tapp, Tight Bounds on Quantum Searching, 1998 | C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, Strengths and Weaknesses of Quantum Computing, 1997 | C. Zalka, Grover’s Quantum Searching Algorithm Is Optimal, 1999 | Mermin, §§4.2, 4.4
---
A classical algorithm that repeats the same step improves, or at least preserves, the probability of succeeding. In Grover’s algorithm the probability grows up to a maximum and then decreases, and whoever does not know the correct number of repetitions may obtain a worse result than that of a random choice. In the same year in which the algorithm appeared, Michel Boyer, Gilles Brassard, Peter Høyer and Alain Tapp explained its behaviour with a geometric interpretation, which makes it possible to predict it exactly.

## The plane of the search {#piano}

Let $M$ be the number of solutions among $N$ elements. Let $\ket{B}$ denote the uniform superposition of the solutions and $\ket{A}$ that of the remaining elements. The two states are orthogonal, and the initial state is a combination of them,

$$\ket{u} = \cos\theta \ket{A} + \sin\theta \ket{B}, \quad \sin\theta = \sqrt{\frac{M}{N}}.$$

The oracle changes the sign of the component along $\ket{B}$, and is therefore, in the plane of the two vectors, the reflection about $\ket{A}$, while the diffuser is the reflection about $\ket{u}$. The composition of two reflections of the plane is a rotation by twice the angle between the two axes, so that each iteration rotates the state by $2\theta$ towards $\ket{B}$ and keeps it in the plane. After $k$ iterations the angle with $\ket{A}$ is $(2k+1)\theta$, and the probability of reading a solution

$$P_k = \sin^2\left((2k+1)\,\theta\right).$$

```figura nome=rotazione
The first two iterations with one solution among eight elements. Every reflection about A is the work of the oracle, every reflection about the initial state that of the diffuser.
```

## The number of iterations {#iterazioni}

The probability is greatest when $(2k+1)\theta$ is close to 90°. If the solutions are few $\theta \approx \sqrt{M/N}$, and the optimal number of iterations is the integer nearest to

$$\frac{\pi}{4\theta} - \frac{1}{2} \approx \frac{\pi}{4}\sqrt{\frac{N}{M}}.$$

The final angle differs from 90° by at most $\theta$, and the probability of error is therefore lower than $\sin^2\theta = M/N$.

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
// Defines the diffuser, the reflection about the uniform state.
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

When the number $M$ of the solutions is unknown (3) cannot be applied. Boyer and his collaborators showed that it is sufficient to choose at random the number of iterations in an interval that widens at every failure, checking the candidate obtained each time: the total number of queries remains of the order of $\sqrt{N/M}$.

```figura nome=tentativi
The probability of success with one solution among 64 elements, for Grover’s algorithm and for a classical search that chooses at the end an element not yet examined.
```

## The impossibility of doing better {#limite}

The quadratic advantage is the greatest obtainable, as Charles Bennett, Ethan Bernstein, Gilles Brassard and Umesh Vazirani proved even before the algorithm was found, with an argument that can be summarised as follows.

Consider any algorithm that makes $T$ queries, and apply it first to an oracle without solutions. At the $t$-th query the input register contains the element $y$ with an amplitude of modulus $\alpha_{y,t}$. If the oracle is now modified so that $y$ is a solution, the final state changes at most by

$$2 \sum_{t=1}^{T} \alpha_{y,t},$$

since each query alters only the term relative to $y$ and the unitary operations in between preserve distances. To recognise the presence of the solution this variation must exceed a constant, for every $y$. The Cauchy–Schwarz inequality, applied to the sum, and the normalisation of the states, by which $\sum_y \alpha_{y,t}^2 = 1$, give

$$N \cdot \text{constant} \leq \sum_y 4\, T \sum_{t=1}^{T} \alpha_{y,t}^2 = 4\, T^2,$$

and therefore $T$ must be at least of the order of $\sqrt{N}$. In 1999 Christof Zalka proved that Grover’s algorithm is optimal also as regards the constant, and that the search cannot be divided advantageously: $K$ computers working in parallel reduce the time by a factor $\sqrt{K}$, while in classical search the reduction is by a factor $K$.

## The classical counterpart {#classico}

The theorem also limits what quantum computation can offer for NP-complete problems. Every problem in NP can be treated as a search among the certificates, and if the structure of the verification is disregarded Grover’s algorithm reduces its cost from $2^n$ to $2^{n/2}$, which remains exponential. The limitation holds for the procedures that treat the verification as a closed box, and in terms of oracles it establishes that there is an oracle relative to which NP is not contained in BQP. An efficient quantum algorithm for satisfiability, if there were one, would therefore have to exploit the form of the formulas, and nobody knows whether this is possible.

The comparison with classical algorithms must moreover be made with the best among them. For many NP-complete problems procedures are known which, though exponential, are by far faster than the examination of all the certificates; Grover’s advantage must be measured against such procedures, and is retained only when it is combined with them, by the method presented in the next lesson.

## Exercise: Two solutions among eight {#due_su_otto}

With two solutions among eight elements $\sin\theta = 1/2$, the angle is 30° and a single iteration leads exactly to 90°. The oracle recognises 001 and 101. Add the diffuser.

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
```suggerimento
The scheme is the one used for two qubits, with a phase controlled by two qubits.
```
