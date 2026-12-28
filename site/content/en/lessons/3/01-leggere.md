---
titolo: The circuit model
obiettivo: Read and write a quantum circuit and establish which gates are sufficient for every computation.
simbolo: circuito
slide: 3
fonti: R. P. Feynman, Quantum Mechanical Computers, 1985 | D. Deutsch, Quantum Computational Networks, 1989 | A. C.-C. Yao, Quantum Circuit Complexity, 1993 | A. Barenco and others, Elementary Gates for Quantum Computation, 1995 | Mermin, §§1.7, 6.1
---
The first complete definition of a quantum computer, the one given by David Deutsch in 1985, had the form of a Turing machine. In the same year Richard Feynman represented computation by a sequence of reversible gates, with a drawing of horizontal lines close to the present one, and in 1989 Deutsch systematically defined quantum networks. In 1993 Andrew Yao proved that the two models simulate each other with a polynomial increase in resources, provided that the networks are constructed by an efficient procedure, and since then the **circuit model** has been the ordinary description of quantum computation, as Shannon’s logic networks are for digital electronics.

## Reading a circuit {#lettura}

In a circuit every horizontal line represents a qubit and every symbol an operation; time flows from left to right. The lines of a classical circuit are conductors along which a signal travels, and they can branch. Those of a quantum circuit indicate the same qubit at successive instants, and no branching is possible, since it would require the copy of a state.

| Symbol | Instruction | Effect |
|---|---|---|
| box with a letter | `h q;` | applies a gate to a qubit |
| full dot and circle with a cross | `cx a, b;` | flips `b` in the terms in which `a` is 1 |
| two full dots | `cz a, b;` | changes the sign of the term in which both are 1 |
| two crosses | `swap a, b;` | exchanges the states of the two qubits |
| dial | `c = measure q;` | measures a qubit and writes the outcome in a bit |

The programs of this site are written in **OpenQASM 3**, the most widespread language for describing circuits. A program declares the qubits, which start from the state $\ket{0}$, and the classical bits, then lists the operations.

## An example followed in full {#coppia}

The circuit that prepares and measures a Bell pair contains all the elements of the model. Starting from $\ket{00}$ one has

$$\ket{00} \mapsto \frac{\ket{00} + \ket{10}}{\sqrt{2}} \mapsto \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

where the first transformation is due to the H gate on the first qubit, the second to the CNOT.

```figura nome=coppia
The preparation of a Bell pair, represented by the amplitudes of the four basis states, and the measurement of the first qubit.
```

```esempio vista=amplitudes
// Prepares a Bell pair and measures its two qubits.

// The first qubit occupies the upper line in the drawing.
qubit a;
// The second qubit occupies the lower line.
qubit b;
// The two classical bits keep the outcomes.
bit[2] c;
// Divides the amplitude between the states 00 and 10.
h a;
// Transforms the term 10 into 11.
cx a, b;
// Measures the first qubit, with a random outcome.
c[1] = measure a;
// Measures the second qubit, whose value is already determined.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

By pressing **Step** the operations are performed one at a time. At the first measurement the laboratory draws an outcome and allows the other to be followed: in both cases the second measurement agrees with certainty.

## Universal gates {#universalita}

A set of gates is called **universal** when its combinations can realise, or approximate with arbitrary precision, any unitary transformation. In the classical case the NAND gate alone is sufficient; in the quantum case Adriano Barenco and eight other authors proved in 1995 that every unitary transformation on $n$ qubits decomposes exactly into single-qubit gates and CNOT gates, so that a device is required to provide only one interaction between pairs, together with the rotations of the individual qubits.

The rotations however form a continuous set, whereas a computer protected from errors has a finite number of gates. The result known as the Solovay–Kitaev theorem ensures that a finite set such as H, T and CNOT makes it possible to approximate every gate on one qubit within an error $\varepsilon$ with a number of operations of the order of

$$\log^c \frac{1}{\varepsilon},$$

where $c$ is a constant. The choice of the elementary gates thus changes the cost of an algorithm only moderately, and the complexity classes do not depend on it.

The cost of a circuit is measured by the number of its gates, called **size**, and by the number of steps needed when the gates that act on different qubits are performed together, called **depth**. The second quantity is the one to be compared with the coherence time of the device. Universality does not imply efficiency: a counting argument similar to Shannon’s shows that almost all the transformations on $n$ qubits require a number of gates exponential in $n$.

## The CNOT and phase kickback {#versi}

On the basis states the CNOT gate leaves the control unchanged and modifies the target. On superpositions the distinction of roles no longer holds, as is seen by placing the target in the state $\ket{-}$: the inversion multiplies it by $-1$, and since this happens only in the term in which the control equals 1 one obtains

$$(\alpha\ket{0} + \beta\ket{1})\ket{-} \mapsto (\alpha\ket{0} - \beta\ket{1})\ket{-}.$$

The target has remained unchanged, while the control has undergone the effect of a Z gate. The phenomenon, called **phase kickback**, is the mechanism common to the algorithms presented in the following modules.

```esempio vista=spheres
// Shows that a CNOT can change the control and leave the target unchanged.

// The qubit acts as the control.
qubit a;
// The qubit acts as the target.
qubit b;
// The bit stores the outcome of the measurement of the control.
bit c;
// Takes the control to the state plus.
h a;
// Takes the target to the state 1.
x b;
// Takes the target to the state minus.
h b;
// Changes the sign of the term in which the control is 1, and takes the control to the state minus.
cx a, b;
// Translates the phase acquired by the control into a readable value.
h a;
// Measures the control, which is 1 with certainty.
c = measure a;
```
```uscita
1 1
```

## The classical counterpart {#classico}

A quantum circuit contains the classical ones as a particular case, when the gates transform basis states into basis states. In this circumstance every step is a permutation of the $2^n$ configurations, and the computation is followed by storing $n$ bits. There is an intermediate family, formed by the circuits made of the gates H, S and CNOT alone, which produces strongly entangled states and can nevertheless be simulated in polynomial time by a classical computer, as Daniel Gottesman and Emanuel Knill proved at the end of the nineteen-nineties. Entanglement is therefore insufficient to ensure an advantage, although for pure states it is necessary in order to obtain an exponential one; at least one gate outside that family is also needed, for example T, whose realisation protected from errors is the most expensive operation of present designs.

## Exercise: The swap with three CNOTs {#scambio}

Realise the exchange of two qubits using three `cx` gates.

```inizio
qubit a;
qubit b;
// The gates that realise the exchange.

```
```soluzione confronta=trasformazione
qubit a;
qubit b;
// The second qubit becomes the XOR of the two initial values.
cx a, b;
// The first qubit becomes the initial value of the second.
cx b, a;
// The second qubit becomes the initial value of the first.
cx a, b;
```
```sbagliata
qubit a;
qubit b;
cx a, b;
cx b, a;
```
```sbagliata
qubit a;
qubit b;
h b;
cz a, b;
h b;
cx b, a;
cx a, b;
```
```regola porte="cx" numero=3
Use exactly three cx gates.
```
```suggerimento
Two variables can be exchanged without a third one by means of three XOR operations.
```
```suggerimento
The roles of control and target alternate.
```
