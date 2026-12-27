---
titolo: Lattices
obiettivo: Describe the geometric problems on which the cryptography of the new standards is founded and the state of knowledge about their difficulty.
simbolo: reticolo
fonti: H. Minkowski, Geometrie der Zahlen, 1896 | A. K. Lenstra, H. W. Lenstra, L. Lovász, Factoring Polynomials with Rational Coefficients, 1982 | M. Ajtai, Generating Hard Instances of Lattice Problems, 1996 | D. Micciancio, O. Regev, Lattice-Based Cryptography, 2009 | Anthropic, Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices, 2026 | Cryptography Incident Review Group, assessment of 30 November 2026
---
Lattices entered mathematics as a tool of number theory. Lagrange and Gauss used them in the study of quadratic forms, and at the end of the nineteenth century Hermann Minkowski made them the subject of an autonomous discipline, the geometry of numbers. In cryptography they were first used for attack: in 1982 Arjen Lenstra, Hendrik Lenstra and László Lovász published an efficient algorithm for finding fairly short bases, and for more than a decade lattices served to break ciphers. In 1996 Miklós Ajtai proved that the part of the problem which the algorithm leaves unsolved can, on the contrary, provide the foundation of secure constructions.

## Definitions {#definizioni}

Given $n$ linearly independent vectors $\mathbf{b}_1, \ldots, \mathbf{b}_n$ of a real space, the **lattice** they generate is the set of the combinations with integer coefficients

$$L = \left\{ \sum_{i=1}^{n} z_i\, \mathbf{b}_i \;:\; z_i \; \text{integers} \right\}.$$

The vectors constitute a **basis** of it, and their number is the dimension. The same lattice has infinitely many bases: two of them are related by a matrix with integer elements and determinant $\pm 1$, whose inverse has integer elements as well. The volume of the cell bounded by the vectors of a basis is the same for all, so that a basis of long vectors is necessarily formed by vectors that are almost parallel.

Two problems on lattices are of interest to cryptography. The first asks for the **shortest non-zero vector** of the lattice; the second, given a point of space, asks for the **nearest point of the lattice**. Of both one also considers the approximate version, which admits a solution longer or farther than the optimal one by a fixed factor, on whose value the difficulty depends.

## The choice of the basis and decryption {#vicino}

A simple method for the second problem, due to László Babai, consists in writing the point in the coordinates of the basis and in rounding them to integers. Its effectiveness depends on the shape of the cell: if the vectors are short and almost perpendicular the rounding leads to the correct point, provided the disturbance is small; if they are long and almost parallel the cell is a thin strip, a minimal displacement crosses its edge, and the result is far away.

```figura nome=reticolo
The same lattice described by two bases, and the rounding carried out with each of them.
```

A short basis can thus perform the function of a secret key and a long one that of a public key. Anyone is able to choose a point and add a disturbance to it; only whoever has the short basis knows how to eliminate it. The passage from the first to the second is elementary, because it is sufficient to combine the vectors with an integer matrix chosen at random, and the inverse one is the difficult problem. The experiment makes it possible to modify the disturbance and to compare the two bases.

```esperimento nome=reticolo
```

## Difficulty as the dimension grows {#dimensioni}

In two dimensions a key of this kind offers no protection, because a procedure known to Lagrange and Gauss, analogous to Euclid’s algorithm, quickly reduces any basis to the shortest one. The algorithm of 1982 extends it to every dimension $n$ in polynomial time, but guarantees only an approximation whose factor is exponential:

$$\Vert \mathbf{b} \Vert \leq 2^{(n-1)/2}\, \lambda_1,$$

where $\lambda_1$ is the minimum length. Its generalisations to blocks improve the quality at the price of a time exponential in the dimension of the blocks, and provide the estimate of the security of the ciphers. For very small approximation factors the problem is NP-hard; for the polynomial ones, which concern cryptography, there are indications that it is not, and its difficulty is a conjecture supported by the absence of better algorithms.

The choice of the instances requires a further caution, because a problem that is hard in the worst case may be easy for almost all the instances generated at random, whereas a cipher requires the opposite, and this is the subject of Ajtai’s contribution. He proved that, for a family of random lattices, finding short vectors in an average instance is at least as difficult as solving an approximate problem in **every** lattice of a related dimension. A guarantee of this kind is not known for factoring.

## Quantum algorithms {#quantistici}

Shor’s algorithm exploits a hidden subgroup in a commutative group, and for general lattices no reduction to this scheme is known. The group that appears naturally there, as was mentioned in module 4, is the dihedral one, for which the Fourier method provides insufficient information. The quantum improvements known for lattices without structure reduce the coefficient of the exponent, which remains proportional to the dimension.

The ciphers in use employ however lattices endowed with an additional **algebraic structure**, described in the next lesson, which makes their keys more compact. This structure lends itself to attacks that are not possible in general lattices. Between 2016 and 2017 it was proved that in the lattices associated with a single ideal of a cyclotomic ring a quantum algorithm finds in polynomial time vectors with a better approximation than the one known in the general case. On 30 November 2026 the company Anthropic made public four papers, obtained with an artificial intelligence model of its own and accompanied by a formal verification of the proofs; the main one presents quantum algorithms that solve some problems on structured lattices, among which a version of the equations with errors, in a quasi-polynomial time, of the order of

$$n^{O(\log n)}$$

in the degree $n$ of the ring. The authors themselves specify that the result is asymptotic in character and has no practical consequences: in the standards the degree is fixed at 256 and security is increased by other means, and with those parameters the cost by far exceeds any feasible computation. An independent group of cryptographers, consulted before publication, reached the same conclusion, and NIST declared that it maintains its confidence in the standards. The papers do not concern lattices without structure and, at the date of this lesson, have not yet passed a peer review.

It follows that the security of a cipher is provisional knowledge, and that two recommendations recurrent among specialists are justified: to choose parameters with a wide margin and to have available alternatives founded on different problems.

## The classical counterpart {#classico}

In lattices the relation between optimisation and complexity appears in all its variety, since the same geometrical object, according to the dimension and the precision required, gives rise to problems solvable in polynomial time, to NP-hard problems and to problems of intermediate difficulty. With a fixed dimension one obtains integer linear programming in a constant number of variables, which Hendrik Lenstra proved tractable in 1983 precisely by means of lattices; with a variable dimension, general integer programming, which is NP-complete. Cryptography uses the intermediate zone, in which the difficulty appears sufficient to protect a secret and the structure is rich enough to allow its use to whoever possesses it.
