---
titolo: Linear maps and commutators
obiettivo: Describe a linear transformation by a matrix, distinguish what depends on the basis from what is independent of it and measure how much the order of two operations matters.
simbolo: circuito
fonti: J. J. Sylvester, Additions to the Articles “On a New Class of Theorems”, 1850 | A. Cayley, A Memoir on the Theory of Matrices, 1858 | M. Born, P. Jordan, Zur Quantenmechanik, 1925 | A. Wintner, The Unboundedness of Quantum-Mechanical Matrices, 1947 | H. Wielandt, Über die Unbeschränktheit der Operatoren der Quantenmechanik, 1949 | V. Strassen, Gaussian Elimination is Not Optimal, 1969 | N. J. Higham, Cayley, Sylvester, and Early Matrix Theory, 2008 | M. Shapiro, N. Preguiça, C. Baquero, M. Zawirski, Conflict-free Replicated Data Types, 2011 | Lay, §§1.8, 1.9, 2.1–2.4, 3.1–3.3, 5.4 | Zee, pp. 9–19, 25
---
The term matrix was introduced by James Joseph Sylvester in 1850 to denote a table from which determinants are obtained. Eight years later Arthur Cayley, who shared with Sylvester the legal profession and mathematical interests, treated tables as autonomous quantities, to be added and multiplied, and derived the rule of the product from the composition of two linear substitutions. From the first pages of the memoir he warned that two matrices, in general, cannot be interchanged, a circumstance that for many decades appeared to be a peculiarity of the calculus. In 1925 it assumed primary importance in a physical theory, when Max Born recognised in Werner Heisenberg’s rules the product of matrices, and in the dependence on order the condition that replaced those of Bohr.

The lesson sets out the correspondence between transformations and matrices, and arrives at the commutator, the quantity that measures the difference between the two orders. It will be concluded, at the end, that the relation between position and momentum cannot be realised with finite matrices, and that one must pass to the spaces of functions of the next lesson.

## Transformations and matrices {#matrici}

A function $A$, which associates with every vector of a space a vector of the same space or of another, is called **linear** if it preserves combinations:

$$A(a\mathbf{u} + b\mathbf{w}) = a\,A\mathbf{u} + b\,A\mathbf{w}.$$

The rotations of the plane about the origin, projections, the differentiation of a polynomial are linear; a translation is not, given that it moves the zero vector. The condition is very restrictive: if $\mathbf{e}_1, \ldots, \mathbf{e}_n$ is a basis, the vectors $A\mathbf{e}_1, \ldots, A\mathbf{e}_n$ determine the entire transformation, because the image of every other vector is a combination of them with known coefficients. Writing each image in the basis one obtains $n^2$ numbers,

$$A\mathbf{e}_k = \sum_{j=1}^{n} A_{jk}\,\mathbf{e}_j,$$

which are arranged in a matrix, putting in column $k$ the coordinates of the image of $\mathbf{e}_k$. If the basis is orthonormal, multiplying by $\bra{e_j}$ one derives $A_{jk} = \bra{e_j}A\ket{e_k}$, and by the completeness relation the transformation is recomposed in the form $A = \sum_{jk} A_{jk}\ket{e_j}\bra{e_k}$.

An example different from the rotations is differentiation. In the space of the polynomials of degree not greater than 2, with the basis $1, x, x^2$, the derivatives of the three elements are $0$, $1$ and $2x$, and the corresponding matrix is

$$D = \pmatrix{0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0}.$$

An operation of the infinitesimal calculus is thus reduced to a product of tables, on condition that the space has finite dimension.

## Composition {#composizione}

If one applies first $A$ and then $B$, the overall effect $B(A\mathbf{u})$ is again linear, and its matrix is found by expanding $B(A\mathbf{e}_k)$ with (2):

$$(BA)_{jk} = \sum_{l=1}^{n} B_{jl}\,A_{lk}.$$

The rule of the product of rows by columns is therefore a consequence of composition, and the order of writing keeps a trace of it, since the transformation carried out first is the one written on the right, beside the vector. In a quantum circuit, which is read from left to right, the same operations appear in the opposite order.

The product is associative, while the exchange of the factors usually leads to a different result. A rotation by a quarter turn followed by a stretching in the horizontal direction produces a figure whose height and width are in proportions different from those obtained by stretching first and rotating afterwards.

```figura nome=successione
A rotation by 90° and a horizontal stretching in the ratio 1.8, applied to the same triangle in the two orders.
```

## The determinant {#determinante}

A real matrix of the plane transforms the square constructed on the vectors of the basis into a parallelogram, whose sides are the two columns. The area, with a negative sign when the transformation exchanges the two senses of rotation, is the **determinant**:

