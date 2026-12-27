---
titolo: The free particle and uncertainty
obiettivo: Compute how the wave of a free particle widens, prove the uncertainty relation for any two quantities and assess its consequences.
simbolo: crescita
fonti: E. H. Kennard, Zur Quantenmechanik einfacher Bewegungstypen, 1927 | C. G. Darwin, Free Motion in the Wave Mechanics, 1927 | H. P. Robertson, The Uncertainty Principle, 1929 | E. Wigner, On the Quantum Correction for Thermodynamic Equilibrium, 1932 | R. L. Hudson, When is the Wigner Quasi-Probability Density Non-Negative?, 1974 | H. Maassen, J. B. M. Uffink, Generalized Entropic Uncertainty Relations, 1988 | D. L. Donoho, P. B. Stark, Uncertainty Principles and Signal Recovery, 1989 | S. D. Bartlett, B. C. Sanders, S. L. Braunstein, K. Nemoto, Efficient Classical Simulation of Continuous Variable Quantum Information Processes, 2002 | O. Nairz, M. Arndt, A. Zeilinger, Experimental Verification of the Heisenberg Uncertainty Principle for Fullerene Molecules, 2002 | Halliday, Resnick, Walker, §38.7 | Haroche, Raimond, §2.1
---
The seventh lesson of the historical part has distinguished the meanings that were attributed to Heisenberg’s relation, and has reported without proof the inequality of Earle Kennard. The article of 1927 in which the latter appears dealt with a more concrete problem, the evolution in time of the wave of a free particle, or of one subject to simple forces. In the same year Charles Galton Darwin, grandson of the naturalist, devoted a long memoir to free motion. Both found that the centre of the wave moves like a classical particle and that its width increases without limit.

The calculation is carried out before the principle is stated, and will show that the spreading and the inequality have the same origin, and that the properly quantum part of the phenomenon is different from the one usually emphasised.

## Free evolution {#libera}

In the absence of forces the eigenvectors of the momentum are also eigenvectors of the energy, with $E = p^2/2m$. Once the transform $\hat{\psi}(p)$ of the initial state is known, the evolution is written

$$\psi(x, t) = \frac{1}{\sqrt{2\pi\hbar}}\int \hat{\psi}(p)\,e^{-ip^2t/2m\hbar}\,e^{ipx/\hbar}\,dp.$$

Every component acquires a phase, and the modulus of $\hat{\psi}$ does not change: the distribution of momenta is constant, as the absence of forces requires. The distribution of positions depends instead on the relative phases, which rotate with velocities proportional to $p^2$. If the phases grew in proportion to $p$, as for light in vacuum, the wave would move without being deformed.

Take as initial state a Gaussian of width $\sigma$, with mean momentum $p_0$,

$$\psi(x, 0) = \frac{1}{(2\pi\sigma^2)^{1/4}}\,e^{-x^2/4\sigma^2}\,e^{ip_0x/\hbar}.$$

Its transform is a Gaussian centred at $p_0$ with standard deviation $\Delta p = \hbar/2\sigma$, according to the calculation of lesson 4 of Algebra. The integral (1) contains in the exponent a polynomial of the second degree in $p$, and is solved by completing the square. The probability density remains Gaussian at every instant,

$$|\psi(x, t)|^2 = \frac{1}{\sqrt{2\pi}\,\Delta x(t)}\,e^{-(x - p_0t/m)^2/2\Delta x(t)^2}, \quad \Delta x(t) = \sqrt{\sigma^2 + \left(\frac{\hbar t}{2m\sigma}\right)^2}.$$

The centre moves with velocity $p_0/m$, which is the group velocity. The width grows slowly at first, and for long times in proportion to the time, with velocity $\hbar/2m\sigma$, that is $\Delta p/m$. A wave that is initially narrower widens faster, and ends by surpassing the one that at the beginning was wider.

```figura nome=allargamento
Two packets with initial widths in the ratio of 1 to 3 and the same mean velocity.
```

The orders of magnitude vary enormously with the mass. An electron localised within a nanometre reaches a width greater by a factor $\sqrt{2}$ in 17 femtoseconds, and after a picosecond is distributed over 58 nanometres. For a grain of one microgram, localised within a micrometre, the same increase would require about six hundred thousand years.

## How much of it is classical {#classico_nuvola}

Formula (3) can be written in the form

$$\Delta x(t)^2 = \Delta x(0)^2 + \frac{\Delta p^2}{m^2}\,t^2.$$

