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
The columns of the first matrix span a parallelogram of area 1.5. The second matrix reverses the orientation and reduces the area to 1.36. The respective determinants are 1.5 and −1.36.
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

In classical mechanics the Hamiltonian is a function of the coordinates, their conjugate momenta and, in general, time. In Hamilton’s equations the derivative with respect to a momentum gives the velocity of the corresponding coordinate. The negative derivative with respect to the coordinate gives the rate of change of the momentum. In quantum mechanics the Hamiltonian is the self-adjoint operator that represents energy and governs the evolution of the state through Schrödinger’s equation. Its eigenstates have definite energies given by the corresponding eigenvalues.

```figura nome=paesaggio momento=2
Below the barrier, two distinct orbits have the same energy, one around each minimum of the potential.
```

## Liouville’s theorem {#liouville}
rinvii: meccanica/01-stato#area | meccanica/05-indeterminazione#classico_nuvola
vedi: spazio-fasi | hamiltoniana | reversibile

The flow generated by Hamilton’s equations preserves the volume of every region of phase space. For a system with one degree of freedom, such as a pendulum, this volume is the area in the plane of position and momentum. As the states in a small region evolve, the region may stretch in one direction provided that it contracts in another by just enough to preserve its area.

```figura nome=area momento=3
The pendulum has a shorter period at smaller amplitudes. The inner edge of the region moves ahead of the outer edge while the area remains 0.69.
```

## Normal mode {#modo}
rinvii: meccanica/02-onde#stazionari | algebra/07-autovalori#perle | meccanica/07-buca#corda
vedi: autovettore | fourier | stato-stazionario

In a normal mode of a system undergoing small oscillations, all displacements from equilibrium vary sinusoidally at the same frequency and their amplitudes remain in fixed ratios. When the equations of motion are linear, their general solution is a superposition of normal modes. For an ideal string fixed at both ends, the mode shapes are sinusoidal and the frequencies are integer multiples of the fundamental frequency.

```figura nome=pizzico momento=2
Superposing the modes reproduces the shape of the plucked string. Two corners travel away from the point where the string was released.
```

## Group velocity {#velocita-gruppo}
rinvii: meccanica/02-onde#gruppo | meccanica/02-onde#dispersione
vedi: pacchetto | campo

For a packet of waves with wave numbers close to a common value, the envelope travels to first order at the group velocity $d\omega/dk$ evaluated at that value. Here ω is the angular frequency and k the wave number. The phase velocity $\omega/k$ describes the motion of the crests of a single component. The dispersion relation determines the ratio of the two velocities. The group velocity is half the phase velocity for gravity waves on deep water. For a free non-relativistic electron it is twice the phase velocity and equals the velocity of the electron.

```figura nome=gruppo momento=1
The marked crest starts two wavelengths behind the centre of the packet. Its changing distance from the centre reveals the difference between the two velocities.
```

## Fermat’s principle {#fermat}
rinvii: meccanica/03-ottica#fermat | meccanica/03-ottica#stazionario | meccanica/03-ottica#maupertuis
vedi: interferenza | hamiltoniana

A light ray follows a path along which the travel time is stationary. A small change in the path with both endpoints fixed leaves the travel time unchanged to first order. For a ray passing from air into water, one can vary the point at which the ray crosses the surface. Since light travels more slowly in water, the path of least time has a shorter section in water and a longer one in air than the straight path, as prescribed by the law of refraction.

```figura nome=rifrazione momento=2
Light takes 9.729 nanoseconds along the straight line. The final path is longer but covers less distance in water and takes 9.674 nanoseconds.
```

## Schrödinger’s equation {#schroedinger}
rinvii: meccanica/04-schroedinger#costruzione | meccanica/04-schroedinger#generale | fisica/06-matrici-onde#schroedinger
vedi: hamiltoniana | stato-stazionario | esponenziale

The equation published by Erwin Schrödinger in 1926, $i\hbar\,d\ket{\psi}/dt = H\ket{\psi}$, describes the evolution of an isolated quantum system with Hamiltonian $H$. Since the equation is first order in time, specifying the Hamiltonian and the state at one instant determines the subsequent evolution. Linearity allows solutions to be superposed, and the self-adjointness of $H$ ensures that the norm and hence the total probability are conserved. For a particle on a line the equation can be written in terms of its wave function.

```figura nome=elica momento=2
Reversing the momentum reverses the winding of the helix. The distance from the axis stays the same, so the probability density is unchanged.
```

## Probability current {#corrente}
rinvii: meccanica/04-schroedinger#probabilita | meccanica/06-barriera#gradino
vedi: schroedinger | tunnel

