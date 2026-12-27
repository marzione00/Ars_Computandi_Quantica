---
titolo: Vector spaces and bases
obiettivo: Recognise the structure common to arrows, waves and quantum states, define the dimension and learn to describe one and the same vector in different bases.
simbolo: vettori
fonti: H. Grassmann, Die lineale Ausdehnungslehre, 1844 | G. Peano, Calcolo geometrico secondo l’Ausdehnungslehre di H. Grassmann, 1888 | P. A. M. Dirac, A New Notation for Quantum Mechanics, 1939 | I. S. Reed, G. Solomon, Polynomial Codes over Certain Finite Fields, 1960 | A. Shamir, How to Share a Secret, 1979 | J.-L. Dorier, A General Outline of the Genesis of Vector Space Theory, 1995 | Lay, §§1.3, 1.7, 4.1, 4.3–4.7 | Zee, pp. 29–31 | Mermin, app. A
---
Two waves that cross the same stretch of a string are added, and their sum is again a possible wave. The same happens for the forces applied to a body, for the solutions of many differential equations and for the states of a quantum system. Hermann Grassmann, a teacher in Stettin, recognised in 1844 that these cases have a single structure in common, and developed its theory without limiting the number of dimensions to three, in a work whose unusual form deprived it almost entirely of readers. Giuseppe Peano, who published a reworking of it in 1888, inserted in a final chapter the conditions that define linear systems, almost identical to those that today introduce every course of algebra; his definition too remained for a long time without a following, and came into common use only between 1920 and 1930.

The lesson presents the definition, proves that every space of this type has a definite dimension and studies the change of basis, the operation that the following lessons will use to reduce a difficult problem to one whose solution is known.

## Superposition {#sovrapposizione}

Consider the equation of an oscillator of angular frequency $\omega$,

$$\frac{d^2u}{dt^2} = -\omega^2 u.$$

If $u$ and $w$ satisfy it, $u + w$ satisfies it too, because the derivative of a sum is the sum of the derivatives, and the same holds for every multiple $cu$. Equations with this property are called **linear and homogeneous**. The set of solutions is closed with respect to two operations, the sum and the multiplication by a number, and to describe it one need only know a few solutions from which to derive the others: in the case of (1) $\cos\omega t$ and $\sin\omega t$ are sufficient, as will be proved shortly.

For an equation that contains $u^2$ the reasoning fails, since $(u + w)^2$ differs from $u^2 + w^2$. Linearity is therefore a special property, which classical mechanics possesses only for small oscillations or for forces of a particular form. Schrödinger’s equation is linear without known exceptions, and on this depends the possibility of superposing states.

## The definition {#definizione}

A **vector space** is a set $V$ of elements, called **vectors**, for which the sum of two elements and the multiplication by a number are defined, with results that again belong to $V$. The sum must be commutative and associative, there must be a zero vector and every vector must have an opposite. The multiplication must satisfy the equalities

$$c(\mathbf{u} + \mathbf{w}) = c\mathbf{u} + c\mathbf{w}, \quad (c + d)\mathbf{u} = c\mathbf{u} + d\mathbf{u}, \quad (cd)\mathbf{u} = c(d\mathbf{u}), \quad 1\mathbf{u} = \mathbf{u}.$$

The numbers by which one multiplies, called **scalars**, are in this book the complex numbers, unless otherwise stated. The definition does not specify the nature of the elements, and for this reason every consequence derived from the stated conditions alone holds in all the cases that satisfy them, the principal of which are the following.

- The lists of $n$ complex numbers, added component by component. The space is denoted by $\mathbb{C}^n$, and its elements are written as columns.
- The complex-valued functions defined on one and the same set, with the sum and the product computed point by point. A list of $n$ numbers is a function defined on the integers from 1 to $n$.
- The polynomials of degree not greater than a fixed integer.
- The solutions of a linear and homogeneous equation.

A set that does not satisfy the definition is that of the probability distributions on $n$ outcomes, which, although they are lists of $n$ numbers, do not form a vector space, since the sum of two distributions has total 2 and the opposite of a distribution has negative components. They occupy a limited part of a space, within which only weighted averages are permitted. Quantum states have instead the whole space at their disposal, with the sole condition that the sum of the squared moduli be 1.

Following the notation introduced by Paul Dirac in 1939, a state vector is written $\ket{\psi}$, where the sign enclosed in the symbol is only a name. The Algebra lessons will use bold type for vectors of any kind and Dirac’s symbol for states.

## Combinations and independence {#indipendenza}

Given the vectors $\mathbf{b}_1, \ldots, \mathbf{b}_m$, every expression of the form

