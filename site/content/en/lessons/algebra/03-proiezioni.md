---
titolo: Inner product and projections
obiettivo: Define lengths and angles in a complex space, find the vector of a subspace nearest to a given one and derive from it the geometric form of the measurement rule.
simbolo: misura
fonti: A.-M. Legendre, Nouvelles méthodes pour la détermination des orbites des comètes, 1805 | C. F. Gauss, Theoria motus corporum coelestium, 1809 | A.-L. Cauchy, Cours d’analyse, 1821 | V. Bunjakovskij, Sur quelques inégalités concernant les intégrales, 1859 | E. Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen, 1907 | Å. Björck, Solving Linear Least Squares Problems by Gram-Schmidt Orthogonalization, 1967 | G. Salton, A. Wong, C. S. Yang, A Vector Space Model for Automatic Indexing, 1975 | S. M. Stigler, Gauss and the Invention of Least Squares, 1981 | S. J. Leon, Å. Björck, W. Gander, Gram-Schmidt Orthogonalization: 100 Years and More, 2013 | Lay, §§6.1–6.4, 6.7 | Zee, pp. 22–23
---
Whoever observes the position of a comet on many nights obtains more data than there are parameters of the orbit, and since every observation contains an error no orbit satisfies them all. Adrien-Marie Legendre proposed in 1805, in the appendix of a work on comets, to choose the parameters that make the sum of the squares of the deviations smallest. Carl Friedrich Gauss published the same method in 1809, maintaining that he had been using it since 1795, and there arose a controversy over priority that historians have examined until recent times. A century later Erhard Schmidt, a pupil of Hilbert, spoke of length and of perpendicularity for infinite sequences and for functions. In these terms Legendre’s method receives an elementary interpretation: the solution is the foot of the perpendicular drawn from a point to a plane.

The same problem, posed for the state of a quantum system, leads to the rule that assigns the probabilities to the results of a measurement. The lesson constructs the common instrument, the inner product, and derives from it the two applications.

## The inner product {#prodotto}

In the ordinary plane the inner product $a_1b_1 + a_2b_2$ is equal to the product of the lengths by the cosine of the angle between them. The generalisation to complex vectors requires a modification, because the sum of the squares of the components of $(1, i)$ is $1 + i^2 = 0$, and a vector different from zero would have zero length. Set therefore

$$\braket{\phi}{\psi} = \sum_{k=1}^{n} \phi_k^*\,\psi_k,$$

where the asterisk denotes the conjugate. With this definition $\braket{\psi}{\psi}$ is the sum of the squared moduli of the components, always real and positive if the vector is different from zero, and its square root is the **length** or **norm** $\Vert \psi\Vert $. From (1) there follow three properties, which for a space of any kind are assumed as the definition:

$$\braket{\phi}{\psi} = \braket{\psi}{\phi}^*, \quad \bra{\phi}(a\ket{\psi} + b\ket{\chi}) = a\braket{\phi}{\psi} + b\braket{\phi}{\chi}, \quad \braket{\psi}{\psi} \geq 0,$$

with equality to zero, in the last, only for the zero vector. The product is linear in the second factor, while in the first, as an effect of the conjugation, a scalar comes out conjugated: the inner product of $a\ket{\phi}$ with $\ket{\psi}$ is $a^*\braket{\phi}{\psi}$.

The symbol $\bra{\phi}$ denotes the row of the conjugated components, so that (1) is the product of a row by a column. Two vectors are called **orthogonal** if their inner product is zero. In that case, expanding the inner product of $\ket{\phi} + \ket{\psi}$ with itself, the mixed terms disappear and one obtains Pythagoras’ theorem:

$$\Vert \phi + \psi\Vert ^2 = \Vert \phi\Vert ^2 + \Vert \psi\Vert ^2.$$

For functions defined on an interval the sum is replaced by the integral of $f(x)^*g(x)$. The three properties (2) remain valid, with a qualification on the functions different from zero only at isolated points that will be discussed in lesson 6.

## The projection on a direction {#proiezione}

Given a vector $\ket{e}$ of length 1, one seeks among its multiples $c\ket{e}$ the one closest to an assigned vector $\ket{\psi}$. Set $c_0 = \braket{e}{\psi}$ and write

$$\ket{\psi} - c\ket{e} = \left(\ket{\psi} - c_0\ket{e}\right) + (c_0 - c)\ket{e}.$$

The first addend is orthogonal to $\ket{e}$, since $\braket{e}{\psi} - c_0\braket{e}{e} = 0$, and by Pythagoras’ theorem the square of the distance is the sum of the square of its length and of $|c_0 - c|^2$. The minimum is therefore attained for $c = c_0$. The vector

