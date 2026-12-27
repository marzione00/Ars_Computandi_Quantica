---
titolo: The well and the energy levels
obiettivo: Derive the discrete levels of a confined particle, from the vibrating string to the double well that realises a two-state system.
simbolo: onda
fonti: J. le R. d’Alembert, Recherches sur la courbe que forme une corde tendue mise en vibration, 1747 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | F. Hund, Zur Deutung der Molekelspektren, 1927 | C. E. Cleeton, N. H. Williams, Electromagnetic Waves of 1.1 cm Wave-Length and the Absorption Spectrum of Ammonia, 1934 | J. P. Gordon, H. J. Zeiger, C. H. Townes, Molecular Microwave Oscillator and New Hyperfine Structure in the Microwave Spectrum of NH₃, 1954 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | R. Dingle, W. Wiegmann, C. H. Henry, Quantum States of Confined Carriers in Very Thin AlGaAs–GaAs–AlGaAs Heterostructures, 1974 | E. Merzbacher, The Early History of Quantum Tunneling, 2002 | T. Hayashi and others, Coherent Manipulation of Electronic States in a Double Quantum Dot, 2003 | Halliday, Resnick, Walker, §§16.7, 39.1–39.3
---
In the first lines of the memoir of January 1926 Erwin Schrödinger observed that in his theory integers appear with the same naturalness with which the number of the nodes of a vibrating string is an integer. The levels of the atom, which Bohr had had to postulate, became the eigenvalues of an equation, and the very title of the work presented quantisation as an eigenvalue problem. This lesson carries out the comparison in the case in which it is closest, that of a particle enclosed between two walls, and indicates its limits. From the well with impassable walls one then passes to that of finite depth and to two neighbouring wells, in which there appears for the first time, starting from mechanics, a system that behaves like a qubit.

Schrödinger’s equation is the one introduced in lesson 4; the crossing of a barrier was studied in lesson 6, and the matrix that will serve for the numerical calculations in lesson 7 of Algebra.

## The string fixed at its ends {#corda}

A stretched string of length $L$, fixed at its ends, is displaced transversely by an amount $u(x, t)$ that satisfies the equation derived by Jean le Rond d’Alembert in 1747,

$$\frac{\partial^2 u}{\partial t^2} = v^2\,\frac{\partial^2 u}{\partial x^2}, \quad u(0, t) = u(L, t) = 0,$$

where $v$ is the velocity with which waves travel along the string. As for the beads, one seeks the motions in which every point oscillates with the same frequency, $u(x, t) = \varphi(x)\,\cos\omega t$. Substituting, one finds that the form $\varphi$ must satisfy

$$-\frac{d^2\varphi}{dx^2} = \frac{\omega^2}{v^2}\,\varphi, \quad \varphi(0) = \varphi(L) = 0.$$

The operation that associates with a function the opposite of its second derivative is linear, and (2) asks for its eigenvectors among the functions that are zero at the ends. The solutions that vanish at $x = 0$ are proportional to $\sin(\omega x/v)$; the vanishing at $x = L$ imposes that $\omega L/v$ be an integer multiple of $\pi$, and one obtains the modes

$$\varphi_n(x) = \sin\frac{n\pi x}{L}, \quad \omega_n = n\,\frac{\pi v}{L}, \quad n = 1, 2, 3, \ldots$$

The differential equation admits every frequency, and the discrete values are selected by the two conditions at the ends. Daniel Bernoulli maintained that every motion of the string is a superposition of these modes; d’Alembert and Euler held that sinusoids could not represent an arbitrary form, and the controversy was made clear only after the works of Fourier, set out in lesson 4 of Algebra.

## The particle between two walls {#pareti}

Consider now a particle of mass $m$, free to move for $0 < x < L$ and held back by walls that it cannot pass. In a state of definite energy the wave function is the product of a spatial part $\varphi(x)$ by the factor $e^{-iEt/\hbar}$, where $\hbar = h/2\pi$, and Schrödinger’s equation becomes

