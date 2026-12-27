---
titolo: Complex numbers
obiettivo: Define complex numbers, interpret their product as a rotation and explain what part they play in the description of waves and amplitudes.
simbolo: rotazione
fonti: R. Bombelli, L’Algebra, 1572 | L. Euler, Introductio in analysin infinitorum, 1748 | C. Wessel, Om Directionens analytiske Betegning, 1799 | J.-R. Argand, Essai sur une manière de représenter les quantités imaginaires dans les constructions géométriques, 1806 | W. R. Hamilton, Theory of Conjugate Functions, or Algebraic Couples, 1837 | C. P. Steinmetz, Complex Quantities and Their Use in Electrical Engineering, 1893 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | D. Aharonov, A Simple Proof that Toffoli and Hadamard are Quantum Universal, 2003 | M.-O. Renou and others, Quantum Theory Based on Real Numbers Can Be Experimentally Falsified, 2021 | M.-C. Chen and others, Ruling Out Real-Valued Standard Formalism of Quantum Theory, 2022 | Lay, app. B, §5.5
---
Complex numbers entered mathematics through equations of the third degree, in a case in which the result sought was an ordinary number. The solution formula published by Gerolamo Cardano in 1545 sometimes requires the square root of a negative number to be extracted, although the equation has real solutions, and in 1572 Rafael Bombelli showed that the calculation can be carried on, provided that rules are established for operating with those roots, which were nevertheless regarded for more than two centuries as an artifice. The geometric interpretation, found by Caspar Wessel in 1797 and independently by Jean-Robert Argand in 1806, was accepted only after Carl Friedrich Gauss had set it out in 1831; two years later William Rowan Hamilton proposed to define complex numbers as pairs of real numbers, eliminating every reference to impossible quantities.

In quantum mechanics amplitudes are complex numbers, and the reader has already met their effect in the interference patterns of the historical part. This lesson sets out their algebra, derives from it the connection with oscillations and discusses, in the final part, whether the theory could do without them.

## Bombelli’s equation {#bombelli}

Consider the equation

$$x^3 = 15x + 4,$$

which admits the solution $x = 4$, as is verified by substitution. Cardano’s formula gives for it instead the expression

$$x = (2 + \sqrt{-121})^{1/3} + (2 - \sqrt{-121})^{1/3}.$$

Bombelli supposed that the two cube roots had the form $a + b\sqrt{-1}$ and $a - b\sqrt{-1}$, with the same real numbers $a$ and $b$, and found that $a = 2$ and $b = 1$ satisfy the condition, since

$$(2 + \sqrt{-1})^3 = 8 + 12\sqrt{-1} - 6 - \sqrt{-1} = 2 + 11\sqrt{-1}$$

and $11\sqrt{-1}$ is the square root of $-121$. In the sum the terms that contain $\sqrt{-1}$ cancel, and $x = 4$ remains. The procedure leads from a real datum to a real result through quantities that are not real, and it was this circumstance that prevented them from being discarded. The same situation will present itself in quantum computing, where the data and the probabilities are real numbers and the intermediate amplitudes are complex.

## Definition and operations {#definizione}

A **complex number** is an ordered pair $(a, b)$ of real numbers, called respectively **real part** and **imaginary part**. Pairs are added component by component and multiplied according to the rule

$$(a, b)(c, d) = (ac - bd,\; ad + bc).$$

The pairs of the form $(a, 0)$ are added and multiplied like real numbers, and are identified with them. The pair $(0, 1)$, denoted by $i$, has as its square $(-1, 0)$, that is $-1$. Every complex number is therefore written $z = a + ib$, and rule (4) is obtained by expanding the product with the ordinary rules and replacing $i^2$ with $-1$. Hamilton’s definition shows that no further hypothesis is necessary: whoever admits real numbers also admits their pairs.

The **conjugate** of $z = a + ib$ is $z^* = a - ib$. The product $z z^* = a^2 + b^2$ is real and non-negative, and its square root is called the **modulus**:

$$|z| = \sqrt{a^2 + b^2}.$$

If $z$ is different from zero its inverse is $z^*/|z|^2$, and division is therefore always possible. The conjugate of a product is equal to the product of the conjugates, and it follows that $|zw| = |z|\,|w|$. For four integers this equality states that the product of two sums of two squares is again a sum of two squares, a property that was known to arithmeticians long before the definition of complex numbers.

## The plane and rotations {#piano}

To the pair $(a, b)$ there corresponds a point of the plane, or the arrow that joins the origin to that point. The sum is then the composition of arrows according to the parallelogram rule. To interpret the product it is convenient to describe the arrow by means of its length $r = |z|$ and of the angle $\theta$ that it forms with the real axis, called **argument** or **phase**:

