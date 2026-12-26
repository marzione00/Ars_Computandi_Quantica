---
titolo: What a qubit contains
obiettivo: Read the amplitudes of a qubit and place it on the Bloch sphere.
simbolo: sfera
slide: 169
fonti: Mermin, §§1.5, 1.8 | Haroche, Raimond, §3.3
---
A bit is in one of two states. A **qubit** has two distinguishable states, written $\ket{0}$ and $\ket{1}$, and can be in any combination of them

$$\ket{\psi} = \alpha\ket{0} + \beta\ket{1}.$$

The complex numbers $\alpha$ and $\beta$ are the amplitudes. Reading gives 0 with probability $|\alpha|^2$ and 1 with probability $|\beta|^2$, so the sum of the two squares is 1. After the reading the qubit is in the state that corresponds to the outcome: a second reading repeats the first.

```esempio vista=amplitudes
// Prepares a qubit with amplitudes 3/5 and 4/5.

// The qubit, which starts from 0.
qubit q;
// The bit for the outcome.
bit c;
// The rotation by an angle t produces the amplitudes cos(t/2) and sin(t/2).
ry(2 * arccos(0.6)) q;
// Reads: 0 with probability 9/25, 1 with probability 16/25.
c = measure q;
```
```uscita
0 9/25
1 16/25
```

## The Bloch sphere {#sfera}

The two amplitudes contain four real numbers. The sum of the squares fixes one of them; a phase common to both has no observable effect and removes another. Two angles are left, that is, a point on a sphere.

The upper pole is $\ket{0}$, the lower one $\ket{1}$. The height of the point decides the probabilities of the reading; the position around the vertical axis is the relative phase of the two amplitudes. All the points of the equator give 0 and 1 with probability 1/2, and yet they are different states.

```esempio vista=spheres
// Two states with the same probabilities, made distinguishable.

// The qubit that will hold the sum of the two alternatives.
qubit a;
// The qubit that will hold their difference.
qubit b;
// Two bits: c[1] for a, c[0] for b.
bit[2] c;
// a: the sum of the two alternatives.
h a;
// b starts from the same sum.
h b;
// The term 1 of b takes a minus sign. Up to here a reading would give 0 or 1 at random for both.
z b;
// Another H takes a from the equator of the sphere to the pole 0.
h a;
// The same gate takes b to the pole 1.
h b;
// Reads a: the outcome is always 0.
c[1] = measure a;
// Reads b: the outcome is always 1.
c[0] = measure b;
```
```uscita
01 1
```

In the **Spheres** tab the two arrows point in opposite directions on the equator. A direct reading would not tell them apart; after a rotation they are read with certainty as 0 and 1. What can be known about a qubit therefore also depends on the question it is asked.

## Exercise: A point of the equator {#equatore}

Prepare the state $(\ket{0} + i\ket{1})/\sqrt{2}$, the point marked +i on the sphere.

```inizio
qubit q;
// Write the gates here.
```
```soluzione confronta=stato
qubit q;
// First the sum, then a phase of 90 degrees on 1.
h q;
s q;
```
```sbagliata
qubit q;
h q;
```
```suggerimento
The gate `h` takes $\ket{0}$ to the point +, which is also on the equator.
```
```suggerimento
From + to +i the distance is a quarter turn about the vertical axis: the gate `s` turns the phase by 90 degrees.
```
