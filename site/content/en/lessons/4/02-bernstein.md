---
titolo: The Bernstein–Vazirani algorithm
obiettivo: Recover the coefficients of a linear function with a single query.
simbolo: nascosta
slide: 3
fonti: E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | O. Goldreich, L. Levin, A Hard-Core Predicate for All One-Way Functions, 1989 | J. L. Walsh, A Closed Set of Normal Orthogonal Functions, 1923 | Mermin, §2.4
---
The work that Ethan Bernstein and Umesh Vazirani presented in 1993, and published in extended form four years later, contained the first formal argument in support of the idea that quantum machines violate the quantitative version of the Church–Turing thesis discussed in the previous lesson, provided that the use of an oracle is allowed. The problem that bears their name is the basic element of that construction, and it is the simplest one in which a single quantum query provides information that requires, by classical means, a number of queries growing with the size of the input.

## The problem and its classical cost {#problema}

Consider a string $s = s_{n-1} \ldots s_0$ and the function that associates with every input $x$ the inner product of the two strings, computed modulo 2:

$$f_s(x) = s \cdot x = s_{n-1}x_{n-1} \oplus \cdots \oplus s_0 x_0.$$

The value $f_s(x)$ is the parity of the digits of $x$ that occupy the positions in which $s$ is 1. The function is linear with respect to the XOR, in the sense that $f_s(x \oplus y) = f_s(x) \oplus f_s(y)$, and every linear function with binary values has this form; the problem consists in determining its coefficients $s_j$ when it can only be consulted.

By classical means $n$ queries are enough, because the input $e_j$ that contains a single 1, in position $j$, gives as an answer $f_s(e_j) = s_j$. To verify that a smaller number is insufficient, observe that a deterministic procedure is completely determined, at each step, by the answers received up to that moment: after $q$ queries, each of which provides one bit, the possible sequences of answers are $2^q$, and the strings that the procedure can declare are at most as many. If $s$ was chosen with uniform probability among the $2^n$ possible ones, the probability of success therefore satisfies

$$P_{\text{success}} \leq \frac{2^q}{2^n} = 2^{q-n}.$$

The bound extends to probabilistic procedures, each of which amounts to choosing a deterministic procedure at random, and shows that even a probability of success of 2/3 requires $n$ queries.

## The quantum circuit {#circuito}

The circuit prepares the register `a`, of $n$ qubits, in the uniform superposition of the inputs, and the target `b` in the state $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$. Since the XOR with 1 exchanges the two terms of $\ket{-}$ and therefore changes its sign, the oracle acts on each input according to the rule

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-},$$

already met in module 3 as phase kickback. The target remains unchanged and can be disregarded, while the register `a` is in the state

$$\ket{\psi_s} = \frac{1}{\sqrt{2^n}} \sum_{x} (-1)^{s \cdot x} \ket{x}.$$

A measurement made at this point would give every string with probability $1/2^n$, since the squared modulus removes the signs. These can be translated into an observable difference by applying a second Hadamard gate to each qubit. From the relation $H\ket{x_j} = (\ket{0} + (-1)^{x_j}\ket{1})/\sqrt{2}$, multiplied over the $n$ qubits, one obtains

$$H^{\otimes n} \ket{x} = \frac{1}{\sqrt{2^n}} \sum_{y} (-1)^{x \cdot y} \ket{y},$$

and substituting (5) into (4) gives, for the amplitude of the outcome $y$,

$$A_y = \frac{1}{2^n} \sum_{x} (-1)^{(s \oplus y) \cdot x}.$$

When $y = s$ all the terms are 1 and the amplitude is equal to 1. When $y \neq s$ the string $s \oplus y$ contains at least one 1, in a position $j$; the inputs can then be divided into pairs that differ only in the digit $j$, and the two terms of each pair have opposite signs, so that the sum vanishes. The measurement therefore returns $s$ with certainty, after a single application of the oracle.

## A case worked out in full {#caso}

Let $s = 101$, so that $f_s(x) = x_2 \oplus x_0$. The table shows, for each input, the sign introduced by the oracle and the terms of (6) relating to two outcomes.

| $x$ | Value $f_s(x)$ | Sign $(-1)^{f_s(x)}$ | Term for $y = 101$ | Term for $y = 100$ |
|---|---|---|---|---|
| 000 | 0 | +1 | +1 | +1 |
| 001 | 1 | −1 | +1 | −1 |
| 010 | 0 | +1 | +1 | +1 |
| 011 | 1 | −1 | +1 | −1 |
| 100 | 1 | −1 | +1 | +1 |
| 101 | 0 | +1 | +1 | −1 |
| 110 | 1 | −1 | +1 | +1 |
| 111 | 0 | +1 | +1 | −1 |

```figura nome=segni
The amplitudes of the register in the circuit of Bernstein and Vazirani for s = 101. The columns that point downwards represent negative amplitudes.
```

The terms of the fourth column have sum 8 and give $A_{101} = 1$; those of the last one cancel out and give $A_{100} = 0$. The following program realises the circuit, in which the oracle is made of one `cx` gate for each 1 of the string.

