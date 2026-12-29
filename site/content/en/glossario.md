## Turing machine {#macchina-di-turing}
rinvii: 0/01-decisione#macchina | 0/02-automi#gerarchia | 4/01-oracoli#fisica
vedi: arresto | church-turing | automa

A Turing machine has a tape divided into cells, a head that reads and writes one symbol at a time, and a finite set of internal states. In Alan Turing’s 1936 model, the current state and the symbol read determine which symbol to write, how to move the head and which state to enter. A universal machine takes the description of another machine and its input on the tape and carries out its instructions.

```figura nome=macchina momento=3
In state A the head moves to the right past the digits of 1011. In state B it moves back to propagate the carry. The machine halts in state F with 1100 on the tape.
```

## Halting problem {#arresto}
rinvii: 0/01-decisione#arresto
vedi: macchina-di-turing | riduzione

The halting problem asks whether a given machine will stop on a specified input. A decision procedure that worked in every case would allow us to construct a machine D that takes a description of a machine M and halts exactly when M runs forever on its own description. Applying D to its own description leads to a contradiction, so the halting problem is undecidable.

```figura nome=diagonale momento=4
The diagonal records how each machine behaves on its own description. Reversing every entry along it gives a row that differs from every original row in at least one place.
```

## Church–Turing thesis {#church-turing}
rinvii: 0/01-decisione#tesi | 4/01-oracoli#fisica | 8/04-conclusione#tesi
vedi: macchina-di-turing | bqp

The Church–Turing thesis states that every function computable by an effective procedure can be computed by a Turing machine. The equivalence of Church’s and Turing’s formal models follows from their definitions. The thesis relates these models to the intuitive notion of an effective procedure. Its extended version also requires that a probabilistic Turing machine be able to simulate every physically realisable computation with at most polynomial overhead in running time.

```figura nome=storia momento=4
Church and Turing formulated their accounts of computability in 1936. In 1985 Deutsch described a universal quantum computer.
```

## Formal language {#linguaggio}
rinvii: 0/02-automi#linguaggi | 0/02-automi#gerarchia
vedi: automa | macchina-di-turing

A formal language is a set of finite words over a given alphabet. For example, the binary words with an odd number of ones form a language. Once the inputs of a decision problem have been encoded, the words for which the answer is yes constitute its language. Deciding the problem amounts to determining membership in that language for every input word.

```figura nome=linguaggi momento=3
A nondeterministic pushdown automaton recognises context-free languages. Its stack lets it keep track of unmatched opening brackets when checking whether brackets are balanced.
```

## Finite automaton {#automa}
rinvii: 0/02-automi#automi
vedi: linguaggio | macchina-di-turing

A finite automaton reads a word one symbol at a time. Its current state, one of finitely many possibilities, holds all the information available about the symbols already read. In a deterministic automaton the state and the next symbol uniquely determine the new state. The automaton accepts the word if it ends in a designated accepting state. Finite automata recognise precisely the regular languages.

```figura nome=automa momento=4
The three states represent the possible remainders on division by 3. After reading the binary prefix 100, which represents 4, the automaton is in state 1.
```

## Nondeterministic, probabilistic, quantum machine {#nondeterminismo}
rinvii: 0/02-automi#nondeterminismo | 0/04-complessita#caso
vedi: bpp | interferenza | p-np

A nondeterministic machine accepts an input if at least one computation path leads to acceptance. A probabilistic machine adds the probabilities of all accepting paths. In a quantum computation the complex amplitudes of indistinguishable paths leading to the same basis state are added before the squared magnitude is taken. Adding the resulting probabilities over all favourable outcomes gives the probability of acceptance.

```figura nome=percorsi momento=3
Two of the four paths lead to outcome 1 with opposite amplitudes. Their contributions cancel, so the measurement gives 0 with certainty.
```

## Reduction {#riduzione}
rinvii: 0/01-decisione#arresto | 0/04-complessita#np | 5/04-rsa#fattori
vedi: arresto | p-np | shor

A many-one reduction from decision problem A to decision problem B maps every input of A to an input of B with the same answer. If this map is computable, a decision procedure for B yields one for A. An undecidable problem A can thus be used to establish the undecidability of B. In complexity theory the resources used by the reduction are also bounded.

```figura nome=riduzione momento=2
The translator takes an instance of A and produces an instance of B. The answer supplied by the solver for B also answers the original question.
```

## Boolean circuit {#circuito-booleano}
rinvii: 0/03-circuiti#porte
vedi: circuito | universale

A Boolean circuit is an acyclic network of gates, each of which computes a function of its input bits. NAND gates alone suffice to implement any Boolean function of a fixed number of variables. Since a circuit has a fixed input length, a family of circuits is needed to handle arbitrary lengths. Uniformity requires one algorithm to generate the circuit descriptions from the input length within specified resource bounds.

```figura nome=sommatore momento=4
When both inputs of the half adder are 1, XOR gives a units digit of 0 and AND gives a carry of 1. The binary sum is 10.
```

## Landauer’s principle {#landauer}
rinvii: 0/03-circuiti#landauer
vedi: reversibile | entropia

Landauer’s principle, formulated in 1961, states that resetting a bit whose two initial values are equally likely releases at least $kT\ln 2$ of heat to the environment on average. Here $k$ is Boltzmann’s constant and $T$ is the absolute temperature of the environment. Erasure maps the two possible initial values to a single logical value, reducing the entropy of the memory. The entropy of the environment must increase by at least the same amount.

```figura nome=cancellazione momento=3
The half of the container occupied by the particle represents the bit. Isothermal compression confines it to the left half regardless of its initial position.
```

## Reversible computation {#reversibile}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#forma
vedi: landauer | toffoli | ausiliario

A computation is reversible if each configuration uniquely determines its predecessor. In 1973 Charles Bennett showed how to make a classical computation reversible by retaining intermediate results, copying the final result and running the computation backwards. Each unitary gate of a quantum circuit has an inverse. Provided the necessary inputs remain available, the gates that produced an auxiliary value can be undone in reverse order to restore the work register.

```circuito
// Both Toffoli gates have the same controls and target.

// The first control starts at zero.
qubit a;
// The second control also starts at zero.
qubit b;
// The target holds the intermediate result.
qubit r;
// The first Toffoli flips r when a and b are both one.
ccx a, b, r;
// The second restores the original value of r.
ccx a, b, r;
---
With both controls at zero the Toffoli gates leave the target unchanged. To see the target flip and return, apply X to each control after the qubit declarations and step through the circuit in the laboratory.
```

## Cost of an algorithm {#costo}
rinvii: 0/04-complessita#tempo
vedi: p-np | vantaggio

The cost of an algorithm depends on the computational model and the resource being measured. Worst-case running time counts the largest number of elementary operations over all inputs of length $n$. A cost of $O(g(n))$ means that beyond some input length the cost is bounded above by a constant multiple of the corresponding value of g. The same notation can describe memory requirements.

```figura nome=crescita momento=4
At input length eight, the linear, quadratic and exponential curves shown give 8, 64 and 256 operations respectively.
```

## P and NP {#p-np}
rinvii: 0/04-complessita#np | 4/01-oracoli#calcolabilita
vedi: costo | bqp | riduzione

P consists of decision problems that a deterministic machine can solve in polynomial time. A problem is in NP if each yes instance has a certificate of polynomial length verifiable in polynomial time and no certificate passes verification on a no instance. Every problem in P belongs to NP, since the verifier can compute the answer directly. Whether the classes coincide remains open. A problem in NP is NP-complete if every problem in NP reduces to it in polynomial time.

```figura nome=classi momento=3
Each class in the sequence P, NP, PSPACE, EXP is contained in the next. The widths of the levels do not imply strict inclusion.
```

## The class BPP {#bpp}
rinvii: 0/04-complessita#caso | 4/01-oracoli#calcolabilita
vedi: nondeterminismo | bqp

A decision problem belongs to BPP if a probabilistic machine solves it in polynomial time with error probability at most 1/3 on each input. For a fixed input, the probability refers to the machine’s random choices. Taking a majority vote over an odd number of independent runs gives an error bound that decreases exponentially with the number of runs. Any fixed error threshold strictly between zero and 1/2 thus defines the same class.

```figura nome=maggioranza momento=3
If each run has error probability 1/3, a majority of 41 independent runs is wrong when at least 21 answers are wrong. This happens with probability about 1.4%.
```

## Shannon entropy {#entropia}
rinvii: 0/05-informazione#entropia
vedi: canale | misto

For a source emitting symbol x with probability p(x), the Shannon entropy $H = -\sum_x p(x)\log_2 p(x)$ gives the average information in bits per emission. For a fixed alphabet it is greatest when all symbols are equally likely and zero when one symbol is certain. For a memoryless source, lossless coding of increasingly long blocks can bring the mean number of bits per symbol arbitrarily close to the entropy.

```figura nome=entropia momento=3
A fair coin yields one bit per toss. When the probability of heads rises to 0.9, the entropy falls to about 0.469 bits per toss.
```

## Channel and capacity {#canale}
rinvii: 0/05-informazione#canale
vedi: entropia | correzione

A discrete memoryless channel specifies the probability of each output symbol given the transmitted symbol. Its capacity in bits per channel use is the maximum mutual information between input and output over all input distributions. Shannon’s channel coding theorem guarantees that at any rate below capacity sufficiently long block codes can reduce error probability below any prescribed positive threshold.

```figura nome=canale momento=4
The encoder transmits 111 for the bit 1. On receiving 101 the decoder takes a majority vote and recovers the transmitted bit.
```

## One-time pad {#cifrario}
rinvii: 0/05-informazione#segreto | 7/01-bb84#protocollo
vedi: simmetrica | bb84

The one-time pad adds a secret key to a message bit by bit modulo two. If the key is as long as the message, chosen uniformly and independently of it, and used only once, every message of that length gives the same distribution of ciphertexts. Observing the ciphertext therefore leaves the prior probabilities of the messages unchanged. This property is called perfect secrecy.

```figura nome=cifrario momento=4
The three rows show the message, key and ciphertext. The bottom bit is 1 wherever the two bits above it differ.
```

## One-way function {#unidirezionale}
rinvii: 0/05-informazione#computazionale | 8/01-minaccia#famiglie
vedi: pubblica | rsa | shor

A one-way function is computable in polynomial time, yet given the value it takes on a uniformly random input, every probabilistic polynomial-time algorithm has negligible probability of finding an input with that value. A probability is negligible if, for every fixed positive polynomial, it stays below the reciprocal of that polynomial beyond some input length. The existence of such functions is an assumption of computational cryptography.

```figura nome=potenze momento=3
Each exponent is paired with the remainder of the corresponding power of 3 on division by 17. The table illustrates the evaluation of a function on a finite set.
```

## Phase space {#spazio-fasi}
rinvii: fisica/01-stato#fasi | meccanica/01-stato#piano
vedi: caos | meccanica-statistica

In Hamiltonian mechanics, a point in phase space specifies the state of a classical system by its generalised coordinates $q$ and conjugate momenta $p$. For $N$ unconstrained particles moving in three dimensions, three position coordinates and three momentum components per particle give a total of $6N$ dimensions. Hamilton’s equations determine how the point moves and preserve the volume of any region carried along by the flow.

```figura nome=pendolo momento=2
The pendulum’s angle and conjugate momentum return to their initial values after each complete oscillation, tracing a closed curve in phase space.
```

## Determinism and chaos {#caos}
rinvii: fisica/01-stato#previsione | fisica/01-stato#determinismo
vedi: spazio-fasi | meccanica-statistica

A dynamical system is deterministic if its equations and initial state uniquely determine its evolution. How far ahead we can predict its behaviour also depends on the accuracy of the initial data. In a chaotic regime small initial differences can grow exponentially while the trajectories remain close. At a constant exponential growth rate, each halving of the initial uncertainty extends the prediction time by the same amount for a fixed tolerance.

```figura nome=previsione momento=3
Doubling a number and keeping its fractional part removes the first binary digit after the point. After eight steps, two of the original ten matching digits remain.
```

## Field {#campo}
rinvii: fisica/02-campo#campo | fisica/02-campo#gradi
vedi: interferenza | spazio-fasi