$$z = r\,(\cos\theta + i\sin\theta).$$

Multiplying two numbers written in this form, with moduli $r$ and $s$ and phases $\theta$ and $\varphi$, one finds

$$zw = rs\,\left[(\cos\theta\cos\varphi - \sin\theta\sin\varphi) + i\,(\sin\theta\cos\varphi + \cos\theta\sin\varphi)\right],$$

and the two brackets are the expressions of the cosine and the sine of $\theta + \varphi$, so that in a product the moduli are multiplied and the phases are added. Multiplication by a number of modulus 1 therefore rotates every arrow by a fixed angle without changing its length, and in particular $i$ corresponds to a quarter turn. The relation $i^2 = -1$ expresses the fact that two consecutive quarter turns reverse the arrow.

```figura nome=giro
The product of two complex numbers. The first has modulus 0.9 and phase 35°, the second modulus 1.2 and phase 70°.
```

## The exponential {#esponenziale}

The addition of the phases in a product recalls the addition of the exponents in the product of two powers, and the similarity has a precise reason, which is recognised by considering the function $f(\theta) = \cos\theta + i\sin\theta$. Differentiating one obtains

$$f'(\theta) = -\sin\theta + i\cos\theta = i f(\theta), \quad f(0) = 1.$$

The exponential $e^{k\theta}$ is, for real $k$, the only function that is 1 at the origin and is equal to its own derivative divided by $k$. Extending the definition to the value $k = i$ one has **Euler’s formula**, published in 1748:

$$e^{i\theta} = \cos\theta + i\sin\theta.$$

Uniqueness is proved in a few lines: if $g$ satisfies (8), the derivative of the product $g(\theta)f(\theta)^*$ is $i g f^* - i g f^* = 0$, so that the product is constant and equal to 1, and since $f^*$ is the inverse of $f$ one concludes that $g = f$. There follow the expressions

$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \quad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i},$$

with which trigonometric identities are reduced to products of powers. Raising (9) to the power $n$, for example, one has $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$, and from the comparison of the real and imaginary parts one derives the formulas for the multiples of an angle.

## Oscillations {#oscillazioni}

If the phase grows uniformly in time, $\theta = \omega t$, the number $Ae^{i\omega t}$ travels along a circle of radius $|A|$, and its real part performs an oscillation. The quantity $\omega$ is the **angular frequency**, and the period is $2\pi/\omega$. Writing it in this way offers an advantage in calculation, because differentiating with respect to time is equivalent to multiplying by $i\omega$; the differential equations of oscillations are thus transformed into algebraic equations. Charles Proteus Steinmetz introduced the method in 1893 in the study of alternating currents, where it is still in use.

```figura nome=ombra
A complex number of constant modulus that rotates, and its real part, traced as time passes.
```

When two oscillations with the same angular frequency are added, the factor $e^{i\omega t}$ is taken out, and the result depends only on the sum of the **complex amplitudes**. Let $1$ and $e^{i\varphi}$ be the amplitudes of two equal waves that arrive at the same point with a phase difference $\varphi$. The squared modulus of the sum is

$$|1 + e^{i\varphi}|^2 = (1 + e^{i\varphi})(1 + e^{-i\varphi}) = 2\,(1 + \cos\varphi),$$

and one finds again the formula of interference met in the second lesson of the historical part. The term $2\cos\varphi$ comes from the two mixed products, which would be missing if the squared moduli were added. Formula (11) contains the whole difference between a theory that adds amplitudes and one that adds probabilities.

## The roots of unity {#radici}

The equation $z^n = 1$ has exactly $n$ complex solutions. The modulus of $z$ must be 1, and the phase must be such that, multiplied by $n$, it gives a whole number of turns; setting $\omega = e^{2\pi i/n}$, the solutions are

$$1,\; \omega,\; \omega^2,\; \ldots,\; \omega^{n-1},$$

and occupy the vertices of a regular polygon. On the following property depend the Fourier transform and almost all the algorithms of module 5. For every integer $k$ that is not a multiple of $n$

$$\sum_{j=0}^{n-1} \omega^{jk} = 0,$$

while the sum is $n$ if $k$ is a multiple of $n$, since in that case all the addends are equal to 1. To prove (13), observe that the sum $S$ satisfies $\omega^k S = S$, because the multiplication carries each addend into the next and the last into the first; since $\omega^k$ is different from 1, it must be that $S = 0$.

```figura nome=radici
The eight eighth roots of unity, raised to a power and added one after the other. The scale of the sum changes from one moment to the next.
```

## The phases of a qubit {#fasi}

