---
titolo: Waves and modes
obiettivo: Derive the wave equation, solve it as a sum of travelling waves and of stationary modes, and distinguish the velocity of a crest from that of a packet.
simbolo: onda
fonti: J. le Rond d’Alembert, Recherches sur la courbe que forme une corde tenduë mise en vibration, 1747 | D. Bernoulli, Réflexions et éclaircissemens sur les nouvelles vibrations des cordes, 1753 | W. R. Hamilton, Researches Respecting Vibration, Connected with the Theory of Light, 1839 | Lord Rayleigh, On Progressive Waves, 1877 | T. H. Havelock, The Propagation of Disturbances in Dispersive Media, 1914 | R. Courant, K. Friedrichs, H. Lewy, Über die partiellen Differenzengleichungen der mathematischen Physik, 1928 | K. Karplus, A. Strong, Digital Synthesis of Plucked-String and Drum Timbres, 1983 | G. F. Wheeler, W. P. Crummett, The Vibrating String Controversy, 1987 | Halliday, Resnick, Walker, §§16.1–16.7 | Lay, §6.8
---
The state of a particle is composed of two numbers, that of a vibrating string of the entire form of the string and of the velocity of each of its points. In 1747 Jean le Rond d’Alembert wrote the equation that governs its motion and solved it by adding two waves that travel in opposite directions; a few years later Daniel Bernoulli gave a second solution of it, as a superposition of stationary oscillations. The controversy over the generality of the second, recalled in lesson 4 of Algebra, was closed by the recognition that the two descriptions are equivalent.

Both survive in quantum mechanics. The stationary modes become the states of definite energy, and the groups of waves that travel represent particles in motion. The question of what the velocity of a group may be, which students of optics faced in the nineteenth century, proved decisive when Louis de Broglie associated a wave with the electron.

## From beads to the string {#corda}

Lesson 7 of Algebra studies a stretched string that carries some beads of mass $m$ at a distance $a$. If $\tau$ is the tension and $u_j$ the transverse displacement of the bead $j$, Newton’s law for small displacements is

$$m\,\frac{d^2u_j}{dt^2} = \frac{\tau}{a}\,(u_{j-1} - 2u_j + u_{j+1}).$$

Now let the distance and the mass decrease together, keeping the density $\mu = m/a$ constant. The displacements become the values of a function $u(x, t)$ at points ever closer, and the difference in brackets, divided by $a^2$, tends to the second derivative with respect to $x$. From (1) one obtains the **wave equation**

$$\frac{\partial^2u}{\partial t^2} = v^2\,\frac{\partial^2u}{\partial x^2}, \quad v = \sqrt{\frac{\tau}{\mu}}.$$

The same equation describes sound in a pipe and the electromagnetic field in vacuum, with a different meaning of $u$ and of $v$. It is linear and homogeneous, and its solutions form a vector space.

## Travelling waves {#viaggianti}

Any form $f$ that moves rigidly to the right with velocity $v$ is described by $u(x, t) = f(x - vt)$. Differentiating twice with respect to time one obtains $v^2f''$, and with respect to position $f''$: equation (2) is satisfied. The same holds for a form that moves to the left. D’Alembert’s solution is the sum of the two,

$$u(x, t) = f(x - vt) + g(x + vt),$$

and it is the most general one, because with a suitable choice of $f$ and $g$ arbitrary initial conditions are satisfied. If for example the string is released from rest in the form $u_0(x)$, one has $f = g = u_0/2$: the deformation divides into two equal halves that move apart.

At a fixed end, placed at $x = 0$, the displacement must always be zero. Solution (3) then imposes $f(-vt) + g(vt) = 0$ for every $t$, that is

$$g(s) = -f(-s).$$

The reflected wave has the form of the incident one, inverted both in the direction of propagation and in sign. The inversion of the sign is equivalent to a phase shift of half a turn, which the lessons on the barrier will find again for quantum amplitudes.

```figura nome=viaggio
A pulse that travels along a string and is reflected at the fixed end. The form is computed with (3) and (4).
```

## Stationary modes {#stazionari}