$$-\frac{\hbar^2}{2m}\,\frac{d^2\varphi}{dx^2} = E\varphi, \quad \varphi(0) = \varphi(L) = 0.$$

Apart from the constants it is (2). The energy is necessarily positive: multiplying by $\varphi^*$ and integrating by parts between the two walls, where the function vanishes, one finds that $E$ is equal to $\hbar^2/2m$ times the integral of $|d\varphi/dx|^2$. The solutions, normalised in such a way that the overall probability is 1, are

$$\varphi_n(x) = \sqrt{\frac{2}{L}}\,\sin\frac{n\pi x}{L}, \quad E_n = \frac{\pi^2\hbar^2}{2mL^2}\,n^2.$$

The shapes coincide with those of the string, while the scale of the values is different, because the frequencies of the string grow as $n$ and the energies of the particle as $n^2$. The difference comes from the dependence on time, which in the equation of the string is of the second order and in Schrödinger’s of the first: the eigenvalue of the spatial operation, equal to $(n\pi/L)^2$ in both cases, is proportional to the square of the frequency in the first and to the frequency in the second. What oscillates is also different, a measurable displacement for the string and a probability amplitude for the particle.

```figura nome=scale
The first four frequencies of the string and the first four energies of the particle, referred to the lowest value.
```

That the lowest level has a non-zero energy is a consequence of the uncertainty relation of lesson 5, since a particle at rest would have an exactly determined momentum, and this is incompatible with the fact that its position is known to within $L$.

The numerical values explain why discreteness escapes common experience. For an electron in a well one nanometre wide $E_1$ is 0.376 electronvolts, and the passage from the second level to the first releases 1.13 electronvolts, which correspond to an infrared radiation of 1.1 micrometres. A grain of one microgram, moving at a velocity of one millimetre per second in a box one millimetre wide, is instead at a level with $n$ of the order of $3 \cdot 10^{18}$, and the relative distance from the next, about $2/n$, is beyond the reach of any instrument.

Wells of this type can be built, as was demonstrated in 1974 by Raymond Dingle, William Wiegmann and Charles Henry, of the Bell Laboratories, who enclosed a very thin layer of gallium arsenide between two layers of a compound in which the electrons have a greater energy, and in the absorption spectrum of light distinguished up to eight transitions between confined levels.

## The numerical calculation of the levels {#griglia}

The link with the lesson of Algebra becomes explicit when the levels are computed with a program. Divide the well into $N + 1$ intervals of length $a = L/(N+1)$, and let $\varphi_j$ be the value of the function at the point $x_j = ja$. The second derivative is approximated by comparing the central value with its two neighbours,

$$\frac{d^2\varphi}{dx^2} \approx \frac{\varphi_{j-1} - 2\varphi_j + \varphi_{j+1}}{a^2},$$

and (4) is transformed into the system of equations

$$\frac{\hbar^2}{2ma^2}\,K\boldsymbol{\varphi} = E\boldsymbol{\varphi},$$

where $K$ is the matrix of the beads, with 2 on the diagonal and $-1$ beside it. Its eigenvectors are sinusoids sampled at the $N$ points, and its eigenvalues $4\sin^2(n\pi/(2(N+1)))$. The ratio between the approximate energy and the exact one depends on the angle $\theta = n\pi/(2(N+1))$ alone, and is equal to $(\sin\theta/\theta)^2$.

| Interior points | First level | Second level | Third level |
|---|---|---|---|
| 3 | 0.950 | 0.811 | 0.615 |
| 7 | 0.987 | 0.950 | 0.890 |
| 15 | 0.997 | 0.987 | 0.971 |
| 63 | 0.9998 | 0.9992 | 0.9982 |

```figura nome=griglia
The third level computed with 3, 7 and 15 points. The amber line is the exact solution.
```

