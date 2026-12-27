---
titolo: State and Hamiltonian
obiettivo: Describe a classical system by its energy alone, derive its motion in the phase plane and identify the structure that quantum theory preserves.
simbolo: moto
fonti: S.-D. Poisson, Mémoire sur la variation des constantes arbitraires dans les questions de mécanique, 1809 | W. R. Hamilton, On a General Method in Dynamics, 1834 | W. R. Hamilton, Second Essay on a General Method in Dynamics, 1835 | J. Liouville, Sur la théorie de la variation des constantes arbitraires, 1838 | P. A. M. Dirac, The Fundamental Equations of Quantum Mechanics, 1925 | L. Verlet, Computer “Experiments” on Classical Fluids, 1967 | E. Fredkin, T. Toffoli, Conservative Logic, 1982 | E. Hairer, C. Lubich, G. Wanner, Geometric Numerical Integration Illustrated by the Störmer–Verlet Method, 2003 | D. D. Nolte, The Tangled Tale of Phase Space, 2010 | Halliday, Resnick, Walker, §§8.3, 15.1–15.4 | Zee, §III.3
---
The first lesson of the historical part defined the state of a classical system as the pair formed by the position and the momentum, and stated the equations by which William Rowan Hamilton, between 1834 and 1835, made the motion follow from a single function. It is now necessary to derive them and to learn to use them, because quantum mechanics was constructed on their model: Schrödinger’s equation contains the same function of Hamilton, transformed into an operator, and the rule by which Paul Dirac translated one theory into the other, in 1925, concerns an operation introduced by Siméon-Denis Poisson in 1809 to compute the orbits of the planets.

The exposition is confined for the most part to a single coordinate, a case in which the state is a point of the plane, the motion is a curve, and all the properties of interest can be drawn.

## From energy to motion {#energia}

A particle of mass $m$ moves along a line under the action of a force that depends on the position alone. A force of this kind can always be written as the opposite of the derivative of a function $V(x)$, the **potential energy**. Setting $p = m\,dx/dt$, Newton’s law is equivalent to the two equations of the first order

$$\frac{dx}{dt} = \frac{p}{m}, \quad \frac{dp}{dt} = -\frac{dV}{dx}.$$

Now consider the total energy, expressed by means of the position and the momentum,

$$H(x, p) = \frac{p^2}{2m} + V(x).$$

Its derivative with respect to $p$ is $p/m$, and that with respect to $x$ is $dV/dx$. Equations (1) are therefore rewritten in the form

$$\frac{dx}{dt} = \frac{\partial H}{\partial p}, \quad \frac{dp}{dt} = -\frac{\partial H}{\partial x},$$

which holds also when $H$ is a function more complicated than (2), as happens for a particle in a magnetic field or for coordinates other than Cartesian ones. The function $H$, which is called the **Hamiltonian**, summarises the entire law of motion, and to assign it is equivalent to specifying the system.

The conservation of energy follows immediately, because along the motion the derivative of $H$ with respect to time is

$$\frac{dH}{dt} = \frac{\partial H}{\partial x}\frac{dx}{dt} + \frac{\partial H}{\partial p}\frac{dp}{dt} = \frac{\partial H}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial H}{\partial p}\frac{\partial H}{\partial x} = 0.$$

The two terms cancel as an effect of the negative sign in the second equation. The point that represents the state therefore remains on the line of the plane along which $H$ has its initial value, and the geometry of the level lines determines the form of the possible motions before any differential equation is solved.

## Reading a phase plane {#piano}

Take as an example a potential energy with two minima separated by a hill,

$$V(x) = \frac{x^4}{4} - \frac{x^2}{2},$$

in units in which the mass is 1. The minima are found at $x = \pm 1$, where $V = -1/4$, and the intermediate maximum at the origin, where $V = 0$. To every value $E$ of the energy there corresponds the momentum $p = \pm\sqrt{2(E - V(x))}$, which exists only where $V(x) \leq E$. At the points at which $V(x) = E$ the particle stops and turns back.

For negative $E$ the condition is satisfied in two distinct intervals, and the level line is composed of two closed curves. The particle remains indefinitely in the half in which it is, since to pass into the other it would have to cross a region in which its kinetic energy would be negative. For positive $E$ there is a single curve, which encloses both minima, so that the value $E = 0$ separates the two behaviours.

```figura nome=paesaggio
A potential energy with two minima and the corresponding phase plane. The sphere and the cube represent the same state.
```

