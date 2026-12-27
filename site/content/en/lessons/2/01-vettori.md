---
titolo: States and vectors
obiettivo: Express states as vectors and compute probabilities by means of the inner product.
simbolo: vettori
slide: 319
fonti: W. Heisenberg, Über quantentheoretische Umdeutung, 1925 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | P. A. M. Dirac, A New Notation for Quantum Mechanics, 1939 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, app. A
---
Quantum mechanics was formulated twice within the space of a few months, first in 1925 by Werner Heisenberg, with Max Born and Pascual Jordan, who represented physical quantities by tables of numbers whose product depends on the order of the factors, that is, matrices, and then in 1926 by Erwin Schrödinger, who described the same phenomena with an equation for waves. The two theories gave identical results despite the difference in formalism, and the explanation was found in the structure they have in common, since in both the states are vectors and the quantities are linear operators acting on them. Paul Dirac drew from this a unified formulation in 1930, John von Neumann made it rigorous in 1932, and the notation that Dirac proposed in 1939 is the one still in use.

For quantum computing spaces with a finite number of dimensions are sufficient, and the necessary mathematics reduces to linear algebra. This module sets it out in the form required by the rest of the course, and can be read without other preliminaries. The complete proofs, the dimensions greater than 2 and the history of the notions are found in the part devoted to Algebra, to which the lessons refer; whoever has already studied it will find here the same instruments applied to qubits and verified with the programs.

## Column vectors and row vectors {#ket}

The state of a qubit is a vector with two complex components. The symbol $\ket{\psi}$, called a **ket**, denotes it as a column vector, and the two states of the reading form the **computational basis**:

$$\ket{0} = \pmatrix{1 \\ 0}, \quad \ket{1} = \pmatrix{0 \\ 1}, \quad \alpha\ket{0} + \beta\ket{1} = \pmatrix{\alpha \\ \beta}.$$

The symbol $\bra{\psi}$, called a **bra**, denotes the row vector obtained by conjugating the components. Placing the bra of one state next to the ket of another one forms the **inner product**, a complex number:

$$\braket{\phi}{\psi} = \pmatrix{\gamma^* & \delta^*}\pmatrix{\alpha \\ \beta} = \gamma^*\alpha + \delta^*\beta,$$

where $\gamma$ and $\delta$ are the components of $\ket{\phi}$. Exchanging the two states gives the conjugate number, and the product of a state with itself is the sum of the squared moduli of the amplitudes, so that the normalisation condition is written $\braket{\psi}{\psi} = 1$. Two states whose inner product is zero are called **orthogonal**; $\ket{0}$ and $\ket{1}$ are, and they form an **orthonormal** basis.

## Born’s rule {#born}

The amplitudes of a state are its inner products with the vectors of the basis, since $\braket{0}{\psi} = \alpha$ and $\braket{1}{\psi} = \beta$. The rule that assigns the probabilities can therefore be stated without reference to a particular basis: in a measurement whose outcomes correspond to the orthonormal vectors $\ket{e_1}, \ldots, \ket{e_d}$, the outcome $k$ occurs with probability

$$P(k) = |\braket{e_k}{\psi}|^2.$$

That the probabilities have sum 1 is a consequence of the theorem of Pythagoras, valid in every dimension: the squared length of a vector is the sum of the squares of its projections on orthogonal axes.

```figura nome=quadrati
A state with real amplitudes in the plane of the vectors |0⟩ and |1⟩. The areas of the squares built on the projections are the probabilities.
```

## The same vector in two bases {#base}

Let us compute the probabilities of the state $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$ in a measurement whose outcomes correspond to $\ket{+}$ and $\ket{-}$. The inner products are

$$\braket{+}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} + \frac{4}{5}\right) = \frac{7}{5\sqrt{2}}, \quad \braket{-}{\psi} = \frac{1}{\sqrt{2}}\left(\frac{3}{5} - \frac{4}{5}\right) = -\frac{1}{5\sqrt{2}},$$

and the probabilities 49/50 and 1/50. The same state, which in the computational basis produces rather uncertain outcomes, is almost predictable in the second basis. Since the reading always takes place in the computational basis, the program first applies the H gate, which transforms $\ket{+}$ into $\ket{0}$ and $\ket{-}$ into $\ket{1}$.

```esempio vista=amplitudes
// Measures the state with amplitudes 3/5 and 4/5 in the basis formed by the states plus and minus.

// The qubit is initially in the state 0.
qubit q;
// The bit stores the outcome: 0 corresponds to the state plus, 1 to the state minus.
bit c;
// Prepares the amplitudes 3/5 and 4/5.
ry(2 * arccos(0.6)) q;
// Transforms the second basis into that of the reading.
h q;
// The probabilities are the squares of the inner products of formula (4).
c = measure q;
```
```uscita
0 49/50
1 1/50
```

## Distinguishability {#distinguibilita}

The inner product measures how far two states can be told apart. If it is zero the distinction is made with certainty, because there exists a measurement that has both of them among its outcomes. If the inner product is different from zero no measurement always succeeds: according to a result obtained by Carl Helstrom in the nineteen-sixties, which an exercise of lesson 10 of Algebra proves, the greatest probability of recognising which of two equally probable states was prepared is

$$P_{\text{max}} = \frac{1}{2}\left(1 + \sqrt{1 - |\braket{\phi}{\psi}|^2}\right).$$

The limit is 1 for orthogonal states and 1/2, that is, a random answer, for coincident states. The impossibility of distinguishing states that are not orthogonal is the principle on which the quantum key distribution of module 7 is founded.

## The classical counterpart {#classico}

The state of a probabilistic machine is also a vector, whose components are the probabilities of the configurations, and the difference from the quantum case concerns the quantity that is conserved.

| | Probabilistic machine | Quantum system |
|---|---|---|
| Components | real, non-negative | complex |
| Normalisation | sum of the components equal to 1 | sum of the squared moduli equal to 1 |
| Transformations allowed | stochastic matrices | unitary matrices |
| Probability of an outcome | the component | the squared modulus of the component |

The two columns correspond to two different measures of the length of a vector, the sum of the moduli and the root of the sum of the squares. The latter, Euclidean length, is conserved by a continuous set of transformations, the rotations, whereas the transformations that, together with their own inverse, conserve the former and keep the components non-negative are only the permutations. The greater variety of the elementary operations available in the quantum case originates in this difference.

## Exercise: The orthogonal state {#ortogonale}

Prepare a state orthogonal to $(3\ket{0} + 4\ket{1})/5$. For the vectors of the plane it is unique, up to a common sign.

```inizio
qubit q;
// Prepares the given state.
ry(2 * arccos(0.6)) q;
// The gates that transform it into the orthogonal one.

```
```soluzione confronta=stato
qubit q;
ry(2 * arccos(0.6)) q;
// Exchanges the two amplitudes, which become 4/5 and 3/5.
x q;
// Changes the sign of the second, and the inner product becomes 12/25 − 12/25 = 0.
z q;
```
```sbagliata
qubit q;
ry(2 * arccos(0.6)) q;
x q;
```
```suggerimento
The vector $(a, b)$ is orthogonal to the vector $(b, -a)$.
```
