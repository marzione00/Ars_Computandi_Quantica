---
titolo: The physical realisation of qubits
obiettivo: Recognise the requirements of a quantum computer and the way in which present devices meet them.
simbolo: criostato
fonti: J. I. Cirac, P. Zoller, Quantum Computations with Cold Trapped Ions, 1995 | Y. Nakamura, Yu. A. Pashkin, J. S. Tsai, Coherent Control of Macroscopic Quantum States in a Single-Cooper-Pair Box, 1999 | D. P. DiVincenzo, The Physical Implementation of Quantum Computation, 2000 | Haroche, Raimond, §§3.3, 8.4, 8.6
---
The theory of quantum computing disregards the physical system that hosts its states, as that of classical computing disregards transistors. The passage from the theory to the device nevertheless meets a difficulty unknown to digital electronics, because it requires systems so isolated as to preserve the amplitudes and, at the same time, so accessible that they can be manipulated and read. The available technologies differ in the compromise that they strike between these two needs.

## The requirements {#requisiti}

The first concrete proposals date from 1995, when Ignacio Cirac and Peter Zoller described a computer made of ions suspended in a trap and driven by laser pulses; a logic gate between two qubits was realised in the same year, with a single ion, by the group of David Wineland. In 2000 David DiVincenzo collected in five criteria the conditions that a device must satisfy:

1. an extensible system, made of well characterised qubits;
2. the possibility of taking the qubits to a known initial state, such as $\ket{0 \ldots 0}$;
3. coherence times much longer than the duration of a gate;
4. a universal set of gates;
5. a measurement that refers to each qubit.

The third criterion is expressed by means of two characteristic times: $T_1$, in which the qubit loses energy and passes from $\ket{1}$ to $\ket{0}$, and $T_2$, in which the relative phase is lost. If a gate lasts $\tau$, the number of operations that can be performed before the state is compromised is of the order of $T_2/\tau$, and it is this ratio, rather than the value of the single times, that measures the quality of a technology.

## Driving a qubit {#rabi}

The method by which gates are realised is common to almost all devices, and comes from the magnetic resonance that Isidor Rabi developed in the nineteen-thirties. Two energy levels separated by $\Delta E$ are illuminated with radiation of frequency $\nu = \Delta E / h$. As long as the radiation acts, the state rotates on the Bloch sphere around a horizontal axis with an angular velocity $\Omega$ proportional to the strength of the field, and the probability of finding the system in the upper level, starting from the lower one, oscillates according to the law

$$P(1) = \sin^2\frac{\Omega t}{2}.$$

The duration of the pulse determines the gate: for $\Omega t = \pi$ one obtains the complete inversion of the qubit, equivalent to the X gate, and for $\Omega t = \pi/2$ a superposition with amplitudes of equal modulus. The phase of the radiation establishes the direction of the axis of rotation, and the composition of different pulses produces any gate on one qubit.

How much precision is required can be assessed with the following program, which represents an inversion pulse that is too long by 5% and shows that the qubit remains in its initial state with probability $\cos^2(1.05\,\pi/2) \approx 0.006$. Errors of this size, repeated over thousands of gates, would make the result useless, and they motivate the correcting codes of module 7.

```esempio vista=spheres
// Applies an inversion pulse that is 5 per cent too long.

// The qubit is in the lower level.
qubit q;
// The bit stores the outcome.
bit c;
// The pulse rotates the state around the x axis by an angle greater than 180 degrees.
rx(1.05 * pi) q;
// The outcome 0 reveals the error of the pulse.
c = measure q;
```
```uscita
0 0.006156
1 0.993844
```

## Superconducting circuits {#superconduttori}

In a superconducting metal the current flows without resistance, and a circuit made of a capacitor and an inductor has discrete energy levels, like an atom. The levels of a linear circuit are however equally spaced, and the radiation that promotes the first to the second would also promote the second to the third. The effect predicted in 1962 by Brian Josephson, the passage of pairs of electrons through a thin insulating layer, provides the nonlinear element that makes the distances between the levels different and allows two of them to be isolated. In the nineteen-eighties John Clarke, Michel Devoret and John Martinis demonstrated that a circuit visible to the naked eye follows the quantum laws under these conditions, a result rewarded with the Nobel prize in 2025, and in 1999 Yasunobu Nakamura and his collaborators observed the oscillations (1) in a device of this kind.

The working frequency, about 5 gigahertz, requires very low temperatures, since at room temperature thermal radiation would continually produce transitions between the two levels. The mean number of thermal photons at the frequency $\nu$, according to Planck’s law, is

$$\bar{n} = \frac{1}{e^{h\nu / kT} - 1},$$

and falls below one millionth at 15 millikelvin, which is why the processor is placed on the coldest stage of a dilution refrigerator.

```figura nome=criostato
The plates of a dilution refrigerator. The temperatures are indicative, and vary from one apparatus to another.
```

## Other realisations {#altre}

| Technology | The two states | Drive | Strength | Main difficulty |
|---|---|---|---|---|
| Superconducting circuits | levels of a circuit with Josephson junctions | microwave pulses | very fast gates, tens of nanoseconds | short coherence, cooling, wiring |
| Trapped ions | internal levels of an ion | laser or microwaves | long coherence, qubits identical to one another | slow gates, large traps |
| Neutral atoms | internal levels of an atom held by light | laser | many qubits in variable arrangements | loss of atoms, speed of the reading |
| Photons | polarisation or path | optical elements | transmission over a distance | weak interaction between photons, losses |
| Spins in semiconductors | orientation of the spin of an electron | electric and magnetic fields | small size | uniformity of the devices |

The variety of the solutions indicates that no technology has so far prevailed, and the circuit model adopted in this course is common to all of them, although each has its own set of elementary gates into which the program must be translated.

## The classical counterpart {#classico}

A bit of an electronic computer is represented by a macroscopic quantity, the charge or the voltage of a node, to which a large number of electrons contribute. Every gate receives an imperfect signal at its input and returns a restored one, bringing it back to the nearest nominal value, and errors do not accumulate. John von Neumann, in the lectures he gave in 1952, also proved that a reliable computation can be obtained from components that fail with a sufficiently small probability, by replicating the signals and deciding by majority.

Neither remedy carries over directly to qubits, because restoration requires knowledge of the signal, and reading a qubit destroys its superposition, while replication is forbidden by the theorem that will be proved in module 7, according to which an unknown quantum state cannot be copied. The discovery, made between 1995 and 1997, that error correction is nevertheless possible for quantum states too, provided that the error probability of each gate is below a threshold, has turned the construction of a quantum computer into a problem of engineering.

## Exercise: A partial pulse {#impulso}

Determine the angle of the pulse that takes the qubit to the upper level with probability 1/4.

```inizio
qubit q;
bit c;
// The angle of the pulse.
rx(pi) q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
// By (1) the sine of half the angle must be 1/2: the angle is 60 degrees.
rx(pi/3) q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
rx(pi/4) q;
c = measure q;
```
```suggerimento
In (1) the product $\Omega t$ is the angle of the rotation, and it must be $\sin^2(\Omega t / 2) = 1/4$.
```
