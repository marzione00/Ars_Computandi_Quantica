## Turing machine {#macchina-di-turing}
rinvii: 0/01-decisione#macchina | 0/02-automi#gerarchia | 4/01-oracoli#fisica
vedi: arresto | church-turing | automa

Model of computation introduced by Alan Turing in 1936, consisting of an unlimited tape divided into cells, a head that reads one cell at a time and a finite table of rules. According to the internal state and to the symbol read, each rule fixes the symbol to be written, the movement of the head and the next state. A universal machine receives on its tape the description of another machine and reproduces its behaviour, and the distinction between computer and program rests on this possibility.

```figura nome=macchina momento=3
A machine with three states that computes the successor of a binary number.
```

## Halting problem {#arresto}
rinvii: 0/01-decisione#arresto
vedi: macchina-di-turing | riduzione

Problem that asks to establish, given a machine and an input, whether the computation comes to an end. No algorithm solves it in all cases: if one existed, it would be possible to build a machine that, applied to its own description, halts if and only if it does not halt. The argument is Cantor’s diagonal one, and undecidability passes by reduction to many other problems. A quantum computer, which a Turing machine can simulate, meets the same limit.

```figura nome=diagonale momento=4
The row of D is obtained by inverting the diagonal, and differs from every row of the table.
```

## Church–Turing thesis {#church-turing}
rinvii: 0/01-decisione#tesi | 4/01-oracoli#fisica | 8/04-conclusione#tesi
vedi: macchina-di-turing | bqp

Statement according to which the functions computable by an effective procedure are those computable by a Turing machine. It is not a theorem, because one of its two terms is an intuitive notion. Its extended version concerns the cost, and holds that every physically realisable model can be simulated with a polynomial increase in time: quantum computing leaves the first formulation intact and calls the second into question.

```figura nome=storia momento=4
The stages in the history of computation, from the definition of computability to the post-quantum standards.
```

## Formal language {#linguaggio}
rinvii: 0/02-automi#linguaggi | 0/02-automi#gerarchia
vedi: automa | macchina-di-turing

Set of finite words composed with the symbols of an alphabet. A problem whose answer is yes or no is identified with the language of the words for which the answer is affirmative, and solving it means recognising whether a word belongs to it. The Chomsky hierarchy arranges languages in four levels, according to the memory that the machine recognising them must have.

```figura nome=linguaggi momento=3
The four levels of the Chomsky hierarchy, with the kind of memory that each requires.
```

## Finite automaton {#automa}
rinvii: 0/02-automi#automi
vedi: linguaggio | macchina-di-turing

Machine that reads a word from left to right, one symbol at a time, and keeps as its only memory the state in which it finds itself, chosen from a finite set. The word is accepted when the reading ends in one of the states designated for this purpose. The limited memory has provable consequences: no automaton recognises, for example, the words formed by a certain number of zeros followed by the same number of ones.

```figura nome=automa momento=4
The automaton that computes the remainder of the division by 3 of a number written in base two.
```

## Nondeterministic, probabilistic, quantum machine {#nondeterminismo}
rinvii: 0/02-automi#nondeterminismo | 0/04-complessita#caso
vedi: bpp | interferenza | p-np

Three extensions of the deterministic machine, in which a configuration may have several successors. In the first a word is accepted when at least one favourable path exists; in the second a probability is assigned to each path and the contributions are added; in the third a complex amplitude corresponds to each path, and the contributions may cancel. The opinion that a quantum computer tries every possibility and chooses the right one confuses the third notion with the first.

```figura nome=percorsi momento=3
The same four paths, interpreted according to the three notions.
```

## Reduction {#riduzione}
rinvii: 0/01-decisione#arresto | 0/04-complessita#np | 5/04-rsa#fattori
vedi: arresto | p-np | shor

Procedure that transforms every instance of a problem A into an instance of a problem B with the same answer. A solution of B then provides one of A, and the difficulty of A passes to B. Reductions prove the undecidability of many problems starting from that of halting, define the NP-complete problems, and in Shor’s algorithm connect factoring with the search for a period.

```figura nome=riduzione momento=2
The question of problem A is translated, and the answer is given by the procedure for B.
```

## Boolean circuit {#circuito-booleano}
rinvii: 0/03-circuiti#porte
vedi: circuito | universale