$$P\ket{\psi} = \ket{e}\braket{e}{\psi}$$

is called the **projection** of $\ket{\psi}$ on the direction of $\ket{e}$, and the matrix $P = \ket{e}\bra{e}$ that produces it is a **projector**. Applying it twice is equivalent to applying it once, $P^2 = P$, because a vector that already belongs to the direction is left unchanged.

```figura nome=proiezione
The distance between a vector and the multiples of a direction. The vector has components 3 and 2, the direction is that of the first axis.
```

## Cauchy’s inequality {#cauchy}

The difference between $\ket{\psi}$ and its projection has a length greater than or equal to zero. Applying (3) to (4) with $c = c_0$ one obtains $\Vert \psi\Vert ^2 - |\braket{e}{\psi}|^2 \geq 0$, and setting $\ket{e} = \ket{\phi}/\Vert \phi\Vert $ one derives

$$|\braket{\phi}{\psi}| \leq \Vert \phi\Vert \,\Vert \psi\Vert ,$$

where equality holds only if the two vectors are proportional. Augustin-Louis Cauchy proved the inequality for sums in 1821, Viktor Bunyakovsky for integrals in 1859, and Hermann Schwarz later found it again in another context; his name often accompanies that of Cauchy. It makes it possible to define the angle between two real vectors, given that the ratio between the inner product and the product of the lengths lies between $-1$ and 1, and implies that the length of a sum does not exceed the sum of the lengths. From the same inequality there follows the uncertainty relation, which lesson 4 will derive for waves.

## Orthonormal bases {#ortonormali}

A basis whose vectors have length 1 and are orthogonal two by two is called **orthonormal**. In it the coordinates are computed one at a time, without solving a system. If $\ket{\psi} = \sum_k c_k\ket{e_k}$, multiplying by $\bra{e_j}$ all the terms except one vanish, and there remain

$$c_j = \braket{e_j}{\psi}, \quad \sum_{k=1}^{n} \ket{e_k}\bra{e_k} = I, \quad \Vert \psi\Vert ^2 = \sum_{k=1}^{n} |c_k|^2.$$

The second equality, called the **completeness relation**, states that every vector is the sum of its own projections on the directions of the basis. The third extends Pythagoras’ theorem to $n$ dimensions, and in the case of Fourier series bears the name of Marc-Antoine Parseval.

A basis of any kind is transformed into an orthonormal one by a procedure that takes its name from Jørgen Pedersen Gram and from Schmidt, and of which a version is already found in Laplace. The first vector is divided by its length; from the second one subtracts the projection onto the direction thus obtained, and divides the remainder by its length. In general, given $\ket{e_1}, \ldots, \ket{e_{k-1}}$, one computes

$$\ket{r_k} = \ket{b_k} - \sum_{j=1}^{k-1} \ket{e_j}\braket{e_j}{b_k}, \quad \ket{e_k} = \frac{\ket{r_k}}{\Vert r_k\Vert }.$$

The remainder is orthogonal to all the preceding vectors, and is different from zero because $\ket{b_k}$ is not a combination of them. At every step the vectors found span the same subspace as the starting vectors, and the space spanned by the first $k$ is preserved.

```figura nome=ortogonali
The orthogonalisation of two vectors of the plane: the second is deprived of its component along the first.
```

## The nearest vector {#vicino}

Let $W$ be a subspace with orthonormal basis $\ket{e_1}, \ldots, \ket{e_m}$, and let $P$ be the sum of the projectors on its directions. The reasoning carried out for a single direction is repeated without changes.

**Theorem.** Among the vectors of $W$ the one nearest to $\ket{\psi}$ is $P\ket{\psi}$, and it is the only one for which the difference $\ket{\psi} - P\ket{\psi}$ is orthogonal to $W$.

For a vector $\ket{w}$ of $W$ one has in fact $\ket{\psi} - \ket{w} = (\ket{\psi} - P\ket{\psi}) + (P\ket{\psi} - \ket{w})$. The first addend is orthogonal to all the vectors of the basis of $W$, and hence to the second addend, which belongs to $W$. The square of the distance is the sum of the squares of the two lengths, and the second term vanishes only for $\ket{w} = P\ket{\psi}$.

The method of least squares is an application of this. Suppose that four measurements $y = (1, 2, 2, 4)$, taken at the times $x = 0, 1, 2, 3$, are to be fitted to a law $y = a + bx$. The predicted values form the vector $a\mathbf{u} + b\mathbf{x}$, with $\mathbf{u} = (1, 1, 1, 1)$ and $\mathbf{x} = (0, 1, 2, 3)$, and as $a$ and $b$ vary they cover a plane in four-dimensional space. The vector of the measurements is outside the plane, and the point of the plane closest to it is recognised by the fact that the difference is orthogonal to $\mathbf{u}$ and to $\mathbf{x}$, conditions that are written

