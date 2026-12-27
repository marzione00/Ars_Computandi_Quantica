---
titolo: Tensor product and entanglement
obiettivo: Describe several qubits and recognise the states that do not divide into parts.
simbolo: legami
slide: 449
fonti: A. Einstein, B. Podolsky, N. Rosen, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | E. Schrödinger, Discussion of Probability Relations between Separated Systems, 1935 | J. S. Bell, On the Einstein Podolsky Rosen Paradox, 1964 | A. Aspect, J. Dalibard, G. Roger, Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers, 1982 | Mermin, §1.5 | Haroche, Raimond, §2.4 | Wilde, §3.6
---
In the description of composite systems there appears the most singular property of the quantum theory. In 1935 Albert Einstein, Boris Podolsky and Nathan Rosen showed that two systems that have interacted can be in a state in which the measurement of the first makes it possible to predict with certainty the result of that of the second, however far away it is, and deduced from this that the theory was incomplete. Commenting on the work, Erwin Schrödinger gave the phenomenon the name of *Verschränkung*, which he himself translated as **entanglement**, and indicated it as the characteristic trait of quantum mechanics. This lesson sets out its mathematical form and the criterion, found by John Bell in 1964, that distinguishes it from every classical correlation.

## The tensor product {#prodotto}

With two qubits the distinguishable states are four, $\ket{00}$, $\ket{01}$, $\ket{10}$ and $\ket{11}$, and a generic state is a combination of them with four amplitudes. If the qubits were prepared independently, the amplitudes are multiplied, like the probabilities of independent events, and the overall vector is the **tensor product** of the two:

$$\pmatrix{a_0 \\ a_1} \otimes \pmatrix{b_0 \\ b_1} = \pmatrix{a_0 b_0 \\ a_0 b_1 \\ a_1 b_0 \\ a_1 b_1}.$$

In general $n$ qubits require $2^n$ amplitudes. A probability distribution on $n$ bits is also described by $2^n$ numbers, and the exponential growth of the description is therefore common to the two cases; the difference consists in the fact that a single classical experiment unfolds along only one of the configurations, and to simulate it one need only follow one drawn at random, while amplitudes interfere and must all be considered.

```esempio vista=amplitudes
// Prepares two independent qubits and verifies that the amplitudes are products.

// The first qubit corresponds to the digit on the left.
qubit a;
// The second qubit corresponds to the digit on the right.
qubit b;
// Gives the first the amplitudes 3/5 and 4/5.
ry(2 * arccos(0.6)) a;
// Gives the second two equal amplitudes.
h b;
// Multiplies by i the second amplitude of the second qubit, and with it those of 01 and 11.
s b;
```
```uscita
00 9/50
01 9/50
10 16/50
11 16/50
```

## A criterion of separability {#criterio}

Arranging the four amplitudes in a table $\psi_{ij}$, with $i$ the value of the first qubit and $j$ the value of the second, formula (1) states that the state is a product when the table has elements $a_i b_j$. In that case

$$\psi_{00}\,\psi_{11} - \psi_{01}\,\psi_{10} = a_0 b_0 a_1 b_1 - a_0 b_1 a_1 b_0 = 0.$$

The converse also holds, because a $2 \times 2$ matrix with zero determinant has proportional rows; for systems of any dimension the criterion becomes the Schmidt decomposition, set out in lesson 9 of Algebra. The states that do not satisfy the condition are called **entangled**, and the reference case for the whole course is the Bell pair

$$\ket{\Phi^+} = \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

for which the determinant is 1/2, the greatest possible value.

```figura nome=tensore
The amplitudes of two qubits arranged in a table. In the first three cases every cell is the product of the row and the column; for the Bell pair the factors do not exist.
```

The circuit that prepares the Bell pair is made of an H gate and a CNOT.

```esempio vista=bonds
// Prepares a Bell pair.

// The qubit is the first of the pair.
qubit a;
// The qubit is the second of the pair.
qubit b;
// Takes the first qubit to a superposition: the state is still a product.
h a;
// Flips the second qubit in the term in which the first is 1, and makes the two qubits entangled.
cx a, b;
```
```uscita
00 1/2
11 1/2
```

The tab **Bonds** measures the entropy of each qubit, which after the CNOT is 1 bit, the maximum, while that of the pair is zero. In classical theory the entropy of a whole cannot be lower than that of one of its parts, whereas in this case complete knowledge of the overall state goes together with the greatest uncertainty about the state of the components.

