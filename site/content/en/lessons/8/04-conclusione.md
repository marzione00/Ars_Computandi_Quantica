---
titolo: The Church–Turing thesis in the light of the course
obiettivo: Reconsider the limits of computation and distinguish what is proved from what is conjectured.
simbolo: nastro
fonti: A. M. Turing, On Computable Numbers, 1936 | R. P. Feynman, Simulating Physics with Computers, 1982 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | F. Arute and others, Quantum Supremacy Using a Programmable Superconducting Processor, 2019 | R. Raz, A. Tal, Oracle Separation of BQP and PH, 2019
---
The book opened with the definition of effective procedure and with the thesis that declares it complete. Since the subsequent lessons have introduced a model of computation founded on physical laws different from those presupposed by Turing, and have examined its algorithms, devices and consequences, it is now possible to return to the initial question and establish what has changed.

```figura nome=storia
Seven stages of the journey, from the definition of computability to the post-quantum standards.
```

## Two theses to be distinguished {#tesi}

The **Church–Turing thesis** states that the functions calculable with an effective procedure are those calculable by a Turing machine. Quantum computing confirms it, because a circuit on $n$ qubits can be simulated by keeping its $2^n$ amplitudes, with the necessary precision. The set of the solvable problems remains the same; the halting problem is undecidable for a quantum computer as well.

The quantitative version, often called the **extended thesis**, states that every physically realisable model of computation can be simulated by a probabilistic Turing machine with an increase in time that is only polynomial. The research presented in this book casts doubt on its validity: if factorisation does not belong to BPP, and if a quantum computer of arbitrary size can be built, it is false. Both premises are supported by solid evidence, and neither of the two is proved.

Deutsch proposed to replace it with a principle of physical content: every finite physical system can be simulated, with the desired precision, by a universal quantum computer. A quantitative generalisation would require the simulation to be efficient as well, and its validity for the theories that describe the fundamental interactions, and for gravity, is a subject of current research.

## The nature of the advantages {#vantaggi}

The algorithms studied offer advantages of different kinds, which the table summarises.

| Algorithm | Advantage | Foundation |
|---|---|---|
| Deutsch–Jozsa | exponential with respect to exact procedures only | proved, in queries |
| Bernstein–Vazirani | from $n$ to 1 | proved, in queries |
| Simon | exponential | proved, in queries |
| Grover | quadratic | proved, in queries, and optimal |
| Shor | greater than any polynomial with respect to the best classical algorithm known | conjectured |
| Bell game | from 3/4 to 0.854 | proved, without computational hypotheses |

The separations that have been proved concern the number of consultations of an oracle. Those relative to computing time are conditional on hypotheses, and must be so as long as it is unknown whether P is different from PSPACE. The strongest result in the oracle model is recent: in 2018 Ran Raz and Avishay Tal constructed an oracle relative to which BQP contains problems that lie outside the whole polynomial hierarchy, a succession of classes that generalises NP. In that model a quantum computer would keep an advantage even if P and NP coincided.

In the opposite direction the theorem of Bennett, Bernstein, Brassard and Vazirani indicates that search without structure does not admit gains greater than the quadratic one, and nothing leads one to believe that BQP includes the NP-complete problems. It follows that a quantum computer is a specialised machine, effective on problems endowed with a symmetry that interference makes it possible to recognise.

## The experimental question {#esperimento}

Since the conjecture concerns physics, its verification is a matter for experiments. In 2019 a group of researchers at Google ran a sequence of random circuits on a processor of 53 qubits, sampling the distribution of their outcomes in about two hundred seconds, a task for which they estimated that ten thousand years on a supercomputer would be necessary. In the following years better classical algorithms drastically reduced the second figure, and new experiments with a larger number of qubits restored the distance. In the comparison, which is still going on, the classical term too therefore changes with the progress of algorithms.

The following program is a minimal version of that experiment. A short succession of gates produces an irregular distribution, which with four qubits is calculated without effort and which with fifty would require the summation of a prohibitive number of contributions.

```esempio vista=results
// Samples the distribution of the outcomes of a small irregular circuit.

// The register contains the four qubits of the circuit.
qubit[4] q;
// Four bits keep the outcomes.
bit[4] c;
// Prepares the uniform superposition.
h q;
// Applies controlled phases to the two outer pairs.
cp(pi/2) q[3], q[2];
// Applies the same phase to the second pair.
cp(pi/2) q[1], q[0];
// Applies a different phase to two qubits that are not adjacent.
t q[{3, 1}];
// Connects the two central qubits.
cz q[2], q[1];
// Makes the paths interfere.
h q;
// Reads the four qubits.
c = measure q;
```

## What remains open {#aperto}

Some questions are mathematical in nature: whether BPP is different from BQP, whether factoring is truly difficult for a classical computer, whether there are efficient quantum algorithms for non-commutative groups and, consequently, for lattices. Others are physical and technical in nature: whether the correction of errors can be extended to the millions of qubits required, and under what conditions. The question of usefulness also remains open, and there the most promising application is the simulation of molecules and materials, from which Feynman had started, since the computer and the simulated system follow the same laws.

For some decades the theory of computation could be regarded as a part of mathematics, independent of the construction of machines. The results of Landauer on the physical cost of information, of Bell on the correlations that no classical register can reproduce, and of Shor on an arithmetical problem whose difficulty depends on the model of computation, have made this conception insufficient: to establish what can be computed, and with what effort, also requires knowledge of the laws of nature.

## Exercise: Four qubits with minimum depth {#ghz}

Prepare the state $(\ket{0000} + \ket{1111})/\sqrt{2}$. Use one H gate and three CNOT gates; by arranging them so that two act at the same time, the circuit is concluded in three steps, including that of the gate H.

```inizio
qubit[4] q;
// The preparation of the state.

```
```soluzione confronta=stato
qubit[4] q;
// The first step creates the superposition.
h q[3];
// The second step extends the value to half of the register.
cx q[3], q[1];
// The third step comprises two gates, which act on disjoint pairs.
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
Use one H and three CNOTs in three layers. Gates in the same layer must act on disjoint qubits.
```
```suggerimento
After the first CNOT the qubits bound together are two, and each of them can command a new gate.
```
