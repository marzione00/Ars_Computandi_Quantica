---
titolo: Linear algebra on bits
obiettivo: Transfer systems, bases and orthogonality to bits, and recognise in them the instrument common to Simon’s algorithm, to correcting codes and to the simulation of circuits.
simbolo: codici
fonti: G. Boole, An Investigation of the Laws of Thought, 1854 | C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, 1938 | R. W. Hamming, Error Detecting and Error Correcting Codes, 1950 | E. R. Berlekamp, R. J. McEliece, H. C. A. van Tilborg, On the Inherent Intractability of Certain Coding Problems, 1978 | D. Gottesman, The Heisenberg Representation of Quantum Computers, 1998 | A. Blum, A. Kalai, H. Wasserman, Noise-Tolerant Learning, the Parity Problem, and the Statistical Query Model, 2003 | K. N. Patel, I. L. Markov, J. P. Hayes, Efficient Synthesis of Linear Reversible Circuits, 2003 | S. Aaronson, D. Gottesman, Improved Simulation of Stabilizer Circuits, 2004 | J. F. Grcar, How Ordinary Elimination Became Gaussian Elimination, 2011 | Lay, §§1.1, 1.2, 1.5, 4.2, 4.6 | Mermin, §§2.5, 5.6
---
The method of elimination by which systems of equations are solved is much older than the name that it bears. A Chinese text compiled about two thousand years ago applies it to problems with three, four and five unknowns; in Europe it was described by Isaac Newton, and Gauss, who perfected its notation for his own astronomical calculations, regarded it as a common procedure, always applied to coefficients that are ordinary numbers. The algebra of the values 0 and 1 alone was born by another way, with George Boole’s laws of thought, in 1854, and found a technical use in Claude Shannon’s thesis on relay circuits, presented in 1937.

The meeting of the two traditions is due in large part to the theory of codes, inaugurated by Richard Hamming in 1950. A linear code is the space of the solutions of a system of equations on bits, and errors are located by a product of matrices. With the same tools Simon’s algorithm is concluded, the circuits of CNOT gates are described and a broad class of quantum circuits is simulated. The lesson sets them out, and indicates the point at which the ease of linear algebra breaks off.

## The field with two elements {#campo}

With the operations modulo 2 the set $\{0, 1\}$ has a sum, the XOR, and a product, the AND operation. The only element different from zero is its own inverse, so that all the rules of arithmetic hold, division included: it is a **field**, denoted by $\mathbb{F}_2$. The peculiarity is that $1 + 1 = 0$, and subtracting is equivalent to adding.

The definitions of lesson 2 apply without changes. The strings of $n$ bits form a vector space of dimension $n$, with the XOR as sum. A set of strings is a subspace if it contains the sum of every pair of its elements. If a basis of it has $k$ vectors, every element is written in one way only as the sum of some of them, and choosing which is equivalent to choosing $k$ bits. A subspace of dimension $k$ therefore contains exactly $2^k$ elements.

Two advantages derive from the finiteness of the space: dimensions are calculated by counting, and roundings, which in calculations with real numbers make the distinction between dependent and almost dependent vectors uncertain, are absent.

## Elimination {#eliminazione}

A system of $m$ equations in $n$ unknowns is written $Ax = b$, and replacing an equation with its sum with another preserves the solutions. Having chosen a row with a 1 in the first column one adds it to all the others that have one, and passes to the following column. Consider the system

$$\pmatrix{1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0}x = \pmatrix{1 \\ 0 \\ 0 \\ 1}.$$

```figura nome=eliminazione
The equations (1), one per row; the last column, set apart, contains the constant terms. In amber the coefficients chosen to eliminate the others.
```

The last row vanishes, and the independent equations are three, a number $r$ that is called the **rank** of the system. The unknowns without a chosen coefficient, here the third, can be fixed at will, and the system has $2^{n-r}$ solutions: 1101 and 0011. If a zero row had its constant term equal to 1 there would be none.

With $n$ equations the procedure requires at most $n^3$ operations on bits, and since a processor adds 64 bits at a time a system with a thousand unknowns is solved with some fifteen million instructions.

Simon’s algorithm ends with a system whose coefficients are random, and it is useful to know how many equations are needed. The rank of $m$ rows is less than $n$ if there exists a string different from zero orthogonal to all of them. The strings different from zero are $2^n - 1$, each is orthogonal to $m$ random rows with probability $2^{-m}$, and hence

$$P(\text{rank} < n) < 2^{n - m}.$$

Ten equations beyond the $n$ indispensable ones reduce the risk to less than one in a thousand, whatever $n$ may be.

## Orthogonality {#ortogonalita}

The product $x \cdot y = x_1y_1 + \ldots + x_ny_n$, computed modulo 2, is 0 when the positions in which both strings have a 1 are even in number. It has the algebraic properties of the inner product and loses its geometric meaning, because a string different from zero with an even number of 1s is orthogonal to itself. The projections of lesson 3 therefore have no equivalent.