Three beads therefore reproduce the first level with an error of 5%, and when the number of intervals is doubled the error is reduced to about a quarter. If a potential $V(x)$ acts inside the well, its values $V(x_j)$ are added to the diagonal. The matrix remains symmetric, the spectral theorem ensures that the eigenvectors form a basis, and the procedure is the one by which levels are computed when a solution in formulas is impossible. The passage to the limit for infinite $N$ requires however the general form of the theorem, due to von Neumann, which in this course is only stated.

## The motion inside the well {#moto}

In a state of definite energy the probability density $|\varphi_n(x)|^2$ is constant in time, and no measurement of position detects any motion, which shows itself only in superpositions. Let the particle be prepared in the superposition, with equal weights, of the first two levels. The density at time $t$ is

$$|\psi(x, t)|^2 = \frac{\varphi_1^2 + \varphi_2^2}{2} + \varphi_1\varphi_2\,\cos\frac{(E_2 - E_1)\,t}{\hbar},$$

and its last term, due to interference, has opposite sign in the two halves of the well. The mean position oscillates around the centre with amplitude $16L/(9\pi^2)$, about 18% of the width, and with frequency $(E_2 - E_1)/h$. For the electron of the example the period is 3.7 femtoseconds.

```figura nome=oscillazione
The superposition of the first two levels during one period. The area under the curve is always 1.
```

Since the energies are integer multiples of $E_1$, after the time $h/E_1$ every factor $e^{-iE_nt/\hbar}$ has returned to 1, and any initial state is recomposed exactly. The property is shared by the string, which returns to its starting form after the time $2L/v$, and in both cases it depends on the particular succession of the eigenvalues. The three beads, whose frequencies have irrational ratios, do not possess it.

## A well of finite depth {#finita}

In real systems the walls have a finite height. To describe them assume that the potential is zero for $|x| < a$, with $a = L/2$, and equal to $V_0$ elsewhere, and look for the states with energy less than $V_0$. Inside, the solution is still a sinusoid, of wave number $k$; outside, as in the barrier of lesson 6, it is a decreasing exponential with constant $\kappa$, where

$$k = \frac{\sqrt{2mE}}{\hbar}, \quad \kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}.$$

The symmetry of the potential makes it possible to consider separately the even functions, proportional to $\cos kx$ in the well, and the odd ones, proportional to $\sin kx$. At $x = a$ both the function and its first derivative must match. Dividing the second condition by the first the constant of proportionality is eliminated, and for the even states there remains $k\,\tan ka = \kappa$. Having set

$$z = ka, \quad z_0 = \frac{a\sqrt{2mV_0}}{\hbar},$$

the conditions for the two types of state are

$$z\,\tan z = \sqrt{z_0^2 - z^2}, \quad -\frac{z}{\tan z} = \sqrt{z_0^2 - z^2}.$$

In the parameter $z_0$ width, depth and mass are combined. The left-hand side of the even condition grows from zero to infinity while $z$ goes from 0 to $\pi/2$, the right-hand side decreases from $z_0$, and a meeting point always exists, so that a symmetric well, however shallow, has at least one level. A further level is added every time $z_0$ exceeds a multiple of $\pi/2$.

For an electron in a well one nanometre wide and one electronvolt deep $z_0$ is 2.56, and there are two levels, with energies of 0.191 and 0.703 electronvolts, whereas between impassable walls the first would be at 0.376. The reduction has an evident cause in the form of the function, which is no longer forced to vanish at the walls and continues beyond them for a distance of the order of $1/\kappa$, here 0.22 nanometres. In the lowest level the probability of finding the electron outside the well, where its energy is smaller than the potential one and a classical particle cannot enter, is 5.8%.

```figura nome=pareti
The lowest level of an electron in a well one nanometre wide, for three depths. The heights of the walls are to scale with one another, the amplitude of the wave is arbitrary.
```

## Two wells and a two-state system {#doppia}