A string of length $L$ fixed at both ends sends every wave back, and after the time $2L/v$ the initial form presents itself again unchanged. Among all the motions there are some in which the form does not change at all and only its amplitude varies. They are obtained by adding two equal sinusoidal waves that travel in opposite directions,

$$\frac{1}{2}\sin(kx - \omega t) + \frac{1}{2}\sin(kx + \omega t) = \sin kx\,\cos\omega t, \quad \omega = kv,$$

and satisfy the condition at the ends if $k = n\pi/L$, with $n$ a positive integer. The corresponding frequencies are multiples of the first. The general motion of a string released from rest is written, with the Fourier coefficients $b_n$ of the initial form,

$$u(x, t) = \sum_{n=1}^{\infty} b_n\,\sin\frac{n\pi x}{L}\,\cos\frac{n\pi vt}{L}.$$

Every term evolves on its own account, and to recompose the sum at a later instant one need only update the cosines.

```figura nome=pizzico
A string plucked at a third of its length, during half a period. No friction is considered.
```

The motion of a plucked string is very different from that of a sinusoid. The triangular form loses its tip, which divides into two corners directed towards the ends, and between them the string stays parallel to itself. Solution (3) explains this without calculations, because the sum of two translated triangles is composed of segments; (6) produces the same result by means of a sum of infinitely many terms. The first description is advantageous when the form at one instant is of interest, the second when the frequencies are.

## The energy of the modes {#energia}

The energy of a stretch of string is the sum of the kinetic one, $\frac{1}{2}\mu(\partial u/\partial t)^2$ per unit of length, and of that due to the stretching, $\frac{1}{2}\tau(\partial u/\partial x)^2$. Substituting (6) and integrating, the products between different modes give zero contribution by the orthogonality of the sinusoids, and one finds

$$E = \sum_{n=1}^{\infty} \frac{\mu L}{4}\,\omega_n^2\,b_n^2.$$

The total energy is the sum of the energies of the single modes, each constant in time. A string is therefore equivalent to a collection of independent harmonic oscillators, one for every value of $n$, and its state is reduced to the list of the respective complex variables $a_n$ introduced in the preceding lesson. The same argument holds for the electromagnetic field in a cavity: Planck computed its spectrum by attributing a mean energy to every oscillator, and the quantum theory of the field assigns to each of them discrete levels, whose ordinal number is the number of photons.

## Dispersion {#dispersione}

In equation (2) every sinusoidal wave travels with the same velocity. The result is a property of the continuous approximation. Seeking in (1) a solution of the form $e^{i(kja - \omega t)}$ and denoting by $\omega_0$ the quantity $\sqrt{\tau/ma}$, one obtains the **dispersion relation**

$$\omega(k) = 2\omega_0\left|\sin\frac{ka}{2}\right|.$$

For wavelengths much greater than $a$ the sine merges with its own argument, and one has $\omega = \omega_0ak = vk$. When the wavelength becomes comparable with the distance between the beads the angular frequency grows more slowly than $k$, and never exceeds $2\omega_0$. Every real medium possesses a relation $\omega(k)$ of its own. For waves on the surface of deep water it is $\omega = \sqrt{gk}$, for light in glass the deviation from proportionality produces the colours of the prism, and for a free electron lesson 4 will find $\omega = \hbar k^2/2m$.

## The velocity of a group {#gruppo}

The crest of a sinusoidal wave moves with the **phase velocity** $\omega/k$. A wave of this kind is however extended over all space and identical at every point, and can neither carry a signal nor represent a localised object. To form one it is necessary to superpose waves with different wave numbers. The simplest case is the sum of two equal waves with wave numbers $k \pm \kappa$ and angular frequencies $\omega \pm \epsilon$:

$$\cos[(k + \kappa)x - (\omega + \epsilon)t] + \cos[(k - \kappa)x - (\omega - \epsilon)t] = 2\cos(\kappa x - \epsilon t)\,\cos(kx - \omega t).$$

