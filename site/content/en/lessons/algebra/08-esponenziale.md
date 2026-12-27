---
titolo: Unitary operators and the exponential
obiettivo: Prove that every evolution reversible and uniform in time is the exponential of a Hermitian operator, and compute it as a rotation or as a succession of steps.
simbolo: rotazione
fonti: L. Euler, Formulae generales pro translatione quacunque corporum rigidorum, 1775 | O. Rodrigues, Des lois géométriques qui régissent les déplacements d’un système solide dans l’espace, 1840 | E. Laguerre, Sur le calcul des systèmes linéaires, 1867 | G. Peano, Intégration par séries des équations différentielles linéaires, 1888 | M. H. Stone, On One-Parameter Unitary Groups in Hilbert Space, 1932 | H. F. Trotter, On the Product of Semi-Groups of Operators, 1959 | C. Moler, C. Van Loan, Nineteen Dubious Ways to Compute the Exponential of a Matrix, 1978 and 2003 | S. Lloyd, Universal Quantum Simulators, 1996 | E. Luciano, At the Origins of Functional Analysis: G. Peano and M. Gramegna on Ordinary Differential Equations, 2006 | A. M. Childs, Y. Su, M. C. Tran, N. Wiebe, S. Zhu, Theory of Trotter Error with Commutator Scaling, 2021 | Lay, §§5.7, 6.2 | Zee, pp. 27, 70–88
---
The equation $u' = au$ has the solution $e^{at}u(0)$, and a system of linear equations $\mathbf{u}' = A\mathbf{u}$ is written in the same way, with a matrix in place of the number, which leads one to ask whether the solution too keeps its form. Edmond Laguerre defined in 1867 the exponential of a matrix by means of the series of powers, and Giuseppe Peano proved in 1888 that linear systems are solved by a series of successive integrations, which is reduced to that of the exponential when the coefficients are constant. In the same years Sophus Lie was making of this correspondence the foundation of the theory of continuous groups: a transformation that depends on a parameter is determined by what happens for infinitesimal values of the parameter.

The two lines of research were joined in quantum mechanics, when Marshall Stone proved, in a note of 1930 and in an article of 1932, that every evolution that is unitary and uniform in time is the exponential of a Hermitian operator. The lesson gives the proof in finite dimension, and derives from it two instruments: the description of the gates on one qubit as rotations, and the decomposition of a complicated evolution into simple steps.

## The exponential of a matrix {#serie}

For every square matrix $A$ set

$$e^{tA} = I + tA + \frac{t^2A^2}{2!} + \frac{t^3A^3}{3!} + \ldots$$

The series converges for every matrix, since, if $c$ is the greatest stretching that $A$ produces on vectors of length 1, the stretching produced by $A^k$ is at most $c^k$, and the terms are dominated by those of the numerical series of $e^{ct}$. Differentiating term by term one obtains the property sought, and from the comparison between the powers the one that concerns composition:

$$\frac{d}{dt}\,e^{tA} = A\,e^{tA}, \quad e^{sA}\,e^{tA} = e^{(s + t)A}.$$

The function $\mathbf{u}(t) = e^{tA}\mathbf{u}(0)$ therefore solves the system. If $A$ is Hermitian, with eigenvectors $\ket{v_k}$ and eigenvalues $\lambda_k$, (1) coincides with the definition of function of a matrix given in lesson 7:

$$e^{tA} = \sum_k e^{t\lambda_k}\,\ket{v_k}\bra{v_k}.$$

The series has the advantage of not requiring eigenvectors, and holds also for the matrices that have too few of them.

## Unitary evolutions {#unitarie}

Apply the result to Schrödinger’s equation, where the matrix is $-iH/\hbar$ with $H$ Hermitian. The evolution is

$$U(t) = e^{-iHt/\hbar} = \sum_k e^{-iE_kt/\hbar}\,\ket{k}\bra{k},$$

and its effect is easily described in the energy basis, where every coordinate keeps its modulus and acquires a phase proportional to the time and to the energy. Since the numbers $e^{-iE_kt/\hbar}$ have modulus 1, $U(t)$ is unitary.

```figura nome=avvolgimento
Three values of the energy and the corresponding phases. The energies are 1, 2 and 3.5, in units in which ħ is 1; the circle shows the phase factors.
```

The converse result also holds, because a unitary matrix $U$ has an orthonormal basis of eigenvectors, as the last exercise of lesson 7 proved. One also arrives at it by repeating the argument of the spectral theorem: if $U\ket{v} = \lambda\ket{v}$ one has $|\lambda| = 1$, because lengths are preserved, and $U$ maps into itself the set of the vectors orthogonal to $\ket{v}$, because it preserves angles; one then proceeds by induction. Writing the eigenvalues in the form $e^{-i\theta_k}$ one concludes that every unitary matrix is the exponential $e^{-iK}$ of a Hermitian matrix $K$. The phases $\theta_k$ are defined up to whole turns, and $K$ is therefore not unique.

