---
titolo: Computability and efficiency in the Church–Turing thesis
obiettivo: Distinguish the existence of a simulation from its cost and assess what a query bound and an experimental comparison can establish.
simbolo: nastro
fonti: A. M. Turing, On Computable Numbers, 1936 | R. P. Feynman, Simulating Physics with Computers, 1982 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | F. Arute and others, Quantum Supremacy Using a Programmable Superconducting Processor, 2019 | R. Raz, A. Tal, Oracle Separation of BQP and PH, 2019
---
In lesson 0.1 Turing’s universal machine read a description of another machine from its tape and executed the instructions. The laboratory simulator performs a similar task when it reads a quantum circuit and computes the probabilities of its outcomes.

For a four-qubit circuit, such as the one at the end of this lesson, the simulator stores sixteen complex numbers. At forty qubits the same representation requires over a trillion complex numbers. The possibility of simulation and its cost enter into two different formulations of the Church–Turing thesis.

```figura nome=storia
Two of the seven dates mark the proposals for universal machines discussed here. The machine of 1936 executes the instructions of any Turing machine. The model of 1985 extends simulation to quantum systems.
```

## Computability of a function and the cost of simulation {#tesi}

The **Church–Turing thesis** states that every function computable by an effective procedure can be computed by a Turing machine. To assess a new model of computation, first specify how the instructions are obtained from the input.

In the models of lesson 4.1 a classical algorithm generates a circuit description for each input length, and the entries of the gate matrices can be computed to arbitrary precision. For a register of $n$ qubits, a Turing machine can therefore update the $2^n$ amplitudes gate by gate and approximate the acceptance probability.

For decision problems in BQP, the acceptance probability is at most 1/3 on a negative instance and at least 2/3 on a positive one. It suffices to approximate that probability to within an error strictly below 1/6 and compare the result with 1/2. If a family of circuits generated in this way decided the halting problem, the simulation would yield the procedure ruled out in lesson 0.1.

At fixed precision each additional qubit doubles the memory used for the amplitudes in this simulation. The cost of this representation leaves open the possibility of a cheaper simulation.

The **extended Church–Turing thesis**, as stated in lesson 4.1, requires a probabilistic Turing machine to be able to simulate every physically realisable computation with at most polynomial overhead in running time. If all the circuit families defining BQP could be physically implemented at polynomial cost, the extended thesis would imply that BQP is contained in BPP. The converse inclusion established in lesson 4.1 would then give equality.

In 1982 Richard Feynman examined the cost of simulating quantum systems and proposed using a system governed by the same physical laws. In 1985 David Deutsch described a universal quantum computer and proposed a physical principle of universal simulation for systems realisable by finite means. An efficiency claim must specify how the running time grows with the size of the system and the required precision.

## Queries, running time and success probability {#vantaggi}

For Deutsch–Jozsa the comparison with classical procedures depends on the success criterion. A classical algorithm that must always be right may have to read more than half of the function table to establish that the function is constant. If some error is allowed, independent uniform samples suffice. For a balanced function, each query after the first halves the probability that all values observed so far agree.

The table gives the quantity compared in each case. In the Bell game of lesson 2.5 the players are forbidden to communicate after receiving their inputs.

| Case | Quantum advantage | Scope of the result |
|---|---|---|
| Deutsch–Jozsa | exponential | queries for an exact answer |
| Bernstein–Vazirani | from $n$ to one | queries to determine the coefficients of a linear function |
| Simon | exponential | bounded-error queries |
| Grover | quadratic and optimal | queries for unstructured search |
| Shor | greater than any polynomial with respect to the best classical algorithm known | conjectured |
| Bell game (CHSH) | winning probability from 3/4 to about 0.854 | independent uniform inputs, no communication |

Query complexity assigns unit cost to each call to the oracle, regardless of the circuit needed to implement it. A running-time estimate must also account for that circuit and the operations between calls.

Another use of oracles, introduced in lesson 4.1, gives two models of computation the same additional operation and compares the resulting complexity classes. In work circulated in 2018 and published in 2019, Ran Raz and Avishay Tal constructed an oracle relative to which BQP contains problems outside the polynomial hierarchy, a sequence of classes that includes P and NP. This separation is relative to that oracle.

