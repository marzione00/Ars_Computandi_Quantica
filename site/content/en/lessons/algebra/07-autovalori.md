---
titolo: Eigenvalues and the spectral theorem
obiettivo: Prove that every Hermitian matrix possesses an orthonormal basis of eigenvectors, and use it to decompose a motion into independent oscillations.
simbolo: matrice
fonti: A.-L. Cauchy, Sur l’équation à l’aide de laquelle on détermine les inégalités séculaires des mouvements des planètes, 1829 | C. G. J. Jacobi, Über ein leichtes Verfahren die in der Theorie der Säcularstörungen vorkommenden Gleichungen numerisch aufzulösen, 1846 | C. Hermite, Remarque sur un théorème de M. Cauchy, 1855 | D. Hilbert, Grundzüge einer allgemeinen Theorie der linearen Integralgleichungen, 1904 | J. von Neumann, Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren, 1930 | J. G. F. Francis, The QR Transformation, 1961 | T. Hawkins, Cauchy and the Spectral Theory of Matrices, 1975 | G. H. Golub, H. A. van der Vorst, Eigenvalue Computation in the 20th Century, 2000 | G. Golub, F. Uhlig, The QR Algorithm: 50 Years Later, 2009 | Lay, §§5.1–5.3, 5.8, 7.1 | Zee, pp. 20–27, §III.2
---
A system composed of parts that influence one another is described by coupled equations, in which the variation of each quantity depends also on the others. In the eighteenth century the question arose for the planets, whose orbits are slowly deformed by the effect of their mutual attraction, and it was found that a change of variables reduces the system to independent equations, provided that one knows how to solve a certain algebraic equation, called secular from the name of those slow variations. In 1829 Augustin-Louis Cauchy proved that for a real and symmetric matrix the solutions are all real, in a memoir that bears in its title the motions of the planets and deals with the classification of surfaces of the second degree; in 1855 Charles Hermite extended the result to the complex matrices that have taken his name. The term *Eigenwert*, which English renders as eigenvalue, goes back to David Hilbert, who used it in 1904 for integral equations, and between 1927 and 1930 John von Neumann brought the theorem to the generality required by quantum mechanics.

This lesson proves the theorem for matrices of finite order, which are sufficient for quantum computing. The problem from which it starts is an elementary mechanical system, chosen because the same matrix will reappear, in lesson 7 of Mechanics, for a particle enclosed between two walls.

## Three beads on a string {#perle}

A light string, stretched between two fixed ends, carries three equal beads placed at equal distances. Let $u_1$, $u_2$ and $u_3$ denote their transverse displacements, small with respect to the distances. Every bead is drawn back by the two stretches of string that touch it, each with a force proportional to the difference between its displacement and that of its neighbour, and the equation of motion is

$$\frac{d^2 u_j}{dt^2} = \omega_0^2\,(u_{j-1} - 2u_j + u_{j+1}), \quad u_0 = u_4 = 0,$$

where $\omega_0$ depends on the tension, on the mass and on the distance. The three equations are gathered into one by writing the displacements as a vector:

$$\frac{d^2 \mathbf{u}}{dt^2} = -\omega_0^2\, K \mathbf{u}, \quad K = \pmatrix{2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2}.$$

The elements off the diagonal prevent the beads from being treated one at a time. One can however seek a particular motion, in which all oscillate with the same frequency and keep the ratio between the displacements, that is $\mathbf{u}(t) = \mathbf{v}\,\cos\omega t$ with $\mathbf{v}$ constant. Substituting in (2) one finds that this happens when

$$K\mathbf{v} = \lambda \mathbf{v}, \quad \lambda = \frac{\omega^2}{\omega_0^2}.$$

A vector different from zero that satisfies the first equality is called an **eigenvector** of $K$, and the number $\lambda$ is its **eigenvalue**. The action of the matrix, which in general changes the direction of a vector, is reduced on the eigenvectors to the multiplication by a number, and for each of them the system behaves like a single oscillator.