For a particle of mass m moving on a line in a real scalar potential, the probability current is $\frac{\hbar}{m}\text{Im}(\psi^*\psi')$, where ψ is the wave function and the prime denotes a derivative with respect to position. The sign of the current gives the direction of flow. By the continuity equation, the rate of change of the probability of finding the particle in an interval equals the current at its left end minus the current at its right end. At a barrier the ratio of transmitted to incident current gives the transmission coefficient.

```figura nome=corrente momento=1
The probability density is initially higher on the left, even though the current vanishes everywhere between the walls.
```

## Stationary state and energy levels {#stato-stazionario}
rinvii: meccanica/04-schroedinger#stazionari | meccanica/07-buca#pareti | meccanica/07-buca#finita
vedi: schroedinger | quanto | modello-bohr

For a time-independent Hamiltonian a state of definite energy is stationary. As an eigenstate of the Hamiltonian it acquires only a global phase as it evolves, so the probabilities of the outcomes of any fixed measurement remain constant. For a bound particle the conditions on the wave function select a discrete set of allowed energies called levels. If the particle drops to a lower level by emitting a photon, the photon frequency is the energy difference divided by Planck’s constant $h$.

```figura nome=pareti momento=1
With walls 2 electronvolts high, the ground state has an energy of 0.229 electronvolts. The wave function extends beyond the edges of the well.
```

## Wave packet {#pacchetto}
rinvii: meccanica/05-indeterminazione#libera | meccanica/02-onde#gruppo
vedi: velocita-gruppo | indeterminazione | coerente

A wave packet is a superposition of waves of different momenta whose amplitudes and phases concentrate the probability in a region of space. For a free non-relativistic particle the centre of the packet moves at the mean velocity of the particle. Components of different momenta travel at different velocities, so a minimum-uncertainty Gaussian packet spreads over time. For a given mass, the narrower the initial packet, the greater the spread of velocities.

```figura nome=allargamento momento=3
The packets have the same mean velocity. Their widths coincide at time 6, after which the initially narrower packet is the wider one.
```

## Tunnelling {#tunnel}
rinvii: meccanica/06-barriera#barriera | meccanica/06-barriera#forma | meccanica/07-buca#doppia
vedi: corrente | stato-stazionario | superconduttori

A particle can cross a potential barrier of finite width even when its energy lies below the top of the barrier. Inside this classically forbidden region the wave function matches the external waves at the two boundaries. For a sufficiently thick rectangular barrier the transmission probability falls exponentially with thickness. The rate of decay increases with the mass and with the difference between the barrier height and the particle energy. This dependence accounts for the sensitivity of the scanning tunnelling microscope to the gap between tip and sample.

```figura nome=urto momento=3
At 19 femtoseconds the reflected wave interferes with the incident wave to the left of the barrier. The transmitted packet is visible on the right.
```

## Harmonic oscillator {#oscillatore}
rinvii: meccanica/08-oscillatore#operatori | meccanica/08-oscillatore#funzioni | meccanica/01-stato#oscillatore
vedi: coerente | quanto | superconduttori

A harmonic oscillator experiences a restoring force proportional to its displacement from equilibrium. For angular frequency ω the allowed energies are $E_n = \hbar\omega(n + \frac{1}{2})$, where n takes integer values starting at zero. The ground state energy is therefore half the spacing between successive levels. Since all transitions between adjacent levels have the same frequency, selecting the frequency of a pulse alone cannot isolate the lowest transition for use as a qubit.

```figura nome=livelli momento=3
The wave function of the second excited state has two nodes. Across the four states shown, each additional quantum introduces one more node.
```

## Coherent state {#coerente}
rinvii: meccanica/08-oscillatore#moto
vedi: oscillatore | pacchetto

A coherent state of a harmonic oscillator is an eigenstate of the annihilation operator. Its position probability density is Gaussian, with a centre that follows the classical trajectory and a width that remains equal to that of the ground state. Measurements of the number of quanta follow a Poisson distribution. Roy Glauber introduced the term coherent state in 1963 in his study of the electromagnetic field. For a single field mode these states describe oscillations that closely resemble those of a classical wave.

```figura nome=coerente momento=1
The packet centres start at rest at the same position. The width of the initially narrower packet changes during the oscillation while that of the coherent state stays constant.
```

## Gleason’s theorem {#gleason}
rinvii: meccanica/09-postulati#gleason
vedi: born | contestualita

Assign a probability to each projector independently of the measurement in which it occurs, and require the probabilities to sum to one for every complete projective measurement. In 1957 Andrew Gleason proved that in a finite-dimensional Hilbert space of dimension at least three, every such assignment follows from Born’s rule applied to a unique density operator. For a single qubit the same conditions admit other assignments.

```figura nome=terna momento=2
After rotation the probabilities rounded to two decimal places are 0, 0.22 and 0.78. The first axis is nearly perpendicular to the state vector and the squared projection onto it is about 0.0025.
```

## Quantum Zeno effect {#zenone}
rinvii: meccanica/09-postulati#zenone
vedi: misura | problema-misura | decoerenza

The quantum Zeno effect occurs when frequent measurements inhibit a transition from the initial state to an orthogonal state. For a two-level system driven by a resonant pulse, the transition probability initially grows as the square of the elapsed time. Suppose $n$ equally spaced measurements are made during a pulse of fixed duration. For many measurements the probability of observing a transition to the other level at least once falls in proportion to $1/n$. In 1990 Wayne Itano and colleagues observed this inhibition of transitions in an ensemble of beryllium ions.

```figura nome=zenone momento=2
Measuring halfway through the pulse and at its end gives a 25% chance of recording zero both times. Each curve gives the probability that all outcomes so far are zero.
```

## Spin {#spin}
rinvii: meccanica/10-spin#due_valori | meccanica/10-spin#precessione | meccanica/10-spin#due_giri
vedi: pauli | bloch | rabi

Spin is the intrinsic angular momentum of a particle. For an electron, proton or neutron a measurement of the spin component along any axis gives one of the two values $\pm\hbar/2$. Multiplying the Pauli matrices by $\hbar/2$ gives the operators for the three Cartesian components. In a constant uniform magnetic field the vector of their expectation values precesses about the direction of the field. A full turn changes the sign of the spinor while leaving all measurement probabilities unchanged.

```figura nome=precessione momento=1
When the vector makes an angle of 60° with the field, the probability of measuring positive spin along the field is 75% throughout the precession.
```

## Probability amplitude {#ampiezza}
rinvii: 1/01-cammini#regola | 1/02-qubit#ampiezze | 2/01-vettori#born
vedi: born | interferenza | fase

The probability amplitude for an outcome is a complex number whose squared modulus gives the probability of that outcome. When several paths lead to the same outcome and no degree of freedom distinguishes them, their amplitudes add. The modulus of the sum depends on the relative phases of the contributions, which can therefore be measured in interference experiments.

```figura nome=ampiezza momento=2
Turning the arrow through 120° changes the phase of the amplitude. Its modulus stays at 0.8 and the probability at 64%.
```

## Interference {#interferenza}
rinvii: 1/01-cammini#interferometro | 1/01-cammini#regola | 5/01-fourier#frequenza
vedi: ampiezza | fenditure | decoerenza

When indistinguishable paths lead to the same outcome, its probability depends on the phase differences between the path amplitudes. Interference is constructive if the probability exceeds the sum of the probabilities for the individual paths taken separately and destructive if it falls below that sum. In a two-path interferometer, two contributions of equal magnitude and opposite phase cancel. If the environment records the paths in orthogonal states, interference disappears from the output statistics.

```figura nome=interferometro momento=2
With no phase shift, the contributions at output 1 cancel and all particles reach output 0.
```

## Double-slit experiment {#fenditure}
rinvii: 1/01-cammini#storia | 1/01-cammini#classico
vedi: interferenza | decoerenza

Particles sent towards a barrier with two slits are detected at individual positions on a screen, even when they arrive one at a time. With coherent illumination of both slits, interference between the amplitudes for the two paths produces fringes in the distribution of detection points. The fringe spacing depends on the wavelength and the geometry of the apparatus. A detector that can tell with certainty which slit the particle passed through removes the fringes.

```figura nome=frange momento=4
After 1,200 detections the densest bands of points coincide with the peaks of the probability distribution plotted beside the screen.
```

## Qubit {#qubit}
rinvii: 1/02-qubit#ampiezze | 1/03-realizzazione#requisiti
vedi: ampiezza | bloch | misura

A qubit is a two-level quantum system. The term originated in a conversation between Benjamin Schumacher and William Wootters and came into wider use with Schumacher’s 1995 paper on quantum coding. Choosing two orthogonal states $\ket{0}$ and $\ket{1}$ as the computational basis, we can write any pure state of the qubit as $\alpha\ket{0} + \beta\ket{1}$ with complex amplitudes satisfying $|\alpha|^2 + |\beta|^2 = 1$. A measurement in this basis returns one bit. Repeating the measurement on many copies of the state gives estimates of the magnitudes of the amplitudes. Determining their relative phase also requires measurements in other bases.

```figura nome=bit momento=3
The components of the arrow are 3/5 and 4/5. Squaring them gives probabilities of 36% and 64% for the outcomes 0 and 1 respectively.
```

## Superposition {#sovrapposizione}
rinvii: 1/02-qubit#ampiezze | 1/02-qubit#classico | 4/01-oracoli#interrogazioni | algebra/02-spazi-basi#sovrapposizione
vedi: qubit | hadamard | misura

A pure state is in superposition with respect to a basis if more than one coefficient in its expansion in that basis is nonzero. For example, the state $(\ket{0} + \ket{1})/\sqrt{2}$ gives equally likely outcomes in the computational basis. Applying H before the measurement produces $\ket{0}$ with certainty by interference. This distinguishes the superposition from an equal mixture of the two computational basis states. In the basis formed by $\ket{+}$ and $\ket{-}$ the original state is the first basis vector.

```circuito
// Compare two H gates with and without a measurement between them.

// The qubit q evolves without an intermediate measurement.
qubit q;
// The qubit m is measured between the two H gates.
qubit m;
// The bit k stores the intermediate outcome.
bit k;
// The first H prepares q in the state |+⟩.
h q;
// The same gate prepares m in the state |+⟩.
h m;
// Measurement projects m onto a computational basis state.
k = measure m;
// The second H restores q to its initial state.
h q;
// On m the second H makes the two outcomes of a later measurement equally likely.
h m;
---
The bit k records the intermediate measurement of m. Adding final measurements of both qubits gives zero every time for q and two equally likely outcomes for m.
```

## Bloch sphere {#bloch}
rinvii: 1/02-qubit#sfera | 2/04-misura#atteso | 1/04-ambiente#traccia
vedi: qubit | fase | misto

Each pure state of a qubit corresponds to a point on the surface of the Bloch sphere, regardless of the global phase of the state vector. The poles represent $\ket{0}$ and $\ket{1}$. The height of the point determines the probabilities of the computational basis outcomes. Away from the poles, its longitude gives the relative phase of the amplitudes. Unitary operations act as rotations of the sphere. Interior points represent mixed states, with the maximally mixed state at the centre.

```figura nome=sfera momento=2
The H gate rotates the Bloch vector through half a turn about an inclined axis, taking it from the north pole to the equator, where both outcomes are equally likely.
```

## Global phase and relative phase {#fase}
rinvii: 1/02-qubit#equatore | 1/02-qubit#sfera | 3/01-leggere#versi
vedi: ampiezza | interferenza | ritorno

Multiplying all the amplitudes of a state by the same complex number of unit modulus changes its global phase and leaves the probabilities of every measurement unchanged. The relative phase of two nonzero amplitudes is the difference between their arguments. Changing it preserves the measurement probabilities in the basis used to express the amplitudes but can alter them in another basis. A Hadamard gate reveals this dependence by making the two components interfere.

```figura nome=fasi momento=3
The arrows have equal lengths and opposite directions. Their sum vanishes, so the probability of outcome 0 after H is zero.
```

## Measurement {#misura}
rinvii: 1/02-qubit#ampiezze | 2/03-osservabili#successione | 2/01-vettori#born
vedi: born | osservabile | valore-atteso

A quantum measurement yields a classical outcome with a probability given by Born’s rule. In an ideal projective measurement, conditional on the observed outcome, the new state is the normalised projection of the initial state onto the corresponding subspace. Repeating the same measurement immediately therefore gives the same outcome. In a circuit, an appropriate unitary transformation before readout in the computational basis allows a choice of measurement basis.

```figura nome=lettura momento=2
After outcome 1 the qubit occupies the second computational basis state. Another measurement in the same basis gives 1 with probability 100%.
```

## Decoherence {#decoerenza}
rinvii: 1/04-ambiente#registro | 1/04-ambiente#traccia | 1/04-ambiente#molte
vedi: interferenza | coerenza | correzione

Decoherence is the loss of interference between components of a superposition through interaction with the environment. In a two-path interferometer each path may leave the environment in a different state. For pure environment states the modulus of their inner product gives the fraction of the original fringe contrast that remains. If the states are orthogonal, the environment carries enough information to distinguish the paths with certainty and the fringes disappear even if the environment is never measured.

```figura nome=ambiente momento=3
Each interaction preserves three quarters of the preceding contrast. After two interactions nine sixteenths of the initial contrast remains, about 56%.
```

## Coherence times {#coerenza}
rinvii: 1/03-realizzazione#requisiti | 1/04-ambiente#molte
vedi: decoerenza | profondita

The relaxation time $T_1$ characterises the return of the excited state population to equilibrium. At sufficiently low temperatures the dominant process is the transition from $\ket{1}$ to $\ket{0}$. The time $T_2$ characterises the decay of coherence between the levels, which can be measured through the contrast of interference fringes. For exponential decay, after an interval of $T_2$ the contrast has fallen to about 37% of its initial value.

```figura nome=tempi momento=3
After one relaxation time of 100 microseconds the probability of finding the qubit still excited is 37%. Over the same interval the contrast has fallen to 19%.
```

## Rabi oscillations {#rabi}
rinvii: 1/03-realizzazione#rabi | meccanica/10-spin#risonanza
vedi: qubit | bloch

A resonant field of constant amplitude causes the populations of the two levels of a qubit to oscillate. If the system starts in the lower level and decoherence is negligible, the probability of finding it in the upper level after a pulse of duration t is $P(1) = \sin^2(\Omega t/2)$, where Ω is the angular Rabi frequency. On the Bloch sphere the product of this frequency and the duration gives the angle of rotation. The field phase sets the axis in the equatorial plane.

```figura nome=impulso momento=3
A pulse of area π brings the probability of finding the qubit in the upper level to 100%. Extending the pulse to 2π returns the qubit to the lower level.
```

## Superconducting qubit {#superconduttori}
rinvii: 1/03-realizzazione#superconduttori | meccanica/08-oscillatore#circuito
vedi: rabi | coerenza | ioni

In a superconducting qubit the two computational basis states usually correspond to the two lowest energy levels of a superconducting circuit. The nonlinearity of a Josephson junction makes successive level spacings unequal. A microwave pulse of suitable frequency and duration can then drive the transition between the lowest two levels while limiting excitation of higher levels. A dilution refrigerator keeps the circuit at a temperature of a few tens of millikelvin to suppress thermal excitation.

```figura nome=criostato momento=6
The processor is attached to the coldest stage of the refrigerator, at about 15 millikelvin. Thermal excitation of a 5 gigahertz qubit is unlikely at this temperature.
```

## Trapped ions {#ioni}
rinvii: 1/03-realizzazione#altre | 1/03-realizzazione#requisiti
vedi: superconduttori | coerenza

In a trapped-ion computer two internal levels of each ion represent the computational basis states. Electric fields confine the ions in a vacuum and electrostatic repulsion couples their oscillations about their equilibrium positions. A two-qubit gate can therefore couple the internal states of two ions through a shared vibrational mode, as Ignacio Cirac and Peter Zoller proposed in 1995.

```figura nome=ioni momento=3
The two laser pulses act on different ions. The collective motion of the chain couples the internal states of the two ions.
```

## Ket and bra {#ket}
rinvii: 2/01-vettori#ket
vedi: prodotto-scalare | base

In the notation introduced by Paul Dirac in 1939, the ket $\ket{\psi}$ represents a vector in state space and the bra $\bra{\psi}$ the linear functional associated with it by the inner product. In an orthonormal basis the ket is a column and the bra a row of complex conjugate coefficients. The product $\braket{\phi}{\psi}$ is a scalar, whereas $\ket{\psi}\bra{\phi}$ is an operator whose range is the line spanned by the ket if both vectors are nonzero. A normalised state vector satisfies $\braket{\psi}{\psi} = 1$.

```figura nome=braket momento=4
The coefficient 4i/5 in the ket becomes −4i/5 in the bra. The two contributions to the inner product are 9/25 and 16/25, which sum to one.
```

## Basis {#base}
rinvii: 2/01-vettori#ket | 2/01-vettori#base | algebra/02-spazi-basi#cambio
vedi: ket | misura | hadamard

A basis of a vector space is a family of vectors such that every vector in the space has a unique expansion as a linear combination of them. If the basis vectors are mutually orthogonal and have unit norm, the basis is orthonormal and defines a projective measurement. For a qubit, $\ket{0}$ and $\ket{1}$ form the computational basis, while $\ket{+}$ and $\ket{-}$ form the Hadamard basis. Each vector of either basis gives equally likely outcomes when measured in the other.

```figura nome=basi momento=2
In the Hadamard basis the squared magnitudes of the two projections of the same state vector give probabilities of 98% and 2%.
```

## Born’s rule {#born}
rinvii: 2/01-vettori#born | 1/01-cammini#storia | algebra/03-proiezioni#misura
vedi: ampiezza | misura

In 1926, in a note added to the proofs of his paper on scattering, Max Born specified that probability is proportional to the squared modulus of the amplitude. If the vectors $\ket{e_k}$ form an orthonormal basis and the state is normalised, the probability of outcome $k$ is $|\braket{e_k}{\psi}|^2$. The probabilities sum to one because the sum of the squared magnitudes of the components equals the squared norm of the state. If several basis vectors correspond to one outcome, their probabilities add.

```figura nome=quadrati momento=2
The two projections have equal length. Each square drawn on a projection has area 0.5, the probability of the corresponding outcome.
```

## Inner product and distinguishability {#prodotto-scalare}
rinvii: 2/01-vettori#ket | 2/01-vettori#distinguibilita | algebra/03-proiezioni#prodotto
vedi: ket | clonazione | bb84

For two normalised pure states, the squared modulus of their inner product $\braket{\phi}{\psi}$ gives the probability of obtaining the first state on projecting the second onto it. When the inner product vanishes, the vectors are orthogonal and a measurement in a basis containing both distinguishes them with certainty. If its modulus is one, they represent the same physical state. At intermediate values, any measurement required to identify the state from a single copy has a nonzero probability of error.

```figura nome=distinguere momento=2
For two equally likely preparations with an angle of 45° between the vectors, the optimal measurement identifies the state correctly in about 85% of trials.
```

## Unitary operator {#unitario}
rinvii: 2/02-porte#unitarieta | 2/02-porte#linearita | 2/02-porte#comporre | algebra/08-esponenziale#unitarie
vedi: hadamard | circuito | reversibile

On a finite-dimensional space a linear operator $U$ is unitary if $U^\dagger U = I$, where $U^\dagger$ is the adjoint, represented in an orthonormal basis by the conjugate transpose of the matrix. The adjoint then equals the inverse. Since a unitary operator preserves inner products, the images of an orthonormal basis form another orthonormal basis and are the columns of its matrix. Ideal quantum gates act on a register by unitary operators.

```figura nome=prodotto momento=3
The two contributions add in the first row of the Hadamard matrix and cancel in the second, giving output amplitudes of 1 and 0.
```

## Hadamard gate {#hadamard}
rinvii: 2/02-porte#linearita | 1/02-qubit#equatore | 4/02-bernstein#circuito
vedi: base | unitario | qft

The Hadamard gate H maps $\ket{0}$ to $\ket{+}$ and $\ket{1}$ to $\ket{-}$. Since it is its own inverse, it converts between the computational and Hadamard bases in both directions. Applying H to every qubit of a register prepared in $\ket{0 \ldots 0}$ produces a superposition of all computational basis strings with equal amplitudes. A second application after a change in relative phases makes the contributions interfere and can alter the distribution of outcomes.

```circuito
// The sequence HZH implements X.

// The initial state of q is |0⟩.
qubit q;
// H makes the two amplitudes equal.
h q;
// Z reverses the sign of the second amplitude.
z q;
// After H the contributions to outcome zero cancel.
h q;
---
The first H prepares two equal amplitudes and Z reverses the sign of the second. After the last H the outcome is always 1, in agreement with HZH = X.
```

## Pauli matrices {#pauli}
rinvii: 2/03-osservabili#hermitiani | 7/05-codici#errori
vedi: osservabile | stabilizzatore | sindrome

The Pauli matrices X, Y and Z are both Hermitian and unitary. Together with the identity they form a basis for the space of operators on a qubit. In the computational basis X interchanges $\ket{0}$ and $\ket{1}$, while Z reverses the sign of $\ket{1}$. Multiplying XZ by the imaginary unit gives Y. As observables the matrices have eigenvalues $\pm 1$. As gates they induce half turns about their respective axes on the Bloch sphere. Distinct Pauli matrices anticommute.

```circuito
// Compare the three Pauli gates on the same initial state.

// Each qubit starts in |0⟩.
qubit[3] q;
// H prepares each qubit in |+⟩.
h q;
// X interchanges two equal amplitudes.
x q[2];
// Y gives |−⟩ multiplied by −i.
y q[1];
// Z gives |−⟩.
z q[0];
---
Of the three identically prepared qubits, the one acted on by X remains unchanged. Y and Z give the same physical state up to a global phase.
```

## Eigenvector and eigenvalue {#autovettore}
rinvii: 2/03-osservabili#autovalori | 5/01-fourier#frequenza | algebra/07-autovalori#hermitiane
vedi: osservabile | stima-fase

A nonzero vector is an eigenvector of an operator if applying the operator is equivalent to multiplying the vector by a scalar, the eigenvalue. In $A\ket{a} = a\ket{a}$ the letter a denotes the eigenvalue and also labels the corresponding ket. If the operator represents an observable, a measurement on a normalised eigenvector returns its eigenvalue with certainty. For a unitary operator, preservation of the norm forces every eigenvalue to have unit modulus.

```figura nome=autovettori momento=3
X interchanges the coordinates of the vector. On the bisector at 45° the coordinates are equal, so the vector is an eigenvector of X with eigenvalue +1.
```

## Observable {#osservabile}
rinvii: 2/03-osservabili#hermitiani | 2/03-osservabili#successione
vedi: autovettore | valore-atteso | indeterminazione

An observable is a measurable physical quantity represented in finite dimensions by a Hermitian operator. The possible measurement outcomes are its eigenvalues, all of which are real. Each outcome corresponds to an eigenspace that may have dimension greater than one. An ideal projective measurement leaves the system in the eigenspace associated with the observed outcome. Reading a qubit in the computational basis amounts to measuring Z, with eigenvalue $+1$ assigned to bit 0 and $-1$ to bit 1.

```figura nome=magneti momento=3
The first magnet selects a definite spin component along z. The magnet aligned along x splits the selected beam into two beams of equal intensity.
```

## Compatible observables and uncertainty {#indeterminazione}
rinvii: 2/03-osservabili#compatibili | 2/04-misura#indeterminazione | fisica/07-indeterminazione#significati | meccanica/05-indeterminazione#robertson
vedi: osservabile | stabilizzatore

In finite dimensions two observables are compatible if they share an eigenbasis or, equivalently, if their operators commute. The standard deviations of the outcomes of two measurements on copies of the same state satisfy $\Delta A\,\Delta B \geq |\langle AB - BA \rangle|/2$. The lower bound depends on the state and can vanish even for incompatible observables. For example, X and Z on a single qubit anticommute, whereas the two-qubit products $X \otimes X$ and $Z \otimes Z$ commute because exchanging the factors introduces two sign changes.

```circuito
// Compare X followed by Z with Z followed by X.

// The qubit a starts at zero.
qubit a;
// The qubit b also starts at zero.
qubit b;
// X takes a to the second basis state.
x a;
// Z preserves the initial state of b.
z b;
// Z changes the sign of the only nonzero amplitude of a.
z a;
// X puts b in the same physical state as a.
x b;
---
Reversing the order of X and Z gives vectors of opposite sign. The difference is a global phase, so the readout gives 1 for both qubits.
```

## Expected value {#valore-atteso}
rinvii: 2/04-misura#atteso | 2/04-misura#precisione
vedi: osservabile | amplificazione

The expected value of an observable is the mean of its eigenvalues weighted by their probabilities. For a normalised pure state it is given by $\langle A \rangle = \bra{\psi}A\ket{\psi}$. It may differ from every possible outcome of a single measurement. An estimate is obtained by averaging the results on independently prepared copies of the same state. The standard deviation of this average falls as the inverse square root of the number of trials, so reducing it tenfold takes a hundred times as many measurements.

```figura nome=medie momento=3
After 100 measurements the observed mean is −0.52. Its standard deviation of 0.096 falls by a factor of ten when the sample grows to 10,000 measurements.
```

## Tensor product {#tensore}
rinvii: 2/05-tensore#prodotto | 2/05-tensore#criterio | algebra/09-tensori#costruzione
vedi: entanglement | circuito

The state space of a composite system is the tensor product of the state spaces of its subsystems. If two qubits are prepared independently in pure states with amplitudes $(a_0, a_1)$ and $(b_0, b_1)$, the amplitudes of their joint state in the computational basis are the four products $a_i b_j$. Combining the basis vectors of individual qubits in this way gives a basis for a register of $n$ qubits, whose state space has dimension $2^n$. Linear combinations of these basis vectors include states that cannot be factorised.

```figura nome=tensore momento=2
The second qubit has two equal amplitudes, so the columns coincide. Each column contains 0.42 and 0.57 to two decimal places.
```

## Entanglement {#entanglement}
rinvii: 2/05-tensore#criterio | 2/05-tensore#correlazione | 3/01-leggere#coppia
vedi: tensore | stati-di-bell | disuguaglianza

In 1935 Erwin Schrödinger introduced the German term *Verschränkung*, which he translated into English as *entanglement*. A pure state of two systems is entangled if its state vector cannot be written as a tensor product of two vectors, one for each system. Each system considered separately is then in a mixed state. More generally, a mixed state is entangled if it admits no decomposition into a statistical mixture of product states. Correlations between measurements on the two systems can violate a Bell inequality without allowing the observers to send signals to one another.

```figura nome=coppia momento=3
The CNOT transfers the amplitude of 10 to 11 and leaves that of 00 unchanged. In the resulting Bell state the two computational basis readings always agree.
```

## Bell’s inequality {#disuguaglianza}
rinvii: 2/05-tensore#bell | 2/05-tensore#classico
vedi: entanglement | stati-di-bell

A Bell inequality constrains correlations between the measurements of two observers in a local model whose shared variables are statistically independent of the measurement choices. In the version due to Clauser, Horne, Shimony and Holt each observer chooses between two measurements with outcomes +1 and −1. Adding three of the four correlations and subtracting the fourth gives a quantity whose absolute value cannot exceed 2. For a Bell pair and suitable measurement axes quantum mechanics predicts $2\sqrt{2}$.

```figura nome=disuguaglianza momento=2
Once the minus sign on the fourth correlation is included, each term contributes about 0.707. The sum reaches 2.83, above the local bound of 2.
```

## Mixed state and von Neumann entropy {#misto}
rinvii: 7/02-superdensa#entropia | 1/04-ambiente#traccia | 2/05-tensore#criterio | algebra/10-densita#incerte | algebra/10-densita#entropia
vedi: bloch | entropia | entanglement

A state is mixed when its density operator has more than one nonzero eigenvalue. This occurs, for example, when a preparation selects one of several distinct pure states with assigned probabilities or when only one member of a Bell pair is considered. The von Neumann entropy is obtained by applying the Shannon entropy formula to the eigenvalues of the density operator. The Bell pair is in a pure state of zero entropy, while each qubit separately has one bit of entropy.

```figura nome=misto momento=2
A Bloch vector of length 0.6 corresponds to eigenvalues 0.8 and 0.2. The entropy of the qubit is about 0.72 bits.
```

## Quantum circuit {#circuito}
rinvii: 3/01-leggere#lettura | 3/01-leggere#coppia
vedi: unitario | universale | circuito-booleano

A quantum circuit describes a sequence of operations on a register of qubits. In the diagram each horizontal line represents a qubit and the gates are read from left to right. In the corresponding matrix product, the matrix of the first gate stands on the far right because it acts first on the state vector. The circuit may include measurements whose outcomes are stored in classical bits and can determine which operations follow.

```circuito
// Measure a Bell pair in the computational basis.

// The two qubits start in 00.
qubit[2] q;
// The classical register c stores both outcomes.
bit[2] c;
// H assigns equal amplitudes to 00 and 10.
h q[1];
// CNOT transfers the amplitude of 10 to 11.
cx q[1], q[0];
// The two bits of c agree on every trial.
c = measure q;
---
H and CNOT prepare a Bell pair. Measuring the two qubits records either 00 or 11 in the classical register with equal probabilities.
```

## CNOT gate {#cnot}
rinvii: 3/01-leggere#coppia | 3/01-leggere#versi | 1/04-ambiente#registro
vedi: toffoli | entanglement | ritorno

In the computational basis a CNOT gate preserves the control bit and adds its value to the target modulo two. By linearity this rule applies to each term of a superposition. If the control has two nonzero amplitudes and the target starts at zero, the output is entangled. If the target is an eigenvector of X, the qubits remain separable. Applying H to both qubits before and after CNOT exchanges their roles.

```circuito
// Four H gates exchange the roles of the qubits in a CNOT.

// The qubit a controls the central gate.
qubit a;
// The qubit b is the target of the central gate.
qubit b;
// The first H changes the basis of a.
h a;
// The second H changes the basis of b.
h b;
// The central CNOT acts from a to b.
cx a, b;
// This H restores the computational basis on a.
h a;
// The last H completes a circuit equivalent to a CNOT from b to a.
h b;
---
Input 00 gives output 00. Inserting X on b at the start prepares 01 and gives 11, as for a CNOT with control b and target a.
```

## Toffoli gate {#toffoli}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#ausiliari
vedi: reversibile | cnot | ausiliario

A Toffoli gate has two control qubits and one target. Its action in the computational basis is $(a, b, c) \mapsto (a, b, c \oplus ab)$, where the product of the first two bits is their conjunction and ⊕ denotes addition modulo two. A target initialised to zero receives the AND of the controls, while a target initialised to one receives their NAND. Since the controls are preserved, applying the gate again restores all three original values.

```circuito
// Compute the conjunction of two control bits.

// The first control is a.
qubit a;
// The second control is b.
qubit b;
// The target r starts at zero.
qubit r;
// X sets the first control to one.
x a;
// X also sets b to one.
x b;
// With both controls at one the Toffoli gate flips r.
ccx a, b, r;
---
The two X gates set both controls to 1. The Toffoli gate flips the target from 0 to 1 and the readout gives 111.
```

## Phase gates S, T and P {#porta-di-fase}
rinvii: 1/02-qubit#equatore | 3/01-leggere#universalita | 5/01-fourier#quantistica
vedi: fase | universale | qft

A phase gate multiplies the amplitude of $\ket{1}$ by a complex number of unit modulus and leaves that of $\ket{0}$ unchanged. The argument of the factor is $\pi$ for Z, $\pi/2$ for S and $\pi/4$ for T, while P takes a specified angle. On the Bloch sphere the gate induces a rotation through this angle about the vertical axis. Angles add under composition, so repeated applications of T can implement S and Z.

```circuito
// Compare the phase shifts from two S gates and two T gates.

// The register has two qubits.
qubit[2] q;
// H makes the amplitudes of each qubit equal.
h q;
// The first S gives a phase shift of 90°.
s q[1];
// The second S brings the shift to 180°.
s q[1];
// On the other qubit the first T gives a phase shift of 45°.
t q[0];
// The second T brings the shift to 90°.
t q[0];
---
On the first qubit two S gates shift the phase by 180°, as Z does. On the second qubit two T gates shift it by 90°, as S does.
```

## Universal set of gates {#universale}
rinvii: 3/01-leggere#universalita | 0/03-circuiti#porte
vedi: porta-di-fase | cnot | gottesman-knill

A gate set is universal if it can approximate any unitary operation on a register of qubits to arbitrary accuracy up to a global phase. All single-qubit gates together with CNOT allow exact decomposition. For the finite set consisting of H, T and CNOT, the Solovay–Kitaev theorem guarantees that at fixed dimension the number of gates needed grows at most as a power of the logarithm of the reciprocal of the allowed error.

```circuito
// Combine H, T and CNOT in a two-qubit circuit.

// The register starts in 00.
qubit[2] q;
// H prepares a superposition of 00 and 10.
h q[1];
// T shifts the phase of 10 by 45°.
t q[1];
// CNOT maps 10 to 11.
cx q[1], q[0];
// The second T adds 45° to the phase of 11.
t q[0];
// CNOT restores 10 with a total phase shift of 90° relative to 00.
cx q[1], q[0];
// After H the terms 00 and 10 have equal probabilities.
h q[1];
---
The second CNOT returns the second qubit to zero. The two 45° shifts add on the first qubit and after H the outcomes 00 and 10 are equally likely.
```

## Size and depth {#profondita}
rinvii: 3/01-leggere#universalita
vedi: circuito | coerenza

The size of a circuit is its total number of gates. Its depth is the minimum number of steps needed to execute the gates subject to their dependencies, assuming each gate takes one step. Gates acting on disjoint sets of qubits can run in the same step. Estimating the running time on a device also requires the durations of individual gates and the available connections between qubits.

```circuito
// Prepare a superposition of 0000 and 1111 in three steps.

// All four qubits start at zero.
qubit[4] q;
// In the first step H acts on qubit 1.
h q[1];
// In the second step CNOT correlates qubits 1 and 2.
cx q[1], q[2];
// In the third step qubit 2 controls the flip of qubit 3.
cx q[2], q[3];
// In the same step qubit 1 controls the flip of qubit 0.
cx q[1], q[0];
---
H and the first CNOT take two steps. The last two CNOT gates act on disjoint pairs and share the third step, giving four gates in all.
```

## Phase kickback {#ritorno}
rinvii: 3/01-leggere#versi | 3/03-deutsch#deutsch | 6/01-quattro#operazioni
vedi: fase | oracolo | deutsch-jozsa

If the target of a controlled gate is an eigenvector of the operation, its state is unchanged and the eigenvalue multiplies the amplitude of the term in which the control is one. For a control in superposition this factor can change its relative phase. For example, $\ket{-}$ is an eigenvector of X with eigenvalue $-1$. With the target in this state, a Boolean oracle reverses the sign of the amplitudes of those inputs for which the function returns one.

```figura nome=deutsch momento=2
When the function always returns 1, both amplitudes change sign. After H the amplitude of outcome 0 is −1 and the function is identified as constant with certainty.
```

## Auxiliary qubit {#ausiliario}
rinvii: 3/02-reversibile#ausiliari | 3/02-reversibile#pulire
vedi: reversibile | decoerenza | oracolo

An auxiliary qubit provides working space for a computation and is often prepared in $\ket{0}$. If it retains information that distinguishes inputs in a superposition, it can reduce interference between the corresponding terms. To restore the auxiliary qubits while preserving the result, Bennett’s procedure adds the function value bit by bit modulo two to a separate register initially set to zero. It then retraces the computation, applying the inverse of each gate in reverse order.

```figura nome=pulizia momento=4
After XOR writes the result, the inverse block restores the auxiliary qubits to zero while preserving the input and the result register.
```

## Deutsch–Jozsa algorithm {#deutsch-jozsa}
rinvii: 3/03-deutsch#jozsa | 3/03-deutsch#deutsch | 3/03-deutsch#confronto
vedi: ritorno | oracolo | bernstein-vazirani

A Boolean function of $n$ bits is promised to be either constant or balanced, meaning that in the latter case it returns one on half the inputs. David Deutsch posed the one-bit problem in 1985 and extended it to several bits with Richard Jozsa in 1992. The algorithm distinguishes the two cases with one oracle query. After the final Hadamard gates the amplitude of the all-zero string is the mean of the signs associated with the function values. Its magnitude is one for a constant function and zero for a balanced one. An exact deterministic classical algorithm needs $2^{n-1} + 1$ evaluations in the worst case.

```circuito
// Apply the Deutsch–Jozsa algorithm to two-bit XOR.

// The two qubits of a encode the input.
qubit[2] a;
// The qubit b is the oracle target.
qubit b;
// The register c stores the final reading of a.
bit[2] c;
// X sets the target to one.
x b;
// The two H gates give all four inputs equal amplitudes.
h a;
// H prepares b in |−⟩ for phase kickback.
h b;
// The first CNOT changes the signs of 10 and 11.
cx a[1], b;
// The second changes the sign of 01 and restores the sign of 11.
cx a[0], b;
// After the two H gates the contributions add only for 11.
h a;
// The measurement gives 11 and identifies the function as balanced.
c = measure a;
---
For two-bit XOR the oracle reverses the signs of 01 and 10. The final Hadamard gates give 11 with certainty, identifying the function as balanced.
```

## Oracle and queries {#oracolo}
rinvii: 4/01-oracoli#interrogazioni | 4/01-oracoli#relativizzazione | 3/02-reversibile#forma
vedi: ritorno | vantaggio | limite

An oracle gives access to a function without revealing how it is implemented. In the quantum model a query can be represented by the unitary operator $U_f\ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)}$, which preserves the input and adds the function value to the contents of the second register bit by bit modulo two. For a given computational model and error bound on each input, the query complexity is the minimum number of calls sufficient to solve the problem in the worst case.