$$4a + 6b = 9, \quad 6a + 14b = 18.$$

The solution is $a = 0.9$ and $b = 0.9$. The coefficients are the inner products of the vectors involved: $4$ and $14$ are the squares of the lengths of $\mathbf{u}$ and $\mathbf{x}$, $6$ is their product, $9$ and $18$ are those with the measurements.

```figura nome=retta
Four measurements and the straight line that makes the sum of the squares of the vertical deviations smallest.
```

## Measurement as projection {#misura}

A quantum state is a vector of length 1, and a measurement with $n$ possible results is associated with an orthonormal basis $\ket{e_1}, \ldots, \ket{e_n}$. The rule formulated by Max Born in 1926 establishes that the result $k$ has probability

$$p_k = |\braket{e_k}{\psi}|^2,$$

that is, the square of the length of the projection. The third of (7) guarantees that the sum of the probabilities is 1, for any basis. Pythagoras’ theorem thus performs the task that in probability theory is entrusted to the condition of normalisation, and with an exponent different from 2 the sum would depend on the basis chosen.

The program prepares a state that forms an angle of 60° with $\ket{0}$ and compares it with the direction inclined by 15°. The language expresses the rotation by means of a double angle, for a reason that lesson 10 of Mechanics will make clear.

```esempio vista=results
// Measures a state with respect to a direction inclined by 15°.

// The qubit starts from the state 0.
qubit q;
// Takes the state to 60° from the first axis.
ry(2 * pi/3) q;
// Turns the plane by −15°, so that the chosen direction becomes that of the state 0.
ry(-pi/6) q;
```
```uscita
0 1/2
1 1/2
```

Two states can be distinguished with certainty only if they are orthogonal, because there then exists a basis that contains both of them, and the corresponding measurement always gives the correct result. If the inner product is different from zero, every direction that excludes the first state assigns in any case a probability smaller than 1 to the recognition of the second. The quantum cryptography of module 7 derives its security from this impossibility.

## The classical counterpart {#classico}

The idea of comparing objects by means of the angle between two vectors is common in classical computer science. In the retrieval system described in 1975 by Gerard Salton, A. Wong and C. S. Yang every document is a vector with one component for each term of the index, and the similarity between a document and a request is measured by the inner product divided by the lengths. Today’s language models use the same criterion, with vectors obtained from training.

The comparison with the quantum case brings out a difference of access. A classical program knows all the components of the two vectors and computes the inner product with $n$ multiplications. A quantum device possesses two physical copies of the states, and obtains $|\braket{\phi}{\psi}|^2$ from the frequency of a result, with an error that decreases as the inverse of the square root of the number of trials. The time of each trial can be much smaller than $n$, on condition that one knows how to prepare the two states rapidly, and for arbitrary classical data this condition is in general the most expensive step.

Procedure (8) is correct from the algebraic point of view, but numerically unstable: if the initial vectors are almost parallel, the remainder is the small difference of two similar numbers, and rounding destroys the orthogonality. In 1967 Åke Björck analysed a variant, in which each projection is subtracted from the remainder already updated instead of from the original vector: algebraically the two versions coincide, while in approximate calculation the second is far more accurate.

## Problem: A basis of complex vectors {#base_complessa}

Apply the procedure of Gram and Schmidt to the vectors $\ket{b_1} = (1, i, 0)$ and $\ket{b_2} = (1, 0, 1)$, and find the vector of the plane spanned by them that is nearest to $(0, 0, 1)$.

```svolgimento
The square of the length of $\ket{b_1}$ is $1 + |i|^2 = 2$, and hence $\ket{e_1} = (1, i, 0)/\sqrt{2}$. The inner product with the second vector is

$$\braket{e_1}{b_2} = \frac{1 \cdot 1 + (-i) \cdot 0 + 0 \cdot 1}{\sqrt{2}} = \frac{1}{\sqrt{2}},$$

where the first factor has been conjugated. The remainder is

$$\ket{r_2} = (1, 0, 1) - \frac{1}{2}(1, i, 0) = \left(\frac{1}{2}, -\frac{i}{2}, 1\right),$$

with square of the length $1/4 + 1/4 + 1 = 3/2$. The orthogonality is checked at once: $1 \cdot \frac{1}{2} + (-i)(-\frac{i}{2}) = \frac{1}{2} + \frac{i^2}{2} = 0$. One has therefore $\ket{e_2} = \sqrt{2/3}\,(1/2, -i/2, 1)$.

The vector nearest to $\ket{\psi} = (0, 0, 1)$ is the sum of the projections. The inner products are $\braket{e_1}{\psi} = 0$ and $\braket{e_2}{\psi} = \sqrt{2/3}$, and one obtains

$$P\ket{\psi} = \frac{2}{3}\left(\frac{1}{2}, -\frac{i}{2}, 1\right) = \left(\frac{1}{3}, -\frac{i}{3}, \frac{2}{3}\right).$$

The difference $(-1/3, i/3, 1/3)$ is orthogonal to both the starting vectors: with $\ket{b_1}$ the product is $-\frac{1}{3} + (-i)\frac{i}{3} = -\frac{1}{3} + \frac{1}{3} = 0$, with $\ket{b_2}$ it is $-\frac{1}{3} + \frac{1}{3} = 0$. The square of the distance is $3 \cdot \frac{1}{9} = \frac{1}{3}$, and added to the square of the length of the projection, $2/3$, it gives 1.
```