Network without cycles, made of gates that receive one or two bits and return one. With the gates AND, OR and NOT, or with NAND alone, any function from a fixed number of bits to one bit can be realised. Since a circuit deals with inputs of a single length, to an algorithm there corresponds a family of circuits, one for each length, which an efficient procedure must be able to construct.

```figura nome=sommatore momento=4
The half adder: the XOR gate computes the units digit, the AND gate the carry.
```

## Landauer’s principle {#landauer}
rinvii: 0/03-circuiti#landauer
vedi: reversibile | entropia

Lower limit to the heat produced by the erasure of a bit, stated by Rolf Landauer in 1961: at least $kT\ln 2$, where $k$ is Boltzmann’s constant and $T$ the absolute temperature. Erasure brings two possible states to a single one and reduces the entropy of the system, which must therefore increase in the environment. The principle concerns only the operations that lose information, and leaves open the possibility of computing without erasing.

```figura nome=cancellazione momento=3
The piston brings both initial values to the same final state, and the work done becomes heat.
```

## Reversible computation {#reversibile}
rinvii: 0/03-circuiti#reversibile | 3/02-reversibile#forma
vedi: landauer | toffoli | ausiliario

Computation in which every step can be inverted, because different configurations lead to different configurations. Charles Bennett proved in 1973 that every computation can be made reversible by keeping the intermediate values, copying the result and then running the operations backwards. In quantum computing reversibility is compulsory, because the gates are unitary operators, and Bennett’s procedure becomes the technique by which the auxiliary qubits are released.

```circuito
// Negates the third bit when the first two are 1, then repeats the operation and undoes it.

// The first input.
qubit a;
// The second input.
qubit b;
// The bit of the result.
qubit r;
// Writes in r the conjunction of a and b.
ccx a, b, r;
// The same gate brings r back to its initial value.
ccx a, b, r;
---
The Toffoli gate applied twice: the second cancels the effect of the first.
```

## Cost of an algorithm {#costo}
rinvii: 0/04-complessita#tempo
vedi: p-np | vantaggio

Number of elementary operations performed in the worst case, expressed as a function of the length $n$ of the input. What matters is its trend, which the notation $O(g(n))$ describes by neglecting constant factors and the smallest inputs. A problem is considered tractable when it admits an algorithm of polynomial cost; the distance between a polynomial and an exponential law exceeds, even for modest inputs, any foreseeable progress of the devices.

```figura nome=crescita momento=4
Three laws of growth, drawn in proportion.
```

## P and NP {#p-np}
rinvii: 0/04-complessita#np | 4/01-oracoli#calcolabilita
vedi: costo | bqp | riduzione

P is the class of the problems solvable in polynomial time; NP that of the problems whose solutions, once proposed, are verified in polynomial time. Every problem in P belongs to NP, and whether the opposite inclusion also holds is an open question. A problem is NP-complete when it belongs to NP and every other problem of the class reduces to it. For the NP-complete problems no efficient quantum algorithm is known.

```figura nome=classi momento=3
The classes P, NP, PSPACE and EXP, each contained in the next.
```

## The class BPP {#bpp}
rinvii: 0/04-complessita#caso | 4/01-oracoli#calcolabilita
vedi: nondeterminismo | bqp

Class of the problems solvable in polynomial time by a machine that can draw random bits, with an error probability not greater than 1/3. The value of the threshold is conventional: by repeating the computation and adopting the most frequent answer the error decreases exponentially with the number of repetitions. For a quantum computer, which is likewise subject to errors of this kind, BPP is the classical term of comparison.

```figura nome=maggioranza momento=3
The probability that the majority is wrong, as a function of the number of repetitions.
```

## Shannon entropy {#entropia}
rinvii: 0/05-informazione#entropia
vedi: canale | misto

Average quantity of information, measured in bits, supplied by a symbol of a random source: $H = -\sum_x p(x)\log_2 p(x)$. It reaches its maximum when the symbols are equally likely and vanishes when the result is certain. Shannon proved in 1948 that it is the limit of compression, because no code can represent the symbols with a smaller average number of bits. Its analogue for quantum states is the von Neumann entropy.

```figura nome=entropia momento=3
The entropy of a coin as a function of the probability of heads.
```

## Channel and capacity {#canale}
rinvii: 0/05-informazione#canale
vedi: entropia | correzione

A channel is a means of transmission that may alter the symbols sent; its capacity is the greatest quantity of information that the output supplies about the input. At every rate below the capacity there exist codes whose error probability is as small as desired, while at higher rates the error is unavoidable. The repetition code is the simplest example of redundancy, and the most wasteful.