```figura nome=oracolo momento=4
With the second register initially at zero, the oracle writes 1 in that register only in the term with input 11.
```

## The class BQP {#bqp}
rinvii: 4/01-oracoli#calcolabilita | 4/01-oracoli#fisica | 8/04-conclusione#vantaggi
vedi: bpp | p-np | vantaggio

BQP is the class of decision problems for which a quantum algorithm gives the correct answer on every input with probability at least two thirds in time polynomial in the input length. The threshold is conventional because independent repetitions followed by a majority vote can reduce the error probability. BQP contains BPP because quantum computation can simulate classical probabilistic computation. Its inclusion in PSPACE follows from the existence of a classical simulation using polynomial space.

```figura nome=quantistiche momento=4
The regions show that P is contained in BPP, BPP in BQP and BQP in PSPACE. For each inclusion it remains open whether the two classes coincide.
```

## Bernstein–Vazirani algorithm {#bernstein-vazirani}
rinvii: 4/02-bernstein#circuito | 4/02-bernstein#problema | 4/02-bernstein#caso
vedi: oracolo | hadamard | simon

The Bernstein–Vazirani problem asks for a string $s$ of $n$ bits given an oracle for the function $f(x) = s \cdot x$, with the inner product taken modulo two. An exact classical algorithm requires $n$ queries, one for each bit when the standard basis vectors are used as inputs. In the quantum algorithm a single query changes the sign of each amplitude whose input has inner product one with $s$. The final Hadamard gates concentrate all the probability on outcome $s$.

