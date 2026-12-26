---
titolo: Computing without erasing
obiettivo: Build a reversible function and clean up the ancillas.
simbolo: reversibile
slide: 59
fonti: Mermin, §§2.1, 2.3
---
An AND gate receives two bits and returns one: from the output 0 the inputs cannot be recovered. Quantum gates are unitary, hence reversible, and a computation of this kind must be rewritten by keeping the inputs and **adding** the result to a separate qubit:

$$\ket{x}\ket{y} \mapsto \ket{x}\ket{y \oplus f(x)}.$$

The sign $\oplus$ is the XOR. Applying the same operation twice leads back to the starting point, whatever $f$ is. For the AND the Toffoli gate, `ccx`, is enough. In the programs the register `a` holds $x$ and the qubit `b` receives the result.

```esempio vista=amplitudes
// The AND of two bits, on all the inputs together.

// The two input bits.
qubit[2] a;
// The place for the result.
qubit b;
// All four inputs.
h a;
// b becomes 1 only when both are 1.
ccx a[1], a[0], b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

The circuit has computed four values with a single gate, but a reading returns one of them chosen at random. The advantage comes only if the amplitudes are made to interfere before reading.

## Cleaning up after the computation {#pulire}

Longer computations use ancillary qubits for the intermediate results. If at the end they remain bound to the input, they behave like the environment of module 1: they put out the interference. They must be brought back to zero by repeating backwards the gates that filled them.

Here $f(x) = (x_2 \oplus x_1) \wedge x_0$ is computed, with one ancilla for the XOR.

```esempio vista=bonds
// Computes, keeps the result, undoes the intermediate steps.

// The three input bits.
qubit[3] a;
// The ancilla, used for an intermediate value.
qubit w;
// The place for the result.
qubit b;
// All eight inputs.
h a;
// The ancilla takes the value of a[2].
cx a[2], w;
// Now it holds the XOR of a[2] and a[1].
cx a[1], w;
// The result: AND of the ancilla and a[0].
ccx w, a[0], b;
// Backwards: removes a[1] from the ancilla.
cx a[1], w;
// Removes a[2]: the ancilla returns to 0.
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

The digits are, in order, $x_2 x_1 x_0$, the ancilla and the result. The fourth digit is always 0: the ancilla is clean and the **Bonds** tab shows it separate from the others.

## Exercise: A reversible OR {#or}

Write on `b` the OR of the two inputs, without modifying them.

```inizio
qubit[2] a;
qubit b;
// Write the gates here.
```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// p OR q = p XOR q XOR (p AND q).
cx a[1], b;
cx a[0], b;
ccx a[1], a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```suggerimento
The XOR is right in three cases out of four: in which one is it wrong?
```
```suggerimento
The way of De Morgan is fine too, with the flips of the inputs before and after the `ccx`.
```
