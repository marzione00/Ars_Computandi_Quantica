---
titolo: Step and barrier
obiettivo: Compute the reflection and the transmission of a particle that meets a jump of the potential, and derive the exponential law of tunnelling.
simbolo: bivio
fonti: H. Geiger, J. M. Nuttall, The Ranges of the α Particles from Various Radioactive Substances and a Relation between Range and Period of Transformation, 1911 | F. Hund, Zur Deutung der Molekelspektren, 1927 | L. Nordheim, Zur Theorie der thermischen Emission und der Reflexion von Elektronen an Metallen, 1928 | R. H. Fowler, L. Nordheim, Electron Emission in Intense Electric Fields, 1928 | G. Gamow, Zur Quantentheorie des Atomkernes, 1928 | R. W. Gurney, E. U. Condon, Quantum Mechanics and Radioactive Disintegration, 1929 | D. Kahng, S. M. Sze, A Floating Gate and Its Application to Memory Devices, 1967 | G. Binnig, H. Rohrer, C. Gerber, E. Weibel, Tunneling through a Controllable Vacuum Gap, 1982 | T. Kadowaki, H. Nishimori, Quantum Annealing in the Transverse Ising Model, 1998 | E. Merzbacher, The Early History of Quantum Tunneling, 2002 | S. V. Isakov and others, Understanding Quantum Tunneling through Quantum Monte Carlo Simulations, 2016 | L. D. Landau, E. M. Lifshitz, Quantum Mechanics, §25 | Halliday, Resnick, Walker, §§38.8, 38.9
---
In 1911 Hans Geiger and John Nuttall found a relation between the lifetime of radioactive substances and the distance travelled in air by the α particles that they emit: the more energetic the particle, the shorter the life of the nucleus. The dependence is very steep, since to energies between 4 and 9 megaelectronvolts there correspond times ranging from thousands of millions of years to a fraction of a microsecond. It remained moreover obscure how the particle could get out, since its energy was lower than that necessary to surmount the electric repulsion that surrounds the nucleus.

The explanation came in 1928, from George Gamow and, independently, from Ronald Gurney and Edward Condon. They applied Schrödinger’s equation to a particle enclosed by a barrier, and found that the wave continues even where the classical particle cannot arrive. Friedrich Hund had already met the phenomenon the year before while studying molecules, and Lothar Nordheim had computed the reflection of electrons at the surface of a metal. The lesson proceeds in the same order: first a single jump of the potential, then a barrier, finally the consequences that are drawn from it for devices and for computation.

## The step {#gradino}

Let the potential be zero for $x < 0$ and equal to $V_0$ for $x > 0$, and let a particle of energy $E$ greater than $V_0$ come from the left. Where the potential is constant the stationary states are superpositions of waves, with wave numbers

$$k_1 = \frac{\sqrt{2mE}}{\hbar}, \quad k_2 = \frac{\sqrt{2m(E - V_0)}}{\hbar}.$$

On the left there are the incident wave, to which amplitude 1 can be assigned, and a reflected wave; on the right only a wave that moves away:

$$\varphi(x) = e^{ik_1x} + r\,e^{-ik_1x} \text{ for } x < 0, \quad \varphi(x) = t\,e^{ik_2x} \text{ for } x > 0.$$

The conditions at $x = 0$ are read in the equation itself. Since $V$ is finite, the second derivative of $\varphi$ is finite, so that $\varphi$ and its first derivative are continuous. There result the equations $1 + r = t$ and $k_1(1 - r) = k_2t$, already written in lesson 2 for the knot that joins two strings, with the same solution:

$$r = \frac{k_1 - k_2}{k_1 + k_2}, \quad t = \frac{2k_1}{k_1 + k_2}.$$

The probabilities are obtained from the current of lesson 4, which in a stationary state is the same at every point. The incident current is $\hbar k_1/m$, the transmitted one $\hbar k_2|t|^2/m$, and their ratios give the **reflection** $R$ and the **transmission** $T$:

$$R = \left(\frac{k_1 - k_2}{k_1 + k_2}\right)^2, \quad T = \frac{4k_1k_2}{(k_1 + k_2)^2}, \quad R + T = 1.$$

The square of $t$ by itself is not a probability, and can exceed 1: beyond the step the particle is slower, stays there longer, and the density increases in proportion.

