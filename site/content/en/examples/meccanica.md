---
titolo: Mechanics
obiettivo: Follow with three programs free motion on a grid, the effect of repeated observations and the sign of a spin after a turn.
---
## Free motion on four positions {#griglia}

A particle occupies the first of four positions arranged in a circle, represented by two qubits. To make it evolve in the absence of forces one passes to the basis of momenta with a Fourier transform, multiplies every component by a phase proportional to the square of the momentum and returns to the positions, according to the method of lesson 4. The four momenta are 0, 1, −2 and −1, their squares 0, 1, 4 and 1. For a time that assigns to the square 1 a phase of a quarter of a turn the square 4 receives a whole turn, and the particle is with equal probability at the starting point and at the opposite one.

```esempio vista=interference
// Makes a free particle evolve on four positions arranged in a circle.

// The two digits denote the position, from 0 to 3; the particle starts from 0.
qubit[2] r;
// Passes to the basis of momenta: from a single position all are equally probable.
h r;
// Assigns the phase to the odd momenta, whose square is 1; the others receive none.
sdg r[0];
// Begins the return to the positions with the exchange of the digits.
swap r[1], r[0];
// Processes the digit of value 1.
h r[0];
// Adds the phase that connects the two digits.
cp(-pi/2) r[1], r[0];
// Processes the digit of value 2.
h r[1];
```
```uscita
00 1/2
10 1/2
```

## Observing three times {#osservare}

A signal takes a qubit from 0 to 1 with a rotation of half a turn. If the rotation is interrupted by three readings at equal intervals, each still finds 0 with probability $\cos^2 30°$, that is 3/4, and the probability that all give 0 is 27/64, about 0.42, while without the intermediate readings it would be zero. It is the Zeno effect of lesson 9, with $n = 3$.

```esempio vista=results
// Interrupts with three readings a rotation that would take the qubit from 0 to 1.

// The qubit starts from 0.
qubit q;
// The three bits keep the outcomes, from left to right in the order of the readings.
bit[3] c;
// Carries out the first third of the rotation.
ry(pi/3) q;
// Reads the qubit, and brings its state back to 0 or to 1.
c[2] = measure q;
// Carries out the second third.
ry(pi/3) q;
// Reads a second time.
c[1] = measure q;
// Carries out the last third.
ry(pi/3) q;
// Reads the final outcome.
c[0] = measure q;
```
```uscita
000 27/64
001 9/64
010 3/64
011 9/64
100 3/64
101 1/64
110 3/64
111 9/64
```

## A spin after a turn {#giro}

A rotation by 360 degrees multiplies by −1 the state of a spin. The sign is unobservable as long as it concerns the entire state, and it is revealed by making the rotation take place in only one of the two paths of an interferometer, here represented by another qubit. Without rotation the exit would be 0 with certainty; after a turn it is 1, and the beam of the experiment of lesson 10 is extinguished. Replacing `2 * pi` with `4 * pi` in the program one returns to 0.

```esempio vista=interference
// Reveals with an interferometer the sign acquired by a spin after a complete turn.

// The qubit represents the path of the neutron.
qubit c;
// The qubit represents its spin.
qubit spin;
// The bit keeps the exit.
bit m;
// Divides the beam into the two paths.
h c;
// Makes the spin complete a whole turn, only along the second path.
ctrl @ rz(2 * pi) c, spin;
// Brings the two paths together.
h c;
// Reads the exit, which without rotation would be 0.
m = measure c;
```
```uscita
1 1
```
