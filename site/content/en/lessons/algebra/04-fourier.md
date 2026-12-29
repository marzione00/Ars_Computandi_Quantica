---
titolo: Fourier analysis
obiettivo: Decompose a function into elementary oscillations, recognise the reasons for this in the symmetry under translation and prove that a short waveform requires many frequencies.
simbolo: periodo
fonti: J. Fourier, Théorie analytique de la chaleur, 1822 | P. G. L. Dirichlet, Sur la convergence des séries trigonométriques, 1829 | H. Wilbraham, On a Certain Periodic Function, 1848 | J. W. Gibbs, Fourier’s Series, 1899 | E. T. Whittaker, On the Functions which are Represented by the Expansions of the Interpolation-Theory, 1915 | H. Nyquist, Certain Topics in Telegraph Transmission Theory, 1928 | C. E. Shannon, Communication in the Presence of Noise, 1949 | J. W. Cooley, J. W. Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series, 1965 | N. Ahmed, T. Natarajan, K. R. Rao, Discrete Cosine Transform, 1974 | H. D. Lüke, The Origins of the Sampling Theorem, 1999 | Lay, §6.8 | Zee, pp. 104, 115–116
---
Towards the middle of the eighteenth century Daniel Bernoulli maintained that every motion of a stretched string is a superposition of sinusoidal oscillations, whose frequencies are multiples of the fundamental one. Jean le Rond d’Alembert and Leonhard Euler objected that a sum of functions so regular could not have reproduced an arbitrary form, and Joseph-Louis Lagrange shared their opinion. The question was reopened when Joseph Fourier, studying the propagation of heat, presented to the Institut de France in December 1807 a memoir in which he represented arbitrary distributions of temperature by trigonometric series. Lagrange opposed the publication, and the complete work appeared only in 1822. A satisfactory proof, with the necessary hypotheses, was given in 1829 by Peter Gustav Lejeune Dirichlet.

With the instruments of the three preceding lessons the problem is formulated in a few words. Sinusoids are an orthogonal basis of a space of functions, and the coefficients of the series are the coordinates in that basis, computed by means of projections. It remains to explain why this basis is preferable to every other, and the reason will be identified in the behaviour of waves with respect to translations.

## Sinusoids as a basis {#base}

Consider the real functions defined between 0 and $L$ and zero at the ends, like the form of a fixed string. The functions $\sin(n\pi x/L)$, with $n$ a positive integer, belong to the space, and the product of two of them is transformed into a difference of cosines:

$$\int_0^L \sin\frac{m\pi x}{L}\,\sin\frac{n\pi x}{L}\,dx = \frac{1}{2}\int_0^L \left[\cos\frac{(m-n)\pi x}{L} - \cos\frac{(m+n)\pi x}{L}\right]dx.$$

The integral of $\cos(k\pi x/L)$ is zero if $k$ is an integer different from zero, and is equal to $L$ if $k = 0$. The functions are therefore orthogonal two by two, and the square of their length is $L/2$. If a function $f$ is equal to the sum of a series $\sum_n b_n\sin(n\pi x/L)$, multiplying by one of the sinusoids and integrating one finds

$$b_n = \frac{2}{L}\int_0^L f(x)\,\sin\frac{n\pi x}{L}\,dx.$$

The coefficient is the coordinate of the projection of $f$ on the direction of the sinusoid. Even when one stops at the first $N$ terms (2) retains a precise meaning, since by the theorem of lesson 3 the partial sum is, among all the combinations of the first $N$ sinusoids, the one that makes the integral of the square of the difference smallest, and increasing $N$ leaves unchanged the coefficients already calculated.

That sinusoids suffice to represent every function is instead a theorem to be proved. Dirichlet showed that for a function composed of a finite number of monotonic and continuous stretches the series converges at every point of continuity to the value of the function, and at the points where it jumps to the mean of the two values. The proof, which requires the study of an oscillating integral, is found in the treatises on analysis; the case of a finite number of points, sufficient for classical and quantum computers, will be proved shortly.