The separation between the two halves is a clear prediction of classical mechanics, and lesson 7 will show that quantum theory contradicts it: a particle with energy lower than the hill passes from one side to the other, and the machines that employ superconducting circuits or quantum dots make use of this.

## The oscillator in a single variable {#oscillatore}

Near a minimum every regular potential energy is approximated by a parabola, and the motion by that of a **harmonic oscillator**, with Hamiltonian

$$H = \frac{p^2}{2m} + \frac{m\omega^2x^2}{2}.$$

The level lines are ellipses. By a suitable choice of the units on the two axes they become circles, and it is convenient to gather the two variables into a complex number:

$$a = \sqrt{\frac{m\omega}{2}}\,x + \frac{i}{\sqrt{2m\omega}}\,p.$$

From (3) one obtains the law of motion of $a$, which is a single equation, and the energy takes a particularly simple form:

$$\frac{da}{dt} = -i\omega a, \quad a(t) = a(0)\,e^{-i\omega t}, \quad H = \omega\,|a|^2.$$

The state travels along a circle in the clockwise sense with angular velocity $\omega$, whatever the amplitude. The position is proportional to the real part of $a$, the momentum to the imaginary part, and the energy to the square of the radius.

```figura nome=rotore
Two oscillators with the same angular frequency and different amplitudes, represented by the complex variable of (7).
```

Equation (8) is the shortest bridge between classical and quantum mechanics. The factor $e^{-i\omega t}$ is the same that accompanies a state of definite energy, and an equation of the first order in time with an imaginary coefficient has the form of Schrödinger’s equation. In lesson 8 the variable $a$ will become the operator that subtracts a quantum of energy, and $|a|^2$, up to a constant, the number of quanta.

## Poisson brackets {#parentesi}

Any quantity is a function $A(x, p)$ of the state, and varies in time because the state moves. Repeating for $A$ the calculation carried out for the energy one finds

$$\frac{dA}{dt} = \frac{\partial A}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial A}{\partial p}\frac{\partial H}{\partial x} = \{A, H\},$$

where, for any two functions, one has set

$$\{A, B\} = \frac{\partial A}{\partial x}\frac{\partial B}{\partial p} - \frac{\partial A}{\partial p}\frac{\partial B}{\partial x}.$$

The expression, which is called the **Poisson bracket**, is linear in each factor, changes sign when they are exchanged, and satisfies the rule for the derivative of a product, $\{A, BC\} = \{A, B\}C + B\{A, C\}$. From the definition it also follows that

$$\{x, p\} = 1.$$

Equations (3) are the particular cases of (9) in which $A$ is the position or the momentum. A quantity is conserved if its bracket with $H$ is zero, and since $\{A, H\} = -\{H, A\}$ the relation is symmetric: if $A$ is conserved when the motion is generated by $H$, then $H$ remains unchanged in the transformation generated by $A$. Taking for $A$ the momentum, which generates translations, one has a case of the connection between symmetries and conservation laws established in general by Emmy Noether in 1918.

The algebraic properties of the brackets make it possible to calculate them without resorting to derivatives: with the stated rules alone and with (11) one finds, for example, $\{x, p^2\} = 2p$, and therefore $\{x, H\} = p/m$ by (2). In quantum mechanics position and momentum cease to be functions and become operators, for which the order of the factors matters. The difference $AB - BA$ satisfies the same algebraic rules, and Dirac’s proposal consists in setting it equal to $i\hbar$ times the operator that corresponds to the bracket. Relation (11) thus becomes $xp - px = i\hbar$, the relation from which uncertainty follows.

## The conservation of areas {#area}

Hamilton’s equations possess a property that distinguishes them from other equations of the first order. Consider, in place of a single state, a region of the phase plane, and let it be carried by the motion like a stain in a fluid. The velocity of the fluid at the point $(x, p)$ has as components $\partial H/\partial p$ and $-\partial H/\partial x$, and its divergence, which measures the expansion per unit of area and of time, is

$$\frac{\partial}{\partial x}\frac{\partial H}{\partial p} - \frac{\partial}{\partial p}\frac{\partial H}{\partial x} = 0,$$

because the order of the two derivatives can be exchanged. The area of the region therefore remains constant, however much its form is distorted.

```figura nome=area
A set of states of a pendulum carried by the motion. The enclosed area is computed at every instant on the contour.
```

