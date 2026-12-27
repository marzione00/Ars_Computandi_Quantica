---
titolo: Oracles, queries and complexity
obiettivo: Specify what is measured when classical and quantum procedures are compared.
simbolo: oracolo
fonti: A. M. Turing, On Computable Numbers, 1936 | A. M. Turing, Systems of Logic Based on Ordinals, 1939 | T. Baker, J. Gill, R. Solovay, Relativizations of the P =? NP Question, 1975 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | R. P. Feynman, Simulating Physics with Computers, 1982 | Mermin, §2.1
---
The two algorithms of this module solve problems built on purpose to compare the capabilities of a quantum computer with those of a classical one, so that their interest depends entirely on the meaning attributed to that comparison. Before examining them it is therefore necessary to establish which resource is measured, in which model of computation it is measured and which general conclusion may be drawn from the result. The three questions belong to classical theoretical computer science, which formulated them some decades before the birth of quantum computing, and the present lesson is devoted to them.

## From computability to the cost of computation {#calcolabilita}

In 1936 Alan Turing, facing the decision problem posed by David Hilbert and Wilhelm Ackermann, gave a mathematical definition of the notion of mechanical procedure: a machine with a finite number of states, which reads and writes symbols on an unlimited tape according to a table of instructions. The definition made it possible to prove that some problems, although precisely stated, have no algorithmic solution; since it also turned out to be equivalent to the one that Alonzo Church had proposed in the same year by an entirely different route, the conviction took hold, known today as the **Church–Turing thesis**, that every function computable by an effective procedure is computable by a Turing machine.

The thesis delimits what can be computed and says nothing about the resources needed to compute it. These became the object of an independent theory in the nineteen-sixties, when Juris Hartmanis and Richard Stearns proposed to classify problems by their computation time, expressed as a function of the length $n$ of the input, while Alan Cobham and Jack Edmonds identified the polynomial growth of that time as the mathematical criterion of efficiency. Decision problems, those whose answer is a single bit, have since then been collected in **complexity classes**, of which the following are of interest here.

| Class | Decision problems that admit a procedure |
|---|---|
| P | deterministic, in polynomial time |
| BPP | probabilistic, in polynomial time, with an error probability not greater than 1/3 for every input |
| BQP | quantum, in polynomial time, with the same tolerance |
| PSPACE | deterministic, with polynomial memory and without limits of time |

The value 1/3 is conventional, since repeating the computation, followed by a majority decision, reduces the error probability exponentially in the number of repetitions. Between the classes listed the following inclusions hold:

$$\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP} \subseteq \mathrm{PSPACE}.$$

```figura nome=quantistiche
The classes of problems solvable with the three models of computation, arranged according to the inclusions that have been proved. The differences in width represent conjectures.
```

The first is immediate, because a deterministic procedure is a particular case of a probabilistic procedure, in which no random choice is made. The second follows from the possibility of making every classical computation reversible with a limited increase in resources, proved in module 3, and from the fact that the measurement of the state $H\ket{0}$ provides a random bit. The third is obtained by observing that the probability of an outcome comes from a sum over all the computational paths, whose terms, although exponential in number, can be computed and accumulated one at a time while reusing the same memory.

For none of the inclusions (1) is a proof known that it is strict, and the difficulty extends to the comparison between the two models of computation: since BPP and BQP lie between P and PSPACE, a proof that a quantum computer is more powerful than a classical one would imply that P is different from PSPACE, and would therefore settle a question that classical theory has left open for more than half a century.

## Physics enters the theory {#fisica}

Beside the Church–Turing thesis a quantitative version of it has become established, according to which every physically realisable model of computation can be simulated by a probabilistic Turing machine with only a polynomial increase in time. While the original thesis concerns procedures, this second formulation contains a statement about the physical world, and can therefore be put to the test by a physical theory.

The difficulty was pointed out by Richard Feynman, who observed, in a talk given in 1981 and published the following year, that the classical simulation of a quantum system made of many parts seems to require resources that grow exponentially with their number, and drew from this the suggestion of entrusting the simulation to a device that itself obeyed the quantum laws. In 1985 David Deutsch defined a quantum Turing machine, exhibited a universal one and proposed to read the Church–Turing thesis as a physical principle. The work that Ethan Bernstein and Umesh Vazirani presented in 1993, and that the next lesson will examine, finally subjected Deutsch’s model to the methods of complexity theory, defining the class BQP and proving its first relations with the traditional classes.

## The query model {#interrogazioni}