```figura nome=segni momento=2
For the string 101 the signs change on 001, 011, 100 and 110, the inputs whose first and last bits differ.
```

## Simon’s algorithm {#simon}
rinvii: 4/03-simon#circuito | 4/03-simon#limite | 4/03-simon#significato
vedi: equazioni-binarie | sottogruppo | shor

In Simon’s problem a nonzero string $s$ determines the pairs of inputs on which a function takes the same value. For each input $x$ the only other input with that value is $x \oplus s$, where addition is bitwise modulo two. Each run of the quantum circuit returns a string orthogonal to $s$ under the binary inner product. To recover the unknown string with error probability at most one third, a number of queries proportional to the input length $n$ suffices. The worst-case query complexity for a probabilistic classical algorithm is of order $2^{n/2}$.

```figura nome=collisioni momento=4
The first three classical queries have returned distinct values. This already rules out any string that would pair two of the inputs examined so far.
```

## Binary equations {#equazioni-binarie}
rinvii: 4/03-simon#equazioni | algebra/12-bit#eliminazione
vedi: simon | lwe

In a system of linear equations over the binary field, coefficients and unknowns take values zero or one and arithmetic is modulo two. In Simon’s algorithm each measurement gives an equation $s \cdot y = 0$. If it is independent of the preceding equations, the number of solutions halves when the zero string is included. For strings of length n, $n - 1$ independent equations leave two solutions, only one of which is nonzero. Gaussian elimination finds it in polynomial time.

