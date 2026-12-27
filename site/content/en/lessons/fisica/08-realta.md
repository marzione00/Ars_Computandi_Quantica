---
titolo: Completeness and reality
obiettivo: Reconstruct the path that led from the question of completeness to the theorems of Bell and of Kochen and Specker, with the hypotheses of each.
simbolo: legami
fonti: J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | A. Einstein, B. Podolsky, N. Rosen, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | N. Bohr, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | G. Hermann, Die naturphilosophischen Grundlagen der Quantenmechanik, 1935 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | J. S. Bell, On the Einstein Podolsky Rosen Paradox, 1964 | J. S. Bell, On the Problem of Hidden Variables in Quantum Mechanics, 1966 | S. Kochen, E. P. Specker, The Problem of Hidden Variables in Quantum Mechanics, 1967 | J. F. Clauser, M. A. Horne, A. Shimony, R. A. Holt, Proposed Experiment to Test Local Hidden-Variable Theories, 1969 | N. D. Mermin, Simple Unified Form for the Major No-Hidden-Variables Theorems, 1990 | B. Hensen et al., Loophole-free Bell Inequality Violation Using Electron Spins Separated by 1.3 Kilometres, 2015 | S. Bravyi, D. Gosset, R. König, Quantum Advantage with Shallow Circuits, 2018
---
The uncertainty relation limits what can be known of a system. It remained to be established whether the limit belonged to our knowledge or to the system itself, that is, whether a particle has properties that the theory leaves out. For thirty years the question was held to be philosophical, in the sense of extraneous to experiment. The lesson sets out how it was turned into a mathematical problem, and later into a measurement. Module 2 contains the derivation of the inequality and the related program; here the hypotheses are of interest, since on them depends what the experiments allow one to conclude.

## The argument of 1935 {#epr}

Albert Einstein, Boris Podolsky and Nathan Rosen examined two systems that have interacted and have separated. Consider the version proposed by David Bohm in 1951, equivalent to a pair of qubits in the state

$$\ket{\Phi} = \frac{\ket{00} + \ket{11}}{\sqrt{2}} = \frac{\ket{++} + \ket{--}}{\sqrt{2}}.$$

If Z is measured on the first qubit one can predict with certainty the outcome of Z on the second; if X is measured on the first, one can predict X on the second. The argument adds two premises. According to the **criterion of reality**, when the value of a quantity can be predicted with certainty without disturbing the system, an element of reality corresponds to that quantity. According to **locality**, a measurement carried out on the first system does not disturb the second, if the two are distant. It follows that both values, that of Z and that of X, belong to the second qubit; no quantum state assigns them together, and the description is therefore incomplete.

The logical structure of the argument is often misunderstood, because the authors are credited with the thesis that the theory is false, or that locality is violated, whereas they assume the correctness of the predictions and locality, and deduce incompleteness from them. From the same deduction, inverted, it follows that whoever maintains completeness must give up locality. Bohr replied the same year by contesting the meaning of the expression “without in any way disturbing”: the second system undergoes no mechanical disturbance, but the choice of the measurement on the first influences the conditions that define the possible types of prediction for the second. The reply is coherent with his doctrine of the phenomenon as a whole, and many readers, Bell included, have judged it obscure.

## Von Neumann’s theorem {#von_neumann}

Most physicists considered the question already closed, because in the treatise of 1932 von Neumann had proved that no assignment of definite values can reproduce the quantum averages. The proof is formally correct, but requires, by an unacceptable hypothesis, that the values respect the same linear relations as the averages, even for quantities that cannot be measured together. For a qubit the sum $X + Z$ has as possible values $\pm\sqrt{2}$, while $X$ and $Z$ are $\pm 1$: no sum of two values $\pm 1$ gives $\sqrt{2}$, and the hypothesis is violated even before probabilities are considered.

The philosopher and mathematician Grete Hermann identified the weak point in 1935, in a work that had little circulation. In 1952 Bohm published an explicit theory, a development of the one proposed by de Broglie in 1927, in which the particles have definite positions and the predictions coincide with the ordinary ones. There existed, then, an example of what was held to have been proved impossible, but it received little attention. Bell recounted that he had been led by that work to ask himself what properties a theory of this kind must have, and the answer took up two articles: one, on the impossibility proofs, written first and published in 1966; the other, on locality, which appeared in 1964.

A methodological caution follows from this: a proof establishes that certain premises lead to a conclusion, and its physical significance lies entirely in the premises.

