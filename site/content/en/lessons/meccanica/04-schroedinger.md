---
titolo: Schrödinger’s equation
obiettivo: Formulate the equation of the wave of a particle, prove that it conserves probability and derive from it the laws of motion of the mean values.
simbolo: campo
fonti: E. Schrödinger, Quantisierung als Eigenwertproblem, Vierte Mitteilung, 1926 | M. Born, Quantenmechanik der Stoßvorgänge, 1926 | E. Madelung, Quantentheorie in hydrodynamischer Form, 1927 | P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik, 1927 | L. Mandelstam, I. Tamm, The Uncertainty Relation between Energy and Time in Non-relativistic Quantum Mechanics, 1945 | J. Crank, P. Nicolson, A Practical Method for Numerical Evaluation of Solutions of Partial Differential Equations of the Heat-Conduction Type, 1947 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | A. Goldberg, H. M. Schey, J. L. Schwartz, Computer-Generated Motion Pictures of One-Dimensional Quantum-Mechanical Transmission and Reflection Phenomena, 1967 | F. Bloch, Heisenberg and the Early Days of Quantum Mechanics, 1976 | C. Zalka, Simulating Quantum Systems on a Quantum Computer, 1998 | N. Margolus, L. B. Levitin, The Maximum Speed of Dynamical Evolution, 1998 | Halliday, Resnick, Walker, §§38.5, 38.6 | Haroche, Raimond, §2.1
---
Felix Bloch, who in 1925 was a student in Zurich, recounted fifty years later how Erwin Schrödinger had expounded Louis de Broglie’s thesis in a seminar, and how Peter Debye had observed that to treat a wave seriously one needs an equation. A few weeks later Schrödinger announced that he had found it. Although the recollection is late, and not every word of it can be guaranteed, it indicates exactly what was missing: de Broglie’s relations assign to a free particle a wavelength and a frequency, but do not make it possible to establish what happens when the particle is subject to a force.

The equation that includes time appeared in the fourth communication, completed in June 1926. Schrödinger arrived at it by degrees, starting from a real equation of the fourth order in the coordinates, and finally adopted a simpler form, which however requires the imaginary unit. This lesson follows a shorter way, states its hypotheses and deduces its general consequences, before any particular solution.

## The construction {#costruzione}

A wave that describes a free particle with momentum $p$ and energy $E$ has, according to the relations $p = \hbar k$ and $E = \hbar\omega$, the form

$$\psi(x, t) = e^{i(px - Et)/\hbar}.$$

To differentiate it with respect to time is equivalent to multiplying it by $-iE/\hbar$, and to differentiate it twice with respect to position is equivalent to multiplying it by $-p^2/\hbar^2$. The energy of a free particle is $p^2/2m$, and (1) therefore satisfies an equation in which neither $p$ nor $E$ appears:

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2}.$$

Being linear, (2) holds for every superposition of waves with different momenta. In the presence of a potential energy $V(x)$ one adds the corresponding term, according to the classical expression of the energy:

$$i\hbar\,\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\,\frac{\partial^2\psi}{\partial x^2} + V(x)\,\psi.$$

The passage from (2) to (3) is a hypothesis, made plausible by the fact that where $V$ is constant (3) admits waves with $p = \sqrt{2m(E - V)}$, as the analogy with optics of the preceding lesson requires. The equation is not proved starting from classical mechanics, than which it is more general, and its justification consists in the agreement with experiments.

Unlike the equation of waves on a string, it is of the first order in time, and consequently the function $\psi$ at the initial instant alone determines everything that follows: it is the state, in the sense defined at the beginning of this book. On this also depends the presence of the imaginary unit, since with a real coefficient (2) would be the equation that describes the diffusion of heat, whose solutions are damped, while with an imaginary coefficient they oscillate without attenuation.

```figura nome=elica
The wave function as a curve in space: the real part is vertical, the imaginary one horizontal. In amber the probability density.
```

## The general form {#generale}

The right-hand side of (3) is obtained from Hamilton’s function $p^2/2m + V(x)$ by replacing the momentum with the operator $P = -i\hbar\,d/dx$ of lesson 6 of Algebra. Denoting by $H$ the resulting operator one has

$$i\hbar\,\frac{d}{dt}\ket{\psi} = H\ket{\psi},$$

and in this form the equation holds for any system, with any number of particles or with a finite set of states. Only the Hermitian operator $H$ changes, which specifies the system as Hamilton’s function specified it in the classical theory.

