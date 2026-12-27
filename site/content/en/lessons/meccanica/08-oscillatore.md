---
titolo: The harmonic oscillator
obiettivo: Derive the levels of the oscillator by an algebraic procedure, compare its motion with the classical one and explain why a qubit requires an imperfect oscillator.
simbolo: orologio
fonti: M. Planck, Eine neue Strahlungshypothese, 1911 | R. S. Mulliken, The Band Spectrum of Boron Monoxide, 1924 | W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen, 1925 | E. Schrödinger, Quantisierung als Eigenwertproblem, Zweite Mitteilung, 1926 | E. Schrödinger, Der stetige Übergang von der Mikro- zur Makromechanik, 1926 | M. Born, P. Jordan, Elementare Quantenmechanik, 1930 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | R. J. Glauber, Coherent and Incoherent States of the Radiation Field, 1963 | J. M. Martinis, M. H. Devoret, J. Clarke, Energy-Level Quantization in the Zero-Voltage State of a Current-Biased Josephson Junction, 1985 | J. Koch and others, Charge-Insensitive Qubit Design Derived from the Cooper Pair Box, 2007 | H. Kragh, Preludes to Dark Energy: Zero-Point Energy and Vacuum Speculations, 2011 | M. Rushka, J. K. Freericks, A Completely Algebraic Solution of the Simple Harmonic Oscillator, 2020 | R. Babbush, D. W. Berry, R. Kothari, R. D. Somma, N. Wiebe, Exponential Quantum Speedup in Simulating Coupled Classical Oscillators, 2023 | Halliday, Resnick, Walker, §§15.1–15.6, 31.1 | Zee, §IV.2 | Haroche, Raimond, §3.1
---
The oscillator had a role in the quantum theory from its origin, since Max Planck divided its energy into elements in 1900, in order to derive the radiation formula, and in 1911, modifying his argument, found that an oscillator retains on average half an element even at absolute zero. The hypothesis seemed to many hardly credible, until in 1924 Robert Mulliken observed that the spectra of equal molecules, composed of different isotopes, agree with one another only if the levels of the vibration are counted starting from one half. The following year Werner Heisenberg obtained the values $(n + \frac{1}{2})h\nu$ in the article from which matrix mechanics was born, and in 1926 Erwin Schrödinger found them again with his own equation.

The levels can therefore be derived in two ways, and this lesson follows the first, in the algebraic form that Max Born and Pascual Jordan, and shortly afterwards Paul Dirac, presented in their treatises of 1930. The procedure avoids solving a differential equation of the second order and makes it manifest that the levels depend only on the commutator of position and momentum. The interest for quantum computing is direct: a superconducting circuit is an oscillator, and the condition that makes it possible to turn it into a qubit is understood starting from its levels.

## Two operators {#operatori}

The Hamiltonian is the classical one, with $X$ and $P$ in the place of the variables:

$$H = \frac{P^2}{2m} + \frac{m\omega^2X^2}{2}.$$

In lesson 1 the two variables had been gathered into a complex number, whose evolution is a uniform rotation. Define in the same way, dividing by $\sqrt{\hbar}$ so as to eliminate the units of measurement, the operator $a$ and its adjoint:

$$a = \sqrt{\frac{m\omega}{2\hbar}}\,X + \frac{i}{\sqrt{2m\omega\hbar}}\,P, \quad a^\dagger = \sqrt{\frac{m\omega}{2\hbar}}\,X - \frac{i}{\sqrt{2m\omega\hbar}}\,P.$$

Multiplying them in the two possible orders and making use of $[X, P] = i\hbar$ one finds

$$[a, a^\dagger] = 1, \quad H = \hbar\omega\left(a^\dagger a + \frac{1}{2}\right).$$

Classically the energy is $\omega|a|^2$; the term $\frac{1}{2}$ comes from the fact that the two operators do not commute. It remains to find the spectrum of $N = a^\dagger a$.

