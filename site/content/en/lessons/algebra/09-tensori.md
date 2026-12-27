---
titolo: The tensor product
obiettivo: Construct the space of a composite system, prove the Schmidt decomposition and measure how far a state departs from a product.
simbolo: legami
fonti: G. Zehfuss, Über eine gewisse Determinante, 1858 | E. Beltrami, Sulle funzioni bilineari, 1873 | C. Jordan, Mémoire sur les formes bilinéaires, 1874 | E. Schmidt, Zur Theorie der linearen und nichtlinearen Integralgleichungen, 1907 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | E. Schrödinger, Discussion of Probability Relations between Separated Systems, 1935 | C. Eckart, G. Young, The Approximation of One Matrix by Another of Lower Rank, 1936 | H. V. Henderson, F. Pukelsheim, S. R. Searle, On the History of the Kronecker Product, 1983 | G. W. Stewart, On the Early History of the Singular Value Decomposition, 1993 | D. Loss, D. P. DiVincenzo, Quantum Computation with Quantum Dots, 1998 | R. Jozsa, N. Linden, On the Role of Entanglement in Quantum Computational Speed-Up, 2003 | G. Vidal, Efficient Classical Simulation of Slightly Entangled Quantum Computations, 2003 | J. R. Petta and others, Coherent Manipulation of Coupled Electron Spins in Semiconductor Quantum Dots, 2005 | Lay, §§2.4, 7.4 | Zee, pp. 29, 98–99 | Wilde, §§3.5–3.8
---
Two classical systems are described by a pair of states, and for $n$ systems the description is a list of $n$ elements. In quantum theory the rule is different: the states of a composite system form a space whose dimension is the product of the dimensions, and in it the pairs are particular cases. The algebraic construction long precedes its application to physics. Georg Zehfuss studied in 1858 the determinants of the matrices that are today called Kronecker products, an attribution that arose later from the Berlin lectures of Leopold Kronecker and is judged improper by historians.

The principal result of the lesson also precedes quantum mechanics. Eugenio Beltrami in 1873 and Camille Jordan in 1874 proved that every matrix is reduced to a diagonal form by choosing separately a basis for the rows and one for the columns, and Erhard Schmidt extended the theorem to functions in 1907. John von Neumann applied it to composite systems in 1932, and on it Erwin Schrödinger founded in 1935 the analysis of the phenomenon to which he gave the name of **entanglement**.

## The construction {#costruzione}

Let $\ket{j}$ be the elements of an orthonormal basis of the first space, of dimension $m$, and $\ket{k}$ those of the second, of dimension $n$. The **tensor product** of the two spaces has as its basis the $mn$ pairs, written $\ket{jk}$ or $\ket{j}\ket{k}$, and the product of two vectors is

$$\ket{\phi} \otimes \ket{\psi} = \sum_{j,k} \phi_j\psi_k\,\ket{jk}.$$

The operation is linear in each factor, and a number can be moved from one to the other without changing the result. The inner product is defined by requiring that the pairs of the basis be orthonormal, and for products it is computed separately in the two parts:

$$\left(\bra{\phi} \otimes \bra{\psi}\right)\left(\ket{\phi'} \otimes \ket{\psi'}\right) = \braket{\phi}{\phi'}\,\braket{\psi}{\psi'}.$$

The construction does not depend on the bases chosen: with two other orthonormal bases one obtains another $mn$ orthonormal vectors of the same space. The probabilities of two independent measurements, which are squares of inner products, are therefore the products of the single probabilities, as must happen for independent events.

The same rule holds for probability distributions, and two dice loaded in different ways are described by the product of the respective tables. The exponential growth of the dimension is therefore common to the two cases. The difference lies in the coefficients, which for distributions are positive and for states can cancel.

## Operators on one part {#operatori}

If $A$ acts on the first system and $B$ on the second, their product acts on both, and composition is carried out separately in the two parts:

$$(A \otimes B)\ket{jk} = A\ket{j} \otimes B\ket{k}, \quad (A \otimes B)(C \otimes D) = AC \otimes BD.$$

If the pairs are ordered as numbers of two digits, the matrix of $A \otimes B$ is composed of blocks: in the place of every element $a_{ij}$ one writes the matrix $B$ multiplied by $a_{ij}$.

