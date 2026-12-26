---
titolo: Reading an error without reading the data
obiettivo: Correct a bit flip with two parities.
simbolo: scudo
slide: 57
fonti: Mermin, §5.2
---
To protect a classical bit it is repeated three times and the majority decides. An unknown qubit cannot be copied, and looking at it changes its state. The three-qubit code gets round both obstacles: it spreads the two amplitudes over three qubits,

$$\alpha\ket{0} + \beta\ket{1} \mapsto \alpha\ket{000} + \beta\ket{111},$$

and reads only **relations** between the qubits. The two parities $s_{21} = x_2 \oplus x_1$ and $s_{10} = x_1 \oplus x_0$ are equal in the two terms, so measuring them does not say which of the two is present.

| Error | Syndrome $s_{21}\,s_{10}$ | Recovery |
|---|---|---|
| none | 00 | none |
| X on `q[0]` | 01 | X on `q[0]` |
| X on `q[1]` | 11 | X on `q[1]` |
| X on `q[2]` | 10 | X on `q[2]` |

The program encodes the state $(3, 4i)/5$, flips the middle qubit, measures the parities on two ancillas and repairs.

```esempio vista=amplitudes
// Three-qubit code with an X error on the middle qubit.

// The three qubits that carry the logical state.
qubit[3] q;
// The two ancillas for the parities.
qubit[2] a;
// The syndrome.
bit[2] c;
// The state to be protected: amplitudes 3/5 and 4/5.
ry(2 * arccos(0.6)) q[2];
// The second amplitude becomes 4i/5.
s q[2];
// The encoding: the value extends to q[1].
cx q[2], q[1];
// It extends to q[0]: the state is 3/5 |000⟩ + 4i/5 |111⟩.
cx q[2], q[0];
// End of the encoding.
barrier q;
// The error: change this line.
x q[1];
// The search for the error begins.
barrier q;
// The first parity, on a[1]: it adds q[2]…
cx q[2], a[1];
// …and q[1].
cx q[1], a[1];
// The second parity, on a[0]: it adds q[1]…
cx q[1], a[0];
// …and q[0].
cx q[0], a[0];
// Reads the syndrome, without reading the data.
c = measure a;
// The recovery. Syndrome 01: only the second parity is violated, the error is on q[0].
if (c == 1) x q[0];
// Syndrome 11: both are violated, the error is on q[1].
if (c == 3) x q[1];
// Syndrome 10: the error is on q[2].
if (c == 2) x q[2];
```
```uscita
11 1
```

The syndrome 11 appears with certainty. During the measurement the two amplitudes remain 3/5 and 4i/5: the laboratory shows it in the **Amplitudes** tab, where the two discs move without changing size.

## Half an error {#continuo}

Real errors are often small rotations. The measurement of the syndrome forces them to choose: with a certain probability nothing has happened, otherwise a complete flip has happened, which can be repaired.

```esempio vista=amplitudes
// A partial rotation of the middle qubit.

// The three qubits that carry the logical state.
qubit[3] q;
// The two ancillas for the parities.
qubit[2] a;
// The syndrome.
bit[2] c;
// The state to be protected: 0 + 1.
h q[2];
// The value extends to q[1].
cx q[2], q[1];
// It extends to q[0]: the state is 000 + 111.
cx q[2], q[0];
// A small, continuous error.
rx(pi/5) q[1];
// The first parity, on a[1]: it adds q[2]…
cx q[2], a[1];
// …and q[1].
cx q[1], a[1];
// The second parity, on a[0]: it adds q[1]…
cx q[1], a[0];
// …and q[0].
cx q[0], a[0];
// After this measurement the error is either whole or absent.
c = measure a;
// If it is whole, an X corrects it.
if (c == 3) x q[1];
```
```uscita
00 0.904508
11 0.095492
```

## Where the code fails {#limiti}

Two flips produce the syndrome of a different single error, and the recovery completes the damage. A phase flip, Z, does not alter the parities and goes unnoticed. The experiment shows both cases.

```esperimento nome=codici
```

## Exercise: Encoding {#codifica}

Write the gates that turn $\alpha\ket{000} + \beta\ket{100}$ into $\alpha\ket{000} + \beta\ket{111}$.

```inizio
qubit[3] q;
ry(1.1) q[2];
// The encoding.
```
```soluzione confronta=stato
qubit[3] q;
ry(1.1) q[2];
// q[2] carries the other two along.
cx q[2], q[1];
cx q[2], q[0];
```
```sbagliata
qubit[3] q;
ry(1.1) q[2];
ry(1.1) q[1];
ry(1.1) q[0];
```
```suggerimento
The encoding creates a bond among the three qubits: three independent copies would have eight terms.
```
