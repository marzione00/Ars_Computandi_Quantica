---
titolo: Spin
obiettivo: Study the motion of a spin in a magnetic field, from precession to resonance, and show that every two-level system obeys the same equations.
simbolo: magnete
fonti: G. E. Uhlenbeck, S. Goudsmit, Ersetzung der Hypothese vom unmechanischen Zwang, 1925 | L. H. Thomas, The Motion of the Spinning Electron, 1926 | W. Pauli, Zur Quantenmechanik des magnetischen Elektrons, 1927 | I. I. Rabi, Space Quantization in a Gyrating Magnetic Field, 1937 | I. I. Rabi, J. R. Zacharias, S. Millman, P. Kusch, A New Method of Measuring Nuclear Magnetic Moment, 1938 | F. Bloch, Nuclear Induction, 1946 | N. F. Ramsey, A New Molecular Beam Resonance Method, 1949 | R. P. Feynman, F. L. Vernon, R. W. Hellwarth, Geometrical Representation of the Schrödinger Equation for Solving Maser Problems, 1957 | H. Rauch and others, Verification of Coherent Spinor Rotation of Fermions, 1975 | S. A. Werner, R. Colella, A. W. Overhauser, C. F. Eagen, Observation of the Phase Shift of a Neutron Due to Precession in a Magnetic Field, 1975 | S. L. Braunstein and others, Separability of Very Noisy Mixed States and Implications for NMR Quantum Computing, 1999 | Halliday, Resnick, Walker, §§11.9, 28.7, 28.8, 40.2, 40.3 | Zee, pp. 244–260 | Haroche, Raimond, §3.3
---
In 1925 the spectra of atoms required for every electron one more quantum number, capable of two values only, which lacked an interpretation. Ralph Kronig thought of a rotation of the electron about itself, and Wolfgang Pauli dissuaded him. In October George Uhlenbeck and Samuel Goudsmit published the same idea: the electron has an angular momentum of its own, equal to $\hbar/2$, and behaves like a small magnet. A discrepancy of a factor 2 was eliminated by Llewellyn Thomas in the first months of 1926, and Pauli, convinced by the argument, gave in 1927 the theory that is still used, in which the representation of a rotating sphere is abandoned and only the name *spin* remains of it.

For quantum computation the spin is the reference case, being the simplest possible system, with only two distinguishable states, and the way of controlling it, found by Isidor Rabi in the 1930s, is the one by which qubits of every type are controlled today.

## A magnetic gyroscope {#giroscopio}

The axis of an inclined top describes a cone about the vertical, because the weight exerts a torque perpendicular to the axis, and the angular momentum, instead of decreasing, changes direction. A magnet that possesses an angular momentum $\mathbf{s}$ and a proportional magnetic moment, $\boldsymbol{\mu} = \gamma\mathbf{s}$, behaves in the same way in a magnetic field $\mathbf{B}$:

$$\frac{d\mathbf{s}}{dt} = \gamma\,\mathbf{s} \times \mathbf{B}.$$

The length of $\mathbf{s}$ and the angle with the field remain constant, and the vector rotates around $\mathbf{B}$ with angular frequency $\omega_0 = \gamma B$, called the Larmor frequency. This **precession** has the same speed whatever the inclination. The constant $\gamma$ is proper to each particle: for the electron, in absolute value, $\gamma/2\pi$ is 28.0 gigahertz per tesla, for the proton 42.6 megahertz per tesla.

## An angular momentum with two values {#due_valori}

Quantum angular momentum is defined by the properties of rotations. Since two rotations about different axes do not commute, as lesson 8 of Algebra showed, neither do the operators that generate them, that is, the three components of the angular momentum, for which the relations that lesson 1 found with the Poisson brackets hold, multiplied by $i\hbar$ according to Dirac’s rule:

$$[S_x, S_y] = i\hbar S_z, \quad [S_y, S_z] = i\hbar S_x, \quad [S_z, S_x] = i\hbar S_y.$$

From these equalities alone the possible values descend, by a reasoning similar to that of the oscillator and carried out in the first exercise. A component can take the values from $-j\hbar$ to $j\hbar$, at a distance $\hbar$ from one another, where $2j$ is an integer. The integer values of $j$ describe the motion of a particle around a centre; the half-integer ones are compatible with (2), and the smallest is realised by the electron, by the proton and by the neutron. For $j = 1/2$ the values are two, and the operators are the Pauli matrices multiplied by $\hbar/2$:

$$S_x = \frac{\hbar}{2}X, \quad S_y = \frac{\hbar}{2}Y, \quad S_z = \frac{\hbar}{2}Z.$$