The second factor is a rapid oscillation that advances with the phase velocity. The first encloses it in a slower profile, which advances with velocity $\epsilon/\kappa$. For a group composed of many waves with wave numbers close to $k$ the ratio becomes the derivative

$$v_g = \frac{d\omega}{dk},$$

the **group velocity**. To justify it, write the group as an integral of waves $e^{i(kx - \omega(k)t)}$ with amplitudes concentrated around $k_0$, and expand the angular frequency to first order, $\omega(k) \approx \omega_0 + v_g(k - k_0)$. The integral is reduced to the product of the wave with wave number $k_0$ by a function of the combination $x - v_gt$ alone, which therefore moves without being deformed. The second-order terms, neglected in this calculation, cause a gradual widening, which lesson 5 will examine for the electron.

```figura nome=gruppo
A group of waves on deep water, where the group velocity is half the phase velocity. The sphere follows a crest.
```

The history of the concept shows how a result can remain unnoticed. Hamilton treated the propagation of a group in a dispersive medium in 1839, and published only brief summaries of it, which remained without a following. George Gabriel Stokes set the question as an examination topic at Cambridge in 1876, Lord Rayleigh developed its theory from 1877, and Hamilton’s work came to light again in 1914, when Thomas Havelock pointed it out in a monograph.

For a free particle the relation $\omega = \hbar k^2/2m$ gives a group velocity $\hbar k/m$, twice the phase velocity. Since the momentum is $\hbar k$, the group velocity coincides with that of the classical particle, and the other is without direct meaning. The result is one of the reasons why de Broglie’s idea appeared plausible.

## The classical counterpart {#classico}

The two solutions of the wave equation correspond to two programs. The one founded on modes computes the coefficients with a Fourier transform, multiplies them by the cosines and returns to the form, with a number of operations proportional to $N\log N$ for any instant. The one founded on (3) treats the string as a circular memory of $2N$ cells, whose content shifts by one place at every step and changes sign at the ends: a step requires only that an index be moved. In 1983 Kevin Karplus and Alex Strong published a method of sound synthesis that is reduced to this scheme, with the addition of the mean between neighbouring cells, which simulates damping, and which could be carried out in real time by the microprocessors of the period.

A third program replaces derivatives with differences, and computes the value at a point at the next time from the values at the point itself and at the two adjacent ones. Richard Courant, Kurt Friedrichs and Hans Lewy proved in 1928 that such a procedure can converge only if in a step of duration $h$ the wave travels a distance not greater than that between two points, $vh \leq a$. The reason is of an informational nature: the exact value depends on the data contained in an interval of width $2vt$, and a program that consults a smaller interval ignores a part of the necessary data. A similar limitation holds for a quantum circuit composed of gates between adjacent qubits, in which after $d$ layers a measurement can depend only on the qubits that are at most $d$ places away.

## Problem: Two strings tied together {#giunzione}

A string of density $\mu_1$ is tied at the origin to one of density $\mu_2$, with the same tension. A wave of amplitude 1 arrives from the first. Compute the amplitudes of the reflected and of the transmitted wave, and verify the conservation of energy.

```svolgimento
The angular frequency $\omega$ is the same in the two strings, because the knot moves with a single frequency. The wave numbers are $k_1 = \omega/v_1$ and $k_2 = \omega/v_2$. Use complex waves and omit the common factor $e^{-i\omega t}$:

$$u = e^{ik_1x} + r\,e^{-ik_1x} \text{ for } x < 0, \quad u = t\,e^{ik_2x} \text{ for } x > 0.$$

At the knot the displacement is the same on the two sides. The derivative too must be continuous: the transverse force is the tension multiplied by the slope, and a finite difference, acting on a knot without mass, would produce an infinite acceleration. The two conditions are

$$1 + r = t, \quad k_1(1 - r) = k_2t,$$

and have as solution

$$r = \frac{k_1 - k_2}{k_1 + k_2}, \quad t = \frac{2k_1}{k_1 + k_2}.$$

The energy carried in the unit of time by a wave of amplitude $A$ is proportional to $\mu v\omega^2|A|^2$. Since $\mu v = \tau/v = \tau k/\omega$, for equal tension and angular frequency it is proportional to $k|A|^2$. Compute

$$k_1r^2 + k_2t^2 = \frac{k_1(k_1 - k_2)^2 + 4k_1^2k_2}{(k_1 + k_2)^2} = \frac{k_1(k_1 + k_2)^2}{(k_1 + k_2)^2} = k_1,$$

which is the incident energy.

If the second string is much heavier, $k_2$ grows and $r$ tends to $-1$: the knot behaves like a fixed end. If the strings are equal the reflection disappears. The same two conditions, continuity of the function and of the derivative, will be imposed on the wave function of an electron that meets a potential step, and will give the same formulas.
```

