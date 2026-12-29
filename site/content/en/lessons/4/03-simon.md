---
titolo: Simon’s algorithm
obiettivo: Obtain a hidden period from a system of equations modulo 2.
simbolo: coppie
slide: 60
fonti: D. R. Simon, On the Power of Quantum Computation, 1994 and 1997 | P. W. Shor, The Early Days of Quantum Computation, 2022 | M. Kaplan and others, Breaking Symmetric Cryptosystems Using Quantum Period Finding, 2016 | Mermin, §2.5, app. G
---
The problem studied by Daniel Simon arose from the intention of strengthening the separation obtained by Bernstein and Vazirani, and it occupies a particular place in the history of the discipline because it led directly to the factoring of integers. The article was rejected by a conference whose programme committee included Peter Shor, who recognised its importance and took up its structure to compute discrete logarithms and then to factor; the two works finally appeared together, in 1994, in the proceedings of the same conference. The interest of Simon’s algorithm therefore lies, beyond the result, in its general scheme: a superposition of inputs bound by a relation, a Fourier transform that extracts a constraint from it, a classical computation that combines the constraints collected.

## The problem {#problema}

Let $f$ be a function defined on the strings of $n$ bits, and suppose it is known that there is a non-null string $s$ for which

$$f(x) = f(y) \quad \Leftrightarrow \quad y = x \;\text{or}\; y = x \oplus s.$$

The function thus takes every value exactly twice, on inputs that differ by $s$, and behaves like a periodic function in which addition is replaced by the XOR. The task is to determine $s$ by consulting $f$ as few times as possible.

For $n = 3$ and $s = 101$ an example is given by the function $f(x) = (x_2 \oplus x_0,\; x_1)$, which divides the eight inputs into four pairs.

| Value of $f$ | First string $x$ | Second string $x \oplus s$ |
|---|---|---|
| 00 | 000 | 101 |
| 01 | 010 | 111 |
| 10 | 001 | 100 |
| 11 | 011 | 110 |

## The limit of classical procedures {#limite}

A classical procedure obtains $s$ when it finds a collision, that is, two distinct inputs $x$ and $y$ to which the same value corresponds, since then $s = x \oplus y$. As long as the answers obtained are all different, the only information available is that $s$ does not coincide with any of the differences between the inputs examined, which are at most $q(q-1)/2$ after $q$ queries. If $s$ was chosen with uniform probability among the $2^n - 1$ non-null strings, and the values of $f$ are assigned to the pairs at random, the probability of having found a collision satisfies

$$P_{\text{collision}} \leq \frac{q(q-1)}{2\,(2^n - 1)}.$$

For it to reach 1/2, $q(q-1)$ must be at least $2^n - 1$, and therefore $q$ must be of the order of $2^{n/2}$. The bound can also be attained, because a number of random inputs of this order contains with good probability one of the pairs sought: it is the phenomenon known in statistics as the birthday problem, on which the length of hash functions depends in cryptography. With $n = 100$ about $10^{15}$ queries would be necessary.

```figura nome=collisioni
The classical search for a collision for the function of the table. Each value has a colour.
```

## The quantum circuit {#circuito}

The circuit uses a register `a` for the input and a register `b` for the value. After the first Hadamard gates and a single application of the oracle the overall state is

$$\frac{1}{\sqrt{2^n}} \sum_{x} \ket{x}\ket{f(x)}.$$

Suppose that the register `b` is measured and the value $f(x_0)$ is obtained. Since the function takes it only at $x_0$ and at $x_0 \oplus s$, the register `a` is reduced to the normalised superposition of the two corresponding inputs,

$$\frac{\ket{x_0} + \ket{x_0 \oplus s}}{\sqrt{2}},$$

from which a direct reading would draw only one of the terms, chosen at random and therefore without information about $s$. Applying the Hadamard gate to each qubit, and recalling that $(x_0 \oplus s) \cdot y = (x_0 \cdot y) \oplus (s \cdot y)$, one obtains

$$\frac{1}{\sqrt{2^{n+1}}} \sum_{y} (-1)^{x_0 \cdot y} \left[ 1 + (-1)^{s \cdot y} \right] \ket{y}.$$

The factor in square brackets is 2 when $s \cdot y = 0$ and vanishes when $s \cdot y = 1$, so that the possible outcomes are the $2^{n-1}$ strings that satisfy the first condition, each with probability $2^{-(n-1)}$. The value $x_0$, which varies from one run to the next, appears only in a sign and does not influence the probabilities; every run therefore provides a homogeneous linear equation in the digits of $s$, whatever the outcome of the measurement of `b`.

For the same reason the measurement of `b` can be omitted, as happens in the following program. Terms that correspond to different values of $f$ are in fact orthogonal, do not interfere with one another, and the probabilities of the outcomes of `a` are obtained by adding those computed separately for each value.

```esempio vista=interference
// Extracts an equation for the period 101 of the function f(x) = (x2 XOR x0, x1).

// The register contains the input of the function.
qubit[3] a;
// The second register receives the two bits of the value.
qubit[2] b;
// Three bits store the string y.
bit[3] c;
// Prepares the uniform superposition of the eight inputs.
h a;
// The oracle writes the digit x2 in b[1].
cx a[2], b[1];
// The oracle completes the first bit of the value, x2 XOR x0.
cx a[0], b[1];
// The oracle writes the second bit of the value, x1, in b[0].
cx a[1], b[0];
// Makes the two inputs of every pair interfere.
h a;
// Reads a string y that satisfies s · y = 0.
c = measure a;
```
```uscita
000 1/4
010 1/4
101 1/4
111 1/4
```

