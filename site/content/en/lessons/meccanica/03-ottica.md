---
titolo: Optics and mechanics
obiettivo: Follow the analogy between rays of light and the trajectories of bodies, from Fermat to Hamilton, and recognise in it the path that led to Schrödinger’s equation.
simbolo: bivio
fonti: C. Huygens, Traité de la lumière, 1690 | P. L. M. de Maupertuis, Accord de différentes loix de la nature qui avoient jusqu’ici paru incompatibles, 1744 | L. Euler, Methodus inveniendi lineas curvas maximi minimive proprietate gaudentes, 1744 | W. R. Hamilton, On a General Method of Expressing the Paths of Light, and of the Planets, by the Coefficients of a Characteristic Function, 1833 | L. de Broglie, Recherches sur la théorie des quanta, 1924 | E. Schrödinger, Quantisierung als Eigenwertproblem, Zweite Mitteilung, 1926 | R. P. Feynman, Space-Time Approach to Non-Relativistic Quantum Mechanics, 1948 | E. W. Dijkstra, A Note on Two Problems in Connexion with Graphs, 1959 | J. N. Tsitsiklis, Efficient Algorithms for Globally Optimal Trajectories, 1995 | C. Joas, C. Lehner, The Classical Roots of Wave Mechanics, 2009 | Halliday, Resnick, Walker, §§33.5, 33.6, 35.1 | Zee, §III.3
---
Pierre de Fermat explained refraction, in two writings attached to a letter of 1 January 1662, by supposing that light chooses among all the paths the one that requires the least time. In 1744 Pierre Louis Moreau de Maupertuis transferred the idea to mechanics, replacing time with a quantity that he called action, and in the 1830s William Rowan Hamilton showed that the two theories have the same mathematical form: the trajectories of bodies behave, with respect to a certain function, like rays with respect to the fronts of a wave. For almost a century the analogy remained without physical consequences. Since the optics of rays was known to be an approximation of wave optics, and mechanics corresponds to the former, one could nevertheless ask which theory corresponded to the latter. Erwin Schrödinger posed the question in these terms in his second memoir of 1926.

The lesson retraces the argument, and derives from it the two relations that will make it possible, in the next one, to write the wave equation of a particle.

## Least time {#fermat}

A ray passes from the point $A$, situated in the air at a height $d_1$ above the surface of the water, to the point $B$, immersed at a depth $d_2$ and placed at a horizontal distance $D$ from the first. In a medium of **refractive index** $n$ light has velocity $c/n$, and if the ray crosses the surface at a distance $x$ from the vertical of $A$ the time taken is

$$T(x) = \frac{n_1}{c}\sqrt{d_1^2 + x^2} + \frac{n_2}{c}\sqrt{d_2^2 + (D - x)^2}.$$

Setting the derivative equal to zero, and observing that $x/\sqrt{d_1^2 + x^2}$ is the sine of the angle $\theta_1$ between the ray and the vertical, one finds the law of refraction:

$$n_1\sin\theta_1 = n_2\sin\theta_2.$$

The second derivative of each term of (1) is positive, and the point found is therefore a minimum. The path differs from the straight segment, which is the shortest and not the quickest, because it pays to lengthen the stretch in the medium in which light is faster.

```figura nome=rifrazione
Paths between a point in the air and one in the water, with the times computed from (1). The measures are in metres.
```

The principle aroused an objection that Fermat had to face at once: it seems to attribute to light an advance knowledge of all the paths. In many cases, moreover, the time of the actual path is a maximum or a point of inflection, and the correct statement requires only that the time be **stationary**, that is, that a small deviation change it by a quantity of the second order. Both facts are explained by the wave theory.

## Wavefronts {#fronti}

According to Christiaan Huygens light advances by fronts, and the ray is the direction perpendicular to them. When a wave passes into another medium the frequency remains unchanged, since every point of the surface oscillates with the rhythm imposed by the arriving wave, and the wavelength changes, being proportional to the velocity. Along the surface of separation the crests of the two sides must coincide at every instant, and the number of crests per unit of length must therefore be the same:

$$k_1\sin\theta_1 = k_2\sin\theta_2.$$