The theorem bears the name of Joseph Liouville, who in 1838 proved a general property of certain systems of differential equations without mentioning mechanics; David Nolte has reconstructed the tortuous path by which the attribution became established. The result can be interpreted in terms of information, since two disjoint sets of states remain disjoint and keep their area, so that the imperfect knowledge of the initial state, measured by the area within which it is contained, neither increases nor decreases. The quantum counterpart is the unitarity of the evolution, which preserves inner products and hence the distinguishability of states.

## What is preserved of the theory {#passaggio}

The passage to quantum mechanics leaves one part of the structure intact and eliminates another. There remain the Hamiltonian as generator of the motion, the form of the algebraic laws, the reversible character of the evolution. What is lost is the point of the phase plane, that is the idea that position and momentum have definite values together. The area takes on a new meaning, since no quantum state can be concentrated in a region much smaller than $\hbar$, and the number of the distinguishable states contained in a region of area $\mathcal{A}$ is about $\mathcal{A}/2\pi\hbar$. The first exercise derives from the same area the period of the motion, and shows why this rule accounts for the frequencies emitted by atoms.

## The classical counterpart {#classico}

A computer that realises an AND gate sends four inputs to two outputs, and thus makes distinct states coincide, which an isolated Hamiltonian system cannot do. The apparent contradiction is resolved by enlarging the system, given that the excess states are distributed over the molecules of the environment in the form of heat. Edward Fredkin and Tommaso Toffoli showed in 1982 that the enlargement can be controlled: every function is computed with reversible gates, which preserve the inputs in additional outputs, and a set of elastic spheres that collide between suitable walls is a Hamiltonian system capable of carrying them out. The model is purely theoretical, because every imprecision in the position of the spheres is amplified in the collisions. The same gates are those which module 3 will use to write a classical function as a quantum circuit.

On the conservation of areas also depends the quality of numerical simulations. A program advances by finite steps, and each step is an approximate transformation of the plane: if it expands areas, even very slightly, the energy of an oscillator grows exponentially with the number of steps, whereas, if it preserves them exactly, the energy oscillates about the correct value for very long times. The methods of the second type are called **symplectic**. The most widespread is linked to the names of Carl Størmer, who used it in 1907 for the motion of charged particles in the Earth’s magnetic field, and of Loup Verlet, who applied it in 1967 to fluids; the second exercise examines its simplest version. An analogous consideration guides quantum simulation, in which every approximate step is realised by gates, and is therefore exactly unitary.

## Problem: The period and the area {#periodo}

For a closed motion of energy $E$ let $\mathcal{A}(E)$ be the area enclosed by the trajectory in the phase plane. Prove that the period is $T = d\mathcal{A}/dE$. Apply the result to the harmonic oscillator and to a ball that bounces without losses on the floor. Explain what is deduced from this if the area can take only the values $nh$, with $n$ an integer.

```svolgimento
The area is the integral of $p$ along the trajectory, travelled in the two directions:

$$\mathcal{A}(E) = 2\int_{x_1}^{x_2} \sqrt{2m(E - V(x))}\,dx,$$

where $x_1$ and $x_2$ are the points at which the particle stops. Differentiating with respect to $E$, the terms that come from the ends vanish because there $p = 0$, and there remains

$$\frac{d\mathcal{A}}{dE} = 2\int_{x_1}^{x_2} \frac{m}{p}\,dx = 2\int_{x_1}^{x_2} \frac{dx}{v} = T,$$

since $dx/v$ is the time taken to travel $dx$ and the factor 2 takes the return into account.

For the oscillator the trajectory is an ellipse with semi-axes $\sqrt{2E/m\omega^2}$ and $\sqrt{2mE}$, of area

$$\mathcal{A} = \pi\sqrt{\frac{2E}{m\omega^2}}\,\sqrt{2mE} = \frac{2\pi E}{\omega},$$

and the derivative is $2\pi/\omega$, independent of the energy.

For the ball $V = mgx$ with $x \geq 0$, and the greatest height is $\ell = E/mg$. One obtains

$$\mathcal{A} = 2\int_0^{\ell}\sqrt{2m(E - mgx)}\,dx = \frac{4\sqrt{2m}}{3mg}\,E^{3/2}, \quad T = \frac{2\sqrt{2mE}}{mg} = 2\sqrt{\frac{2\ell}{g}},$$

that is, twice the time of fall from the height $\ell$, as it must be.

If the allowed areas are the multiples of $h$, the difference of energy between two consecutive levels is, for large $n$, $\Delta E \approx h/(d\mathcal{A}/dE) = h/T$. The radiation emitted in the passage, of frequency $\Delta E/h$, then has the frequency $1/T$ of the classical motion. The condition on areas was used by Niels Bohr and Arnold Sommerfeld before quantum mechanics; for the oscillator it gives $E = n\hbar\omega$, which differs from the correct result only by the constant $\hbar\omega/2$.
```

