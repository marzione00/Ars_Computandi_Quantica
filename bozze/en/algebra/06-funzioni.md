---
titolo: Spaces of functions
obiettivo: Extend length, basis and operator to functions of a continuous variable, and establish in what sense position and momentum possess eigenvectors.
simbolo: spettro
fonti: F. Riesz, Sur les systèmes orthogonaux de fonctions, 1907 | E. Fischer, Sur la convergence en moyenne, 1907 | E. Schmidt, Über die Auflösung linearer Gleichungen mit unendlich vielen Unbekannten, 1908 | P. A. M. Dirac, The Physical Interpretation of the Quantum Dynamics, 1927 | J. von Neumann, Mathematische Begründung der Quantenmechanik, 1927 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | L. Schwartz, Théorie des distributions, 1950 | R. Bellman, Dynamic Programming, 1957 | F. Kronz, T. Lupher, Quantum Theory and Mathematical Rigor, Stanford Encyclopedia of Philosophy | Lay, §§4.1, 6.7
---
At the beginning of the twentieth century the theory of integral equations had led David Hilbert to operate with infinite sequences of numbers, subject to the condition that the sum of the squares be finite. In 1907 Frigyes Riesz and Ernst Fischer, independently of each other, proved that each of these sequences is the list of the Fourier coefficients of a function, and the following year Erhard Schmidt treated the whole of them as a space, with lengths and angles. The two descriptions, the sequence and the function, turned out to be equivalent. Twenty years later John von Neumann saw in that result the reason why Heisenberg’s matrix mechanics and Schrödinger’s wave mechanics gave the same predictions: the first operates on the sequences, the second on the functions, and it is a matter of the same space, which since then has borne the name of Hilbert.

The state of a particle that can be at any point of a line requires a space of this kind. The lesson presents its necessary properties, and indicates with precision the points at which the analogy with vectors of finite dimension breaks off.

## From the list to the function {#lista}

Divide a segment of length $L$ into $N$ equal intervals, of width $a = L/N$. If a particle can occupy only these intervals its state is a list of $N$ amplitudes $c_j$, and the probability of finding it in the interval $j$ is $|c_j|^2$. When $N$ is doubled the probabilities are approximately halved, while their ratio to the width of the interval is maintained. It is then convenient to set

$$c_j = \sqrt{a}\;\psi(x_j),$$

so that $|\psi(x)|^2$ is a **probability density**, that is a probability per unit of length. The inner product of two lists becomes a sum of terms multiplied by $a$, and when $N$ grows it tends to the integral

$$\braket{\phi}{\psi} = \int \phi(x)^*\,\psi(x)\,dx.$$

```figura nome=gradini
The same state described by 8, 16 and 64 amplitudes. The height of every column is the probability divided by the width of the interval.
```

The space $L^2$ is formed by the functions for which the integral of $|\psi|^2$ is finite. Cauchy’s inequality ensures that the sum of two of them still belongs to the space, and that their inner product exists. There is a single formal difference with respect to lists. A function different from zero at an isolated point has zero length, and in order that the condition should hold that only the zero vector has length zero one agrees to regard as equal two functions that differ on a set without length. Physics is not affected by this, because no measurement determines the probability density at a single point.

From (1) one also understands what dimension represents. For every $N$ the space of lists has dimension $N$, and the passage to the limit makes it infinite, although the particle remains a single one. With $n$ qubits one has $N = 2^n$ intervals, and ten qubits suffice to describe a position with a precision of a thousandth of the segment.

## Convergence and completeness {#convergenza}

In spaces of infinite dimension it must be established when a sum with infinitely many terms represents a vector. The functions $\psi_N$ are said to converge to $\psi$ if

$$\int |\psi_N(x) - \psi(x)|^2\,dx \rightarrow 0,$$

that is, if the distance between the vectors tends to zero. This notion is different from convergence point by point, as was seen for the Fourier series of a constant function, whose partial sums converge in the sense of (3) and keep a finite error near the ends.

Now let $e_1, e_2, \ldots$ be an orthonormal sequence. By Pythagoras’ theorem the length of a partial sum $\sum c_ne_n$ is determined by the sum of the $|c_n|^2$, and if the latter converges the partial sums approach each other indefinitely. The theorem of Riesz and Fischer states that they then approach an element of the space:

$$\sum_{n=1}^{\infty} |c_n|^2 < \infty \quad \Rightarrow \quad \psi = \sum_{n=1}^{\infty} c_n e_n \in L^2.$$

The property is called **completeness**, and corresponds to the one that distinguishes the real numbers from the rationals, among which a sequence can approach $\sqrt{2}$ without finding a limit there. The proof requires Lebesgue’s integral, introduced a few years earlier, and is found in the treatises on analysis. A complete space with an inner product is called a **Hilbert space**, and the spaces of finite dimension are a particular case of it.

If the sequence $e_n$ is also a basis, in the sense that no vector different from zero is orthogonal to all its elements, to every function there corresponds a single sequence of coefficients and vice versa, and inner products are preserved. The functions of $L^2$ and the sequences with a finite sum of squares are therefore two descriptions of the same space, like two systems of coordinates in the plane.

## Position and momentum {#operatori}

Two operators describe a particle on a line. The first multiplies the function by the variable, the second differentiates it:

$$(X\psi)(x) = x\,\psi(x), \quad (P\psi)(x) = -i\hbar\,\frac{d\psi}{dx}.$$

The form of $P$ is suggested by de Broglie’s relation, since the wave $e^{ikx}$ is multiplied by $\hbar k$. The imaginary unit is necessary in order that the operator be Hermitian. Integrating by parts between two points $x_1$ and $x_2$ one finds in fact

$$\braket{\phi}{P\psi} - \braket{P\phi}{\psi} = -i\hbar\left[\phi^*\psi\right]_{x_1}^{x_2},$$

and the difference is zero if the functions vanish at the ends, or at infinity when the interval is the whole line. In finite dimension being Hermitian is a property of the table of coefficients; here it depends also on the conditions imposed on the functions, and the second exercise shows that different conditions lead to different operators.

The commutator is computed by applying it to a function, as for the polynomials of the preceding lesson:

$$[X, P]\,\psi = -i\hbar\left(x\,\frac{d\psi}{dx} - \frac{d(x\psi)}{dx}\right) = i\hbar\,\psi.$$

The relation of Born and Jordan is therefore satisfied. The theorem of Wintner and Wielandt requires that at least one of the two operators be unbounded, and in fact $x\psi(x)$ can have infinite length even when $\psi$ has length 1. The function $1/\sqrt{\pi(1 + x^2)}$ is an example of this: it describes an admissible state, in which the position has a well-defined probability distribution and an infinite mean square value. An operator of this kind is defined only on a part of the space, and every statement that concerns it must specify on which.

## Eigenvectors that are not vectors {#generalizzati}

The waves $e^{ikx}$ satisfy $P\psi = \hbar k\psi$ for every real value of $k$. The integral of $|e^{ikx}|^2$ over the line is however infinite, and none of them belongs to $L^2$. For the position the situation is even more singular: an eigenvector of $X$ with eigenvalue $x_0$ would have to vanish at all points except $x_0$, and would therefore have zero length.

Dirac treated the two cases by introducing a symbol $\delta(x - x_0)$, defined by the effect that it produces under the integral sign:

$$\int \delta(x - x_0)\,f(x)\,dx = f(x_0).$$

No function possesses this property. Von Neumann judged it contradictory, and constructed his own version of the theory so as to do without it. Laurent Schwartz, between 1945 and 1950, gave the symbol a rigorous meaning by considering it a rule that associates a number with every regular function. For calculations a more elementary interpretation is sufficient. Take a positive function with integral equal to 1, concentrated in an interval of width $\varepsilon$ around $x_0$: its integral with a continuous function $f$ is a mean of the values of $f$ in that interval, and tends to $f(x_0)$ when $\varepsilon$ tends to zero. Formula (8) summarises the result of the passage to the limit, to be carried out at the end of the calculation.

```figura nome=picco
Three Gaussian functions with area equal to 1 and decreasing width. In amber, on a different scale, the function whose mean they compute, and whose value at the central point is 1/2.
```

With this convention one writes $\ket{x_0}$ for the generalised eigenvector of the position, and the wave function becomes the set of its coordinates in a continuous basis:

$$\psi(x) = \braket{x}{\psi}, \quad \int \ket{x}\bra{x}\,dx = I, \quad \braket{x}{x'} = \delta(x - x').$$

The generalised eigenvectors of the momentum have, in the same basis, the coordinates

