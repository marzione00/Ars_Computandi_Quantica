---
titolo: Dense coding
obiettivo: Transmit two bits with one qubit and interpret the result by means of entropy.
simbolo: busta
slide: 46
fonti: C. H. Bennett, S. J. Wiesner, Communication via One- and Two-Particle Operators on Einstein–Podolsky–Rosen States, 1992 | K. Mattle and others, Dense Coding in Experimental Quantum Communication, 1996 | Mermin, §6.4 | Wilde, §§6.2, 11.4
---
Holevo’s theorem, recalled in module 1, establishes that a qubit transmitted from a sender to a receiver communicates at most one bit. In 1992 Charles Bennett and Stephen Wiesner showed that the limit doubles when the two possess in advance a pair of entangled qubits. The result, called **dense coding** and realised with photons in 1996, led for the first time to entanglement being regarded as a resource, that is, as a quantity that can be accumulated, measured and consumed.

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

Before the arrival of `a` the qubit of Bob, considered separately, gives the two outcomes with equal probability whatever operation Alice has performed. The message lies in the correlation between the two qubits, and is inaccessible even to someone who intercepted `a` without possessing `b`.

## The balance of entropy {#entropia}

The quantity that describes this situation is the **von Neumann entropy** $S$, the quantum analogue of the Shannon entropy met in module 0. If a qubit has on the Bloch sphere an arrow of length $\ell$, its entropy is

$$S = -\frac{1 + \ell}{2}\log_2\frac{1 + \ell}{2} - \frac{1 - \ell}{2}\log_2\frac{1 - \ell}{2},$$

zero for a state of the surface and equal to 1 bit at the centre. For the Bell pair $S(AB) = 0$, since the overall state is determined, and $S(A) = S(B) = 1$. The conditional entropy

$$S(A|B) = S(AB) - S(B)$$

therefore equals $-1$. In classical theory it measures the uncertainty about $A$ that remains when $B$ is known, and it cannot be negative; a negative value indicates that the correlation exceeds those possible between classical systems.

With a generic pair the capacity of the protocol, that is, the maximum number of bits transmissible on average for every qubit sent, is

$$C = \log_2 2 - S(A|B) = 1 - S(A|B).$$

It is 1 bit for a pair without entanglement, in agreement with Holevo’s theorem, and 2 bits for a Bell pair. The following program prepares an intermediate pair.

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

The panel **Bonds** indicates $S(A|B) \approx -0.45$, and (3) a capacity of about 1.45 bits.

## The classical counterpart {#classico}

A pair of identical random bits, distributed in advance to Alice and to Bob, is the classical resource most similar to a Bell pair. It is very useful for secrecy, since it constitutes a key for the Vernam cipher, and wholly useless for capacity: a channel that carries one bit at a time goes on carrying one, whatever information the two have shared before knowing the message. Entanglement, by contrast, increases the capacity of the quantum channel, and performs at the same time the function of a key.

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
