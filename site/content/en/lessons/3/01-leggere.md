---
titolo: Reading a circuit
obiettivo: Follow a program gate by gate up to a Bell pair.
simbolo: circuito
slide: 3
fonti: Mermin, §§1.7, 6.1
---
A circuit is a program. Each horizontal line is a qubit, each symbol an operation, and time runs from left to right: along a line one meets the same qubit at successive instants.

| Symbol | Instruction | Meaning |
|---|---|---|
| box with a letter | `h q;` | a gate on one qubit |
| full dot and crossed circle | `cx a, b;` | flips `b` if `a` is 1 |
| two full dots | `cz a, b;` | flips the sign if both are 1 |
| two crosses | `swap a, b;` | swaps the two qubits |
| dial | `c = measure q;` | reads and writes a classical bit |

The following program prepares a Bell pair and reads it. Press **Step** and check, at each gate, what changes in the amplitudes.

```esempio vista=amplitudes
// A Bell pair, from the preparation to the reading.

// The wire at the top.
qubit a;
// The wire below.
qubit b;
// Two classical bits for the outcomes.
bit[2] c;
// 00 becomes 00 + 10.
h a;
// The term 10 becomes 11.
cx a, b;
// Reads a: the outcome is random.
c[1] = measure a;
// Reads b: the outcome is already decided.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

At the first measurement the laboratory draws an outcome and offers to follow the other. In both cases the second measurement repeats the first with certainty.

## The CNOT in both directions {#versi}

On the basis states the `cx` leaves the control alone. On superpositions the control can change: when the target is in $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$, the flip multiplies it by $-1$, and that sign belongs to the term in which the control is 1.

```esempio vista=spheres
// The sign goes back from the target to the control.

// The control.
qubit a;
// The target.
qubit b;
// The bit for the reading of the control.
bit c;
// The control is 0 and 1 together.
h a;
// The target goes to 1…
x b;
// …and then to the minus state, 0 − 1.
h b;
// b stays as it is; the term 1 of a changes sign.
cx a, b;
// The phase of a becomes a readable value.
h a;
// Reads the control: the outcome is always 1.
c = measure a;
```
```uscita
1 1
```

This is called **phase kickback**, and it will be the engine of the algorithms of the next modules.

## Exercise: Swapping with three CNOTs {#scambio}

Swap the two qubits using only the gate `cx`.

```inizio
qubit a;
qubit b;
// Write the gates here.
```
```soluzione confronta=trasformazione
qubit a;
qubit b;
// a, b  →  a, a⊕b
cx a, b;
// →  b, a⊕b
cx b, a;
// →  b, a
cx a, b;
```
```sbagliata
qubit a;
qubit b;
cx a, b;
cx b, a;
```
```regola vieta="swap"
The swap has to be built: use only cx.
```
```suggerimento
With bits, two variables are swapped without a third by using three XORs.
```
```suggerimento
Alternate the roles of control and target.
```