The component along a direction $\mathbf{n}$ is $\frac{\hbar}{2}\,\mathbf{n} \cdot \boldsymbol{\sigma}$, and its values are still $\pm\hbar/2$, however the direction is chosen. A spin oriented with certainty along $\mathbf{n}$, measured along a direction that forms with it an angle $\theta$, gives the positive value with probability $\cos^2(\theta/2)$. The mean value is $\frac{\hbar}{2}\cos\theta$, the projection that would be expected of a vector, and no single measurement provides it.

## Precession {#precessione}

The energy of a magnet in the field is $-\boldsymbol{\mu} \cdot \mathbf{B}$. With the field along $z$ the Hamiltonian and the evolution are

$$H = -\frac{\hbar\omega_0}{2}\,Z, \quad U(t) = e^{i\omega_0tZ/2}.$$

There are two levels, $\hbar\omega_0$ apart, and the evolution is a rotation about $z$ by an angle $-\omega_0t$. Ehrenfest’s theorem, applied to (2), gives for the mean values exactly (1): since the Hamiltonian is linear in the components, the mean of the forces coincides with the force computed on the mean values, and the vector of the mean values moves like a classical spinning top.

```figura nome=precessione
A spin inclined by 60 degrees with respect to the field, which is vertical. The shadow on the plane has constant length.
```

The component along the field is constant, and a measurement of it always gives the same probabilities, 3/4 and 1/4 in the figure. The horizontal components oscillate, and in a coil placed beside a great number of spins they induce a voltage. Felix Bloch and, independently, Edward Purcell reported in 1946 that they had observed the signal of nuclei, and the technique gave rise to the apparatus for magnetic resonance. In a field of 3 teslas, typical of the hospital ones, the protons of water precess at 128 megahertz.

## The period of two turns {#due_giri}

When $\omega_0t = 2\pi$ the vector of the mean values has completed a turn, and (4) gives $U = -I$. The state has changed sign, and only after two turns is it the starting one. Since a common phase is unobservable, to detect it one must compare the spin that has rotated with one that has not.

The comparison can be carried out with the interferometer of module 1. In 1975 two groups, that of Helmut Rauch in Vienna and that of Samuel Werner in America, divided a beam of neutrons in a silicon crystal, made one of the two parts cross a magnetic field and reunited them. The intensity at the exit is proportional to

$$I(\theta) = \frac{1}{2}\left(1 + \cos\frac{\theta}{2}\right),$$

where $\theta$ is the angle of precession. After a complete turn the beam is extinguished, and returns to full intensity after two. A measurement of 1978 found for the period 716.8 degrees, with an uncertainty of 3.8, in agreement with the 720 predicted.

```figura nome=giri
The intensity at the exit of the interferometer as the angle of precession varies. On the circle the direction of the spin, seen from above.
```

## Resonance {#risonanza}

To take a spin from one level to the other a constant field is insufficient, since it produces only a precession and leaves unchanged the component along its own direction. Rabi found in 1937 that what is needed is a weak field, perpendicular to the first, that turns together with the spin. The Hamiltonian becomes

$$H = -\frac{\hbar\omega_0}{2}\,Z - \frac{\hbar\Omega}{2}\left(X\cos\omega t - Y\sin\omega t\right),$$

where $\omega$ is the angular frequency of the rotating field and $\Omega$ measures its intensity. It depends on time, and the dependence is eliminated by observing the system from a frame that rotates with the field. Set $\ket{\psi} = e^{i\omega tZ/2}\ket{\chi}$; substituting in Schrödinger’s equation one finds that $\ket{\chi}$ evolves according to the constant operator

$$H' = -\frac{\hbar}{2}\left(\delta Z + \Omega X\right), \quad \delta = \omega_0 - \omega.$$

The rotation of the frame has almost cancelled the principal field, of which the difference $\delta$ remains, and the weak field has become important. The evolution is a rotation about the axis of direction $(\Omega, 0, \delta)$ with velocity $\sqrt{\Omega^2 + \delta^2}$, and the probability of finding in $\ket{1}$ a spin that started from $\ket{0}$ is

$$P_1(t) = \frac{\Omega^2}{\Omega^2 + \delta^2}\,\sin^2\frac{\sqrt{\Omega^2 + \delta^2}\;t}{2}.$$

It is the expression that lesson 7 had found for two different wells. At resonance, $\delta = 0$, the passage is complete after the time $\pi/\Omega$, however weak the field may be; with $\delta = 3\Omega$ the probability does not exceed one tenth.

```figura nome=spirale
The path of the spin during the signal, seen by an observer at rest. The precession is ten times faster than the rotation produced by the weak field.
```