Let $\ket{n}$ be an eigenvector of $N$, of length 1, with eigenvalue $n$. The number $n$ is equal to $\bra{n}a^\dagger a\ket{n}$, that is to the square of the length of $a\ket{n}$, and is therefore not negative. From (3) it follows moreover that $Na = a(N - 1)$, so that $a\ket{n}$, if it is different from zero, is an eigenvector with eigenvalue $n - 1$; similarly $a^\dagger\ket{n}$ is one with eigenvalue $n + 1$. Taking the lengths into account,

$$a\ket{n} = \sqrt{n}\,\ket{n - 1}, \quad a^\dagger\ket{n} = \sqrt{n + 1}\,\ket{n + 1}.$$

Applying $a$ repeatedly one descends by one unit at a time, and would arrive at negative values, which are excluded. The descent must therefore meet a vector that $a$ annihilates, and this happens only if $n$ is an integer, while the ascent has no end. The levels are

$$E_n = \hbar\omega\left(n + \frac{1}{2}\right), \quad n = 0, 1, 2, \ldots$$

The operator $a$ removes a quantum of energy, $a^\dagger$ adds one, and $N$ counts the quanta, whence the names of **annihilation**, **creation** and **number** operators. Their matrices have infinitely many rows, as the theorem of lesson 5 of Algebra requires: in finite dimension the first of (3) would be impossible.

## The wave functions {#funzioni}

The lowest state is derived from the condition $a\ket{0} = 0$, which in the basis of positions is a differential equation of the first order. The solution is unique, up to a factor, and is a Gaussian:

$$\varphi_0' = -\frac{m\omega}{\hbar}\,x\varphi_0, \quad \varphi_0(x) = \left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-m\omega x^2/2\hbar}.$$

Its standard deviation is $\sqrt{\hbar/2m\omega}$, and the product with that of the momentum is $\hbar/2$. It is the state that reaches the limit proved in an exercise of lesson 5. The others are obtained by applying $a^\dagger$, which at every step multiplies the polynomial in front of the exponential by an expression of the first degree, increases its degree by one and adds a node. Since every level descends from $\varphi_0$, which is unique, there are no others.

```figura nome=livelli
The first four levels of the oscillator and the respective wave functions. The dashed segments end where a classical particle with the same energy would reverse its motion.
```

The levels are equidistant, unlike those of the well, which move apart. The distance is proportional to the frequency, and for ordinary objects it is negligible: a pendulum of one kilogram and of one metre, which oscillates with an amplitude of one centimetre, is at a level with $n$ close to $1.5 \cdot 10^{30}$. The energy of the lowest level, called **zero-point energy**, cannot be given up, since no state possesses a smaller one. It depends on the mass through $\omega$, and this explains Mulliken’s observation: two isotopes have different zero-point energies, and the lines of their spectra turn out to be displaced.

## The motion {#moto}

In a stationary state nothing oscillates. In the spring of 1926 Hendrik Lorentz pointed out to Schrödinger that his functions presented no motion similar to the classical one, and the answer was a packet that moves in the parabola while keeping its shape. It is constructed by asking that $a$ behave like the complex number whose place it has taken. For every complex $\alpha$ seek a vector such that

$$a\ket{\alpha} = \alpha\ket{\alpha}, \quad \ket{\alpha} = e^{-|\alpha|^2/2}\sum_{n = 0}^{\infty} \frac{\alpha^n}{\sqrt{n!}}\,\ket{n}.$$

The coordinates are found with the first of (4), which gives $c_{n+1}\sqrt{n + 1} = \alpha c_n$. The state is called **coherent**, according to the term introduced by Roy Glauber in 1963. The probability of finding $n$ quanta in it follows the Poisson distribution, with mean $|\alpha|^2$ and deviation $|\alpha|$.

For the evolution it is enough to multiply the coordinate $n$ by $e^{-iE_nt/\hbar}$. The factor $e^{-in\omega t}$ is combined with $\alpha^n$, and

$$\ket{\psi(t)} = e^{-i\omega t/2}\,\ket{\alpha e^{-i\omega t}}.$$

The state remains coherent, and its parameter rotates like the classical variable. The mean position is $\sqrt{2\hbar/m\omega}\,|\alpha|\cos(\omega t - \gamma)$, where $\gamma$ is the argument of $\alpha$; the width is at every instant that of the lowest state, because the condition $a\varphi = \alpha\varphi$ too has as its solution a Gaussian with the same quadratic exponent.

