---
titolo: Amplitude amplification
obiettivo: Extend the search to any algorithm and estimate its probability of success.
simbolo: crescita
fonti: G. Brassard, P. Høyer, An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem, 1997 | G. Brassard, P. Høyer, M. Mosca, A. Tapp, Quantum Amplitude Amplification and Estimation, 2002 | S. A. Cook, The Complexity of Theorem-Proving Procedures, 1971 | Mermin, §4.4
---
Grover’s algorithm starts from the uniform superposition, which corresponds to a random choice among all the elements. In many cases a procedure better than a random choice is already available, although it succeeds only with small probability. Gilles Brassard and Peter Høyer recognised in 1997 that the same geometric construction applies to any initial quantum algorithm, and with Michele Mosca and Alain Tapp they developed the general theory, known as **amplitude amplification**.

## From search to amplification {#generale}

Let $W$ be a circuit without measurements that transforms $\ket{0 \ldots 0}$ into a state $\ket{\psi}$, and let $p$ be the probability that a measurement of $\ket{\psi}$ gives a solution. Separating the components one has

$$\ket{\psi} = \sqrt{1 - p}\,\ket{A} + \sqrt{p}\,\ket{B},$$

identical to (1) of the previous lesson with $\sin\theta = \sqrt{p}$. The reflection about $\ket{A}$ is obtained as before from the oracle. The one about $\ket{\psi}$ is carried out by applying the inverse of $W$, which takes $\ket{\psi}$ back to $\ket{0 \ldots 0}$, then the change of sign relative to this state, and finally $W$:

$$2\ket{\psi}\bra{\psi} - I = W\left(2\ket{0}\bra{0} - I\right)W^{-1}.$$

When $W$ is composed of gates H alone, Grover’s diffuser is found again. After $k$ iterations the probability of success is $\sin^2((2k+1)\theta)$, and to bring it close to 1 about $\pi/(4\sqrt{p})$ of them are needed.

## A Boolean formula {#formula}

Take again the formula of module 0, $(x_2 \vee x_1) \wedge \neg x_0$, satisfied by three assignments out of eight. A random draw succeeds with probability $p = 3/8$. A single iteration takes the angle from $\theta$ to $3\theta$, and with the identity $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ one calculates

$$P_1 = p\,(3 - 4p)^2 = \frac{3}{8} \cdot \left(\frac{3}{2}\right)^2 = \frac{27}{32} \approx 0.844.$$

The program shows how a classical verification becomes an oracle. The value of the disjunction is calculated on an ancilla, used to change the sign and finally erased by repeating the same operations in the opposite order; without this erasure the ancilla would remain entangled with the register and the diffuser would have no effect.

```esempio vista=results
// Looks for an assignment that satisfies the formula (x2 OR x1) AND NOT x0.

// The register contains the three variables.
qubit[3] a;
// The ancilla receives the value of the disjunction.
qubit w;
// Three bits keep the assignment found.
bit[3] c;
// Defines the disjunction of p and q, added to the qubit r.
gate disjunction p, q, r {
  // Negates both inputs, according to De Morgan’s law.
  x p; x q;
  // Adds to the third qubit the conjunction of the negations.
  ccx p, q, r;
  // Restores the inputs.
  x p; x q;
  // Negates the result and obtains the disjunction.
  x r;
}
// Prepares the superposition of the eight assignments.
h a;
// Calculates in the ancilla the value of x2 OR x1.
disjunction a[2], a[1], w;
// Negates x0.
x a[0];
// Changes the sign of the assignments that satisfy both conditions.
cz w, a[0];
// Restores x0.
x a[0];
// Erases the ancilla with the inverse transformation.
inv @ disjunction a[2], a[1], w;
// The diffuser begins by taking the uniform state back to 000.
h a;
// Transforms 000 into 111.
x a;
// Changes the sign when the three digits are 1.
ctrl(2) @ z a[2], a[1], a[0];
// Takes 111 back to 000.
x a;
// Concludes the diffuser.
h a;
// Reads an assignment, correct with probability 27/32.
c = measure a;
```
```uscita
000 1/32
001 1/32
010 9/32
011 1/32
100 9/32
101 1/32
110 9/32
111 1/32
```

The three assignments that satisfy the formula, 010, 100 and 110, each have probability 9/32. A second iteration would take the angle beyond 180° and would make the probability decrease, because $\theta$ is already large: amplification is useful when the solutions are rare.

## Certain success {#esatta}

If $p$ is known, the last step can be corrected so that the final angle is exactly 90°, by suitably decreasing the initial probability or by replacing the changes of sign with smaller phases. The algorithm then becomes exact. In this way Brassard and Høyer made Simon’s algorithm deterministic, and the same technique applies to every quantum algorithm whose probability of success is known.

## The estimation of the amplitude {#stima}

The iteration is a rotation by $2\theta$, and its eigenvalues are $e^{\pm 2 i \theta}$. The phase estimation of module 5, applied to this operator, thus gives $\theta$ and with it $p = \sin^2\theta$. With $T$ applications of the iteration the error on the estimate of $p$ is of the order of

$$\frac{\sqrt{p\,(1-p)}}{T},$$

while with $T$ independent samples it would be $\sqrt{p(1-p)/T}$. To obtain one more decimal digit ten times as many operations are enough, instead of a hundred. When the probability sought is the fraction $M/N$ of the solutions the procedure counts them, and this application is known as quantum counting; in general it speeds up quadratically any Monte Carlo method whose sampling can be carried out reversibly.

## The classical counterpart {#classico}

The classical amplification of probability, met in module 0, consists in repetition. If an algorithm succeeds with probability $p$ and the success can be recognised, on average $1/p$ runs are needed; the quantum version requires $1/\sqrt{p}$. The difference has a structural reflection. The classical runs are independent, and can be interrupted and distributed among several machines, while the quantum iterations must follow one another in the same coherent state, so that the depth of the circuit grows in proportion to their number.

The generality of the method makes up for the modesty of the gain. The classical algorithms for satisfiability, which explore a tree of choices excluding the useless branches in advance, or start from a random assignment and correct it in small steps, have a probability of success per run much higher than $2^{-n}$. Amplification applies to those same algorithms, and halves their exponent. From the practical point of view the slowness of the gates protected from errors must however be taken into account: an advantage that is only quadratic is absorbed by the difference in speed between the two kinds of computer, unless the problem is large enough to require a very long computing time.

## Exercise: Another formula {#altra_formula}

Write the oracle for the formula $x_2 \wedge \neg x_0$, satisfied by two assignments out of eight. With $p = 1/4$ a single iteration is sufficient to obtain certain success.

```inizio
qubit[3] a;
bit[3] c;
h a;
// The oracle.

// The diffuser.
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[3] a;
bit[3] c;
h a;
// The negation of x0 makes it possible to use a controlled phase; the variable x1 plays no part.
x a[0];
cz a[2], a[0];
x a[0];
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```sbagliata
qubit[3] a;
bit[3] c;
h a;
cz a[2], a[0];
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```suggerimento
For this formula no ancilla is needed: a gate `cz` between two gates X is sufficient.
```