Whereas a classical particle with sufficient energy would always pass, a part of the wave turns back, 2.9% if the energy is twice the step, and the same happens when the step is downwards: if the kinetic energy becomes nine times greater, $k_2 = 3k_1$ and the reflection is 25%. Formula (4) also presents a difficulty, because it depends only on the ratio between $E$ and $V_0$; the constant $\hbar$ cancels out, and the classical limit seems lost.

The cause is the hypothesis of an instantaneous jump, which is steeper than any wavelength. If the potential rises gradually, according to the law $V(x) = V_0/(1 + e^{-x/a})$, the equation is still solved exactly, with a calculation that is found in the treatise of Landau and Lifshitz, and the reflection becomes

$$R = \left(\frac{\sinh \pi(k_1 - k_2)a}{\sinh \pi(k_1 + k_2)a}\right)^2.$$

For very small $a$ one finds (4) again, while for $a$ large with respect to the wavelength $R$ decreases as $e^{-4\pi k_2a}$. With an electron of 1.2 electronvolts and a step of 1 electronvolt the reflection passes from the 17.7% of the sharp jump to 4.4% for $a = 0.1$ nanometres and to 0.3% for $a = 0.2$. A sphere that meets a slope travels an enormous number of wavelengths, and the reflection disappears. It is the same criterion that in lesson 3 separated the optics of rays from that of waves.

## Beyond the classical limit {#totale}

If $E$ is smaller than $V_0$ the second of (1) gives an imaginary number, $k_2 = i\kappa$, and the formulas remain valid with

$$\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \quad r = \frac{k_1 - i\kappa}{k_1 + i\kappa}, \quad \varphi(x) = t\,e^{-\kappa x} \text{ for } x > 0.$$

The numerator and the denominator of $r$ are conjugates, $|r| = 1$, and the particle is always reflected, as classical mechanics requires. The wave function penetrates nevertheless into the forbidden region for a distance of the order of $1/\kappa$, and the current there is zero, because up to a constant factor the function is real. For an electron that lacks one electronvolt $1/\kappa$ is about 0.2 nanometres. As long as the step is unlimited this tail has no effects on the reflection; it will have some if the forbidden region ends.

```figura nome=gradino
The probability density of an electron of 1 electronvolt that comes from the left, for four heights of the step. In grey the potential.
```

## The barrier {#barriera}

Let now $V = V_0$ only between $0$ and $b$, and zero elsewhere. To obtain a procedure that holds for any sequence of stretches with constant potential, observe that in each of them the equation is linear and of the second order, and that the pair formed by $\varphi$ and $\varphi'$ at the beginning determines the pair at the end. For a stretch of length $b$ in which $E < V_0$ one finds

$$\pmatrix{\varphi(b) \\ \varphi'(b)} = M\pmatrix{\varphi(0) \\ \varphi'(0)}, \quad M = \pmatrix{\cosh\kappa b & \frac{1}{\kappa}\sinh\kappa b \\ \kappa\sinh\kappa b & \cosh\kappa b}.$$

It is the **transfer matrix**. When $E > V_0$ the hyperbolic functions are replaced by circular ones, and for several consecutive stretches the respective matrices are multiplied. The determinant is 1 in every case, which is equivalent to the conservation of the current.

On the left of the barrier the pair is $1 + r$ and $ik(1 - r)$, on the right $t$ and $ikt$, if $t$ denotes the amplitude transmitted at the point $b$. Inverting $M$ and adding the two equations, after dividing the second by $ik$, one eliminates $r$; the squared modulus of $t$ is the transmission, since the wave number is the same on the two sides:

$$T = \left[1 + \frac{V_0^2\,\sinh^2\kappa b}{4E(V_0 - E)}\right]^{-1}.$$

The probability is positive for every thickness, so that a particle with energy insufficient to surmount the barrier can be found on the other side, with the same energy as before, a phenomenon that has received the name of **tunnelling**. When $\kappa b$ is large the hyperbolic sine is equal to half of $e^{\kappa b}$, and

$$T \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa b}.$$

| Thickness | Transmission, from (8) | Transmission, from (9) |
|---|---|---|
| 0.25 nm | 0.483 | 0.654 |
| 0.5 nm | 0.101 | 0.107 |
| 1 nm | 0.00285 | 0.00285 |
| 2 nm | 0.0000020 | 0.0000020 |

