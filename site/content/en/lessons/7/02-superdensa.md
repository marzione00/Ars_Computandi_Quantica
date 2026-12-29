---
titolo: Dense coding
obiettivo: Transmit two bits with one qubit and interpret the result by means of entropy.
simbolo: busta
slide: 46
fonti: C. H. Bennett, S. J. Wiesner, Communication via One- and Two-Particle Operators on Einstein–Podolsky–Rosen States, 1992 | K. Mattle and others, Dense Coding in Experimental Quantum Communication, 1996 | Mermin, §6.4 | Wilde, §§6.2, 11.4
---
As discussed in lesson 1.2, the Holevo bound limits the information a receiver can extract from a quantum system. If Alice sends one qubit and Bob holds no system correlated with it, he can recover at most one bit. If they already share a Bell pair, Bob can make a joint measurement on two qubits once Alice’s qubit arrives.

In 1992 Charles Bennett and Stephen Wiesner showed that under these conditions Alice can send two bits by transmitting a single qubit. This protocol is known as **dense coding**. In a photonic experiment published in 1996, Klaus Mattle and colleagues distinguished three messages. The ideal measurement described here distinguishes four.

## Four orthogonal states {#quattro}

Alice and Bob share the Bell pair $(\ket{00} + \ket{11})/\sqrt{2}$, whose first qubit, `a`, is held by Alice and the second, `b`, by Bob. Acting on the qubit `a` alone, Alice can transform the pair into each of the following four states.

| Message | Operation | State of the pair |
|---|---|---|
| 00 | none | $(\ket{00} + \ket{11})/\sqrt{2}$ |
| 01 | X | $(\ket{10} + \ket{01})/\sqrt{2}$ |
| 10 | Z | $(\ket{00} - \ket{11})/\sqrt{2}$ |
| 11 | X, then Z | $(\ket{01} - \ket{10})/\sqrt{2}$ |

The four states, called **Bell states**, are orthogonal and form a basis of the space of the two qubits. The second bit of the message determines the parity, equal or different, of the values of the two qubits; the first determines the relative sign.

Alice then sends Bob the qubit `a`. Bob, who now possesses the whole pair, applies the inverses of the gates that had prepared it, transforming the Bell states into those of the computational basis, and reads the two bits.

```figura nome=superdensa
The protocol for the message 11. After the choice of the message a single qubit crosses the channel.
```

```esempio vista=amplitudes
// Transmits the message 11 by means of dense coding.

// The qubit is held by Alice.
qubit a;
// The qubit is held by Bob.
qubit b;
// Two bits keep the reading of Bob.
bit[2] c;
// Begins the preparation of the shared pair.
h a;
// Completes the Bell pair.
cx a, b;
// The two qubits are separated.
barrier a, b;
// Alice encodes the second bit, which modifies the parity.
x a;
// Alice encodes the first bit, which modifies the sign.
z a;
// Alice sends her own qubit to Bob.
barrier a, b;
// Bob inverts the second operation of the preparation.
cx a, b;
// Bob inverts the first.
h a;
// Bob reads the first bit of the message.
c[1] = measure a;
// Bob reads the second bit.
c[0] = measure b;
```
```uscita
11 1
```

Each of the four Bell states gives the same reduced state for either qubit. A measurement of `a` or `b` alone in any basis yields two equally likely outcomes. Bob recovers the message by measuring the pair in the Bell basis.

## The balance of entropy {#entropia}

The quantity that describes this situation is the **von Neumann entropy** $S$, the quantum analogue of the Shannon entropy met in module 0. If a qubit has on the Bloch sphere an arrow of length $\ell$, its entropy is

$$S = -\frac{1 + \ell}{2}\log_2\frac{1 + \ell}{2} - \frac{1 - \ell}{2}\log_2\frac{1 - \ell}{2},$$

zero for a state of the surface and equal to 1 bit at the centre. For the Bell pair $S(AB) = 0$, since the overall state is determined, and $S(A) = S(B) = 1$. The conditional entropy

$$S(A|B) = S(AB) - S(B)$$

therefore equals $-1$ bit. Classical conditional entropy measures the uncertainty about $A$ that remains when $B$ is known. Its quantum counterpart can be negative, which certifies entanglement.

Suppose Alice and Bob share many independent copies of the same pure two-qubit state. With unitary encoding and a noiseless channel, the maximum rate in bits per transmitted qubit in the limit of long messages is

$$C = \log_2 2 - S(A|B) = 1 - S(A|B).$$

For a pure product state the capacity is one bit per qubit, rising to two for a Bell pair. The following program prepares a partially entangled pair.

```esempio vista=bonds
// Prepares a pair of weakly entangled qubits.

// The qubit is the first of the pair.
qubit a;
// The qubit is the second of the pair.
qubit b;
// Assigns to the first qubit amplitudes that are very different from each other.
ry(pi/5) a;
// Makes the two qubits entangled, to an extent limited by the smallness of the second amplitude.
cx a, b;
```
```uscita
00 0.904508
11 0.095492
```

The two probabilities in the table are also the eigenvalues of each qubit’s reduced density matrix. The **Bonds** panel gives zero entropy for the pair and about 0.455 bits for each qubit. Substituting $S(A|B) \approx -0.45$ into (3) gives a rate of about 1.45 bits per transmitted qubit, averaged over many pairs.

## The classical counterpart {#classico}

Suppose Alice and Bob share a random bit before Alice chooses her message. For each value of that bit, a classical channel that transmits one bit still has only two distinguishable outputs. In dense coding, Bob holds one half of a Bell pair and receives the other. The four orthogonal states of the pair let him distinguish four messages in a single joint measurement.

The doubling does not contradict the principles of information theory, since the qubits that reach Bob are two altogether. One of them can however be sent before the message exists, at a time when the channel is free, and the advantage consists in this.

## Exercise: The message 10 {#messaggio_10}

Complete Alice’s encoding so that Bob reads 10. Act only on `a` in the space provided and leave the rest of the circuit unchanged.

```inizio
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// The encoding, which acts on the qubit a alone.

cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```soluzione confronta=uscita
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// The message 10 requires only the change of the relative sign.
z a;
cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```sbagliata
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
x a;
cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```sbagliata
qubit a;
qubit b;
bit[2] c;
x a;
c[1] = measure a;
c[0] = measure b;
```
```regola dopo=2 bersaglio=a
Keep the original preparation and readout. Insert the encoding on qubit a alone.
```
```suggerimento
The first bit of the message corresponds to the sign between the two terms of the pair.
```