$$\det\pmatrix{a & b \\ c & d} = ad - bc.$$

Since every figure can be subdivided into squares as small as one pleases, all areas are multiplied by the same factor. It follows that $\det(BA) = \det B\,\det A$, a property that extends to matrices of any order, where the determinant expresses the ratio between volumes; the general definition and the proof are found in Lay, §§3.1–3.3.

```figura nome=determinante
The arrows represent the first and second columns of each matrix in order. The first two determinants are 1.5 and −1.36. The area is the absolute value of the determinant. In the third case the columns are parallel and the parallelogram collapses to a line segment.
```

When the determinant vanishes the image is reduced to a segment, different vectors have the same image, and the transformation cannot be inverted; in the contrary case the inverse exists, and is itself linear. The condition $\det(A - \lambda I) = 0$, on which lesson 7 is based, therefore expresses the fact that $A - \lambda I$ annihilates some non-zero vector.

## What depends on the basis {#base}

One and the same transformation is represented by different matrices in different bases. If $B$ is the matrix that has the vectors of the new basis as columns, the old coordinates are obtained from the new ones by multiplying by $B$, and the transformation becomes

$$A' = B^{-1}AB.$$

The change of basis leaves the determinant unchanged, by the product rule, given that $\det B^{-1}$ and $\det B$ are inverses of each other, and leaves unchanged the **trace**, the sum of the diagonal elements. For any two matrices one has indeed

$$\text{Tr}(AB) = \sum_{j,k} A_{jk}B_{kj} = \sum_{k,j} B_{kj}A_{jk} = \text{Tr}(BA),$$

and hence $\text{Tr}(B^{-1}AB) = \text{Tr}(ABB^{-1}) = \text{Tr}\,A$. Quantities that do not change with the description can have a physical meaning, while a single matrix element acquires one only when the basis is fixed by an apparatus.

## The adjoint {#aggiunta}

In a space with an inner product to every matrix $A$ there corresponds a single matrix $A^\dagger$, called the **adjoint**, which satisfies for every pair of vectors

$$\bra{\phi}A\ket{\psi} = \bra{\psi}A^\dagger\ket{\phi}^*.$$

Choosing for the two vectors the elements of an orthonormal basis one finds $(A^\dagger)_{kj} = A_{jk}^*$, that is, the adjoint is obtained by transposing the table and conjugating its elements. The adjoint of a product is the product of the adjoints in the inverse order, $(AB)^\dagger = B^\dagger A^\dagger$. Two families will have a particular function: **Hermitian** matrices, for which $A^\dagger = A$, will represent the measurable quantities, and **unitary** ones, for which $A^\dagger = A^{-1}$, the evolution of states.

## The commutator {#commutatore}

The difference between the two orders of composition is called the **commutator**:

$$[A, B] = AB - BA.$$

When it is zero the two transformations can be exchanged, and are said to commute. From the definition there follow, expanding the products, the rules

$$[A, B] = -[B, A], \quad [A, BC] = [A, B]\,C + B\,[A, C], \quad [A, [B, C]] + [B, [C, A]] + [C, [A, B]] = 0.$$

The same rules hold for Poisson brackets, and this coincidence allowed Paul Dirac to carry the calculations of classical mechanics over into quantum mechanics. One need only preserve the order of the factors in the second rule, a precaution that is superfluous for functions.

The simplest case is provided by the three **Pauli matrices**, which describe the measurable quantities of a qubit:

$$X = \pmatrix{0 & 1 \\ 1 & 0}, \quad Y = \pmatrix{0 & -i \\ i & 0}, \quad Z = \pmatrix{1 & 0 \\ 0 & -1}.$$

One verifies by direct multiplication that

$$[X, Y] = 2iZ, \quad [Y, Z] = 2iX, \quad [Z, X] = 2iY.$$

Comparing these relations with those derived in lesson 1 of Mechanics for the components of the angular momentum one recognises the same structure, up to the factor $2i$. A qubit therefore possesses the algebra of an object that rotates in three-dimensional space, and lesson 10 of Mechanics will explain the reason.

With the Z and H gates the effect of the order can be recognised geometrically, because both are reflections: the first leaves the direction of $\ket{0}$ unchanged, the second the one inclined by 22.5°. The composition of two reflections is a rotation by twice the angle between the two axes, from the first axis towards the second, and by exchanging them one rotates in the opposite sense. Starting from $\ket{0}$ one reaches in one case $\ket{+}$, in the other $\ket{-}$.

