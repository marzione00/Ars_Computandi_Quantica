---
titolo: Codes with five, seven and nine qubits
obiettivo: Protect a qubit from any single error.
simbolo: codici
slide: 76
fonti: Mermin, §§5.5–5.7, app. N
---
A useful code must recognise phase flips too. Any alteration of a single qubit is a combination of four operations, I, X, Z and $Y = ZX$: a code that corrects the last three corrects all their combinations, because the measurement of the syndrome selects one of them.

## Controls that commute {#controlli}

The parities of the three-qubit code are products of Z. Better codes also use products of X, which detect the phases. A control reads 1 when it **anticommutes** with the error: exchanging their order changes the sign.

To tell apart the correct state and the $3n$ single errors on $n$ qubits, each in its own subspace of dimension 2, one needs

$$2(1 + 3n) \leq 2^n.$$

The first possible value is $n = 5$, where equality holds. The five-qubit code uses four controls and sixteen syndromes, all of them taken.

```esperimento nome=codici
```

Try the five-qubit code with a Y error on qubit 2: the syndrome is 1101, as in the table of the slides. Then alter two qubits and look at what is left on the logical qubit.

## The Steane code {#steane}

With seven qubits the controls are divided into two groups, three made only of X and three made only of Z. Each qubit belongs to a different combination of controls, so the three digits of the syndrome give its position. The following circuit encodes a qubit, placed on wire 3.

```esempio vista=amplitudes
// The Steane encoding, with input |0⟩ on wire 3.

// The seven wires of the code.
qubit[7] q;
// Three free combinations, one for each check of type X: the first…
h q[0];
// …the second…
h q[1];
// …and the third.
h q[2];
// The input extends to wire 4.
cx q[3], q[4];
// It extends to wire 5.
cx q[3], q[5];
// The check M2 concerns wires 2, 3, 4, 6. From wire 2 to 3…
cx q[2], q[3];
// …to 4…
cx q[2], q[4];
// …and to 6.
cx q[2], q[6];
// M1 concerns wires 1, 3, 5, 6. From wire 1 to 3…
cx q[1], q[3];
// …to 5…
cx q[1], q[5];
// …and to 6.
cx q[1], q[6];
// M0 concerns wires 0, 4, 5, 6. From wire 0 to 4…
cx q[0], q[4];
// …to 5…
cx q[0], q[5];
// …and to 6.
cx q[0], q[6];
```
```uscita
0000000 1/8
0011011 1/8
0101101 1/8
0110110 1/8
1000111 1/8
1011100 1/8
1101010 1/8
1110001 1/8
```

The eight words all have an even number of 1s. With the input $\ket{1}$ the eight complementary words are obtained.

In this code the logical X, Z, H and CNOT are carried out by applying the same gate to each physical qubit, position by position. A fault in one gate thus touches a single qubit per block and remains correctable. This is the property that makes it possible to compute on encoded data.

## The Shor code {#shor}

Nine qubits in three blocks: inside each block the parities find the bit flips, between the blocks the phases are compared. In the experiment, a Z error on qubit 0 or on qubit 1 gives the same syndrome. The recovery is right in both cases, because the two errors have the same effect on the state: the code is **degenerate**.

| Physical qubits | Controls | Corrects |
|---|---|---|
| 3 | 2 | one bit flip |
| 5 | 4 | any one error |
| 7 | 6 | any one error |
| 9 | 8 | any one error |

## Exercise: Logical one {#uno_logico}

Starting from the Steane code, write in `q` the logical word $\ket{1_L}$ by adding only gates at the end.

```inizio
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
// The logical X gate.
```
```soluzione confronta=stato
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
// The same gate on all seven qubits.
x q;
```
```sbagliata
qubit[7] q;
h q[0];
h q[1];
h q[2];
cx q[3], q[4];
cx q[3], q[5];
cx q[2], q[3];
cx q[2], q[4];
cx q[2], q[6];
cx q[1], q[3];
cx q[1], q[5];
cx q[1], q[6];
cx q[0], q[4];
cx q[0], q[5];
cx q[0], q[6];
x q[3];
```
```suggerimento
The words of $\ket{1_L}$ are the complements of those of $\ket{0_L}$.
```