Consider now a cloud of classical particles, with initial positions and velocities drawn at random, and independent, from two distributions with deviations $\Delta x(0)$ and $\Delta p/m$. Each moves uniformly, and the position at time $t$ is the sum of two independent quantities; the variance of the sum is the sum of the variances, that is (4). The widening of a Gaussian wave is identical to that of a cloud whose elements have different velocities.

The correspondence extends to the entire phase plane. Eugene Wigner associated in 1932 with every quantum state a function $W(x, p)$ that has as marginal distributions $|\psi(x)|^2$ and $|\hat{\psi}(p)|^2$. For a Gaussian state it is a Gaussian in two variables, positive, and during the free motion it is transported by the classical flow: every point moves horizontally in proportion to its own momentum, and the area is conserved, as Liouville’s theorem establishes.

```figura nome=nuvola
The region of the phase plane occupied by a packet during free motion. The two segments are the widths in position and in momentum.
```

The two theories differ instead in the area that a state can occupy. A classical cloud can be narrowed at will, and in principle reduced to a single point, while the quantum one has a minimum area, of the order of $\hbar$. For states other than Gaussian ones, moreover, the Wigner function takes negative values, and no cloud of particles can represent it. Robin Hudson proved in 1974 that among the states described by a wave function the Gaussians are the only exceptions.

## The general inequality {#robertson}

Howard Robertson extended Kennard’s result to any two quantities in 1929. Let $A$ be a Hermitian operator, and denote by $\langle A\rangle$ its mean value in the state $\ket{\psi}$. The **standard deviation** is

$$\Delta A = \Vert (A - \langle A\rangle)\,\psi\Vert,$$

the length of the vector obtained by applying to $\ket{\psi}$ the operator with its mean taken away. It is zero if and only if the state is an eigenvector of $A$.

**Theorem.** For every state and for every pair of Hermitian operators $A$ and $B$,

$$\Delta A\,\Delta B \geq \frac{1}{2}\left|\bra{\psi}[A, B]\ket{\psi}\right|.$$

Set $\ket{f} = (A - \langle A\rangle)\ket{\psi}$ and $\ket{g} = (B - \langle B\rangle)\ket{\psi}$. By Cauchy’s inequality the product of the deviations is greater than or equal to $|\braket{f}{g}|$, and the modulus of a complex number is greater than or equal to the absolute value of its imaginary part, which is $(\braket{f}{g} - \braket{g}{f})/2i$. Expanding the two inner products, the terms that contain the mean values cancel, and the difference $\braket{f}{g} - \braket{g}{f}$ turns out to be equal to the mean value of the commutator. One obtains (6).

For position and momentum the commutator is $i\hbar$, the right-hand side is independent of the state, and

$$\Delta x\,\Delta p \geq \frac{\hbar}{2}.$$

Equality holds for Gaussians, as had been found for waves. In free motion it occurs only at the initial instant: afterwards $\Delta x$ grows, $\Delta p$ remains constant and the product increases.

From the proof one derives the exact meaning of (6). The two quantities $\Delta A$ and $\Delta B$ are properties of the same state, and are determined on two separate groups of copies, by measuring $A$ on the first and $B$ on the second. No measurement disturbs another, and the precision of the instruments does not intervene. The relations that concern disturbance are different theorems, with which the historical part has dealt.

## A slit {#fenditura}

The relation is observed most directly in diffraction. A screen with a slit of width $a$ lets through only the part of the wave that falls on it, and localises the particle, in the transverse direction, within the distance $a$. The intensity at a great distance is the square of the Fourier transform of a function constant on the interval, and vanishes for the first time in the direction

$$\sin\theta = \frac{\lambda}{a}.$$

Since the momentum is $h/\lambda$, its transverse component in that direction is $h/a$, and the product of the width of the slit by the half-width of the central maximum is $h$. Olaf Nairz, Markus Arndt and Anton Zeilinger verified the relation in 2002 with fullerene molecules composed of seventy carbon atoms, which came out of an oven at 900 kelvin and passed through an adjustable slit: when it was narrowed, the beam widened in the predicted proportion.

```figura nome=fenditura
The intensity diffracted by a slit 8, 4 and 2 wavelengths wide. Every curve is referred to its own maximum.
```

