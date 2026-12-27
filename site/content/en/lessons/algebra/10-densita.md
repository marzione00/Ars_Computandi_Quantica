---
titolo: Density matrices
obiettivo: Describe with a single object a system prepared in an uncertain way and a part of a larger system, and measure its indeterminacy.
simbolo: ambiente
fonti: L. Landau, Das Dämpfungsproblem in der Wellenmechanik, 1927 | J. von Neumann, Wahrscheinlichkeitstheoretischer Aufbau der Quantenmechanik, 1927 | J. von Neumann, Thermodynamik quantenmechanischer Gesamtheiten, 1927 | E. Schrödinger, Probability Relations between Separated Systems, 1936 | C. W. Helstrom, Quantum Detection and Estimation Theory, 1976 | L. P. Hughston, R. Jozsa, W. K. Wootters, A Complete Classification of Quantum Ensembles Having a Given Density Matrix, 1993 | B. Schumacher, Quantum Coding, 1995 | N. J. Cerf, C. Adami, Negative Entropy and Information in Quantum Mechanics, 1997 | D. Aharonov, A. Kitaev, N. Nisan, Quantum Circuits with Mixed States, 1998 | E. Knill, R. Laflamme, Power of One Bit of Quantum Information, 1998 | M. Horodecki, J. Oppenheim, A. Winter, Partial Quantum Information, 2005 | A. Duncan, M. Janssen and others, annotated translations of von Neumann’s articles of 1927, 2024 | Lay, §§7.1, 7.5 | Wilde, §§4.1–4.3
---
The state vector presupposes that the preparation is known in full, a condition that fails in two circumstances. The first is ordinary ignorance: an apparatus produces different states, and only the frequency of each is known. The second is peculiar to quantum theory: the system is part of a larger one, whose state is known and is not decomposed into a product. In 1927 Lev Landau, who was nineteen years old, met the second case while studying an atom that radiates, and John von Neumann introduced in the same year the same mathematical object starting from the first.

The lesson proves that the two situations are described by the same matrix, and that no measurement performed on the system distinguishes them. From this there derive the notion of entropy for quantum states, which von Neumann defined about twenty years before that of Claude Shannon, and the instruments with which module 1 will describe decoherence.

## Uncertain preparations {#incerte}

Let an apparatus provide the state $\ket{\psi_j}$ with probability $w_j$. The probability that a measurement gives the result associated with the projector $P$ is the mean

$$\sum_j w_j\,\bra{\psi_j}P\ket{\psi_j} = \text{Tr}(\rho P), \quad \rho = \sum_j w_j\,\ket{\psi_j}\bra{\psi_j},$$

where $\text{Tr}$ denotes the trace, and the equality $\bra{\psi}P\ket{\psi} = \text{Tr}(\ket{\psi}\bra{\psi}P)$ has been used. All predictions depend on the matrix $\rho$ alone, called the **density matrix**. It is Hermitian, has trace 1, and the number $\bra{\phi}\rho\ket{\phi}$, which is a probability, is never negative. Conversely, a matrix with these three properties has by the spectral theorem eigenvalues $\lambda_k$ that are non-negative and of sum 1, and describes the apparatus that produces its eigenvectors with those frequencies.

If the state is a single one, $\rho = \ket{\psi}\bra{\psi}$ is a projector and is called **pure**; in the other cases it is **mixed**. The difference is recognised by comparing a superposition and a mixture with the same probabilities:

$$\ket{+}\bra{+} = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & 1}, \quad \frac{\ket{0}\bra{0} + \ket{1}\bra{1}}{2} = \frac{1}{2}\pmatrix{1 & 0 \\ 0 & 1}.$$

The diagonal contains the probabilities of the reading, which are equal. The elements off the diagonal, called **coherences**, establish the result of the other measurements: in the basis of $\ket{+}$ and $\ket{-}$ the first matrix gives a certain result, the second is still entirely random.

```figura nome=coerenze
The passage from a superposition to a mixture. The columns on the diagonal are the probabilities, the others the coherences.
```

## Indistinguishable preparations {#indistinguibili}

The second of (2) is a multiple of the identity, and is obtained equally by mixing $\ket{+}$ and $\ket{-}$ in equal parts. Whoever receives the qubits produced by two apparatuses, one that emits at random $\ket{0}$ and $\ket{1}$ and one that emits at random $\ket{+}$ and $\ket{-}$, cannot distinguish them by any measurement, since every prediction depends only on $\rho$. To state that the system is in reality in one of the states of the mixture is therefore equivalent to adding an item of information on the preparation that is absent from the system.

Schrödinger proved in 1936 a general statement, found again several times and known above all from the work of 1993 by Lane Hughston, Richard Jozsa and William Wootters. Two mixtures, with states $\ket{\psi_j}$ and $\ket{\phi_i}$ and weights $w_j$ and $q_i$, have the same density matrix if and only if

