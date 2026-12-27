---
titolo: Error correction
obiettivo: Locate and correct a flip without reading the protected datum.
simbolo: scudo
slide: 57
fonti: R. W. Hamming, Error Detecting and Error Correcting Codes, 1950 | A. Peres, Reversible Logic and Quantum Computers, 1985 | P. W. Shor, Scheme for Reducing Decoherence in Quantum Computer Memory, 1995 | Mermin, §5.2
---
In the early nineties the most serious objection to quantum computing concerned errors. A long computation requires that the amplitudes be preserved with great precision, decoherence alters them continuously, and the classical remedies seemed inapplicable: the repetition of the data is forbidden by the impossibility of copying, their checking by the disturbance that every measurement produces, and the errors form a continuous set. In 1995 Peter Shor, whose algorithm was the main reason for building these machines, showed that the three difficulties can be overcome together. The code presented in this lesson, simpler than Shor’s and already considered by Asher Peres ten years earlier, contains its principle.

## The three-qubit code {#codice}

A classical repetition code represents 0 with 000 and 1 with 111. Its quantum version applies the same rule to the terms of a superposition:

$$\alpha\ket{0} + \beta\ket{1} \mapsto \alpha\ket{000} + \beta\ket{111}.$$

The state thus obtained is different from three copies of the original, which would be a product with eight terms. The amplitudes are distributed over an entangled state, and the transformation, realised by two CNOT gates, is compatible with the no-cloning theorem.

## The syndrome {#sindrome}

To locate an error it is sufficient to compare the qubits with one another. The two **parities**

$$s_{21} = x_2 \oplus x_1, \quad s_{10} = x_1 \oplus x_0$$

are 0 both in 000 and in 111: by measuring them one obtains the same outcome in the two terms, and the superposition remains intact. If a qubit is flipped, the parities that contain it change in the same way in both terms, and the pair of their values, called the **syndrome**, identifies it.

| Error | Syndrome $s_{21}\,s_{10}$ | Correction |
|---|---|---|
| none | 00 | none |
| X on `q[0]` | 01 | X on `q[0]` |
| X on `q[1]` | 11 | X on `q[1]` |
| X on `q[2]` | 10 | X on `q[2]` |

```figura nome=sindrome
The two parities of the code for each single error and for a double error.
```

The measurement thus identifies the error without providing any information about the data. In the following program the state $(3\ket{0} + 4i\ket{1})/5$ is encoded, the central qubit inverted, and the parities are written on two auxiliary qubits before being read.

```esempio vista=amplitudes
// Protects a state with the three-qubit code and corrects a flip of the central qubit.

// The register contains the three qubits over which the datum is distributed.
qubit[3] q;
// The two ancillas receive the parities.
qubit[2] a;
// Two bits keep the syndrome.
bit[2] c;
// Assigns to the datum the amplitudes 3/5 and 4/5.
ry(2 * arccos(0.6)) q[2];
// Multiplies the second amplitude by i.
s q[2];
// Begins the encoding, extending the value to the second qubit.
cx q[2], q[1];
// Completes the encoding, extending the value to the third qubit.
cx q[2], q[0];
// The encoding is over.
barrier q;
// The error flips the central qubit; this instruction can be modified to try others.
x q[1];
// The search for the error begins.
barrier q;
// Adds the value of q[2] to the first parity.
cx q[2], a[1];
// Completes the first parity with the value of q[1].
cx q[1], a[1];
// Adds the value of q[1] to the second parity.
cx q[1], a[0];
// Completes the second parity with the value of q[0].
cx q[0], a[0];
// Reads the syndrome, and leaves the amplitudes of the datum intact.
c = measure a;
// The syndrome 01 indicates a flip of q[0].
if (c == 1) x q[0];
// The syndrome 11 indicates a flip of q[1].
if (c == 3) x q[1];
// The syndrome 10 indicates a flip of q[2].
if (c == 2) x q[2];
```
```uscita
11 1
```

In the panel **Amplitudes** the two discs move from one pair of labels to another and keep their own size, 3/5 and 4/5, for the whole duration of the correction.

## The discretisation of errors {#continuo}

A real error is seldom a complete flip: more often the qubit undergoes a small rotation, $\cos(\epsilon/2)\,I - i \sin(\epsilon/2)\,X$. The state is then a superposition of the correct one and of the one with a flip, which have different syndromes, and the measurement of the syndrome selects one of the two. With probability $\cos^2(\epsilon/2)$ the error disappears, with probability $\sin^2(\epsilon/2)$ it becomes a complete flip, which the code corrects. The disturbance produced by measurement, on which the impossibility of correction seemed to depend, is the instrument that reduces a continuous set of errors to a finite one.

```esempio vista=amplitudes
// Shows that the measurement of the syndrome turns a small rotation into a complete error or eliminates it.

// The register contains the three qubits over which the datum is distributed.
qubit[3] q;
// The two ancillas receive the parities.
qubit[2] a;
// Two bits keep the syndrome.
bit[2] c;
// Prepares the datum in the state plus.
h q[2];
// Begins the encoding.
cx q[2], q[1];
// Completes the encoding.
cx q[2], q[0];
// The error rotates the central qubit by 36 degrees.
rx(pi/5) q[1];
// Adds the value of q[2] to the first parity.
cx q[2], a[1];
// Completes the first parity with the value of q[1].
cx q[1], a[1];
// Adds the value of q[1] to the second parity.
cx q[1], a[0];
// Completes the second parity with the value of q[0].
cx q[0], a[0];
// Reads the syndrome: the error disappears with probability 0.905, otherwise it becomes a flip.
c = measure a;
// Corrects the flip, if it has occurred.
if (c == 3) x q[1];
```
```uscita
00 0.904508
11 0.095492
```

## The limits of the code {#limiti}

If each qubit is flipped with probability $p$, the datum is altered when the errors are at least two. The probability is

$$3p^2(1-p) + p^3,$$

the same as for the classical repetition code, lower than $p$ when $p < 1/2$. The code is however ineffective against changes of sign: an error Z on any qubit transforms $\alpha\ket{000} + \beta\ket{111}$ into $\alpha\ket{000} - \beta\ket{111}$, without modifying the parities. By applying a gate H to every qubit one obtains a code with opposite properties, which corrects the changes of sign and ignores the flips; the combination of the two is Shor’s code, described in the next lesson. The experiment makes it possible to try the various cases.

```esperimento nome=codici
```

## The classical counterpart {#classico}

The idea of locating an error by means of parity checks belongs to Richard Hamming, who introduced it in 1950, prompted by the stoppages of the relay computer of Bell Laboratories. In his codes the syndrome is the position number of the wrong bit, written in base two. The reading of the syndrome in place of the datum, which in the classical case is a matter of economy, becomes in the quantum case a necessity, because the reading of the datum would destroy it.

The notion of **threshold** is also common to the two theories: von Neumann had shown that sufficiently reliable components allow reliable computations of arbitrary length, and between 1996 and 1998 several authors proved the corresponding result for quantum computation, taking account of the errors that occur during the correction itself. If the probability of error of every operation is lower than a critical value, by enlarging the code that of the whole computation can be reduced as much as one wishes.

## Exercise: The encoding {#codifica}

Write the gates that transform $\alpha\ket{000} + \beta\ket{100}$ into $\alpha\ket{000} + \beta\ket{111}$.

```inizio
qubit[3] q;
ry(1.1) q[2];
// The encoding.

```
```soluzione confronta=stato
qubit[3] q;
ry(1.1) q[2];
// The value of q[2] commands the flip of the other two qubits.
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
Three qubits prepared independently would have eight terms; the state required has two.
```