Place two wells equal to the preceding one side by side, separated by a barrier of thickness $b$. If the barrier is very thick, the lowest levels are two and have the same energy, one for each well. For a finite thickness the exponential tails overlap, and symmetry imposes that the states of definite energy be even or odd with respect to the centre. The two levels separate: the even one, $\ket{+}$, is lowered, the odd one, $\ket{-}$, is raised, and their distance $\Delta$ depends on the thickness of the barrier.

| Thickness of the barrier | Distance between the levels | Time of passage |
|---|---|---|
| 0.5 nm | 18.6 meV | 0.111 ps |
| 1.0 nm | 1.86 meV | 1.11 ps |
| 1.5 nm | 0.186 meV | 11.1 ps |
| 2.0 nm | 0.0186 meV | 111 ps |

Every half nanometre added divides the distance by ten, a factor equal to $e^{\kappa b}$ with $b$ of half a nanometre, and thus given by the same exponential that governs tunnelling.

As long as the energies in play are small with respect to the distance from the higher levels, the state of the particle remains a combination of the two lowest ones. It is then convenient to adopt as a basis their sum and difference,

$$\ket{s} = \frac{\ket{+} + \ket{-}}{\sqrt{2}}, \quad \ket{d} = \frac{\ket{+} - \ket{-}}{\sqrt{2}},$$

which represent the particle localised in the left-hand well and in the right-hand one. Identifying the two localised states with $\ket{0}$ and $\ket{1}$, those of definite energy are the states $\ket{+}$ and $\ket{-}$ that will be met in module 1, and the notation was chosen for this reason. Denoting by $E_0$ the mean of the two energies, the energy operator has in this basis the matrix

$$H = \pmatrix{E_0 & -\Delta/2 \\ -\Delta/2 & E_0} = E_0 I - \frac{\Delta}{2}X,$$

where $X$ is the matrix that exchanges the two states. If the particle is initially on the left, after a time $t$ the two terms of $\ket{s}$ have acquired phases that differ by $\Delta t/\hbar$, and the probability of finding it on the right is

$$P_d(t) = \left|\frac{1 - e^{-i\Delta t/\hbar}}{2}\right|^2 = \sin^2\frac{\Delta t}{2\hbar}.$$

When the time $h/(2\Delta)$, reported in the last column of the table, has elapsed, the passage is complete, and then it is repeated in the opposite sense.

```figura nome=doppia
The two lowest states of a double well, with the barrier of half a nanometre, and the motion of their superposition.
```

Friedrich Hund described this mechanism in 1927, in a study of the spectra of molecules that contains the first application of tunnelling. The best-known example is ammonia, in which the nitrogen atom can stay on one or the other side of the plane of the three hydrogen atoms. The distance between the two levels corresponds to a frequency close to 24 gigahertz, measured by Claud Cleeton and Neal Williams in 1934, and to a time of passage of 21 picoseconds; on this pair of levels the first maser operated in 1954. In 2003 Toshiaki Hayashi and his collaborators realised the double well with two quantum dots, small regions of a semiconductor in which an electron can be confined, and controlled its passage with voltage pulses, assigning to the two localised states the function of 0 and 1.

The only difference with respect to a qubit of the laboratory is the name of the states. The evolution generated by (13) is, up to a common phase, a rotation about the X axis by an angle $\Delta t/\hbar$, which the program reproduces for a third of the time of passage.

```esempio vista=spheres
// Simulates a particle in a double well: 0 denotes the left-hand well, 1 the right-hand one.

// The particle is initially on the left.
qubit buca;
// Lets the energy of (13) act for a third of the time of passage.
rx(pi / 3) buca;
```
```uscita
0 3/4
1 1/4
```

The experiment computes the levels of a double well with the matrix of (7), and shows the motion of a particle placed on the left.

```esperimento nome=buche
```

## The classical counterpart {#classico}

A double well is also the model by which Rolf Landauer represented, in the article of 1961 cited in module 0, a memory element: a particle in a potential with two minima is worth 0 if it is on the left and 1 if it is on the right. The same physical system can therefore keep a bit or realise a qubit, and the distinction depends on the regime in which it is made to operate.