For a slit with sharp edges, however, the standard deviation of the momentum is infinite, because the transform of a function with jumps decreases too slowly, and (7) is satisfied without providing any useful information. The half-width of the central maximum is a different measure of the dispersion, closer to what is observed. The choice of the measure is therefore not indifferent, and has suggested alternative forms of the relation.

## Uncertainty for qubits {#qubit}

For the Pauli matrices the commutator is $[X, Z] = -2iY$, and (6) becomes $\Delta X\,\Delta Z \geq |\langle Y\rangle|$. The right-hand side now depends on the state, and for the states with real amplitudes it is zero. In $\ket{0}$, for example, $\Delta Z = 0$ and the inequality is reduced to a truism, although the result of a measurement of $X$ is entirely uncertain.

Hans Maassen and Jos Uffink proposed in 1988 a relation free from this defect, in which the uncertainty is measured by the Shannon entropy of the results. For two orthonormal bases $\ket{a_j}$ and $\ket{b_k}$

$$H(A) + H(B) \geq -2\log_2 \max_{j,k} |\braket{a_j}{b_k}|.$$

For the bases of $Z$ and of $X$ all the inner products have modulus $1/\sqrt{2}$, and the right-hand side is one bit, whatever the state. Whoever knows the result in one basis with certainty is therefore completely ignorant of the result in the other, but the two uncertainties can also be shared out. The state that forms the same angle, 22.5°, with $\ket{0}$ and with $\ket{+}$ gives in the two bases the more probable result with frequency $\cos^2 22.5°$, about 0.854, and the sum of the entropies is 1.20 bits.

```esempio vista=results
// Measures two copies of the same state in two incompatible bases.

// The first copy will be read in the ordinary basis.
qubit a;
// The second will be read in the basis of the states + and −.
qubit b;
// Takes the first copy midway between the state 0 and the state +.
ry(pi/4) a;
// Prepares the second copy in the same way.
ry(pi/4) b;
// Transforms the basis of the states + and − into the ordinary one.
h b;
```
```uscita
00 0.7285533906
01 0.125
10 0.125
11 0.0214466094
```

Each of the two results is 0 with probability 0.854, and the first value of the table is its square. The proof of the security of quantum cryptography, in module 7, is based on inequalities of this type, since to every piece of information that an intruder obtains in one basis there corresponds an uncertainty in the other.

The experiment follows a free packet and allows its initial width and its momentum to be chosen.

```esperimento nome=pacchetto
```

## The classical counterpart {#classico}

The observations on the Wigner function have a consequence for computation. If all the states are Gaussian and the Hamiltonians are at most quadratic in the positions and in the momenta, a classical program can draw the points of a cloud, move them according to the classical laws and reproduce the statistics of every measurement of the same kind. Stephen Bartlett and his collaborators proved in 2002 that the simulation is efficient for any number of particles. This is the analogue, for continuous variables, of the theorem of Gottesman and Knill on the circuits composed of H, S and CNOT gates. A computational advantage therefore requires states with a negative Wigner function, and cannot derive from the spreading of packets alone nor from uncertainty.

The inequality has a discrete counterpart, useful in the processing of signals. David Donoho and Philip Stark proved in 1989 that if a sequence of $N$ numbers has $N_f$ elements different from zero, and its discrete transform has $N_{\hat{f}}$ of them, then

$$N_f\,N_{\hat{f}} \geq N.$$

A signal with few values different from zero therefore has an extended transform, and if a part of the transform is lost it is often possible to reconstruct it, because two signals with few values differ by a signal that still has few. Equality holds for the periodic sequences equal to zero except at one point per period. They are the states that Shor’s algorithm produces, and (10) explains why their transform is concentrated at a number of points equal to the period.

## Problem: The best localisation {#localizzazione}

One wishes a free electron to be localised in the best possible way one nanosecond after its preparation. Determine the most convenient initial width and the final one.

```svolgimento
From (3) of the lesson, the square of the width at time $t$ is

$$\Delta x(t)^2 = \sigma^2 + \frac{\hbar^2t^2}{4m^2\sigma^2}.$$

It is the sum of two positive terms whose product, $\hbar^2t^2/4m^2$, does not depend on $\sigma$. The sum is smallest when the two terms are equal, that is for

$$\sigma^2 = \frac{\hbar t}{2m}, \quad \Delta x(t)^2 = \frac{\hbar t}{m}.$$

With $t = 10^{-9}$ seconds and the mass of the electron, $\hbar/m = 1.158 \cdot 10^{-4}$ square metres per second. One obtains $\sigma = 241$ nanometres and a final width of 340 nanometres.

Preparing a narrower wave worsens the result. With $\sigma = 1$ nanometre the width after a nanosecond would be 58 micrometres, a hundred and seventy times greater than the best one.

The quantity $\sqrt{\hbar t/m}$ limits the precision with which the position of a free body can be predicted from the knowledge of an earlier measurement of it. In the detectors of gravitational waves, where the positions of mirrors weighing tens of kilograms are compared, it constitutes a limit of which the design must take account.
```