```figura nome=perle
Three beads on a stretched string. The displacements are computed from (1) and enlarged with respect to the distances.
```

## The characteristic equation {#caratteristica}

Relation (3) is equivalent to $(K - \lambda I)\mathbf{v} = 0$, and a homogeneous linear system admits solutions different from zero only if the determinant of its matrix vanishes. The eigenvalues are therefore the roots of the **characteristic equation** $\det(K - \lambda I) = 0$, which in the case of the three beads is

$$(2 - \lambda)\left[(2 - \lambda)^2 - 2\right] = 0.$$

The solutions are $2 - \sqrt{2}$, $2$ and $2 + \sqrt{2}$, and by substituting them one at a time in (3) one obtains the three eigenvectors, which it is convenient to divide by their respective lengths:

$$\mathbf{v}_1 = \frac{1}{2}\pmatrix{1 \\ \sqrt{2} \\ 1}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\pmatrix{1 \\ 0 \\ -1}, \quad \mathbf{v}_3 = \frac{1}{2}\pmatrix{1 \\ -\sqrt{2} \\ 1}.$$

The corresponding frequencies are about 0.765, 1.414 and 1.848 times $\omega_0$, and their correctness can be verified in two ways. The sum of the eigenvalues is equal to the **trace**, that is, to the sum of the diagonal elements, and their product is equal to the determinant. For the matrix $K$ one obtains 6 and 4, as it must be.

The determinant of $A - \lambda I$ is a polynomial of degree $n$, if $n$ is the order of the matrix, and by the fundamental theorem of algebra it has at least one complex root, so that every matrix has at least one eigenvector. Without further hypotheses the existence of others is not guaranteed. The matrix that rotates the vectors of the plane by an angle $\theta$ leaves no real direction at rest, and its eigenvalues are the complex numbers $e^{\pm i\theta}$. The matrix

$$S = \pmatrix{1 & 1 \\ 0 & 1}$$

has the single eigenvalue 1, and the only eigenvector, up to a factor, is the first vector of the basis: with the eigenvectors of $S$ the plane cannot be spanned.

A first sufficient condition concerns the eigenvalues. Eigenvectors belonging to different eigenvalues are always linearly independent: if a combination of them were zero, one could choose the one with the smallest number of terms, apply the matrix to it and subtract the combination itself multiplied by one of the eigenvalues, obtaining a zero combination shorter still. A matrix with $n$ distinct eigenvalues therefore possesses a basis of eigenvectors, which can be oblique. When some eigenvalue is repeated the condition no longer suffices, and it remains to be established what property of a matrix ensures that the eigenvectors are sufficient in number.

## Hermitian matrices {#hermitiane}

The property sought is the equality between the matrix and its own adjoint, $A^\dagger = A$, which defines the **Hermitian** matrices and, when the elements are real, the symmetric matrices such as $K$. It makes it possible to move the matrix from one factor to the other of an inner product, since $\bra{\phi}A\ket{\psi}$ is then the conjugate of $\bra{\psi}A\ket{\phi}$ for every pair of vectors. Two consequences follow.

In the first place the eigenvalues are real: if $A\ket{v} = \lambda\ket{v}$ and the vector has length 1, one has $\lambda = \bra{v}A\ket{v}$, and a number that coincides with its own conjugate is real. Eigenvectors belonging to different eigenvalues are moreover orthogonal. Suppose that $A\ket{v} = \lambda\ket{v}$ and $A\ket{w} = \mu\ket{w}$, and compute $\bra{w}A\ket{v}$ by making the matrix act first on the vector on the right and then on the one on the left:

$$\lambda\braket{w}{v} = \bra{w}A\ket{v} = \mu\braket{w}{v}.$$

If $\lambda \neq \mu$ the equality requires that the inner product be zero.

