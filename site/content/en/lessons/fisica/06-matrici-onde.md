---
titolo: Matrices and waves
obiettivo: Compare the two formulations of 1925 and 1926, their equivalence and the conceptions of physical theory that they express.
simbolo: matrice
fonti: W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen, 1925 | M. Born, P. Jordan, Zur Quantenmechanik, 1925 | P. A. M. Dirac, The Fundamental Equations of Quantum Mechanics, 1925 | W. Pauli, Über das Wasserstoffspektrum vom Standpunkt der neuen Quantenmechanik, 1926 | E. Schrödinger, Quantisierung als Eigenwertproblem, 1926 | E. Schrödinger, Über das Verhältnis der Heisenberg-Born-Jordanschen Quantenmechanik zu der meinen, 1926 | M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | W. Heisenberg, Der Teil und das Ganze, 1969 | F. A. Muller, The Equivalence Myth of Quantum Mechanics, 1997 | D. Gottesman, The Heisenberg Representation of Quantum Computers, 1998 | S. Perovic, Why Were Matrix Mechanics and Wave Mechanics Considered Equivalent?, 2008
---
In the space of six months, between the summer of 1925 and January 1926, the old quantum theory was replaced by two different theories. The first operated with tables of numbers, without providing any visual representation of the motion; the second described waves governed by a differential equation. Both provided the spectrum of hydrogen, and in the following spring their equivalence was asserted. The lesson examines their origin, the meaning of the equivalence and the disagreement on the purpose of a physical theory that it left unresolved.

## Heisenberg’s reinterpretation {#heisenberg}

The title of the article that Werner Heisenberg completed in July 1925 announces a reinterpretation, *Umdeutung*, of kinematical and mechanical relations. The author, twenty-three years old, declares in it that he wishes to found quantum mechanics only on relations between quantities that are observable in principle. The orbits of electrons had never been observed; the frequencies and the intensities of the emitted light had. Heisenberg kept the equations of motion and changed the meaning of the symbols that appear in them.

In classical mechanics the position of an electron on a periodic orbit is a sum of oscillations, each with a frequency that is a multiple of that of the orbit. In Bohr’s theory every frequency $\nu(n, m)$ is associated with two states, and Heisenberg replaced the position by the set of all the amplitudes $q(n, m)$, one for every pair. It was then necessary to establish what the square of the position was. The observed frequencies obey the combination rule, stated by Walther Ritz in 1908,

$$\nu(n, m) = \nu(n, k) + \nu(k, m),$$

and in order that the product oscillate with the correct frequencies it must have the form

$$(qp)(n, m) = \sum_k q(n, k)\, p(k, m).$$

Equation (2) entailed a consequence that Heisenberg noted with unease: the product of two quantities depends on the order. Max Born, to whom he entrusted the manuscript, recognised after a few days the rule by which matrices are multiplied, learnt as a student and almost unknown to the physicists of the time. With Pascual Jordan, in an article completed in September, he gave the quantum condition the form

$$qp - pq = \frac{ih}{2\pi}\, I,$$

where $I$ is the identity matrix. Paul Dirac arrived at it independently in Cambridge, noticing the similarity between the left-hand side and an expression of Hamilton’s mechanics, the Poisson bracket: the two theories have the same algebraic structure, and (3) prescribes how to pass from the one to the other.

```figura nome=ordine
The tables of position and momentum of an oscillator, limited to the first levels. The height is the diagonal element of qp − pq, in units of ih/2π.
```

The figure illustrates a property of (3) that closely concerns quantum computing. The sum of the diagonal elements of $AB$ is equal to that of $BA$ for every pair of finite matrices, so that the difference has zero sum, while that of the identity is positive. No pair of finite matrices therefore satisfies (3), and no set of qubits can contain a position and a momentum in the proper sense. Between the matrices of a qubit the dependence on the order takes the form $XZ = -ZX$. The program applies in order Z, X, Z and X when a control qubit is 1: if the gates commuted the overall effect would be null, and the negative sign is instead transferred to the control, where an H gate makes it measurable.

```esempio vista=interference
// Verifies with a single outcome that the gates X and Z do not commute.

// The control will collect the sign of the product.
qubit a;
// The qubit on which the two gates act starts from any state, here 0.
qubit q;
// The bit keeps the outcome of the control.
bit c;
// Puts the control in a superposition of 0 and 1.
h a;
// Applies Z to the second qubit, if the control is 1.
cz a, q;
// Applies X under the same condition.
cx a, q;
// Applies Z again.
cz a, q;
// Applies X again: the product of the four gates is the identity with its sign changed.
cx a, q;
// Turns the sign into a readable value.
h a;
// Reads the control: the outcome is always 1.
c = measure a;
```
```uscita
1 1
```