```figura nome=canale momento=4
The scheme of a communication according to Shannon, with a code that repeats each bit three times.
```

## One-time pad {#cifrario}
rinvii: 0/05-informazione#segreto | 7/01-bb84#protocollo
vedi: simmetrica | bb84

Cipher that adds to the message, bit by bit, a random key of the same length, used only once. It offers perfect secrecy: the ciphertext is compatible to the same extent with every message, and knowing it leaves the initial probabilities unchanged. Shannon proved that a key shorter than the message excludes this guarantee, and the difficulty is thus transferred to the delivery of the key.

```figura nome=cifrario momento=4
The same ciphertext corresponds, with another key, to a different message.
```

## One-way function {#unidirezionale}
rinvii: 0/05-informazione#computazionale | 8/01-minaccia#famiglie
vedi: pubblica | rsa | shor

Function that is easy to compute and hard to invert. An example is exponentiation modulo a prime number, whose inverse is called the discrete logarithm and is the basis of the key exchange of Diffie and Hellman. The existence of one-way functions is a hypothesis never proved, on which all public-key cryptography rests, and which fails for the discrete logarithm and for factorisation when the adversary has Shor’s algorithm available.

```figura nome=potenze momento=3
The remainders of 3ˣ modulo 17: computing one is quick, going back to the exponent requires a search.
```

## Phase space {#spazio-fasi}
rinvii: fisica/01-stato#fasi | meccanica/01-stato#piano
vedi: caos | meccanica-statistica

The set of all the states of a classical system, each identified by the positions $q$ and the momenta $p$. For $N$ particles free to move in three dimensions it has $6N$ dimensions. Hamilton’s equations assign to every point the next one: a single trajectory passes through each, and the volume of a region carried by the motion remains constant. Every quantity of the system is a function of the point, and therefore has a definite value before being measured.

```figura nome=pendolo momento=2
The closed trajectory of a pendulum that oscillates.
```

## Determinism and chaos {#caos}
rinvii: fisica/01-stato#previsione | fisica/01-stato#determinismo
vedi: spazio-fasi | meccanica-statistica

A theory is deterministic when its laws assign a single future to every state. The property concerns the equations, and must be distinguished from predictability, which depends on the precision with which the state is known. In a chaotic system the distance between two neighbouring states grows exponentially, and the duration of a prediction increases only with the logarithm of the initial precision, so that a deterministic system can be unpredictable.

```figura nome=previsione momento=3
Two states with the first ten digits equal, after eight steps of a deterministic law.
```

## Field {#campo}
rinvii: fisica/02-campo#campo | fisica/02-campo#gradi
vedi: interferenza | spazio-fasi

A physical entity extended in space, whose state consists of one or more values for every point. The electromagnetic field, described by Maxwell’s equations, has energy and momentum of its own, and propagates without need of a medium. In a bounded volume it is decomposed into elementary oscillations, the modes, each with a frequency. Classical waves and quantum states follow the same principle of linear superposition; the difference lies in the number of amplitudes, $2n$ for $n$ waves with two components and $2^n$ for $n$ qubits.

```figura nome=campo momento=2
An electromagnetic wave, with the electric and the magnetic field.
```

## Statistical mechanics {#meccanica-statistica}
rinvii: fisica/03-probabilita#distribuzione | fisica/03-probabilita#obiezioni | fisica/03-probabilita#ignoranza
vedi: entropia | landauer | corpo-nero

The theory that deduces the properties of macroscopic bodies from the motion of a large number of particles. A macrostate, described by a few observable quantities, is realised by $W$ microstates, and its entropy is $S = k \ln W$. The approach to equilibrium is the passage towards macrostates with an immensely larger number of microstates. Probability expresses in it an incomplete knowledge, since behind every distribution there is a definite microstate.

```figura nome=meta momento=2
The partition of a hundred molecules between the two halves of a container.
```

## Black body {#corpo-nero}
rinvii: fisica/04-corpo-nero#universale | fisica/04-corpo-nero#ottobre
vedi: quanto | meccanica-statistica

A body that absorbs all the radiation it receives. The spectrum that it emits depends only on the temperature, and is realised in the laboratory with a cavity provided with a small hole. The classical equipartition of energy predicts an emission that grows without limit with the frequency; Wien’s law is correct only at high frequencies. The formula proposed by Planck in October 1900 comprises the two cases, and its derivation introduced the constant $h$ into the counting of the states.