The state of a qubit is described by two complex amplitudes $\alpha$ and $\beta$, such that $|\alpha|^2 + |\beta|^2 = 1$, and the two terms of the sum are the probabilities of the results 0 and 1. A probability is a squared modulus and does not change if both amplitudes are multiplied by the same number $e^{i\gamma}$: the **global phase** has no observable effects. The **relative phase**, that is the difference between the phases of $\alpha$ and of $\beta$, is on the contrary measurable, provided that the two amplitudes are added before the reading. The following circuit realises (11) with $\varphi = \pi/3$.

```esempio vista=amplitudes
// Transforms a difference of phase into a difference of probability.

// The qubit starts from the state 0.
qubit q;
// Divides the state into two equal amplitudes.
h q;
// Turns by 60° the phase of the amplitude of the value 1.
p(pi/3) q;
// Adds and subtracts the two amplitudes, which now interfere.
h q;
```
```uscita
0 3/4
1 1/4
```

After the second H gate the amplitude of the state 0 is $(1 + e^{i\varphi})/2$, and its probability is a quarter of (11), that is $(1 + \cos\varphi)/2$. For $\varphi = \pi/3$ the cosine is $1/2$, and one obtains the fractions indicated.

## Are complex numbers indispensable? {#necessari}

In classical physics the use of complex numbers is a convenience, since at the end of the calculation only the real part is considered. Erwin Schrödinger would have liked the situation to remain the same: in a letter to Hendrik Lorentz of 6 June 1926 he called the presence of complex numbers in his own equation unpleasant, and declared himself convinced that the wave function was at bottom a real function.

A first answer is that they can always be eliminated by doubling the components. To the pair $a + ib$ one makes correspond the real matrix

$$a + ib \mapsto \pmatrix{a & -b \\ b & a},$$

which acts on the plane like the multiplication by that number. A unitary matrix of order $n$ becomes in this way an orthogonal matrix of order $2n$, and a circuit on $n$ qubits with complex amplitudes is reproduced with real amplitudes by adding a single qubit, in which the real and the imaginary part are recorded. The result is derived from the work of Ethan Bernstein and Umesh Vazirani of 1997. Complex numbers are therefore not indispensable to quantum computation, whose advantages depend on the possibility that the amplitudes have a negative sign.

In 2021 Marc-Olivier Renou and his collaborators posed the question in a more precise form. Suppose that the spaces of states are real and that two systems prepared independently are composed, as in the ordinary theory, by means of the tensor product. There then exists an experiment with two independent sources and three observers for which the real theory predicts correlations smaller than those of the complex theory, whatever the dimension of the spaces. Two groups carried out the test in 2022 and found values incompatible with the real theory. The result does not contradict the previous one, because the additional qubit of the real circuit is shared by all the parties, and a shared element is precisely what the hypothesis of independence of the sources excludes. The conclusion therefore concerns a real theory with a given rule of composition, and whoever wished to keep real numbers would have to modify that rule.

## The classical counterpart {#classico}

A classical computer represents a complex number with two real numbers in floating point, and rule (4) requires four products and two sums. The products can be reduced to three, by computing $ac$, $bd$ and $(a + b)(c + d)$: the real part is the difference of the first two, and the imaginary one is obtained by subtracting both from the third. The idea of exchanging a multiplication for a few sums is the same that in 1960 led Anatoly Karatsuba to multiply two integers of $n$ digits with a number of operations proportional to $n^{1.585}$, instead of $n^2$.

Since the representation is approximate, when one multiplies repeatedly by the same rounded $e^{i\theta}$ the modulus drifts away from 1, and the programs that simulate a quantum register must check that the sum of the probabilities remains equal to 1 within the desired precision. A quantum device meets an analogous difficulty in a different form: phases are continuous quantities, every gate realises them with a small error, and the errors accumulate. Correction, set out in module 7, is possible because the check measurement reduces a continuous error to a finite set of cases.

## Problem: Bombelli’s three solutions {#tre_soluzioni}

Find all the solutions of the equation $x^3 = 15x + 4$ by means of the complex cube roots that appear in Cardano’s formula.

```svolgimento
Look for a solution of the form $x = u + v$. Since $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$, the equation is satisfied if

$$u^3 + v^3 = 4, \quad uv = 5.$$

The cubes therefore have sum 4 and product 125, and are the roots of $t^2 - 4t + 125 = 0$, that is $2 \pm 11i$. Bombelli showed that $(2 + i)^3 = 2 + 11i$. Every number different from zero has however three cube roots, which are obtained from one of them by multiplying it by the third roots of unity $1$, $\omega$ and $\omega^2$, where

$$\omega = e^{2\pi i/3} = -\frac{1}{2} + i\,\frac{\sqrt{3}}{2}.$$

The condition $uv = 5$ pairs the roots: if $u = \omega^k(2 + i)$, it must be that $v = \omega^{-k}(2 - i)$, which is the conjugate of $u$, given that $(2 + i)(2 - i) = 5$. It follows that $x = u + u^*$ is twice the real part of $u$, and is always real.

For $k = 0$ one has $x = 4$. For $k = 1$ the real part of $\omega(2 + i)$ is $-1 - \sqrt{3}/2$, and for $k = 2$ it is $-1 + \sqrt{3}/2$. The three solutions are

$$x = 4, \quad x = -2 - \sqrt{3}, \quad x = -2 + \sqrt{3}.$$

As a check, divide the polynomial $x^3 - 15x - 4$ by $x - 4$: the quotient is $x^2 + 4x + 1$, whose roots are indeed $-2 \pm \sqrt{3}$.
```