```figura nome=candidati momento=2
The outcome 010 forces the middle bit to be zero. Of the seven nonzero strings only 001, 100 and 101 remain possible.
```

## Hidden subgroup problem {#sottogruppo}
rinvii: 4/03-simon#significato | 5/02-periodo#classico
vedi: simon | periodo | reticolo

A function on a group is constant on each coset of a subgroup and takes distinct values on different cosets. The hidden subgroup problem asks which subgroup has this property, given oracle access to the function. In Simon’s problem the group consists of strings of a given length under bitwise addition modulo two. The subgroup consists of the zero string and the unknown string, so each coset contains two inputs.

```circuito
// Run the Simon circuit for the string 11.

// Register a holds the two input bits.
qubit[2] a;
// Qubit b receives the function value.
qubit b;
// The classical register c records the measurement of a.
bit[2] c;
// The H gates prepare all four inputs with equal amplitudes.
h a;
// The first CNOT adds the left bit to b.
cx a[1], b;
// The second adds the right bit to complete the parity calculation.
cx a[0], b;
// The H gates make terms with the same value of b interfere.
h a;
// The strings 00 and 11 each have probability 1/2.
c = measure a;
---
XOR is zero on 00 and 11 and one on 01 and 10. Measuring the input register after the last two H gates gives 00 and 11 with equal probabilities.
```