$$\sqrt{q_i}\,\ket{\phi_i} = \sum_j V_{ij}\,\sqrt{w_j}\,\ket{\psi_j},$$

where $V$ is a unitary matrix, and zero elements are added to the mixture that has fewer of them. That the condition is sufficient is verified by substitution; the necessity is obtained by comparing each mixture with that of the eigenvectors.

For a qubit the fact has a geometric representation. Every Hermitian matrix with trace 1 is written

$$\rho = \frac{1}{2}\left(I + \mathbf{r} \cdot \boldsymbol{\sigma}\right), \quad \lambda = \frac{1 \pm |\mathbf{r}|}{2},$$

and the eigenvalues are non-negative when $\mathbf{r}$ has length at most 1. The pure states occupy the surface of the sphere, the mixed ones the interior, and mixing two states means taking a point of the segment that joins them. Through every interior point there pass infinitely many chords, and each is a different preparation of the same state.

```figura nome=palla
Three chords of the sphere that meet at the same interior point. In blue the arrow of the density matrix.
```

## The reduced density matrix {#parte}

Consider a composite system in the state $\ket{\Psi} = \sum_{jk} C_{jk}\ket{jk}$, and measure a quantity $A$ of the first system alone. The mean value is

$$\bra{\Psi}(A \otimes I)\ket{\Psi} = \text{Tr}(\rho_AA), \quad \rho_A = CC^\dagger.$$

The matrix $\rho_A$ has the three properties stated above, and is called the **reduced** density matrix. It is obtained from the overall matrix by dividing it into blocks and replacing every block with its trace, an operation called the **partial trace**.

```figura nome=traccia
On the left the density matrix of two qubits in the state with three equal amplitudes, on the right the reduced one of the first.
```

The proof of Schmidt’s theorem, in the preceding lesson, was founded precisely on $CC^\dagger$. Its eigenvalues are the squares $s_k^2$, and the same holds for the second system. Two parts of a pure state therefore have the same eigenvalues, and the part is pure only if the state is a product. In the opposite case, that of a pair with two equal coefficients, $\rho_A$ is half the identity: every measurement on a single qubit has a random outcome, although the state of the pair is perfectly known.

The program verifies the eigenvalues for the state with three equal amplitudes. Read in the starting basis the first qubit gives 0 with probability 2/3; in the basis of the eigenvectors of $\rho_A$ the probability rises to 0.873, the highest value that a measurement on that qubit alone can reach.

```esempio vista=results
// Reads a part of a composite system in the basis in which its density matrix is diagonal.

// The part that will be read.
qubit a;
// The part that will be ignored.
qubit b;
// The result of the reading.
bit c;
// Gives the first part the probabilities 2/3 and 1/3.
ry(2 * arccos(sqrt(2 / 3))) a;
// Begins a rotation of the second, which will depend on the value of the first.
ry(pi / 4) b;
// The first controlled gate inverts the second half of the rotation when the first part is 1.
cx a, b;
// Completes the rotation.
ry(pi / 4) b;
// Takes the second part back to 0 when the first is 1: the amplitudes of 00, 01 and 10 are equal.
cx a, b;
// Takes to the reading basis the eigenvectors of the reduced density matrix.
ry(-arctan(2)) a;
// Reads the first part.
c = measure a;
```
```uscita
0 0.8726779962
1 0.1273220038
```

A result on distant systems follows. Whatever operation is performed on the second system, measurements included, $\rho_A$ remains the same, as the second exercise proves, so that whoever has the first cannot notice what happens to the second, and entanglement transmits no messages.

One can also proceed in the opposite direction, since every density matrix is the reduction of a pure state of a larger system: it is enough to take $\ket{\Psi} = \sum_k \sqrt{\lambda_k}\,\ket{u_k}\ket{k}$, with its eigenvalues and eigenvectors. The two origins of the mixed state, ignorance and belonging to a whole, are therefore interchangeable in the description.

## Evolution and coherences {#evoluzione}

In an isolated system every state of the mixture evolves with the same operator, and the density matrix becomes $U\rho U^\dagger$. The eigenvalues remain unchanged: on the sphere the arrow rotates keeping its own length, and no gate can transform a mixed state into a pure one.

The length changes when the system interacts with what surrounds it. Let a qubit in the state $\alpha\ket{0} + \beta\ket{1}$ meet a second system, which passes into the state $\ket{e_0}$ or $\ket{e_1}$ according to the digit and which afterwards nobody observes. The overall state is $\alpha\ket{0}\ket{e_0} + \beta\ket{1}\ket{e_1}$, and the partial trace gives