```figura nome=spettro momento=3
The energy density according to Planck, to Wien and to equipartition.
```

## Quantum of energy {#quanto}
rinvii: fisica/04-corpo-nero#dicembre | fisica/05-quanti#luce | fisica/05-quanti#fotoelettrico
vedi: corpo-nero | modello-bohr

The quantity $h\nu$ in which an oscillator or a radiation of frequency $\nu$ exchanges energy, where $h$ is Planck’s constant. The finite element appears in 1900 as a means of counting; in 1905 Einstein attributed it to light itself, and deduced that the energy of the electrons freed from a metal is $h\nu - W$. The Compton effect also assigns to the quantum of light, which later took the name of photon, a momentum, $h\nu/c$.

```figura nome=fotoelettrico momento=3
The energy of the electrons freed from two metals: the slope of the lines is Planck’s constant.
```

## Bohr’s atomic model {#modello-bohr}
rinvii: fisica/05-quanti#bohr
vedi: quanto | corrispondenza

A model of 1913, in which the atom can be only in certain stationary states, without radiation, and light is emitted or absorbed in the passage between two of them, with frequency given by $h\nu = E_m - E_n$. For hydrogen the energies are proportional to $-1/n^2$, and reproduce Balmer’s formula. The orbits are computed with classical mechanics and the absence of radiation contradicts it: the model guided research until 1925 in spite of the inconsistency.

```figura nome=atomo momento=2
The passage from the third to the second level of hydrogen, and the light that comes from it.
```

## Correspondence principle {#corrispondenza}
rinvii: fisica/05-quanti#programma | fisica/10-ritorno#limite | fisica/10-ritorno#rivoluzione
vedi: modello-bohr | decoerenza

A rule formulated by Bohr, and so named in 1920, which makes a harmonic component of the classical motion correspond to every allowed passage between two stationary states. Bohr regarded it as a law of quantum theory, valid for every quantum number, of which the agreement with classical physics for large numbers is a consequence. Textbooks often give the same name to the agreement alone, or to the general requirement that a theory explain the success of the previous one. The classical limit requires further hypotheses: the mean over small intervals, the interaction with the environment and packets narrow compared with the scale of the forces.

```figura nome=limite momento=3
The position of an oscillator at the fortieth level, compared with the classical one.
```

## Complementarity {#complementarita}
rinvii: fisica/07-indeterminazione#complementarita | fisica/07-indeterminazione#fenditure
vedi: indeterminazione | fenditure | bb84

A relation between two descriptions that are both necessary to exhaust the information obtainable from a system, and that require incompatible experimental arrangements. The concept was introduced by Bohr in 1927. In its quantitative form it links the contrast $V$ of the interference fringes to the distinguishability $D$ of the paths by the inequality $D^2 + V^2 \leq 1$: every piece of information on the path, recorded in another system even if no one reads it, reduces the fringes to a corresponding degree.

```figura nome=dualita momento=2
A partial trace of the path, and the fringes that still remain.
```

## Contextuality {#contestualita}
rinvii: fisica/08-realta#contestualita
vedi: variabili-nascoste | osservabile | pauli

The impossibility of assigning to every observable a value independent of the other quantities measured with it. It was proved by Kochen and Specker in 1967, for every system with at least three distinguishable states. In the square of Mermin and Peres nine observables of two qubits are arranged in a table: the product of the values should be $+1$ computed by rows and $-1$ computed by columns. The conclusion does not depend on the state of the system, and has uses in quantum computing at constant depth.

```figura nome=quadrato momento=4
An assignment of values that violates the condition of the third column.
```

## Hidden variables {#variabili-nascoste}
rinvii: fisica/08-realta#epr | fisica/08-realta#von_neumann | fisica/08-realta#bell
vedi: disuguaglianza | contestualita | onda-pilota

Quantities that, added to the quantum state, would determine the outcomes of measurements or their probabilities. The argument of Einstein, Podolsky and Rosen requires them, if locality holds. Bell’s theorem shows that, when every outcome depends only on local circumstances and the choices of the measurements are independent of them, the sum $S$ does not exceed 2; entangled pairs reach 2.83. Non-local hidden variables remain admissible, such as the positions in the theory of de Broglie and Bohm.