## Quantum advantage {#vantaggio}
rinvii: 8/04-conclusione#vantaggi | 8/04-conclusione#esperimento | 4/01-oracoli#relativizzazione
vedi: bqp | oracolo | limite

A quantum algorithm has an advantage over a classical procedure if it uses fewer resources for the same task and required success probability. The scope of the comparison depends on the resource and the classical procedures considered. In the query model a lower bound can apply to every classical algorithm with access to the same oracle. An experimental comparison of running times concerns the particular algorithms, machines and input sizes tested.

```figura nome=vantaggio momento=3
The curves show how query counts grow in Simon’s problem up to constant factors. At 12 bits the plotted values are 64 for classical computation and 12 for quantum computation.
```

## Discrete Fourier transform {#fourier}
rinvii: 5/01-fourier#discreta | 5/01-fourier#quantistica | algebra/04-fourier#finita
vedi: qft | periodo

The discrete Fourier transform expresses a sequence of $Q$ complex numbers as a combination of periodic oscillations. Each coefficient is a weighted sum of the data with phase factors whose arguments advance by a fixed step between consecutive positions. The convention determines the sign of the phases and the normalisation factor. If the sequence has period $r$ and contains an integer number of periods, only coefficients at multiples of $Q/r$ can be nonzero. For lengths that are powers of two the Cooley–Tukey algorithm takes on the order of $Q \log Q$ operations.

```figura nome=fasori momento=2
With eight positions and input index 1, the phase advances by 45° at each successive index. All eight amplitudes have the same magnitude.
```

## Quantum Fourier transform {#qft}
rinvii: 5/01-fourier#quantistica | 5/01-fourier#frequenza | 5/01-fourier#classico
vedi: fourier | stima-fase | porta-di-fase

The quantum Fourier transform, or QFT, is the unitary operator that applies the normalised discrete Fourier transform to the amplitudes of a register. On $n$ qubits its decomposition into Hadamard gates, controlled phase rotations and swaps takes approximately $n^2/2$ gates. The $2^n$ output amplitudes describe the state of the register. A measurement in the computational basis returns a single index with probability equal to the squared magnitude of the corresponding amplitude.

```circuito
// Apply the quantum Fourier transform to 000.

// Register q contains three qubits initially at zero.
qubit[3] q;
// The first H acts on the most significant bit.
h q[2];
// The middle bit controls a quarter turn.
cp(pi/2) q[1], q[2];
// The least significant bit controls an eighth of a turn.
cp(pi/4) q[0], q[2];
// The second H acts on the middle bit.
h q[1];
// The least significant bit also controls this quarter turn.
cp(pi/2) q[0], q[1];
// The final H completes the uniform superposition.
h q[0];
// The swap reverses the order of the three qubits.
swap q[0], q[2];
---
For initial state 000 the three H gates produce eight equal amplitudes. The controlled phases have no effect on this input and the final swap reorders the qubits.
```

## Phase estimation {#stima-fase}
rinvii: 5/01-fourier#frequenza | 5/02-periodo#schema | 6/03-amplificazione#stima
vedi: qft | autovettore | shor

Given an eigenvector of a unitary operator, phase estimation determines the fraction of a turn $\phi$ in its eigenvalue $e^{2\pi i\phi}$. Controlled powers of the operator introduce relative phases in the control register proportional to the exponents. The inverse Fourier transform converts these phases into a distribution over computational basis indices. A register of $n$ qubits gives the exact fraction of a turn if $\phi$ is a multiple of $2^{-n}$. Otherwise the probability is concentrated on the indices representing the nearest fractions.