A field assigns one or more physical quantities to each point in space at a given time. The electric and magnetic fields are vectors whose evolution is governed by Maxwell’s equations. Specifying two polarisation components per wave requires $2n$ amplitudes for $n$ distinct classical waves. A general pure state requires $2^n$ amplitudes in the computational basis of $n$ qubits, one for each configuration of the whole register.

```figura nome=campo momento=2
In the plane wave shown, the electric and magnetic fields are perpendicular to each other and to the direction of propagation.
```

## Statistical mechanics {#meccanica-statistica}
rinvii: fisica/03-probabilita#distribuzione | fisica/03-probabilita#obiezioni | fisica/03-probabilita#ignoranza
vedi: entropia | landauer | corpo-nero

Statistical mechanics relates macroscopic properties to the probability distribution over microscopic states. In a classical gas many configurations of molecular positions and momenta can give the same pressure and temperature. For a macrostate with $W$ equally likely microstates, the Boltzmann entropy is $S = k \ln W$, where k is Boltzmann’s constant. At equilibrium the most probable macroscopic values are those compatible with the largest number of accessible microstates.

```figura nome=meta momento=2
For a hundred molecules the bar at 50% groups the cases with 45 to 54 molecules on the left. Its height gives their combined probability.
```

## Black body {#corpo-nero}
rinvii: fisica/04-corpo-nero#universale | fisica/04-corpo-nero#ottobre
vedi: quanto | meccanica-statistica

A black body absorbs all incident radiation. In thermal equilibrium its emission spectrum depends only on temperature. A small hole in a cavity at a uniform temperature approximates a black body. In October 1900 Max Planck proposed a formula for the spectral energy density that agreed with measurements even at low frequencies. In his statistical derivation that December he used the constant $h$ to relate the size of the energy elements to oscillator frequency.

```figura nome=spettro momento=3
Planck’s curve approaches the equipartition prediction at low frequencies and Wien’s law at high frequencies. Only the equipartition curve grows without bound.
```

## Quantum of energy {#quanto}
rinvii: fisica/04-corpo-nero#dicembre | fisica/05-quanti#luce | fisica/05-quanti#fotoelettrico
vedi: corpo-nero | modello-bohr

In Planck’s 1900 counting argument, the energy element $h\nu$ is proportional to the oscillator frequency $\nu$ through Planck’s constant $h$. In 1905 Einstein attributed this energy to each quantum of light. For a metal with work function W, he predicted that above the photoelectric threshold the maximum kinetic energy of the emitted electrons would be $h\nu - W$. The quantum of light, now called a photon, has momentum of magnitude $h\nu/c$ in vacuum, where c is the speed of light.

```figura nome=fotoelettrico momento=3
The lines for sodium and zinc share a slope equal to Planck’s constant. Their intercepts on the frequency axis give the respective emission thresholds.
```

## Bohr’s atomic model {#modello-bohr}
rinvii: fisica/05-quanti#bohr
vedi: quanto | corrispondenza

In Niels Bohr’s 1913 atomic model, an electron can occupy certain orbits without radiating energy. During a transition from a stationary state of higher energy to one of lower energy, the frequency of the emitted light satisfies $h\nu = E_m - E_n$, where h is Planck’s constant and the terms on the right are the initial and final energies. Hydrogen’s energy levels are proportional to $-1/n^2$ for positive integers n. Transitions ending at the second level reproduce the Balmer series.

```figura nome=atomo momento=2
The transition from the third to the second level of hydrogen produces the red line of the Balmer series at about 656 nanometres.
```

## Correspondence principle {#corrispondenza}
rinvii: fisica/05-quanti#programma | fisica/10-ritorno#limite | fisica/10-ritorno#rivoluzione
vedi: modello-bohr | decoerenza

Bohr’s correspondence principle relates allowed transitions between stationary atomic states to harmonic components of the electron’s classical motion. At large quantum numbers the frequency of radiation emitted in a transition between nearby levels approaches that of the corresponding harmonic. More broadly, correspondence concerns the conditions under which quantum predictions agree with those of classical mechanics within the resolution of a measurement.

```figura nome=limite momento=3
The position density of the oscillator at the fortieth level still oscillates rapidly. Averaging over intervals that span several oscillations brings it close to the classical position density.
```

## Complementarity {#complementarita}
rinvii: fisica/07-indeterminazione#complementarita | fisica/07-indeterminazione#fenditure
vedi: indeterminazione | fenditure | bb84

In 1927 Niels Bohr used complementarity to describe the relation between accounts of the same system that require incompatible experimental arrangements. In a two-path interferometer, fringe visibility $V$ measures the contrast between intensity maxima and minima. Path distinguishability $D$ quantifies how well the paths can be told apart. The inequality $D^2 + V^2 \leq 1$ limits the visibility when the two paths leave distinguishable records in another system, even if nobody reads them.

```figura nome=dualita momento=2
Here the distinguishability is about 0.59 and the visibility about 0.81. Their squares add up to one within rounding error.
```

## Contextuality {#contestualita}
rinvii: fisica/08-realta#contestualita
vedi: variabili-nascoste | osservabile | pauli

A context is a set of jointly measurable observables. A noncontextual assignment gives each observable the same value wherever it occurs, respecting the functional relations within each context. The Kochen–Specker theorem rules out such an assignment to all observables of a Hilbert space of dimension at least three. In the Mermin–Peres square, multiplying the nine values by rows would have to yield $+1$ and multiplying by columns would have to yield $-1$, with exactly the same factors.

```figura nome=quadrato momento=4
Each cell belongs to two contexts, its row and its column. The assignment shown satisfies all three row constraints and the first two column constraints but violates the last one.
```

## Hidden variables {#variabili-nascoste}
rinvii: fisica/08-realta#epr | fisica/08-realta#von_neumann | fisica/08-realta#bell
vedi: disuguaglianza | contestualita | onda-pilota

A hidden-variable model supplements the quantum state with quantities on which the outcomes of measurements or their probabilities depend. In a Bell experiment with two settings per observer, the CHSH quantity $S$ adds three correlations between outcomes and subtracts the fourth. Its absolute value cannot exceed 2 if the model satisfies Bell locality and the hidden variables are statistically independent of the measurement settings. A violation excludes models satisfying both assumptions.

```figura nome=piani momento=3
Each of the sixteen deterministic local response plans gives 2 or −2. No weighted average of them reaches the value of about 2.83 attainable with a Bell pair and suitable measurement directions.
```

## Measurement problem {#problema-misura}
rinvii: fisica/09-interpretazioni#misura | fisica/09-interpretazioni#schema
vedi: misura | decoerenza | molti-mondi | onda-pilota | collasso

If an instrument distinguishes two states, linear evolution maps their superposition to a superposition of states with different instrument readings. The measurement problem is to reconcile this prediction with the observation of a single outcome if the state vector describes the system and instrument completely. Decoherence makes interference between macroscopically distinct readings negligible for observations on the instrument. The occurrence of a particular reading in an individual trial still calls for an explanation.

```figura nome=trilemma momento=1
The three blocks represent the assumptions underlying the measurement problem. Each subsequent step dims the block corresponding to the assumption modified by the theory under consideration.
```

## De Broglie–Bohm theory {#onda-pilota}
rinvii: fisica/09-interpretazioni#bohm
vedi: variabili-nascoste | problema-misura | fenditure

In the pilot-wave theory proposed by Louis de Broglie in 1927 and developed by David Bohm in 1952, a description of a particle system includes the wave function and the actual particle positions. The guiding equation determines velocities from the wave function and the instantaneous configuration. For an entangled state, one particle’s velocity can depend on the position of a distant particle. In quantum equilibrium, positions follow the squared magnitude of the wave function and the theory reproduces the Born probabilities.

```figura nome=guida momento=2
Each trajectory passes through one slit while the guiding wave passes through both. The trajectories cluster along the bright fringes.
```

## Everett’s interpretation {#molti-mondi}
rinvii: fisica/09-interpretazioni#everett
vedi: problema-misura | decoerenza

In Hugh Everett’s 1957 relative-state formulation, the Schrödinger equation also describes interactions between the measured system, the apparatus and the observer. Each reading corresponds to a term of the resulting superposition in which the observer has recorded that particular outcome. In many-worlds interpretations, decoherence accounts for the negligible interference between these terms on macroscopic scales. The probabilistic meaning of the branch weights remains a subject of debate.

```figura nome=rami momento=3
For two independent measurements with weights 0.36 and 0.64, each sequence has a weight equal to the product of the corresponding factors. The two sequences with different outcomes each carry about 23%.
```

## State reduction {#collasso}
rinvii: fisica/09-interpretazioni#collasso | fisica/09-interpretazioni#wigner
vedi: problema-misura | misura | born

For an ideal projective measurement, state reduction projects the state vector onto the subspace associated with the observed outcome and normalises the result. This rule specifies the state used to predict subsequent measurements. Spontaneous collapse theories attribute localisation to a physical process that can occur even without a measurement. In the 1986 model of Ghirardi, Rimini and Weber, localisation is rare for a single particle and frequent for a macroscopic body.

```figura nome=trilemma momento=3
Random localisations interrupt Schrödinger evolution in spontaneous collapse models. The assumption modified here is that linear evolution applies universally.
```

## Complex number {#numero-complesso}
rinvii: algebra/01-complessi#definizione | algebra/01-complessi#piano | algebra/01-complessi#esponenziale
vedi: fase | ampiezza

A complex number has the form $a + ib$, where $a$ and $b$ are real numbers and the imaginary unit satisfies $i^2 = -1$. In the complex plane the two coordinates locate the tip of a vector drawn from the origin. Its length is the modulus and, for a nonzero number, its angle from the positive real axis determines the phase up to whole turns. Since phases add under multiplication, multiplication by $e^{i\varphi}$ rotates the vector without changing its length.

```figura nome=giro momento=2
The phase of the first factor gives the angle through which the second vector turns. The product makes an angle of 105° with the positive real axis.
```

## Vector space {#spazio-vettoriale}
rinvii: algebra/02-spazi-basi#definizione | algebra/02-spazi-basi#dimensione | algebra/06-funzioni#lista
vedi: base | sovrapposizione | hilbert

A vector space consists of vectors that can be added together and multiplied by scalars from a specified field, such as the complex numbers. The vectors form an abelian group under addition. Scalar multiplication respects products and the unit of the field and distributes over both additions. A basis represents every vector uniquely as a finite linear combination of its elements. The size of a basis is the dimension. In quantum mechanics unit vectors represent pure states up to an overall phase.

```figura nome=dimensione momento=2
The two independent vectors span a plane. The vector shown is the sum of 0.8 times the first vector and 0.7 times the second.
```

## The Gram–Schmidt procedure {#gram-schmidt}
rinvii: algebra/03-proiezioni#ortonormali | algebra/03-proiezioni#proiezione
vedi: base | prodotto-scalare

The Gram–Schmidt procedure constructs an orthonormal basis for the span of a finite linearly independent family. First divide the initial vector by its norm. From each subsequent vector subtract its projection onto the span of the preceding vectors. Linear independence ensures that the residual has nonzero norm and can therefore be normalised. When that norm is very small, rounding errors may impair orthogonality.

```figura nome=ortogonali momento=4
Subtracting the projection of the second vector onto the first direction leaves a vector perpendicular to the first. The last step scales it to unit length.
```

## Determinant {#determinante}
rinvii: algebra/05-applicazioni#determinante | algebra/07-autovalori#caratteristica
vedi: autovettore | unitario

For a real square matrix the determinant gives the scale factor for oriented volume under the associated linear map. Its absolute value is the ratio of the volume of the image of a nondegenerate parallelepiped to the original volume. Its sign records whether orientation is preserved or reversed. A real or complex square matrix has zero determinant exactly when it is singular. The eigenvalues of $A$ are therefore the solutions of $\det(A - \lambda I) = 0$.

```figura nome=determinante momento=1
The columns of the matrix give the sides of the parallelogram that is the image of the unit square. Swapping them preserves its area of 1.5 and reverses the sign of the determinant.
```

## Commutator {#commutatore}
rinvii: algebra/05-applicazioni#commutatore | algebra/05-applicazioni#limite | algebra/08-esponenziale#prodotti
vedi: indeterminazione | pauli | hamiltoniana

The commutator $[A, B] = AB - BA$ is the difference between the two orders of composition of A and B. In finite dimensions two Hermitian operators have a common orthonormal eigenbasis exactly when their commutator vanishes. On a suitable common domain, position and momentum along the same axis have commutator $i\hbar$ times the identity. No finite matrices satisfy that relation because the trace of a commutator vanishes whereas the trace of the right-hand side would be nonzero.