$$c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + \cdots + c_m\mathbf{b}_m$$

is a **linear combination** of them. The vectors **span** the space if every element can be written in this way. They are **linearly independent** if the combination is zero only when all the coefficients are; in the contrary case at least one of them is obtained from the others, and is superfluous for the purpose of spanning.

An independent set that spans the space is called a **basis**. In a basis the writing (3) is unique: if a vector had two expressions with different coefficients, their difference would be a zero combination with some coefficient different from zero. The coefficients are called **coordinates** of the vector in that basis.

The two solutions $\cos\omega t$ and $\sin\omega t$ are a basis for the space of the solutions of (1). They are independent, because if $a\cos\omega t + b\sin\omega t$ is always zero, setting $t = 0$ one finds $a = 0$, and setting $t = \pi/2\omega$ one finds $b = 0$. They span the space, because a solution is determined by the initial values $u(0)$ and $u'(0)$, and the combination with $a = u(0)$ and $b = u'(0)/\omega$ has the same initial values. Another basis is formed by $e^{i\omega t}$ and $e^{-i\omega t}$, and the two are connected by Euler’s formulas.

## The dimension {#dimensione}

The first theorem of the theory states that the number of the vectors of a basis depends only on the space.

**Theorem.** If a space is spanned by $m$ vectors, every set of independent vectors contains at most $m$ of them.

Let $\mathbf{g}_1, \ldots, \mathbf{g}_m$ be the spanning vectors and $\mathbf{w}_1, \mathbf{w}_2, \ldots$ the independent ones. Since the former span the space, $\mathbf{w}_1$ is a combination of them, and at least one coefficient is different from zero; the corresponding vector, $\mathbf{g}_1$ after a change of numbering if necessary, is then obtained from $\mathbf{w}_1$ and from the remaining ones. The set

$$\mathbf{w}_1, \mathbf{g}_2, \ldots, \mathbf{g}_m$$

still spans the space. Repeat the step with $\mathbf{w}_2$, writing it by means of the vectors of (4). At least one of the coefficients of the $\mathbf{g}$ must be different from zero, because otherwise $\mathbf{w}_2$ would be a multiple of $\mathbf{w}_1$, and another spanning vector can be replaced. Every step introduces one of the $\mathbf{w}$ and eliminates one of the $\mathbf{g}$. After $m$ steps the original vectors are exhausted, the vectors $\mathbf{w}_1, \ldots, \mathbf{w}_m$ span the space by themselves, and a further independent vector cannot exist.

If two bases have $m$ and $n$ elements, applying the theorem in both directions one obtains $m \leq n$ and $n \leq m$. The common number is called the **dimension**. The space $\mathbb{C}^n$ has dimension $n$, that of the solutions of (1) has dimension 2, the polynomials of degree less than or equal to $d$ form a space of dimension $d + 1$.

```figura nome=dimensione
The combinations of one, two and three independent vectors in ordinary space.
```

The functions defined on an interval form a space that contains independent sets with an unlimited number of elements, such as the powers $1, x, x^2, \ldots$, and no finite basis. Spaces of this kind require a notion of convergence, and will be treated in lesson 6; for a register of $n$ qubits the dimension is $2^n$, always finite.

## Changing basis {#cambio}

A vector is independent of the basis chosen to describe it, while its coordinates depend on it. Let $\mathbf{b}_1, \ldots, \mathbf{b}_n$ be a basis of $\mathbb{C}^n$ and $B$ the matrix that has these vectors as columns. If $\mathbf{c}$ is the list of the coordinates of $\mathbf{v}$ in the new basis, (3) reads

$$\mathbf{v} = B\mathbf{c}, \quad \mathbf{c} = B^{-1}\mathbf{v}.$$

The matrix $B$ is invertible, because every vector has coordinates and these are unique. Passing from one description to the other is therefore equivalent to multiplying by a matrix or by its inverse. In the plane, for example, the vector $\mathbf{v} = (4, 5)$ has coordinates 1 and 2 in the basis formed by $(2, 1)$ and $(1, 2)$, as is checked by adding the first vector and twice the second.

```figura nome=coordinate
The same vector in the ordinary basis and in an oblique basis. The thin lines are the places where one coordinate is a whole number.
```

For a qubit the usual basis is that of the two states $\ket{0}$ and $\ket{1}$ which the measurement distinguishes. Another is formed by the states

$$\ket{+} = \frac{\ket{0} + \ket{1}}{\sqrt{2}}, \quad \ket{-} = \frac{\ket{0} - \ket{1}}{\sqrt{2}},$$