The values concern an electron of half an electronvolt in front of a barrier of one electronvolt. The mass appears in the exponent under a root, and a proton in the same conditions would cross the barrier of one nanometre with a probability of the order of $10^{-134}$. At the distances and energies of atoms the effect, which belongs to every particle, is therefore relevant above all for electrons; in nuclei the energies are millions of times greater and the thicknesses tens of thousands of times smaller, and even an α particle can get out of them.

```figura nome=urto
A packet with a mean energy of half an electronvolt meets a barrier of one electronvolt, a quarter of a nanometre thick. The density is computed by solving Schrödinger’s equation.
```

Above the barrier the transmission is usually smaller than 1, as for the step. It becomes complete when the thickness contains a whole number of half wavelengths, because the waves reflected by the two faces cancel: for the barrier of one nanometre the first time at 1.38 electronvolts.

## Barriers of any form {#forma}

A barrier of variable height can be divided into thin stretches, in each of which the dominant factor is the exponential; the exponents add up, and

$$T \approx \exp\left(-2\int_{x_1}^{x_2} \frac{\sqrt{2m(V(x) - E)}}{\hbar}\,dx\right),$$

where $x_1$ and $x_2$ delimit the forbidden region. The factor that precedes the exponential is neglected, and the formula is reliable when the exponent is large. With it Gamow derived the law of Geiger and Nuttall, according to the calculation carried out in the second exercise.

So rapid a dependence on distance lends itself to measurement. Between a metal tip and a surface, separated by a thin vacuum, electrons pass by tunnelling, and the barrier is the energy needed to extract them from the metal, between 4 and 5 electronvolts. With 4.5 electronvolts $\kappa$ is 10.9 nm⁻¹, and every tenth of a nanometre, less than the diameter of an atom, divides the current by 8.8. Gerd Binnig, Heinrich Rohrer, Christoph Gerber and Edmund Weibel observed the exponential dependence in 1981, regulating the distance with a precision of two hundredths of a nanometre, and on it they constructed the scanning tunnelling microscope.

```figura nome=punta
A tip above a row of atoms. The bars are proportional to the current, computed with a barrier of 4.5 electronvolts.
```

## A barrier as a gate {#porta}

The barrier acts on two states, the particle on the left and the one on the right. If it is symmetric, a collision transforms the amplitudes of the two arriving waves into those of the two departing waves according to the matrix

$$S = \pmatrix{r & t \\ t & r}, \quad |r|^2 + |t|^2 = 1, \quad r^*t + t^*r = 0.$$

The two conditions express unitarity, and the second requires that the ratio of $t$ to $r$ be imaginary, and therefore, up to a common phase and to the direction of the rotation,

$$S = \pmatrix{\cos\frac{\theta}{2} & -i\sin\frac{\theta}{2} \\ -i\sin\frac{\theta}{2} & \cos\frac{\theta}{2}}, \quad T = \sin^2\frac{\theta}{2}.$$

It is the gate `rx` of the laboratory. Suppose that two symmetric walls send the electron back against the barrier, and that this transmits a quarter of the times, that is $\theta = \pi/3$. The program computes the probability of finding it on the right after two collisions.

```esempio vista=spheres
// Makes an electron collide twice with a barrier that transmits it one time in four.

// The state 0 denotes the left side, the state 1 the right side.
qubit lato;
// Describes the first collision.
rx(pi/3) lato;
// Describes the second, after the electron has been sent back.
rx(pi/3) lato;
```
```uscita
0 1/4
1 3/4
```

For a small ball that at every collision passed at random with probability $1/4$ the result would be $2 \cdot \frac{1}{4} \cdot \frac{3}{4} = 3/8$. The two histories that lead to the right, passing at the first collision or at the second, have the same amplitude, and by adding up they double. After $n$ collisions the probability is $\sin^2(n\theta/2)$. With a small transmission it grows as $n^2T$, while the classical one grows as $nT$, and the particle passes entirely to the other side in a number of collisions proportional to $1/\sqrt{T}$. The double well of lesson 7 is this system, and the time of passage there will contain $e^{\kappa b}$ and not its square.

The experiment computes the stationary state for one or two barriers, with the transfer matrix.

```esperimento nome=barriera
```

## The classical counterpart {#classico}