$$\braket{x}{p} = \frac{1}{\sqrt{2\pi\hbar}}\,e^{ipx/\hbar},$$

where the factor is chosen in such a way that relations (9) hold for them too. The function $\psi$ and its Fourier transform are thus the coordinates of the same vector in two bases, and Parseval’s equality expresses the fact that the length does not depend on the basis. A physical state is always a superposition of these elements extended over an interval, and no apparatus prepares a particle in $\ket{x_0}$ or in $\ket{p}$.

## The measurement of a position {#misura}

The probability of finding the particle between $x_1$ and $x_2$ is the square of the length of a projection, as for a finite number of results. The projector $\Pi$ keeps the function in the interval and sets it to zero elsewhere:

$$\bra{\psi}\Pi\ket{\psi} = \int_{x_1}^{x_2} |\psi(x)|^2\,dx.$$

After a detector has signalled the presence in the interval the state is $\Pi\ket{\psi}$, divided by its own length. The function then has two jumps, and its transform, like that of every function with jumps, decreases slowly: localising the particle has widened its distribution of momenta.

```figura nome=intervallo
A wave function, the probability of an interval and the state after the particle has been detected there.
```

## A register as a line {#registro}

On a register of $n$ qubits the position takes $N = 2^n$ values, and the eigenvectors of the momentum are the waves of lesson 4, this time of length 1. The quantum Fourier transform leads from one basis to the other. The program prepares on three qubits the wave that performs three turns along the register, in which all the eight positions are equally probable, and applies the inverse transform: the momentum turns out to be determined, and is 3.

```esempio vista=amplitudes
// Prepares a state with definite momentum and reads it.

// The register represents eight positions.
qubit[3] q;
// Makes the eight positions equally probable.
h q;
// Gives the phase of three eighths of a turn to the digit of value 1.
p(2 * pi * 3/8) q[0];
// Gives a double phase to the digit of value 2.
p(2 * pi * 6/8) q[1];
// Gives a quadruple phase to the digit of value 4, that is one turn and a half.
p(2 * pi * 12/8) q[2];
// Begins the inverse transform with the exchange of the digits.
swap q[0], q[2];
// Processes the first digit.
h q[0];
// Subtracts the phase due to the digit already processed.
cp(-pi/2) q[0], q[1];
// Processes the second digit.
h q[1];
// Subtracts the phase due to the first digit.
cp(-pi/4) q[0], q[2];
// Subtracts the phase due to the second.
cp(-pi/2) q[1], q[2];
// Processes the third digit.
h q[2];
```
```uscita
011 1
```

The commutator of the matrices corresponding to $X$ and to $P$ on this register has zero trace and therefore differs from $i\hbar I$. The difference is negligible for the states that vanish at the ends of the interval and contain only wave numbers small with respect to $\pi/a$, and for the others the register ceases to represent a particle on a line.

## The classical counterpart {#classico}

A classical computer treats a function by replacing the infinite space with a subspace of finite dimension and seeking the best element in it. The theorem of lesson 3 guarantees that the projection is the optimal choice with respect to the distance (3). The method that Boris Galerkin published in 1915, preceded by a kindred procedure of Ivan Bubnov, applies the idea to differential equations by requiring that the error be orthogonal to the subspace; the finite element method, with which bridges and cars are designed, is its development.

The obstacle appears when the variables are many. With a hundred intervals per coordinate a function of one variable requires 100 numbers, one of three variables a million, one of six variables a million million. Richard Bellman called this growth the curse of dimensionality. The wave function of $m$ electrons depends on $3m$ coordinates, and classical quantum chemistry can treat it only by seeking approximations of a particular form. A quantum register employs $3mn$ qubits for the same grid with $2^n$ intervals, a number that grows in proportion to $m$. There remain the difficulties already recalled with regard to the transform: preparing the initial state, and obtaining from a limited number of readings the quantity of interest.

## Problem: Which powers belong to the space {#potenze}

Establish for which values of $s$ the function $x^{-s}$ belongs to $L^2$ on the interval between 0 and 1, on the half-line between 1 and infinity, and on the whole positive half-line. Verify that $\psi(x) = 1/\sqrt{\pi(1 + x^2)}$ has length 1 on the line and that $x\psi$ has infinite length.