and the matrix that has their components as columns is that of the H gate, equal to its own inverse. The state with amplitudes $3/5$ and $4/5$ therefore has, in the new basis, the coordinates

$$\frac{1}{\sqrt{2}}\left(\frac{3}{5} + \frac{4}{5}\right) = \frac{7}{5\sqrt{2}}, \quad \frac{1}{\sqrt{2}}\left(\frac{3}{5} - \frac{4}{5}\right) = -\frac{1}{5\sqrt{2}}.$$

The measurement always reads in the basis $\ket{0}$, $\ket{1}$. Applying the H gate first, one reads the coordinates in the other one, with probabilities equal to the squared moduli, that is $49/50$ and $1/50$.

```esempio vista=amplitudes
// Reads the coordinates of a state in a basis different from the ordinary one.

// The qubit starts from the state 0.
qubit q;
// Prepares the state with amplitudes 3/5 and 4/5.
ry(2 * arccos(3/5)) q;
// Puts the coordinates in the basis of the states + and − in the place of the ordinary ones.
h q;
```
```uscita
0 49/50
1 1/50
```

The state is almost certain in one basis and uncertain in the other, from which it follows that the dispersion of the results is not a property of the vector alone, and concerns the relation between the vector and the basis in which the measurement is performed.

## A basis suited to the problem {#adatta}

The difficulty of a calculation may depend on the choice of the basis. A polynomial of the second degree $q(x) = a_0 + a_1x + a_2x^2$ is described by its three coefficients, which are its coordinates in the basis $1, x, x^2$, but it is determined equally well by the values it takes at three distinct points $x_1$, $x_2$ and $x_3$. For each point construct the polynomial that is 1 at that point and 0 at the other two; for the first it is

$$\ell_1(x) = \frac{(x - x_2)(x - x_3)}{(x_1 - x_2)(x_1 - x_3)},$$

and the others are obtained by exchanging the indices. The three polynomials are independent, because computing a zero combination of them at $x_1$ one finds that the first coefficient is zero, and likewise for the others; being three in a space of dimension three, they form a basis. In it the coordinates of $q$ are the values $q(x_1)$, $q(x_2)$ and $q(x_3)$.

```figura nome=punti
A parabola as the sum of the three polynomials of (8), each multiplied by the value to be taken at its own point.
```

Each description is convenient for different operations. Multiplying two polynomials given by their coefficients requires all the products of a coefficient of the first and one of the second, about $d^2$ operations for polynomials of degree $d$, while, if the values at the same points are given, it is enough to multiply the corresponding values. Lesson 4 will show that, with a suitable choice of the points, the passage from one basis to the other is rapid as well.

## The classical counterpart {#classico}

The equivalence between coefficients and values has two applications that belong to classical computer science. In 1960 Irving Reed and Gustave Solomon proposed to transmit a message of $k$ symbols as the values, at $n$ points, of the polynomial that has those symbols as coefficients. Since any $k$ values determine the polynomial, the message is reconstructed even if $n - k$ of them are lost, a property on which are founded the codes that protect optical discs and two-dimensional bar codes. In 1979 Adi Shamir used the same property to divide a secret among $n$ persons in such a way that $k$ of them, however chosen, can reconstruct it and $k - 1$ obtain no information about it. In both cases complex numbers are replaced by the remainders of the division by a prime number, which can be added, multiplied and divided with the same rules, and the theorems of this lesson remain valid without changes.

The notion of dimension makes it possible to specify in what the two theories resemble each other and in what they differ. The state of $n$ independent probabilistic bits is described by $n$ numbers, that of $n$ bits with arbitrary correlations by $2^n - 1$, and for qubits the dimension of the space is likewise $2^n$. The exponential growth of the number of coefficients is therefore common to both; what distinguishes the two cases is their sign, always positive for probabilities, whereas amplitudes can cancel one another.

## Problem: Three vectors and two arithmetics {#tre_vettori}

Say whether the vectors $(1, 1, 0)$, $(0, 1, 1)$ and $(1, 0, 1)$ form a basis of three-dimensional space, and find the coordinates of $(1, 0, 0)$. Repeat the examination supposing that the components are bits and that the sum is the one modulo 2, in which $1 + 1 = 0$.

