---
titolo: The qubit and the Bloch sphere
obiettivo: Describe the state of a qubit by its amplitudes and represent it as a point of a sphere.
simbolo: sfera
slide: 169
fonti: F. Bloch, Nuclear Induction, 1946 | R. P. Feynman, F. L. Vernon, R. W. Hellwarth, Geometrical Representation of the Schrödinger Equation for Solving Maser Problems, 1957 | A. S. Holevo, Bounds for the Quantity of Information Transmitted by a Quantum Communication Channel, 1973 | B. Schumacher, Quantum Coding, 1995 | Mermin, §§1.5, 1.8 | Haroche, Raimond, §§2.1, 3.3
---
The previous lesson dealt with two paths; the description obtained applies without changes to any physical system that has two distinguishable states, such as the two polarisations of a photon, the two orientations of the spin of an electron or two energy levels of an atom. The observation that such systems are the natural unit of quantum information, as the bit is of classical information, became established in the nineteen-nineties, and the term **qubit**, born in a conversation between Benjamin Schumacher and William Wootters, established itself with the article that Schumacher submitted in 1993 and published in 1995, in which the analogue of Shannon’s first theorem is proved for quantum states.

## The amplitudes {#ampiezze}

The state of a qubit is a combination

$$\ket{\psi} = \alpha\ket{0} + \beta\ket{1}, \quad |\alpha|^2 + |\beta|^2 = 1,$$

in which $\alpha$ and $\beta$ are complex numbers. A reading returns 0 with probability $|\alpha|^2$ and 1 with probability $|\beta|^2$, according to Born’s rule, and the normalisation condition expresses the certainty that one of the two outcomes is obtained. After the reading the qubit is in the state corresponding to the result, so that an immediate second reading confirms it. The operation is irreversible: from a single outcome it is impossible to go back to the amplitudes, which can only be estimated by preparing the same state many times.

The following program prepares the state with amplitudes 3/5 and 4/5 by means of the RY gate, which rotates the state $\ket{0}$ into $\cos(\theta/2)\ket{0} + \sin(\theta/2)\ket{1}$.

```esempio vista=amplitudes
// Prepares a qubit with amplitudes 3/5 and 4/5 and reads it.

// The qubit is initially in the state 0.
qubit q;
// The bit stores the outcome.
bit c;
// The angle is chosen so that the cosine of its half is 3/5.
ry(2 * arccos(0.6)) q;
// The outcome is 0 with probability 9/25 and 1 with probability 16/25.
c = measure q;
```
```uscita
0 9/25
1 16/25
```

## The Bloch sphere {#sfera}

Formula (1) contains four real numbers, but two of them are superfluous. Normalisation eliminates one of them; the other is eliminated by observing that two states differing by a common factor $e^{i\gamma}$ give the same probabilities in any measurement, since the factor disappears in the squared modulus, and that $\alpha$ can therefore be chosen real and non-negative. The state is thus determined by two angles:

$$\ket{\psi} = \cos\frac{\theta}{2}\ket{0} + e^{i\varphi}\sin\frac{\theta}{2}\ket{1}, \quad 0 \leq \theta \leq \pi, \quad 0 \leq \varphi < 2\pi.$$

They identify a point on a sphere of unit radius, with $\theta$ measured from the upper pole and $\varphi$ around the vertical axis. The representation derives from the work in which Felix Bloch described, in 1946, the motion of nuclear magnetic moments in an external field, and was extended in 1957 to every system with two levels by Richard Feynman, Frank Vernon and Robert Hellwarth. The poles correspond to $\ket{0}$ and $\ket{1}$, and the probabilities of the reading depend only on the height $z = \cos\theta$:

$$P(0) = \cos^2\frac{\theta}{2} = \frac{1 + z}{2}, \quad P(1) = \frac{1 - z}{2}.$$

The angles in (2) are halved with respect to those of the sphere, and two diametrically opposite points therefore represent orthogonal states, that is, states that a suitable measurement distinguishes with certainty. Every gate on a single qubit corresponds to a rotation of the sphere around an axis: the X gate makes half a turn around the $x$ axis, the gates S and Z rotate by 90° and by 180° around the vertical axis, the H gate by 180° around the bisector of the $x$ and $z$ axes.

```figura nome=sfera
The state of a qubit on the Bloch sphere during the sequence of gates H, S, S, H. The trace shows the rotation made by each of them.
```

## States with the same probabilities {#equatore}

All the points of the equator give 0 and 1 with probability 1/2, and a direct measurement is unable to distinguish them. The two states $\ket{+} = (\ket{0} + \ket{1})/\sqrt{2}$ and $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$ occupy opposite points on the equator. The H gate takes the first to the north pole and the second to the south pole. A measurement can then distinguish them with certainty. Indeed,

$$H\ket{+} = \ket{0}, \quad H\ket{-} = \ket{1}.$$

```esempio vista=spheres
// Distinguishes with certainty two states that give the same probabilities.

// The first qubit will be prepared in the state plus.
qubit a;
// The second qubit will be prepared in the state minus.
qubit b;
// The bit c[1] receives the outcome of a, the bit c[0] that of b.
bit[2] c;
// Takes the first qubit to the state plus.
h a;
// Takes the second qubit to the same state.
h b;
// Changes the sign of the amplitude of 1 in the second qubit: a direct reading would not reveal the difference.
z b;
// Rotates the first qubit from the equator to the upper pole.
h a;
// The same rotation takes the second qubit to the lower pole.
h b;
// Reads the first qubit, which is always 0.
c[1] = measure a;
// Reads the second qubit, which is always 1.
c[0] = measure b;
```
```uscita
01 1
```

The information that can be obtained from a qubit therefore depends on the measurement chosen, and a rotation that precedes the reading amounts to choosing another measurement. Module 2 will give this observation its general form, by means of the notion of observable.

## The classical counterpart {#classico}

The classical analogue of (1) is a random bit, described by the probabilities $p$ and $1 - p$. Its set of states is a segment, whose ends are the two certain values; the segment is found again in the sphere as the vertical diameter, and every inner point of the sphere represents a qubit of which one has incomplete knowledge. The space of the certain states, which for the bit reduces to two points, is a continuous surface for the qubit.

Continuity might suggest that a qubit contains an unlimited amount of information, since the angle $\varphi$ has infinitely many digits. A theorem proved by Alexander Holevo in 1973 excludes it: the information that any measurement can extract from $n$ qubits, prepared in states chosen by the sender, is at most $n$ bits. The amplitudes determine the computation and remain largely inaccessible to readout; the design of quantum algorithms therefore consists above all in arranging them so that the few bits that can be obtained contain the answer sought.

## Exercise: A point of the equator {#equatore_i}

Prepare the state $(\ket{0} + i\ket{1})/\sqrt{2}$, denoted by +i in the figure.

```inizio
qubit q;
// The gates that prepare the state.

```
```soluzione confronta=stato
qubit q;
// Takes the state to the equator, at the point plus.
h q;
// Adds a phase of 90 degrees to the term 1.
s q;
```
```sbagliata
qubit q;
h q;
```
```suggerimento
The gate `h` leads from $\ket{0}$ to the point $\ket{+}$, which belongs to the equator.
```
```suggerimento
From the point $\ket{+}$ to the one sought the distance is a quarter of a turn around the vertical axis.
```