## Problem: Two programs for an oscillator {#programmi}

In units in which $m = \omega = 1$, a program advances by a step $h$ by computing $x' = x + hp$ and $p' = p - hx$. A second program computes first $p' = p - hx$ and then $x' = x + hp'$, using the value already updated. Compare the behaviour of the energy in the two cases, with $h = 0.1$ and a thousand steps.

```svolgimento
In the first program one has

$$x'^2 + p'^2 = (x + hp)^2 + (p - hx)^2 = (1 + h^2)(x^2 + p^2).$$

The energy is multiplied at every step by $1 + h^2 = 1.01$, and after a thousand steps by $1.01^{1000} \approx 21\,000$. The matrix of the step has determinant $1 + h^2$, and areas increase in the same proportion, so that a reduction of $h$ slows the growth without eliminating it.

The second program applies the matrix

$$\pmatrix{x' \\ p'} = \pmatrix{1 - h^2 & h \\ -h & 1}\pmatrix{x \\ p},$$

whose determinant is $(1 - h^2) + h^2 = 1$: areas are preserved. The energy is not conserved exactly, and nevertheless there exists a quantity close to it that remains unchanged. Set

$$Q(x, p) = x^2 + p^2 - hxp.$$

Substituting $p = p' + hx$ one finds $Q(x, p) = x^2 + p'^2 + hxp'$, and substituting $x' = x + hp'$ one finds $Q(x', p') = x^2 + p'^2 + hxp'$. The two values coincide.

Since $|xp| \leq (x^2 + p^2)/2$, the sum $x^2 + p^2$ always lies between $Q/(1 + h/2)$ and $Q/(1 - h/2)$, and the energy oscillates within about 5% of a mean value, after a thousand steps as after a thousand million. The two programs carry out the same number of operations, and differ only in the order of the two instructions.
```

## Problem: Angular momentum {#momento}

For a particle in space the angular momentum has components $L_x = yp_z - zp_y$, $L_y = zp_x - xp_z$ and $L_z = xp_y - yp_x$, and the Poisson bracket is the sum of the terms relating to the three coordinates. Compute $\{L_x, L_y\}$, and study the motion of the three components when $H = \Omega L_z$.

```svolgimento
The only fundamental brackets different from zero are $\{x, p_x\} = \{y, p_y\} = \{z, p_z\} = 1$ and those with the factors exchanged, which are $-1$. Expanding the product,

$$\{L_x, L_y\} = \{yp_z, zp_x\} - \{yp_z, xp_z\} - \{zp_y, zp_x\} + \{zp_y, xp_z\}.$$

The second and the third term contain no conjugate pairs and are zero. In the first the only pair is $p_z$ with $z$, in the last $z$ with $p_z$:

$$\{yp_z, zp_x\} = yp_x\{p_z, z\} = -yp_x, \quad \{zp_y, xp_z\} = xp_y\{z, p_z\} = xp_y.$$

The sum is $xp_y - yp_x = L_z$. Permuting the coordinates cyclically one obtains the other two relations, and altogether

$$\{L_x, L_y\} = L_z, \quad \{L_y, L_z\} = L_x, \quad \{L_z, L_x\} = L_y.$$

If $H = \Omega L_z$, the law of motion of every component is the bracket with $H$:

$$\frac{dL_x}{dt} = \Omega\{L_x, L_z\} = -\Omega L_y, \quad \frac{dL_y}{dt} = \Omega\{L_y, L_z\} = \Omega L_x, \quad \frac{dL_z}{dt} = 0.$$

The third component is constant and the first two rotate with angular velocity $\Omega$: the vector describes a cone around the $z$ axis, with unchanged length. It is the motion of precession of a gyroscope, and of a magnetic needle endowed with a rotation of its own in a field.

The calculation has used only the algebra of the brackets. The three relations will continue to hold, with Dirac’s substitution, for the spin of an electron, which is not the product of a position and a momentum, and precession will be the motion of the Bloch vector of a qubit.
```
