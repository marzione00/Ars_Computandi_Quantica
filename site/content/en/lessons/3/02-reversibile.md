---
titolo: Reversible computation in quantum circuits
obiettivo: Transform a classical computation into a unitary circuit and free the auxiliary qubits.
simbolo: reversibile
slide: 59
fonti: C. H. Bennett, Logical Reversibility of Computation, 1973 | E. Fredkin, T. Toffoli, Conservative Logic, 1982 | C. H. Bennett, Time/Space Trade-Offs for Reversible Computation, 1989 | Mermin, §§2.1, 2.3
---
Quantum algorithms almost always contain a classical computation, performed on a superposition of inputs: the evaluation of a function, an arithmetical operation, the verification of a condition. Since quantum gates are invertible, that computation must be reformulated in a reversible way. The necessary tools were already available when quantum computing was born, thanks to the research on the energy cost of information set out in module 0; Feynman knew them, and made them the starting point of his own model.

## The general form {#forma}

A function $f$ from $n$ to $m$ bits is in general not invertible, and the transformation $\ket{x} \mapsto \ket{f(x)}$ cannot be unitary: two inputs with the same value, which are orthogonal states, would be taken to the same state. The remedy consists in keeping the input and in adding the value to a second register:

$$U_f \ket{x}\ket{y} = \ket{x}\ket{y \oplus f(x)}.$$

The operator permutes the basis states, and is its own inverse. For the conjunction of two bits it coincides with the Toffoli gate, written `ccx`. The program computes its values on all the inputs, held in superposition in the register `a`.

```esempio vista=amplitudes
// Computes the conjunction of two bits on a superposition of all the inputs.

// The register contains the two bits of the input.
qubit[2] a;
// The qubit receives the value of the function.
qubit b;
// Prepares the superposition of the four inputs.
h a;
// Flips the target only in the term in which both bits are 1.
ccx a[1], a[0], b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

The resulting state associates the corresponding value with every input. A measurement draws a single pair from it, and module 4 will discuss which conclusions can be drawn.

## Auxiliary qubits {#ausiliari}

With the Toffoli gate and the flip one can build any Boolean function, provided that there are qubits to store the intermediate values. A computation made of $T$ classical gates requires in the first instance $T$ auxiliary qubits, initially equal to 0, and produces the transformation

$$\ket{x}\ket{0}\ket{y} \mapsto \ket{x}\ket{g(x)}\ket{y \oplus f(x)},$$

where $g(x)$ represents the set of the intermediate values. In a classical computation they would be disregarded. On a superposition of inputs the auxiliary register behaves instead like the environment of module 1: it keeps a trace of $x$, it is entangled with the other registers, and it prevents the terms from interfering.

Bennett’s procedure resolves the difficulty in three phases. The computation $C$ is performed, the result is copied to a separate register by means of CNOT gates, and the inverses of the gates of $C$ are applied in the opposite order. At the end the auxiliary register has returned to zero, and is separate from the others.

```figura nome=pulizia
Bennett’s procedure. The block C computes the result together with the intermediate values, a CNOT copies it, the inverse block brings the auxiliary qubits back to zero.
```

The copy by means of CNOT is compatible with the impossibility of cloning states, which concerns arbitrary unknown states: here one duplicates the value of a function, that is, a basis state, term by term.

## An example {#pulire}

Let us compute the function $f(x) = (x_2 \oplus x_1) \wedge x_0$, which requires an auxiliary qubit for the value of the XOR. The result is written directly in the qubit `b` by the Toffoli gate, and the last two gates cancel the effect of the first two.

```esempio vista=bonds
// Computes the function (x2 XOR x1) AND x0 and brings the auxiliary qubit back to zero.

// The register contains the three bits of the input.
qubit[3] a;
// The auxiliary qubit stores the intermediate value.
qubit w;
// The qubit receives the result.
qubit b;
// Prepares the superposition of the eight inputs.
h a;
// Copies the first digit to the auxiliary qubit.
cx a[2], w;
// Completes in the auxiliary qubit the XOR of the first two digits.
cx a[1], w;
// Writes the result, which is the conjunction of the auxiliary qubit and the last digit.
ccx w, a[0], b;
// Cancels the second operation performed on the auxiliary qubit.
cx a[1], w;
// Cancels the first, and the auxiliary qubit returns to 0 in all the terms.
cx a[2], w;
```
```uscita
00000 1/8
00100 1/8
01000 1/8
01101 1/8
10000 1/8
10101 1/8
11000 1/8
11100 1/8
```

The labels show in order the three digits of the input, the auxiliary qubit and the result. The fourth digit is 0 in every term, and the tab **Bonds** confirms that the auxiliary qubit has zero entropy.

## The cost of reversibility {#costo}

If the original computation uses $T$ gates and the result occupies $m$ bits, the reversible circuit uses

$$2T + m,$$

to which the auxiliary qubits are added. The time doubles, and the memory grows in proportion to the number of steps. In 1989 Bennett showed that the second consequence can be mitigated: by dividing the computation into stretches, and erasing the partial results as soon as they have served to produce the next ones, a procedure of time $T$ and memory $S$ becomes reversible with memory of the order of $S \log T$ and time $T^{1 + \varepsilon}$, with $\varepsilon$ as small as desired.

The result has a precise theoretical meaning for quantum computing. Every function that a classical circuit computes efficiently is computed efficiently by a quantum circuit, and the inclusion of the class P in the class BQP is a consequence of it. On the practical level, instead, reversible arithmetic is the most onerous part of many algorithms: in Shor’s computation almost all the gates belong to modular exponentiation.

## The classical counterpart {#classico}

The freeing of the auxiliary qubits has no equivalent in ordinary programming, where memory that is no longer useful is simply overwritten. To overwrite means to erase, an irreversible operation that gives information to the environment. For a classical computation the consequence is a minimum consumption of energy, negligible in today’s devices; for a quantum computation it is the loss of interference, and with it of the advantage. One and the same physical property, which in the first case limits the efficiency, in the second decides the correctness of the result.

## Exercise: A reversible disjunction {#or}

Write on the qubit `b` the disjunction $x_1 \vee x_0$ of the two bits of the register `a`, which must remain unchanged.

```inizio
qubit[2] a;
qubit b;
// The computation of the disjunction.

```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// The disjunction is the XOR of the two digits and their conjunction.
cx a[1], b;
cx a[0], b;
// Corrects the only case in which both are 1.
ccx a[1], a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```suggerimento
The XOR coincides with the disjunction in three cases out of four.
```
```suggerimento
One can also proceed with one of De Morgan’s laws, negating the inputs before and after the Toffoli gate.
```