## Problem: Why atoms do not collapse {#atomi}

Prove that the mean energy of a harmonic oscillator cannot be lower than $\hbar\omega/2$. Then estimate the radius of the hydrogen atom, supposing that an electron confined within the distance $r$ from the nucleus has a momentum of the order of $\hbar/r$.

```svolgimento
For the oscillator the mean values of $P^2$ and of $X^2$ are greater than or equal to $\Delta p^2$ and to $\Delta x^2$, from which they differ by the squares of the means. Hence

$$\langle H\rangle \geq \frac{\Delta p^2}{2m} + \frac{m\omega^2\Delta x^2}{2} \geq \omega\,\Delta x\,\Delta p \geq \frac{\hbar\omega}{2}.$$

The second step uses the inequality $a^2 + b^2 \geq 2ab$, the third the uncertainty relation. Equality requires that the state be a Gaussian centred at the origin, with $\Delta x^2 = \hbar/2m\omega$. The reasoning is rigorous, and lesson 8 will show that the smallest value is reached.

For the atom only an estimate is available. The energy of an electron at the distance $r$ from the nucleus is, with the stated hypothesis,

$$E(r) = \frac{\hbar^2}{2mr^2} - \frac{e^2}{4\pi\varepsilon_0r}.$$

As $r$ decreases the second term favours the approach, and the first, which grows more rapidly, prevents it. The derivative vanishes for

$$r = \frac{4\pi\varepsilon_0\hbar^2}{me^2} = 0.0529 \text{ nanometres}, \quad E = -\frac{\hbar^2}{2mr^2} = -13.6 \text{ electronvolts}.$$

The two values coincide with the Bohr radius and with the energy of the ground state, but the numerical coincidence depends on having chosen exactly $\hbar/r$ as the spread of the momentum, and only the order of magnitude is significant. The physical content is instead independent of the choice: a classical electron could lose energy without limit by approaching the nucleus, while here the energy possesses a minimum, and matter has a size determined by $\hbar$.
```

## Problem: Sequences with few elements {#pochi}

Prove (10) using Cauchy’s inequality, and verify the equality for the sequence that is 1 at the multiples of $r$ and 0 elsewhere, where $r$ is a divisor of $N$.

```svolgimento
Let $M$ be the greatest of the moduli $|\hat{f}_y|$. From the definition of the transform, the modulus of a sum does not exceed the sum of the moduli:

$$M \leq \frac{1}{\sqrt{N}}\sum_x |f_x|.$$

The sum contains $N_f$ terms different from zero. Writing it as the inner product of the list of the moduli and a list that is 1 in the same places, Cauchy’s inequality gives

$$\sum_x |f_x| \leq \sqrt{N_f}\,\Vert f\Vert.$$

The length of $f$ is equal to that of the transform, which has $N_{\hat{f}}$ terms different from zero, each with modulus at most $M$. Therefore $\Vert f\Vert = \Vert\hat{f}\Vert \leq \sqrt{N_{\hat{f}}}\,M$. Combining the three inequalities,

$$M \leq \sqrt{\frac{N_f\,N_{\hat{f}}}{N}}\;M,$$

and since $M$ is positive for a sequence different from zero, $N_f\,N_{\hat{f}} \geq N$.

The sequence that is 1 at the multiples of $r$ has $N/r$ elements different from zero. The coordinate $\hat{f}_y$ is proportional to the sum of $e^{-2\pi i ryj/N}$ for $j$ from 0 to $N/r - 1$, that is to the sum of the powers of a root of unity of order $N/r$. It is zero unless $y$ is a multiple of $N/r$, and the multiples of $N/r$ smaller than $N$ are $r$. The product is $(N/r) \cdot r = N$.

The number of the maxima of the transform is therefore equal to the period, and their distance is $N/r$. When the sequence is translated the moduli do not change, as lesson 4 of Algebra showed. The reading of any one of the maxima provides a multiple of $N/r$, from which one goes back to $r$.
```