```figura nome=blocchi
The matrix of an H gate on the first qubit and of a rotation on the second. The heights are the absolute values, the colour indicates the sign.
```

An operation on the first system alone is $A \otimes I$, one on the second alone is $I \otimes B$, and by (3) their products in the two orders coincide. Operations on distinct parts always commute, and it is indifferent which is carried out first. If two systems do not interact the energy is $H_A \otimes I + I \otimes H_B$, the levels are the sums of those of the single systems, and since the two terms commute lesson 8 gives

$$e^{-iHt/\hbar} = e^{-iH_At/\hbar} \otimes e^{-iH_Bt/\hbar}.$$

A product state therefore remains a product as long as a term of the energy that concerns both parts is lacking. In circuits this function is performed by the gates on two qubits.

## The matrix of a state {#matrice}

Any state of the composite system is written

$$\ket{\Psi} = \sum_{j,k} C_{jk}\,\ket{jk},$$

and its coefficients form a matrix with $m$ rows and $n$ columns. The state is a product if and only if $C_{jk} = \phi_j\psi_k$, that is if all the rows are proportional to one another. For two qubits the condition is equivalent to $\det C = 0$. The states that do not satisfy it are called **entangled**, and they are the rule: if four amplitudes are chosen at random the determinant is almost certainly different from zero.

This can be confirmed by counting the parameters. A state of one qubit, up to the common phase, is identified by two real numbers, and the product of $n$ states requires $2n$ of them. A generic state of $n$ qubits has $2^n$ complex amplitudes, that is $2^{n+1}$ real numbers, from which two are taken away for the normalisation and for the phase. With ten qubits the products depend on 20 parameters, the generic states on 2046.

The probabilities in the initial basis are insufficient to recognise them, as is seen from the following example. The two states

$$\frac{\ket{00} + \ket{01} + \ket{10} + \ket{11}}{2}, \quad \frac{\ket{00} + \ket{01} + \ket{10} - \ket{11}}{2}$$

give every pair of digits the same probability, 1/4. The first has zero determinant and is the product of two states $\ket{+}$, the second has determinant $-1/2$, the greatest possible absolute value.

## The Schmidt decomposition {#schmidt}

**Theorem.** For every state $\ket{\Psi}$ there exist an orthonormal basis $\ket{u_k}$ of the first space and one $\ket{w_k}$ of the second such that

$$\ket{\Psi} = \sum_{k = 1}^{r} s_k\,\ket{u_k}\ket{w_k}, \quad s_k > 0, \quad \sum_k s_k^2 = 1.$$

The matrix $CC^\dagger$ is Hermitian, and by the spectral theorem it has an orthonormal basis of eigenvectors $\ket{u_k}$. Expand the state with respect to this basis, $\ket{\Psi} = \sum_k \ket{u_k}\ket{v_k}$, with vectors $\ket{v_k}$ of the second space still to be determined. Computing their inner products one finds $\braket{v_j}{v_k} = \bra{u_k}CC^\dagger\ket{u_j}$, which is zero for $j \neq k$, and is equal to the eigenvalue for $j = k$. The vectors $\ket{v_k}$ are therefore orthogonal to one another, their lengths are the roots of the eigenvalues, and dividing by these the ones different from zero one obtains (7).

A double sum with $mn$ terms has been reduced to a simple sum, which contains at most as many as there are states of the smaller part. The numbers $s_k$ do not depend on any choice, and no unitary operation carried out separately on the two parts can modify them. The number $r$ of the terms, called the **Schmidt rank**, is 1 for products and only for them.

From the decomposition one also learns which measurements are perfectly correlated, because whoever measures the first system in the basis of the vectors $\ket{u_k}$ finds the result $k$ with probability $s_k^2$, and after that reading the second system is with certainty in the state $\ket{w_k}$.

Consider the state with three equal amplitudes,

$$\ket{\Psi} = \frac{\ket{00} + \ket{01} + \ket{10}}{\sqrt{3}}, \quad C = \frac{1}{\sqrt{3}}\pmatrix{1 & 1 \\ 1 & 0}.$$

The determinant is $-1/3$, and since $s_1s_2 = |\det C|$ and $s_1^2 + s_2^2 = 1$ one obtains $s_{1,2}^2 = (3 \pm \sqrt{5})/6$, that is 0.873 and 0.127. The suitable bases are obtained by rotating the starting ones by 31.7 degrees.