```figura nome=coerente
Two packets in the same parabola. The blue one has the width of the lowest level, the amber one is initially twice as narrow.
```

Schrödinger hoped that packets of this kind would represent particles in every circumstance. The result depends instead on the equidistance of the levels, by which all the relative phases return to their initial value after a period, and in most systems a packet disperses. The same property makes the oscillator an exact clock, as can be verified with a program that represents its first four levels with two binary digits, prepares a uniform superposition, lets a quarter of a period pass and reads it back with the Fourier transform.

```esempio vista=amplitudes
// Uses four levels of an oscillator as a clock.

// The two digits denote the number of quanta, from 0 to 3.
qubit[2] n;
// Makes the four levels equally probable.
h n;
// Lets a quarter of a period elapse for the digit of value 1.
p(-pi/2) n[0];
// Lets the same time elapse for the digit of value 2, whose phase advances by twice as much.
p(-pi) n[1];
// Begins the Fourier transform with the exchange of the digits.
swap n[0], n[1];
// Processes the first digit.
h n[0];
// Adds the phase that connects the two digits.
cp(pi/2) n[0], n[1];
// Processes the second digit.
h n[1];
```
```uscita
01 1
```

The result is the elapsed time, in quarters of a period, since the four states corresponding to the four quarters are orthogonal, and a reading distinguishes them with certainty.

The experiment allows the displacement and the width of a packet to be chosen, and shows the distribution of the number of quanta.

```esperimento nome=parabola
```

## The anharmonic oscillator and the transmon {#circuito}

In a circuit composed of a capacitor and an inductor the energy is $Q^2/2C + \Phi^2/2L$, where $Q$ is the charge and $\Phi$ the magnetic flux. It is (1) with other names, and the angular frequency is $1/\sqrt{LC}$. At 5 gigahertz a quantum is 20.7 microelectronvolts, the thermal energy corresponding to 0.24 kelvin; when the circuit is cooled to 20 millikelvin the mean number of quanta falls to $6 \cdot 10^{-6}$, and the circuit is in the lowest state.

To use it as a qubit one must be limited to the first two levels, and equidistance prevents this. A signal oscillating at the angular frequency $\omega$ is equivalent to an external force, which adds to $a$ a number dependent on time. The state then remains an eigenvector of $a$: starting from $\ket{0}$ the signal produces a coherent state, distributed over many levels, and at no instant the state $\ket{1}$.

This drawback is remedied by making the distances different. A Josephson junction replaces the energy of the inductor, proportional to the square of a variable $\varphi$, with the expression $-E_J\cos\varphi$. For small oscillations the difference is a correction, computed in the second exercise, and

$$E_n - E_{n-1} \approx \sqrt{8E_JE_C} - nE_C,$$

where $E_C$ is the charging energy of one electron on the capacitor. With $E_J/h = 14$ gigahertz and $E_C/h = 0.25$ the first jump is at 5.04 gigahertz and the second at 4.79. A signal tuned to the first, provided that it lasts much longer than the reciprocal of 0.25 gigahertz, that is 4 nanoseconds, leaves the third level almost empty. John Martinis, Michel Devoret and John Clarke observed distinct levels in a junction in 1985; the device described here is the **transmon**, proposed in 2007 by Jens Koch and his collaborators at Yale.

```figura nome=salita
The probabilities of the levels during the same signal. On the left an exact oscillator, on the right a circuit of which the signal connects only the first two levels.
```

## The classical counterpart {#classico}

A set of classical oscillators connected to one another is described by the equation $\ddot{\mathbf{u}} = -\omega_0^2K\mathbf{u}$, like the beads of lesson 7 of Algebra. The matrix $K$ can be written as $BB^{T}$, where $B$ has a row for every mass and a column for every stretch of thread, with 1 and $-1$ at the two ends of the stretch. Having set $\mathbf{v} = \dot{\mathbf{u}}$ and $\mathbf{y} = \omega_0B^{T}\mathbf{u}$, which represents the elongations, the system becomes