In the classical case the particle is in contact with a warm environment, and can surmount the barrier at random. Let $\gamma$ be the probability of passage in the unit of time, equal in the two directions. The probability $p$ of finding it on the right satisfies $dp/dt = \gamma(1 - p) - \gamma p$, and starting from the left one has

$$p(t) = \frac{1 - e^{-2\gamma t}}{2}.$$

For short times the classical probability grows as $\gamma t$ and the quantum one as $(\Delta t/2\hbar)^2$; later the former settles at the value 1/2, which is equivalent to the loss of the bit, while the latter reaches 1 and returns to zero. In the language of eigenvalues, the stochastic matrix that describes the classical case has eigenvalues 1 and $e^{-2\gamma t}$, the second of which tends to zero, and the unitary one has two eigenvalues of modulus 1. A memory requires that $1/\gamma$ be of years, and hence high barriers; a qubit requires that $\Delta$ be adjustable from outside and that the contact with the environment be negligible for the time of the computation, two requirements whose conflict will be examined in module 1.

The numerical procedure of the lesson also makes it possible to recognise when classical simulation becomes burdensome. For one particle on $N$ points the matrix has few non-zero elements, and the levels are calculated rapidly. For $q$ particles the wave function depends on $q$ coordinates, the points of the grid become $N^q$, and with a hundred points and ten particles they are already $10^{20}$. Richard Feynman made use of this difficulty in 1981 to propose a computer that would itself be a quantum system.

## Problem: A third of the well {#terzo}

A particle is at the level $n$ of a well of width $L$ with impassable walls. Compute the probability of finding it in the first third of the well, examine the cases $n = 1$, $2$ and $3$, and compare the result for large $n$ with that of a classical particle.

```svolgimento
The probability is the integral of the density between 0 and $L/3$:

$$P_n = \frac{2}{L}\int_0^{L/3} \sin^2\frac{n\pi x}{L}\,dx.$$

One uses the identity $\sin^2\alpha = (1 - \cos 2\alpha)/2$. The first term gives $1/3$. The second is

$$-\frac{1}{L}\int_0^{L/3}\cos\frac{2n\pi x}{L}\,dx = -\frac{1}{2n\pi}\,\sin\frac{2n\pi}{3},$$

and hence

$$P_n = \frac{1}{3} - \frac{1}{2n\pi}\,\sin\frac{2n\pi}{3}.$$

For $n = 1$ the sine is $\sqrt{3}/2$, and $P_1 = 1/3 - \sqrt{3}/(4\pi)$, about 0.196: in the lowest level the particle stays preferably at the centre. For $n = 2$ the sine is $-\sqrt{3}/2$, and $P_2 = 1/3 + \sqrt{3}/(8\pi)$, about 0.402, because one of the two maxima, at $L/4$, falls in the first third. For $n = 3$ the sine vanishes and $P_3 = 1/3$; the density has three equal maxima, one for every third.

A classical particle that bounces between the walls at constant speed spends in every stretch a time proportional to its length, and the probability is $1/3$. The deviation of the quantum formula is at most $1/(2n\pi)$, and tends to zero as $n$ increases. The agreement concerns the mean over an interval of fixed length; the density at the single points continues to oscillate between 0 and $2/L$.
```

## Problem: A shallow well {#poco_profonda}

Compute the energy of the only level of an electron in a well one nanometre wide and 0.1 electronvolts deep, given that $\sqrt{2m \cdot 1\,\text{eV}}/\hbar = 5.123$ nm⁻¹. Then show that, when $z_0$ is very small, the level lies below the edge of the well by an amount close to $V_0 z_0^2$.

