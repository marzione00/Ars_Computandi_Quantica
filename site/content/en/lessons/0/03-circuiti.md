---
titolo: Boolean circuits, energy and reversibility
obiettivo: Describe a computation by means of logic gates and assess its physical cost.
simbolo: reversibile
fonti: H. M. Sheffer, A Set of Five Independent Postulates for Boolean Algebras, 1913 | C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, 1938 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | C. H. Bennett, Logical Reversibility of Computation, 1973 | T. Toffoli, Reversible Computing, 1980
---
Beside the Turing machine there is a second description of computation, closer to the devices and adopted by quantum computing as its principal model. It originates in the master’s thesis that Claude Shannon submitted in 1937 and published the following year, in which the algebra of logic elaborated by George Boole in the middle of the nineteenth century was applied to networks of switches: every circuit corresponds to a formula, and the simplification of the latter amounts to a saving of components in the former.

## Gates and circuits {#porte}

A **Boolean circuit** is a network without cycles, made of gates that receive one or two bits and return one. The gates AND, OR and NOT realise any function $f$ from $n$ bits to one bit, since it is enough to build, for every input $x$ on which $f(x) = 1$, a product of variables and negations that is 1 only at $x$, and to join the results with OR gates. Their set is for this reason said to be **universal**; Henry Sheffer had already shown in 1913 that a single operation is sufficient, and this can be either the NOR, the negation of the OR, or the NAND, the negation of the AND. Charles Sanders Peirce had reached the same conclusion in 1880, in a paper published only in 1933.

```figura nome=sommatore
The half adder. Two gates are sufficient to add two binary digits: the XOR computes the digit of the units, the AND the carry.
```

The general construction uses a number of gates that may grow exponentially with $n$, and an argument of Shannon shows that for most functions there is no alternative. The functions from $n$ bits to one are in fact

$$2^{2^n},$$

whereas the circuits that can be composed with $g$ gates are at most of the order of $(c\,g)^{2g}$, where $c$ is a constant; for them to suffice to represent all the functions, $g$ must be at least of the order of $2^n / n$. It follows that the hard functions are the great majority, although the argument indicates none of them, and the search for an explicit function that requires very large circuits remains one of the most important open problems of the discipline.

Unlike a Turing machine, a circuit handles inputs of one length only, so that an algorithm corresponds to a family of circuits, one for each $n$, and the family is required to be **uniform**, that is, there must exist an efficient procedure capable of constructing each of its elements; the same condition will be imposed on quantum circuits.

## The physical cost of information {#landauer}

The AND and OR gates do not allow one to go back from the output to the inputs: when an AND returns 0, three pairs of inputs are possible. In 1961 Rolf Landauer, a researcher at IBM, connected this logical property with thermodynamics. The erasure of a bit takes a system from two possible states to one and reduces its entropy by $k \ln 2$; since the total entropy cannot decrease, the environment must receive at least as much, in the form of a quantity of heat

$$Q \geq k T \ln 2,$$

where $k$ is Boltzmann’s constant and $T$ the absolute temperature. At 300 kelvin the limit is about $2.9 \cdot 10^{-21}$ joules, a quantity some orders of magnitude smaller than that dissipated by present devices, which an experiment of 2012 was able to approach with a single particle.

```figura nome=cancellazione
The erasure of a bit represented by the position of a particle. The piston takes both initial values to the same final state, and the work done is given to the environment.
```

## Computing without erasing {#reversibile}

Landauer’s principle sets a limit on erasure alone, and one may ask whether erasure is indispensable. Charles Bennett proved in 1973 that it is not: every Turing machine can be transformed into a reversible machine, which keeps a record of the steps performed, copies the result and then runs the computation backwards, restoring the auxiliary tape to its initial value. Tommaso Toffoli later identified a universal reversible gate, which negates the third bit when the first two are 1:

$$(a, b, c) \mapsto (a,\; b,\; c \oplus ab).$$

With $c = 0$ it yields the AND, with $c = 1$ the NAND, and therefore every Boolean function. The following program uses two reversible gates to build the half adder; the first input remains available, and the second gate replaces the digit $b$ with the sum.

```esempio vista=matrix
// Adds the digits a = 1 and b = 1 with two reversible gates.

// The qubit contains the first addend, which remains unchanged.
qubit a;
// The qubit contains the second addend, and will receive the digit of the sum.
qubit b;
// The qubit contains the carry, initially equal to 0.
qubit r;
// Three bits keep the first addend, the sum and the carry.
bit[3] c;
// Gives the first addend the value 1.
x a;
// Gives the second addend the value 1.
x b;
// The Toffoli gate computes the carry, a AND b.
ccx a, b, r;
// The CNOT gate replaces b with a XOR b.
cx a, b;
// Reads the first addend.
c[2] = measure a;
// Reads the digit of the sum.
c[1] = measure b;
// Reads the carry.
c[0] = measure r;
```
```uscita
101 1
```

Reversibility, born as a question of energy saving, proved to be the condition that makes quantum computing possible, because the evolution of an isolated quantum system is described by unitary operators, which are invertible. The Toffoli and CNOT gates therefore admit a twofold reading, in that they act as classical gates on the basis states and extend by linearity to their superpositions; module 3 will take them as its starting point.

## Exercise: The full adder {#completo}

A full adder receives two digits and the carry from the previous position. Complete the circuit so that `r` contains the outgoing carry, equal to the majority of the three inputs, and `q[0]` the digit of the sum, that is their XOR; the final values of `q[2]` and `q[1]` must be those indicated by the starting program.

```inizio
qubit[3] q;
qubit r;
// The carry produced by the first two digits.
ccx q[2], q[1], r;
// q[1] becomes the XOR of the first two digits.
cx q[2], q[1];
// The contribution of the incoming carry, q[0].

```
```soluzione confronta=trasformazione
qubit[3] q;
qubit r;
ccx q[2], q[1], r;
cx q[2], q[1];
// The carry is also produced when the XOR of the first two digits and the incoming carry are both 1.
ccx q[1], q[0], r;
// The digit of the sum is the XOR of the three inputs.
cx q[1], q[0];
```
```sbagliata
qubit[3] q;
qubit r;
ccx q[2], q[1], r;
cx q[2], q[1];
cx q[1], q[0];
ccx q[1], q[0], r;
```
```suggerimento
The final carry is 1 if the first two digits are both 1, or if only one of them is 1 and the incoming carry is 1. The two cases exclude each other, and their contributions can be added with the XOR.
```
```suggerimento
The second Toffoli gate must come before the CNOT that changes `q[0]`.
```
