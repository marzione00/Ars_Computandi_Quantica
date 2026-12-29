---
titolo: The postulates
obiettivo: Gather the hypotheses of the theory into six statements, distinguish the independent ones from those that can be deduced and assess what would happen if they were modified.
simbolo: misura
fonti: M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | P. A. M. Dirac, The Principles of Quantum Mechanics, 1930 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | M. A. Naimark, Spectral Functions of a Symmetric Operator, 1940 | G. Lüders, Über die Zustandsänderung durch den Meßprozeß, 1951 | A. M. Gleason, Measures on the Closed Subspaces of a Hilbert Space, 1957 | B. Misra, E. C. G. Sudarshan, The Zeno’s Paradox in Quantum Theory, 1977 | I. D. Ivanovic, How to Differentiate between Non-Orthogonal States, 1987 | W. M. Itano, D. J. Heinzen, J. J. Bollinger, D. J. Wineland, Quantum Zeno Effect, 1990 | D. S. Abrams, S. Lloyd, Nonlinear Quantum Mechanics Implies Polynomial-Time Solution for NP-Complete and #P Problems, 1998 | S. Aaronson, Is Quantum Mechanics an Island in Theoryspace?, 2004 | S. Aaronson, Quantum Computing, Postselection, and Probabilistic Polynomial-Time, 2005 | Haroche, Raimond, §2.1
---
The preceding lessons have introduced the hypotheses of the theory one at a time, when a problem required them. They were gathered into a system by Paul Dirac in 1930 and John von Neumann in 1932, the former with the intention of providing physicists with a unified formalism, the latter with that of giving it an impeccable mathematical form. The exposition that follows is the one customary today, which accepts a correction of 1951 and is limited to systems with a finite number of distinguishable states.

The historical part discussed what these statements mean and whether they describe reality or our knowledge. Here their structure is examined: which are independent, which follow from the others, and why an apparently modest modification would have extreme consequences, among which some that directly concern the theory of computation.

## The statements {#enunciati}

**1. States.** To a system there corresponds a complex vector space with inner product. A state is represented by a vector $\ket{\psi}$ of length 1, and two vectors that differ by a factor of modulus 1 represent the same state.

**2. Quantities.** To every measurable quantity there corresponds a Hermitian operator $A$, which by the spectral theorem is written

$$A = \sum_k a_kP_k, \quad P_jP_k = 0 \text{ if } j \neq k, \quad \sum_k P_k = I.$$

The numbers $a_k$ are the distinct eigenvalues, and $P_k$ is the projector onto the subspace of the eigenvectors relating to $a_k$.

**3. Results.** The measurement of $A$ provides one of the eigenvalues. The probability of $a_k$ is the square of the length of the projection,

$$p_k = \Vert P_k\psi\Vert^2 = \bra{\psi}P_k\ket{\psi}.$$

**4. State after the measurement.** If the result is $a_k$, the system is in the state

$$\ket{\psi_k} = \frac{P_k\ket{\psi}}{\sqrt{p_k}}.$$

**5. Evolution.** Between one measurement and the next the state of an isolated system is transformed according to a unitary operator, the solution of the equation $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$.

**6. Composite systems.** The space of the states of a system formed by two parts is the tensor product of their spaces, constructed in lesson 9 of Algebra.

The table compares each statement with its counterpart in classical mechanics.

| | Classical mechanics | Quantum mechanics |
|---|---|---|
| State | point of the phase space | vector of length 1 |
| Quantity | function of the state | Hermitian operator |
| Result of a measurement | value of the function, certain | eigenvalue, with a probability |
| State after the measurement | in principle unchanged | projected |
| Evolution | Hamilton’s equations, reversible | unitary, reversible |
| Two systems | pairs of states, the dimensions are added | tensor product, the dimensions are multiplied |

Statements 1, 2, 5 and 6 have an almost literal classical counterpart. The third and the fourth introduce chance and irreversibility, and both concern measurement.

## Lüders’ rule {#luders}

The fourth statement, in the form given, is due to Gerhart Lüders, and replaces the different one of von Neumann, which coincides with (3) when every eigenvalue has a single eigenvector. If the eigenvectors are more than one, von Neumann held that the apparatus chose a basis of the subspace and reduced the state to one of its elements. Lüders observed that in this way the measurement of a constant quantity, which provides no information, would nevertheless alter the state, and that the correct prescription consists in projecting onto the entire subspace.