```esempio vista=amplitudes
// Recovers the hidden string 101 with a single query.

// The register contains one qubit for each digit of the string.
qubit[3] a;
// The target receives the value of the function.
qubit b;
// Three bits store the string read.
bit[3] c;
// Takes the target to the state 1.
x b;
// Turns the target into the state minus, which changes sign under the action of X.
h b;
// Prepares the uniform superposition of the eight inputs.
h a;
// The oracle adds the digit x2 to the target, since the first coefficient is 1.
cx a[2], b;
// The oracle adds the digit x0; the middle coefficient is zero and requires no gate.
cx a[0], b;
// Applies the transform (5), which converts the signs into a difference between the outcomes.
h a;
// Reads the string.
c = measure a;
```
```uscita
101 1
```

## An operational reading {#operatoria}

The same result can be obtained without adding the amplitudes, by examining the effect of the Hadamard gates on the `cx` gate. In the states $\ket{+}$ and $\ket{-}$ the target of a `cx` stays unchanged and the control acquires a sign when the target is $\ket{-}$; since the Hadamard gates exchange these states with $\ket{0}$ and $\ket{1}$, a `cx` preceded and followed by two Hadamard gates is equivalent to a `cx` in which control and target have exchanged their roles.

```esempio vista=spheres
// Verifies that the Hadamard gates invert the roles of control and target.

// The qubit has, in the writing of the program, the role of control.
qubit a;
// The qubit has, in the writing of the program, the role of target.
qubit b;
// Takes b to the state 1.
x b;
// Changes the basis of the first qubit.
h a;
// Changes the basis of the second qubit.
h b;
// Applies the gate with control a and target b.
cx a, b;
// Restores the basis of the first qubit.
h a;
// Restores the basis of the second qubit: a turns out to be flipped, as if the control had been b.
h b;
```
```uscita
11 1
```

In the circuit of Bernstein and Vazirani the two series of Hadamard gates enclose the oracle, whose `cx` gates therefore act, in the direction opposite to the one written, from the target `b` towards the qubits of the register. Since `b` is in $\ket{1}$, each of them flips the qubit that corresponds to a coefficient equal to 1, and the string is copied into the register.

From the same reading one derives another property of the circuit, which can be checked in the **Bonds** tab: at no moment are the qubits entangled, because the state (4) is the product of $n$ single states. A classical computer that knew how the oracle is composed could therefore simulate the procedure without difficulty, and the quantum advantage holds only in the count of the queries, in agreement with what was observed about the meaning of oracles.

## The classical counterpart {#classico}

The functions $x \mapsto (-1)^{s \cdot x}$ have a history older than quantum computing. Their values are the rows of the matrices that James Joseph Sylvester built in 1867 and that today bear the name of Jacques Hadamard, and they correspond to the functions introduced by Joseph Walsh in 1923 as a two-valued analogue of the trigonometric functions. The transform (5) is therefore a Fourier transform, referred to the group of the bit strings with the XOR operation, and the states $\ket{\psi_s}$ form its orthonormal basis.

The comparison with the classical algorithm that performs the same transform clarifies the nature of the advantage. The fast Walsh–Hadamard transform computes all the $2^n$ coefficients by means of $n 2^n$ additions, and requires as input all the values of the function; the quantum circuit uses $n$ gates and a single query, but it only makes it possible to draw an index $y$ with probability equal to the square of the corresponding coefficient. The advantage appears when this draw is sufficient to answer, as happens for linear functions, in which a single coefficient is different from zero.

The recovery of a linear function is moreover a central problem of cryptography and of learning theory. In 1989 Oded Goldreich and Leonid Levin proved that the string $s$ can be obtained with a polynomial number of classical queries even when the answers are correct in only slightly more than half of the cases, and deduced from it how to obtain an unpredictable bit from a one-way function. The problem becomes much harder when the inputs are drawn at random instead of being chosen: with answers affected by error no efficient procedure is known, and the version of the same problem with numbers modulo $q$ in place of bits is the foundation of the lattice cryptography studied in module 8.

The original result was broader. A ratio of $n$ queries to a single one is indeed a modest separation, which Bernstein and Vazirani amplified by composing the problem with itself, in such a way that the string found at each level served to formulate the question of the next level. With $\ell$ levels the classical cost becomes of the order of $n^{\ell}$, the quantum one of the order of $2^{\ell}$, and for $\ell = \log_2 n$ the former exceeds every polynomial while the latter is equal to $n$. The separation became exponential with the work of Daniel Simon, to which the next lesson is devoted.

## Exercise: Another string {#stringa}

Complete the oracle between the two layers of Hadamard gates so that the measurement gives 0110 with certainty. Use only CNOT gates with controls in register `a` and target b. Leave the preparation and readout unchanged.

```inizio
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
// The oracle.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
// The coefficients equal to 1 occupy positions 2 and 1.
cx a[2], b;
cx a[1], b;
h a;
c = measure a;
```
```sbagliata
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
cx a[3], b;
cx a[0], b;
h a;
c = measure a;
```
```regola dopo=6 bersaglio=b controlli="a[3] a[2] a[1] a[0]" porte="cx"
Keep the original preparation and readout. Each CNOT must add one of the selected input bits to b modulo two. Check which positions in 0110 contain a one.
```
```suggerimento
The first digit read corresponds to `a[3]`, the last one to `a[0]`.
```