```figura nome=specchi momento=2
The reflection axes form an angle of 22.5°. The two orders of reflection produce rotations of 45° in opposite directions.
```

## Hilbert space {#hilbert}
rinvii: algebra/06-funzioni#convergenza | algebra/06-funzioni#lista
vedi: spazio-vettoriale | prodotto-scalare | delta

A Hilbert space is a vector space with an inner product, complete in the norm induced by that product. Completeness means that every Cauchy sequence converges in norm to an element of the space. In such a sequence, all terms beyond a suitable index lie within any prescribed positive distance of each other. A particle on a line is described using square-integrable complex functions, identifying functions equal almost everywhere. Normalised wave functions have norm one.

```figura nome=gradini momento=2
The area of each bar gives the probability of finding the particle in that interval. Dividing by the interval width gives the bar height, an approximation to the probability density.
```

## The Dirac delta {#delta}
rinvii: algebra/06-funzioni#generalizzati
vedi: hilbert | autovettore

The Dirac delta at a point is the distribution that evaluates each smooth, compactly supported test function at that point. It can be approximated by nonnegative peaks of unit area supported on shrinking intervals around the point. Integrating a test function against these peaks gives values converging to the function value at the chosen point. In quantum mechanics the delta represents a generalised position eigenstate outside the space of square-integrable functions.

```figura nome=picco momento=2
Halving the width and doubling the height preserves unit area. At this step the weighted average of the function is about 0.54.
```

## The spectral theorem {#spettrale}
rinvii: algebra/07-autovalori#teorema | algebra/07-autovalori#decomposizione | algebra/07-autovalori#funzioni
vedi: autovettore | osservabile | esponenziale

In a finite-dimensional Hilbert space the spectral theorem guarantees that every Hermitian operator has real eigenvalues and an orthonormal eigenbasis. In the decomposition $A = \sum_k a_k P_k$, the sum runs over the distinct eigenvalues and the operators $P_k$ are the orthogonal projections onto the corresponding eigenspaces. To evaluate a function of $A$, keep each projector and replace its eigenvalue by the value of the function at that point.

```figura nome=invariante momento=2
For the symmetric matrix shown, the plane orthogonal to the first eigenvector is invariant. The image of the green vector remains in that plane, where the other two eigenvectors can be sought.
```

## Exponential of an operator {#esponenziale}
rinvii: algebra/08-esponenziale#serie | algebra/08-esponenziale#unitarie | algebra/08-esponenziale#rotazioni
vedi: unitario | spettrale | trotter

For a square matrix the exponential $e^A$ is the sum of the series of powers of $A$ divided by the corresponding factorials, starting with the identity. For a time-independent Hermitian Hamiltonian $H$, the unitary operator $e^{-iHt/\hbar}$ describes the evolution of an isolated system. Each eigenvector of $H$ acquires a phase factor determined by its energy and the elapsed time. More generally, Stone’s theorem associates a unique self-adjoint generator with every strongly continuous one-parameter unitary group.

```figura nome=avvolgimento momento=2
The three energies determine the angular velocities of the arrows. In the same time the arrow for the highest energy turns through the largest angle. All three keep their original lengths.
```

## The Trotter formula {#trotter}
rinvii: algebra/08-esponenziale#prodotti | algebra/08-esponenziale#classico
vedi: esponenziale | commutatore

For square matrices of the same size, the Trotter formula expresses the exponential of a sum as a limit of alternating products, $e^{A+B} = \lim_{n \to \infty}(e^{A/n}e^{B/n})^n$. For commuting matrices a single step gives equality. In general, for fixed matrices and $n$ steps, the norm of the error is bounded above by a constant times $1/n$. One can thus approximate an evolution by alternating the evolutions generated by individual Hamiltonian terms.

```figura nome=passi momento=3
After four steps, the alternating rotations about z and x give a probability of about 48.1% for outcome 0. The exact rotation gives 50%.
```

## The Schmidt decomposition {#schmidt}
rinvii: algebra/09-tensori#schmidt | algebra/09-tensori#pochi_termini
vedi: tensore | entanglement | traccia-parziale

The Schmidt decomposition expresses a pure state of a bipartite system as $\sum_k s_k\ket{u_k}\ket{w_k}$, with orthonormal vectors in each of the two families and positive real coefficients. For a normalised state the squared coefficients sum to one and are the nonzero eigenvalues of each reduced density matrix. The number of terms is the Schmidt rank, which is one exactly for product states. Local unitary transformations preserve the Schmidt coefficients.

```figura nome=schmidt momento=2
At 15.9° the two off-diagonal amplitudes are still about 0.34. Once both bases have rotated through 31.7°, these amplitudes vanish and the magnitudes of the diagonal entries give the Schmidt coefficients.
```

## Matrix product state {#prodotto-matrici}
rinvii: algebra/09-tensori#pochi_termini | algebra/09-tensori#classico
vedi: schmidt | gottesman-knill | vantaggio

A matrix product state assigns two matrices to each site of a qubit chain, one per bit value. Multiplying the matrices selected by a string in chain order gives its amplitude. With open boundaries the first factor is a row vector and the last a column vector, so the product is a scalar. For n qubits with Schmidt rank at most $\chi$ across every cut, at most twice $n\chi^2$ entries suffice, compared with $2^n$ amplitudes in the explicit representation.

```figura nome=catena momento=3
The seven numbers between the eight qubits are the Schmidt ranks across the cuts. For ranks 2, 4, 4, 4, 4, 4, 2 the matrices contain 168 entries in total.
```

## Partial trace {#traccia-parziale}
rinvii: algebra/10-densita#parte | algebra/10-densita#evoluzione
vedi: misto | schmidt | decoerenza

The partial trace of a composite system’s density matrix yields the state of a subsystem. To retain the first system, group the matrix entries into blocks, one for each pair of indices of the first system. Replace each block by the sum of its diagonal entries. The reduced matrix determines the probabilities of all measurements on the first system. For a pure global state the reduced state is mixed exactly when the two systems are entangled.

```figura nome=traccia momento=2
The four blocks correspond to the four index pairs of the first qubit. The top left block has trace 2/3 and each remaining block has trace 1/3.
```

## Group {#gruppo}
rinvii: algebra/11-gruppi#gruppi | algebra/11-gruppi#lagrange
vedi: sottogruppo | carattere | periodo

A group is a set with an associative binary operation, an identity and an inverse for every element. The residues modulo $N$ form a group under addition. Under multiplication the residues coprime to $N$ form a group. The cosets of a subgroup partition a finite group into sets of the same size as the subgroup. Lagrange’s theorem follows, stating that the order of the subgroup divides the order of the group.

```figura nome=orbita momento=3
Each arrow takes an invertible residue modulo 21 to its double reduced modulo 21. The arrows from 1 and its successors form a cycle.
```

## Character of a group {#carattere}
rinvii: algebra/11-gruppi#caratteri
vedi: gruppo | fourier | sottogruppo

A character of a finite abelian group takes complex values of modulus one and maps the group operation to multiplication. On the additive group of residues modulo $N$, each character assigns to the residue x the number $e^{2\pi ikx/N}$ for a fixed index k. For bit strings of equal length under bitwise addition modulo two, the characters are $(-1)^{k \cdot x}$, with a binary inner product in the exponent. The characters form an orthonormal basis of the complex functions on the group under uniform averaging.

```figura nome=duale momento=3
In the eight-element example, the uniform superposition over the four odd residues gives two possible outcomes in the character basis. Indices 0 and 4 each have probability 1/2.
```

## The Chinese remainder theorem {#teorema-cinese}
rinvii: algebra/11-gruppi#cinese
vedi: gruppo | rsa | shor

Let $p$ and $q$ be coprime integers greater than one. The Chinese remainder theorem states that between zero and $pq - 1$ inclusive there is exactly one integer with any prescribed pair of remainders, the first on division by $p$ and the second on division by $q$. The correspondence between residues modulo $pq$ and pairs of remainders respects addition and multiplication performed separately in the two components with their respective moduli.

```figura nome=quadro momento=2
The row gives the remainder modulo 3 and the column the remainder modulo 7. The cell in row 2 and column 4 contains 11, which has those two remainders.
```

## Linear code {#codice-lineare}
rinvii: algebra/12-bit#codici | algebra/12-bit#ortogonalita
vedi: equazioni-binarie | correzione | steane

A binary linear code of length $n$ is a subspace of the space of n-bit strings with arithmetic modulo two. The rows of a generator matrix form a basis for the code. The rows of a parity-check matrix $H$ span its orthogonal complement. A column vector x is therefore a codeword exactly when $Hx = 0$. The minimum distance $d$ is the smallest number of positions in which two distinct codewords differ. The code can correct every error affecting fewer than $d/2$ positions.

```figura nome=intorni momento=2
The repetition codewords 000 and 111 differ in all three positions. Each of 100, 010 and 001 differs from 000 in one position and from 111 in two, so all three decode to 000.
```

## Hamiltonian {#hamiltoniana}
rinvii: meccanica/01-stato#energia | meccanica/04-schroedinger#generale
vedi: spazio-fasi | schroedinger | commutatore

Energy of a system expressed by means of the positions and the momenta. In classical mechanics it is a function, and its derivatives give the law of motion; in quantum mechanics it is a Hermitian operator, which determines the evolution by means of Schrödinger’s equation and whose eigenvalues are the energy levels. To assign it is equivalent to specifying the system.

```figura nome=paesaggio momento=2
A potential energy with two minima and the corresponding trajectories in the phase plane.
```

## Liouville’s theorem {#liouville}
rinvii: meccanica/01-stato#area | meccanica/05-indeterminazione#classico_nuvola
vedi: spazio-fasi | hamiltoniana | reversibile

Theorem according to which the motion of a Hamiltonian system preserves the area, or the volume, of every region of phase space, however much it deforms it. Distinct states therefore remain distinct, and the initial uncertainty, measured by the area, neither increases nor decreases. An irreversible logical operation, which makes different states coincide, is possible only if the lost information passes to the environment. The quantum counterpart is unitarity.

```figura nome=area momento=3
A set of states of a pendulum, whose area remains the same while its form changes.
```

## Normal mode {#modo}
rinvii: meccanica/02-onde#stazionari | algebra/07-autovalori#perle | meccanica/07-buca#corda
vedi: autovettore | fourier | stato-stazionario

Motion of a system composed of connected parts in which all oscillate with the same frequency, so that the form is preserved and only its amplitude varies. The modes are the eigenvectors of the matrix that describes the restoring forces between the parts, and every motion is a superposition of them. Those of a string fixed at its ends are sinusoids, with frequencies that are multiples of the first.

```figura nome=pizzico momento=2
A plucked string: its form is at every instant a sum of modes.
```

## Group velocity {#velocita-gruppo}
rinvii: meccanica/02-onde#gruppo | meccanica/02-onde#dispersione
vedi: pacchetto | campo

Velocity $d\omega/dk$ with which the profile of a group of waves with neighbouring wavenumbers moves, in general different from the phase velocity $\omega/k$, with which a single crest moves: on deep water it is half of it, for a free electron twice. A de Broglie wave has a group velocity equal to that of the particle, and this coincidence made the hypothesis plausible.

```figura nome=gruppo momento=1
A group of waves on water and a crest that passes through it.
```

## Fermat’s principle {#fermat}
rinvii: meccanica/03-ottica#fermat | meccanica/03-ottica#stazionario | meccanica/03-ottica#maupertuis
vedi: interferenza | hamiltoniana

Principle according to which light follows between two points a path whose time is stationary, usually a minimum, and from which the law of refraction is derived. The explanation comes from the wave theory: light travels along all the paths, and only those close to the stationary time have concordant phases and add up. Maupertuis and Euler extended the idea to bodies, replacing time with action, and Feynman to quantum amplitudes.

```figura nome=rifrazione momento=2
Three paths of light from air to water, with the times taken.
```

## Schrödinger’s equation {#schroedinger}
rinvii: meccanica/04-schroedinger#costruzione | meccanica/04-schroedinger#generale | fisica/06-matrici-onde#schroedinger
vedi: hamiltoniana | stato-stazionario | esponenziale