The transmission through $N$ stretches requires the product of $N$ matrices of order 2, and a program computes it in a time proportional to $N$. In one dimension, and for one particle, tunnelling is therefore a phenomenon that a classical computer simulates without difficulty.

It has also been proposed as a procedure of computation. Many problems consist in seeking the minimum of a function of $n$ bits, which can be imagined as a potential energy with numerous valleys. The classical algorithm called simulated annealing surmounts a barrier of height $V_0$ with probability $e^{-V_0/k\Theta}$, where $\Theta$ is a fictitious temperature that decreases slowly. Tadashi Kadowaki and Hidetoshi Nishimori studied in 1998 a procedure in which the passage occurs by tunnelling, **quantum annealing**. Since the exponent of (9) contains the root of the height and the thickness, the method is favoured by high and thin barriers, and disfavoured by low and wide ones.

From this favour there does not follow an advantage with respect to all classical algorithms. Sergei Isakov and his collaborators compared in 2016 the time of crossing with that taken by a classical simulation of Monte Carlo type, which follows the possible histories of the system. In the case examined the two times grow in the same way with the size of the problem. Tunnelling is therefore not enough to establish a superiority, which for this class of machines remains to be proved case by case.

## Problem: A symmetric barrier {#simmetrica}

Prove that the conditions of (11) are equivalent to the unitarity of $S$, and verify with the transfer matrix that for the barrier of the lesson the ratio $r/t$ is imaginary. Then compute after how many collisions the particle has the greatest probability of being on the other side, if $T = 0.00285$.

```svolgimento
The rows of the matrix $S$ are the vectors $(r, t)$ and $(t, r)$. The matrix is unitary if each has length 1 and if the two are orthogonal, that is if $|r|^2 + |t|^2 = 1$ and $r^*t + t^*r = 0$. The left-hand side of the second condition is the sum of $r^*t$ and of its conjugate, that is twice the real part of $r^*t$. It vanishes when $r^*t$ is imaginary, and such then is also the ratio $r/t$, equal to $rt^*/|t|^2$.

For the barrier write $C$ and $S_h$ for the hyperbolic cosine and sine of $\kappa b$. The inverse of $M$ is obtained by changing the sign of the two elements off the diagonal, because the determinant is 1. Applying it to the pair on the right,

$$1 + r = t\left(C - \frac{ik}{\kappa}S_h\right), \quad 1 - r = t\left(C + \frac{i\kappa}{k}S_h\right).$$

Adding and subtracting,

$$\frac{1}{t} = C + \frac{i}{2}\left(\frac{\kappa}{k} - \frac{k}{\kappa}\right)S_h, \quad \frac{r}{t} = -\frac{i}{2}\left(\frac{\kappa}{k} + \frac{k}{\kappa}\right)S_h.$$

The second ratio is imaginary, as required, and its squared modulus is $R/T$; since $1/T = 1 + R/T$ one finds again (8) of the lesson, with

$$\frac{1}{4}\left(\frac{\kappa}{k} + \frac{k}{\kappa}\right)^2 = \frac{(\kappa^2 + k^2)^2}{4k^2\kappa^2} = \frac{V_0^2}{4E(V_0 - E)}.$$

With $T = 0.00285$ one has $\theta/2 = \text{arcsin}\sqrt{T} = 0.0534$ radians. The probability $\sin^2(n\theta/2)$ is greatest when $n\theta/2$ is close to $\pi/2$, that is for $n = 29$, and is more than 0.999. With classical probabilities, after 29 collisions the small ball would be on the right with probability $(1 - (1 - 2T)^{29})/2$, about 0.076.

The pair $1/\sqrt{T}$ and $1/T$ will reappear in module 6. Grover’s algorithm increases a small amplitude with successive rotations by the same angle, and the saving that it obtains has the same origin.
```

## Problem: The life of nuclei {#alfa}

Outside the nucleus the potential energy of an α particle is $V(x) = 2Ze^2/4\pi\varepsilon_0x$, where $Z$ is the number of protons of the residual nucleus. Compute the exponent of (10) for polonium 212 and for thorium 232, and compare the half-lives with the measured ones, $2.9 \cdot 10^{-7}$ and $4.4 \cdot 10^{17}$ seconds.

