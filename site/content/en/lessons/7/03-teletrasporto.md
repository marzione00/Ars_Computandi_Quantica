---
titolo: Quantum teleportation
obiettivo: Transfer an unknown state by means of a Bell pair and two bits.
simbolo: teletrasporto
fonti: C. H. Bennett and others, Teleporting an Unknown Quantum State via Dual Classical and Einstein–Podolsky–Rosen Channels, 1993 | D. Bouwmeester and others, Experimental Quantum Teleportation, 1997 | D. Boschi and others, Experimental Realization of Teleporting an Unknown Pure Quantum State, 1998 | Mermin, §6.5 | Wilde, §6.2
---
Suppose that Alice has a qubit in a state unknown to her, and must deliver it to Bob with only a classical channel at her disposal. If she measured it she would obtain one bit and destroy the amplitudes, while copying is impossible by the theorem proved in the first lesson of this module. In 1993 Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres and William Wootters proved that the transfer succeeds if the two share an entangled pair. The first experiments were carried out with photons in 1997, in Innsbruck by the group of Anton Zeilinger and in Rome by that of Francesco De Martini, and **teleportation** is today an ordinary operation in the architectures of quantum computers.

## The protocol {#protocollo}

Let $\ket{\psi} = \alpha\ket{0} + \beta\ket{1}$ be the state of the qubit `m`, and let `a` and `b` be the qubits of the Bell pair, the first of Alice and the second of Bob. The overall state can be written, without any operation having been performed, by grouping the first two qubits according to the Bell states $\ket{B_{ij}}$ of the previous lesson:

$$\ket{\psi}_m \ket{B_{00}}_{ab} = \frac{1}{2} \sum_{i,j} \ket{B_{ij}}_{ma} \otimes X^j Z^i \ket{\psi}_b.$$

The identity is verified by expanding the two sides. It shows that, if Alice measures her own qubits in the basis of the Bell states, she obtains one of the four outcomes with probability 1/4, and the qubit of Bob is in $X^j Z^i \ket{\psi}$: the original state, modified by an operation that depends on the outcome. Alice communicates the two bits $i$ and $j$; Bob applies $X$ if $j = 1$, then $Z$ if $i = 1$, and obtains $\ket{\psi}$.

```figura nome=teletrasporto
The protocol in the case in which Alice’s measurement gives the outcome 10. The two bits travel over an ordinary channel.
```

The measurement in the Bell basis is carried out as in dense coding, with a CNOT gate and a gate H followed by the reading of the two qubits. In the program the last part serves as a check: Bob applies to his own qubit the inverse of the preparation, and the outcome must be 0 in every case.

```esempio vista=spheres
// Transfers the state of amplitudes 3/5 and 4/5 from the qubit m to the qubit b.

// The qubit contains the state to be transferred.
qubit m;
// The qubit belongs to the pair and is held by Alice.
qubit a;
// The qubit belongs to the pair and is held by Bob.
qubit b;
// Two bits keep the communication of Alice.
bit[2] c;
// The bit keeps the outcome of the final check.
bit r;
// Prepares the state to be transferred.
ry(2 * arccos(0.6)) m;
// Begins the preparation of the Bell pair.
h a;
// Completes the pair.
cx a, b;
// From this moment Alice and Bob are far apart.
barrier m, a, b;
// Alice begins the measurement in the Bell basis.
cx m, a;
// Alice completes the change of basis.
h m;
// The first bit concerns the relative sign.
c[1] = measure m;
// The second bit concerns the parity.
c[0] = measure a;
// Bob receives the two bits, and if the second is 1 he flips his own qubit.
if (c[0] == 1) x b;
// If the first is 1 Bob changes the relative sign.
if (c[1] == 1) z b;
// The check applies the inverse of the preparation.
ry(-2 * arccos(0.6)) b;
// The outcome of the check is always 0.
r = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

The panel **Spheres** shows the arrow of `m` reappearing on `b` after the corrections, whatever outcome is drawn. The qubit `m` has remained in a basis state, since the measurement has destroyed the original, in agreement with the theorem that forbids copying.

## The function of the two bits {#due_bit}

Before receiving the communication Bob has one of the four states of (1) with equal probability, and their mixture is the completely random qubit, independent of $\ket{\psi}$. No measurement allows him to obtain anything from it, and the transfer is completed when the two bits arrive, which cannot travel faster than light. The protocol is therefore compatible with the theory of relativity, since entanglement, without a classical channel, transmits no information.

Dense coding and teleportation are reciprocal protocols.

| Protocol | Resources consumed | Result |
|---|---|---|
| dense coding | a Bell pair, one qubit sent | two bits transmitted |
| teleportation | a Bell pair, two bits sent | one qubit transmitted |

In quantum information theory the two rows of the table are inequalities between resources, and Wilde’s text makes them the foundation of a general theory of communication.

## The applications {#applicazioni}

If the teleported qubit is in its turn entangled with another, the bond is transferred together with the state, and two qubits that have never interacted turn out to be entangled. This operation, called entanglement swapping, is at the basis of **quantum repeaters**, which should extend the distribution of keys and of entanglement beyond the distance allowed by the attenuation of the fibres.

In computation protected from errors teleportation also makes it possible to apply difficult gates. An auxiliary state is prepared separately, it is checked and discarded when it is defective, and the effect of the gate is transferred to the data by means of a measurement and a correction. The T gates, necessary for universality, are realised in this way in most projects.

## The classical counterpart {#classico}

The classical analogue of teleportation is the Vernam cipher, in which Alice adds to her bit $m$ a bit $k$ of a pair of identical random bits and publicly communicates $m \oplus k$, and Bob reconstructs $m$ by adding his own $k$. In both cases a correlation prepared in advance is consumed, the public communication is random and without information on the datum, and the final correction depends on it. Formula (1) is, in this respect, the quantum version of the relation $m = (m \oplus k) \oplus k$, in which two bits of communication replace one, because the possible errors on a qubit are of two kinds, the flip and the change of sign. On this analogy is founded the encryption of quantum states, which requires two bits of key for each qubit.

## Exercise: Corrections without measurements {#rinviata}

Bob’s corrections can be commanded directly by Alice’s qubits, replacing the measurements with controlled gates. Complete the circuit so that `b` receives the state of `m`. Insert only the corrections on `b`, using `m` and `a` as controls. The check also covers input states other than the one shown.

```inizio
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
// The two corrections.

ry(-2 * arccos(0.6)) b;
r = measure b;
```
```soluzione confronta=uscita
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
// The value of a commands the flip, that of m the change of sign.
cx a, b;
cz m, b;
ry(-2 * arccos(0.6)) b;
r = measure b;
```
```sbagliata
qubit m;
qubit a;
qubit b;
bit r;
ry(2 * arccos(0.6)) m;
h a;
cx a, b;
cx m, a;
h m;
cx a, b;
ry(-2 * arccos(0.6)) b;
r = measure b;
```
```sbagliata
qubit m;
qubit a;
qubit b;
bit r;
r = measure b;
```
```regola dopo=5 bersaglio=b controlli="m a"
Keep the original circuit. The corrections on b must work for every input and each pair of values of m and a.
```
```suggerimento
The instruction `if (c[0] == 1) x b;`, executed after the measurement of `a`, is equivalent to a gate `cx` with control `a`.
```