The least favourable example is the constant function equal to 1, which does not vanish at the ends. Formula (2) gives $b_n = 4/(n\pi)$ for odd $n$ and zero for even $n$. With a single term the mean square error is 18.9%, with three terms 6.7%, and it tends to zero as their number grows. Near the ends the partial sums exceed however the correct value by an amount that does not decrease, close to 18%, and which is crowded into an ever narrower region. The phenomenon, described by Henry Wilbraham in 1848 in an article that passed unnoticed, has taken its name from Josiah Willard Gibbs, who drew attention to it in a letter of 1899. Convergence in the mean square is therefore compatible with a maximum error that remains finite.

```figura nome=armoniche
The partial sums of the Fourier series of a constant function between 0 and L.
```

## Exponentials {#esponenziali}

For complex and periodic functions, with period $L$, the convenient basis is

$$e_n(x) = \frac{1}{\sqrt{L}}\,e^{2\pi i n x/L}, \quad n = 0, \pm 1, \pm 2, \ldots,$$

which is orthonormal, because the product $e_m^*e_n$ is an exponential that performs a whole number of turns and has zero integral if $m \neq n$. The sinusoids are combinations of it, as Euler’s formulas show. Every term is characterised by the **wave number** $k = 2\pi n/L$, which measures the variation of the phase per unit of length and is connected with the wavelength by the relation $\lambda = 2\pi/|k|$. The sign of $k$ distinguishes the two directions in which the phase can grow, a distinction absent in the sine and cosine functions and necessary in quantum mechanics, where the wave number determines the momentum.

## The transform on a finite number of points {#finita}

A sequence of $N$ complex numbers $f_0, \ldots, f_{N-1}$ can be considered a periodic function observed at $N$ equidistant points. The lists

$$e_y(x) = \frac{1}{\sqrt{N}}\,e^{2\pi i xy/N}, \quad x, y = 0, 1, \ldots, N - 1,$$

are $N$ vectors of a space of dimension $N$. The inner product of $e_y$ and $e_z$ is the sum of the powers of an $N$-th root of unity, divided by $N$, and by the property proved in lesson 1 it is 1 if $y = z$ and zero otherwise. The vectors therefore form an orthonormal basis, and completeness, which in the continuous case required a difficult theorem, is reduced to the counting of dimensions. The coordinates

$$\hat{f}_y = \frac{1}{\sqrt{N}}\sum_{x=0}^{N-1} e^{-2\pi i xy/N} f_x$$

constitute the **discrete transform**. The matrix that produces them is unitary, and the sum of the squared moduli is the same for $f$ and for $\hat{f}$. The quantum transform of module 5 uses the opposite sign in the exponent: it is the inverse transformation of (5), and the choice between the two is a convention.

## Translations {#traslazioni}

Let $T$ denote the operation that shifts a sequence by one place, taking the last element to the first: $(Tf)_x = f_{x-1}$, where the index is computed modulo $N$. Applied to one of the waves (4) it gives

$$(Te_y)_x = \frac{1}{\sqrt{N}}\,e^{2\pi i (x-1)y/N} = e^{-2\pi i y/N}\,e_y(x).$$

The form of the wave remains the same, and the whole effect of the shift consists in the multiplication by a number of modulus 1. The waves are therefore the eigenvectors of $T$, according to the definition that lesson 7 will study in general, and the eigenvalues are all different. The property singles them out: every basis of eigenvectors of $T$ coincides with (4), up to factors and to the order.

There follows in the first place a property of physical laws. If one of them is the same at all points of space, the operation $A$ that expresses it commutes with translations, $AT = TA$; then $Ae_y$ is still an eigenvector of $T$ with the same eigenvalue, and is therefore a multiple of $e_y$. In the basis of waves every operation of this kind is diagonal, and a system of $N$ coupled equations separates into $N$ independent equations. This is the reason why the same basis serves for heat, for vibrations, for light and for electrons.