Since $k = n\omega/c$, this is (2). The law expresses the conservation of the component of the wave number parallel to the surface, a consequence of the invariance under translation in that direction, according to the principle set out in lesson 4 of Algebra.

```figura nome=fronti
The fronts of a wave that passes from air to water. The distances between the fronts are in the ratio of 4 to 3.
```

## Why the path is stationary {#stazionario}

The wave that arrives at $B$ is the sum of the contributions of all the paths, and each has a phase proportional to the time taken, equal to $\omega T$. Neglecting differences of intensity, the overall amplitude is

$$A = \sum_{j} e^{i\omega T_j}.$$

Every addend is an arrow of length 1, and the sum is obtained by placing them one after the other. Far from the path of stationary time $T$ varies rapidly from one path to the next, the arrows rotate by many degrees at every step and the broken line winds around itself, giving a negligible contribution. Near it the variation is of the second order, the arrows have almost the same direction and add up. The amplitude comes in practice from the paths whose time differs from the stationary one by less than half a period of the oscillation.

```figura nome=cammini
The sum (4) for 121 paths that cross the surface at equidistant points. In amber the paths close to that of least time.
```

Every path therefore makes its own contribution, and the ray is the region in which the contributions reinforce one another, so that the hypothesis of an advance choice becomes superfluous. The region becomes thinner as the period decreases, and geometrical optics is its limit. Richard Feynman extended the reasoning to electrons in a work of 1948, founding a formulation of quantum mechanics in which the amplitude of a process is the sum, over all the possible histories, of arrows whose phase is the action divided by $\hbar$. The sum over the paths of a quantum circuit, which module 1 will introduce, is its discrete version.

## From light to bodies {#maupertuis}

Consider now a particle of energy $E$ that passes from a region in which the potential energy is $V_1$ to one in which it is $V_2$, separated by a plane surface. The force acts only in the direction perpendicular to the surface, and the parallel component of the momentum is conserved. Since the magnitude of the momentum is $p = \sqrt{2m(E - V)}$,

$$p_1\sin\theta_1 = p_2\sin\theta_2.$$

Relation (5) has the form of (2), with the momentum in the place of the refractive index. As (2) is derived by making the time stationary, which is the sum of the products $n\,ds$ divided by $c$, (5) is derived by making stationary the sum

$$W = \int p\,ds = \int \sqrt{2m(E - V)}\,ds$$

among all the paths of assigned energy that join the two points. It is Maupertuis’ principle, to which Leonhard Euler gave in the same year 1744 a rigorous mathematical form. The analogy extends to the media in which $n$ varies continuously: the trajectory of a body subject to a potential energy $V$ coincides with that of a ray in a medium whose index is proportional to $\sqrt{E - V}$. Electron optics, on which electron microscopes are founded, is a literal application of this statement.

Between the two cases there is however a difference that prevents their identification: a particle attracted by the second medium gains speed in it, while light, bending in the same sense, slows down. The second lesson of the historical part reported how Léon Foucault, by measuring in 1850 the velocity of light in water, drew from this difference an argument against Newton’s corpuscles.

## The characteristic function {#hamilton}

Hamilton considered the set of the trajectories that start from a point with the same energy, and the function $W(\mathbf{r})$ that associates with every point reached the value of (6). The surfaces on which $W$ is constant are everywhere perpendicular to the trajectories, and the momentum is the gradient of $W$. Substituting in the expression of the energy one obtains

$$\frac{|\nabla W|^2}{2m} + V(\mathbf{r}) = E.$$

It is the equation of Hamilton and Jacobi, in the form relating to a fixed energy. Carl Gustav Jacob Jacobi showed that from the knowledge of $W$ the motion is derived, and that a system of ordinary differential equations is thus equivalent to a single partial differential equation.

For a light wave of angular frequency $\omega$ write the amplitude in the form $e^{i\varphi(\mathbf{r})}$. If the wavelength is much smaller than the distances over which the index varies, the phase satisfies

$$|\nabla\varphi| = \frac{n(\mathbf{r})\,\omega}{c},$$

and the rays are the lines perpendicular to the surfaces of constant phase. The two equations are the same, and the comparison can be summarised in a table.