Law of evolution of the state of an isolated system, $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$, where $H$ is the energy operator. For a particle on a line it is a differential equation for the wave function. It is linear and of the first order in time, so that the initial state determines the following ones, and it conserves the sum of the probabilities because $H$ is Hermitian. Erwin Schrödinger published it in 1926.

```figura nome=elica momento=2
The wave function of a packet, drawn as a curve in space.
```

## Probability current {#corrente}
rinvii: meccanica/04-schroedinger#probabilita | meccanica/06-barriera#gradino
vedi: schroedinger | tunnel

Quantity of probability that crosses a point in the unit of time, equal to $\frac{\hbar}{m}\text{Im}(\psi^*\psi')$. The probability contained in a region increases by what enters and decreases by what leaves: it moves continuously, without disappearing in one place to reappear in another. The ratios between the currents of the incident wave, of the reflected one and of the transmitted one give the probabilities of reflection and of transmission.

```figura nome=corrente momento=1
The probability density of a particle between two walls, with the current that moves it.
```

## Stationary state and energy levels {#stato-stazionario}
rinvii: meccanica/04-schroedinger#stazionari | meccanica/07-buca#pareti | meccanica/07-buca#finita
vedi: schroedinger | quanto | modello-bohr

State with definite energy, an eigenvector of the Hamiltonian. In time only its global phase changes, and no probability varies. For a confined particle the conditions at the ends select discrete values of the energy, the levels, as they select the frequencies of a string; the radiation emitted in the passage from one level to another has a frequency equal to the difference divided by $h$.

```figura nome=pareti momento=1
The lowest level of an electron in a well with walls of finite height.
```

## Wave packet {#pacchetto}
rinvii: meccanica/05-indeterminazione#libera | meccanica/02-onde#gruppo
vedi: velocita-gruppo | indeterminazione | coerente

Superposition of waves with close momenta, concentrated in a region of space. The centre moves with the group velocity, equal to that of a classical particle. In the absence of forces the width increases, the more rapidly the narrower the packet was, because its components have different velocities. The effect is extremely rapid for an electron and imperceptible for a grain of dust.

```figura nome=allargamento momento=3
Two packets with the same velocity: the one initially narrower becomes the wider.
```

## Tunnelling {#tunnel}
rinvii: meccanica/06-barriera#barriera | meccanica/06-barriera#forma | meccanica/07-buca#doppia
vedi: corrente | stato-stazionario | superconduttori

Passage of a particle through a region in which its energy is lower than the potential one, and into which a classical particle could not enter. The probability decreases exponentially with the thickness of the barrier and with the root of its height and of the mass. It explains α radioactivity, is the principle of the scanning tunnelling microscope and of solid-state memories, and connects the two localised states of a double well.

```figura nome=urto momento=3
A packet meets a barrier and divides into a reflected and a transmitted part.
```

## Harmonic oscillator {#oscillatore}
rinvii: meccanica/08-oscillatore#operatori | meccanica/08-oscillatore#funzioni | meccanica/01-stato#oscillatore
vedi: coerente | quanto | superconduttori

System in which the restoring force is proportional to the displacement. The levels are equidistant, $E_n = \hbar\omega(n + \frac{1}{2})$, and are derived with two operators that add and subtract a quantum. The lowest level has an energy different from zero. It describes the vibrations of molecules, every mode of the electromagnetic field and superconducting circuits; the equidistance prevents it from being used directly as a qubit.

```figura nome=livelli momento=3
The first four levels and the respective wave functions.
```

## Coherent state {#coerente}
rinvii: meccanica/08-oscillatore#moto
vedi: oscillatore | pacchetto

Eigenvector of the annihilation operator of the harmonic oscillator. It is a Gaussian packet that oscillates like a classical particle keeping its own form, and the number of quanta in it follows the Poisson distribution. Schrödinger found it in 1926; the name is due to Roy Glauber, who in 1963 made use of it to describe light. A classical signal applied to an oscillator always produces states of this kind.

```figura nome=coerente momento=1
Two packets in the same parabola: only the coherent one maintains its own width.
```

## Gleason’s theorem {#gleason}
rinvii: meccanica/09-postulati#gleason
vedi: born | contestualita

Theorem of 1957 according to which Born’s rule is the only possible one, if one requires that a probability be assigned to every projector, that those of the results of a measurement have sum 1 and that the number assigned to a projector be the same in all the measurements in which it appears. It holds when the space has dimension at least 3; for a single qubit other rules exist.

```figura nome=terna momento=2
A fixed vector and a rotating triple of axes: the sum of the squares of the projections is always 1.
```

## Quantum Zeno effect {#zenone}
rinvii: meccanica/09-postulati#zenone
vedi: misura | problema-misura | decoerenza

Slowing down of the evolution of a system produced by repeated measurements. For short times the probability of leaving the initial state grows with the square of the time; if every measurement brings the system back to the beginning, $n$ measurements in a fixed time reduce the overall probability in proportion to $1/n$. The phenomenon was observed in 1990 with beryllium ions. The effect does not require an observer, and it is sufficient that the outcome be recorded by another system.

```figura nome=zenone momento=2
The probability of remaining in the initial state, with an increasing number of measurements.
```

## Spin {#spin}
rinvii: meccanica/10-spin#due_valori | meccanica/10-spin#precessione | meccanica/10-spin#due_giri
vedi: pauli | bloch | rabi

Angular momentum proper to a particle, independent of its motion in space. For the electron, the proton and the neutron every component can take two values only, $\pm\hbar/2$, and the operators are the Pauli matrices multiplied by $\hbar/2$. In a magnetic field the mean values precess like the axis of a spinning top; after a complete turn the state changes sign, and two are needed to return to the initial one.

```figura nome=precessione momento=1
A spin inclined with respect to the field, which is vertical: it describes a cone.
```

## Probability amplitude {#ampiezza}
rinvii: 1/01-cammini#regola | 1/02-qubit#ampiezze | 2/01-vettori#born
vedi: born | interferenza | fase

Complex number associated with each of the alternatives of a quantum system. The square of its modulus is the probability of the alternative, its phase determines the way in which it combines with the others. When several paths lead to the same outcome without leaving a trace of which one was followed, the amplitudes are added before the square is computed, and this rule distinguishes quantum theory from the ordinary calculus of probabilities.

```figura nome=ampiezza momento=2
The arrow represents the amplitude, the column the probability, equal to the square of the length.
```

## Interference {#interferenza}
rinvii: 1/01-cammini#interferometro | 1/01-cammini#regola | 5/01-fourier#frequenza
vedi: ampiezza | fenditure | decoerenza

Phenomenon by which the contributions of different paths reinforce or cancel each other, according to the relation between their phases. A quantum algorithm arranges the operations so that the contributions to the wrong outcomes cancel and those to the desired outcome are reinforced. Interference requires that the paths remain indistinguishable: if another system keeps a trace of them, the amplitudes stay separate and the probabilities are added.

```figura nome=interferometro momento=2
With paths of equal length the particle always leaves on the same side.
```

## Double-slit experiment {#fenditure}
rinvii: 1/01-cammini#storia | 1/01-cammini#classico
vedi: interferenza | decoerenza

Experiment in which particles sent one at a time cross a wall with two openings and leave isolated marks on a screen, whose distribution shows bright and dark fringes. Every arrival is localised and unpredictable; the regularity belongs to the whole of the arrivals, and is described by the sum of the amplitudes relating to the two openings. A device that records the opening crossed erases the fringes.

```figura nome=frange momento=4
The points of arrival and the distribution predicted by the theory.
```

## Qubit {#qubit}
rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione#requisiti
vedi: ampiezza | bloch | misura

Quantum system with two distinguishable states, denoted by $\ket{0}$ and $\ket{1}$, whose general state is the combination $\alpha\ket{0} + \beta\ket{1}$ with $|\alpha|^2 + |\beta|^2 = 1$. A reading supplies a single bit and modifies the state, so that the two amplitudes, although they determine the probabilities, remain inaccessible to a single observation. The term was proposed by Benjamin Schumacher in a paper published in 1995.

```figura nome=bit momento=3
A bit has two positions, a qubit any direction between two perpendicular axes.
```

## Superposition {#sovrapposizione}
rinvii: 1/02-qubit#ampiezze | 1/02-qubit#classico | 4/01-oracoli#interrogazioni | algebra/02-spazi-basi#sovrapposizione
vedi: qubit | hadamard | misura

Linear combination of states, which is itself a possible state of the system. A superposition differs from ignorance of the value: a qubit in the state $(\ket{0} + \ket{1})/\sqrt{2}$ returns with certainty to $\ket{0}$ after a gate H, while a random bit remains random. The notion depends on the basis chosen, since the same state is an element of the basis formed by $\ket{+}$ and $\ket{-}$.

```circuito
// Compares a superposition with a random bit.

// This qubit stays in a superposition until the end.
qubit q;
// This one is read halfway through the program.
qubit m;
// Keeps the outcome of the intermediate reading.
bit k;
// Brings q into a superposition.
h q;
// Brings m into the same superposition.
h m;
// Reads m, which becomes a random bit.
k = measure m;
// Brings q back to 0 with certainty.
h q;
// Leaves m uncertain.
h m;
---
Two qubits receive the same gates; the intermediate reading of the second erases its superposition.
```

## Bloch sphere {#bloch}
rinvii: 1/02-qubit#sfera | 2/04-misura#atteso | 1/04-ambiente#traccia
vedi: qubit | fase | misto

Representation of the states of a qubit as points of the surface of a sphere, up to a global phase. The poles correspond to $\ket{0}$ and $\ket{1}$, the height determines the probabilities of the reading, the longitude the relative phase; every gate on a qubit is a rotation. The points inside represent mixed states. The picture holds for a single qubit, and several entangled qubits cannot be described by as many spheres.

```figura nome=sfera momento=2
The state is an arrow, and every gate turns it around an axis.
```

## Global phase and relative phase {#fase}
rinvii: 1/02-qubit#equatore | 1/02-qubit#sfera | 3/01-leggere#versi
vedi: ampiezza | interferenza | ritorno

The global phase is a factor of modulus 1 common to all the amplitudes, without observable consequences. The relative phase is the difference between the phases of two amplitudes: it leaves unchanged the probabilities of an immediate reading, and becomes recognisable when a later operation makes the terms interfere. Quantum algorithms write the result in the relative phases, and transform it into probabilities with the last gates.

```figura nome=fasi momento=3
A global phase turns the two arrows together, a relative phase turns only one of them.
```

## Measurement {#misura}
rinvii: 1/02-qubit#ampiezze | 2/03-osservabili#successione | 2/01-vettori#born
vedi: born | osservabile | valore-atteso

Operation that extracts a classical outcome from a quantum system. The probabilities are fixed by the state through Born’s rule, and after the measurement the system is in the state corresponding to the outcome, so that an immediate repetition confirms it. Measurement is the only irreversible operation of the circuit model, and applying a gate before the readout is equivalent to choosing a different one.

```figura nome=lettura momento=2
After the outcome 1 the state is |1⟩, and the previous amplitudes are lost.
```

## Decoherence {#decoerenza}
rinvii: 1/04-ambiente#registro | 1/04-ambiente#traccia | 1/04-ambiente#molte
vedi: interferenza | coerenza | correzione

Loss of interference produced by the interaction with an environment that records, even partially, the state of the system. The remaining contrast is the modulus of the inner product between the states that the environment assumes in the two alternatives, and it decreases exponentially with the number of particles involved. A qubit that has completely lost its coherence behaves like a random bit: for this reason decoherence is the main source of error of the devices.

```figura nome=ambiente momento=3
A qubit meets eight particles one after the other; the column is the remaining contrast.
```

## Coherence times {#coerenza}
rinvii: 1/03-realizzazione#requisiti | 1/04-ambiente#molte
vedi: decoerenza | profondita

Characteristic durations that measure the quality of a qubit. In a time of the order of $T_1$ the qubit loses energy and passes from $\ket{1}$ to $\ket{0}$; in a time of the order of $T_2$ it loses the relative phase. The ratio between $T_2$ and the duration of a gate indicates how many operations can be performed before the state is compromised, and makes it possible to compare very different technologies.

```figura nome=tempi momento=3
The probability of still finding 1 and the contrast of the interference, as time passes.
```

## Rabi oscillations {#rabi}
rinvii: 1/03-realizzazione#rabi | meccanica/10-spin#risonanza
vedi: qubit | bloch

Periodic variation of the probability of finding a system in the upper level while a resonant radiation acts on it: $P(1) = \sin^2(\Omega t/2)$. The duration of the pulse determines the gate performed, the phase of the radiation the axis of the rotation. The method comes from the magnetic resonance developed by Isidor Rabi in the 1930s, and is common to almost all the realisations of qubits.

```figura nome=impulso momento=3
The probability of the upper level as a function of the duration of the pulse.
```

## Superconducting qubit {#superconduttori}
rinvii: 1/03-realizzazione#superconduttori | meccanica/08-oscillatore#circuito
vedi: rabi | coerenza | ioni

Circuit of superconducting metal whose two lowest energy levels represent 0 and 1. A Josephson junction, a thin insulating layer crossed by pairs of electrons, makes the distances between the levels different and allows two of them to be isolated. The working frequency, of a few gigahertz, demands temperatures of a few hundredths of a degree above absolute zero, which are obtained with a dilution refrigerator.

```figura nome=criostato momento=6
The stages of a dilution refrigerator; the processor occupies the coldest one.
```

## Trapped ions {#ioni}
rinvii: 1/03-realizzazione#altre | 1/03-realizzazione#requisiti
vedi: superconduttori | coerenza

Realisation of qubits by means of atoms deprived of an electron, suspended in a vacuum by electric fields and driven by lasers or microwaves. Two internal levels of each ion represent 0 and 1, and the common vibration of the row serves to couple two of them. The proposal, by Ignacio Cirac and Peter Zoller, dates from 1995. The qubits are identical to each other and keep their coherence for a long time, at the price of slower gates.

```figura nome=ioni momento=3
Two laser pulses couple two ions through the common motion of the row.
```

## Ket and bra {#ket}
rinvii: 2/01-vettori#ket
vedi: prodotto-scalare | base

Notation introduced by Paul Dirac in 1939. The ket $\ket{\psi}$ is the column vector of the amplitudes of a state; the bra $\bra{\psi}$ is the row vector of the conjugate amplitudes. Placing them side by side gives the number $\braket{\phi}{\psi}$, while in the opposite order $\ket{\psi}\bra{\phi}$ is a matrix. The condition of normalisation is written $\braket{\psi}{\psi} = 1$.

```figura nome=braket momento=4
The bra and the ket of the same state: the sum of the products is 1.
```

## Basis {#base}
rinvii: 2/01-vettori#ket | 2/01-vettori#base | algebra/02-spazi-basi#cambio
vedi: ket | misura | hadamard

Set of vectors with which every state is written in only one way as a combination. It is orthonormal when the vectors have length 1 and are perpendicular to each other, and in that case a measurement corresponds to every basis. The computational basis is formed by $\ket{0}$ and $\ket{1}$, the Hadamard basis by $\ket{+}$ and $\ket{-}$. An outcome that is certain in one basis may be entirely random in another.

```figura nome=basi momento=2
The same arrow, projected on the axes of two bases, gives different probabilities.
```

## Born’s rule {#born}
rinvii: 2/01-vettori#born | 1/01-cammini#storia | algebra/03-proiezioni#misura
vedi: ampiezza | misura

Rule that assigns the probabilities of the outcomes of a measurement: if the outcomes correspond to the orthonormal vectors $\ket{e_k}$, the outcome $k$ occurs with probability $|\braket{e_k}{\psi}|^2$. The probabilities add up to 1 by the theorem of Pythagoras, since the square of the length of a vector is the sum of the squares of its projections. Max Born formulated it in 1926, in a note added while correcting the proofs.

```figura nome=quadrati momento=2
The areas of the squares built on the projections are the probabilities of the two outcomes.
```

## Inner product and distinguishability {#prodotto-scalare}
rinvii: 2/01-vettori#ket | 2/01-vettori#distinguibilita | algebra/03-proiezioni#prodotto
vedi: ket | clonazione | bb84

Complex number $\braket{\phi}{\psi}$ that measures how much two states resemble each other. When it is zero the states are orthogonal, and a measurement distinguishes them with certainty; when its modulus is 1 they coincide, up to a phase. In the intermediate cases no measurement always succeeds in recognising which of the two has been prepared, an impossibility on which quantum key distribution is founded.

```figura nome=distinguere momento=2
As the angle decreases the product grows, and the two states become harder to distinguish.
```

## Unitary operator {#unitario}
rinvii: 2/02-porte#unitarieta | 2/02-porte#linearita | 2/02-porte#comporre | algebra/08-esponenziale#unitarie
vedi: hadamard | circuito | reversibile

Linear transformation $U$ that satisfies $U^\dagger U = I$, where $U^\dagger$ is obtained by transposing and conjugating the matrix. It preserves lengths and inner products, and has its own adjoint as its inverse. Every evolution of an isolated quantum system is of this kind, and a quantum gate is a unitary operator on one or more qubits. The columns of the matrix are the images of the vectors of the basis.

```figura nome=prodotto momento=3
The matrix of H applied to a state: each column is multiplied by the corresponding amplitude.
```

## Hadamard gate {#hadamard}
rinvii: 2/02-porte#linearita | 1/02-qubit#equatore | 4/02-bernstein#circuito
vedi: base | unitario | qft

Gate on one qubit, denoted by H, that transforms $\ket{0}$ into $\ket{+}$ and $\ket{1}$ into $\ket{-}$, and vice versa. Applied to all the qubits of a register in $\ket{0 \ldots 0}$ it produces the uniform superposition of all the strings, from which most algorithms start; applied at the end it converts the differences of phase into differences of probability. It coincides with the Fourier transform on one qubit.

```circuito
// Transforms a change of sign into an inversion.

// The qubit starts from 0.
qubit q;
// Brings q into |+⟩.
h q;
// Changes the sign of the term 1, and brings q into |−⟩.
z q;
// Converts the difference of sign into the value 1.
h q;
---
Between two gates H a change of sign becomes an inversion: HZH = X.
```

## Pauli matrices {#pauli}
rinvii: 2/03-osservabili#hermitiani | 7/05-codici#errori
vedi: osservabile | stabilizzatore | sindrome

The three matrices X, Y and Z, which together with the identity matrix make it possible to write every operator on a qubit. As gates, X exchanges $\ket{0}$ and $\ket{1}$, Z changes the sign of $\ket{1}$, Y performs both operations up to a phase, and each is a half turn of the Bloch sphere around an axis. As observables they have the values $\pm 1$. Two different Pauli matrices anticommute, and the correction codes rest on this property.

```circuito
// Applies the three Pauli matrices to three qubits in |+⟩.

// A register of three qubits.
qubit[3] q;
// Brings all the qubits into |+⟩.
h q;
// X leaves |+⟩ unchanged.
x q[2];
// Y inverts its relative phase, up to a global phase.
y q[1];
// Z transforms |+⟩ into |−⟩.
z q[0];
---
The gates X, Y and Z, each on a qubit prepared in |+⟩.
```

## Eigenvector and eigenvalue {#autovettore}
rinvii: 2/03-osservabili#autovalori | 5/01-fourier#frequenza | algebra/07-autovalori#hermitiane
vedi: osservabile | stima-fase

A non-zero vector is an eigenvector of an operator when the latter merely multiplies it by a number, the corresponding eigenvalue: $A\ket{a} = a\ket{a}$. The eigenvalues of an observable are the possible results of the measurement, and the eigenvectors the states in which the result is certain. The eigenvalues of a unitary operator have modulus 1, and are therefore determined by a phase, which the phase estimation algorithm makes it possible to read.

```figura nome=autovettori momento=3
The gate X reflects the arrows about the bisector, and leaves still the one that lies on it.
```

## Observable {#osservabile}
rinvii: 2/03-osservabili#hermitiani | 2/03-osservabili#successione
vedi: autovettore | valore-atteso | indeterminazione

Physical quantity represented by a Hermitian operator, that is, one equal to its own adjoint. Its eigenvalues are real numbers, and are the only results that a measurement can give; its eigenvectors form an orthonormal basis. After the measurement the system is in the eigenvector corresponding to the result. The reading of a qubit is the measurement of the observable Z, with the value $+1$ for the outcome 0 and $-1$ for the outcome 1.

```figura nome=magneti momento=3
Magnets in succession, each of which measures one component of the spin.
```

## Compatible observables and uncertainty {#indeterminazione}
rinvii: 2/03-osservabili#compatibili | 2/04-misura#indeterminazione | fisica/07-indeterminazione#significati | meccanica/05-indeterminazione#robertson
vedi: osservabile | stabilizzatore

Two observables are compatible when their operators commute, and they then have a common basis of eigenvectors. If they do not commute, their dispersions in the same state satisfy the inequality $\Delta A\,\Delta B \geq |\langle AB - BA \rangle|/2$, of which Heisenberg’s principle for position and velocity is a particular case. The components X and Z of a qubit are incompatible; the products $X \otimes X$ and $Z \otimes Z$ on two qubits commute, and can therefore be measured together.

```circuito
// Applies the same two gates in opposite order.

// The first qubit receives X and then Z.
qubit a;
// The second receives Z and then X.
qubit b;
// Inverts a.
x a;
// Changes the sign of the term 1 of b, which is absent.
z b;
// Changes the sign of a, which is 1.
z a;
// Inverts b, whose sign remains positive.
x b;
---
The gates X and Z in two different orders: the results differ by the sign.
```

## Expected value {#valore-atteso}
rinvii: 2/04-misura#atteso | 2/04-misura#precisione
vedi: osservabile | amplificazione

Average of the results of an observable over a large number of copies of the same state, $\langle A \rangle = \bra{\psi}A\ket{\psi}$, in general different from each of the possible results. The error of the estimate decreases as the inverse of the square root of the number of measurements, so that one more decimal digit requires a hundred times as many. The three expected values of X, Y and Z are the coordinates of the state on the Bloch sphere.

```figura nome=medie momento=3
The average of the results approaches the expected value as the number of measurements grows.
```

## Tensor product {#tensore}
rinvii: 2/05-tensore#prodotto | 2/05-tensore#criterio | algebra/09-tensori#costruzione
vedi: entanglement | circuito

Operation that combines the spaces of the states of several systems. If two independent qubits have amplitudes $(a_0, a_1)$ and $(b_0, b_1)$, the four amplitudes of the pair are the products $a_i b_j$. The space of $n$ qubits has $2^n$ dimensions, and the exponential growth of the number of amplitudes makes classical simulation difficult. The states that cannot be written as a product are entangled.

```figura nome=tensore momento=2
The four amplitudes in a table: each cell is the product of the row by the column.
```

## Entanglement {#entanglement}
rinvii: 2/05-tensore#criterio | 2/05-tensore#correlazione | 3/01-leggere#coppia
vedi: tensore | stati-di-bell | disuguaglianza

Property of a state of several systems that cannot be written as a product of states of the single components. The state of the whole is perfectly determined, that of each part, considered separately, is uncertain. The resulting correlations exceed those obtainable with information shared in advance, and nevertheless do not allow signals to be transmitted. The term translates the word *Verschränkung*, introduced by Erwin Schrödinger in 1935.

```figura nome=coppia momento=3
The preparation of a Bell pair: after the CNOT only the terms 00 and 11 remain.
```

## Bell’s inequality {#disuguaglianza}
rinvii: 2/05-tensore#bell | 2/05-tensore#classico
vedi: entanglement | stati-di-bell

Limit satisfied by every theory in which the results of the measurements depend only on local circumstances, independent of the choice of the measurements. In the version of Clauser, Horne, Shimony and Holt the sum of four average values cannot exceed 2, while a Bell pair reaches $2\sqrt{2}$. Experiments have confirmed the quantum value. In a game between two people who do not communicate the inequality corresponds to a quantum advantage proved without complexity assumptions.

```figura nome=disuguaglianza momento=2
The four terms and their sum, which in the Bell pair exceeds the classical limit.
```

## Mixed state and von Neumann entropy {#misto}
rinvii: 7/02-superdensa#entropia | 1/04-ambiente#traccia | 2/05-tensore#criterio | algebra/10-densita#incerte | algebra/10-densita#entropia
vedi: bloch | entropia | entanglement

Condition of a system to which a single state vector cannot be attributed, because it is entangled with others or because its preparation is uncertain. A qubit in a mixed state occupies a point inside the Bloch sphere. The von Neumann entropy measures its uncertainty: it is 0 on the surface, 1 bit at the centre. For a Bell pair the whole has zero entropy and each part 1 bit, a situation that is impossible in the classical theory.

```figura nome=misto momento=2
As the length of the arrow decreases the entropy of the qubit increases.
```

## Quantum circuit {#circuito}
rinvii: 3/01-leggere#lettura | 3/01-leggere#coppia
vedi: unitario | universale | circuito-booleano

Description of a computation as a succession of gates applied to a register of qubits, followed by the measurement. Each line represents a qubit, time runs from left to right, and the order of the gates is opposite to that of the factors in the product of matrices. As in the classical case, to an algorithm there corresponds a family of circuits that an efficient classical procedure must be able to construct.

```circuito
// Prepares a Bell pair and measures it.

// The register contains two qubits.
qubit[2] q;
// Two bits keep the outcomes.
bit[2] c;
// Brings the first qubit into a superposition.
h q[1];
// Extends the value of the first qubit to the second.
cx q[1], q[0];
// Reads the two qubits.
c = measure q;
---
A complete circuit: preparation, gates, measurement.
```

## CNOT gate {#cnot}
rinvii: 3/01-leggere#coppia | 3/01-leggere#versi | 1/04-ambiente#registro
vedi: toffoli | entanglement | ritorno

Gate on two qubits that inverts the second, called the target, when the first, called the control, is 1. On the basis states it behaves like the reversible XOR gate; on a superposition of the control it produces entanglement. Together with the gates on a single qubit it is sufficient to compose any unitary transformation. Enclosed between gates H, it appears with the roles of control and target exchanged.

```circuito
// Exchanges the control and the target of a CNOT by means of four gates H.

// The qubit that appears as the control.
qubit a;
// The qubit that appears as the target.
qubit b;
// Changes the basis of a.
h a;
// Changes the basis of b.
h b;
// In the new bases it is b that drives a.
cx a, b;
// Restores the basis of a.
h a;
// Restores the basis of b.
h b;
---
Between gates H the control and the target exchange their roles.
```

## Toffoli gate {#toffoli}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#ausiliari
vedi: reversibile | cnot | ausiliario

Gate on three qubits that inverts the third when the first two are 1: $(a, b, c) \mapsto (a, b, c \oplus ab)$. It is reversible, and with the third input fixed at 0 or at 1 it realises the gates AND and NAND: every classical computation can therefore be performed with Toffoli gates alone and a few auxiliary bits. It thus makes it possible to transfer any classical procedure to a quantum computer, with a comparable number of gates.

```circuito
// Computes the conjunction of two bits on a third.

// The first input.
qubit a;
// The second input.
qubit b;
// Receives the result.
qubit r;
// Assigns 1 to the first input.
x a;
// Assigns 1 to the second input.
x b;
// Writes in r the conjunction, which is 1.
ccx a, b, r;
---
The Toffoli gate as an AND: the result appears on the third qubit.
```

## Phase gates S, T and P {#porta-di-fase}
rinvii: 1/02-qubit#equatore | 3/01-leggere#universalita | 5/01-fourier#quantistica
vedi: fase | universale | qft

Gates that multiply the amplitude of $\ket{1}$ by a factor of modulus 1 and leave that of $\ket{0}$ unchanged. The angle is $\pi$ for Z, $\pi/2$ for S, $\pi/4$ for T, arbitrary for P. On the Bloch sphere they are rotations around the vertical axis. T holds a special position: added to H and CNOT it makes the set universal, and in error-protected computations it is the most expensive gate.

```circuito
// Composes a gate Z from two S, and an S from two T.

// The register contains two qubits.
qubit[2] q;
// Brings both qubits into |+⟩.
h q;
// First half of a Z.
s q[1];
// Second half: the first qubit is now in |−⟩.
s q[1];
// First half of an S.
t q[0];
// Second half: the relative phase is 90°.
t q[0];
---
Two gates S are equivalent to a Z, two gates T to an S.
```

## Universal set of gates {#universale}
rinvii: 3/01-leggere#universalita | 0/03-circuiti#porte
vedi: porta-di-fase | cnot | gottesman-knill

Set of gates with which any unitary transformation can be realised, or approximated with the desired precision. The gates on one qubit and the CNOT are enough to obtain them all exactly; a finite set such as H, T and CNOT approximates them, and the Solovay–Kitaev theorem ensures that the number of gates grows only as a power of the logarithm of the precision. Universality concerns what can be built, and leaves the cost undetermined.

```circuito
// A short succession of gates from the set H, T, CNOT.

// The register contains two qubits.
qubit[2] q;
// Creates a superposition on the first qubit.
h q[1];
// Turns its phase by 45°.
t q[1];
// Ties the two qubits together.
cx q[1], q[0];
// Turns the phase of the second.
t q[0];
// Unties them, and leaves the phase on the first.
cx q[1], q[0];
// Transforms the phase into a difference of probability.
h q[1];
---
The gates H, T and CNOT, sufficient to approximate every transformation.
```

## Size and depth {#profondita}
rinvii: 3/01-leggere#universalita
vedi: circuito | coerenza

Two measures of the cost of a circuit. The size is the total number of the gates; the depth, to be compared with the coherence time of the device, is the number of the steps necessary when the gates acting on different qubits are executed together. Two circuits with the same effect and the same size may have different depths, according to the order in which the gates are arranged.

```circuito
// Ties four qubits with three CNOTs in only two steps, after the gate H.

// The register contains four qubits.
qubit[4] q;
// Creates the initial superposition.
h q[1];
// Extends the value to qubit 2.
cx q[1], q[2];
// Extends the value to qubit 3, starting from 2.
cx q[2], q[3];
// Extends the value to qubit 0, in the same step as the previous one.
cx q[1], q[0];
---
Four gates in three steps: the last two CNOTs act together.
```

## Phase kickback {#ritorno}
rinvii: 3/01-leggere#versi | 3/03-deutsch#deutsch | 6/01-quattro#operazioni
vedi: fase | oracolo | deutsch-jozsa

Mechanism by which a controlled gate leaves the target unchanged and modifies the phase of the control. It occurs when the target is an eigenvector of the operation: with the target in $\ket{-}$, the inversion is equivalent to a factor $-1$, which is transferred to the terms in which the control is 1. In this way the value of a function becomes a sign, and almost all quantum algorithms make use of it.

```figura nome=deutsch momento=2
The signs produced by the oracle and the amplitudes after the last gate, in Deutsch’s algorithm.
```

## Auxiliary qubit {#ausiliario}
rinvii: 3/02-reversibile#ausiliari | 3/02-reversibile#pulire
vedi: reversibile | decoerenza | oracolo

Additional qubit, initially in $\ket{0}$, that keeps the intermediate values of a computation. At the end it must be brought back to its initial value: if it keeps a trace of the input it is entangled with it, and prevents the terms from interfering as an environment would. Bennett’s procedure performs the computation, copies the result and applies the inverse gates in the opposite order.

```figura nome=pulizia momento=4
The inverse block brings the auxiliary qubits back to zero after the result has been copied.
```

## Deutsch–Jozsa algorithm {#deutsch-jozsa}
rinvii: 3/03-deutsch#jozsa | 3/03-deutsch#deutsch | 3/03-deutsch#confronto
vedi: ritorno | oracolo | bernstein-vazirani

Algorithm that establishes with a single query whether a function on $n$ bits, known to be either constant or balanced, belongs to the first or to the second kind. An exact classical procedure requires up to $2^{n-1} + 1$ evaluations, a probabilistic one requires few of them with an error as small as desired. The case of a single bit, proposed by David Deutsch in 1985, was the first example of quantum advantage.

```circuito
// Recognises that the function x1 XOR x0 is balanced.

// The register of the input.
qubit[2] a;
// The target of the oracle.
qubit b;
// Keeps the reading.
bit[2] c;
// Brings the target to 1.
x b;
// Creates the superposition of the inputs.
h a;
// Brings the target into |−⟩, for the phase kickback.
h b;
// First part of the oracle.
cx a[1], b;
// Second part of the oracle.
cx a[0], b;
// Makes the terms interfere.
h a;
// An outcome other than 00 indicates a balanced function.
c = measure a;
---
The circuit for a balanced function of two bits.
```

## Oracle and queries {#oracolo}
rinvii: 4/01-oracoli#interrogazioni | 4/01-oracoli#relativizzazione | 3/02-reversibile#forma
vedi: ritorno | vantaggio | limite

Device that returns the values of a function, of which the number of consultations is counted while its internal working is ignored. In the quantum case it is the unitary operator $U_f\ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)}$. Query complexity is the smallest number of consultations sufficient to solve a problem, and in this model separations between classical and quantum computing are proved that remain conjectures for computing time.