```figura nome=schmidt
The coefficients of the state (8) while the two bases rotate together. In amber the negative values.
```

The program follows the calculation in the opposite direction. It prepares the two terms of (7) with a rotation and a CNOT gate, and then rotates the bases: the terms become three.

```esempio vista=bonds
// Constructs a state with three equal amplitudes starting from its Schmidt decomposition.

// The first part of the system.
qubit a;
// The second part.
qubit b;
// Gives the first the two Schmidt coefficients, the second of them with a negative sign.
ry(-2 * arccos(sqrt((3 + sqrt(5)) / 6))) a;
// Copies the digit into the second, and obtains the two terms of the decomposition.
cx a, b;
// Rotates the basis of the first part by 31.7 degrees.
ry(arctan(2)) a;
// Rotates that of the second in the same way.
ry(arctan(2)) b;
```
```uscita
00 1/3
01 1/3
10 1/3
```

For three or more systems a decomposition of this kind is in general lacking. The state $(\ket{000} + \ket{111})/\sqrt{2}$ possesses it; the one that contains with equal amplitudes $\ket{001}$, $\ket{010}$ and $\ket{100}$ is without it, and the two represent different types of entanglement.

## Approximation with few terms {#pochi_termini}

The decomposition also solves a problem of approximation, as Schmidt found for functions and as Carl Eckart and Gale Young proved for matrices in 1936. If $C$ is to be replaced by a matrix that has only $q$ terms, the best choice consists in keeping the $q$ greatest values $s_k$, and the square error is the sum of the squares of those neglected. The experiment applies the result to an image, considered as the matrix of the coefficients of a state: the rows correspond to the first system, the columns to the second.

```esperimento nome=rango
```

An image composed of horizontal and vertical bands is reproduced with few terms; a diagonal requires as many as it has points. Compression succeeds when the two parts are weakly correlated.

## The classical counterpart {#classico}

The same principle makes it possible to establish when a quantum computer can be simulated. Let $n$ qubits be arranged in a row, so that to every cut of the row there corresponds a Schmidt decomposition, with a certain rank. If no rank exceeds $\chi$, applying (7) to one cut after another every amplitude is written as a product of matrices of order $\chi$, one per qubit, chosen according to the value of the digit, and the necessary numbers are at most $2n\chi^2$ in place of $2^n$.

```figura nome=catena
Eight qubits in a row. The height of every column is proportional to the logarithm of the Schmidt rank of the cut, indicated by the number.
```

With 50 qubits and $\chi = 16$ 25 600 numbers are enough, while a generic state requires more than a million thousand million of them. Guifré Vidal proved in 2003 that the application of a gate too is carried out with a number of operations that grows as a power of $\chi$, and that a quantum computation with pure states can surpass the classical one exponentially only if the entanglement increases with the size of the problem. Richard Jozsa and Noah Linden arrived in the same period at a kindred conclusion.

The condition is necessary but insufficient, since the circuits composed of H, S and CNOT gates produce states with the greatest possible rank, and by the theorem of Gottesman and Knill they can be simulated all the same, by a different method. The Schmidt rank measures the cost of a particular representation, the one by products of matrices, and for simulation in general provides only an upper bound.

## Problem: Recognising a product {#riconoscere}

For the following states of two qubits say which are products, and for each compute the Schmidt coefficients: $\frac{1}{5}(3\ket{00} + 4\ket{11})$; $\frac{1}{5}(3\ket{00} + 4\ket{01})$; $\frac{1}{5}(2\ket{00} + 2\ket{01} + 4\ket{10} - \ket{11})$.

```svolgimento
The first state is already written in the form (7) of the lesson, with coefficients $4/5$ and $3/5$. The determinant is $12/25$, their product.

In the second the matrix has the second row equal to zero, the determinant is zero and the state is the product of $\ket{0}$ by $(3\ket{0} + 4\ket{1})/5$. The only coefficient is 1.

In the third the sum of the squares is $(4 + 4 + 16 + 1)/25 = 1$, and the state is normalised. The determinant is

$$\det C = \frac{2 \cdot (-1) - 2 \cdot 4}{25} = -\frac{2}{5}.$$

The squares of the coefficients have sum 1 and product $4/25$, and are therefore the solutions of $x^2 - x + 4/25 = 0$, that is $4/5$ and $1/5$. The coefficients are $2/\sqrt{5}$ and $1/\sqrt{5}$, about 0.894 and 0.447.

The method holds for every state of two qubits, and requires only the determinant, without the bases. The product $s_1s_2$ is greatest when the two numbers are equal, and is then 1/2, which is therefore also the greatest absolute value of the determinant.
```