| Optics | Mechanics |
|---|---|
| ray | trajectory |
| wavefront, $\varphi$ constant | surface with $W$ constant |
| wave number $k = n\omega/c$ | momentum $p = \sqrt{2m(E - V)}$ |
| Fermat’s principle | Maupertuis’ principle |
| wave optics | ? |

## Completing the table {#onde}

The last row suggests that trajectories are the rays of a wave whose phase is proportional to $W$. The constant of proportionality must have the dimensions of an action, and the hypothesis advanced by Louis de Broglie in 1924, starting from relativistic considerations, identifies it with $\hbar$:

$$p = \hbar k, \quad E = \hbar\omega.$$

The two relations also eliminate the difficulty about the velocities, since the phase velocity of the wave is $\omega/k = E/p$, and it decreases where $p$ increases, as for light. The group velocity is instead

$$v_g = \frac{d\omega}{dk} = \frac{dE}{dp} = \frac{p}{m},$$

and is that of the particle. The two theories of refraction, which in 1850 appeared incompatible, refer to two different velocities of the same wave.

Schrödinger, who knew Hamilton’s theory from earlier studies, made of it the foundation of the second memoir on wave mechanics. Christian Joas and Christoph Lehner, who have examined his notebooks, hold that he fully understood the scope of the analogy only while drafting that work, after having already found the equation by another way. The argument does not, however, constitute a proof, because there exist many wave equations that have (7) as their limit for small wavelengths, and the choice of the simplest was confirmed by comparison with atomic spectra.

The limit is valid when the wavelength is small with respect to the distances over which the potential energy varies. An electron of 100 electronvolts has a wavelength of 0.12 nanometres: in a cathode-ray tube it follows a trajectory, in a crystal, where the atoms are a few tenths of a nanometre apart, it produces diffraction patterns. A tennis ball thrown at thirty metres per second has a wavelength of about $4 \cdot 10^{-34}$ metres, and no conceivable experiment would reveal its wave nature.

## The classical counterpart {#classico}

A similar problem, the search for the path of least cost in a network, is among the classical ones of computer science, and the algorithm published by Edsger Dijkstra in 1959 proceeds like a Huygens front. Starting from the origin it maintains the set of the nodes already reached and, at every step, adds to it the one that can be reached in the least time; the time of arrival of each node is thus determined once and for all, and the path is reconstructed by going back. The list of the times of arrival is the discrete version of the function $W$.

```figura nome=arrivi
The times of arrival on a grid in which the zone on the right is three times slower. Diagonal moves are allowed.
```

On a grid the paths are forced to follow eight directions, and the result approaches the law of refraction only in part. John Tsitsiklis in 1995, and shortly afterwards James Sethian, modified the procedure in such a way that it solves (8) directly, with the same order of calculations; the methods derived from it serve seismology, robotics and the manufacture of circuits.

The two procedures differ, however, in the way they treat the unfavourable paths, which Dijkstra excludes, because the minimum of a set is found by eliminating candidates, while in a wave all the paths contribute, and the unfavourable ones cancel by interference. Quantum computing follows the second scheme: an algorithm arranges the phases in such a way that the contributions of the wrong results cancel, and the difficulty consists in realising this arrangement without knowing the answer in advance.

## Problem: A ray in water {#raggio}

A luminous point is one metre above the surface of the water, and an observer one metre below, at a horizontal distance of 1.5 metres. The index of water is 4/3. Compute the point at which the ray crosses the surface, and the time saved with respect to the straight segment.

```svolgimento
One must solve the equation

$$\frac{x}{\sqrt{1 + x^2}} = \frac{4}{3}\,\frac{1.5 - x}{\sqrt{1 + (1.5 - x)^2}}.$$

The left-hand side grows with $x$ and the right-hand side decreases, so that the solution is unique and is found by trial. For $x = 0.9$ the two sides are 0.669 and 0.686, for $x = 0.92$ they are 0.677 and 0.669. An interpolation gives $x \approx 0.914$ metres.

The angles are $\theta_1 = 42.4°$ and $\theta_2 = 30.4°$, and one checks that $\sin\theta_1/\sin\theta_2 = 0.6745/0.5059 = 1.333$.

The time, measured by the length that light would travel in vacuum, is

$$cT = \sqrt{1 + 0.914^2} + \frac{4}{3}\sqrt{1 + 0.586^2} = 2.9002 \text{ metres}.$$

For the straight segment, which crosses the surface at 0.75 metres, one has $cT = \frac{7}{3} \cdot 1.25 = 2.9167$ metres. The difference is 1.65 centimetres, that is 0.055 nanoseconds out of 9.7.

The relative difference is less than 0.6%, although the crossing point has moved by 16 centimetres. It is the property of a stationary point: a finite displacement modifies the time little. With respect to the period of light, about two millionths of a nanosecond, the difference is instead enormous, and the paths around the straight segment cancel by interference.
```

