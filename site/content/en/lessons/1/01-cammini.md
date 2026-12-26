---
titolo: From quanta to probability amplitudes
obiettivo: Reconstruct the origin of the notion of amplitude and compute the interference between two paths.
simbolo: fenditure
slide: 96
fonti: M. Planck, Zur Theorie des Gesetzes der Energieverteilung im Normalspectrum, 1900 | M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | C. Davisson, L. H. Germer, Diffraction of Electrons by a Crystal of Nickel, 1927 | P. G. Merli, G. F. Missiroli, G. Pozzi, On the Statistical Aspect of Electron Interference Phenomena, 1976 | Mermin, §1.6 | Haroche, Raimond, §2.2
---
Quantum computing uses a rule for combining possibilities that differs from that of the classical theory of probability, and the rule was imposed on physics by experiments before anyone imagined a use for it in computation. This lesson retraces its origin and applies it to the simplest case, that of a system that can follow two paths. All the algorithms of the course are, in the last analysis, an elaboration of it.

## From quanta to waves of probability {#storia}

In October 1900 Max Planck proposed a correct formula for the spectrum of the radiation emitted by a hot body, and in December he managed to deduce it by dividing the energy of the bodies that exchange light of frequency $\nu$ into elements of size $h\nu$, where $h$ is a constant of nature. What he meant by that division is discussed in the part on the origins, which reconstructs the whole story. Five years later Albert Einstein attributed a discrete structure to light itself, and explained the photoelectric effect in this way. Light, which throughout the nineteenth century had been described as a wave on the evidence of interference, now also presented itself as a collection of corpuscles.

Between 1923 and 1924 Louis de Broglie extended the ambiguity to matter, proposing to associate with every particle of momentum $p$ a wavelength

$$\lambda = \frac{h}{p}.$$

Confirmation came in 1927, when Clinton Davisson and Lester Germer observed that electrons reflected by a crystal of nickel are distributed along the directions expected for the diffraction of a wave. It remained to establish which quantity was oscillating. Erwin Schrödinger, who had written the equation of these waves in 1926, initially interpreted them as a material distribution of charge; in the same year Max Born, studying collisions, recognized that the intensity of the wave at a point determines the **probability** of finding the particle there. The wave was thus understood as an instrument for computing probabilities, and its value, a complex number, took the name of **probability amplitude**.

A direct verification of this reading requires particles sent one at a time. In 1974 Pier Giorgio Merli, Gian Franco Missiroli and Giulio Pozzi recorded in Bologna, in an experiment published two years later, with an electron microscope, the arrival of single electrons that had crossed a device equivalent to two slits: each one left an isolated point, and the fringes formed by accumulation.

```figura nome=frange
The arrivals of single particles on a screen placed behind two slits. The positions are drawn from the theoretical distribution.
```

## The rule of amplitudes {#regola}

Consider an event that can occur in two ways. If the two ways are classical alternatives, with probabilities $p_1$ and $p_2$, the probability of the event is their sum. Quantum theory instead assigns to each way a complex amplitude $A_1$ or $A_2$, and when no element of the physical situation makes it possible to establish which of the two has occurred it prescribes that the amplitudes be added before the squared modulus is computed:

$$P = |A_1 + A_2|^2 = |A_1|^2 + |A_2|^2 + 2\,|A_1|\,|A_2| \cos\varphi,$$

where $\varphi$ is the difference between the arguments of the two complex numbers, called the **relative phase**. The first two terms reproduce the classical result. The third, the **interference term**, can be positive or negative, and in the latter case it makes the event less probable than it would be if one of the two ways were prevented.

## An interferometer {#interferometro}

The simplest apparatus in which (2) shows itself consists of a splitter, which divides a particle between two paths, of a delay inserted on one of them and of a second splitter that brings them together. Let the two paths be denoted by $\ket{0}$ and $\ket{1}$, and let the splitter be represented by the H gate, which acts according to the rules

$$H\ket{0} = \frac{\ket{0} + \ket{1}}{\sqrt{2}}, \quad H\ket{1} = \frac{\ket{0} - \ket{1}}{\sqrt{2}}.$$