$$\rho = \pmatrix{|\alpha|^2 & \alpha\beta^*\braket{e_1}{e_0} \\ \alpha^*\beta\braket{e_0}{e_1} & |\beta|^2}.$$

The probabilities are those of before, the coherences are multiplied by a factor of modulus at most 1. If the encounters follow one another with ever new systems the factors are multiplied, and the coherences decrease exponentially: with a factor of 0.99, after a thousand encounters four hundred-thousandths of them remain. This mechanism, called decoherence, will be examined in module 1 in an interferometer. The superposition is preserved in the correlations between the qubit and all the systems encountered, and to recover it one would have to act on each of them.

## Entropy {#entropia}

The quantity of uncertainty is measured by the entropy of the distribution of the eigenvalues,

$$S(\rho) = -\sum_k \lambda_k\log_2\lambda_k = -\text{Tr}(\rho\log_2\rho).$$

It is zero for pure states, and for a qubit it reaches at most 1 bit. Von Neumann derived it from a thermodynamic argument, while its meaning for communication was found in 1995 by Benjamin Schumacher, in an article that also introduced the word qubit: a long sequence of $N$ signals, produced according to $\rho$, can be recorded faithfully in about $NS(\rho)$ qubits, and in a smaller number this is impossible.

Applied to the reduced matrix, the entropy measures the entanglement of a pure state. For the state with three equal amplitudes it is 0.550 bits, for the pair with equal coefficients 1 bit, while the entropy of the whole is zero in both cases. The difference between the entropy of a composite system and that of one of its parts is in Shannon’s theory the uncertainty remaining about the other, and cannot be negative, whereas in these examples it equals $-0.550$ and $-1$. Nicolas Cerf and Christoph Adami drew attention to this sign in 1997, and in 2005 Michał Horodecki, Jonathan Oppenheim and Andreas Winter gave its interpretation: when it is positive it indicates how many qubits must be sent to complete the information of whoever already possesses a part, when it is negative how many can be transmitted later thanks to the entanglement that is left.

```esperimento nome=miscela
```

## The classical counterpart {#classico}

Diagonal density matrices are probability distributions, and the classical theory is the case in which all the matrices are diagonal in the same basis. To every notion there corresponds another.

| Distributions | Density matrices |
|---|---|
| non-negative probabilities, of sum 1 | non-negative eigenvalues, trace equal to 1 |
| marginal distribution | partial trace |
| stochastic matrix | $\rho \mapsto \sum_k M_k\rho M_k^\dagger$ |
| Shannon entropy | von Neumann entropy |
| the part is at most as uncertain as the whole | the part can be more uncertain than the whole |

The transformation of the third row is that of the general measurements of lesson 9 of Mechanics, summed over the results, and describes disturbances as well. The entire theory of quantum computing can be constructed with these objects, and Dorit Aharonov, Alexei Kitaev and Noam Nisan proved in 1998 that the circuits thus generalised have the same power as unitary ones: mixed states and irreversible operations are reproduced by adding qubits that are then ignored.

The result holds for initial qubits in a known state. In the same year Emanuel Knill and Raymond Laflamme studied a machine with a single qubit in a known state and all the others in the completely mixed state, which by themselves contain no information. In the presence of oracles it is less powerful than an ordinary quantum computer, and yet it estimates the trace of a unitary matrix of order $2^n$, divided by $2^n$, a task for which no efficient classical methods are known. The result answers in part the question, set out at the end of lesson 10 of Mechanics, of which resource is responsible for the quantum advantage: a state almost entirely disordered can still serve for computation, however small the entanglement present.

## Problem: Two preparations of the same state {#due_preparazioni}

An apparatus produces $\ket{0}$ with probability 3/4 and $\ket{1}$ with probability 1/4. Construct another, indistinguishable from it, that emits two states with the same frequency. Say whether there exists one that emits $\ket{0}$ with probability greater than 3/4.

```svolgimento
The density matrix is diagonal, with elements 3/4 and 1/4. Try the states $\ket{\phi_\pm} = \sqrt{3/4}\,\ket{0} \pm \sqrt{1/4}\,\ket{1}$. The mean of the two projectors is

$$\frac{1}{2}\left(\ket{\phi_+}\bra{\phi_+} + \ket{\phi_-}\bra{\phi_-}\right) = \pmatrix{3/4 & 0 \\ 0 & 1/4},$$

because the terms off the diagonal have opposite signs. It is (3) of the lesson with $V$ equal to the matrix of the H gate.

On the sphere the state is the point of the vertical axis at height $3/4 - 1/4 = 1/2$. The two new states are at the same height, on opposite sides, and the point is at the middle of the horizontal chord that joins them. The chords through that point are infinitely many, and all provide a preparation.

For the second question write $\rho = q\ket{0}\bra{0} + (1 - q)\rho'$, where $\rho'$ gathers the other states emitted. The element $\bra{0}\rho\ket{0} = 3/4$ must be equal to $q$ plus a non-negative quantity, and hence $q \leq 3/4$. The greatest value is reached only if $\rho' = \ket{1}\bra{1}$, that is with the starting apparatus. For every other state $\ket{\phi}$ the greatest weight is $1/\bra{\phi}\rho^{-1}\ket{\phi}$, which for $\ket{+}$ is $3/8$ and for $\ket{1}$ the smallest possible, 1/4.
```