```figura nome=piani momento=3
The sixteen ways of fixing the outcomes in advance, and the value of a Bell pair.
```

## Measurement problem {#problema-misura}
rinvii: fisica/09-interpretazioni#misura | fisica/09-interpretazioni#schema
vedi: misura | decoerenza | molti-mondi | onda-pilota | collasso

The incompatibility of three statements: the quantum state describes the system completely; it always evolves according to a linear equation; every measurement has a single outcome. By applying the equation to the apparatus one obtains in fact a superposition of different readings. The interpretations are distinguished by the statement that they abandon. Decoherence explains why the interference between the readings is unobservable, and does not suffice to select one of them.

```figura nome=trilemma momento=1
The three statements that cannot be true together.
```

## De Broglie–Bohm theory {#onda-pilota}
rinvii: fisica/09-interpretazioni#bohm
vedi: variabili-nascoste | problema-misura | fenditure

A theory proposed by de Broglie in 1927 and developed by Bohm in 1952, also called pilot-wave theory. The particles have a position at every instant, and the wave function determines their velocity by a deterministic law. Probability expresses ignorance of the initial position, and the predictions coincide with the ordinary ones. The velocity of an entangled particle depends on the instantaneous position of the other, at any distance: the non-locality is explicit, and does not allow signals to be transmitted.

```figura nome=guida momento=2
The trajectories of the particles after two slits.
```

## Everett’s interpretation {#molti-mondi}
rinvii: fisica/09-interpretazioni#everett
vedi: problema-misura | decoerenza

An interpretation of 1957, also known as the many-worlds interpretation, which applies Schrödinger’s equation to every system, the observer included. After a measurement the state contains a term for each outcome, in each of which the observer has recorded only one, and decoherence prevents the terms from interfering. The most discussed point is the meaning of probability when every outcome occurs. Deutsch found in it the motivation for defining the universal quantum computer.

```figura nome=rami momento=3
The four terms that are formed after two measurements, with their weights.
```

## State reduction {#collasso}
rinvii: fisica/09-interpretazioni#collasso | fisica/09-interpretazioni#wigner
vedi: problema-misura | misura | born

The passage of the state, as a consequence of a measurement, to the one corresponding to the outcome obtained. In the textbook formulation it is a rule distinct from Schrödinger’s equation, and the moment at which it applies is not defined. The collapse theories, such as that of Ghirardi, Rimini and Weber of 1986, turn it into a spontaneous physical process, extremely rare for an isolated particle and rapid for a macroscopic body, with predictions that experiments can refute.

```figura nome=trilemma momento=3
The collapse theories give up linear evolution.
```

## Complex number {#numero-complesso}
rinvii: algebra/01-complessi#definizione | algebra/01-complessi#piano | algebra/01-complessi#esponenziale
vedi: fase | ampiezza

Expression of the form $a + ib$, where $a$ and $b$ are real numbers and $i^2 = -1$. It is represented as an arrow in the plane, identified by the modulus, which is its length, and by the phase, the angle with the real axis. In multiplication the moduli are multiplied and the phases are added, so that a factor $e^{i\varphi}$ expresses a rotation. The amplitudes of quantum theory are numbers of this kind.

```figura nome=giro momento=2
The product of two complex numbers: a rotation followed by a change of scale.
```

## Vector space {#spazio-vettoriale}
rinvii: algebra/02-spazi-basi#definizione | algebra/02-spazi-basi#dimensione | algebra/06-funzioni#lista
vedi: base | sovrapposizione | hilbert

Set of objects that can be added to one another and multiplied by a number, with the usual rules of calculation. The objects can be arrows, lists of numbers, polynomials, functions or strings of bits. The dimension is the number of the vectors of a basis, equal for all bases. The states of a quantum system form a complex vector space, and the possibility of adding them is superposition.

```figura nome=dimensione momento=2
The space spanned by one, two and three independent vectors.
```

## The Gram–Schmidt procedure {#gram-schmidt}
rinvii: algebra/03-proiezioni#ortonormali | algebra/03-proiezioni#proiezione
vedi: base | prodotto-scalare

Construction that derives from independent vectors an orthonormal basis of the same space. One goes through the vectors one at a time, subtracts from each its projection on those already obtained and divides the remainder by its length. In approximate arithmetic the order in which the subtractions are carried out is important, because rounding errors can destroy orthogonality when the starting vectors are almost aligned.

```figura nome=ortogonali momento=4
Two vectors made perpendicular and of length 1.
```