```circuito
// Estimate the phase of T to three binary digits.

// Register a holds the three control qubits.
qubit[3] a;
// Qubit v will hold an eigenvector of T.
qubit v;
// Classical register c stores the estimate.
bit[3] c;
// X prepares v in the state |1⟩.
x v;
// Three H gates give all eight indices equal amplitudes.
h a;
// Qubit 0 controls T.
cp(pi/4) a[0], v;
// Qubit 1 controls the square of T.
cp(pi/2) a[1], v;
// Qubit 2 controls the fourth power of T.
cp(pi) a[2], v;
// Swapping the outer qubits starts the inverse transform.
swap a[0], a[2];
// The first H determines the digit on qubit 0.
h a[0];
// Subtract the contribution of qubit 0 from the phase of qubit 1.
cp(-pi/2) a[0], a[1];
// The second H determines the digit on qubit 1.
h a[1];
// Subtract the contribution of qubit 0 from the phase of qubit 2.
cp(-pi/4) a[0], a[2];
// Subtract the contribution of qubit 1 as well.
cp(-pi/2) a[1], a[2];
// The final H determines the digit on qubit 2.
h a[2];
// The outcome 001 represents one eighth of a turn.
c = measure a;
---
On the second basis state the T gate gives a phase shift of one eighth of a turn. Three control qubits yield 001 with certainty.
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

Grover’s algorithm searches for one of $M$ elements satisfying a condition in a set of $N$ elements. When the number of solutions is known, a number of queries of order $\sqrt{N/M}$ suffices to find one with high probability. Starting from the uniform superposition, each iteration combines two reflections, one due to the oracle and the other to the diffuser. Their composition rotates the state through a fixed angle in the plane spanned by the uniform superpositions of solutions and of all other elements. The success probability begins to fall once it passes its first maximum.

```figura nome=rotazione momento=3
With one solution among eight elements, the angle increases from 20.7° to 62.1° in the first iteration. It is measured from the direction of the uniform superposition of the other seven elements.
```

## Diffuser {#diffusore}
rinvii: 6/01-quattro#operazioni | 6/01-quattro#diffusore
vedi: grover | amplificazione

In Grover’s algorithm the diffuser reflects the state about the direction of the uniform superposition. In the computational basis it reflects each amplitude about the arithmetic mean of all the amplitudes according to $a_x \mapsto 2\bar{a} - a_x$. The mean is taken after the oracle acts. At the first iteration with a unique solution, the sign change introduced by the oracle causes the diffuser to increase the amplitude of the solution at the expense of the others.

```figura nome=media momento=3
The red line marks the mean. After reflection the solution has amplitude about 0.884 and probability 78.1%.
```

## Optimality of the search {#limite}
rinvii: 6/02-rotazione#limite | 8/04-conclusione#vantaggi
vedi: grover | oracolo | vantaggio

In unstructured search the only information available comes from an oracle that reports whether an element satisfies a specified condition. With a unique solution among $N$ elements and a required success probability of at least two thirds on every instance, the worst-case number of queries has a lower bound of order $\sqrt{N}$ even for quantum algorithms. This bound, proved by Charles Bennett, Ethan Bernstein, Gilles Brassard and Umesh Vazirani, matches the cost of Grover’s algorithm up to constant factors.

```figura nome=tentativi momento=3
With one solution among 64 elements, the success probability of Grover’s algorithm reaches its first maximum of about 99.7% after six iterations.
```

## Amplitude amplification {#amplificazione}
rinvii: 6/03-amplificazione#generale | 6/03-amplificazione#stima | 6/03-amplificazione#esatta
vedi: grover | valore-atteso | stima-fase

Amplitude amplification extends Grover’s method to a unitary circuit that prepares a state from which a measurement yields a solution with probability $p$. When the initial probability is small and known, on the order of $1/\sqrt{p}$ applications of the circuit and its inverse suffice to raise the success probability to a high value. Independent trials of preparation and measurement take an average of $1/p$ attempts until the first success. The saving comes from rotating the state towards the solution subspace through an angle per iteration determined by $p$.

```figura nome=amplifica momento=2
The first iteration increases the angle from about 18.4° to 55.3°. The success probability rises from 10% to 67.6%.
```

## No-cloning theorem {#clonazione}
rinvii: 7/01-bb84#clonazione | 3/02-reversibile#ausiliari
vedi: prodotto-scalare | bb84 | teletrasporto

The no-cloning theorem rules out a single physical operation that would always produce two perfect copies of any pure state supplied in one copy. For two distinct nonorthogonal states the magnitude of the inner product lies strictly between zero and one. A unitary operation preserves this magnitude, whereas for two copies of each state the magnitude would be squared. An operation tailored to a given orthonormal basis can copy its basis states.

```figura nome=copia momento=3
With the target initially at zero, CNOT copies computational basis values. For control state |+⟩ the output pair has nonzero amplitudes only for 00 and 11.
```

## BB84 {#bb84}
rinvii: 7/01-bb84#protocollo | 7/01-bb84#eve | 7/01-bb84#ipotesi
vedi: clonazione | cifrario | prodotto-scalare

BB84, proposed by Charles Bennett and Gilles Brassard in 1984, distributes a key using a quantum channel and an authenticated classical channel. For each random bit Alice chooses one of two bases at random and sends the corresponding qubit to Bob. Bob independently chooses the basis for his measurement. By publicly comparing bases they retain only the bits at positions where their choices agree. The resulting sequence is the sifted key. If the estimated error rate permits, Alice and Bob reconcile the discrepancies and compress the resulting sequence to obtain the final key.

```figura nome=fotoni momento=3
In the eight ideal transmissions shown, the bases agree at five positions. Alice and Bob have identical bits at these positions.
```

## Bell states {#stati-di-bell}
rinvii: 7/02-superdensa#quattro | 2/05-tensore#criterio
vedi: entanglement | superdensa | teletrasporto

The four Bell states form an orthonormal basis for two qubits and all have maximal entanglement. Starting from 00, an H gate on the first qubit followed by a CNOT controlled by that qubit prepares $(\ket{00} + \ket{11})/\sqrt{2}$. Applying X or Z to the first qubit changes the parity of the two bits or the relative sign of the amplitudes respectively. These two properties distinguish the four states. Reversing the preparation circuit and measuring in the computational basis identifies the state.

```figura nome=quartetto momento=2
Z reverses the sign of the amplitude of 11. The new state is orthogonal to the original one even though the probabilities of reading 00 and 11 remain equal.
```

## Dense coding {#superdensa}
rinvii: 7/02-superdensa#quattro | 7/02-superdensa#entropia
vedi: stati-di-bell | teletrasporto

Superdense coding, proposed by Charles Bennett and Stephen Wiesner in 1992, allows Alice to transmit two classical bits by sending a single qubit provided she already shares a Bell pair with Bob. Depending on the message, Alice chooses one of four operations on her qubit that map the pair to the four Bell basis states. Once Bob receives Alice’s qubit he has both members of the pair and can distinguish the four messages by a joint measurement. The cost of distributing the pair before the message is chosen is accounted for separately.

```figura nome=superdensa momento=3
For message 11 Alice applies X and Z to her qubit and sends it to Bob. His measurement also involves the qubit he held before transmission.
```

## Quantum teleportation {#teletrasporto}
rinvii: 7/03-teletrasporto#protocollo | 7/03-teletrasporto#due_bit | 7/03-teletrasporto#applicazioni
vedi: stati-di-bell | clonazione | scambio

Quantum teleportation transfers the state of a qubit from Alice to Bob using a shared Bell pair and two classical bits. Alice measures the qubit to be transferred and her member of the pair in the Bell basis. Each of the four equally likely outcomes specifies the operation Bob must apply to reconstruct the state on his qubit. The original state is no longer available to Alice. Until Bob learns the outcome his state is maximally mixed, independent of the state being transferred.

```figura nome=teletrasporto momento=4
For outcome 10 the second amplitude of Bob’s qubit has changed sign. On receiving the two bits Bob applies Z and restores the original state.
```

## Entanglement swapping {#scambio}
rinvii: 7/03-teletrasporto#applicazioni
vedi: teletrasporto | bb84

Consider two independently prepared Bell pairs. A joint Bell basis measurement on one qubit from each pair leaves the other two, which have never interacted, in a Bell state determined by the outcome. Once the outcome is known, a local correction can produce the same Bell state in every case. Quantum repeaters use entanglement swapping to distribute entanglement between the outer ends of adjacent sections of a communication line.

```circuito
// Prepare a Bell pair on the outer qubits by measuring the inner ones.

// The four qubits will form two pairs.
qubit[4] q;
// Register c stores the Bell measurement outcome.
bit[2] c;
// H prepares qubit 3 in |+⟩.
h q[3];
// The first CNOT prepares a Bell pair on qubits 3 and 2.
cx q[3], q[2];
// H prepares qubit 1 in |+⟩.
h q[1];
// The second CNOT prepares a Bell pair on qubits 1 and 0.
cx q[1], q[0];
// CNOT transfers the parity of the inner qubits to qubit 1.
cx q[2], q[1];
// H makes the relative sign measurable on qubit 2.
h q[2];
// Bits c[0] and c[1] record the parity and sign respectively.
c[0:1] = measure q[1:2];
// For odd parity X flips qubit 0.
if (c[0]) x q[0];
// For a negative sign Z restores the positive sign.
if (c[1]) z q[0];
---
Measuring qubits 2 and 1 gives four equally likely outcomes. The corrections on qubit 0 prepare qubits 3 and 0 in the same Bell state in all four cases.
```

## SWAP test {#swap-test}
rinvii: 7/01-bb84#clonazione | 2/01-vettori#distinguibilita
vedi: prodotto-scalare | ausiliario

The SWAP test estimates the squared magnitude of the inner product of two pure states. An auxiliary qubit prepared in a uniform superposition controls a swap of the two registers. After a Hadamard gate on the auxiliary qubit the probability of reading zero is $(1 + |\braket{\phi}{\psi}|^2)/2$. Identical states always give zero, whereas orthogonal states give equally likely outcomes. Estimating the magnitude of the inner product requires repeating the test on several identically prepared pairs of states.

```circuito
// Run the SWAP test on |0⟩ and |+⟩.