## Correlations in different bases {#correlazione}

The agreement of the outcomes of a Bell pair might seem similar to that of two coins prepared with the same face. The state (3) however also agrees when both qubits are measured along X, since applying the H gate to each of them gives (3) again.

```esempio vista=interference
// Measures a Bell pair in the basis formed by the states plus and minus.

// The qubit is the first of the pair.
qubit a;
// The qubit is the second of the pair.
qubit b;
// The two bits keep the outcomes.
bit[2] c;
// Begins the preparation of the Bell pair.
h a;
// Completes the preparation.
cx a, b;
// Transforms the measurement of the first qubit into a measurement of X.
h a;
// Transforms the measurement of the second in the same way.
h b;
// Reads the first qubit: the outcome is random.
c[1] = measure a;
// Reads the second qubit: the outcome is equal to that of the first.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

A mixture of 00 and 11 in equal parts, measured in the same way, would give the four outcomes with probability 1/4. It remains to establish whether a more elaborate classical explanation, in which each pair carries with it the answers to all possible questions, is able to reproduce the results.

## Bell’s inequality {#bell}

Suppose that the first system has two quantities $A$ and $A'$ and the second two quantities $B$ and $B'$, all with values $\pm 1$ determined in advance. The combination $A(B + B') + A'(B - B')$ is always $+2$ or $-2$, because one of the two brackets is zero and the other is $\pm 2$. The means therefore satisfy the inequality, formulated in this version by John Clauser and collaborators in 1969,

$$|\langle AB \rangle + \langle AB' \rangle + \langle A'B \rangle - \langle A'B' \rangle| \leq 2.$$

In the Bell pair choose $A = Z$, $A' = X$, and for the second qubit two directions at 45° from these. Each of the first three mean values is equal to $\cos 45° = 1/\sqrt{2}$ and the fourth to $-1/\sqrt{2}$, so that the left-hand side is

$$\frac{4}{\sqrt{2}} = 2\sqrt{2} \approx 2.83.$$

The program computes the first of the four terms: the outcomes agree with probability $(1 + 1/\sqrt{2})/2 \approx 0.854$.

```esempio vista=results
// Measures the correlation between two directions that form an angle of 45 degrees.

// The register contains the two qubits of the pair.
qubit[2] q;
// The two bits keep the outcomes.
bit[2] c;
// Begins the preparation of the Bell pair.
h q[1];
// Completes the preparation.
cx q[1], q[0];
// Rotates the direction of measurement of the second qubit by 45 degrees.
ry(-pi/4) q[0];
// Reads the two qubits: equal outcomes have a total probability of 0.854.
c = measure q;
```
```uscita
00 0.426777
01 0.073223
10 0.073223
11 0.426777
```

The experiments, conducted by Clauser, by Alain Aspect in 1982 and later with growing precision, have confirmed the quantum value and the violation of (4); the Nobel prize of 2022 recognised their importance. The correlations of entanglement therefore cannot be attributed to information shared in advance. Nor do they make it possible to transmit signals: the outcomes of each qubit, considered separately, are random whatever measurement is performed on the other.

## The classical counterpart {#classico}

Formula (4) admits a reading in terms of computer science, as a limit to the performance of two players who cooperate without communicating. A referee sends to each of them a random bit, $x$ and $y$, and the two win if the answers $a$ and $b$ satisfy $a \oplus b = x \wedge y$. Every classical strategy wins in at most three cases out of four, and the result is obtained by always answering 0; by sharing a Bell pair and choosing the measurements just described one reaches the probability $\cos^2(\pi/8) \approx 0.854$. It is one of the few cases in which a quantum advantage is proved without complexity assumptions, and it is used to certify cryptographic devices and random-number generators whose internal operation is unknown.

## Exercise: The other parity {#parita}

Prepare the state $(\ket{01} + \ket{10})/\sqrt{2}$, in which the two qubits always have opposite values.

```inizio
qubit a;
qubit b;
// The preparation of the state.

```
```soluzione confronta=stato
qubit a;
qubit b;
// Prepares a Bell pair.
h a;
cx a, b;
// Flips the second qubit in both terms.
x b;
```
```sbagliata
qubit a;
qubit b;
h a;
z a;
cx a, b;
x b;
```
```suggerimento
A single gate, applied to one of the qubits of the Bell pair, transforms 00 into 01 and 11 into 10.
```