```figura nome=oracolo momento=4
The oracle queried with a superposition of the four inputs.
```

## The class BQP {#bqp}
rinvii: 4/01-oracoli#calcolabilita | 4/01-oracoli#fisica | 8/04-conclusione#vantaggi
vedi: bpp | p-np | vantaggio

Class of the problems that a quantum computer solves in polynomial time with an error probability not greater than 1/3. It contains BPP and is contained in PSPACE: every quantum computation can be simulated with little memory and much time. It is believed to include problems outside BPP, such as factoring, and not to contain the NP-complete problems; neither statement is proved.

```figura nome=quantistiche momento=4
The classes P, BPP, BQP and PSPACE, from the narrowest to the widest.
```

## Bernstein–Vazirani algorithm {#bernstein-vazirani}
rinvii: 4/02-bernstein#circuito | 4/02-bernstein#problema | 4/02-bernstein#caso
vedi: oracolo | hadamard | simon

Algorithm that determines a string $s$ of $n$ bits hidden in a function $f(x) = s \cdot x$, querying it only once. A classical procedure needs $n$ queries, because each supplies at most one bit. The oracle writes in the signs of the amplitudes the inner product between $s$ and the input, and a second series of gates H concentrates the state on the label $s$.

```figura nome=segni momento=2
The signs of the eight amplitudes after the oracle, for the string 101.
```