## Problem: The parabola nearest to an angle {#parabola}

Among the functions of the form $a + bx^2$ find the one that makes the integral of $(|x| - a - bx^2)^2$ between $-1$ and 1 smallest.

```svolgimento
The inner product of two real functions is the integral of their product between $-1$ and 1, and one seeks the projection of $|x|$ on the plane spanned by 1 and $x^2$. The difference must be orthogonal to both functions.

The integrals between $-1$ and 1 of $1$, $x^2$, $x^4$, $|x|$ and $|x|\,x^2$ are needed, which are respectively $2$, $2/3$, $2/5$, $1$ and $1/2$. The two conditions are

$$2a + \frac{2}{3}b = 1, \quad \frac{2}{3}a + \frac{2}{5}b = \frac{1}{2}.$$

From the first $a = \frac{1}{2} - \frac{b}{3}$. Substituting in the second, $\frac{1}{3} - \frac{2b}{9} + \frac{2b}{5} = \frac{1}{2}$, that is $\frac{8b}{45} = \frac{1}{6}$, and one obtains

$$b = \frac{15}{16}, \quad a = \frac{3}{16}.$$

The function sought is $(3 + 15x^2)/16$. The square of the distance is equal to the square of the length of $|x|$ minus that of the projection. The first is $2/3$; the second is the inner product of the projection with $|x|$, that is $a \cdot 1 + b \cdot \frac{1}{2} = \frac{3}{16} + \frac{15}{32} = \frac{21}{32}$. The difference is $\frac{64 - 63}{96} = \frac{1}{96}$, about 1.6% of the square of the length of $|x|$.

The result does not depend on the fact that $|x|$ has no derivative at the origin. The projection requires only that the integrals exist, and for this reason the notion of distance used here lends itself to irregular functions better than Taylor’s series.
```

## Problem: Lengths determine angles {#lunghezze}

Prove that the inner product of two vectors can be obtained from lengths alone, and deduce that a matrix that preserves the length of every vector also preserves all inner products.

```svolgimento
For a number $c$ of modulus 1 expand the square of the length of $\ket{\phi} + c\ket{\psi}$:

$$\Vert \phi + c\psi\Vert ^2 = \Vert \phi\Vert ^2 + \Vert \psi\Vert ^2 + c\braket{\phi}{\psi} + c^*\braket{\psi}{\phi}.$$

The last two terms are conjugates, and their sum is twice the real part of $c\braket{\phi}{\psi}$. For $c = 1$ and $c = -1$ one obtains, subtracting,

$$\text{Re}\,\braket{\phi}{\psi} = \frac{\Vert \phi + \psi\Vert ^2 - \Vert \phi - \psi\Vert ^2}{4}.$$

For $c = -i$ the real part of $-i\braket{\phi}{\psi}$ is the imaginary part of $\braket{\phi}{\psi}$, and hence

$$\text{Im}\,\braket{\phi}{\psi} = \frac{\Vert \phi - i\psi\Vert ^2 - \Vert \phi + i\psi\Vert ^2}{4}.$$

The inner product is therefore determined by four lengths.

Let $U$ be a matrix such that $\Vert U\psi\Vert  = \Vert \psi\Vert $ for every $\ket{\psi}$. Since $U$ is linear, $U\ket{\phi} + cU\ket{\psi} = U(\ket{\phi} + c\ket{\psi})$ has the same length as $\ket{\phi} + c\ket{\psi}$. The two preceding formulas, applied to the transformed vectors, therefore give the same values, and $\bra{\phi}U^\dagger U\ket{\psi} = \braket{\phi}{\psi}$ for every pair. Choosing for the two vectors the elements of an orthonormal basis one concludes that $U^\dagger U = I$: the matrix is unitary.

The evolution of a quantum state must preserve the total probability, that is the length. If it is assumed to be linear, it is necessarily unitary, and also preserves the distinguishability between states.
```