```svolgimento
The forbidden region begins on the surface of the nucleus, at distance $x_1$ from the centre, and ends at the point $x_2$ at which $V(x_2) = E$. Since $V(x) = Ex_2/x$, the integral is

$$\int_{x_1}^{x_2}\sqrt{\frac{x_2}{x} - 1}\;dx = x_2\left(u_1 - \sin u_1\cos u_1\right), \quad \cos^2 u_1 = \frac{x_1}{x_2},$$

as is found with the substitution $x = x_2\cos^2 u$, which transforms the root into $\tan u$ and the differential into $2x_2\sin u\cos u\,du$. The exponent is therefore

$$2G = \frac{2x_2\sqrt{2mE}}{\hbar}\left(u_1 - \sin u_1\cos u_1\right).$$

For the radius one uses the estimate $x_1 = 1.2\,(A^{1/3} + 4^{1/3})$ femtometres, with $A$ equal to the mass number of the residual nucleus, and $m$ is the reduced mass. The energies are 8.95 megaelectronvolts for polonium and 4.08 for thorium.

| Nucleus | $x_1$ | $x_2$ | $2G$ | $e^{-2G}$ |
|---|---|---|---|---|
| Polonium 212 | 9.0 fm | 26.4 fm | 32.3 | $9 \cdot 10^{-15}$ |
| Thorium 232 | 9.2 fm | 62.1 fm | 89.1 | $2 \cdot 10^{-39}$ |

The particle crosses the nucleus in a time $2x_1/v$, with $v = \sqrt{2E/m}$, and strikes the surface about $10^{21}$ times per second. Multiplying the frequency by $e^{-2G}$ one has the probability of exit in the unit of time, and dividing $\ln 2$ by this the half-life: $6 \cdot 10^{-8}$ seconds for polonium and $5 \cdot 10^{17}$ for thorium.

The calculation reproduces a difference of twenty-four orders of magnitude starting from energies that are to each other as 2.2 to 1. The agreement of the single values must not be overrated, because the exponential amplifies every uncertainty: when the constant of the radius is taken from 1.2 to 1.3 femtometres the two times decrease by a factor between 10 and 25. The confidence in the model comes from the dependence on the energy, which for $x_1$ much smaller than $x_2$ is $2G \approx \pi x_2\sqrt{2mE}/\hbar$, proportional to $Z/\sqrt{E}$. It is the modern form of the law of Geiger and Nuttall.
```

## Problem: Writing and keeping a bit {#memoria}

In solid-state memories a bit is represented by the electrons contained in a small zone of conductor surrounded by an insulator. Consider a layer of 8 nanometres with a barrier of 3.1 electronvolts. Compute the probability that an electron crosses it when no voltage is applied, and when a voltage of 9.6 volts tilts the barrier. For simplicity use the mass of the free electron.

```svolgimento
Without voltage the barrier is rectangular. With $\kappa_0 = 5.123 \cdot \sqrt{3.1} = 9.02$ nm⁻¹ the exponent is $2 \cdot 9.02 \cdot 8 = 144$, and the exponential is about $10^{-63}$.

The voltage produces a constant force $f$, of 1.2 electronvolts per nanometre, and the potential energy in the insulator becomes $V_0 - fx$, measured from the energy of the electron. The forbidden region ends at $x = V_0/f$, equal to 2.6 nanometres, and has a triangular form. From (10)

$$2\int_0^{V_0/f} \frac{\sqrt{2m(V_0 - fx)}}{\hbar}\,dx = \frac{4}{3}\,\frac{\kappa_0V_0}{f}.$$

The exponent is $\frac{4}{3} \cdot 9.02 \cdot 3.1/1.2 = 31$, and the exponential about $3 \cdot 10^{-14}$. The voltage has multiplied the probability by $10^{49}$.

If every electron struck the wall $10^{15}$ times per second, the mean wait would be a few hundredths of a second in the second case and $10^{48}$ seconds in the first. A difference of voltage that a circuit easily provides thus separates writing from keeping. The relation between current and electric field was found by Ralph Fowler and Lothar Nordheim in 1928, studying the electrons extracted from metals, and Dawon Kahng and Simon Sze described in 1967 the first memory founded on this principle.

The values obtained are of an indicative nature, because in the insulator the electron behaves as if it had a smaller mass, which increases the probabilities, and in practice the lifetime of the data is limited by the defects of the material, which offer intermediate passages. It remains true that a device employed to keep classical information depends, at every writing, on a phenomenon without a classical explanation.
```