## Simon’s algorithm {#simon}
rinvii: 4/03-simon#circuito | 4/03-simon#limite | 4/03-simon#significato
vedi: equazioni-binarie | sottogruppo | shor

Algorithm that finds the string $s$ of a function that takes the same value on $x$ and on $x \oplus s$, and different values in every other case. Each run supplies a string orthogonal to $s$, and a number of runs proportional to $n$ is sufficient; a classical procedure requires a number of queries of the order of $2^{n/2}$. It inspired Peter Shor’s algorithm for finding the period.

```figura nome=collisioni momento=4
A classical procedure looks for two inputs with the same value, which reveal the string.
```

## Binary equations {#equazioni-binarie}
rinvii: 4/03-simon#equazioni | algebra/12-bit#eliminazione
vedi: simon | lwe

System of linear equations in which the coefficients and the unknowns are 0 or 1 and the sums are performed modulo 2. Each reading of Simon’s algorithm supplies one, of the form $s \cdot y = 0$, which halves the number of strings still possible when it is independent of the previous ones. With $n - 1$ independent equations a single non-zero string remains, which Gaussian elimination determines in polynomial time.

```figura nome=candidati momento=2
Each reading excludes some of the strings still possible.
```

## Hidden subgroup problem {#sottogruppo}
rinvii: 4/03-simon#significato | 5/02-periodo#classico
vedi: simon | periodo | reticolo

Formulation common to most quantum algorithms with an exponential advantage. A function defined on a group is constant on the cosets of an unknown subgroup and takes different values on different cosets; the subgroup is required. Simon’s problem, the search for the period and the discrete logarithm are particular cases of it, with commutative groups. For non-commutative groups no efficient general method is known, and the problems on lattices are connected with one of them.

```circuito
// One run of Simon’s algorithm with s = 11.

// The register of the input.
qubit[2] a;
// The register of the value.
qubit b;
// Keeps the reading.
bit[2] c;
// Creates the superposition of the inputs.
h a;
// First part of the function x1 XOR x0, equal for x and for x XOR 11.
cx a[1], b;
// Second part of the function.
cx a[0], b;
// The transform of the group of strings.
h a;
// Gives 00 or 11, orthogonal to s.
c = measure a;
---
The common scheme: superposition, function, transform, reading.
```

## Quantum advantage {#vantaggio}
rinvii: 8/04-conclusione#vantaggi | 8/04-conclusione#esperimento | 4/01-oracoli#relativizzazione
vedi: bqp | oracolo | limite

