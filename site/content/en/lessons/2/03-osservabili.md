---
titolo: Eigenvalues and observables
obiettivo: Associate a Hermitian operator with a physical quantity and obtain its possible values.
simbolo: magnete
fonti: W. Gerlach, O. Stern, Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld, 1922 | W. Pauli, Zur Quantenmechanik des magnetischen Elektrons, 1927 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Haroche, Raimond, §2.1
---
In 1922 Otto Stern and Walther Gerlach sent a beam of silver atoms through an inhomogeneous magnetic field, which deflects each atom in proportion to the vertical component of its magnetic moment. Classical physics predicted a continuous distribution of deflections, since the moments are oriented at random; two separate stripes appeared on the screen. The quantity measured thus takes only two values, and the theory must explain both the discreteness of the values and the way in which the probabilities depend on the state. The correct interpretation, founded on the spin of the electron, became available only between 1925 and 1927, and Wolfgang Pauli gave it the mathematical form that follows. Lesson 10 of Mechanics studies its motion in a field.

## Eigenvectors and eigenvalues {#autovalori}

A non-null vector $\ket{a}$ is an **eigenvector** of an operator $A$ when the operator merely multiplies it by a number $a$, the corresponding **eigenvalue**:

$$A\ket{a} = a\ket{a}.$$

The eigenvalues are found by solving the equation $\det(A - aI) = 0$. For the matrix X it becomes $a^2 - 1 = 0$, hence $a = \pm 1$, and substituting into (1) one recognises that the eigenvectors are $\ket{+}$ for the eigenvalue $+1$ and $\ket{-}$ for the eigenvalue $-1$. The matrix Z has the same eigenvalues, with eigenvectors $\ket{0}$ and $\ket{1}$.

## Hermitian operators {#hermitiani}

To physical quantities, called **observables**, correspond the operators equal to their own adjoint, $A^\dagger = A$, which take the name of Hermitian. Two properties justify their use.

The first is that their eigenvalues are real, as the result of a measurement must be. If $A\ket{a} = a\ket{a}$ with $\ket{a}$ normalised, then $a = \bra{a}A\ket{a}$, and the conjugate of this number is $\bra{a}A^\dagger\ket{a} = \bra{a}A\ket{a} = a$. The second is that eigenvectors belonging to different eigenvalues are orthogonal: computing $\bra{b}A\ket{a}$ by letting $A$ act towards the right and then towards the left one obtains $a\braket{b}{a} = b\braket{b}{a}$, and if $a \neq b$ the inner product must vanish. The spectral theorem, proved in lesson 7 of Algebra, completes the picture, ensuring that the eigenvectors of a Hermitian operator form an orthonormal basis and that the operator can be written

$$A = \sum_k a_k \ket{a_k}\bra{a_k}.$$

Born’s rule is then formulated as follows: the measurement of the observable $A$ on a state $\ket{\psi}$ gives one of the eigenvalues $a_k$, with probability $|\braket{a_k}{\psi}|^2$, and leaves the system in the corresponding eigenvector.

For a qubit every observable is a combination of the identity matrix and the three **Pauli matrices**

$$X = \pmatrix{0 & 1 \\ 1 & 0}, \quad Y = \pmatrix{0 & -i \\ i & 0}, \quad Z = \pmatrix{1 & 0 \\ 0 & -1}.$$

They are at the same time Hermitian and unitary, and therefore represent both observables and gates. Their eigenvectors occupy the ends of the three axes on the Bloch sphere, and the reading of a qubit is a measurement of Z, in which the eigenvalue $+1$ corresponds to the outcome 0 and the eigenvalue $-1$ to the outcome 1.

## Measurements in succession {#successione}

The experiment of Stern and Gerlach can be repeated with several magnets placed one after the other, each of which lets the upper beam go on.

```figura nome=magneti
Magnets in succession. The letter indicates the component measured by each; the lower beam is stopped.
```

Two consecutive measurements of Z always agree, since the first has left the system in an eigenvector. A measurement of X performed on the state $\ket{0}$ gives the two outcomes with probability 1/2, and leaves the system in $\ket{+}$ or in $\ket{-}$; a new measurement of Z therefore finds both values with equal frequency, and the result of the first is lost. The program performs the three measurements on the same qubit, enclosing the second between two H gates, which convert a measurement of Z into a measurement of X.

```esempio vista=results
// Measures in succession the observables Z, X and again Z on the same qubit.

// The qubit is in the state 0, an eigenvector of Z.
qubit q;
// The three bits store the outcomes, from left to right in the order of the measurements.
bit[3] c;
// The first measurement of Z gives 0 with certainty.
c[2] = measure q;
// The H gate transforms the basis of X into that of the reading.
h q;
// The measurement of X gives 0 and 1 with equal probability.
c[1] = measure q;
// The second H gate restores the initial basis.
h q;
// The new measurement of Z gives a random outcome, although the first was certain.
c[0] = measure q;
```
```uscita
000 1/4
001 1/4
010 1/4
011 1/4
```

## Compatible observables {#compatibili}

Two observables can simultaneously have a definite value in every state of a basis when they have a common basis of eigenvectors, and this happens if and only if their operators commute. The direct implication is immediate, because operators that are diagonal in the same basis commute; the inverse one is proved by observing that, if $AB = BA$, the operator $B$ transforms every eigenvector of $A$ into a vector belonging to the same eigenvalue. For the Pauli matrices one computes

$$XZ - ZX = -2iY,$$

and the components of the spin are therefore incompatible. There are on the other hand observables of two qubits that commute although they are composed of matrices that do not, such as the product of two X and the product of two Z; the correcting codes of module 7 make use of this circumstance to detect errors without reading the protected datum.

## The classical counterpart {#classico}

Eigenvalues and eigenvectors are important in the theory of probabilistic machines too. A distribution $p$ that remains unchanged under the action of a stochastic matrix, $Sp = p$, is an eigenvector with eigenvalue 1, and for the Markov chains whose states communicate with one another without periodicity it is unique and is reached whatever the initial distribution is. The second eigenvalue in order of magnitude establishes how fast the convergence is. On these facts rest the algorithms that explore very large sets by means of random walks and the ranking of web pages introduced by Google.

Unitary matrices have eigenvalues of modulus 1, no component is damped, and an isolated quantum system does not converge towards an equilibrium. Its eigenvalues are phases, and determining them is the purpose of the phase estimation algorithm, which in module 5 will be the core of factoring.

## Exercise: An eigenvector of Y {#autovettore_y}

Prepare the eigenvector of the matrix Y that belongs to the eigenvalue $-1$.

```inizio
qubit q;
// The gates that prepare the eigenvector.

```
```soluzione confronta=stato
qubit q;
// Makes the moduli of the two amplitudes equal.
h q;
// Multiplies the amplitude of 1 by −i: the equation Yv = −v is satisfied by v = (1, −i)/√2.
sdg q;
```
```sbagliata
qubit q;
h q;
s q;
```
```suggerimento
With $v = (1, b)$, the equation $Yv = -v$ becomes $-ib = -1$.
```
