---
titolo: The state as a vector
obiettivo: Go from the notation of Dirac to the list of the amplitudes.
simbolo: vettori
slide: 319
fonti: Mermin, app. A
---
The state of a qubit is a pair of complex numbers, that is, a vector. The notation of Dirac gives a name to the basis vectors:

$$\ket{0} = \pmatrix{1 \\ 0}, \quad \ket{1} = \pmatrix{0 \\ 1}, \quad \alpha\ket{0} + \beta\ket{1} = \pmatrix{\alpha \\ \beta}.$$

The symbol $\bra{\psi}$ denotes the same vector written as a row, with the conjugates of the amplitudes. Placing a row next to a column gives the **inner product** $\braket{\phi}{\psi}$, a number. It is 0 when the two states are orthogonal, that is, distinguishable with certainty, and has modulus 1 when they are the same state up to a phase.

## Several qubits {#registri}

With two qubits there are four basis states: $\ket{00}, \ket{01}, \ket{10}, \ket{11}$. The amplitudes of two independent qubits are multiplied, like the probabilities of two coins. The resulting vector is the **tensor product**:

$$\pmatrix{a \\ b} \otimes \pmatrix{c \\ d} = \pmatrix{ac \\ ad \\ bc \\ bd}.$$

The program prepares $(3, 4)/5$ on the first qubit and $(1, i)/\sqrt{2}$ on the second.

```esempio vista=amplitudes
// Two independent qubits: the four amplitudes are products.

// The first qubit: the digit on the left.
qubit a;
// The second qubit: the digit on the right.
qubit b;
// a = (3, 4)/5.
ry(2 * arccos(0.6)) a;
// b = (1, 1)/√2.
h b;
// b = (1, i)/√2: the second amplitude turns by 90 degrees.
s b;
```
```uscita
00 9/50
01 9/50
10 16/50
11 16/50
```

In the **Amplitudes** tab the labels follow the order of the drawing: first `a`, then `b`. The arrows of $\ket{01}$ and $\ket{11}$ are turned by 90 degrees, because they contain the factor $i$ of the second qubit.

Each added qubit doubles the number of amplitudes: with $n$ qubits there are $2^n$. This laboratory keeps them all and stops at 12 qubits, that is, 4096 amplitudes. With fifty there would be more than a million billion.

Reading, however, returns only $n$ bits. The amplitudes serve the computation and remain inaccessible: designing a quantum algorithm means making the useful ones grow before the measurement.

## Exercise: The right vector {#vettore}

Prepare the state with amplitudes $(0, 1, 0, 1)/\sqrt{2}$ in the order 00, 01, 10, 11.

```inizio
qubit a;
qubit b;
// Write the gates here.
```
```soluzione confronta=stato
qubit a;
qubit b;
// a is in both states, b is always 1.
h a;
x b;
```
```sbagliata
qubit a;
qubit b;
x a;
h b;
```
```suggerimento
The states present are 01 and 11: what do they have in common?
```