Reduction of the cost that a quantum procedure offers with respect to every classical procedure, or to the best one known. It may be proved in a query model, as for Simon and for Grover, founded on the absence of efficient classical algorithms, as for Shor, or observed in an experiment. The three situations have different weight, and a statement about the advantage should always be accompanied by an indication of which one is meant.

```figura nome=vantaggio momento=3
The queries needed for Simon’s problem, up to constant factors.
```

## Discrete Fourier transform {#fourier}
rinvii: 5/01-fourier#discreta | 5/01-fourier#quantistica | algebra/04-fourier#finita
vedi: qft | periodo

Transformation that breaks down a succession of $Q$ numbers into its periodic components. Each element of the result is a sum of the data, each multiplied by a complex number of modulus 1 whose phase advances regularly. A succession that repeats with period $r$ has as its transform a series of peaks at a distance $Q/r$. The fast algorithm of Cooley and Tukey computes it with a number of operations proportional to $Q \log Q$.

```figura nome=fasori momento=2
The phases of the amplitudes advance by the same quantity from one label to the next.
```

## Quantum Fourier transform {#qft}
rinvii: 5/01-fourier#quantistica | 5/01-fourier#frequenza | 5/01-fourier#classico
vedi: fourier | stima-fase | porta-di-fase

Unitary operator, abbreviated as QFT, that applies the discrete Fourier transform to the amplitudes of a register. On $n$ qubits it requires about $n^2/2$ gates, while the classical transform operates on all the $2^n$ numbers. The transformed amplitudes, however, remain inaccessible, and the QFT is useful when the state has a periodic structure, which a single readout makes it possible to recognise.

```circuito
// The Fourier transform on three qubits.

// The register contains three qubits.
qubit[3] q;
// Contribution of the most significant digit.
h q[2];
// Adds a quarter turn if the second digit is 1.
cp(pi/2) q[1], q[2];
// Adds an eighth of a turn if the third digit is 1.
cp(pi/4) q[0], q[2];
// Repeats the procedure on the second qubit.
h q[1];
// Adds the contribution of the last digit.
cp(pi/2) q[0], q[1];
// Concludes with the last qubit.
h q[0];
// Puts the digits back in order.
swap q[0], q[2];
---
Three gates H, three controlled phases and a final exchange.
```

## Phase estimation {#stima-fase}
rinvii: 5/01-fourier#frequenza | 5/02-periodo#schema | 6/03-amplificazione#stima
vedi: qft | autovettore | shor

Algorithm that determines the phase $\phi$ of the eigenvalue $e^{2\pi i\phi}$ of a unitary operator, given one of its eigenvectors. The powers of the operator, controlled by the qubits of a register, transfer the phase to it by means of phase kickback; the inverse Fourier transform converts it into a binary number. With $n$ qubits the reading is exact if $\phi$ is a multiple of $2^{-n}$, otherwise it supplies with high probability one of the nearest multiples.

```circuito
// Reads the phase of the gate T, an eighth of a turn.

// The register that will receive the three digits.
qubit[3] a;
// The eigenvector of T with eigenvalue other than 1.
qubit v;
// Keeps the reading.
bit[3] c;
// Prepares the eigenvector.
x v;
// Creates the superposition of the powers.
h a;
// The power of weight 1.
cp(pi/4) a[0], v;
// The power of weight 2.
cp(pi/2) a[1], v;
// The power of weight 4.
cp(pi) a[2], v;
// Begins the inverse transform, with the exchange.
swap a[0], a[2];
// Obtains the first digit.
h a[0];
// Subtracts its contribution from the second.
cp(-pi/2) a[0], a[1];
// Obtains the second digit.
h a[1];
// Subtracts from the third the contribution of the first.
cp(-pi/4) a[0], a[2];
// Subtracts that of the second.
cp(-pi/2) a[1], a[2];
// Obtains the third digit.
h a[2];
// Reads 001, that is 1/8.
c = measure a;
---
The estimation of the phase of the gate T: the outcome 001 corresponds to 1/8 of a turn.
```

## Order of a number {#periodo}
rinvii: 5/02-periodo#ordine | 5/02-periodo#leggere | 5/04-rsa#fattori | algebra/11-gruppi#resti
vedi: shor | frazione | rsa

The smallest positive integer $r$ for which $a^r$ has remainder 1 in the division by $N$; it is the period of the function $a^x \bmod N$. It exists when $a$ and $N$ have no common divisors. Knowing the order generally makes it possible to factor $N$ and to decrypt an RSA message. The known classical procedures for determining it require a time greater than any polynomial in the number of digits.

```figura nome=orologio momento=3
The powers of 2 modulo 15 go round a cycle of four numbers.
```

## Shor’s algorithm {#shor}
rinvii: 5/02-periodo#schema | 5/04-rsa#fattori | 5/04-rsa#costo
vedi: periodo | stima-fase | rsa

Quantum algorithm, published by Peter Shor in 1994, that breaks an integer down into factors and computes discrete logarithms in polynomial time. The quantum part determines the period of the function $a^x \bmod N$; the choice of $a$, the continued fractions and the greatest common divisor are carried out on an ordinary computer. Applied to the keys in use it would require, according to the estimates of 2025, fewer than a million physical qubits.

```figura nome=pettine momento=3
The transform concentrates the amplitudes on the multiples of 16/4, from which the period is obtained.
```

## Continued fraction {#frazione}
rinvii: 5/03-frazioni#euclide | 5/03-frazioni#teorema
vedi: periodo | shor

Way of writing a number as an integer part plus the reciprocal of another number written in the same way, which is obtained with Euclid’s algorithm. The partial fractions, called convergents, are the best approximations with a limited denominator. In Shor’s algorithm the reading supplies an approximation of $k/r$, and the period $r$ appears among the denominators of the convergents, provided that the register is long enough.

```figura nome=quoziente momento=3
A rectangle filled with squares: their number gives the terms of the continued fraction.
```

## RSA {#rsa}
rinvii: 5/04-rsa#rsa | 5/04-rsa#messaggio | 8/01-minaccia#famiglie
vedi: pubblica | periodo | shor

Public-key cipher devised in 1977 by Ronald Rivest, Adi Shamir and Leonard Adleman. The message is raised to the public exponent modulo $N$, the product of two prime numbers, and whoever knows the factors obtains the inverse exponent that decrypts it. The security depends on the difficulty of factoring $N$; whoever has the period of the ciphertext obtains the message from it directly, without passing through the factors.

```figura nome=ciclo momento=4
The powers of the ciphertext 13 modulo 15: the message is met along the cycle.
```

## Grover’s algorithm {#grover}
rinvii: 6/01-quattro#operazioni | 6/02-rotazione#piano | 6/02-rotazione#iterazioni
vedi: diffusore | amplificazione | limite

Algorithm that finds one of $M$ elements with a given property in a set of $N$, with a number of queries of the order of $\sqrt{N/M}$. Each iteration composes two reflections, the oracle and the diffuser, and turns the state by a fixed angle towards the solutions. Going beyond the optimal number of iterations the probability of success decreases. It was published by Lov Grover in 1996.

```figura nome=rotazione momento=3
The state turns in the plane generated by the solutions and by the other elements.
```

## Diffuser {#diffusore}
rinvii: 6/01-quattro#operazioni | 6/01-quattro#diffusore
vedi: grover | amplificazione

Second operation of each iteration of Grover’s algorithm, which replaces every amplitude with its mirror image about the mean: $a_x \mapsto 2\bar{a} - a_x$. Since the oracle has made the amplitude of the solution negative, the reflection brings it to about three times the initial value when the elements are many. It is realised with gates H, a change of sign relating to the zero state and further gates H, and does not depend on the function queried.

```figura nome=media momento=3
Every amplitude is reflected about the mean, indicated by the red line.
```

## Optimality of the search {#limite}
rinvii: 6/02-rotazione#limite | 8/04-conclusione#vantaggi
vedi: grover | oracolo | vantaggio

Theorem according to which every quantum algorithm that looks for an element among $N$ by consulting a function without known structure requires a number of queries at least of the order of $\sqrt{N}$. It was proved by Charles Bennett, Ethan Bernstein, Gilles Brassard and Umesh Vazirani, before Grover’s algorithm was published. The quadratic advantage is therefore the greatest possible, and a general method able to solve the NP-complete problems quickly cannot be founded on search alone.

```figura nome=tentativi momento=3
The probability of success with one solution among 64 elements, for the two procedures.
```

## Amplitude amplification {#amplificazione}
rinvii: 6/03-amplificazione#generale | 6/03-amplificazione#stima | 6/03-amplificazione#esatta
vedi: grover | valore-atteso | stima-fase

Generalisation of Grover’s algorithm to any procedure that succeeds with probability $p$: about $1/\sqrt{p}$ coherent repetitions are enough, in place of the $1/p$ needed on average when one starts afresh each time. The procedure must be free of measurements, so that its inverse can be performed. Combined with phase estimation it makes it possible to evaluate $p$ with an error inversely proportional to the number of runs.

```figura nome=amplifica momento=2
At each iteration the angle increases by twice the initial one.
```

## No-cloning theorem {#clonazione}
rinvii: 7/01-bb84#clonazione | 3/02-reversibile#ausiliari
vedi: prodotto-scalare | bb84 | teletrasporto

Theorem according to which no operation can copy an unknown quantum state. A unitary transformation preserves inner products, while a copy would square them: the two conditions are compatible only for equal or orthogonal states. A CNOT therefore duplicates the values 0 and 1, and applied to a superposition produces an entangled state. On the theorem depends the security of quantum key distribution, while the correction of errors is made more difficult by it.

```figura nome=copia momento=3
The CNOT copies 0 and 1; from |+⟩ it obtains a Bell pair, different from two copies.
```

## BB84 {#bb84}
rinvii: 7/01-bb84#protocollo | 7/01-bb84#eve | 7/01-bb84#ipotesi
vedi: clonazione | cifrario | prodotto-scalare

Protocol of quantum key distribution, proposed by Charles Bennett and Gilles Brassard in 1984. Alice sends random bits encoded in two bases chosen at random, Bob measures them in bases that are also random, and the two keep the positions in which the bases coincide. Whoever intercepts and resends every qubit introduces errors in a quarter of the bits kept, which a comparison on a sample reveals. The ordinary channel must be authenticated.

```figura nome=fotoni momento=3
Eight transmissions: the bits with equal bases form the key.
```

## Bell states {#stati-di-bell}
rinvii: 7/02-superdensa#quattro | 2/05-tensore#criterio
vedi: entanglement | superdensa | teletrasporto

Four states of two qubits, orthogonal to each other and with maximal entanglement, which form a basis. One passes from one to another by acting on a single qubit with the gates X and Z: dense coding and teleportation are founded on this possibility. The first, $(\ket{00} + \ket{11})/\sqrt{2}$, is prepared with a gate H and a CNOT, and the same gates in reverse order make it possible to measure in which of the four a pair is.

```figura nome=quartetto momento=2
The amplitudes of the four states: the positions and the signs of the two terms change.
```

## Dense coding {#superdensa}
rinvii: 7/02-superdensa#quattro | 7/02-superdensa#entropia
vedi: stati-di-bell | teletrasporto

Protocol by which Alice transmits two bits by sending a single qubit, provided that she shares a Bell pair with Bob in advance. Alice applies one of four operations to her own half and sends it; Bob measures the two qubits together and recognises which of the four Bell states he has received. In the absence of entanglement Holevo’s theorem limits to one bit the information obtainable from a qubit.

```figura nome=superdensa momento=3
Alice acts on her own qubit and sends it; Bob reads two bits.
```

## Quantum teleportation {#teletrasporto}
rinvii: 7/03-teletrasporto#protocollo | 7/03-teletrasporto#due_bit | 7/03-teletrasporto#applicazioni
vedi: stati-di-bell | clonazione | scambio

Protocol that transfers the unknown state of a qubit by means of a shared Bell pair and of two ordinary bits. Alice measures together the qubit and her own half of the pair, communicates the outcome, and Bob applies the corresponding correction. The original is destroyed, in agreement with the no-cloning theorem, and before the arrival of the two bits Bob can obtain nothing: the transfer does not exceed the speed of light.

```figura nome=teletrasporto momento=4
The outcome of Alice’s measurement travels on an ordinary channel and indicates the correction.
```