To follow the computation in a particular case, consider the value 10, to which the inputs 001 and 100 correspond. The sign of each outcome is given by $(-1)^{y_0}$ for the first input and by $(-1)^{y_2}$ for the second: the two contributions add up when $y_0 = y_2$, that is for 000, 010, 101 and 111, and cancel out in the other four cases, in agreement with the condition $s \cdot y = y_2 \oplus y_0 = 0$.

## From the readings to the string {#equazioni}

The strings $y$ that satisfy $s \cdot y = 0$ form a vector space of dimension $n - 1$ over the field with two elements, and the string $s$ is determined when $n - 1$ linearly independent ones are known, since the system then admits only two solutions, the null one, excluded by hypothesis, and the one sought. In the example the readings have the following meaning.

| Reading $y$ | Equation | Contribution |
|---|---|---|
| 000 | $0 = 0$ | none |
| 010 | $s_1 = 0$ | determines the middle digit |
| 101 | $s_2 \oplus s_0 = 0$ | requires the outer digits to be equal |
| 111 | $s_2 \oplus s_1 \oplus s_0 = 0$ | sum of the previous two |

```figura nome=candidati
The figure shows only the seven nonzero candidates. The outcome 010 leaves 001, 100 and 101. The next outcome, 111, leaves only 101. Each independent equation halves the number of solutions if the zero string is included in the count.
```

Two distinct non-null readings give $s_1 = 0$ and $s_2 = s_0$, and therefore $s = 101$. The number of runs needed varies, because a reading may turn out to depend on the previous ones. When $k$ independent equations are available, the strings that add no information are $2^k$ out of $2^{n-1}$, and the probability that the next reading is useful is

$$p_k = 1 - \frac{2^k}{2^{n-1}}.$$

Waiting for an event of probability $p_k$ requires on average $1/p_k$ trials, and the average number of runs is consequently

$$\sum_{k=0}^{n-2} \frac{1}{p_k} = \sum_{j=1}^{n-1} \frac{1}{1 - 2^{-j}} < n + 1.$$

For $n = 3$ one obtains $4/3 + 2 = 10/3$ runs. The probability of still lacking a complete system after $r$ trials is moreover less than $2^{n-1-r}$, so that ten runs beyond the $n - 1$ indispensable ones reduce the risk to less than one in a thousand. The solution of the system is a classical computation, which with Gaussian elimination requires a number of operations proportional to $n^3$, and the solution found is checked by comparing $f(0)$ with $f(s)$.

## The meaning of the result {#significato}

The average number of queries of the algorithm is proportional to $n$, while (2) requires of every classical procedure, even a probabilistic one, a number of the order of $2^{n/2}$. Relative to the oracle that realises $f$ the class BQP therefore contains problems outside BPP, and the distance between the two models, which in the construction of Bernstein and Vazirani exceeded every polynomial, becomes exponential. The lower bound is proved without additional assumptions, but it holds for functions accessible only through their answers, with the cautions set out in the first lesson of this module.

The mathematical structure that makes the procedure possible is recognised by observing that the strings $0$ and $s$ form a subgroup of the group of strings with the XOR, and that $f$ is constant on the cosets of that subgroup, taking different values on different cosets. Under the name of **hidden subgroup problem** this formulation includes, with different groups, most of the quantum algorithms that offer an exponential advantage.

| Problem | Group | Hidden subgroup |
|---|---|---|
| Simon | strings of $n$ bits with the XOR | $\{0, s\}$ |
| period finding, module 5 | integers with addition | multiples of the period $r$ |
| discrete logarithm | pairs of integers modulo the order | line of unknown slope |

In all these cases the group is commutative, and the Fourier transform makes it possible to extract constraints on the subgroup. For non-commutative groups no general method of comparable effectiveness is known, a circumstance that has practical consequences, since to one of them, the dihedral group, is linked the problem of short vectors in the lattices on which the standards of module 8 are founded.

An application to cryptography, foreign to the original intentions, emerged many years later. Since 2010 it has been observed that some constructions of symmetric cryptography, secure against every classical adversary, contain a period of the type (1), and can be broken by Simon’s procedure if the adversary is able to query the cipher in superposition. The assumption is very strong, and the ciphers in current use are not compromised by it; it follows, however, that the security of a scheme depends on the model of access granted to the adversary as well as on the length of the key.

## Exercise: The period 11 {#periodo_11}

Insert the oracle (2) of lesson 4.1 between the two layers of Hadamard gates. The function must have period $s = 11$ and take a different value on each of the two pairs. Add the value modulo two to qubit `b`, leaving the input unchanged. Either assignment of the two values is valid. By (5), the outcomes 00 and 11 must each have probability 1/2.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
h a;
// The oracle must satisfy f(00) = f(11) and f(01) = f(10).

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
h a;
// The parity of the input stays unchanged when both digits are flipped.
cx a[1], b;
cx a[0], b;
h a;
c = measure a;
```
```sbagliata
qubit[2] a;
qubit b;
bit[2] c;
h a;
cx a[1], b;
h a;
c = measure a;
```
```regola dopo=2 complemento=b
Keep the preparation and readout unchanged. The oracle must preserve the input and add either parity or its complement to the target without introducing relative phases.
```
```suggerimento
What is needed is a function of two bits that keeps its value when both are flipped, and changes it when only one is.
```