Rabi and his collaborators applied the method to nuclei in 1938, making the field vary until a beam of molecules showed a sudden decrease. To control a qubit one fixes the frequency and regulates the duration: the signal that acts for the time $t$ realises a rotation by an angle $\Omega t$ about a horizontal axis, chosen by means of the phase of the signal itself. An electron spin in a field of 0.18 teslas has a frequency of 5 gigahertz, the same as the circuits of lesson 8, and a rotating field of 36 microteslas reverses it in half a microsecond.

```esperimento nome=risonanza
```

## Every two-level system {#universale}

A Hermitian matrix of order 2 is always a combination of $I$, $X$, $Y$ and $Z$ with real coefficients. The energy of any system, if only two levels are accessible, can therefore be written

$$H = E_0I - \frac{\hbar}{2}\,\boldsymbol{\omega} \cdot \boldsymbol{\sigma},$$

and its probabilities evolve like those of a spin in a field $\boldsymbol{\omega}$, even though none of the quantities may have anything to do with a magnet. Richard Feynman, Frank Vernon and Robert Hellwarth made of it a general method in 1957, with the maser in mind.

| System | $\ket{0}$ and $\ket{1}$ | Component along $z$ | Component along $x$ |
|---|---|---|---|
| Spin | upwards and downwards | constant field | rotating field |
| Double well, lesson 7 | on the left and on the right | difference of depth | passage by tunnelling |
| Transmon, lesson 8 | no quantum and one quantum | difference of the levels | microwave signal |
| Interferometer, module 1 | first and second path | difference of length | beam splitter |

Norman Ramsey found in 1949 that two short signals, separated by a wait, are preferable to a long one: the first brings the spin to the horizon, the wait $T$ lets the angle $\delta T$ grow, the second converts it into a probability, $P_1 = \cos^2(\delta T/2)$. The program simulates one of them with $\delta T = 2\pi/3$.

```esempio vista=spheres
// Compares the frequency of a signal with that of a spin, according to Ramsey’s method.

// The spin starts from level 0.
qubit spin;
// The first signal takes it to the horizon.
rx(pi/2) spin;
// During the wait the difference of frequency makes it rotate by a third of a turn.
rz(-2 * pi / 3) spin;
// The second signal transforms the angle into a probability.
rx(pi/2) spin;
```
```uscita
0 3/4
1 1/4
```

The precision depends only on the duration of the wait, and by this procedure the signal is kept in agreement with the atom in the clocks that since 1967 have defined the second, counting 9 192 631 770 oscillations between two levels of the caesium atom.

## The classical counterpart {#classico}

Formula (1) is a classical equation, and an isolated spin is simulated with three numbers. For $N$ spins that do not interact $3N$ are enough; if they interact, the state can become entangled, and the postulate of composite systems requires $2^N$ of them. This difference was discussed in connection with the first quantum computers.

Between 1998 and 2001 algorithms with few qubits, up to the factorisation of 15, were carried out with magnetic resonance on molecules in solution. At room temperature the two levels of a nucleus are occupied in almost equal measure: for a proton in 3 teslas the difference between the probabilities is one part in a hundred thousand. In 1999 Samuel Braunstein and five other authors proved that states so close to complete disorder can always be described as mixtures of independent spins, so that in those experiments entanglement was absent at every instant. The dynamics was the one prescribed by the gates, and for simulating it with a great number of nuclei no efficient classical method was known; it remained doubtful whether one could speak of quantum computing in the full sense. The question of which resource is responsible for the advantage, which arose on that occasion, will be taken up several times in the following modules.

## Problem: The possible values of an angular momentum {#momento}

Prove, using only (2), that the values of $S_z$ are $m\hbar$ with $m = -j, -j + 1, \ldots, j$, and that $2j$ is an integer.