## Entanglement swapping {#scambio}
rinvii: 7/03-teletrasporto#applicazioni
vedi: teletrasporto | bb84

Teleportation applied to a qubit that is itself part of an entangled pair. At the end two qubits that have never interacted, whose respective partners have been measured together, turn out to be entangled. It is the operation on which quantum repeaters are based, intended to extend the distribution of entanglement beyond the distance allowed by the attenuation of optical fibres.

```circuito
// Ties together the outer qubits of two pairs, which never interact.

// The register contains two pairs: 3 with 2, and 1 with 0.
qubit[4] q;
// Keeps the joint measurement.
bit[2] c;
// Prepares the first pair, first step.
h q[3];
// Completes the first pair.
cx q[3], q[2];
// Prepares the second pair, first step.
h q[1];
// Completes the second pair.
cx q[1], q[0];
// Compares the two inner qubits.
cx q[2], q[1];
// Completes the measurement in the Bell basis.
h q[2];
// Reads the two inner qubits.
c[0:1] = measure q[1:2];
// Corrects the value, if necessary.
if (c[0]) x q[0];
// Corrects the sign, if necessary.
if (c[1]) z q[0];
---
The measurement of the two inner qubits ties the outer ones together.
```

## SWAP test {#swap-test}
rinvii: 7/01-bb84#clonazione | 2/01-vettori#distinguibilita
vedi: prodotto-scalare | ausiliario

Circuit that estimates the similarity of two unknown states without reading them. An auxiliary qubit in a superposition controls the exchange of the two registers; after a gate H, the probability of reading 0 is $(1 + |\braket{\phi}{\psi}|^2)/2$. Equal states always give 0, orthogonal states 0 and 1 with equal frequency, but since a single run provides one bit the estimate requires many copies. A complete program is among the examples of module 4.

```circuito
// Compares the state |0⟩ with the state |+⟩.

// The auxiliary qubit that controls the exchange.
qubit e;
// The first state, |0⟩.
qubit a;
// The second state.
qubit b;
// Keeps the outcome.
bit c;
// Prepares the second state, |+⟩.
h b;
// Brings the auxiliary qubit into a superposition.
h e;
// Exchanges the two states only in the term in which e is 1.
cswap e, a, b;
// Makes the two terms interfere.
h e;
// Gives 0 with probability 3/4.
c = measure e;
---
The comparison between |0⟩ and |+⟩, whose inner product is 1/√2.
```

## Quantum error correction {#correzione}
rinvii: 7/04-sindrome#codice | 7/04-sindrome#continuo | 7/05-codici#errori
vedi: sindrome | stabilizzatore | soglia

Set of techniques that protect a state by distributing it over several physical qubits. Since the no-cloning theorem rules out copying it, it is encoded in an entangled state, and quantities are measured that identify the error without providing information about the data. The measurement moreover reduces a continuous error, such as a small rotation, to one case of a finite set. The first codes were found by Peter Shor and by Andrew Steane between 1995 and 1996.

```circuito
// Encodes a qubit in the three-qubit code.

// The data are in qubit 2.
qubit[3] q;
// Assigns to the data a trial state, with unequal amplitudes.
ry(pi/3) q[2];
// Extends the value to qubit 1.
cx q[2], q[1];
// Extends the value to qubit 0.
cx q[2], q[0];
---
The encoding: the state α|0⟩ + β|1⟩ becomes α|000⟩ + β|111⟩.
```

## Syndrome {#sindrome}
rinvii: 7/04-sindrome#sindrome | 7/05-codici#controlli
vedi: correzione | stabilizzatore | steane

Set of the outcomes of the checks of a code, from which it is deduced which error has occurred. In the three-qubit code the checks are two parities, and the four possible values correspond to the absence of errors and to the three single inversions. The syndrome is independent of the protected data, which its measurement therefore leaves intact. A number of errors greater than the one foreseen leads to a wrong correction.

```figura nome=sindrome momento=3
The inversion of a qubit changes the parities that include it.
```

## Stabilizer {#stabilizzatore}
rinvii: 7/05-codici#controlli
vedi: pauli | sindrome | gottesman-knill

Product of Pauli matrices that leaves unchanged every state of a code, of which it constitutes a check. The stabilizers of the same code commute with each other and can be measured together; an error that anticommutes with one of them changes its sign, and is thus detected. The formalism, introduced by Daniel Gottesman, describes in a unified way almost all the known codes.

```circuito
// Measures the product Z ⊗ Z of two qubits with an auxiliary one.

// The two qubits of the code.
qubit[2] q;
// Receives the parity.
qubit m;
// Keeps the outcome.
bit c;
// Prepares a superposition.
h q[1];
// Ties the two qubits together: their parity is 0.
cx q[1], q[0];
// Adds the first value to m.
cx q[1], m;
// Adds the second value to m.
cx q[0], m;
// Gives 0 with certainty, and leaves the pair intact.
c = measure m;
---
The measurement of a stabilizer: the auxiliary qubit receives the parity without revealing the values.
```

## Steane code {#steane}
rinvii: 7/05-codici#steane
vedi: sindrome | correzione | superficie

Code that protects a logical qubit with seven physical qubits and corrects any error on one of them. It is built starting from the classical Hamming code: three checks made of Z matrices locate the inversions, another three made of X matrices locate the changes of sign. The gates X, Z, H and CNOT are performed by applying them separately to each physical qubit, and a fault thus does not spread inside a block.

```figura nome=steane momento=3
The seven qubits and the three checks: each qubit belongs to a different combination of regions.
```

## Surface code {#superficie}
rinvii: 7/05-codici#superficie
vedi: soglia | stabilizzatore | correzione

Code in which the qubits occupy a plane grid and each check concerns at most four of them, close to each other. It derives from the research of Alexei Kitaev, and its threshold, close to 1% of error per operation, is among the highest. With distance $d$ it corrects $(d-1)/2$ errors and occupies $2d^2 - 1$ physical qubits for each logical qubit, including those that serve for the measurements: 17 for distance 3, 97 for distance 7.

```figura nome=superficie momento=2
The version of distance 3, with nine data qubits and eight checks.
```

## Threshold and logical qubit {#soglia}
rinvii: 7/05-codici#superficie | 1/03-realizzazione#classico
vedi: superficie | correzione

A logical qubit is a protected qubit, distributed over many physical qubits. The threshold is the value of the error per operation below which, by increasing the distance of the code, the logical error decreases exponentially; above it the error increases. In 2024 an experiment by Google showed with a surface code a reduction by more than a factor of 2 in passing from distance 5 to distance 7.

```figura nome=soglia momento=1
The logical error, up to a constant factor, for four distances.
```

## Gottesman–Knill theorem {#gottesman-knill}
rinvii: 3/01-leggere#classico
vedi: stabilizzatore | universale | entanglement

Theorem according to which a circuit composed only of gates H, S and CNOT, applied to a basis state and followed by measurements, can be simulated in polynomial time on a classical computer. These circuits produce strongly entangled states: entanglement is therefore insufficient, by itself, to ensure an advantage. To go beyond their limits at least one gate outside the set is needed, such as T.

```circuito
// Prepares an entangled state of three qubits with the gates H, S and CNOT alone.

// The register contains three qubits.
qubit[3] q;
// Creates a superposition.
h q[2];
// Turns its phase by 90°.
s q[2];
// Ties the second qubit to the first.
cx q[2], q[1];
// Ties the third to the second.
cx q[1], q[0];
---
An entangled state that a classical computer describes with a few bits.
```

## Public-key cryptography {#pubblica}
rinvii: 8/01-minaccia#famiglie | 0/05-informazione#computazionale
vedi: rsa | unidirezionale | ml-kem

Cryptography in which the key that encrypts is different from the one that decrypts and can be made known to everyone. It allows people who have never met to establish a common secret, and anyone to verify a digital signature. RSA, the exchange of Diffie and Hellman and elliptic curves can be traced back to the search for a period, and are therefore exposed to Shor’s algorithm.

```figura nome=chiavi momento=3
Alice encrypts with Bob’s public key, Bob decrypts with the private one.
```

## Symmetric cryptography {#simmetrica}
rinvii: 8/01-minaccia#famiglie
vedi: grover | cifrario | pubblica

Cryptography in which a single key, known to the two parties, encrypts and decrypts. AES is its most widespread example. Ciphers of this kind are designed to be without structure, and the general quantum attack is the search for the key with Grover’s algorithm, which reduces the trials from $2^n$ to about $2^{n/2}$. The iterations must follow one another, and keys of 128 bits are still considered adequate by NIST.

```figura nome=margine momento=2
Grover’s algorithm halves the exponent of the number of trials.
```

## Post-quantum cryptography {#post-quantum}
rinvii: 8/01-minaccia#standard | 8/01-minaccia#prima | 8/01-minaccia#distinzioni
vedi: ml-kem | reticolo | bb84

Cryptography performed on ordinary computers and founded on problems for which no efficient attack is known, even a quantum one. NIST approved its first three standards in August 2024. Mosca’s inequality indicates its urgency: if the duration required of the secret and the time of the migration together exceed the wait for the machine, part of the data intercepted today will be readable. It must be distinguished from quantum key distribution, which requires quantum devices.

```figura nome=attesa momento=3
The duration of the secret and of the migration compared with the time available.
```

## Lattice {#reticolo}
rinvii: 8/02-reticoli#definizioni | 8/02-reticoli#vicino
vedi: vettore-corto | lll | lwe

Set of the combinations with integer coefficients of some independent vectors, which form a basis of it. The same lattice has infinitely many bases: with one of short and almost perpendicular vectors many problems are easily solved, with one of long and almost parallel vectors they become difficult. A public key may consist of a long basis, and the private one of a short basis of the same lattice.

```figura nome=reticolo momento=2
The two bases generate the same points.
```

## Shortest vector and closest point {#vettore-corto}
rinvii: 8/02-reticoli#definizioni | 8/02-reticoli#dimensioni | 8/02-reticoli#quantistici
vedi: reticolo | lll | lwe

The two fundamental problems on lattices. The first asks for the non-zero vector of least length, the second for the point of the lattice closest to a given point; of both, approximate versions are considered, whose difficulty depends on the quality required. In high dimension the best known algorithms, classical and quantum, have exponential cost, and the security of the main post-quantum standards rests on this fact.

```figura nome=reticolo momento=5
With the long basis the rounding leads far from the closest point.
```

## Basis reduction and the LLL algorithm {#lll}
rinvii: 8/02-reticoli#dimensioni
vedi: reticolo | vettore-corto

Procedure that transforms a basis of a lattice into one of shorter vectors, by subtracting from each of them integer multiples of the others. In two dimensions the method of Lagrange and Gauss, analogous to Euclid’s algorithm, finds the shortest basis. The algorithm published in 1982 by Arjen Lenstra, Hendrik Lenstra and László Lovász extends it to every dimension in polynomial time, with an approximation that worsens exponentially as the dimension grows.

```figura nome=accorcia momento=2
A multiple of the other is subtracted from the longer vector, without changing the lattice.
```

## Learning with errors {#lwe}
rinvii: 8/03-equazioni#problema | 8/03-equazioni#cifrare
vedi: reticolo | ml-kem | equazioni-binarie

Problem that asks to obtain a secret vector from linear equations modulo $q$ to which small random errors have been added; it is abbreviated as LWE. Without errors Gaussian elimination would be enough, and in their presence it amplifies them until all information is erased. Oded Regev proved in 2005 that solving it on average is at least as hard as some problems on lattices in the worst case.

```figura nome=quadrante momento=3
The encryption of a bit: small errors leave the result in the right zone.
```

## ML-KEM {#ml-kem}
rinvii: 8/03-equazioni#mlkem | 8/01-minaccia#standard
vedi: lwe | post-quantum | pubblica

NIST standard, published as FIPS 203 in August 2024, for establishing a common key through an intercepted channel. It is founded on learning with errors, in the version in which the numbers are replaced by polynomials with 256 coefficients modulo 3329. Bob publishes a key, Alice obtains from it a ciphertext and a secret of 32 bytes, Bob reconstructs the same secret from the ciphertext. The identity of the parties must be ascertained with a signature, for example ML-DSA.

```figura nome=matrici momento=3
The public key is formed by the matrix A and by the vector b; the secret and the error remain hidden.
```