In January 1926 Wolfgang Pauli derived the spectrum of hydrogen from the matrix theory, with a calculation of great difficulty that gave the new mechanics its first important confirmation.

## Schrödinger’s equation {#schroedinger}

In the same month Erwin Schrödinger published the first of four communications on quantisation as an eigenvalue problem. He had taken de Broglie’s wave seriously, and he sought its equation by developing Hamilton’s analogy: as ray optics is an approximation of wave optics, valid when the wavelength is small, so ordinary mechanics would approximate a wave mechanics. The equation, in its time-dependent form, is

$$\frac{ih}{2\pi}\,\frac{\partial \psi}{\partial t} = H\psi,$$

where $H$ is the operator obtained from Hamilton’s energy. The discrete levels result from the boundary conditions, without any need to postulate them: a particle enclosed between two walls at a distance $L$ admits only the waves that vanish at the ends, and the corresponding energies are

$$E_n = \frac{n^2 h^2}{8 m L^2}.$$

```figura nome=scatola
The first three waves of a particle enclosed between two walls. The energy is expressed in proportion to that of the first.
```

The theory used tools familiar to every physicist and seemed to restore a continuous description in space and time. Schrödinger initially proposed that $|\psi|^2$ represents the density of the electric charge, spread out like a cloud. The interpretation proved untenable, both because a free wave spreads with time, while every electron is detected at a point, and because the wave of two particles is a single function of six coordinates, and for $n$ particles of $3n$, which cannot be decomposed into distinct waves in ordinary space. Schrödinger was aware of it, and later saw in this property the characteristic trait of the theory, to which he gave the name of entanglement.

## Born’s probability {#born}

In June 1926 Born applied Schrödinger’s equation to the collision of a particle with an atom. The scattered wave propagates in all directions, and the particle is found in only one. Born wrote that the amplitude determines the probability of each direction, and in a note added while correcting the proofs he specified that the probability is proportional to the square. The rule that in module 1 converts amplitudes into probabilities was thus stated for the first time in a footnote.

Born immediately pointed out its consequences. The theory makes it possible to calculate how probable an effect is after the collision, but does not determine what the state will be in the single case, and he therefore declared himself inclined to abandon determinism in the world of atoms, specifying that this was a philosophical question, for which physical arguments alone are not decisive. The position of probability thus differs from the one examined in the third lesson: it is calculated from a quantity, the amplitude, which follows a deterministic law and which admits interference, and no unknown variable is indicated as its origin.

## What equivalence means {#equivalenza}

In March 1926 Schrödinger presented a proof of the relation between the two theories. Given a complete family of waves $\psi_n$, to every operator there corresponds a matrix, whose elements are computed by integrals, and the product of the operators becomes the product of the matrices. Carl Eckart and Pauli reached similar conclusions. Textbooks usually state that from that moment the two formulations were recognised as the same theory.

The philosopher of physics Fred Muller maintained in 1997 that this is a myth. In 1926 the inverse construction, from matrices to waves, remained incomplete; the two theories moreover differed in content, since matrix mechanics described atoms in stationary states and lacked a state that evolves in time. The equivalence became a theorem when both were modified and placed in Hilbert space, a work that John von Neumann completed in 1932. Slobodan Perovic has replied that Schrödinger’s proof must be judged in relation to the purpose for which it was written, that is, to show the agreement of the two theories with the stationary states of Bohr’s model, and that within these limits it had succeeded.

The controversy depends on the meaning attributed to equivalence, since two theories that give the same predictions may be called equivalent, or a correspondence between their mathematical structures may be required, or it may be demanded that they describe the same reality. The two mechanics satisfied the requirements at different times, and for the third the discussion is still open.

## What a theory must do {#visualizzazione}

The founders were divided by a disagreement on the purpose of physics more than on the results. Schrödinger held that to understand a phenomenon meant to represent it in space and time, and wrote that he had been repelled by the transcendental algebra of his rivals and by the lack of intuitiveness, *Anschaulichkeit*. Heisenberg, in his turn, wrote to Pauli of his disgust for the physical part of the wave theory. For the former the discontinuity of the jumps was a defect to be eliminated, for the latter a fact to be accepted.