## Problem: An impossible message {#messaggio}

Two persons each possess a part of a composite system. Prove that no operation carried out by the second modifies the density matrix of the first. Examine the case in which the second measures her qubit of a pair $(\ket{00} + \ket{11})/\sqrt{2}$ in one basis or in another.

```svolgimento
An operation of the second person is described by operators $I \otimes M_k$, with $\sum_k M_k^\dagger M_k = I$. If the outcomes are not communicated the overall matrix becomes $\rho' = \sum_k (I \otimes M_k)\,\rho\,(I \otimes M_k^\dagger)$. For every quantity $A$ of the first, moving a factor inside the trace,

$$\text{Tr}\left(\rho'(A \otimes I)\right) = \text{Tr}\left(\rho\,\sum_k (I \otimes M_k^\dagger)(A \otimes I)(I \otimes M_k)\right) = \text{Tr}\left(\rho\,(A \otimes I)\right).$$

In the second step one has used the fact that operators on distinct parts commute, so that the factors $M_k^\dagger M_k$ come together and give the identity. The mean values of all the quantities of the first person are unchanged, and with them $\rho_A$.

In the case of the pair, if the second measures in the ordinary basis the first is left with $\ket{0}$ or with $\ket{1}$, each with probability 1/2. If she measures in the basis of $\ket{+}$ and $\ket{-}$, the first is left with one of these two states, because the pair is written equally $(\ket{++} + \ket{--})/\sqrt{2}$. The two mixtures are different and have the same density matrix, half the identity: the choice of the second person determines which of the possible preparations is realised, and the first cannot detect it.

The correlation shows itself when the two persons compare the results, and to do so they must communicate by ordinary means. Every protocol of module 7 that employs entanglement, from superdense coding to teleportation, requires the sending of something that does not exceed the speed of light.
```

## Problem: The answer with fewest errors {#meno_errori}

A qubit has been prepared, with equal probability, in the state $\rho_0$ or in the state $\rho_1$. Find the greatest probability of guessing which by a single measurement, and express it by means of the distance between the two points in the sphere. Apply the result to $\ket{0}$ and $\ket{+}$, and to two spins oriented in opposite senses with the polarisation of $10^{-5}$ typical of nuclei at room temperature.

```svolgimento
The measurement is described by two non-negative operators $E_0$ and $E_1 = I - E_0$. The probability of answering correctly is

$$p = \frac{1}{2}\,\text{Tr}(\rho_0E_0) + \frac{1}{2}\,\text{Tr}(\rho_1E_1) = \frac{1}{2} + \frac{1}{2}\,\text{Tr}\left((\rho_0 - \rho_1)E_0\right).$$

The trace is greatest when $E_0$ is the projector on the eigenvectors of $\rho_0 - \rho_1$ with positive eigenvalue, and is then the sum of those eigenvalues. For a qubit (4) of the lesson gives $\rho_0 - \rho_1 = \frac{1}{2}(\mathbf{r}_0 - \mathbf{r}_1) \cdot \boldsymbol{\sigma}$, whose eigenvalues are $\pm\frac{1}{2}|\mathbf{r}_0 - \mathbf{r}_1|$. Hence

$$p = \frac{1}{2}\left(1 + \frac{|\mathbf{r}_0 - \mathbf{r}_1|}{2}\right).$$

The general result is due to Carl Helstrom. The best measurement is carried out along the direction that joins the two points.

For $\ket{0}$ and $\ket{+}$ the vectors are perpendicular, the distance is $\sqrt{2}$ and $p = 0.854$: the same value will appear in lesson 9 of Mechanics, expressed by means of the angle between the two state vectors, which is 45 degrees. For two states with the same density matrix the distance is zero, and the probability of identifying them does not exceed that of an answer given at random.

For nuclei $|\mathbf{r}| = 10^{-5}$, the points are $2 \cdot 10^{-5}$ apart and $p = 0.500005$. A single nucleus gives almost no information. A sample contains however an enormous number of them, and the deviation of the sum from that of a disordered system grows as their number, while the fluctuations grow as its root: with $10^{18}$ nuclei the first exceeds the second ten thousand times over, and the signal is easily observed.
```
