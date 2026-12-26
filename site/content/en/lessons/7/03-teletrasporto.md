---
titolo: Teleportation
obiettivo: Transfer an unknown state with a Bell pair and two bits.
simbolo: teletrasporto
fonti: Mermin, §6.5 | Wilde, §6.2
---
Alice has a qubit in a state she does not know and wants to deliver it to Bob. Measuring it would spoil it, copying it is impossible: a gate that duplicated every state would not be linear. With a shared Bell pair and two classical bits the state can instead pass to Bob's qubit.

Alice performs on her qubit `m` and on her half of the pair, `a`, the same joint reading that Bob uses in superdense coding. The two outcomes are random and say nothing about the state. They do say, however, which correction Bob must make.

```esempio vista=spheres
// Teleportation of the state 3/5 |0⟩ + 4/5 |1⟩.

// The qubit that carries the state.
qubit m;
// The half of the pair that stays with Alice.
qubit a;
// Bob’s half.
qubit b;
// The two bits that Alice communicates.
bit[2] c;
// The bit of the final check.
bit r;
// The state to be transferred.
ry(2 * arccos(0.6)) m;
// The shared pair: a superposition on a…
h a;
// …and the bond with b.
cx a, b;
// From here on Alice and Bob are far apart.
barrier m, a, b;
// Alice compares m with her half of the pair.
cx m, a;
// Takes the Bell basis to that of the reading.
h m;
// The first bit: it concerns the sign.
c[1] = measure m;
// The second bit: it concerns the value.
c[0] = measure a;
// Bob receives the two bits and corrects the value.
if (c[0] == 1) x b;
// He corrects the sign.
if (c[1] == 1) z b;
// Check: it undoes the preparation on b.
ry(-2 * arccos(0.6)) b;
// The outcome must always be 0.
r = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

The last digit is the check and is always 0. Following the program in the **Spheres** tab, one sees the arrow of `m` reappear on `b` after the corrections, whatever outcome is drawn. At the end `m` is in a basis state: the original no longer exists, and no copy has been made.

## Why the telephone is needed {#due_bit}

Before receiving the two bits, Bob has a mixed state, the same for any starting state. The transfer is completed only when the classical message arrives, and it travels at most at the speed of light.

Superdense coding and teleportation are the same circuit travelled in the two directions. The first uses a pair and one qubit sent to transfer two bits; the second a pair and two bits sent to transfer one qubit.

By teleporting half of an entangled pair the bond is transferred too: two qubits that have never met become entangled. Quantum repeaters are based on this idea.

## Exercise: Correcting without measuring {#rinviata}

The corrections can depend directly on Alice's qubits, with controlled gates in place of the measurements. Complete the circuit: `b` must receive the state of `m`.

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
// The two corrections, without measurements.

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
// The bit of a drives the X, that of m the Z.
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
```suggerimento
`if (c[0] == 1) x b;` after the measurement of `a` is equivalent to a gate with control `a`.
```