The count of dimensions remains valid. Given a subspace $S$ of dimension $k$, the set $S^\perp$ of the strings orthogonal to all its elements is the space of the solutions of $k$ independent equations, and therefore

$$\dim S^\perp = n - k, \quad (S^\perp)^\perp = S.$$

The second equality follows from the first: $S$ is contained in $(S^\perp)^\perp$, which has dimension $n - (n - k) = k$.

```figura nome=cubo
The eight strings of three bits at the vertices of a cube. In blue a subspace, in amber the orthogonal one, in green the strings in common.
```

The H gates exchange the two subspaces. This is deduced from (7) of the preceding lesson, since $S$ is a subgroup and its characters are $(-1)^{x \cdot y}$:

$$H^{\otimes n}\,\frac{1}{\sqrt{|S|}}\sum_{x \in S} \ket{x} = \frac{1}{\sqrt{|S^\perp|}}\sum_{y \in S^\perp} \ket{y}.$$

```esempio vista=amplitudes
// Transforms the superposition of the elements of a subspace into that of the orthogonal subspace.

// The first digit.
qubit a;
// The second digit.
qubit b;
// The third digit.
qubit c;
// Superposes the two values of the first digit.
h a;
// Copies the first digit into the second: the state contains 000 and 110.
cx a, b;
// The three following gates perform the Fourier transform of the strings of bits.
h a;
// The second gate acts on the second digit.
h b;
// The third gate acts on the third: there remain the strings with the first two digits equal.
h c;
```
```uscita
000 1/4
001 1/4
110 1/4
111 1/4
```

The four strings obtained are orthogonal to 110, and among them 110 appears.

## Codes {#codici}

A **linear code** is a subspace $C$ of $\mathbb{F}_2^n$, defined by the equations $Hx = 0$ of a check matrix with $n - k$ independent rows. The words are $2^k$, and carry $k$ bits of information. If during the transmission the word $x$ is altered by adding to it an error string $e$, the recipient computes

$$H(x + e) = He,$$

the **syndrome**, which depends only on the error and is the same for every message. The Hamming code with $n = 7$ has as columns of the matrix $H$ the numbers from 1 to 7 written in base two: an error in position $j$ produces as syndrome the column $j$, that is, the position itself.

The capacity to correct depends on the **distance**, the smallest number of positions in which two words differ. If the distance is 3, the strings obtained from different words by altering a single bit are all distinct, and every single error is corrected by returning to the nearest word.

```figura nome=intorni
The code with the words 000 and 111. Every other string is one bit away from only one of the two.
```

The sum of two words is a word, and the distance is therefore equal to the smallest number of 1s in a word different from zero, which is also the smallest number of columns of $H$ with sum zero. Module 7 will use these instruments twice in the same code, for the flips and for the changes of sign, and the second application will require precisely that $C^\perp$ be contained in $C$.

## Circuits of CNOT gates {#cnot}

A CNOT gate adds one bit to another, and is the elementary operation of elimination. A circuit composed of CNOT gates only transforms $\ket{x}$ into $\ket{Ax}$, where $A$ is an invertible matrix on bits. Conversely, by reducing $A$ to the identity one reads a succession of sums of rows that, followed backwards, is a circuit. A number of them of the order of $n^2$ is enough.

A count of the possibilities shows that the gain obtainable is limited. The invertible matrices of order $n$ are at least $0.28 \cdot 2^{n^2}$, and with $g$ gates, each chosen among $n(n - 1)$, one constructs at most $n^{2g}$ circuits. To produce them all one therefore needs

$$g \geq \frac{n^2 - 2}{2\log_2 n}.$$

Ketan Patel, Igor Markov and John Hayes found in 2003 a method that reaches this order of magnitude, by eliminating several columns together.

## The classical counterpart {#classico}

To this algebra a part of the quantum circuits is entirely reduced. The H, S and CNOT gates transform every product of the matrices $X$, $Y$ and $Z$ into another product of the same type, and a product on $n$ qubits is described by $2n$ bits and a sign. The state can be followed by updating $n$ rows of bits, and the theorem of Gottesman and Knill concludes from this that these circuits are simulated efficiently, however entangled the states may be. Scott Aaronson and Daniel Gottesman specified in 2004 that simulating them is equivalent to simulating classical circuits of NOT and CNOT gates, a class believed to be weaker than ordinary computation. A quantum advantage requires at least one gate outside the set, such as T.

An apparently slight modification of the problem makes it intractable: let the solution be sought that violates the smallest number of equations, or, given a code, the error with the fewest bits that produces an assigned syndrome. Elwyn Berlekamp, Robert McEliece and Henk van Tilborg proved in 1978 that the corresponding decision is an NP-complete problem. If the equations are random and each has a small constant probability of being wrong, the best known method for finding the $n$ unknowns, due to Avrim Blum, Adam Kalai and Hal Wasserman, requires a time of the order of $2^{cn/\log n}$.