$$i\,\frac{d}{dt}\pmatrix{\mathbf{v} \\ i\mathbf{y}} = -\omega_0\pmatrix{0 & B \\ B^{T} & 0}\pmatrix{\mathbf{v} \\ i\mathbf{y}}.$$

It is a Schrödinger equation with a Hermitian matrix, and the quantity that is conserved, the sum of the squares of the components, is twice the mechanical energy divided by the mass. A classical system is thus represented exactly by the amplitudes of a quantum one.

In 2023 Ryan Babbush, Dominic Berry, Robin Kothari, Rolando Somma and Nathan Wiebe drew an algorithm from it. The coordinates of $2^n$ oscillators occupy a register of about $n$ qubits, and if masses and springs are given by a rule that is easily computed the evolution requires a number of gates that grows as a polynomial in $n$. They also proved that a classical algorithm, which can only query the rule, needs an exponential number of requests. The advantage concerns overall quantities, such as the part of the energy possessed by a group of masses, and fails for whoever wishes to know the position of each, since the mere writing of the result would require $2^n$ numbers. The oscillator, from which the quantum theory originated, is thus also one of the cases in which the advantage of quantum computation is best founded.

## Problem: The fluctuations at any level {#fluttuazioni}

Compute the mean values of $X$, $X^2$, $P^2$ and $X^4$ in the level $n$. Compare the deviation of the position with that of a classical oscillator of the same energy.

```svolgimento
From (2) of the lesson one derives

$$X = \sqrt{\frac{\hbar}{2m\omega}}\,(a + a^\dagger), \quad P = -i\sqrt{\frac{m\omega\hbar}{2}}\,(a - a^\dagger).$$

The vector $(a + a^\dagger)\ket{n}$ is a combination of $\ket{n-1}$ and $\ket{n+1}$, orthogonal to $\ket{n}$, and the mean of $X$ is zero. The mean of $X^2$ is the square of the length of $X\ket{n}$. The two terms are orthogonal to each other, with squares $n$ and $n + 1$, hence

$$\langle X^2\rangle = \frac{\hbar}{2m\omega}\,(2n + 1), \quad \langle P^2\rangle = \frac{m\omega\hbar}{2}\,(2n + 1).$$

The product of the deviations is $(n + \frac{1}{2})\hbar$, and only for $n = 0$ does it reach the minimum. Multiplying the first value by $m\omega^2/2$ and the second by $1/2m$ one obtains in both cases $E_n/2$: the energy is divided in equal parts between the two terms.

For the fourth power one computes the length of $X^2\ket{n}$. Applying $a + a^\dagger$ twice one obtains a combination of $\ket{n-2}$, $\ket{n}$ and $\ket{n+2}$, with coefficients $\sqrt{n(n-1)}$, $2n + 1$ and $\sqrt{(n+1)(n+2)}$. The sum of their squares gives

$$\langle X^4\rangle = \left(\frac{\hbar}{2m\omega}\right)^2(6n^2 + 6n + 3).$$

A classical oscillator of amplitude $A$ has energy $m\omega^2A^2/2$, and the mean of $x^2$ over a period is $A^2/2$, that is $E/m\omega^2$. Substituting $E = E_n$ one finds the quantum value again. The deviation is therefore the same at every level, however different the two distributions may be: the classical one is greatest at the ends, the quantum one has $n$ zeros.
```

## Problem: The distances between the levels of a transmon {#anarmonico}

The Hamiltonian of a transmon is $H = 4E_CN_c^2 - E_J\cos\varphi$, where $N_c$ is the number of the pairs of electrons transferred and $[\varphi, N_c] = i$. Expand the cosine up to the fourth power and compute the levels, using the mean value of the correction in the unperturbed state.