## The square of Mermin and Peres {#contestualita}

One may ask for less than von Neumann did: that the values respect the relations between quantities that can be measured together. Simon Kochen and Ernst Specker proved in 1967 that this request too is impossible, using 117 directions in three-dimensional space. A much shorter version, due to Asher Peres and to David Mermin in 1990, uses nine observables of two qubits.

```figura nome=quadrato
The nine observables, the product of every row and of every column, and one of the 512 possible assignments of values.
```

The three observables of every row and of every column commute, and can thus be measured together. The product of the matrices of every row is the identity, and the same holds for the first two columns. In the third one has

$$XX \cdot ZZ \cdot YY = -I,$$

as is verified from the relation $XZ = -iY$, which appears twice. Suppose that every observable has a value $\pm 1$ independent of the others with which it is measured. The product of the nine values, computed row by row, is $+1$; computed column by column it is $-1$. The contradiction proves that the assignment does not exist, and does not depend on the state in which the system is.

The program measures the three observables of the third column, each on an auxiliary qubit, starting from the state $\ket{0}\ket{+}$. An outcome 0 indicates the value $+1$, an outcome 1 the value $-1$. Each is random, and in every execution the number of outcomes 1 is odd.

```esempio vista=results
// Measures the three observables of the third column of the square: XX, ZZ and YY.

// The two qubits on which the observables are defined.
qubit[2] q;
// Three auxiliary qubits, one for each observable.
qubit[3] a;
// The outcomes appear in the order XX, ZZ, YY.
bit[3] c;
// Prepares the second qubit in the state plus; the first remains 0.
h q[0];
// Takes the x axis of the two qubits to the z axis.
h q;
// Transfers the parity of the first qubit to the first auxiliary one.
cx q[1], a[2];
// Adds that of the second: the auxiliary qubit contains the value of XX.
cx q[0], a[2];
// Takes the two qubits back to the starting basis.
h q;
// Begins to compute the parity ZZ.
cx q[1], a[1];
// Completes the parity ZZ in the second auxiliary qubit.
cx q[0], a[1];
// Takes the y axis to the x axis.
sdg q;
// Takes the x axis to the z axis.
h q;
// Begins to compute the parity YY.
cx q[1], a[0];
// Completes the parity YY in the third auxiliary qubit.
cx q[0], a[0];
// Reads the three parities: the number of outcomes 1 is always odd.
c = measure a;
```
```uscita
001 1/4
010 1/4
100 1/4
111 1/4
```

The theorem does not exclude that the value of an observable may depend on the **context**, that is, on the other quantities measured with it. Bohm’s theory is contextual in this sense: the outcome of a measurement of spin also depends on the arrangement of the apparatus. Bell noted that the requirement of independence from context has no evident justification, given that measuring different quantities requires different apparatus, and that to make it obligatory a physical reason is needed, such as distance can provide.

## Bell’s hypotheses {#bell}

Consider two distant laboratories, in which the measurements $a$ and $b$ are chosen and the outcomes $A$ and $B$ are obtained. Let $\lambda$ be the set of all the past circumstances that can influence the outcomes, whatever their nature. The hypotheses are two. The first, **locality** in Bell’s form, asserts that, once $\lambda$ is fixed, the outcome in one laboratory is independent of the choice and of the outcome in the other:

$$P(A, B \mid a, b, \lambda) = P(A \mid a, \lambda)\, P(B \mid b, \lambda).$$

The second, the **independence of the choices**, asserts that $\lambda$ is not correlated with $a$ and $b$. From the two it follows that the combination $S$ of four means that module 2 will define, relating to two choices of $a$ and two of $b$, lies between $-2$ and $2$.

```figura nome=piani
The values of S for the sixteen ways of fixing the outcomes in advance, and the value of a Bell pair.
```

Determinism is absent from the list, since (3) admits random outcomes; the reasoning of the figure holds for them because every random strategy is a mixture of definite plans. The frequent opinion that the experiments force a choice between locality and *realism* is therefore imprecise. Those who defend it call realism the existence of pre-established values; others, following Bell, observe that in (3) those values are not assumed, and that in the argument of 1935 they were deduced from locality. The question whether there is a separate thesis on reality among the premises is still controversial, and whoever reads a statement of this type must ask which definition is implied in it.

## The experiments {#esperimenti}

