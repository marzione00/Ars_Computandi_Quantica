---
titolo: Algebra
obiettivo: Verify with three programs a composition of reflections, a Schmidt decomposition and an orthogonal subspace.
---
## Two reflections compose a rotation {#riflessioni}

The gates Z and H are reflections of the plane of real states, in the lines inclined at 0° and at 22.5°. Their composition is a rotation by twice the angle between the two lines, 45°, according to the calculation of lesson 5. When it is applied twice the state $\ket{0}$ rotates by 90° and becomes $\ket{1}$; after eight applications the vector would have completed a whole turn.

```esempio vista=amplitudes
// Applies twice the rotation composed of the reflections Z and H.

// The vector is initially on the first axis.
qubit q;
// Reflects in the first axis, on which the vector lies.
z q;
// Reflects in the line inclined at 22.5 degrees: the vector is now at 45 degrees.
h q;
// Reflects again in the first axis.
z q;
// Completes the second rotation, which takes the vector to 90 degrees.
h q;
```
```uscita
1 1
```

## A Schmidt decomposition {#schmidt}

A state of two qubits can always be written with two terms, by choosing for each qubit a suitable basis. The program starts from the state $\frac{\sqrt{3}}{2}\ket{00} + \frac{1}{2}\ket{11}$, which already has this form, makes it unrecognisable by rotating the two qubits by different angles, and restores it with the inverse rotations. The coefficients have not changed, since no unitary operation carried out separately on the two qubits can modify them.

```esempio vista=bonds
// Hides a Schmidt decomposition with two local rotations and finds it again.

// The first qubit of the pair.
qubit a;
// The second qubit.
qubit b;
// Gives the first qubit the amplitudes √3/2 and 1/2, which will be the Schmidt coefficients.
ry(pi/3) a;
// Extends the value to the second qubit: the state has two terms, 00 and 11.
cx a, b;
// Rotates the first qubit: in the ordinary basis other terms appear.
ry(0.7) a;
// Rotates the second qubit by a different angle.
ry(-1.1) b;
// Returns to the Schmidt basis of the first qubit.
ry(-0.7) a;
// Returns to that of the second.
ry(1.1) b;
```
```uscita
00 3/4
11 1/4
```

## A subspace and its orthogonal {#ortogonale}

The strings 000 and 110 form a subspace of the space of three bits. When their uniform superposition is prepared and an H gate is applied to each qubit, one obtains that of the strings orthogonal to both, which have their first two digits equal. The product of the numbers of elements of the two subspaces is $2 \cdot 4 = 2^3$, as the theorem of lesson 12 states. Simon’s algorithm, in module 4, is founded on this transformation.

```esempio vista=results
// Transforms a subspace of strings into the orthogonal one.

// Three qubits represent the three digits, from left to right.
qubit[3] q;
// Takes the first digit into a superposition of 0 and 1.
h q[2];
// Makes the second digit equal to the first: the strings present are 000 and 110.
cx q[2], q[1];
// Applies an H gate to every digit, and passes to the orthogonal strings.
h q;
```
```uscita
000 1/4
001 1/4
110 1/4
111 1/4
```