```svolgimento
The expansion is $-E_J\cos\varphi \approx -E_J + E_J\varphi^2/2 - E_J\varphi^4/24$. The first terms form an oscillator. The comparison with (1) of the lesson, setting $X = \varphi$ and $P = \hbar N_c$, gives $1/2m = 4E_C/\hbar^2$ and $m\omega^2 = E_J$, whence

$$\hbar\omega = \sqrt{8E_JE_C}, \quad \frac{\hbar}{m\omega} = \sqrt{\frac{8E_C}{E_J}}.$$

The mean value of the correction is justified by a general observation. If $H$ depends on a parameter $\varepsilon$ and $\ket{\varphi}$ is an eigenvector of it of length 1, when $E = \bra{\varphi}H\ket{\varphi}$ is differentiated the terms that contain the derivative of $\ket{\varphi}$ give $E$ multiplied by the derivative of $\braket{\varphi}{\varphi}$, which is zero. There remains $dE/d\varepsilon = \bra{\varphi}(dH/d\varepsilon)\ket{\varphi}$, and for a small additional term the displacement of the level is, to first order, the mean of that term.

With the result of the preceding exercise

$$-\frac{E_J}{24}\,\langle\varphi^4\rangle = -\frac{E_J}{24} \cdot \frac{1}{4} \cdot \frac{8E_C}{E_J}\,(6n^2 + 6n + 3) = -\frac{E_C}{4}\,(2n^2 + 2n + 1).$$

The difference between the value for $n$ and that for $n - 1$ is $-nE_C$, and one obtains (9). Every jump is smaller than the preceding one by the quantity $E_C$, whatever $E_J$ may be.

With $E_J/h = 14$ and $E_C/h = 0.25$ gigahertz one has $\sqrt{8 \cdot 14 \cdot 0.25} = 5.29$, and the first two jumps are 5.04 and 4.79. Computing numerically the eigenvalues of the complete Hamiltonian one finds 5.03 and 4.74: the approximation is good for the first, and slightly underestimates the difference between the two.

The choice of the values requires a compromise. As $E_J$ increases the circuit becomes less sensitive to stray charges, which are the principal cause of error when the two values are close, but the relative difference between the jumps, $E_C/\hbar\omega$, decreases as $\sqrt{E_C/8E_J}$. Koch and his collaborators observed that the first effect is exponential and the second follows a power, and that there exists therefore a wide interval of convenient values.
```

## Problem: An oscillator at an assigned temperature {#termico}

An oscillator in equilibrium at the temperature $T$ is at the level $n$ with probability proportional to $e^{-E_n/kT}$. Compute the mean number of quanta and the mean energy. Discuss the limits, and apply the result to the nitrogen molecule, whose quantum of vibration is 0.29 electronvolts.

```svolgimento
Having set $q = e^{-\hbar\omega/kT}$, the probabilities are proportional to $q^n$, because the factor due to the term $\frac{1}{2}$ is common. The sum of the powers is $1/(1 - q)$, and hence $p_n = (1 - q)q^n$. The mean is obtained by differentiating the sum with respect to $q$:

$$\bar{n} = (1 - q)\sum_n nq^n = \frac{q}{1 - q} = \frac{1}{e^{\hbar\omega/kT} - 1}, \quad \langle E\rangle = \hbar\omega\left(\bar{n} + \frac{1}{2}\right).$$

It is Planck’s formula, which module 1 will use to establish the temperature of a processor.

Set $u = \hbar\omega/kT$. For small $u$ the expansion $1/(e^u - 1) = 1/u - 1/2 + u/12 + \ldots$ gives

$$\langle E\rangle = kT\left(1 + \frac{u^2}{12} + \ldots\right).$$

The term $-1/2$ cancels with the zero-point energy, and the mean energy tends to the classical value $kT$ without additional constants. Without the half quantum there would remain a deviation of $-\hbar\omega/2$ at every temperature. For large $u$ $\bar{n}$ is close to $e^{-u}$, the energy is that of the zero point, and a small variation of temperature does not modify it.

For nitrogen at 300 kelvin $kT = 0.0259$ electronvolts, $u = 11.2$ and $\bar{n} \approx 1.3 \cdot 10^{-5}$. Almost all the molecules of the air are in the lowest level, and the vibration does not contribute to the specific heat. It is the answer to the difficulty that James Clerk Maxwell had met when applying the theorem of equipartition to gases, with which the third lesson of the historical part has dealt.
```