Since an absolute separation of the classes is beyond the reach of known methods, the comparison is carried out in a simpler model, in which one counts only the number of times that a procedure consults a given function. The idea again goes back to Turing, who in the doctoral thesis published in 1939 considered machines authorised to turn to an **oracle**, that is, to a device capable of answering in a single step the questions of a certain kind, and whose operation one is not asked to explain.

Let $f$ then be a function that associates with every string of $n$ bits a string of $m$ bits, and suppose that all that is known is that it belongs to a given family. A classical procedure chooses an input $x_1$, obtains its value $f(x_1)$, chooses a second input on the basis of it, and so on. The **query complexity** of a problem is the least number of consultations that makes it possible to solve it for every function of the family, either with certainty or with a prescribed error probability.

In the quantum case the oracle must be a unitary transformation, and the usual choice is

$$U_f \ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)},$$

where the first register contains the input and the second, called the target, receives the value of the function through a bitwise XOR. The operator is invertible whatever $f$ is, since applying it twice gives $t \oplus f(x) \oplus f(x) = t$; it reduces to the classical query when the input register is in a basis state and the target in $\ket{0}$. The comparison between the two models is moreover fair, because from a classical circuit that computes $f$ one obtains, with the construction of module 3, a circuit for $U_f$ of comparable size.

Linearity allows (2) to be applied to a superposition of all the inputs. The following program queries in this way, only once, the function $f(x) = x_1 \wedge x_0$.

```esempio vista=amplitudes
// Queries the function AND on all the inputs and reads both registers.

// The register of the input contains two qubits.
qubit[2] a;
// The target receives the value of the function.
qubit b;
// Three bits store the input read and the corresponding value.
bit[3] c;
// Prepares the superposition of the four inputs.
h a;
// Applies the oracle only once.
ccx a[1], a[0], b;
// Reads the first digit of the input.
c[2] = measure a[1];
// Reads the second digit of the input.
c[1] = measure a[0];
// Reads the value of the function for that input.
c[0] = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

```figura nome=oracolo
The oracle queried with one input at a time, then with a superposition, and finally read.
```

After the oracle the state contains the four values of $f$, but the measurement returns only one of them, relating to an input drawn at random, and a classical procedure would obtain the same information by choosing $x$ at random before querying the function. So-called quantum parallelism is therefore, taken in isolation, of no use, and the advantage of the procedures that follow derives from the operations performed between the oracle and the measurement, which make the terms of the superposition interfere in such a way that the outcome depends on a global property of the function.

## What an oracle proves {#relativizzazione}

The conclusions that can be drawn from oracles are limited, as classical theory has made precisely clear. In 1975 Theodore Baker, John Gill and Robert Solovay constructed two oracles $A$ and $B$ such that

$$\mathrm{P}^A = \mathrm{NP}^A, \quad \mathrm{P}^B \neq \mathrm{NP}^B,$$

where the exponent indicates that every machine of the class can consult the oracle and NP is the class of the problems whose solutions are verified in polynomial time. The theorem shows that the relation between two classes can change with the oracle, and that an argument valid in the presence of any oracle is insufficient to decide whether P and NP coincide.

The same caution applies to the results of this module. Simon’s algorithm proves that there exists an oracle relative to which BQP contains problems outside BPP, and therefore that no efficient classical simulation of quantum computers can treat the functions consulted as black boxes. A simulation that exploits the inner structure of the circuits remains possible in principle, and the example of Bernstein and Vazirani will show that in some cases it actually exists.

Within these limits the model retains a twofold interest. In the first place it makes it possible to establish unconditional lower bounds, since the number of queries required is proved by elementary combinatorial arguments; in the second place it indicates which structures a quantum computer is able to recognise, and periodicity, identified in this way, led Peter Shor from Simon’s algorithm to the factorisation of integers, which will be the subject of module 5.

## Exercise: An oracle for the disjunction {#disgiunzione}

Build the operator $U_f$ defined by (2) for the function $f(x) = x_1 \vee x_0$, which is 1 when at least one of the two digits of the input is 1. The register `a` must be unchanged at the end of the circuit, and the check examines the effect on all the basis states and on their superpositions.

```inizio
qubit[2] a;
qubit b;
// The oracle.

```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// By De Morgan’s laws the disjunction is the negation of the AND of the negations: the inputs are negated.
x a;
// The AND of the negated digits is computed.
ccx a[1], a[0], b;
// The inputs are restored.
x a;
// The result is negated.
x b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
x a;
ccx a[1], a[0], b;
x b;
```
```suggerimento
By one of De Morgan’s laws, $x_1 \vee x_0$ is the negation of the conjunction of the negations of $x_1$ and $x_0$.
```
```suggerimento
The inputs negated before the `ccx` must be negated a second time, so that the register `a` returns to its initial value.
```