## Problem: Two interacting spins {#scambio}

The energy of two neighbouring spins is $H = \frac{J}{4}(X \otimes X + Y \otimes Y + Z \otimes Z)$. Find the levels, describe the evolution of the state $\ket{01}$ and say for what duration it produces the greatest entanglement.

```svolgimento
Compute the effect of the sum of the three products on the basis. On $\ket{00}$ and $\ket{11}$ the first two terms cancel and the third gives 1. On $\ket{01}$ the third gives $-1$, and the first two, added together, give $2\ket{10}$. If $F$ denotes the operator that exchanges the two qubits,

$$X \otimes X + Y \otimes Y + Z \otimes Z = 2F - I, \quad H = \frac{J}{4}\,(2F - I).$$

Since $F^2 = I$, the eigenvalues of $F$ are 1 and $-1$. To the first there correspond the states that the exchange leaves unchanged, $\ket{00}$, $\ket{11}$ and $(\ket{01} + \ket{10})/\sqrt{2}$, with energy $J/4$; to the second only the state $(\ket{01} - \ket{10})/\sqrt{2}$, with energy $-3J/4$. The levels are two, $J$ apart, and the lower one is occupied by a state with the greatest entanglement.

For the evolution one uses the formula of the matrices whose square is equal to the identity. Up to a common phase,

$$U(t) = e^{-iJtF/2\hbar} = \cos\frac{Jt}{2\hbar}\,I - i\,\sin\frac{Jt}{2\hbar}\,F.$$

Starting from $\ket{01}$ one finds $\cos\frac{Jt}{2\hbar}\ket{01} - i\sin\frac{Jt}{2\hbar}\ket{10}$. After the time $\pi\hbar/J$ the two qubits have been exchanged; after half that time the two amplitudes have the same modulus, the determinant has modulus 1/2 and the entanglement is greatest. The operation is called the square root of the exchange.

Daniel Loss and David DiVincenzo made of it in 1998 the fundamental gate of a computer with the spins of electrons enclosed in quantum dots, where $J$ is regulated by lowering the barrier between two neighbouring wells. In 2005 a group at Harvard carried out the square root of the exchange in 180 picoseconds, a value that corresponds to $J = \pi\hbar/2t$, about 5.7 microelectronvolts.
```

## Problem: The nearest product {#piu_vicino}

Prove that the maximum of $|\bra{\Psi}(\ket{\phi} \otimes \ket{\chi})|^2$, as the product states vary, is the square of the greatest Schmidt coefficient. Compute the value for the state (8) and for the pair $(\ket{00} + \ket{11})/\sqrt{2}$.

```svolgimento
Write $\ket{\Psi}$ in the form (7), and expand the two factors in the corresponding bases, $\ket{\phi} = \sum_k a_k\ket{u_k}$ and $\ket{\chi} = \sum_k b_k\ket{w_k}$. Then

$$|\bra{\Psi}(\ket{\phi} \otimes \ket{\chi})| = \left|\sum_k s_ka_kb_k\right| \leq s_1\sum_k |a_k|\,|b_k| \leq s_1.$$

The first inequality replaces every $s_k$ with the greatest, the second is Cauchy’s, applied to two lists of length at most 1. Equality is attained for $\ket{\phi} = \ket{u_1}$ and $\ket{\chi} = \ket{w_1}$.

For the state (8) the maximum is 0.873. The product $\ket{00}$, which from (8) would seem a good approximation, gives only 1/3; the best one is obtained by rotating both qubits by 31.7 degrees. For the pair with equal amplitudes the maximum is 1/2, and it is reached by infinitely many products, because the two coefficients coincide and every basis can perform the function of the Schmidt basis.

The result is the case $q = 1$ of the theorem of Eckart and Young. The square error of the best approximation is $1 - s_1^2$, the sum of the squares of the coefficients neglected, and from the point of view of measurement it is the probability that an apparatus arranged to recognise that product should answer no.
```