```figura nome=sottospazio
The measurement of a quantity with two values in a space of dimension 3. One value corresponds to a plane, the other to the vertical line.
```

For computation the difference has practical consequences. Consider two qubits, each in the state $\ket{+}$, and ask only whether their values are equal or different. The quantity has two values, to each of which there corresponds a subspace of dimension 2. If it turns out that they are equal the state becomes $(\ket{00} + \ket{11})/\sqrt{2}$, still a superposition, and the answer does not say what the common value is.

The program carries out this measurement with the help of a third qubit, and then verifies with two H gates that the superposition has remained.

```esempio vista=results
// Measures whether two qubits are equal, without reading their values.

// The two qubits to be compared.
qubit[2] q;
// The qubit that will receive the answer.
qubit parita;
// The three bits keep the answer and the two final readings.
bit[3] c;
// Takes the two qubits to the state +.
h q;
// Copies the parity of the first into the answer.
cx q[1], parita;
// Adds to it that of the second.
cx q[0], parita;
// Reads the answer: 0 if the two values are equal.
c[2] = measure parita;
// Passes to the basis of the states + and −, in which the superposition is seen.
h q;
// Reads the first qubit.
c[1] = measure q[1];
// Reads the second.
c[0] = measure q[0];
```
```uscita
000 1/4
011 1/4
100 1/4
111 1/4
```

The two final readings always coincide. If the measurement had reduced the state to $\ket{00}$ or to $\ket{11}$, as in von Neumann’s version, they would be independent, and the possible results eight. Error correction, in module 7, measures quantities of this kind, and depends entirely on (3).

## The origin of Born’s rule {#gleason}

With a state and a projector many expressions can be constructed, and the choice of (2) seems at first sight a hypothesis independent of the others. Andrew Gleason proved in 1957 that the choice is almost forced, answering a question of the mathematician George Mackey.

Suppose that one knows only that the results of a measurement correspond to projectors orthogonal to one another, and that one seeks a rule that assigns to every projector $P$ a probability $f(P)$. Let two conditions be required: the probabilities of the results of a measurement must have sum 1, and the number assigned to $P$ must be the same in all the measurements in which $P$ appears.

**Gleason’s theorem.** If the dimension of the space is at least 3, every rule that satisfies the two conditions has the form $f(P) = \sum_j w_j\bra{\psi_j}P\ket{\psi_j}$, where the numbers $w_j$ are positive and have sum 1.

The sum with the weights $w_j$ describes an uncertain preparation, in which it is not known which of the states has been produced, and was studied in lesson 10 of Algebra. For a complete preparation (2) remains. The proof is long and is omitted; the real case of dimension 3 makes it possible to grasp its meaning. A projector onto a line corresponds to a direction, a complete measurement to a triple of perpendicular directions, and the condition on the sum is Pythagoras’ theorem: the squares of the projections of a vector of length 1 on three perpendicular axes always have sum 1. The theorem states that there is no other way of obtaining the same result for all the triples.

```figura nome=terna
A fixed vector and a rotating triple of perpendicular axes. The three bars are the squares of the projections.
```

In dimension 2 the statement is false, because every direction has a single perpendicular, every projector appears in a single complete measurement, and the second condition is empty of content: the probabilities can be fixed at will on a quarter of the circumference and completed elsewhere. The theorem therefore shows how much weight is carried by the hypothesis that a probability is independent of the other questions asked together with it, the same that in the historical part was called independence of the context.

## Repeated measurements and the quantum Zeno effect {#zenone}

A resonant pulse of constant amplitude transfers a two-level system from $\ket{0}$ to $\ket{1}$ in time $T$ in the absence of measurements. As derived in lesson 10, the probability of finding the system in $\ket{0}$ at time $t$ is $\cos^2(\pi t/2T)$.

Suppose we make $n$ equally spaced measurements, the last at time $T$. If all earlier outcomes were zero, the system starts the next interval in $\ket{0}$. The conditional probability of another zero is then $\cos^2(\pi/2n)$. Multiplying these conditional probabilities gives the probability of obtaining zero at every measurement,

$$P_n = \left(\cos^2\frac{\pi}{2n}\right)^n \approx 1 - \frac{\pi^2}{4n}.$$