For unstructured search, the lower bound of Bennett, Bernstein, Brassard and Vazirani sets a limit on the query savings of a quantum algorithm. For satisfiability in lesson 0.4, the algorithm can inspect the entire Boolean formula and exploit its structure. The search bound therefore leaves open whether NP-complete problems belong to BQP.

## Circuit sampling and the comparison of running times {#esperimento}

In 2019 Frank Arute and colleagues reported an experiment at Google with the Sycamore processor. Using 53 active qubits, the device took about 200 seconds to collect a million samples from a single randomly generated circuit. The authors estimated that a classical supercomputer would then have needed about ten thousand years to produce a sample of comparable quality.

The first figure came from runs on the device. The second depended on the classical algorithms considered and could change with the simulation method, even at fixed circuit size and precision. A conclusion about the extended thesis would require an analysis of how the cost grows with problem size.

The following circuit is fixed and its four qubits have sixteen possible outcomes. The first layer of H gates gives each outcome probability 1/16. The intermediate gates change only the phases of the amplitudes. The final H gates combine the amplitudes with signs that depend on the outcome.

```esempio vista=results
// Each repetition uses the same circuit.

// All four qubits start in state 0000.
qubit[4] q;
// The classical register holds the four bits of each outcome.
bit[4] c;
// After the H gates each of the sixteen amplitudes is 1/4.
h q;
// The phase of the 11 component of the first pair increases by a quarter turn.
cp(pi/2) q[3], q[2];
// The same phase rotation applies to the second pair.
cp(pi/2) q[1], q[0];
// Each T adds an eighth of a turn when its qubit is one.
t q[{3, 1}];
// CZ reverses the sign of the amplitudes with both middle bits set to one.
cz q[2], q[1];
// The H gates turn phase differences into differences in probability.
h q;
// Each measurement of the register returns one of the sixteen strings.
c = measure q;
```

In **Results**, 0000 and 1000 each have a probability of about 15.36%. Their counts in the last column may differ. Choose 100 repetitions and press **Draw again** several times to see how the counts vary while the probabilities remain fixed. Now remove only the last `h q;` instruction and run the program again. All sixteen outcomes have probability 1/16, or 6.25%.

## From simulating a circuit to estimating a physical quantity {#aperto}

Lesson 4.1 established the inclusions relating P, BPP, BQP and PSPACE. It remains open whether any decision problem belongs to BQP but lies outside BPP. A separation would also separate P from PSPACE, since equality at the ends of the chain would imply equality throughout.

To assess a device for a particular application, consider Feynman’s simulation problem. A calculation of the energy of a molecule requires a specified tolerance. Its cost includes state preparation and the measurements needed to estimate the energy to that precision, as well as the gates simulating the evolution.

Moving from ideal gates to a device also requires an accounting of resources. In lesson 7.5 the number of physical qubits needed to store a logical qubit increased with code distance. Estimating the duration of a computation also requires knowing the dependencies between gates. The exercise isolates this aspect by assuming equal gate durations and direct connections between any two qubits.

## Exercise: Minimum depth for a four-qubit GHZ state {#ghz}

Starting with four qubits in state zero, prepare $(\ket{0000} + \ket{1111})/\sqrt{2}$ using one H and three CNOT gates. Arrange the four gates in three layers, with each qubit taking part in at most one operation per layer. Explain why two layers would be insufficient.

```inizio
qubit[4] q;
// Choose the qubit for the H gate.

```
```soluzione confronta=stato
qubit[4] q;
// H creates the superposition on q[3].
h q[3];
// After the first CNOT, q[3] and q[1] agree in both terms.
cx q[3], q[1];
// The two CNOTs act on disjoint pairs and can run in parallel.
cx q[3], q[2];
cx q[1], q[0];
```
```sbagliata
qubit[4] q;
h q[3];
cx q[3], q[2];
cx q[3], q[1];
```
```sbagliata
qubit[4] q;
h q[3];
cx q[3], q[2];
cx q[2], q[1];
cx q[1], q[0];
```
```regola porte="h cx" numero=4 profondita=3
Use one H and three CNOTs in three layers. Gates sharing a qubit require different layers.
```
```suggerimento
The H gate creates two terms differing in one bit. A CNOT can extend the difference to its target if the control differs between the two terms. After the second layer at most two bits differ. Use both as controls in the next layer.
```