```esperimento nome=disturbo
```

Elimination adds the equations to one another, and with them the errors: a single wrong constant term alters many unknowns. The search through all the possibilities withstands the disturbance and has an exponential cost. No efficient quantum algorithm is known for this problem, although Bernstein and Vazirani, in module 4, solve with a single query a version without errors, in which the function can be evaluated on a superposition. From systems disturbed modulo a number greater than 2 there arise the ciphers of module 8, and from codes a second group of candidates, among them the one chosen by NIST in 2025 as an alternative to lattices.

## Problem: How many equations are enough {#quante}

Compute the exact probability that $n$ random rows of $n$ bits are independent, and find its limit for large $n$. Say how many rows must be read on average to reach the rank $n$.

```svolgimento
Add the rows one at a time. When $k$ independent rows are already present, the subspace that they span contains $2^k$ strings, and the next row is independent if it is outside it, with probability $1 - 2^{k-n}$. Multiplying for $k = 0, \ldots, n - 1$ and setting $j = n - k$,

$$P_n = \prod_{j=1}^{n}\left(1 - 2^{-j}\right).$$

The first values are 0.5, 0.375, 0.328, and the limit is 0.289. A square matrix of bits chosen at random is therefore invertible in a little more than one case in four. For a matrix of real numbers chosen at random the probability would be 1, because subspaces have zero volume.

The mean number of rows necessary to pass from $k$ to $k + 1$ is the inverse of the probability, and in total

$$\sum_{j=1}^{n} \frac{1}{1 - 2^{-j}} = n + \sum_{j=1}^{n} \frac{1}{2^j - 1} < n + 1.607.$$

On average fewer than two superfluous rows are read, for every $n$. The last step is the slowest: half of the strings already fall in the subspace, and two attempts are needed on average. In Simon’s algorithm the rows are all orthogonal to $s$, the space that contains them has dimension $n - 1$, and the formulas hold with $n - 1$ in the place of $n$.
```

## Problem: A code without waste {#hamming}

For the Hamming code with $n = 7$ find the number of words and the distance. Prove that every string of seven bits is a word or is one bit away from one, and verify that $C^\perp$ is contained in $C$.

```svolgimento
The check matrix is

$$H = \pmatrix{0 & 0 & 0 & 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 0 & 1 & 0 & 1}.$$

The three rows are independent, because the columns 1, 2 and 4 form a matrix with a single 1 in each row. The dimension of $C$ is therefore $7 - 3 = 4$, and the words are 16.

A word with a single 1 would require a zero column, a word with two 1s two equal columns, and $H$ has neither the one nor the other. The columns 1, 2 and 3 have sum zero, and give the word 1110000. The distance is 3.

Around every word consider the word itself and the seven strings obtained from it by altering one bit. By the distance 3 these sets of eight elements are disjoint, and contain in all $16 \cdot 8 = 128 = 2^7$ of them, that is all the strings. A code with this property is called perfect.

The space $C^\perp$ is spanned by the rows of $H$. Each has four 1s, and is orthogonal to itself; two different rows have two 1s in common, and are orthogonal to each other. Every row therefore satisfies the equations $Hx = 0$, and belongs to $C$. For real vectors a subspace and its orthogonal have only zero in common; here the second lies inside the first.
```

## Problem: A circuit from the rows {#circuito}

Construct a circuit of CNOT gates that takes $x_1, x_2, x_3$ to $x_1 + x_2$, $x_2 + x_3$, $x_1 + x_2 + x_3$. Then prove that to exchange two bits at least three CNOT gates are needed.

```svolgimento
The matrix has as rows 110, 011 and 111. Adding the first row to the third one obtains 001; adding the new third to the second one obtains 010; adding the new second to the first one obtains 100. Three sums lead to the identity:

$$E_3E_2E_1A = I, \quad A = E_1E_2E_3,$$

where one has used the fact that every sum of rows, carried out twice, cancels out. The factor on the right acts first, and the operations must therefore be carried out in the inverse order: the second bit is added to the first, the third to the second, the first to the third. Starting from $x_1, x_2, x_3$ one has in succession

$$x_1 + x_2,\ x_2,\ x_3 \quad \to \quad x_1 + x_2,\ x_2 + x_3,\ x_3,$$

and the third gate adds to the third bit the value $x_1 + x_2$ contained in the first.

For two bits the possible gates are two, one for each direction. Performing the same one twice returns to the identity, and the useful sequences therefore alternate the directions, but a single gate leaves one of the two bits unchanged. Two gates take $x_1, x_2$ to $x_1 + x_2, x_1$ or to $x_2, x_1 + x_2$, and in both cases one of the two bits is a sum. The exchange therefore requires at least three gates, and three are sufficient:

$$x_1 + x_2,\ x_2 \quad \to \quad x_1 + x_2,\ x_1 \quad \to \quad x_2,\ x_1.$$

It is the decomposition of the exchange gate used in the programs of the laboratory when a device offers only CNOT gates.
```