For a real and symmetric matrix of the plane the two properties have a geometric meaning. The matrix transforms the circle of radius 1 into an ellipse, whose axes, perpendicular to each other, have the direction of the eigenvectors and semi-lengths equal to the absolute values of the eigenvalues.

```figura nome=ellisse
The symmetric matrix with elements 5/4, 3/4, 3/4, 5/4, whose eigenvalues are 2 and 1/2, applied to a vector that rotates.
```

## The theorem {#teorema}

**Spectral theorem.** For every Hermitian matrix of order $n$ there exists an orthonormal basis formed by its eigenvectors.

The proof proceeds by induction on the order, starting from the case $n = 1$, in which there is nothing to prove. Suppose the statement true for order $n - 1$, and let $A$ be Hermitian of order $n$. It possesses at least one eigenvector $\ket{v_1}$, which can be taken of length 1, with a real eigenvalue $\lambda_1$. Consider the set $W$ of the vectors orthogonal to $\ket{v_1}$, which has dimension $n - 1$. If $\ket{w}$ belongs to $W$, $A\ket{w}$ belongs to it too, since

$$\bra{v_1}A\ket{w} = \lambda_1\braket{v_1}{w} = 0.$$

The matrix therefore acts within $W$ without leaving it. Having chosen in $W$ an orthonormal basis $\ket{w_1}, \ldots, \ket{w_{n-1}}$, this action is represented by the numbers $\bra{w_i}A\ket{w_j}$, which are conjugated when the indices are exchanged and hence form a Hermitian matrix of order $n - 1$. By the inductive hypothesis $W$ has an orthonormal basis of eigenvectors, and by adding $\ket{v_1}$ to it one obtains the basis required.

```figura nome=invariante
The proof in three dimensions. The matrix is that of the three beads.
```

The hypothesis $A^\dagger = A$ intervenes twice, to guarantee that $W$ is transformed into itself and that the restricted matrix is of the same kind. The example $S$ shows what happens without it: the vectors orthogonal to its only eigenvector are the multiples of the second vector of the basis, and the matrix takes them out of their line. When the characteristic equation has multiple roots the theorem continues to hold, and the eigenvectors belonging to the repeated root can be chosen in infinitely many ways, since every orthonormal basis of the subspace that they span is admissible.

## The spectral decomposition {#decomposizione}

Let $\ket{v_1}, \ldots, \ket{v_n}$ be the basis of eigenvectors and $\lambda_1, \ldots, \lambda_n$ the eigenvalues, repeated according to their multiplicity. The product $\ket{v_k}\bra{v_k}$ is the matrix that projects every vector on the direction of $\ket{v_k}$, and the equalities hold

$$\sum_{k=1}^{n} \ket{v_k}\bra{v_k} = I, \quad A = \sum_{k=1}^{n} \lambda_k \ket{v_k}\bra{v_k}.$$

To verify them it is enough to apply the two sides to each vector of the basis, on which they coincide. The second is also written

$$A = V D V^\dagger,$$

where $D$ is the diagonal matrix of the eigenvalues and $V$ has the eigenvectors as columns, and is therefore unitary. Read from right to left (10) describes three successive operations: $V^\dagger$ gives the components in the basis of the eigenvectors, $D$ multiplies each by its own eigenvalue, $V$ returns to the initial basis. A matrix with an orthonormal basis of eigenvectors and real eigenvalues coincides with its own adjoint, since $(VDV^\dagger)^\dagger = VDV^\dagger$, and the theorem can therefore be inverted. The determinant of $A - \lambda I$ is moreover equal to that of $D - \lambda I$, that is to the product of the factors $\lambda_k - \lambda$: every eigenvalue is a root of the characteristic equation as many times as there are independent eigenvectors that correspond to it.

On a qubit the decomposition can be realised by a circuit. The matrix

$$A = \frac{1}{5}\pmatrix{3 & 4 \\ 4 & -3}$$