The simplest case is a particle that can be in two positions only, separated by a barrier that can be crossed. If the two have the same energy, chosen as zero, and if $-J$ is the matrix element that connects them, (4) is the system

$$i\hbar\,\frac{d\psi_0}{dt} = -J\psi_1, \quad i\hbar\,\frac{d\psi_1}{dt} = -J\psi_0.$$

Adding and subtracting the two equations one finds that $\psi_0 + \psi_1$ and $\psi_0 - \psi_1$ evolve separately, with factors $e^{iJt/\hbar}$ and $e^{-iJt/\hbar}$. If at the beginning the particle is in position 0 one obtains

$$\psi_0(t) = \cos\frac{Jt}{\hbar}, \quad \psi_1(t) = i\,\sin\frac{Jt}{\hbar}.$$

The probability passes from one position to the other and returns, with regularity. The gate `rx` of the laboratory realises the same evolution on a qubit, with an angle equal to $-2Jt/\hbar$. The program stops when $Jt/\hbar$ is a sixth of $\pi$.

```esempio vista=spheres
// Follows for a fixed time a particle that can be in two positions.

// The state 0 denotes the first position, the state 1 the second.
qubit q;
// Applies the evolution for a time equal to a sixth of π, in units of ħ/J.
rx(-pi/3) q;
```
```uscita
0 3/4
1 1/4
```

## The conservation of probability {#probabilita}

The sum of the probabilities must remain equal to 1 for any state. From (4) and from its adjoint one derives

$$\frac{d}{dt}\braket{\psi}{\psi} = \frac{1}{i\hbar}\left(\bra{\psi}H\ket{\psi} - \bra{\psi}H^\dagger\ket{\psi}\right) = 0,$$

where the last equality requires that $H$ be Hermitian. The same hypothesis that makes the values of the energy real therefore guarantees conservation, and by the result obtained in lesson 3 of Algebra it implies that the evolution is unitary.

For a particle on a line a more precise statement holds, which concerns every region of space. Let $\rho = |\psi|^2$ be the probability density. Differentiating with respect to time and making use of (3), the terms with $V$ cancel, because $V$ is real, and the remaining ones are gathered into a derivative with respect to position:

$$\frac{\partial\rho}{\partial t} + \frac{\partial j}{\partial x} = 0, \quad j = \frac{\hbar}{m}\,\text{Im}\left(\psi^*\,\frac{\partial\psi}{\partial x}\right).$$

If one integrates between $x_1$ and $x_2$ equation (8), in which $j$ is called the **probability current**, one sees that the probability contained in the interval increases by what enters at one end and decreases by what leaves at the other. Probability therefore moves continuously, like mass in a fluid, and cannot disappear in one place and reappear in a distant one. For the wave (1) the current is $p/m$ times the density, the product of the density and the velocity, while for a real function it is zero.

```figura nome=corrente
The probability density and the current in the superposition of the two lowest levels of a particle between two walls.
```

## Stationary states {#stazionari}

Seek the solutions of (4) in which the dependence on time separates from the rest, $\ket{\psi(t)} = f(t)\ket{\varphi}$. Substituting, one finds that $\ket{\varphi}$ must be an eigenvector of $H$:

$$H\ket{\varphi} = E\ket{\varphi}, \quad \ket{\psi(t)} = e^{-iEt/\hbar}\ket{\varphi}.$$

The factor has modulus 1 and is common to all the components. It is therefore a global phase, and no probability, of any measurement, varies in time: from this derives the name of **stationary state**. The orbit along which, according to Bohr, the electron travelled without radiating is replaced, in the new theory, by a state in which every probability is constant.

If the eigenvectors $\ket{\varphi_n}$ form a basis, the evolution of any state is known. One computes the initial coordinates $c_n = \braket{\varphi_n}{\psi(0)}$, and

$$\ket{\psi(t)} = \sum_n c_n\,e^{-iE_nt/\hbar}\,\ket{\varphi_n}.$$

What changes are the relative phases, which rotate with angular frequencies $(E_n - E_m)/\hbar$. The probabilities $|c_n|^2$ of the values of the energy are constant, and the mean energy is conserved. The problem of dynamics is thus brought back to that of eigenvalues, which the following lessons will solve in some cases.

## The motion of mean values {#ehrenfest}

The mean value of a quantity $A$ is $\bra{\psi}A\ket{\psi}$. Differentiating it with respect to time with (4) one obtains

$$\frac{d}{dt}\bra{\psi}A\ket{\psi} = \frac{1}{i\hbar}\,\bra{\psi}[A, H]\ket{\psi}.$$