In the second place one obtains a result useful to quantum computation: from (6) it follows that, when a sequence is shifted by $s$ places, the coordinate $\hat{f}_y$ is multiplied by $e^{-2\pi i ys/N}$, and its modulus remains unchanged. The probabilities read after a transform depend only on the form of the sequence, whatever the point from which it begins. Shor’s algorithm is founded on this property, because it produces a periodic sequence with a random starting point and has to obtain its period.

```figura nome=traslazione
A sequence of eight values and, in front, its coordinates in the basis of waves: the columns are the moduli, the hands the phases.
```

The program verifies this on four values. The register contains the positions 1 and 3 with equal amplitude, that is a sequence of period 2 that starts from 1. The transform gives its multiples of $4/2$, namely 0 and 2, as it would have done starting from 0.

```esempio vista=amplitudes
// Obtains the period of a sequence, whatever the starting point.

// The register represents a position from 0 to 3.
qubit[2] q;
// The sequence starts from the position 1.
x q[0];
// Superposes the positions 1 and 3, which are 2 apart.
h q[1];
// Begins the transform from the most significant digit.
h q[1];
// Adds the phase that depends on the least significant digit.
cp(pi/2) q[0], q[1];
// Processes the least significant digit.
h q[0];
// Puts the digits back in the right order.
swap q[0], q[1];
```
```uscita
00 1/2
10 1/2
```

## From the sum to the integral {#integrale}

If the period $L$ grows without limit, the allowed wave numbers, $2\pi/L$ apart from one another, fill the line, and the series becomes an integral. For functions whose square has a finite integral one sets

$$\hat{f}(k) = \frac{1}{\sqrt{2\pi}}\int e^{-ikx}f(x)\,dx, \quad f(x) = \frac{1}{\sqrt{2\pi}}\int e^{ikx}\hat{f}(k)\,dk,$$

where the integrals extend over the whole line. The conservation of length is transferred to the integrals of $|f|^2$ and $|\hat{f}|^2$, and differentiating the second of (7) one sees that to the derivative of $f$ there corresponds the multiplication of $\hat{f}$ by $ik$. Differential equations with constant coefficients become algebraic, as had happened for oscillations in time.

An example that will often be used is the Gaussian function. With the constants chosen so that the integrals of the squares equal 1, one has

$$f(x) = \frac{1}{(2\pi\sigma^2)^{1/4}}\,e^{-x^2/4\sigma^2}, \quad \hat{f}(k) = \left(\frac{2\sigma^2}{\pi}\right)^{1/4} e^{-\sigma^2k^2}.$$

The transform is again a Gaussian. As width take the standard deviation computed with the weights $|f(x)|^2$ and $|\hat{f}(k)|^2$: for the first one finds $\Delta x = \sigma$, for the second $\Delta k = 1/(2\sigma)$. By narrowing the waveform one widens the set of wave numbers necessary to compose it, and the product of the two widths is constant. For functions of every other form it is greater, and the inequality holds

$$\Delta x\,\Delta k \geq \frac{1}{2},$$

proved in the last exercise, which is a theorem about functions, valid for sounds and for radio signals as for electrons. A very short sound has no definite pitch, and quantum mechanics adds to this only the interpretation of the wave number as momentum, divided by $\hbar$.

```figura nome=larghezze
A Gaussian waveform and its transform, for three values of the width.
```

The experiment makes it possible to compose some forms with a variable number of sinusoids, and to observe how the error is distributed.

```esperimento nome=forme
```

## Sampling {#campionamento}

A computer receives a function through the values that it takes at points separated by an interval $a$. Two waves whose wave numbers differ by $2\pi/a$ have at those points the same values, because their phase differs by a whole number of turns, and the computer cannot distinguish them.