```svolgimento
A combination with coefficients $a$, $b$ and $c$ has components $a + c$, $a + b$ and $b + c$. For it to be zero it must be that $c = -a$, $b = -a$ and $b + c = -2a = 0$. With real or complex numbers it follows that $a = 0$, and hence also $b = c = 0$: the vectors are independent, and being three they form a basis.

The coordinates of $(1, 0, 0)$ satisfy

$$a + c = 1, \quad a + b = 0, \quad b + c = 0.$$

From the last two one has $a = c = -b$, and from the first $a = 1/2$. The coordinates are $1/2$, $-1/2$ and $1/2$.

Modulo 2 the condition $-2a = 0$ is always satisfied, because $2a = a + a = 0$. The combination with $a = b = c = 1$ is zero, as is seen directly: in every position there appear two 1s, whose sum is zero. The three vectors are dependent and span a space of dimension 2, which contains the four strings with an even number of 1s. The vector $(1, 0, 0)$ is left out of it, and has no coordinates.

Independence therefore also depends on the set of the scalars, a circumstance used by the parity check of the error-correcting codes treated in module 7, which is based on subspaces of this type.
```

## Problem: A formula for the Fibonacci numbers {#fibonacci}

The sequences that satisfy $s_{n+2} = s_{n+1} + s_n$ form a vector space. Determine its dimension, find a basis composed of geometric progressions and derive from it a formula for the sequence $0, 1, 1, 2, 3, 5, 8, \ldots$

```svolgimento
The relation is linear and homogeneous, so that sums and multiples of sequences that satisfy it satisfy it in their turn. A sequence is determined by its first two terms, which can be assigned freely. The two sequences that begin with $1, 0$ and with $0, 1$ are independent and span all the others: the dimension is 2.

A geometric progression $s_n = r^n$, with $r$ different from zero, satisfies the relation if $r^{n+2} = r^{n+1} + r^n$, that is if

$$r^2 = r + 1, \quad r = \frac{1 \pm \sqrt{5}}{2}.$$

Denote the two roots by $\varphi \approx 1.618$ and $\eta \approx -0.618$. The sequences $\varphi^n$ and $\eta^n$ are independent, because their first two terms are $1, \varphi$ and $1, \eta$, and neither is a multiple of the other; being two, they form a basis.

The Fibonacci sequence is therefore written $s_n = a\varphi^n + b\eta^n$. For $n = 0$ one has $a + b = 0$, and for $n = 1$ one has $a(\varphi - \eta) = 1$; since $\varphi - \eta = \sqrt{5}$,

$$s_n = \frac{\varphi^n - \eta^n}{\sqrt{5}}.$$

For $n = 6$ one finds $(17.944 - 0.056)/2.236 = 8$, as it must be. The term $\eta^n$ tends rapidly to zero, and for large $n$ the number $s_n$ is the integer nearest to $\varphi^n/\sqrt{5}$.

In the basis of the first two terms the sequence is computed one step at a time; in that of the geometric progressions every step is the multiplication of each coordinate by a fixed number. The two progressions are the eigenvectors of the operation that makes the sequence advance by one place, a notion to which lesson 7 is devoted.
```

## Problem: A divided secret {#segreto}

A secret $s$, between 0 and 12, is the value at $x = 0$ of a polynomial of the second degree with integer coefficients, and all the calculations are carried out taking the remainder of the division by 13. Three persons possess the pairs $(1, 10)$, $(2, 6)$ and $(3, 6)$, composed of a point and of the corresponding value. Reconstruct the secret, and prove that two persons alone obtain no information about it.

```svolgimento
In the basis of (8) of the lesson the polynomial is $q(x) = 10\,\ell_1(x) + 6\,\ell_2(x) + 6\,\ell_3(x)$. The values of the three functions at $x = 0$ are needed, with $x_1 = 1$, $x_2 = 2$ and $x_3 = 3$:

$$\ell_1(0) = \frac{(-2)(-3)}{(-1)(-2)} = 3, \quad \ell_2(0) = \frac{(-1)(-3)}{(1)(-1)} = -3, \quad \ell_3(0) = \frac{(-1)(-2)}{(2)(1)} = 1.$$

One derives $s = 30 - 18 + 6 = 18$, whose remainder in the division by 13 is 5. The polynomial used to construct the exercise is $5 + 3x + 2x^2$, and does take the values 10, 19 and 32, with remainders 10, 6 and 6.

Suppose now that only the first two pairs are known. Three values at three distinct points are the coordinates of a polynomial in a basis, so that for each of the thirteen possible values of $s$ there exists one and only one polynomial of degree not greater than 2 that takes the value $s$ at 0, 10 at 1 and 6 at 2. All the secrets are therefore compatible with the data, each in one way only. If the two coefficients other than the constant term were chosen at random with equal probability, the thirteen secrets remain equally probable as they were before the two pairs were known.

The argument requires that one be able to divide by every remainder other than zero, which is true because 13 is a prime number, as lesson 11 will prove.
```