## Problem: Phase and group in three media {#mezzi}

Compute the phase and group velocities for the chain of beads with $ka = \pi/2$ and with $ka = \pi$, for the waves of the open sea with a wavelength of 100 metres, and for a relation of the form $\omega = Ck^2$.

```svolgimento
For the chain the phase velocity is $2\omega_0\sin(ka/2)/k$, and the group velocity, differentiating (8), is $\omega_0a\cos(ka/2)$. With $v = \omega_0a$:

| $ka$ | Phase velocity | Group velocity |
|---|---|---|
| close to $0$ | $v$ | $v$ |
| $\pi/2$ | $0.900\,v$ | $0.707\,v$ |
| $\pi$ | $0.637\,v$ | $0$ |

For $ka = \pi$ neighbouring beads oscillate in opposite directions. The wave is stationary, and a group formed around this wave number stays still.

For deep water $\omega = \sqrt{gk}$, and

$$\frac{\omega}{k} = \sqrt{\frac{g}{k}}, \quad \frac{d\omega}{dk} = \frac{1}{2}\sqrt{\frac{g}{k}}.$$

With $k = 2\pi/100$ per metre and $g = 9.81$ metres per second squared, the phase velocity is 12.5 metres per second and the group velocity 6.2. Whoever observes a train of waves offshore sees the crests arise behind the group, cross it and vanish at the front. The energy, and with it the swell, reaches the shore with the smaller velocity.

If $\omega = Ck^2$, the phase velocity is $Ck$ and the group velocity $2Ck$: the profile overtakes the crests. It is the case of the free electron, with $C = \hbar/2m$.
```

## Problem: The energy of a plucked string {#energia_corda}

A string is pulled at the midpoint by an amount $h$ small with respect to $L$ and released. Compute the initial energy and show that it is equal to the sum of the energies of the modes. Determine what part belongs to the first.

```svolgimento
At the beginning the string is at rest and the energy is due to the stretching alone. The slope is $2h/L$ in the first half and $-2h/L$ in the second, and hence

$$E = \frac{\tau}{2}\int_0^L\left(\frac{\partial u}{\partial x}\right)^2dx = \frac{\tau}{2}\,\frac{4h^2}{L^2}\,L = \frac{2\tau h^2}{L}.$$

The Fourier coefficients, computed in lesson 4 of Algebra, are $b_n = 8h/(\pi^2n^2)$ in absolute value for odd $n$, and zero for even $n$. The angular frequencies are $\omega_n = n\pi v/L$, with $v^2 = \tau/\mu$. The energy of the mode $n$ is

$$E_n = \frac{\mu L}{4}\,\frac{n^2\pi^2\tau}{\mu L^2}\,\frac{64h^2}{\pi^4n^4} = \frac{16\,\tau h^2}{\pi^2L}\,\frac{1}{n^2}.$$

The sum of the inverses of the squares of the odd integers is $\pi^2/8$, and one obtains

$$\sum_{n} E_n = \frac{16\,\tau h^2}{\pi^2L}\,\frac{\pi^2}{8} = \frac{2\tau h^2}{L},$$

in agreement with the direct calculation. The part of the first mode is $8/\pi^2$, about 81%, and that of the third 9%.

The result is a case of Parseval’s relation, applied to the derivative of $u$. In quantum mechanics the same sum will give the mean energy of a state composed of several levels, with probabilities in the place of the squares of the coefficients.
```
