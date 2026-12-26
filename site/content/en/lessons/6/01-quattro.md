---
titolo: One out of four
obiettivo: Find a solution with certainty with a single iteration.
simbolo: ago
slide: 61
fonti: Mermin, §§4.2, 4.5
---
Four boxes, only one holds the solution. A verifier recognises the right box when it is shown and gives no other clue. Trying at random takes more than two attempts on average; Grover's algorithm finds it with certainty by consulting the verifier **once**.

The boxes are the four states of two qubits. The algorithm alternates two operations.

1. The **oracle** flips the sign of the amplitude of the solution. The probabilities stay the same.
2. The **diffuser** reflects each amplitude about the mean: $a \mapsto 2\bar{a} - a$.

With four amplitudes equal to 1/2 and one of them reversed, the mean is 1/4. The three ordinary ones become $2 \cdot 1/4 - 1/2 = 0$, that of the solution $1/2 + 1/2 = 1$.

```esempio vista=amplitudes
// Grover on four boxes: the solution is 11.

// Two qubits: four boxes.
qubit[2] q;
// Two bits for the box that is found.
bit[2] c;
// All the boxes with amplitude 1/2.
h q;
// The oracle: flips the sign of 11.
cz q[1], q[0];
// The diffuser: it takes the mean of the amplitudes to the state 00.
h q;
// Takes 00 to 11.
x q;
// Flips the sign of 11.
cz q[1], q[0];
// Takes 11 back to 00.
x q;
// Returns to the boxes: the solution has been reflected about the mean.
h q;
// Reads the box: 11 with certainty.
c = measure q;
```
```uscita
11 1
```

## The circuit of the diffuser {#diffusore}

The two H gates take the uniform state to $\ket{00}$ and back. Between the H gates it is therefore enough to have an operation that singles out $\ket{00}$ from the other states: the X gates and the `cz` flip its sign. The result is the opposite of the reflection described above, and the difference is a common phase that no measurement can reveal.

The diffuser is the same whatever the solution. The information about the problem enters only through the oracle.

```esempio vista=interference
// The same search with solution 01.

// Two qubits: four boxes.
qubit[2] q;
// Two bits for the box that is found.
bit[2] c;
// All the boxes with amplitude 1/2.
h q;
// The oracle recognises 01: it flips q[1], so that 01 becomes 11.
x q[1];
// Flips the sign of 11.
cz q[1], q[0];
// Puts q[1] back as it was: the sign stays on 01.
x q[1];
// The diffuser: it takes the mean of the amplitudes to the state 00.
h q;
// Takes 00 to 11.
x q;
// Flips the sign of 11.
cz q[1], q[0];
// Takes 11 back to 00.
x q;
// Returns to the boxes: the solution has been reflected about the mean.
h q;
// Reads the box: 01 with certainty.
c = measure q;
```
```uscita
01 1
```

## Exercise: Box 10 {#casella_10}

Write the oracle that marks 10.

```inizio
qubit[2] q;
bit[2] c;
h q;
// The oracle.

// The diffuser.
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit[2] q;
bit[2] c;
h q;
// The 0 of q[0] becomes 1 for the duration of the cz.
x q[0];
cz q[1], q[0];
x q[0];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[2] q;
bit[2] c;
h q;
z q[1];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```suggerimento
The `cz` flips the sign only when both qubits are 1: take 10 to 11, apply it, go back.
```