```figura nome=specchi
Two reflections applied to the same vector in the two orders. The axes are at 0° and at 22.5°.
```

```esempio vista=spheres
// Applies the same two gates in a different order to two qubits that start from the same state.

// The first qubit receives Z first and then H.
qubit a;
// The second receives H first and then Z.
qubit b;
// The Z gate leaves the state 0 unchanged.
z a;
// The H gate transforms it into the state +.
h a;
// Here the H gate acts first, and likewise produces the state +.
h b;
// The Z gate transforms it into the state −.
z b;
// Takes the state + to 0, so that the difference becomes readable.
h a;
// Takes the state − to 1.
h b;
```
```uscita
01 1
```

## A limit of finite matrices {#limite}

In the space of all polynomials consider the differentiation $D$ and the multiplication by the variable, denoted by $M$. For every polynomial $q$ the rule of the derivative of a product gives

$$[D, M]\,q = \frac{d}{dx}(xq) - x\,\frac{dq}{dx} = q,$$

and the commutator is the identity transformation. Try now to represent the relation with matrices of order $n$. The trace of the left-hand side is zero by (7), while that of the identity is $n$: the two conditions are incompatible. The space of polynomials escapes the argument because it has infinite dimension, and because the multiplication by $x$ increases their degree without limit.

If the space is truncated to the polynomials of degree less than $n$, setting the product $x \cdot x^{n-1}$ equal to zero, the commutator remains equal to 1 on all the elements of the basis except the last, on which it is $-(n - 1)$. The error is not eliminated by increasing $n$; it moves towards the higher degrees and grows in such a way as to compensate exactly all the others. The sixth lesson of the historical part showed its counterpart for the position and the momentum of an oscillator.

Aurel Wintner in 1947 and Helmut Wielandt in 1949 proved a stronger result. In infinite dimension too the relation $[A, B] = cI$, with $c$ different from zero, is impossible if both transformations are bounded, that is if neither of the two can stretch a vector beyond a fixed multiple of its length. Wielandt’s argument occupies a few lines and is given in the last exercise. One concludes that in quantum mechanics position and momentum must be able to take arbitrarily large values, and that a register of qubits can only approximate them in an interval.

## The classical counterpart {#classico}

The product of two matrices of order $n$ computed with (4) requires $n^3$ multiplications. Volker Strassen showed in 1969 that two matrices of order 2 can be multiplied with seven products instead of eight, and that by applying the procedure to blocks the cost becomes proportional to $n^{2.81}$; since then the exponent has been reduced several times, and what the minimum may be is unknown. Associativity has an even greater practical importance, because to apply the product of many matrices to a vector it is advantageous to proceed from right to left, with $n^2$ operations for each factor, instead of multiplying the matrices together. A simulator of quantum circuits operates in this way, and since each gate acts on few qubits the cost per gate is reduced to a multiple of $2^q$, where $q$ is the number of the qubits.

Commutativity also finds a use in distributed systems. When the copies of one and the same document receive changes from several people, the messages may arrive in different orders, and to obtain the same result one needs either a prior agreement or the certainty that the operations can be interchanged. Marc Shapiro and his collaborators defined in 2011 data structures in which all simultaneous modifications commute, and the copies converge without coordination. In a quantum circuit, two consecutive gates that commute may be reordered. Compilers use this freedom to reduce circuit depth. In the layered model of lesson 3.1, gates in the same step must act on disjoint qubits. For example, Z and S on the same qubit commute and can be combined into a single gate, but as separate operations they take two steps.

## Problem: Two reflections {#riflessioni}

The reflection of the plane with respect to a line inclined by an angle $\alpha$ has the matrix

$$F_\alpha = \pmatrix{\cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha}.$$

Prove that the composition of two reflections is a rotation, compute the commutator and establish when they commute. Say what is obtained by applying $n$ times the pair Z, H to the state $\ket{0}$.

```svolgimento
Multiplying and using the addition formulas,

$$F_\beta F_\alpha = \pmatrix{\cos 2(\beta - \alpha) & -\sin 2(\beta - \alpha) \\ \sin 2(\beta - \alpha) & \cos 2(\beta - \alpha)},$$

which is the rotation by $2(\beta - \alpha)$. If the reflections are exchanged the angle changes sign. The difference between the two products is

$$[F_\beta, F_\alpha] = 2\sin 2(\beta - \alpha)\,\pmatrix{0 & -1 \\ 1 & 0}.$$

The commutator vanishes when $2(\beta - \alpha)$ is a multiple of $\pi$, that is when the two lines coincide or are perpendicular. In the second case both products are the rotation by half a turn.

The matrix Z is $F_0$, and H is $F_{\pi/8}$, as is seen by substituting $\cos(\pi/4) = \sin(\pi/4) = 1/\sqrt{2}$. The composition HZ therefore rotates by 45°. After $n$ applications the state has rotated by $45n$ degrees with respect to $\ket{0}$, and the probability of reading 1 is $\sin^2(45°\,n)$: it is $1/2$, $1$, $1/2$, $0$ for $n = 1, 2, 3, 4$.

On the same fact is based, in module 6, Grover’s algorithm, in which each iteration is composed of two reflections, about two lines forming a small angle, whose product rotates the state by a constant angle towards the solution.
```

