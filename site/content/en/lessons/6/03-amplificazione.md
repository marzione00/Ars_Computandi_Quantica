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

where $\sin\theta = \sqrt{p}$, as in (1) of lesson 6.2. The oracle reflects about the line through $\ket{A}$ in this plane. To reflect about $\ket{\psi}$, first apply the inverse of $W$, which maps $\ket{\psi}$ to $\ket{0 \ldots 0}$. Keep the all-zero component fixed and negate its orthogonal complement. Applying $W$ again gives

$$2\ket{\psi}\bra{\psi} - I = W\left(2\ket{0}\bra{0} - I\right)W^{-1}.$$

When $W$ applies one H gate to each qubit, (2) is Grover’s diffuser. After $k$ iterations the success probability is $\sin^2((2k+1)\theta)$. For a small initial probability, the first peak occurs after about $\pi/(4\sqrt{p})$ iterations.

## A Boolean formula {#formula}

Take again the formula of module 0, $(x_2 \vee x_1) \wedge \neg x_0$, satisfied by three assignments out of eight. A random draw succeeds with probability $p = 3/8$. A single iteration takes the angle from $\theta$ to $3\theta$, and with the identity $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ one calculates

$$P_1 = p\,(3 - 4p)^2 = \frac{3}{8} \cdot \left(\frac{3}{2}\right)^2 = \frac{27}{32} \approx 0.844.$$

The circuit computes the disjunction in an auxiliary qubit, uses it to control a phase and then reverses the computation. Unless the auxiliary qubit is restored, assignments with different disjunction values remain associated with orthogonal states of that qubit. Their contributions cannot interfere with one another. Omitting the inverse disjunction reduces the success probability to 15/32.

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

The three satisfying assignments, 010, 100 and 110, each have probability 9/32. Since $\theta$ is about 37.8°, a second iteration would take the angle to about 188.8° and reduce the success probability to 3/128.

## Certain success {#esatta}

If $p$ is known and positive, one can reduce the initial success probability so that an odd multiple of the new angle is exactly 90°, or adjust the phases in the final iteration. Brassard and Høyer used exact amplification for Simon’s problem in 1997. The general construction appears in Theorem 4 of the 2002 paper by Brassard, Høyer, Mosca and Tapp.

## The estimation of the amplitude {#stima}

In the plane of (1) the iteration is a rotation by $2\theta$ with eigenvalues $e^{\pm 2 i \theta}$. Either eigenphase gives the same angle $\theta$ in the first quadrant and hence the same probability $p = \sin^2\theta$. In phase estimation a controlled iteration is required, so the global sign of the diffuser in 6.1 becomes a relative phase and must be taken into account. For a fixed probability strictly between zero and one and a sufficiently large number $T$ of applications, the leading term in the absolute error bound for $p$ is proportional to

$$\frac{\sqrt{p\,(1-p)}}{T},$$

whereas the standard deviation of the frequency in $T$ independent trials is $\sqrt{p(1-p)/T}$. Theorem 12 of the 2002 paper guarantees a bound with probability at least 0.81 that includes an additional term inversely proportional to the square of the number of applications. This term can matter near zero and one. For a uniform initial distribution, the success probability is $M/N$. Multiplying its estimate by the number of elements gives an estimate of the number of solutions, a procedure known as quantum counting.

## The classical counterpart {#classico}

The classical amplification of probability, introduced in module 0, consists in repetition: if an algorithm succeeds with probability $p$ and success can be recognised, $1/p$ runs are needed on average, against the $1/\sqrt{p}$ of the quantum version. The classical runs, however, are independent, and can be interrupted and distributed among several machines, while the quantum iterations must follow one another in the same coherent state, so that the depth of the circuit grows in proportion to their number.

A uniform guess for a formula with n variables and exactly one satisfying assignment succeeds with probability $2^{-n}$. A Monte Carlo method that uses the clauses may assign greater probability to the solution. A comparison of running times must include the cost of reversible preparation, its inverse and the test for success.

## Exercise: Another formula {#altra_formula}

Insert the phase oracle for $x_2 \wedge \neg x_0$ without changing the preparation, diffuser or measurement. Identify the two satisfying assignments and check that, starting with $p = 1/4$, each is obtained with probability 1/2 after one iteration.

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
```regola dopo=3
Keep the preparation, diffuser and measurement unchanged. Only the amplitudes of 100 and 110 should change sign.
```
```suggerimento
For this formula no ancilla is needed: a gate `cz` between two gates X is sufficient.
```