The criterion of observability, with which Heisenberg had justified his procedure, was put to the test in a conversation with Einstein. The meeting took place in Berlin in the spring of 1926, and we have only the account of it that Heisenberg published in 1969. Heisenberg invoked the example of relativity, constructed by eliminating absolute time because it was unobservable; Einstein is said to have replied that it is the theory that decides what can be observed. The track of an electron in a cloud chamber, for example, is a succession of droplets, and to regard it as a trajectory one already needs a theory. The argument touches a weak point of the criterion, since the notion of observable quantity depends on the laws that are admitted. Historians agree in holding that the principle had a function of guidance and of justification, and that by itself it would not have led to the new mechanics.

Heisenberg himself recalled having thought again of that sentence at the beginning of 1927, when he asked himself what the theory allowed one to observe of the position and of the velocity of an electron. The answer is the subject of the next lesson.

## The classical counterpart {#classico}

Ten years later a similar plurality of formulations arose in theoretical computer science. In 1936 the notion of computable function received, from Alonzo Church, from Turing and from Emil Post, definitions of very different appearance, whose equivalence was proved. Church operated on symbolic expressions that are rewritten, Turing on a machine that runs along a tape, and Kurt Gödel, dissatisfied with the earlier definitions, declared himself persuaded by Turing’s. The extensional equivalence, the identity of the computed functions, coexisted with a difference in explanatory force, as had happened between matrices and waves.

In quantum computation the choice of the description affects the cost of the simulation. In the Schrödinger picture a circuit transforms the state, and to simulate it $2^n$ amplitudes are updated, while in the Heisenberg picture the state remains fixed and the observables are transformed. Daniel Gottesman and Emanuel Knill showed in 1998 that, for circuits composed of H, S and CNOT gates with measurements in the computational basis, it is sufficient to follow $n$ products of Pauli matrices, each described by $2n + 1$ bits, and the simulation takes polynomial time. The two pictures predict the same outcomes for every circuit, and have enormously different costs for some. The entanglement produced by those circuits can be maximal, and the fact that they can be simulated proves that it does not, by itself, guarantee a computational advantage.

## Question: Only observable quantities {#osservabili}

Assess the principle according to which a theory must contain only observable quantities, in the light of the fact that the amplitude $\psi$ is not directly observable.

```risposta
Taken literally, the principle would exclude the formulation most used today. The amplitude is reconstructed from repeated measurements on copies prepared in the same way, up to a common phase factor, while no measurement on a single system makes it possible to obtain it. Heisenberg’s elements $q(n, m)$ too are observable only through the square of their modulus.

A weaker version is defensible: a theory should not contain differences that correspond to no observable difference, at least in principle. In this form the criterion recommends regarding as identical two states that differ by a global phase, and distrusting absolute time.

The argument attributed to Einstein adds that the list of observable quantities changes with the theory. The principle is therefore applicable as a criterion of revision, when a theory already exists, but it does not provide a rule for constructing one.
```

## Question: Two theories or one {#due_o_una}

A textbook states that in 1926 Schrödinger proved the identity of the two mechanics. Rewrite the statement in a historically defensible way.

```risposta
An acceptable formulation could be the following. In March 1926 Schrödinger showed how to associate with every operator of his own theory a matrix that satisfies the rules of Heisenberg, Born and Jordan, and concluded that the two methods provide the same stationary states. A single theory, of which matrices and waves are two representations, was constructed in the following years by Dirac, by Jordan and above all by von Neumann, who in 1932 gave its complete mathematical formulation.

The correct version is longer, and adds a piece of information absent from the other, namely that in order to prove the equivalence it was necessary to modify the initial theories, so that the identity between the two is the result of a later construction.
```

## Question: Formalisms and understanding {#comprensione}

Schrödinger maintained that a theory without images in space and time does not make phenomena understood. Discuss the statement with reference to the state of $n$ qubits.

```risposta
The state of one qubit admits an image, the Bloch sphere. For $n$ entangled qubits no collection of spheres is sufficient, and the state belongs to a space of $2^n$ dimensions that no one depicts. If visualisation were necessary, understanding would stop at one qubit.

The practice of algorithms shows that one can understand in another sense, that of being able to predict the behaviour of a system qualitatively before carrying out the calculation. Whoever knows Grover’s algorithm knows that too many iterations reduce the probability of success, and deduces it from a figure in the plane that represents a part of the space.

Schrödinger’s statement thus expresses a legitimate demand, linked to the means by which it was satisfied in classical physics. Partial images keep their usefulness, provided that one declares what they omit.
```