```figura nome=campioni
The blue sinusoid completes one cycle while the amber one completes nine, starting with the opposite slope. Dividing the slower wave’s period into ten equal intervals gives eleven sample points, including both endpoints. The two curves agree at every sample point.
```

The ambiguity disappears if it is known in advance that the function contains only wavenumbers between $-\pi/a$ and $\pi/a$, an interval of length exactly $2\pi/a$, since in this case the values at the points determine the function everywhere. The **sampling theorem** has a composite history: Edmund Whittaker obtained it in 1915 in a study on interpolation, Harry Nyquist found in 1928 its counterpart for telegraph signals, Vladimir Kotelnikov stated it in 1933 for radio communications, and Claude Shannon, who made it well known in 1949, already regarded it as common property among engineers. Compact discs record 44 100 values per second, and can thus reproduce frequencies up to 22 050 hertz, a little beyond the limit of hearing.

The theorem also establishes how many independent numbers a signal of duration $D$ composed of frequencies lower than $F$ contains: approximately $2FD$. A continuous function is thus reduced to a vector of finite dimension, and the precision is limited only by what is neglected outside the two intervals.

## The classical counterpart {#classico}

Formula (5) requires $N^2$ products if it is computed directly, and a number proportional to $N\log_2 N$ with the algorithm of Cooley and Tukey, with which module 5 deals. For a million points the ratio is fifty thousand to one. The same transform carries out the change of basis announced in lesson 2: the values of a polynomial at the roots of unity are, up to the factor $\sqrt{N}$ and the sign of the exponent, the transform of its coefficients, and two polynomials are multiplied rapidly by passing to the values and returning to the coefficients.

The compression of images exploits a different aspect. In 1974 Nasir Ahmed, T. Natarajan and K. R. Rao proposed a variant of the transform that uses only cosines, and the JPEG standard of 1992 applies it to squares of eight points by eight. Common images vary slowly, and in that basis most of the coordinates are almost zero; by rounding them one loses details that are hardly visible and reduces many times over the numbers to be recorded.

The purpose of the transform in quantum computation is different again. The circuit of module 5 performs (5) on $2^n$ amplitudes with about $n^2/2$ gates, and yet the coordinates cannot be read: a measurement extracts only one of them, with probability equal to the squared modulus. The gain is achieved when a few coordinates carry almost all the probability, as happens for a periodic sequence, and the position of any one of them is enough to solve the problem.

## Problem: A plucked string {#pizzicata}

A string of length $L$ is pulled by an amount $h$ at the point $x = c$ and takes the form of a triangle. Compute the coefficients (2). Say which harmonics are missing if the string is plucked at the midpoint, and where it must be plucked to eliminate the seventh.

```svolgimento
The function is $hx/c$ between 0 and $c$, and $h(L - x)/(L - c)$ between $c$ and $L$. Set $q = n\pi/L$. Integrating by parts, and taking into account that $f$ vanishes at the ends,

$$\int_0^L f(x)\sin qx\,dx = \frac{1}{q}\int_0^L f'(x)\cos qx\,dx.$$

The derivative $f'$ is constant on the two stretches, where it is $h/c$ and $-h/(L - c)$. The integral of the cosine between 0 and $c$ is $\sin(qc)/q$, and the one between $c$ and $L$ is $-\sin(qc)/q$, since $\sin qL = 0$. One obtains

$$b_n = \frac{2}{L}\,\frac{\sin qc}{q^2}\left(\frac{h}{c} + \frac{h}{L - c}\right) = \frac{2hL^2}{\pi^2n^2\,c\,(L - c)}\,\sin\frac{n\pi c}{L}.$$

At the midpoint, $c = L/2$, the sine is $\sin(n\pi/2)$, zero for even $n$: all the even harmonics are missing, and the odd ones have amplitudes $8h/(\pi^2n^2)$ with alternating signs.

In general the harmonic $n$ is missing when $nc/L$ is an integer, that is when the string is plucked at a point that the harmonic leaves at rest. To eliminate the seventh one can choose $c = L/7$, or another multiple of $L/7$.

The coefficients decrease as $1/n^2$, more rapidly than those of the constant function, which decrease as $1/n$. The difference depends on regularity: the triangular form is continuous and has a corner, while the other, extended as an odd function, has a jump.
```