The ambiguity disappears when an entire family of transformations is considered. An isolated system, whose laws are the same at every instant, evolves in such a way that letting a time $s$ and then a time $t$ elapse is equivalent to letting $s + t$ elapse, that is, $U(s + t) = U(t)U(s)$. Differentiating with respect to $s$ and setting $s = 0$ one finds $U'(t) = U(t)\,U'(0)$, and the solution is $U(t) = e^{tU'(0)}$. Differentiating instead $U^\dagger U = I$ one sees that $U'(0)$ is equal to the opposite of its own adjoint, and can therefore be written $-iH/\hbar$ with $H$ Hermitian.

**Stone’s theorem (finite dimension).** If the transformations $U(t)$ are unitary, depend on time in a differentiable way and are composed by adding the times, there exists a single Hermitian operator $H$ such that $U(t) = e^{-iHt/\hbar}$.

Schrödinger’s equation in its general form therefore follows from three hypotheses: that the evolution is linear, that it preserves probability and that it is uniform in time. It remains to determine which operator belongs to a given system, and this is provided for by the analogy with classical mechanics and by experiment. In the space of functions the statement requires the general form due to Stone, in which $H$ can be unbounded and differentiability is replaced by continuity.

## Rotations {#rotazioni}

For a matrix whose square is the identity the series is easily summed. The even powers of $A$ are equal to $I$, the odd ones to $A$, and gathering them

$$e^{-i\theta A/2} = \cos\frac{\theta}{2}\,I - i\,\sin\frac{\theta}{2}\,A.$$

The three Pauli matrices have this property, and so does every combination of them $\mathbf{n} \cdot \boldsymbol{\sigma} = n_xX + n_yY + n_zZ$ with $\mathbf{n}$ a vector of length 1. This is derived from the formula of the product, which gathers the nine relations between the matrices,

$$(\mathbf{a} \cdot \boldsymbol{\sigma})(\mathbf{b} \cdot \boldsymbol{\sigma}) = (\mathbf{a} \cdot \mathbf{b})\,I + i\,(\mathbf{a} \times \mathbf{b}) \cdot \boldsymbol{\sigma}.$$

The meaning of $\theta$ is recognised by following a matrix $\mathbf{r} \cdot \boldsymbol{\sigma}$, which $U = e^{-i\theta\,\mathbf{n} \cdot \boldsymbol{\sigma}/2}$ transforms into $U(\mathbf{r} \cdot \boldsymbol{\sigma})U^\dagger$. Differentiating with respect to $\theta$ there appears the commutator of $\mathbf{n} \cdot \boldsymbol{\sigma}$ with $\mathbf{r} \cdot \boldsymbol{\sigma}$, and by (6) the matrix corresponds at every instant to a vector that satisfies

$$\frac{d\mathbf{r}}{d\theta} = \mathbf{n} \times \mathbf{r}.$$

It is the equation of a body that rotates about the axis $\mathbf{n}$, and $\theta$ is the angle travelled. The state of a qubit is represented by a vector of this kind, whose components are the mean values of $X$, $Y$ and $Z$, and every gate on one qubit is therefore a rotation, up to a common phase. The H gate, for example, is the rotation by half a turn about the axis midway between $x$ and $z$.

```figura nome=cono
The rotation about the axis midway between x and z, applied to the state 0. In green the axis.
```

After a complete turn the vector $\mathbf{r}$ has returned to its starting point, while (5) with $\theta = 2\pi$ gives $-I$. The sign is a common phase, unobservable as long as the qubit is isolated; lesson 10 of Mechanics will show how to make it visible.

## Sums and products {#prodotti}

If $A$ and $B$ commute one has $e^{A + B} = e^Ae^B$, as for numbers. In the contrary case the equality is false, and an expansion to second order measures the deviation: $e^{hA}e^{hB}$ differs from $e^{h(A+B)}$ by $\frac{1}{2}h^2[A, B]$, up to terms in $h^3$. When the time is divided into $n$ parts the deviation of each step decreases as $1/n^2$, the steps are $n$, and the overall one decreases as $1/n$. One obtains the formula that bears the names of Lie, who met it in the study of groups, and of Hale Trotter, who in 1959 extended it to unbounded operators:

$$e^{-i(A + B)t} = \lim_{n \to \infty}\left(e^{-iAt/n}\,e^{-iBt/n}\right)^n.$$

For Hermitian operators the error can be bounded with an explicit constant. Denoting by $\Vert M\Vert$ the greatest stretching produced by a matrix, the first exercise proves that

$$\Vert e^{-i(A + B)t} - \left(e^{-iAt/n}\,e^{-iBt/n}\right)^n\Vert \leq \frac{t^2}{2n}\,\Vert [A, B]\Vert.$$

The commutator, which in lesson 5 measured the dependence on order, establishes here how many steps are necessary.

Consider for example the H gate, in which the rotation about the oblique axis can be replaced by small alternating rotations about $z$ and $x$, each by an angle $\pi/\sqrt{2}n$. The program does so with two steps, and finds 0 with probability 0.420, while the exact value is 1/2.

```esempio vista=spheres
// Approximates in two steps the rotation by half a turn about the axis midway between x and z.

// The initial state is 0, which the exact rotation would take to the state +.
qubit q;
// First step: rotates about z.
rz(pi / (2 * sqrt(2))) q;
// First step: rotates about x by the same angle.
rx(pi / (2 * sqrt(2))) q;
// Second step, again about z.
rz(pi / (2 * sqrt(2))) q;
// Second step, again about x.
rx(pi / (2 * sqrt(2))) q;
```
```uscita
0 0.4203359893
1 0.5796640107
```

| Steps | Probability of 0 | Distance from the exact rotation | Bound of (9) |
|---|---|---|---|
| 1 | 0.197 | 0.935 | 1.234 |
| 2 | 0.420 | 0.413 | 0.617 |
| 4 | 0.481 | 0.199 | 0.308 |
| 8 | 0.495 | 0.098 | 0.154 |
| 16 | 0.499 | 0.049 | 0.077 |

```figura nome=passi
The path of the state on the sphere with 1, 2, 4 and 8 steps, in amber, and that of the exact rotation, in green.
```

The experiment makes it possible to choose the angle between the two axes and the number of steps.

```esperimento nome=passi
```

## The classical counterpart {#classico}

The numerical calculation of the exponential of a matrix presents difficulties that (1) does not lead one to expect: in 1978 Cleve Moler and Charles Van Loan examined nineteen methods, and the direct summation of the series proved to be among the worst, for the reason that the third exercise illustrates. The procedure most widespread today divides the matrix by a power of 2, so that a few terms are enough, and then squares several times, making use of the second of (2).

For a register of $n$ qubits the difficulty is a different one, since the matrix has order $2^n$, and merely writing down the result is prohibitive. It can be circumvented by means of (8), since the energies of physical systems are almost always sums of terms that concern few particles at a time, and the exponential of each term is a gate on few qubits. Seth Lloyd deduced from this in 1996 that a quantum computer can reproduce the evolution of every system of this kind with a number of gates that grows as a polynomial in the number of particles and in the time. The estimate of the error was refined over a long period, and in 2021 Andrew Childs and his collaborators showed that for the formulas of every order it is governed by nested commutators, of the same type as the one that appears in (9).

The exponential also describes the probabilistic machines that operate in continuous time: if $Q$ is a matrix with non-negative elements off the diagonal and columns of zero sum, $e^{Qt}$ is a stochastic matrix for every $t \geq 0$. The absence of the imaginary unit distinguishes this family from the previous one. The eigenvalues of $Q$ have negative or zero real part, the corresponding components are damped, and the evolution cannot be inverted while preserving probabilities; those of $-iH$ are imaginary, and the inverse of $U(t)$ is $U(-t)$, an evolution of the same kind.

## Problem: The error of a step {#passo_singolo}

Prove that for a single step of duration $h$ the error is at most $\frac{1}{2}h^2\Vert [A, B]\Vert$, and that the errors of $n$ steps at most add up. Deduce (9).

```svolgimento
Set $S(h) = e^{-iAh}e^{-iBh}$ and $U(h) = e^{-i(A + B)h}$. Differentiating,

$$S' = -iAS - i\,e^{-iAh}B\,e^{-iBh} = -i(A + B)S + i\,(B - B_h)\,S, \quad B_h = e^{-iAh}B\,e^{iAh}.$$

The additional term is estimated by observing that $B_0 = B$ and that the derivative of $B_h$ is $-i\,e^{-iAh}[A, B]\,e^{iAh}$. Unitary transformations do not change the greatest stretching, and hence $\Vert B - B_h\Vert \leq h\,\Vert [A, B]\Vert$.

The derivative of $U^\dagger S$ contains only this term, because the others cancel:

$$\frac{d}{dh}\left(U^\dagger S\right) = i\,U^\dagger(B - B_h)\,S.$$

For $h = 0$ one has $U^\dagger S = I$. Integrating from 0 to $h$ one obtains

$$\Vert S - U\Vert = \Vert U^\dagger S - I\Vert \leq \int_0^h s\,\Vert [A, B]\Vert\,ds = \frac{h^2}{2}\,\Vert [A, B]\Vert.$$

For several steps one uses the identity

$$S^n - U^n = \sum_{k = 0}^{n-1} S^{n - 1 - k}\,(S - U)\,U^k,$$

in which all the terms except the first and the last cancel. Since $S$ and $U$ are unitary, every addend has a greatest stretching equal to that of $S - U$, and the sum does not exceed $n\Vert S - U\Vert$. With $h = t/n$ one obtains $n \cdot \frac{1}{2}(t/n)^2\Vert [A, B]\Vert$, which is the right-hand side of (9) of the lesson.

The second part holds for any circuit. If each of $n$ gates is realised with an error $\varepsilon$, the overall error does not exceed $n\varepsilon$: the errors of unitary transformations accumulate at most in proportion to their number, without being amplified.
```

## Problem: Composing two rotations {#due_rotazioni}

Find the axis and the angle of the rotation that is obtained by carrying out first a quarter turn about $x$ and then a quarter turn about $z$. Repeat the calculation in the inverse order, and write the general formula.

```svolgimento
With $\theta = \pi/2$, (5) gives $(I - iX)/\sqrt{2}$ for the first rotation and $(I - iZ)/\sqrt{2}$ for the second. The product, written from right to left, is

$$\frac{(I - iZ)(I - iX)}{2} = \frac{I - iX - iZ - ZX}{2} = \frac{1}{2}\left(I - i(X + Y + Z)\right),$$

since $ZX = iY$. Compare with (5): $\cos\frac{\theta}{2} = \frac{1}{2}$, and the angle is 120°; the axis is the direction $(1, 1, 1)$, the diagonal of a cube, about which a third of a turn exchanges the three axes with one another.

In the inverse order there appears $XZ = -iY$, and the result is $\frac{1}{2}(I - i(X - Y + Z))$. The angle is the same, and the axis is $(1, -1, 1)$. The difference between the two results is the commutator, which here has a geometric aspect: when the order is exchanged the axis is reflected in the plane of the two starting axes.

For rotations by angles $\alpha$ about $\mathbf{a}$ and then $\beta$ about $\mathbf{b}$, (6) of the lesson gives an angle $\gamma$ and an axis $\mathbf{c}$ such that

$$\cos\frac{\gamma}{2} = \cos\frac{\alpha}{2}\cos\frac{\beta}{2} - \mathbf{a} \cdot \mathbf{b}\,\sin\frac{\alpha}{2}\sin\frac{\beta}{2},$$

$$\sin\frac{\gamma}{2}\,\mathbf{c} = \sin\frac{\alpha}{2}\cos\frac{\beta}{2}\,\mathbf{a} + \cos\frac{\alpha}{2}\sin\frac{\beta}{2}\,\mathbf{b} + \sin\frac{\alpha}{2}\sin\frac{\beta}{2}\;\mathbf{b} \times \mathbf{a}.$$

That the composition of two rotations is a rotation had been established by Leonhard Euler in 1775. The formulas with the halved angles are due to Olinde Rodrigues, who published them in 1840, three years before William Rowan Hamilton discovered quaternions, whose rule of multiplication they contain. The matrices $-iX$, $-iY$ and $-iZ$ satisfy the same relations as Hamilton’s three units.
```

## Problem: A deceptive series {#serie_inganna}

Compute $e^{-20}$ by summing the series with numbers of sixteen significant digits, and explain the result. Propose a better procedure.

```svolgimento
The terms of the series are $(-20)^k/k!$. In absolute value they grow as long as $k$ is less than 20, and the greatest is $20^{20}/20!$, equal to 43 million; then they decrease. The exact result is $2.061 \cdot 10^{-9}$, sixteen orders of magnitude smaller.

A computer that keeps sixteen digits represents the greatest term with an error of the order of $5 \cdot 10^{-9}$, larger than the number sought. The terms cancel one another almost entirely, the errors remain, and the program that sums the series gives $6.1 \cdot 10^{-9}$, three times the right value. Adding further terms is useless, because those neglected are extremely small.

One can compute $e^{20}$, whose terms are all positive, and take its inverse. For a matrix inversion can in its turn be imprecise, and the second of (2) is preferred: one computes $e^{-20/64}$, for which a dozen terms that decrease from the beginning are enough, and squares the result six times. One obtains $2.061 \cdot 10^{-9}$ with fifteen exact digits.

For a matrix with eigenvalues very different from one another the phenomenon presents itself even when no element gives any warning of it, and the wrong result can have a plausible appearance. In the case of $-iHt$ the terms grow in the same way, up to $e^{\Vert H\Vert t}$, although the result has stretching 1. Classical simulators therefore subdivide the time into short intervals, precisely as (8) does.
```