## Problem: Many slits {#fenditure}

An opaque screen has $N$ equally spaced slits, and the waves that come from them arrive at a distant point with equal amplitudes and with phases $0, \varphi, 2\varphi, \ldots, (N - 1)\varphi$. Compute the intensity, taking as unit that of a single slit, and determine the values of $\varphi$ for which it is greatest and those for which it vanishes.

```svolgimento
The overall amplitude is the sum of a geometric progression of ratio $e^{i\varphi}$:

$$A = \sum_{j=0}^{N-1} e^{ij\varphi} = \frac{e^{iN\varphi} - 1}{e^{i\varphi} - 1},$$

if $\varphi$ is not a multiple of $2\pi$. One takes $e^{iN\varphi/2}$ out of the numerator and $e^{i\varphi/2}$ out of the denominator; recalling the expression of the sine by means of exponentials,

$$A = e^{i(N-1)\varphi/2}\,\frac{\sin(N\varphi/2)}{\sin(\varphi/2)}.$$

The first factor has modulus 1, and the intensity is

$$I = \frac{\sin^2(N\varphi/2)}{\sin^2(\varphi/2)}.$$

For $N = 2$, since $\sin\varphi = 2\sin(\varphi/2)\cos(\varphi/2)$, one obtains again $4\cos^2(\varphi/2) = 2(1 + \cos\varphi)$.

When $\varphi$ is a multiple of $2\pi$ all the addends are 1 and $I = N^2$, the greatest value, since the modulus of a sum does not exceed the sum of the moduli. The intensity vanishes when $N\varphi$ is a multiple of $2\pi$ and $\varphi$ is not: the addends are then the $N$-th roots of unity, possibly repeated, and their sum is zero. Between two principal maxima there are therefore $N - 1$ zeros.

The first zero is found at $\varphi = 2\pi/N$, so that the maximum becomes narrower as $N$ grows, while its height grows as $N^2$. The quantum Fourier transform behaves in the same way, and phase estimation owes its precision to this fact.
```

## Problem: Eliminating complex numbers {#eliminare}

Prove that the correspondence between $a + ib$ and the real matrix with rows $(a, -b)$ and $(b, a)$ preserves sums, products and conjugation, and that, applied to every element of a unitary matrix of order $n$, it produces an orthogonal matrix of order $2n$.

```svolgimento
Let $R(z)$ denote the matrix associated with $z$. For sums the property is evident. For products compute

$$\pmatrix{a & -b \\ b & a}\pmatrix{c & -d \\ d & c} = \pmatrix{ac - bd & -(ad + bc) \\ ad + bc & ac - bd},$$

which is the matrix associated with $(ac - bd) + i(ad + bc)$. The conjugate $a - ib$ corresponds finally to the matrix with the sign of $b$ changed, which is the transpose: $R(z^*) = R(z)^T$.

Now let $U$ be a complex matrix of order $n$, and let $R(U)$ be the real matrix of order $2n$ obtained by replacing every element $u_{jk}$ with the block $R(u_{jk})$. Block matrices are multiplied with the ordinary rule, treating the blocks as elements in the order in which they appear. The block in position $(j, k)$ of $R(U)R(V)$ is therefore

$$\sum_{l} R(u_{jl})R(v_{lk}) = R\left(\sum_{l} u_{jl}v_{lk}\right),$$

and one concludes that $R(U)R(V) = R(UV)$. The transpose of $R(U)$ has in position $(j, k)$ the block $R(u_{kj})^T = R(u_{kj}^*)$, that is, it coincides with $R(U^\dagger)$. If $U$ is unitary,

$$R(U)^T R(U) = R(U^\dagger U) = R(I),$$

and $R(I)$ is the identity matrix of order $2n$. The matrix $R(U)$ is real and its transpose is its inverse: it is therefore orthogonal.

With $n = 2^q$ the doubled dimension is $2^{q+1}$, that of a register with one more qubit, whose value distinguishes the real part of every amplitude from the imaginary one. The probabilities of the results on the original qubits are preserved, because $a^2 + b^2$ is the sum of the probabilities of the two values of the added qubit.
```