## Determinant {#determinante}
rinvii: algebra/05-applicazioni#determinante | algebra/07-autovalori#caratteristica
vedi: autovettore | unitario

Number associated with a square matrix, equal to the ratio between the area, or the volume, of the image of a figure and that of the figure itself. It is negative if the orientation is reversed, and it is zero when the transformation reduces the dimension and cannot be inverted. The determinant of a product is the product of the determinants. The eigenvalues of $A$ are the numbers for which $\det(A - \lambda I) = 0$.

```figura nome=determinante momento=1
A square and its image; with two columns exchanged the determinant changes sign.
```

## Commutator {#commutatore}
rinvii: algebra/05-applicazioni#commutatore | algebra/05-applicazioni#limite | algebra/08-esponenziale#prodotti
vedi: indeterminazione | pauli | hamiltoniana

Difference $[A, B] = AB - BA$ between the products of two operators in the two orders. It is zero when the order is indifferent, and in that case the two operators, if Hermitian, possess a common basis of eigenvectors. For position and momentum it is $i\hbar$, a relation that no pair of finite matrices can satisfy. Its mean value determines the lower limit of the uncertainty relation.

```figura nome=specchi momento=2
Two reflections carried out in the two orders lead to different positions.
```

## Hilbert space {#hilbert}
rinvii: algebra/06-funzioni#convergenza | algebra/06-funzioni#lista
vedi: spazio-vettoriale | prodotto-scalare | delta

Vector space endowed with an inner product and complete, in which, that is, every sequence whose terms approach one another indefinitely has a limit belonging to the space. Square-integrable functions are its most important example, and the states of a particle on a line belong to it. In finite dimension completeness is automatic, and the distinction with respect to a space with an inner product disappears.

```figura nome=gradini momento=2
The probability density on an increasing number of intervals.
```

## The Dirac delta {#delta}
rinvii: algebra/06-funzioni#generalizzati
vedi: hilbert | autovettore

Rule that associates with every continuous function its value at a point. It can be imagined as the limit of a sequence of ever higher and narrower peaks with area 1, and no ordinary function reaches that limit. Paul Dirac introduced it to describe the states of definite position, and Laurent Schwartz gave it a rigorous place in the theory of distributions.

```figura nome=picco momento=2
Three peaks with area 1, ever narrower: the mean of the function tends to the value at the centre.
```

## The spectral theorem {#spettrale}
rinvii: algebra/07-autovalori#teorema | algebra/07-autovalori#decomposizione | algebra/07-autovalori#funzioni
vedi: autovettore | osservabile | esponenziale

Theorem according to which every Hermitian operator on a space of finite dimension possesses an orthonormal basis of eigenvectors, with real eigenvalues. The operator is then written $A = \sum_k a_k P_k$, where the $P_k$ are the projectors onto the subspaces of the eigenvectors, and a function of $A$ is obtained by applying it to the eigenvalues. The theory of measurement and that of evolution depend on it; the general form, valid also in infinite dimension, is due to John von Neumann.

```figura nome=invariante momento=2
The proof: once an eigenvector is found, the perpendicular plane is transformed into itself.
```

## Exponential of an operator {#esponenziale}
rinvii: algebra/08-esponenziale#serie | algebra/08-esponenziale#unitarie | algebra/08-esponenziale#rotazioni
vedi: unitario | spettrale | trotter

Operator $e^A$ defined by the sum of the powers of $A$ divided by the respective factorials. If $H$ is Hermitian, $e^{-iHt/\hbar}$ is unitary, and describes the evolution of an isolated system with energy $H$; the eigenvectors stay still and each acquires a phase proportional to its own eigenvalue. Stone’s theorem states the converse: every evolution that is unitary and continuous in time has this form.

```figura nome=avvolgimento momento=2
Three energies on a line and the corresponding phases on a circle.
```

## The Trotter formula {#trotter}
rinvii: algebra/08-esponenziale#prodotti | algebra/08-esponenziale#classico
vedi: esponenziale | commutatore

Expression of the exponential of a sum by means of alternate steps, $e^{A+B} = \lim_{n \to \infty}(e^{A/n}e^{B/n})^n$. When the two operators do not commute the product of the two exponentials is different from that of the sum, and the error of $n$ steps decreases as $1/n$. The quantum simulation of a physical system is founded on it: the overall evolution is obtained by alternating simple evolutions, each of which can be carried out with few gates.