```svolgimento
Set $\hbar = 1$. The operator $S^2 = S_x^2 + S_y^2 + S_z^2$ commutes with the three components. For $S_z$ one has in fact $[S_x^2, S_z] = -i(S_xS_y + S_yS_x)$ and $[S_y^2, S_z] = i(S_xS_y + S_yS_x)$, which cancel. There exists therefore a basis of eigenvectors common to $S^2$ and to $S_z$; let $\ket{m}$ be one of them, of length 1, with eigenvalues $\lambda$ and $m$.

Define $S_+ = S_x + iS_y$ and $S_- = S_x - iS_y$, each the adjoint of the other. From (2)

$$[S_z, S_\pm] = \pm S_\pm, \quad S_-S_+ = S^2 - S_z^2 - S_z.$$

The first equality shows that $S_+\ket{m}$, if it is not zero, is an eigenvector of $S_z$ with value $m + 1$, and the second provides the square of its length, $\lambda - m(m + 1)$. In the same way $S_-\ket{m}$ has value $m - 1$ and square of the length $\lambda - m(m - 1)$.

Lengths cannot be negative, and hence the ascent must end. Let $j$ be the highest value: for it $\lambda = j(j + 1)$. The descent too must end, at a value $m'$ for which $\lambda = m'(m' - 1)$. The equation $m'(m' - 1) = j(j + 1)$ has the solutions $m' = -j$ and $m' = j + 1$, and the second is excluded. From the highest value to the lowest one descends by one unit at a time, and the distance $2j$ is an integer.

The reasoning is the one used for the oscillator, with the difference that the ladder ends on both sides. Half-integer values have no correspondence with a motion in space, because a wave function that depends on an angle must return to itself after a turn, which imposes an integer $m$, while a state with $j = 1/2$ changes sign.
```

## Problem: The precision of a clock {#orologio}

A signal of intensity $\Omega$ and duration $\pi/\Omega$ reverses a spin at resonance. Compute for which $\delta$ the probability vanishes for the first time. Compare with Ramsey’s method, in which the signals are extremely short and the wait is $T$, and assess the width in frequency for $T$ equal to half a second.

```svolgimento
With $t = \pi/\Omega$ the sine of (8) vanishes when $\sqrt{\Omega^2 + \delta^2}\,\pi/2\Omega = \pi$, that is for $\delta^2 = 3\Omega^2$. As a function of the duration, $\delta = \sqrt{3}\,\pi/t$.

With Ramsey’s method $P_1 = \cos^2(\delta T/2)$, which vanishes for $\delta = \pi/T$. For equal overall time the first fringe is narrower by a factor 1.73. The greater advantage, however, consists in stability, since during a long signal every variation of the intensity or of the field along the path alters the result, while during the wait only the difference of frequency acts, and the final angle depends on its average.

In frequency, $\delta = 2\pi\,\Delta\nu$, and the distance between the maximum and the first zero is $\Delta\nu = 1/2T$. With $T = 0.5$ seconds it is one hertz, on a signal of 9.19 gigahertz: the relative width is about $10^{-10}$. The centre of the fringe is determined with a precision much greater than its width by repeating the measurement, with an error that decreases as the inverse of the root of the number of repetitions.

The precision increases further if the spins are entangled: when $N$ of them are prepared so that their phases add up, the angle grows as $N\delta T$, and the fringe narrows by $N$ times instead of by $\sqrt{N}$. Phase estimation, in module 5, makes use of the same principle, increasing the waiting time of one qubit in place of the number of qubits.
```

## Problem: A turn for neutrons {#neutroni}

A slow neutron, with a wavelength of 0.18 nanometres, passes through a magnetic field that extends for one centimetre. Compute the field that makes it rotate by one turn, given that $\gamma = 1.83 \cdot 10^8$ radians per second per tesla and that $h/m = 3.96 \cdot 10^{-7}$ square metres per second. Then compute the intensity when the neutrons have spins oriented at random.

```svolgimento
The velocity is $v = h/m\lambda = 3.96 \cdot 10^{-7}/1.8 \cdot 10^{-10} = 2200$ metres per second, and the centimetre is travelled in 4.5 microseconds. The angle is $\theta = \gamma Bt$, and for one turn

$$B = \frac{2\pi v}{\gamma\ell} = \frac{2\pi \cdot 2200}{1.83 \cdot 10^8 \cdot 0.01} = 7.5 \cdot 10^{-3} \text{ tesla}.$$

It is a modest field, about a hundred and fifty times that of the Earth.

For the intensity consider first a spin oriented along the field, in the state $\ket{0}$. Formula (4) multiplies it by $e^{i\theta/2}$, and when the two halves of the beam are brought together, with equal amplitudes, the intensity is $|1 + e^{i\theta/2}|^2/4 = \frac{1}{2}(1 + \cos\frac{\theta}{2})$. For an opposite spin the phase is $e^{-i\theta/2}$, and the intensity is the same. A spin in any state $\alpha\ket{0} + \beta\ket{1}$ has an intensity equal to the sum of the two, with weights $|\alpha|^2$ and $|\beta|^2$, and gives (5) again.

The result does not depend on the orientation, and the neutrons can be oriented at random, as they were in the experiments of 1975. A spin perpendicular to the field completes a turn that could be followed with an instrument; a parallel spin does not move at all. The change of sign is common to both, and belongs to the operation of rotation more than to the state that undergoes it.
```