In 1969 John Clauser, Michael Horne, Abner Shimony and Richard Holt gave the inequality a form suited to the laboratory. Stuart Freedman and Clauser reported a violation of it in 1972; Alain Aspect and his collaborators, in 1982, changed the directions of measurement during the flight of the photons. Two loopholes remained open: if some of the photons escape the detectors, the sample observed might not be representative, and if the stations are too close, a signal might connect them. In 2015 three groups closed both of them, each in a single experiment. That of Delft, with spins of electrons in two diamonds at a distance of 1.3 kilometres, obtained $S = 2.42 \pm 0.20$ over 245 trials. The Nobel prize for 2022 was awarded to Aspect, Clauser and Anton Zeilinger.

The data exclude the conjunction of the two hypotheses, and Duhem’s logic recalls that the choice between them is a further step. One may abandon locality in the form (3), while keeping the impossibility of transmitting signals, which the quantum predictions guarantee. One may suppose that the choices of the measurements are correlated with the state of the particles through a common past, a position called superdeterminism; its critics observe that a similar hypothesis, admitted in general, would make every experiment useless. One can deny, as Everett’s interpretation does, the implicit presupposition that every measurement has a single outcome.

In this connection Shimony has spoken of experimental metaphysics, an expression that is appropriate within a limit, since experiment narrows the set of the admissible conceptions of the world, and does not select one of them.

## The classical counterpart {#classico}

The impossibility of filling the square translates into a problem of satisfiability, in the sense of module 0. Write every value as $(-1)^{x}$, with $x$ a bit; the six conditions become six linear equations modulo 2 in nine unknowns, and their sum is $0 = 1$. The system is unsatisfiable, and Gaussian elimination ascertains it in polynomial time. Quantum mechanics offers a solution in a different sense: every equation, verified alone by a measurement, is satisfied, and no assignment satisfies them all. A system of equations can therefore be consistent in every part that can be measured and inconsistent when considered as a whole.

From these theorems computational advantages can also be derived. Two separated players, of whom a referee asks respectively a row and a column of the square, can always win if they share two Bell pairs, while with classical strategies the maximum probability is 8/9. Sergey Bravyi, David Gosset and Robert König used a similar idea in 2018 to prove that quantum circuits of constant depth solve a problem that no classical circuit of constant depth, with gates of a bounded number of inputs, can solve. The result is one of the rare quantum advantages proved without hypotheses of complexity, and descends from a question on the meaning of the theory.

## Question: Locality or realism {#localita_realismo}

A newspaper writes that Bell’s experiments have proved that reality does not exist until it is observed. Correct the statement.

```risposta
The experiments measured four means and found a combination greater than 2. One deduces that at least one of the hypotheses from which the limit follows is false: the factorisation of the probabilities, the independence of the choices, the uniqueness of the outcomes.

None of them coincides with the existence of a reality independent of observation. The theory of de Broglie and Bohm admits particles with definite positions at every instant, violates the first hypothesis and is compatible with all the data. The collapse theories and Everett’s too describe a world that exists independently of observers.

A correct formulation is that the results are incompatible with every theory in which the outcomes depend only on local circumstances and the choices of the measurements are independent of them. It is less striking than the newspaper’s, but it includes everything that has been proved.
```

## Question: Two gloves {#guanti}

A person finds in the suitcase a single glove, the right one, and knows at once that the left one has been left at home. Say why the correlation between the qubits of a Bell pair is different.

```risposta
For a single question the correlation is the same. If Z is always measured on both qubits, the outcomes are explained by supposing that the value was fixed at departure, as for the gloves.

The difference emerges when the possible questions are at least two on each side. The gloves have a plan that establishes the answer to every question, and the plans of four answers give for $S$ only the values 2 and −2. The measured means exceed 2, and no distribution of plans reproduces them.

The argument of 1935 led correctly to the conclusion that, if locality holds, the qubits must behave like gloves, a conclusion from which Bell drew verifiable consequences, which experiment has refuted.
```

## Question: The context {#contesto}

Explain why dependence on the context is easier to accept when the observables belong to the same laboratory.

```risposta
To measure XX together with XI and IX one apparatus is needed, to measure it together with ZZ and YY another. If the measurement is an interaction that contributes to producing the outcome, it is understandable that different apparatus may give rise to different outcomes. In that case only the idea that the apparatus records a property already possessed is abandoned.

When the two observables are in distant laboratories the context is established elsewhere. Dependence on the context then requires that the choice made in one place influence the outcome in the other, in conflict with locality. Bell’s theorem can be read in this way as a particular case, in which independence from the context is motivated by distance and subject to verification.
```