This probability tends to one as $n$ increases. For short times the transition probability grows quadratically with time. Dividing a pulse of fixed duration into $n$ equal intervals thus reduces the transition probability per interval by a factor of order $n^2$, while the number of intervals grows only linearly.

```figura nome=zenone
The curves correspond to 1, 2, 4 and 16 measurements. At each time on the horizontal axis the ordinate gives the probability of obtaining zero at every earlier scheduled measurement and at a measurement made at that time.
```

Baidyanath Misra and George Sudarshan named this inhibition of transitions the **quantum Zeno effect** in 1977. In 1990 Wayne Itano and colleagues applied a radiofrequency pulse to beryllium ions, interspersing up to 64 light pulses to measure their state. The fraction of ions in the initial level at the end included those that had left it and returned. A comparison with this observation therefore requires summing the probabilities of several sequences of outcomes, as in the second problem.

## More general measurements {#generali}

Formula (1) obliges the number of the results not to exceed the dimension of the space. In the laboratory one meets measurements that have more of them, and the way of describing them requires no new postulates. One joins an auxiliary qubit to the system, applies a unitary transformation to both and measures the auxiliary one. For the system there result operators $M_k$, one for each result, with

$$p_k = \bra{\psi}M_k^\dagger M_k\ket{\psi}, \quad \sum_k M_k^\dagger M_k = I,$$

and final states proportional to $M_k\ket{\psi}$. Conversely, every family of operators that satisfies the second of (5) can be realised in this way, by a theorem that goes back to Mark Naimark, in 1940. The first exercise gives an application of it, in which three results on a single qubit allow a task that is impossible with two.

## The classical counterpart {#classico}

With the same statements, suitably modified, a probabilistic machine is described. The state is a distribution, that is, a vector with non-negative components of sum 1; the evolution is a stochastic matrix; the reading produces a value with the assigned probability, and the subsequent state is the conditional distribution; two machines are described by the product of the distributions. Of the six statements it is in substance the first that changes, since what is preserved is the sum of the components and not that of their squares.

Scott Aaronson asked in 2004 what would happen with other exponents. If one requires that the sum of the powers $p$ of the moduli be preserved, with $p$ different from 1 and from 2, the only linear transformations admitted permute the components and change their phase. The theory that results contains no interference, and the third exercise proves this in one case. Other modifications too would have consequences difficult to accept: Daniel Abrams and Seth Lloyd showed in 1998 that a non-linear evolution, however weak, would in almost all cases make it possible to solve NP-complete problems in polynomial time. Aaronson proved that the same would happen, for a still wider class, if (2) contained an exponent different from 2, or if the result of a measurement could be chosen instead of being entrusted to chance.

These results do not prove that the postulates are true, a task that belongs to experiment. They show that the class BQP, which module 4 will introduce, is linked to their exact form, and that whoever proposes to correct them must accept machines much more powerful than those which are today held possible.

## Problem: Distinguishing without errors {#senza_errori}

An apparatus produces, with equal frequency, one of two real states $\ket{\phi_0}$ and $\ket{\phi_1}$ that form an angle $\theta$. Seek a measurement that is never wrong, and that may however declare that it does not know. Compute its probability of success and compare it with that of an ordinary measurement.

```svolgimento
A certain answer ‘it is the first’ must have zero probability when the state is the second. The corresponding operator must therefore annihilate $\ket{\phi_1}$, and is a multiple of the projector onto the perpendicular direction $\ket{\phi_1^\perp}$. The same holds for the other answer. Set

$$E_0 = c\,\ket{\phi_1^\perp}\bra{\phi_1^\perp}, \quad E_1 = c\,\ket{\phi_0^\perp}\bra{\phi_0^\perp}, \quad E_? = I - E_0 - E_1,$$

where $E_k$ denotes the product $M_k^\dagger M_k$. The coefficient $c$ must be the greatest possible, with the condition that $E_?$ never give negative probabilities.

The two perpendicular vectors form with each other the same angle $\theta$. The sum of their projectors has eigenvalues $1 \pm \cos\theta$, relating to the two bisectors, as is verified by computing the length of the projections. The smallest eigenvalue of $E_?$ is $1 - c(1 + \cos\theta)$, and the greatest value of $c$ is $1/(1 + \cos\theta)$.

The probability of recognising $\ket{\phi_0}$ is $c\,|\braket{\phi_1^\perp}{\phi_0}|^2 = c\sin^2\theta$, that is

$$P = \frac{\sin^2\theta}{1 + \cos\theta} = 1 - \cos\theta = 1 - |\braket{\phi_0}{\phi_1}|.$$

It is the best value, found between 1987 and 1988 by Igor Ivanovic, Dennis Dieks and Asher Peres. For the states $\ket{0}$ and $\ket{+}$ it is $1 - 1/\sqrt{2}$, about 0.293.

With an ordinary measurement with two results, chosen in the basis of the eigenvectors of one of the two states at random, one obtains a certain answer with probability $\frac{1}{2}\sin^2\theta$, that is 0.25 in the same example. It is what happens in quantum cryptography, in module 7, when the receiver reads a digit in a basis chosen at random. The measurement that errs as little as possible, but that sometimes errs, guesses instead with probability $\frac{1}{2}(1 + \sin\theta)$, 0.854, according to the formula proved in an exercise of lesson 10 of Algebra. Which of the three measurements is preferable depends on the cost attributed to an error and on that attributed to the absence of an answer.
```