has zero trace and determinant $-1$, and its eigenvalues are $+1$ and $-1$, with eigenvectors proportional to $(2, 1)$ and to $(-1, 2)$. The matrix $D$ coincides with the Z gate, and $V$ is a rotation, which the language of the laboratory denotes by `ry`.

```esempio vista=matrix
// Constructs the matrix of (11) from its spectral decomposition.

// The qubit starts from the state 0, and the result will be the first column of the matrix.
qubit q;
// Expresses the state in the basis of the eigenvectors.
ry(-2 * arccos(2 / sqrt(5))) q;
// Multiplies the two components by the eigenvalues, which are 1 and −1.
z q;
// Returns to the starting basis, where the amplitudes are 3/5 and 4/5.
ry(2 * arccos(2 / sqrt(5))) q;
```
```uscita
0 9/25
1 16/25
```

## Functions of a matrix {#funzioni}

Since projections on different directions annihilate each other, when $A$ is squared the mixed terms of (9) disappear, and every eigenvalue is replaced by its own square. The same happens for every power and for every polynomial, and one is led to define an arbitrary function of the matrix by means of

$$f(A) = \sum_{k=1}^{n} f(\lambda_k)\ket{v_k}\bra{v_k}.$$

With this definition the motion of the beads is obtained in explicit form: if the string is released from rest in the position $\mathbf{u}(0)$, the solution of (2) is $\mathbf{u}(t) = \cos(\omega_0 t\sqrt{K})\,\mathbf{u}(0)$, as is checked by differentiating each term of the sum twice. Suppose that only the first bead is displaced, by a length equal to 1. The components of $\mathbf{u}(0) = (1, 0, 0)$ on the three eigenvectors are $1/2$, $1/\sqrt{2}$ and $1/2$, and the three displacements turn out to be

$$u_{1,3} = \frac{\cos\omega_1 t + \cos\omega_3 t}{4} \pm \frac{\cos\omega_2 t}{2}, \quad u_2 = \frac{\cos\omega_1 t - \cos\omega_3 t}{2\sqrt{2}},$$

where the upper sign refers to the first bead and the lower one to the third. The motion appears irregular, and the ratio between the frequencies gives the reason: $\omega_2/\omega_1$ is equal to $\sqrt{2 + \sqrt{2}}$, an irrational number, and the initial configuration never presents itself again exactly. In lesson 8 the same rule, applied to the exponential, will provide the evolution of every isolated quantum system.

## The case of many beads {#molte}

With $N$ beads the matrix $K$ still has 2 on the diagonal and $-1$ beside it, and the eigenvectors are found without passing through the characteristic equation. The identity

$$\sin((j-1)\theta) + \sin((j+1)\theta) = 2\cos\theta\,\sin(j\theta)$$

shows that the vector with components $v_j = \sin(j\theta)$ satisfies $K\mathbf{v} = (2 - 2\cos\theta)\,\mathbf{v}$ in every inner position. The fixed ends require that the component vanish for $j = 0$, which is always true, and for $j = N + 1$, which happens if $\theta$ is a multiple of $\pi/(N+1)$. One obtains the $N$ eigenvalues

$$\lambda_k = 4\sin^2\frac{k\pi}{2(N+1)}, \quad k = 1, \ldots, N,$$

all different, so that the eigenvectors are orthogonal, and for $N = 3$ the previous values are found again. As $N$ grows the components are arranged along a sinusoid ever denser with points, and the chain approaches the continuous string.

The experiment makes it possible to modify a symmetric matrix of the plane and to seek its eigenvectors by rotating a vector.

```esperimento nome=autovettori
```

## The classical counterpart {#classico}

The evolution of a probabilistic machine is governed by a stochastic matrix, whose columns have sum 1, and the eigenvalues describe its long-term behaviour. Consider a bit that at every step becomes 1 with probability 1/10, if it was 0, and becomes 0 with probability 2/10, if it was 1. The matrix

