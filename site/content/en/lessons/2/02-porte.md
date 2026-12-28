---
titolo: Unitary operators
obiettivo: Represent gates by matrices, prove that they are unitary and compose them.
simbolo: matrice
slide: 354
fonti: A. Cayley, A Memoir on the Theory of Matrices, 1858 | M. H. Stone, Linear Transformations in Hilbert Space, 1930 | M. H. Stone, On One-Parameter Unitary Groups in Hilbert Space, 1932 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, §§1.3, 1.6
---
When Heisenberg presented his rules of multiplication in 1925, it was Born who recognised in them the product of matrices, a subject that Arthur Cayley had set in order in 1858 and that few physicists knew. Matrices later became the ordinary instrument for describing the transformations of states. This lesson establishes which matrices correspond to physically possible transformations and how they are composed.

## Linearity {#linearita}

The evolution of a quantum state is **linear**: if a transformation $U$ takes $\ket{\psi_1}$ to $U\ket{\psi_1}$ and $\ket{\psi_2}$ to $U\ket{\psi_2}$, it takes every combination of the two to the same combination of the results. It is therefore sufficient to know its effect on the vectors of the basis: by arranging $U\ket{0}$ and $U\ket{1}$ as columns one obtains the matrix of the transformation, and the action on any state is the product of the matrix and the vector. For the H gate, which transforms $\ket{0}$ into $\ket{+}$ and $\ket{1}$ into $\ket{-}$, the result is

$$H = \frac{1}{\sqrt{2}} \pmatrix{1 & 1 \\ 1 & -1}.$$

```figura nome=prodotto
The H gate applied to four states. Every column of the matrix is multiplied by the corresponding amplitude, and every row is added.
```

## Unitarity {#unitarieta}

An admissible transformation must preserve the normalisation of all states. To express the requirement let $U^\dagger$ denote the **adjoint** matrix, obtained by transposing and conjugating $U$; the bra of $U\ket{\psi}$ is then $\bra{\psi}U^\dagger$, and the condition becomes

$$\bra{\psi} U^\dagger U \ket{\psi} = 1 \quad \text{for every}\; \ket{\psi}.$$

It is equivalent to $U^\dagger U = I$. That this equality is sufficient is evident; to prove that it is necessary, set $M = U^\dagger U$: applying (2) to $\ket{0}$ and to $\ket{1}$ one finds that the diagonal elements of $M$ equal 1; applying it to $(\ket{0} + \ket{1})/\sqrt{2}$ and to $(\ket{0} + i\ket{1})/\sqrt{2}$ one finds that the sum of the two off-diagonal elements and their difference are zero, and hence that $M$ is the identity matrix. The argument extends to higher dimensions by considering the pairs of vectors of the basis.

The matrices that satisfy $U^\dagger U = I$ are called **unitary**, and have three equivalent properties: their columns are orthonormal vectors, the inner products between states are preserved, and the inverse is the adjoint, so that every gate can be undone. The original formulation of the theory reaches the same result by another route, since the solutions of Schrödinger’s equation for a system with constant energy $W$ are written

$$\ket{\psi(t)} = e^{-i W t / \hbar}\ket{\psi(0)},$$

and the exponential is a unitary operator. A theorem that Marshall Stone formulated in 1930 and proved in full in 1932 ensures that every unitary evolution continuous in time has this form; lesson 8 of Algebra gives its proof in finite dimension. Building a gate thus means having a suitable energy available and letting it act for the correct duration, as happens with the pulses described in module 1.

## Composition {#comporre}

Applying first $U$ and then $V$ to a state one obtains $V(U\ket{\psi}) = (VU)\ket{\psi}$. In the product the factor furthest to the right acts first, while in a circuit time flows from left to right: the two orders of writing are opposite.

A sequence that often recurs is H, Z, H, whose effect is found by multiplying the matrices:

$$H Z H = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & -1}\pmatrix{1 & 0 \\ 0 & -1}\pmatrix{1 & 1 \\ 1 & -1} = \pmatrix{0 & 1 \\ 1 & 0} = X.$$

The Z gate changes only a sign, the two H gates transform that sign into an exchange between 0 and 1. The program verifies it on the state $\ket{0}$, and the tab **Matrix** shows at every step the matrix of the gate applied.

```esempio vista=matrix
// Verifies that the gates H, Z, H are equivalent to the X gate.

// The qubit is in the state 0.
qubit q;
// The first H gate makes the two amplitudes equal.
h q;
// The Z gate changes the sign of the second.
z q;
// The second H gate translates the difference of sign into the value 1.
h q;
```
```uscita
1 1
```

The product of matrices is not commutative, and the result depends in general on the order of the gates. In the following program two qubits receive the same two gates in opposite order, and a final readout in the basis of $\ket{+}$ and $\ket{-}$ makes it possible to recognise that the states obtained are orthogonal.

```esempio vista=spheres
// Applies the same two gates in opposite order to two qubits.

// The first qubit receives first H and then Z.
qubit a;
// The second qubit receives first Z and then H.
qubit b;
// The bit c[1] receives the outcome of a, the bit c[0] that of b.
bit[2] c;
// Takes the first qubit to the state plus.
h a;
// Transforms it into the state minus.
z a;
// Leaves the second qubit, which is in the state 0, unchanged.
z b;
// Takes it to the state plus.
h b;
// Brings the first qubit back to the basis of the reading: the state minus becomes 1.
h a;
// Brings the second qubit back to the basis of the reading: the state plus becomes 0.
h b;
// Reads the first qubit.
c[1] = measure a;
// Reads the second qubit.
c[0] = measure b;
```
```uscita
10 1
```

## The classical counterpart {#classico}

The elementary transformation of a probabilistic machine is a stochastic matrix, with non-negative elements and columns of sum 1. The comparison with unitary matrices can be made in two respects.

The first concerns invertibility: a stochastic matrix that describes a random choice has no stochastic inverse, because no procedure can restore certainty to a bit that has been made random, and the only matrices belonging to both families are the permutations, that is, the reversible deterministic computations. The second concerns the root of a transformation. The inversion of a bit, represented by the matrix X, is not the square of any stochastic matrix, so that no classical procedure operating on that bit alone, applied twice, produces it, whereas it is the square of the unitary matrix

$$\sqrt{X} = \frac{1}{2}\pmatrix{1 + i & 1 - i \\ 1 - i & 1 + i},$$

as one checks by multiplying it by itself. Applied only once to $\ket{0}$, this gate produces a state that gives 0 and 1 with equal probability, and that a further application transforms with certainty into $\ket{1}$.

## Exercise: The Z gate from H and X {#z_senza_z}

Build a sequence equivalent to the Z gate using only `h` and `x`. The check examines the effect on all the inputs.

```inizio
qubit q;
// The gates equivalent to Z.

```
```soluzione confronta=trasformazione
qubit q;
// Multiplying (4) by H on both sides, and recalling that the square of H is the identity, one obtains HXH = Z.
h q;
x q;
h q;
```
```sbagliata
qubit q;
x q;
h q;
x q;
```
```sbagliata
qubit q;
sdg q;
sdg q;
```
```regola porte="h x"
Only h and x gates are allowed.
```
```suggerimento
The square of the matrix H is the identity matrix.
```