## Problem: Joint probability of the outcomes and final population {#sorvegliare}

Under the assumptions of (4), find the smallest number of measurements for which the probability of obtaining only zeros exceeds 0.99. Then calculate the probability of finding the system in $\ket{0}$ at time $T$ regardless of earlier outcomes.

```svolgimento
For large $n$ the first-order approximation $P_n \approx 1 - \pi^2/4n$ gives $\pi^2/4n < 0.01$, hence $n \geq 247$ for integer $n$. At $n = 247$ the exact expression gives 0.9901 to four decimal places. Evaluating (4) for successive integers starting at one shows that the probability first exceeds 0.99 between 245 and 246 measurements, rising from 0.989979 to 0.990020. The minimum is therefore 246, one fewer than the first-order estimate. For 64 measurements the probability of obtaining only zeros is about 0.9622.

To find the final population of $\ket{0}$, sum the probabilities of all sequences ending in zero, including those in which the system reached $\ket{1}$ and returned. In each interval the transition probability is $s = \sin^2(\pi/2n)$ from either state. Each step multiplies the population difference by $1 - 2s = \cos(\pi/n)$. Since the initial difference is one and the populations always sum to one, after $n$ measurements the population of the initial level is

$$p_0 = \frac{1}{2}\left(1 + \cos^n\frac{\pi}{n}\right).$$

For $n = 1$ the final population is zero and for $n = 2$ it is 1/2. For $n = 16$ it is about 0.8666, compared with 0.8569 for the sequence of zeros. Both probabilities approach one as $n$ increases. The difference comes from sequences with at least two transitions, one to leave the initial level and another to return to it.

Adding the probabilities assumes that the intermediate measurements have left physically distinguishable records in another system. Through the decoherence mechanism described in Algebra lesson 10, interference between different sequences disappears even if nobody reads those records.
```

## Problem: Preserving another sum {#altra_somma}

Prove that a linear and real transformation of the plane, which preserves the sum of the fourth powers of the components of every vector, can only exchange the components and change their signs.

```svolgimento
Let $(x, y)$ be transformed into $(ax + by, cx + dy)$. The condition is that for every $x$ and $y$

$$(ax + by)^4 + (cx + dy)^4 = x^4 + y^4.$$

The two sides are polynomials, and must have the same coefficients. That of $x^2y^2$ is zero on the right, and on the left it is $6(a^2b^2 + c^2d^2)$. A sum of squares is zero only if each term is, and hence $ab = 0$ and $cd = 0$: in every row of the matrix at least one element is zero.

The coefficients of $x^4$ and of $y^4$ give $a^4 + c^4 = 1$ and $b^4 + d^4 = 1$. If $a \neq 0$ one has $b = 0$, then $d = \pm 1$, hence $c = 0$ and $a = \pm 1$. If $a = 0$ one has $c = \pm 1$, hence $d = 0$ and $b = \pm 1$. In the first case the components change at most in sign, in the second they are exchanged.

None of these transformations creates a superposition from a state of the basis. With the sum of the squares the coefficient of $xy$ is $2(ab + cd)$, which can vanish by compensation between the two rows, and it is this circumstance that makes rotations possible. With the sum of the absolute values the compensation is again missing; if one is limited to non-negative components, however, stochastic matrices preserve it, and one has the theory of probability. The two theories with a rich dynamics thus correspond to the two exponents 1 and 2.
```