$$P = \pmatrix{0.9 & 0.2 \\ 0.1 & 0.8}$$

has eigenvalues 1 and 0.7, the first of which has as its eigenvector the stationary distribution $(2/3, 1/3)$; starting from the value 0 the distribution after $n$ steps differs from it by the vector $(1/3, -1/3)$ multiplied by $0.7^n$, and the memory of the initial state is lost at a rate fixed by the second eigenvalue. A stochastic matrix usually lacks symmetry, and the spectral theorem does not apply to it: the eigenvalue 1 always exists, while a basis of eigenvectors can be lacking, and when it exists it is not in general orthogonal.

```figura nome=equilibrio
The probability of the two values of the bit after a growing number of steps, starting from the value 0.
```

For the numerical calculation of eigenvalues classical computer science has methods of its own. From the fifth degree onwards algebraic equations have no solution formula by radicals, so that every general procedure is necessarily iterative. Carl Gustav Jacob Jacobi proposed one in 1846, again for the perturbations of the planets, which cancels the elements off the diagonal one at a time by means of rotations; the QR algorithm, published in 1961 by John Francis and, independently, by Vera Kublanovskaya, is at the basis of present programs and requires a number of operations proportional to $n^3$. The state of $q$ qubits has $2^q$ components, and the cost then grows as $8^q$. Phase estimation, set out in module 5, obtains a single eigenvalue of a unitary matrix without writing its elements, on condition that the transformation can be carried out as a circuit and that a state close to the eigenvector is available; the second condition is often the more difficult to satisfy.

## Problem: The square root of a matrix {#radice}

Diagonalise the matrix

$$A = \pmatrix{2 & 1 + i \\ 1 - i & 3}$$

and determine the Hermitian matrix with positive eigenvalues whose square is $A$.

```svolgimento
The matrix is Hermitian, because the diagonal elements are real and the two remaining ones are conjugates. The determinant is $6 - (1+i)(1-i) = 6 - 2 = 4$ and the trace is 5. The characteristic equation is therefore $\lambda^2 - 5\lambda + 4 = 0$, with roots $\lambda_1 = 1$ and $\lambda_2 = 4$.

For $\lambda_1 = 1$ the first row of $(A - I)\mathbf{v} = 0$ is $x + (1+i)y = 0$. Setting $y = -1$ one has $x = 1 + i$; the square of the length is $|1+i|^2 + 1 = 3$. For $\lambda_2 = 4$ the first row is $-2x + (1+i)y = 0$. Setting $y = 2$ one has $x = 1 + i$, and the square of the length is $2 + 4 = 6$. The normalised eigenvectors are

$$\mathbf{v}_1 = \frac{1}{\sqrt{3}}\pmatrix{1 + i \\ -1}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{6}}\pmatrix{1 + i \\ 2}.$$

Their inner product is proportional to $(1-i)(1+i) + (-1) \cdot 2 = 2 - 2 = 0$, as the theorem predicts.

The two projections are obtained by multiplying every column by its own conjugated row:

$$\ket{v_1}\bra{v_1} = \frac{1}{3}\pmatrix{2 & -(1+i) \\ -(1-i) & 1}, \quad \ket{v_2}\bra{v_2} = \frac{1}{3}\pmatrix{1 & 1+i \\ 1-i & 2}.$$

Their sum is the identity matrix. Applying the definition of function of a matrix, with $\sqrt{1} = 1$ and $\sqrt{4} = 2$, one finds

$$\sqrt{A} = \ket{v_1}\bra{v_1} + 2\ket{v_2}\bra{v_2} = \frac{1}{3}\pmatrix{4 & 1+i \\ 1-i & 5}.$$

It remains to compute its square. The first diagonal element is $(16 + 2)/9 = 2$, the second $(2 + 25)/9 = 3$, and the one at the top right $(4 + 5)(1+i)/9 = 1 + i$. One obtains $A$ again.
```