```svolgimento
The square of the function is $x^{-2s}$, and for $2s \neq 1$ a primitive is $x^{1-2s}/(1 - 2s)$.

Between 0 and 1 the integral is finite if the primitive has a finite limit at the origin, that is if $1 - 2s > 0$, or $s < 1/2$. Between 1 and infinity it is finite if the primitive tends to zero, that is if $s > 1/2$. For $s = 1/2$ the primitive is the logarithm, which diverges on both sides. No power therefore belongs to $L^2$ on the whole half-line: a function can be too large near the origin or decrease too slowly, and for a power at least one of the two circumstances always occurs.

For the second part,

$$\int_{-\infty}^{\infty} \frac{dx}{\pi(1 + x^2)} = \frac{1}{\pi}\left[\text{arctan}\,x\right]_{-\infty}^{\infty} = 1.$$

The square of the length of $x\psi$ is instead the integral of $x^2/\pi(1 + x^2)$, whose integrand tends to $1/\pi$ at infinity, and it diverges.

The state described by $\psi$ is legitimate. If the position of many particles prepared in this way were measured, the frequency with which it falls in an interval would be the predicted one, and the mean of the squares of the values found would grow without settling as the number of trials increased.
```

## Problem: Momentum in a box {#scatola_p}

Consider the operator $P$ on the functions defined between 0 and $L$. Find the eigenvalues when the functions satisfy the condition $\psi(L) = e^{i\theta}\psi(0)$, with $\theta$ real and fixed. Prove that with the condition $\psi(0) = \psi(L) = 0$ the operator has no eigenvector.

```svolgimento
In the first case the term at the ends of (6) of the lesson is

$$\phi(L)^*\psi(L) - \phi(0)^*\psi(0) = (e^{-i\theta}e^{i\theta} - 1)\,\phi(0)^*\psi(0) = 0,$$

and the operator is Hermitian for every $\theta$. The equation $-i\hbar\psi' = p\psi$ has the solutions $\psi(x) = Ae^{ipx/\hbar}$, and the condition imposes $e^{ipL/\hbar} = e^{i\theta}$, that is

$$p_n = \frac{\hbar\,(2\pi n + \theta)}{L}, \quad n = 0, \pm 1, \pm 2, \ldots$$

The eigenvalues are real, and the eigenvectors normalised with $|A|^2 = 1/L$ are orthogonal to one another. To different values of $\theta$ there correspond different spectra, although the formula of the operator is the same. A particle that moves on a ring crossed by a magnetic flux realises these conditions, with $\theta$ proportional to the flux.

In the second case the solutions of the equation are still exponentials, whose modulus is constant. If they vanish at one end they vanish everywhere, and no vector different from zero satisfies the equation. The term at the ends is zero, and yet a basis of eigenvectors is lacking.

A particle between two walls therefore has definite levels of energy, which lesson 7 of Mechanics will compute, and in none of them does the momentum have a definite value. In finite dimension every Hermitian matrix possesses a basis of eigenvectors; in infinite dimension a stronger condition is needed, called **self-adjointness**, which the first of the two choices satisfies and the second does not.
```

## Problem: The sum of the inverses of the squares {#basilea}

Compute the coefficients of $f(x) = x$ in the basis of the sinusoids $\sqrt{2}\,\sin n\pi x$ between 0 and 1. By comparing the lengths, derive the sum of the inverses of the squares of the positive integers.

```svolgimento
Integrating by parts,

$$c_n = \sqrt{2}\int_0^1 x\,\sin n\pi x\,dx = \sqrt{2}\left(-\frac{\cos n\pi}{n\pi} + \int_0^1 \frac{\cos n\pi x}{n\pi}\,dx\right) = \frac{\sqrt{2}\,(-1)^{n+1}}{n\pi}.$$

The last integral is zero, because the cosine performs a whole number of half oscillations.

The square of the length of $f$ is the integral of $x^2$, that is $1/3$. Since the sinusoids are a basis, it is equal to the sum of the squares of the coefficients:

$$\frac{1}{3} = \sum_{n=1}^{\infty} \frac{2}{n^2\pi^2}, \quad \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.$$

The first ten terms give 1.550, against the exact value 1.645.

The function $f$ is 1 at $x = 1$, while all the sinusoids vanish there. The equality of the lengths holds all the same, because convergence in the sense of the distance ignores what happens at an isolated point. Euler found the sum in the eighteenth century by another way, and the calculation with projections makes of it an application of Pythagoras’ theorem in infinite dimensions.
```