## Problem: Multiplying with the roots of unity {#prodotto}

Compute the product of the polynomials $1 + 2x$ and $3 + x$ by passing through their values at the four fourth roots of unity, and explain why two roots would not be sufficient.

```svolgimento
The roots are $1$, $i$, $-1$ and $-i$. The values of the two polynomials and their products are:

| Point | First | Second | Product |
|---|---|---|---|
| $1$ | $3$ | $4$ | $12$ |
| $i$ | $1 + 2i$ | $3 + i$ | $1 + 7i$ |
| $-1$ | $-1$ | $2$ | $-2$ |
| $-i$ | $1 - 2i$ | $3 - i$ | $1 - 7i$ |

The coefficient $c_m$ of the product is obtained by multiplying each value by the power $-m$ of the corresponding point, adding and dividing by 4, as follows from the orthogonality of the waves. One finds

$$c_0 = \frac{12 + (1 + 7i) - 2 + (1 - 7i)}{4} = 3, \quad c_1 = \frac{12 + (7 - i) + 2 + (7 + i)}{4} = 7,$$

$$c_2 = \frac{12 - (1 + 7i) - 2 - (1 - 7i)}{4} = 2, \quad c_3 = \frac{12 - (7 - i) + 2 - (7 + i)}{4} = 0.$$

The product is $3 + 7x + 2x^2$. For $x = 10$ the two polynomials are 21 and 13, and the result 273 is their product: the most widely used rapid multiplication of integers is founded on this procedure.

With the roots 1 and $-1$ alone one would have two values, insufficient to determine a polynomial of the second degree, which belongs to a space of dimension 3. The powers $x^0$ and $x^2$ take the same values at the two points, and the calculation would give only their sum, $3 + 2 = 5$: it is the same ambiguity as that of sampling at intervals too wide.
```

## Problem: The product of the widths {#larghezze}

Prove (9) for a differentiable function with integral of $|f|^2$ equal to 1, which tends to zero sufficiently rapidly at infinity, supposing that the mean values of $x$ and of $k$ are zero. Say for which functions equality holds.

```svolgimento
With zero mean values, $\Delta x$ is the length of the function $xf(x)$ and $\Delta k$ that of the function $k\hat{f}(k)$. To the derivative of $f$ there corresponds $ik\hat{f}$, and the transform preserves lengths, so that $\Delta k$ is also the length of $f'(x)$.

Integrate by parts the function $x\,(|f|^2)'$. The term at the ends vanishes, and there remains

$$\int x\,\frac{d|f|^2}{dx}\,dx = -\int |f|^2\,dx = -1.$$

On the other hand the derivative of $|f|^2 = f^*f$ is twice the real part of $f^*f'$. The preceding equality is therefore written

$$2\,\text{Re}\int (xf)^*\,f'\,dx = -1.$$

The integral is the inner product of $xf$ and $f'$. Its real part does not exceed the modulus in absolute value, and by Cauchy’s inequality the modulus does not exceed the product of the lengths. It follows that

$$1 \leq 2\,\Delta x\,\Delta k,$$

which is (9) of the lesson.

Equality requires that the two vectors be proportional, $f' = -cxf$, and that their inner product be real and negative, that is, $c$ positive. The differential equation has as solutions $f(x) = Ae^{-cx^2/2}$, and with $c = 1/(2\sigma^2)$ one recognises the Gaussian of (8). No other function reaches the minimum.

If the mean values are $x_0$ and $k_0$, one applies the result to the function $e^{-ik_0x}f(x + x_0)$, which has the same widths and zero means.
```