## Problem: How long the memory of a bit lasts {#memoria}

For the probabilistic machine of the last paragraph derive the distribution after $n$ steps, starting from the value 0, and say after how many steps it differs from the stationary one by less than a thousandth.

```svolgimento
The trace of $P$ is 1.7 and the determinant is $0.72 - 0.02 = 0.70$. The roots of $\lambda^2 - 1.7\lambda + 0.7 = 0$ are 1 and 0.7.

For $\lambda = 1$ the first row of $(P - I)\mathbf{v} = 0$ is $-0.1x + 0.2y = 0$, that is $x = 2y$. The condition $x + y = 1$, necessary for a probability distribution, gives $(2/3, 1/3)$. For $\lambda = 0.7$ the first row is $0.2x + 0.2y = 0$, that is $y = -x$.

The initial distribution is $(1, 0)$, and is decomposed into the two eigenvectors as

$$\pmatrix{1 \\ 0} = \pmatrix{2/3 \\ 1/3} + \frac{1}{3}\pmatrix{1 \\ -1}.$$

At every step the first term remains unchanged and the second is multiplied by 0.7. After $n$ steps one therefore has

$$P^n\pmatrix{1 \\ 0} = \pmatrix{2/3 \\ 1/3} + \frac{0.7^n}{3}\pmatrix{1 \\ -1}.$$

The difference required is $0.7^n/3 < 1/1000$, that is $0.7^n < 3/1000$. Passing to logarithms, and recalling that $\ln 0.7$ is negative,

$$n > \frac{\ln(1000/3)}{\ln(1/0.7)} = \frac{5.809}{0.3567} \approx 16.3.$$

Thus 17 steps are needed, a number that depends only on the logarithm of the precision: for one millionth nineteen more are enough.
```

## Problem: Matrices that commute {#commutano}

Prove that two Hermitian matrices $A$ and $B$ such that $AB = BA$ possess an orthonormal basis of common eigenvectors. Deduce that every unitary matrix too has an orthonormal basis of eigenvectors, and that its eigenvalues have modulus 1.

```svolgimento
For every eigenvalue $\lambda$ of $A$ let $E_\lambda$ be the set of the vectors that satisfy $A\ket{v} = \lambda\ket{v}$. If $\ket{v}$ belongs to it, then

$$A(B\ket{v}) = B(A\ket{v}) = \lambda(B\ket{v}),$$

and $B\ket{v}$ belongs to it too. The matrix $B$ therefore acts within $E_\lambda$, where it is represented, with respect to an orthonormal basis, by a Hermitian matrix. By the spectral theorem $E_\lambda$ has an orthonormal basis of eigenvectors of $B$, which are also eigenvectors of $A$ because every vector of $E_\lambda$ is one.

Gather the bases thus found for all the eigenvalues of $A$. Vectors belonging to different subspaces are orthogonal, since they belong to different eigenvalues, and their total number is $n$, because by the theorem the eigenvectors of $A$ span the whole space. The set is the basis sought.

Now let $U$ be unitary. Set

$$A = \frac{U + U^\dagger}{2}, \quad B = \frac{U - U^\dagger}{2i},$$

so that $U = A + iB$. Both are Hermitian: for the first it is evident, and for the second the adjoint changes sign both in the numerator and in the denominator. Carrying out the products one finds

$$AB - BA = \frac{U^\dagger U - U U^\dagger}{2i} = 0,$$

since the two products are equal to the identity matrix. The two matrices then have a common orthonormal basis of eigenvectors, and on each of them $U$ acts by multiplying it by $a + ib$, where $a$ and $b$ are the respective eigenvalues. A unitary matrix finally preserves the length of vectors, and the eigenvalue, which multiplies it by its own modulus, must have modulus 1.

In the proof only the equality $U^\dagger U = U U^\dagger$ has been used. The result therefore extends to all the matrices that satisfy it, called **normal**.
```
