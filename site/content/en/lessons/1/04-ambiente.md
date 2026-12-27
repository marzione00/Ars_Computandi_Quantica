---
titolo: The environment and decoherence
obiettivo: Compute the loss of interference produced by a system that records the path.
simbolo: ambiente
slide: 281
fonti: H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | W. H. Zurek, Environment-Induced Superselection Rules, 1982 | M. Brune and others, Observing the Progressive Decoherence of the “Meter” in a Quantum Measurement, 1996 | Haroche, Raimond, §§2.5, 4.1, 7.5
---
The quantum laws apply to every physical system, and yet everyday experience offers no examples of bodies in superposition. For some decades the question was considered mainly philosophical, and was entrusted to the idea that the classical description of measuring instruments was a presupposition of the theory. In 1970 Heinz-Dieter Zeh drew attention to a neglected fact: a macroscopic system is never isolated, and the interaction with what surrounds it changes its observable behaviour. The quantitative analysis, developed by Wojciech Zurek from 1981 onwards, took the name of theory of **decoherence**, and in 1996 the group of Serge Haroche observed its gradual course in an electromagnetic field made of a few photons.

For quantum computing decoherence has an immediate practical importance, since it is the main cause of error in the devices.

## An environment of a single qubit {#registro}

Consider the interferometer of the first lesson and add a second qubit, `e`, which represents the environment and is flipped when the particle follows path 1. The CNOT gate, written `cx`, realises this recording, and transforms the state as follows:

$$\frac{\ket{0} + \ket{1}}{\sqrt{2}}\ket{0} \mapsto \frac{\ket{0}\ket{0} + \ket{1}\ket{1}}{\sqrt{2}}.$$

When the H gate is applied to the particle, the contributions to exit 0 coming from the two paths are $\ket{0}\ket{0}/2$ and $\ket{0}\ket{1}/2$. They refer to different states of the whole system, their amplitudes remain separate, and the probabilities add up as in the classical case: $1/4 + 1/4 = 1/2$.

```esempio vista=amplitudes
// Adds to an interferometer an environment that records the path.

// The qubit represents the particle.
qubit q;
// The second qubit represents the environment.
qubit e;
// The bit stores the exit of the particle.
bit c;
// The first splitter gives the same amplitude to the two paths.
h q;
// The environment records the path: it passes to 1 when the particle follows the second one.
cx q, e;
// The second splitter brings the paths together.
h q;
// The two exits are equally probable; without the recording the outcome would always be 0.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

The interference disappears although the environment is never read: to eliminate it, it is sufficient that the information about the path exists in another system, whatever use is made of it.

## The overlap of the states of the environment {#traccia}

In general the record is partial. If the environment passes into the state $\ket{e_0}$ when the particle follows path 0 and into $\ket{e_1}$ when it follows path 1, without the two states being necessarily orthogonal, the state before the last H gate is

$$\frac{\ket{0}\ket{e_0} + \ket{1}\ket{e_1}}{\sqrt{2}},$$

and exit 0 corresponds to the vector $(\ket{e_0} + \ket{e_1})/2$, whose squared norm gives

$$P(0) = \frac{1 + \mathrm{Re}\braket{e_0}{e_1}}{2}.$$

The inner product $\braket{e_0}{e_1}$ equals 1 when the state of the environment is the same for the two paths and 0 when it allows them to be distinguished with certainty. Its modulus is the **contrast** of the fringes, and it measures the part of the interference that remains observable. In the following program the environment rotates by 90° on the Bloch sphere, and the contrast is reduced to $\cos 45° \approx 0.707$.

```esempio vista=spheres
// The environment records the path partially.

// The qubit represents the particle.
qubit q;
// The second qubit represents the environment.
qubit e;
// The bit stores the exit.
bit c;
// The first splitter gives the same amplitude to the two paths.
h q;
// The environment rotates by 90 degrees only if the particle follows path 1.
cry(pi/2) q, e;
// The second splitter brings the paths together.
h q;
// The probability of 0 is that of formula (3) with inner product 0.707.
c = measure q;
```
```uscita
0 0.853553
1 0.146447
```

In the tab **Spheres** the arrow of the particle becomes shorter after the interaction. A point inside the sphere represents a qubit that, considered separately, has no state of its own of the form $\alpha\ket{0} + \beta\ket{1}$; the state belongs to the pair, and the tab **Bonds** measures its entropy.

## Many particles {#molte}

A real environment comprises photons, vibrations of the material and fluctuating electric fields, and their effects compound: if each of $N$ particles records the path independently, their states multiply and the inner products with them:

$$v = \prod_{k=1}^{N} |\braket{e_0^{(k)}}{e_1^{(k)}}|.$$

Even when every factor is close to 1 the product decreases exponentially. If the meetings occur at a constant rate, the contrast follows the law $v(t) = e^{-t/T_2}$, where $T_2$ is the coherence time introduced in the previous lesson.

```figura nome=ambiente
A qubit that meets eight particles one after the other, each with overlap 0.75 between its own states. The column represents the contrast that is left.
```

From (4) one understands why macroscopic superpositions are unobservable: a grain of dust is struck at every instant by an enormous number of molecules and photons, and two distinct positions of it are recorded in a very short time. It must be pointed out that decoherence makes the interference between the alternatives unobservable, and leaves open the question of which of them occurs in the single case, on which the interpretations of the theory diverge.

## The classical counterpart {#classico}

Classical noise flips a bit with a certain probability, and acts on one of the basis states. The decoherence described in this lesson leaves the probabilities of 0 and 1 unchanged, and destroys only their phase relation: a qubit that has undergone it completely behaves like a random bit, and a quantum computer whose qubits lose their coherence at every step is reduced to a probabilistic machine. The difference between the two models of computation, which in the theory of complexity separates the class BQP from the class BPP, therefore depends, on the physical level, on the preservation of coherence.

Classical noise and decoherence also differ with regard to reversibility. The interaction (1) is a unitary transformation, which in principle can be inverted by returning the environment to its initial state, as the following exercise shows. In practice this is possible when the environment is made of a few qubits under control, and it is what is done at the end of a computation to free the auxiliary qubits, as module 3 will show.

## Exercise: Erasing the trace {#cancellare}

Add a gate that undoes the recording before the last H gate, so that the outcome is always 0.

```inizio
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// The gate that erases the trace.

h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
qubit e;
bit c;
h q;
cx q, e;
// The same gate, applied a second time, brings the environment back to 0.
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
What is needed is the inverse of the `cx` gate.
```