## Problem: The Pauli basis {#base_pauli}

Prove that the matrices $I$, $X$, $Y$ and $Z$ are a basis of the space of complex matrices of order 2, and find a formula for the coordinates. Then determine all the matrices that commute both with $X$ and with $Z$.

```svolgimento
The space has dimension 4, as many as the elements of a table, and it is enough to show that the four matrices are independent. A combination $aI + bX + cY + dZ$ is the matrix

$$\pmatrix{a + d & b - ic \\ b + ic & a - d}.$$

If it is zero, from the diagonal elements one derives $a = d = 0$ and from the others $b = c = 0$.

For the coordinates observe that the square of every Pauli matrix is $I$, with trace 2, that the product of two different Pauli matrices is proportional to the third, and that $X$, $Y$ and $Z$ have zero trace. If $A = aI + bX + cY + dZ$, multiplying by one of the four matrices and taking the trace a single term remains:

$$a = \frac{\text{Tr}\,A}{2}, \quad b = \frac{\text{Tr}(XA)}{2}, \quad c = \frac{\text{Tr}(YA)}{2}, \quad d = \frac{\text{Tr}(ZA)}{2}.$$

The four matrices are therefore orthogonal with respect to the inner product $\text{Tr}(A^\dagger B)$. For the H gate the coordinates are $0$, $1/\sqrt{2}$, $0$ and $1/\sqrt{2}$, that is $H = (X + Z)/\sqrt{2}$.

Now require that $A$ commute with $Z$. The term in $I$ and the one in $Z$ give no contribution, and there remains

$$[Z, A] = b\,[Z, X] + c\,[Z, Y] = 2ib\,Y - 2ic\,X = 0,$$

whence $b = c = 0$. If $A = aI + dZ$ commutes also with $X$, one has $[X, A] = d\,[X, Z] = -2id\,Y = 0$, and hence $d = 0$. The only matrices that commute with both are the multiples of the identity.

An error on a qubit that commutes with both is therefore without effects, and for this reason correcting codes can limit themselves to checking the two bases of Z and of X.
```

## Problem: Wielandt’s argument {#wielandt}

The **norm** $\Vert A\Vert$ of a transformation is the greatest stretching that it produces on vectors of length 1, and satisfies $\Vert AB\Vert \leq \Vert A\Vert\,\Vert B\Vert$ and $\Vert A + B\Vert \leq \Vert A\Vert + \Vert B\Vert$. Prove that two transformations with finite norm cannot satisfy $[A, B] = cI$ with $c$ different from zero.

```svolgimento
Suppose that the relation holds. The second rule of the commutator gives, for every positive integer $n$,

$$[A^n, B] = nc\,A^{n-1}.$$

For $n = 1$ it is the hypothesis. If it holds for $n$, then

$$[A^{n+1}, B] = A\,[A^n, B] + [A, B]\,A^n = nc\,A^n + c\,A^n = (n + 1)c\,A^n.$$

Take the norms. The left-hand side is $A^nB - BA^n$, and

$$n|c|\,\Vert A^{n-1}\Vert \leq 2\,\Vert A^n\Vert\,\Vert B\Vert \leq 2\,\Vert A^{n-1}\Vert\,\Vert A\Vert\,\Vert B\Vert.$$

If $\Vert A^{n-1}\Vert$ is different from zero one can divide, and obtains $n|c| \leq 2\,\Vert A\Vert\,\Vert B\Vert$. The left-hand side grows without limit with $n$ and the right-hand side is fixed, which is a contradiction.

There remains the case in which $A^{n-1}$ is zero for some $n$. Take the smallest integer $k$ for which $A^k = 0$. The relation proved gives $kc\,A^{k-1} = [A^k, B] = 0$, and hence $A^{k-1} = 0$, against the choice of $k$; for $k = 1$ one would have $A = 0$, which is incompatible with the hypothesis.

The argument makes no use of the dimension, and applied to position and momentum it leads to the conclusion that at least one of the two must be unbounded; in fact both of them are.
```