## Problem: The parabola as a ray of light {#parabola_raggio}

A stone of mass $m$ moves in the field of gravity with energy $E$. Derive the form of the trajectory from (5) alone, applied to extremely thin horizontal layers, without using the equation of motion.

```svolgimento
In a layer at height $y$ the momentum has magnitude $p(y) = \sqrt{2m(E - mgy)}$. The surfaces of separation are horizontal, and (5) states that $p\sin\theta$, with $\theta$ measured from the vertical, has the same value in all the layers. Denote this value by $P$. At the highest point the trajectory is horizontal, $\sin\theta = 1$, and hence $P$ is the momentum at that point.

The slope of the curve is $dy/dx = \cos\theta/\sin\theta$, and its square is

$$\left(\frac{dy}{dx}\right)^2 = \frac{1}{\sin^2\theta} - 1 = \frac{p(y)^2 - P^2}{P^2} = \frac{2m(E - mgy) - P^2}{P^2}.$$

Denote by $y_0$ the height at which the numerator vanishes, and set $s = y_0 - y$. Then

$$\frac{ds}{dx} = \frac{\sqrt{2m^2g}}{P}\,\sqrt{s},$$

and the solution that is zero at the highest point, of abscissa $x_0$, is

$$y = y_0 - \frac{m^2g}{2P^2}\,(x - x_0)^2.$$

The trajectory is a parabola, for which, setting $P = mv_x$, one recognises the usual expression $g(x - x_0)^2/2v_x^2$.

Time does not appear in any step, since Maupertuis’s principle determines the shape of the trajectory and leaves the law of motion in time undetermined. A ray of light would describe the same curve in a medium whose index decreased upwards as $\sqrt{E - mgy}$; the air above a scorching road, which has its smaller index at the bottom, bends rays in the opposite direction and produces mirages.
```

## Problem: The thickness of a ray {#spessore}

Between a source and a detector $L$ apart consider the paths composed of two segments that meet halfway, at a distance $d$ from the straight line. Estimate the value of $d$ beyond which the contributions cancel, and compute it for green light, for an electron of 100 electronvolts and for a tennis ball, with $L$ equal to one metre.

```svolgimento
The length of the path is $2\sqrt{(L/2)^2 + d^2}$. For $d$ much smaller than $L$ the root is expanded to first order, and the difference with respect to the straight line is

$$\delta = 2\sqrt{\frac{L^2}{4} + d^2} - L \approx \frac{2d^2}{L}.$$

The difference of phase is $2\pi\delta/\lambda$, and reaches half a turn when $\delta = \lambda/2$, that is for

$$d = \frac{\sqrt{\lambda L}}{2}.$$

The paths with greater deviations have phases that vary ever more rapidly with $d$, and cancel one another.

For green light, with $\lambda = 0.5$ micrometres, one finds $d \approx 0.35$ millimetres. For the electron, with $\lambda = 0.123$ nanometres, $d \approx 5.5$ micrometres. For the ball, with a mass of 57 grams and a velocity of 30 metres per second, $\lambda = h/mv = 3.9 \cdot 10^{-34}$ metres and $d \approx 10^{-17}$ metres, about a hundredth of the radius of a proton.

The thickness grows as the root of the wavelength and of the distance. It follows that the notion of trajectory is always approximate, and that for a macroscopic body the approximation is far better than any measurement. If one interposes an obstacle that lets through only a slit narrower than $d$, the cancellation of the lateral paths becomes incomplete and the wave spreads out: it is diffraction.
```