```svolgimento
With $a = 0.5$ nanometres one has $z_0 = 0.5 \cdot 5.123 \cdot \sqrt{0.1} = 0.810$, smaller than $\pi/2$. There is therefore a single level, even, which solves $z\,\tan z = \sqrt{z_0^2 - z^2}$ with $z_0^2 = 0.656$.

One proceeds by trial, narrowing the interval in which the difference between the two sides changes sign.

| $z$ | $z\,\tan z$ | $\sqrt{z_0^2 - z^2}$ |
|---|---|---|
| 0.600 | 0.410 | 0.544 |
| 0.700 | 0.590 | 0.408 |
| 0.640 | 0.477 | 0.497 |
| 0.650 | 0.494 | 0.483 |
| 0.647 | 0.489 | 0.487 |

The solution is $z \approx 0.6466$. Since the energy is proportional to the square of $z$, and $z = z_0$ would correspond to $V_0$,

$$E = V_0\,\frac{z^2}{z_0^2} = 0.1 \cdot \frac{0.4181}{0.6562} \approx 0.0637\,\text{eV}.$$

When $z_0$ is very small $z$ is small too, and the tangent can be replaced by its argument. The equation becomes $z^4 = z_0^2 - z^2$. The left-hand side is much smaller than $z^2$, so that to a first approximation $z^2 = z_0^2$; substituting this value in the left-hand side one has $z_0^2 - z^2 \approx z_0^4$. The distance of the level from the edge is then

$$V_0 - E = V_0\,\frac{z_0^2 - z^2}{z_0^2} \approx V_0 z_0^2.$$

The level exists for every depth, and approaches the edge as the square of $V_0$, since $z_0^2$ is in its turn proportional to $V_0$. In the well of the problem $z_0$ is not small, and the approximation, which would give 0.066 electronvolts below the edge instead of 0.036, is inadequate.
```

## Problem: Two different wells {#diverse}

Let the two wells have slightly different depths, so that the particle possesses on the left an energy greater by $\varepsilon$ than on the right. Write the energy operator in the basis of the localised states, find its eigenvalues and compute the greatest probability of passage.

```svolgimento
Neglecting the mean of the energies, which produces a common phase, the matrix is

$$H = \frac{1}{2}\pmatrix{\varepsilon & -\Delta \\ -\Delta & -\varepsilon}.$$

The trace is zero and the determinant is $-(\varepsilon^2 + \Delta^2)/4$. Having set $\Omega = \sqrt{\varepsilon^2 + \Delta^2}$, the eigenvalues are $\pm\Omega/2$: the distance between the levels is $\Omega$, and cannot fall below $\Delta$.

For the evolution observe that $H^2 = (\Omega^2/4)\,I$, as is verified with a product. In the series of the exponential $e^{-iHt/\hbar}$ the even powers are then multiples of the identity matrix and the odd ones multiples of $H$, and adding the two parts one finds

$$e^{-iHt/\hbar} = \cos\frac{\Omega t}{2\hbar}\,I - i\,\frac{2H}{\Omega}\,\sin\frac{\Omega t}{2\hbar}.$$

The amplitude of the passage from left to right is the element of the second row and of the first column, which is $i(\Delta/\Omega)\,\sin(\Omega t/2\hbar)$. The probability is therefore

$$P_d(t) = \frac{\Delta^2}{\varepsilon^2 + \Delta^2}\,\sin^2\frac{\Omega t}{2\hbar},$$

and its maximum is $\Delta^2/(\varepsilon^2 + \Delta^2)$. With $\varepsilon = 0$ one finds (14) of the lesson again. With $\varepsilon = \Delta$ the maximum is $1/2$; with $\varepsilon = 10\Delta$ it is $1/101$, less than 1%, and the particle remains in practice where it is.

From this one obtains the way to control the passage. For the barrier of one nanometre $\Delta$ is 1.86 millielectronvolts, and a difference of 18.6 millielectronvolts between the two wells, obtainable with an electric field, is enough to block it; by removing it for the time $h/(2\Delta)$ the particle is transferred. The experiment of 2003 was carried out according to this scheme, and the same expression will reappear in lesson 10 for a spin in a rotating magnetic field.
```