```figura nome=passi momento=3
The path of a state on the sphere, obtained with an increasing number of steps.
```

## The Schmidt decomposition {#schmidt}
rinvii: algebra/09-tensori#schmidt | algebra/09-tensori#pochi_termini
vedi: tensore | entanglement | traccia-parziale

Expression of a state of two systems as a sum $\sum_k s_k\ket{u_k}\ket{w_k}$, in which the vectors of each system are orthonormal and the coefficients positive. The number of terms is called the Schmidt rank: it is 1 if and only if the state is a product, and measures how many numbers are needed to represent it. No unitary operation carried out separately on the two systems modifies the coefficients.

```figura nome=schmidt momento=2
The coefficients of a state of two qubits in rotating bases: at 31.7 degrees two of them remain.
```

## Matrix product state {#prodotto-matrici}
rinvii: algebra/09-tensori#pochi_termini | algebra/09-tensori#classico
vedi: schmidt | gottesman-knill | vantaggio

Representation of a state of many qubits arranged in a row by means of a matrix for every place and for every value. If the Schmidt rank of every cut does not exceed $\chi$, the number of the data grows as $n\chi^2$ and not as $2^n$, and a classical computer can follow the evolution. The states with much entanglement require matrices of exponential order, and escape this method.

```figura nome=catena momento=3
Eight qubits in a row and the Schmidt rank of every cut.
```

## Partial trace {#traccia-parziale}
rinvii: algebra/10-densita#parte | algebra/10-densita#evoluzione
vedi: misto | schmidt | decoerenza

Operation that derives from the density matrix of a composite system that of one of its parts. The matrix is divided into blocks, one for every pair of values of the part of interest, and each block is replaced by the sum of its diagonal elements. The result contains all the predictions on the measurements carried out on that part alone. If the overall state is entangled, the reduced matrix describes a mixed state.

```figura nome=traccia momento=2
The density matrix of two qubits divided into blocks and the reduced one of the first.
```

## Group {#gruppo}
rinvii: algebra/11-gruppi#gruppi | algebra/11-gruppi#lagrange
vedi: sottogruppo | carattere | periodo

Set with an associative operation, a neutral element and an inverse for every element. Examples of it are the remainders modulo $N$ with addition, those without common divisors with $N$ with respect to the product, rotations and unitary operators. Lagrange’s theorem states that the number of the elements of a subgroup divides that of the group, because the cosets divide it into equal parts.

```figura nome=orbita momento=3
The invertible remainders modulo 21 and the cycles of multiplication by 2.
```

## Character of a group {#carattere}
rinvii: algebra/11-gruppi#caratteri
vedi: gruppo | fourier | sottogruppo

Function that associates with every element of a commutative group a complex number of modulus 1, transforming the operation of the group into a multiplication. For the remainders modulo $N$ the characters are the waves $e^{2\pi ikx/N}$, for the strings of bits the signs $(-1)^{k \cdot x}$. The Fourier transform is the passage to the basis of the characters, and takes the superposition of a subgroup to the characters that are 1 on it.

```figura nome=duale momento=3
The superposed elements of a group and the probabilities of its characters.
```

## The Chinese remainder theorem {#teorema-cinese}
rinvii: algebra/11-gruppi#cinese
vedi: gruppo | rsa | shor

If $p$ and $q$ are without common divisors, a number between 0 and $pq - 1$ is determined by its remainders by $p$ and by $q$, and every pair of remainders corresponds to a number. The calculations modulo $pq$ can therefore be carried out separately on the two moduli, with smaller numbers. The theorem makes the decryption of RSA fast and explains the four square roots of 1 from which Shor’s algorithm derives the factors.

```figura nome=quadro momento=2
The remainders modulo 21 in a table of three rows and seven columns.
```

## Linear code {#codice-lineare}
rinvii: algebra/12-bit#codici | algebra/12-bit#ortogonalita
vedi: equazioni-binarie | correzione | steane

Subspace of the space of the strings of $n$ bits, whose elements are the admitted words. It is described by a generator matrix, whose rows span it, or by a check matrix $H$, whose rows are orthogonal to it: a string is a word when $Hx = 0$. The distance is the smallest number of positions in which two words differ, and a code with distance $d$ corrects every error on fewer than $d/2$ bits.

```figura nome=intorni momento=2
The three-bit repetition code: every single error stays close to the starting word.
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