// Auxiliary qubit e controls the swap.
qubit e;
// Qubit a remains in |0⟩.
qubit a;
// Qubit b will hold the second state.
qubit b;
// Bit c records the auxiliary measurement.
bit c;
// H prepares b in |+⟩.
h b;
// H makes the two control values equally likely.
h e;
// The swap of a and b acts only in the term with control one.
cswap e, a, b;
// H makes the contributions with and without a swap interfere.
h e;
// The probability of recording zero is 3/4.
c = measure e;
---
For |0⟩ and |+⟩ the squared magnitude of the inner product is 1/2, so the probability of reading zero on the auxiliary qubit is 3/4.
```

## Quantum error correction {#correzione}
rinvii: 7/04-sindrome#codice | 7/04-sindrome#continuo | 7/05-codici#errori
vedi: sindrome | stabilizzatore | soglia

Quantum error correction protects information by encoding a logical qubit in a subspace of the state space of several physical qubits. Check measurements allow a correction to be chosen without revealing the amplitudes of the logical state. For instance, in the three-qubit code the parities of two pairs of qubits locate a single bit flip so that it can be corrected. Peter Shor in 1995 and Andrew Steane in 1996 proposed early codes capable of correcting an arbitrary error on one qubit.

```circuito
// Encode one qubit to protect it against a single bit flip.

// Qubit 2 holds the data and the other two start at zero.
qubit[3] q;
// The rotation prepares amplitudes √3/2 and 1/2 on qubit 2.
ry(pi/3) q[2];
// The first CNOT transfers the amplitude of 100 to 110.
cx q[2], q[1];
// The second transfers it to 111 while preserving the amplitude of 000.
cx q[2], q[0];
---
The initial rotation prepares amplitudes √3/2 and 1/2. The two CNOT gates assign them to 000 and 111 respectively, giving probabilities 3/4 and 1/4.
```

## Syndrome {#sindrome}
rinvii: 7/04-sindrome#sindrome | 7/05-codici#controlli
vedi: correzione | stabilizzatore | steane

The syndrome is the sequence of outcomes of the check measurements of a code. In the three-qubit code, assuming at most one bit flip, the parities of two pairs distinguish no error from each of the three possible single flips. These parities are independent of the amplitudes of the encoded state. The correspondence between syndromes and errors depends on the noise assumptions, since two flips can give the same syndrome as a single flip on the third qubit.

```figura nome=sindrome momento=3
The middle qubit q1 belongs to both pairs. Flipping it changes both parities and gives syndrome 11.
```

## Stabilizer {#stabilizzatore}
rinvii: 7/05-codici#controlli
vedi: pauli | sindrome | gottesman-knill

A Pauli operator stabilizes a state if it leaves that state unchanged. In a stabilizer code the code space is the common +1 eigenspace of a set of commuting Pauli operators. Measuring them on an encoded state therefore gives +1 for each operator regardless of the logical data. A Pauli error that anticommutes with a check changes its outcome to −1. Together the outcomes form the syndrome.

```circuito
// Measure the stabilizer Z ⊗ Z of a Bell pair.

// Register q contains the two data qubits.
qubit[2] q;
// Auxiliary qubit m starts at zero.
qubit m;
// Bit c records the parity.
bit c;
// H prepares qubit 1 in |+⟩.
h q[1];
// CNOT prepares a superposition of 00 and 11.
cx q[1], q[0];
// Add the value of qubit 1 to m modulo two.
cx q[1], m;
// The second addition leaves the parity of both qubits in m.
cx q[0], m;
// Measurement gives zero and preserves the Bell pair.
c = measure m;
---
The terms 00 and 11 of the Bell pair both have parity zero. The auxiliary qubit always gives zero, corresponding to eigenvalue +1 of Z ⊗ Z.
```

## Steane code {#steane}
rinvii: 7/05-codici#steane
vedi: sindrome | correzione | superficie

The Steane code encodes one logical qubit in seven physical qubits and corrects an arbitrary error on one of them. The three parity checks of the classical Hamming code specify the sets of qubits on which three products of Z matrices and three products of X matrices are measured. The former detect bit flips and the latter phase flips. A logical CNOT between two blocks applies a CNOT to each pair of corresponding physical qubits.

```figura nome=steane momento=3
Qubit 4 belongs to the regions of checks M2 and M0. An error that reverses both outcomes gives 101 when the checks are read in the order M2, M1, M0.
```

## Surface code {#superficie}
rinvii: 7/05-codici#superficie
vedi: soglia | stabilizzatore | correzione

In the surface code qubits occupy the vertices of a grid and the checks are local products of X or Z operators. In the rotated planar version each check involves four data qubits in the interior and two at the boundary. For odd distance $d$ and ideal syndrome measurements, the code corrects up to $(d-1)/2$ errors on distinct qubits. With one auxiliary qubit per check, a square grid needs a total of $2d^2 - 1$ physical qubits per logical qubit.

```figura nome=superficie momento=2
At distance three there are nine data qubits and eight measurement qubits. An X error on the central qubit changes the outcomes of the two neighbouring Z checks.
```

## Threshold and logical qubit {#soglia}
rinvii: 7/05-codici#superficie | 1/03-realizzazione#classico
vedi: superficie | correzione

A logical qubit is a unit of quantum information encoded in several physical qubits. For a given noise model and correction procedure, the threshold is the physical error rate below which increasing the code distance can reduce the logical error rate. In the surface code experiment reported by Google Quantum AI in 2024 the estimated reduction in logical error per cycle was a factor of 2.14 for each increase of two in code distance.

```figura nome=soglia momento=1
In the model shown the physical error rate is two thirds of the threshold. Increasing the distance from 3 to 5, from 5 to 7 and from 7 to 9 reduces the logical error by a factor of 1.5 each time.
```

## Gottesman–Knill theorem {#gottesman-knill}
rinvii: 3/01-leggere#classico
vedi: stabilizzatore | universale | entanglement

The Gottesman–Knill theorem states that a classical computer can simulate in polynomial time a circuit that starts in a computational basis state, applies Clifford gates generated by H, S and CNOT, and measures in the computational basis. The simulation tracks a set of generators of the stabilizer of the state. Since these circuits can entangle many qubits, the presence of entanglement alone does not guarantee a quantum advantage.

```circuito
// Prepare an entangled state of three qubits using Clifford gates.

// The register starts in 000.
qubit[3] q;
// H prepares a superposition of 000 and 100.
h q[2];
// S multiplies the amplitude of 100 by i.
s q[2];
// The first CNOT transfers this amplitude to 110.
cx q[2], q[1];
// The second transfers it to 111 and preserves the 90° phase shift.
cx q[1], q[0];
---
S introduces a relative phase of 90° that both CNOT gates preserve. The only possible outcomes are 000 and 111, each with probability 1/2.
```

## Public-key cryptography {#pubblica}
rinvii: 8/01-minaccia#famiglie | 0/05-informazione#computazionale
vedi: rsa | unidirezionale | ml-kem

In public-key cryptography each holder has a pair of keys, one public and one private, whose use depends on the service required. To send a confidential message to Bob, Alice encrypts it with his public key. Bob decrypts it with the corresponding private key. If Alice wants to sign a document, she generates a signature with her private signing key and Bob verifies it with Alice’s public key.

```figura nome=chiavi momento=3
Alice has obtained Bob’s public key and uses it to encrypt the message. Bob decrypts it with the private key that he keeps to himself.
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

Post-quantum cryptography develops cryptographic systems that run on classical computers and are designed to protect communications even against adversaries with quantum computers. In August 2024 NIST published its first three standards, one for key encapsulation and two for digital signatures. To plan migration, Mosca’s criterion compares the estimated time available with the sum of two durations, the transition time and the period for which the data must remain confidential.

```figura nome=attesa momento=3
A six-year migration and a ten-year confidentiality requirement give a planning horizon of 16 years. In the example the estimated time available is 10 years.
```

## Lattice {#reticolo}
rinvii: 8/02-reticoli#definizioni | 8/02-reticoli#vicino
vedi: vettore-corto | lll | lwe

A lattice is the set of all integer linear combinations of a family of linearly independent vectors in a Euclidean space. These vectors form a basis of the lattice. In the plane two independent vectors determine a parallelogram whose translates by lattice vectors cover the plane without overlapping interiors. Different bases of the same lattice may give parallelograms of different shapes, all of the same area.

```figura nome=reticolo momento=2
The two pairs of vectors have different lengths and angles. Their integer linear combinations give the same points in the plane.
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

ML-KEM is the key encapsulation mechanism specified by NIST in FIPS 203, published in August 2024. Bob makes his public encapsulation key available. With this key Alice generates a 32-byte shared secret and a ciphertext that she sends to Bob. Bob uses his private decapsulation key to recover the same secret from the ciphertext. Authenticating the public key allows Alice to verify that the key she uses belongs to Bob.

```figura nome=matrici momento=3
In the algebraic representation shown, A and b are public. The diagram shows the relation between the quantities, while the standard specifies the key format.
```