In classical mechanics the derivative of a quantity is its Poisson bracket with $H$, and (11) is its translation according to Dirac’s rule, from which it follows that a quantity commuting with the Hamiltonian is conserved. For position and momentum, using $[X, P] = i\hbar$ and the rules of the commutator, one finds

$$\frac{d\langle X\rangle}{dt} = \frac{\langle P\rangle}{m}, \quad \frac{d\langle P\rangle}{dt} = -\langle V'(X)\rangle.$$

The result was published by Paul Ehrenfest in 1927 in a note of two and a half pages. The two equations have the same form as Hamilton’s, with the difference that in the second there appears the mean of the force, in place of the force calculated at the mean position. The two quantities coincide if $V'$ is a linear function of $x$, that is, for the free particle, for a uniform force and for the harmonic oscillator. In these three cases the centre of the wave follows the classical law exactly. In the others it follows it to a good approximation as long as the wave is much narrower than the distance over which the force varies.

```figura nome=caduta
A wave packet subject to a uniform force. The sphere follows the classical law of uniformly accelerated motion.
```

## The missing equation {#limite}

The table of the preceding lesson can now be completed, and it can be verified in what sense classical mechanics is contained in (3). Write the wave function by means of the modulus and the phase, $\psi = \sqrt{\rho}\,e^{iS/\hbar}$. Separating the real and the imaginary part of (3) one obtains two equations. One is (8), with a current equal to $\rho$ multiplied by the velocity $\frac{1}{m}\,\partial S/\partial x$. The other is

$$\frac{\partial S}{\partial t} + \frac{1}{2m}\left(\frac{\partial S}{\partial x}\right)^2 + V - \frac{\hbar^2}{2m}\,\frac{1}{\sqrt{\rho}}\,\frac{\partial^2\sqrt{\rho}}{\partial x^2} = 0.$$

Without the last term it would be the equation of Hamilton and Jacobi, and the phase $S$ Hamilton’s characteristic function. The additional term is negligible where the modulus varies slowly with respect to the wavelength, and becomes essential where the wave has a node, a sharp edge or interference fringes. Erwin Madelung proposed the rewriting in the autumn of 1926, interpreting it as the motion of a fluid; David Bohm took it up again in 1952, considering the last term a potential that acts on a particle endowed with a trajectory. Bohm’s reading was discussed in the ninth lesson of the historical part; the predictions remain, for both, those of (3).

## The classical counterpart {#classico}

To integrate (4) with a computer one divides the time into steps of duration $h$. The most immediate procedure, which computes the new state by adding to the old one the derivative multiplied by $h$, increases the length of the vector at every step, and fails for the same reason for which it failed with the classical oscillator. The formula that John Crank and Phyllis Nicolson proposed in 1947 for the heat equation uses the mean of the state at the beginning and at the end of the step:

$$\left(I + \frac{ih}{2\hbar}H\right)\ket{\psi'} = \left(I - \frac{ih}{2\hbar}H\right)\ket{\psi}.$$

The transformation from $\ket{\psi}$ to $\ket{\psi'}$ is exactly unitary, as the second exercise shows. Abraham Goldberg, Harry Schey and Judah Schwartz made use of it in substance in 1967 to produce, by photographing one frame at a time the screen of a computer, the first films of the collision of a wave with a barrier.

A second method alternates the two terms of the energy. The potential term is diagonal in the basis of positions and the kinetic one in the basis of momenta, so that for each of them the evolution reduces to multiplying every coordinate by a phase, and one passes from the one to the other by a Fourier transform. The error depends on the commutator of the two terms and decreases with $h$. A quantum computer can follow the same scheme, as Stephen Wiesner showed in 1996 and Christof Zalka in a work published in 1998: the amplitudes are kept in a register, the transform is that of module 5 and the phases are realised with gates. For $m$ particles with $2^n$ intervals per coordinate a classical computer must update $2^{3mn}$ amplitudes, while the register contains $3mn$ qubits and the number of gates grows as a polynomial. In this consists the advantage that Richard Feynman had foreseen in 1981, and for which the simulation of matter is considered one of the principal applications of these machines.

## Problem: The current of a reflected wave {#riflessa}

In front of an obstacle the wave function of a particle is $\psi(x) = e^{ikx} + r\,e^{-ikx}$, with $r$ complex. Compute the density and the current, and prove that the current is the difference between the incident one and the reflected one.

```svolgimento
Write $r = |r|\,e^{i\gamma}$. The density is

$$\rho = |\psi|^2 = 1 + |r|^2 + r\,e^{-2ikx} + r^*\,e^{2ikx} = 1 + |r|^2 + 2|r|\cos(2kx - \gamma).$$

It oscillates in space with period $\pi/k$, half the wavelength, owing to the interference between the two waves.

The derivative is $\psi' = ik\,(e^{ikx} - r\,e^{-ikx})$, and

$$\psi^*\psi' = ik\left(e^{-ikx} + r^*e^{ikx}\right)\left(e^{ikx} - r\,e^{-ikx}\right) = ik\left(1 - |r|^2 + r^*e^{2ikx} - r\,e^{-2ikx}\right).$$

The last two terms are each the opposite of the conjugate of the other, and their sum is an imaginary number; multiplied by $i$ it becomes real, and disappears from the imaginary part. There remains

$$j = \frac{\hbar k}{m}\left(1 - |r|^2\right).$$

The current is the same at every position, as (8) requires for a stationary state, in which the density is constant in time. The first term is the current of the incident wave, the second that of the reflected wave with its sign changed. The square $|r|^2$ is therefore the probability that the particle is reflected. If $|r| = 1$ the current is zero and the density vanishes at equidistant points: the wave is stationary, like that of a string in front of a fixed end.
```

## Problem: A unitary step {#passo}

Prove that the method of (14) preserves the length of the state, and that the method that sets $\ket{\psi'} = (I - ihH/\hbar)\ket{\psi}$ always increases it, unless the state has zero energy.

```svolgimento
Let $\ket{\varphi}$ be an eigenvector of $H$ with eigenvalue $E$, and set $\alpha = hE/2\hbar$, which is a real number. Formula (14) gives

$$\ket{\psi'} = \frac{1 - i\alpha}{1 + i\alpha}\,\ket{\varphi}.$$

The numerator and the denominator are conjugates, have the same modulus, and their ratio has modulus 1. Every coordinate in the basis of the eigenvectors therefore keeps its own modulus, and the sum of the squares is unchanged. The denominator never vanishes, and the linear system always has a solution.

The phase of the ratio is $-2\,\text{arctan}\,\alpha$, while the exact one is $-Eh/\hbar = -2\alpha$. For small $\alpha$ the difference is about $2\alpha^3/3$: the method slightly alters the speed of rotation of the phases, and leaves the probabilities intact.

With the second method the coordinate is multiplied by $1 - 2i\alpha$, whose modulus is $\sqrt{1 + 4\alpha^2}$, greater than 1 if $E$ is different from zero. After $N$ steps the length has grown by a factor $(1 + 4\alpha^2)^{N/2}$, and the components with higher energy grow more rapidly than the others. On a fine grid the greatest kinetic energy is very large, and the error becomes visible after a few steps.
```

## Problem: The greatest speed of a change {#velocita}

A system is in the superposition with equal amplitudes of two levels of energy $E_1$ and $E_2$. Compute after how long it reaches a state orthogonal to the initial one. Express the result by means of the standard deviation of the energy, and assess its consequence for a computer.

```svolgimento
The state is $\ket{\psi(t)} = (e^{-iE_1t/\hbar}\ket{\varphi_1} + e^{-iE_2t/\hbar}\ket{\varphi_2})/\sqrt{2}$, and the inner product with the initial one is

$$\braket{\psi(0)}{\psi(t)} = \frac{e^{-iE_1t/\hbar} + e^{-iE_2t/\hbar}}{2}.$$

The modulus is $|\cos((E_2 - E_1)t/2\hbar)|$. It vanishes for the first time when the argument is $\pi/2$, that is after the time

$$t = \frac{\pi\hbar}{E_2 - E_1}.$$

The mean energy is $(E_1 + E_2)/2$, the two possible values are $(E_2 - E_1)/2$ away from it, and this is the standard deviation $\Delta E$. One therefore has $t = \pi\hbar/2\Delta E$.

Leonid Mandelstam and Igor Tamm proved in 1945 that no state with the same $\Delta E$ can be faster. Norman Margolus and Lev Levitin found in 1998 an analogous limit, in which the deviation is replaced by the difference between the mean energy and that of the lowest level; in the state considered the two quantities coincide, and the two limits are reached together.

For an electron in the well one nanometre wide of lesson 7 the difference between the first two levels is 1.13 electronvolts, and $t$ is 1.8 femtoseconds. Since a step of computation must lead to a state distinguishable from the preceding one, a device that has one joule at its disposal can carry out at most $2E/\pi\hbar$ steps per second, about $6 \cdot 10^{33}$. Present processors are many orders of magnitude away from this, and are limited by the heat that they produce.
```