The negative sign in the second is necessary for the total probability to be conserved for every input state, as module 2 will prove. The delay multiplies the amplitude of path 1 by $e^{i\varphi}$.

Starting from $\ket{0}$, the state after the first splitter and the delay is $(\ket{0} + e^{i\varphi}\ket{1})/\sqrt{2}$. Applying (3) again to each term and collecting one obtains

$$\frac{1 + e^{i\varphi}}{2}\ket{0} + \frac{1 - e^{i\varphi}}{2}\ket{1}.$$

The amplitude of each exit is the sum of two contributions, one for each path, and the squared modulus gives the probabilities

$$P(0) = \frac{1 + \cos\varphi}{2}, \quad P(1) = \frac{1 - \cos\varphi}{2}.$$

```figura nome=interferometro
An interferometer crossed with different delays, and with one path closed. The columns show the probability of each exit.
```

The following program realizes the apparatus with a delay of 180°. In the tab **Interference** one can follow the two contributions to each exit: for exit 0 they are opposite and cancel, for exit 1 they have the same direction and add up.

```esempio vista=interference
// Realizes an interferometer with a delay of 180 degrees.

// The qubit represents the particle: 0 is the first path, 1 the second.
qubit q;
// The bit stores the exit observed.
bit c;
// The first splitter gives the same amplitude to the two paths.
h q;
// The delay multiplies the amplitude of path 1 by −1.
p(pi) q;
// The second splitter brings the paths together.
h q;
// The detector records the exit, which is always 1.
c = measure q;
```
```uscita
1 1
```

The delay leaves the probability of each path unchanged, equal to 1/2 before and after its application, and yet it determines the exit. The information contained in the phase becomes observable only when the paths come together.

With a delay of 90° the two contributions are perpendicular in the complex plane, the interference term vanishes and the exits become equally probable again.

```esempio vista=interference
// Realizes the same apparatus with a delay of 90 degrees.

// The qubit represents the particle, which enters on path 0.
qubit q;
// The bit stores the exit observed.
bit c;
// The first splitter gives the same amplitude to the two paths.
h q;
// The delay multiplies the amplitude of path 1 by i.
p(pi/2) q;
// The second splitter brings the paths together.
h q;
// The two exits have the same probability.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

The two-slit experiment is described by the same formula, applied to every point of the screen: the difference in length between the two routes varies with the position, and the phase with it. The laboratory contains a simulation of it, in which a which-path detector can also be switched on.

```esperimento nome=fenditure
```

## The classical counterpart {#classico}

The comparison with a probabilistic machine clarifies what the rule adds to randomness. A classical splitter, which sends the particle at random along one of the two paths, transforms the pair of probabilities by means of the stochastic matrix

$$S = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & 1},$$

and a second application of the same matrix leaves the distribution $(1/2, 1/2)$ unaltered. Since its elements are non-negative, no sequence of classical splitters can make impossible an exit that at least one of the paths can reach. The matrix of the H gate has a negative element, and two consecutive applications of it bring the particle back with certainty to the initial path. The possibility of subtracting contributions, which is denied to the classical theory of probability, is the resource that quantum algorithms exploit: they arrange the phases so that the paths leading to wrong answers cancel out.

The rule (2) holds as long as the paths remain indistinguishable. What happens when the device, or the environment that surrounds it, keeps a trace of the one that was followed is the subject of the last lesson of this module.

## Exercise: Three times out of four {#tre_su_quattro}

Choose the delay so that exit 0 has probability 3/4.

```inizio
qubit q;
bit c;
h q;
// The angle to be changed.
p(pi) q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
h q;
// The cosine of 60 degrees is 1/2, and by (5) the probability is (1 + 1/2)/2 = 3/4.
p(pi/3) q;
h q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
h q;
p(pi/4) q;
h q;
c = measure q;
```
```suggerimento
By (5) it must be $1 + \cos\varphi = 3/2$.
```
```suggerimento
The cosine is $1/2$ for an angle of 60 degrees, which the program writes as `pi/3`.
```
