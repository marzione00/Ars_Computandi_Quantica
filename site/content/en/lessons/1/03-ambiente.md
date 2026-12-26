---
titolo: When the environment takes note
obiettivo: Understand why a recorded path no longer interferes.
simbolo: ambiente
slide: 281
fonti: Haroche, Raimond, §§2.5, 4.1
---
Interference requires the two paths to remain indistinguishable. It is enough for another system to keep a trace of the one that was followed, and the fringes disappear, even if nobody reads the trace.

Let us add to the apparatus of the first lesson a second qubit, `e`, which plays the part of the environment. The gate `cx` flips it when the particle follows path 1.

```esempio vista=amplitudes
// A particle and an environment that records its path.

// The particle.
qubit q;
// The environment, reduced to a single qubit.
qubit e;
// The bit for the exit of the particle.
bit c;
// The particle follows both paths.
h q;
// The environment takes note: it becomes 1 if the path is 1.
cx q, e;
// An attempt to rejoin the two paths.
h q;
// Reads the exit: the interference has disappeared.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

Without the `cx` the outcome would always be 0. With the environment the contributions of the two paths belong to different states, $\ket{q\,e}$ with $e = 0$ and with $e = 1$. Amplitudes of different states are not added together, and the cancellation no longer takes place.

## An imperfect trace {#traccia}

A real environment tells the paths apart only partially. If it takes its qubit to two states that form an angle, what counts is their overlap: a number between 0 and 1 that multiplies the contrast of the fringes.

```esempio vista=spheres
// The environment records the path only in part.

// The particle.
qubit q;
// The environment.
qubit e;
// The bit for the exit.
bit c;
// Splits the two paths.
h q;
// If the path is 1, e turns by 90 degrees: its two states still overlap by 1/√2.
cry(pi/2) q, e;
// Rejoins the two paths.
h q;
// Reads the exit: a part of the interference is left.
c = measure q;
```
```uscita
0 0.853553
1 0.146447
```

In the **Spheres** tab the arrow of `q` becomes shorter: taken by itself, the qubit no longer has a pure state. The same information can be read in **Bonds**, where the entropy of `q` has grown. The two qubits together keep everything; what `q` lacks is found in the correlation with `e`.

This process is called **decoherence**. In a device the environment is made of photons, vibrations, electric fields: many qubits that nobody controls. Protecting a computation means finishing it before they take note of it, or correcting the errors they produce, as module 7 will show.

```esperimento nome=fenditure
```

## Exercise: Erasing the trace {#cancellare}

If the record is undone before the last H, the interference returns. Add a gate so that the outcome is always 0.

```inizio
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// Add a gate here.
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// The same gate, a second time, brings e back to 0.
cx q, e;
h q;
c = measure q;
```
```sbagliata
qubit q;
qubit e;
bit c;
h q;
cx q, e;
x e;
h q;
c = measure q;
```
```regola richiede="cx\s+q\s*,\s*e"
The gate that records the path must stay in its place.
```
```suggerimento
Which gate, applied twice, is the same as doing nothing?
```
