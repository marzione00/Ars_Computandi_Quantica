---
titolo: Computation as a mathematical problem
obiettivo: Follow the birth of the notion of algorithm and prove that some problems have none.
simbolo: nastro
fonti: D. Hilbert, W. Ackermann, Grundzüge der theoretischen Logik, 1928 | K. Gödel, Über formal unentscheidbare Sätze, 1931 | J. B. Rosser, Extensions of Some Theorems of Gödel and Church, 1936 | A. Church, An Unsolvable Problem of Elementary Number Theory, 1936 | A. Church, A Note on the Entscheidungsproblem, 1936 | A. M. Turing, On Computable Numbers, 1936
---
The idea that reasoning can be reduced to a computation is centuries older than the existence of computers. In the seventeenth century Gottfried Wilhelm Leibniz imagined a symbolic language in which controversies would be settled by carrying out operations, and two centuries later mathematical logic gave that project a rigorous formulation. The notion of procedure on which it rested nevertheless remained undetermined: as long as one merely exhibited methods that worked, intuition was enough to recognise them, whereas a proof that no method exists requires a definition capable of including them all.

## The decision problem {#decisione}

The question acquired importance with the programme of David Hilbert, who intended to place the whole of mathematics on axiomatic foundations whose consistency could be proved. In the treatise published in 1928 with Wilhelm Ackermann he indicated as the main problem of logic the **Entscheidungsproblem**, the decision problem: to find a procedure that, given a formula of first-order logic, establishes in a finite number of steps whether it is universally valid.

A first limit emerged in 1931, when Kurt Gödel proved that every consistent axiomatic system that is sufficiently expressive, and whose axioms can be recognised by an effective procedure, contains propositions that it can neither prove nor refute; the hypothesis of consistency that he employed was stronger than the ordinary one, to which Barkley Rosser brought the result back in 1936. The theorem ruled out completeness and left the decision problem open, since a procedure might have recognised the valid formulas without passing through a proof internal to the system; to address it one had first to establish what was to be understood by a procedure.

## The Turing machine {#macchina}

The answer was given in 1936 by two independent works. In the first Alonzo Church proposed to identify the effectively calculable functions with those definable in his $\lambda$-calculus, and proved that the decision problem has no solution, at first for the systems containing a part of arithmetic and then, in a short note of the same year, for the logic considered by Hilbert. Alan Turing, not yet twenty-four, reached the same conclusion by analysing what a person does when carrying out a calculation with pencil and paper: he or she observes a limited number of symbols, changes some of them, shifts attention a short distance away and passes from one state of mind to another, chosen among a finite number of possibilities.

The resulting machine consists of an unlimited tape divided into cells, of a head that reads one cell at a time and of a table. Formally it is described by a function

$$\delta : Q \times \Gamma \to \Gamma \times \{\leftarrow, \cdot, \rightarrow\} \times Q,$$

where $Q$ is the finite set of states and $\Gamma$ that of symbols, which assigns to every pair formed by the state and the symbol read the symbol to be written, the movement of the head and the new state.

```figura nome=macchina
A machine with three states that computes the successor of a binary number. In the state A it runs along the number to its end, in the state B it carries towards the left, in the state F it stops.
```

The same operations can be described by a circuit, which deals with numbers of a fixed length. The following program computes the successor of 011: each digit changes its value when all those on its right are 1, and the order of the gates, from the most significant digit to the least significant one, ensures that every decision is based on the initial digits.

```esempio vista=results
// Computes the successor of the number 011.

// The register contains the three digits of the number, from q[2], of greatest weight, to q[0].
qubit[3] q;
// Three bits keep the result.
bit[3] c;
// Writes the digit of weight 2.
x q[1];
// Writes the digit of the units.
x q[0];
// The digit of weight 4 changes if the other two are 1.
ccx q[1], q[0], q[2];
// The digit of weight 2 changes if that of the units is 1.
cx q[0], q[1];
// The digit of the units always changes.
x q[0];
// Reads the successor.
c = measure q;
```
```uscita
100 1
```

The table of a machine is itself a finite text, and can therefore be written on the tape of another machine. Starting from this observation Turing described a machine $U$, called **universal**, which receives the description $\langle M \rangle$ of any machine together with an input $x$ and reproduces its behaviour:

$$U(\langle M \rangle, x) = M(x).$$

The distinction between the device and the program, on which every modern computer rests, has its theoretical origin in this construction.

## A problem without an algorithm {#arresto}

The possibility of treating a machine as a datum also entails the existence of unsolvable problems. The example that has become canonical, and that in its present form is later than Turing’s article, is the **halting problem**: given a machine $M$ and an input $x$, establish whether the computation of $M$ on $x$ comes to an end.

Suppose that a machine $H$ solves the problem, and build a machine $D$ that, given the description $\langle M \rangle$, consults $H$ about the behaviour of $M$ on its own description and does the opposite of what it is told:

$$D(\langle M \rangle) \;\text{halts} \quad \Leftrightarrow \quad M(\langle M \rangle) \;\text{does not halt}.$$

Setting $M = D$ one finds that $D$, applied to its own description, halts if and only if it does not halt. The contradiction shows that $H$ cannot exist. The structure of the argument is that of the diagonal procedure with which Georg Cantor had proved, in 1891, that the infinite sequences of two symbols cannot be listed, finding again by another route the result on the real numbers that he had obtained in 1874: one builds an object that differs from each element of the list at least in the position that corresponds to it.

```figura nome=diagonale
The diagonal argument applied to machines. The row of D is obtained by inverting the diagonal of the table, and cannot coincide with any of the rows listed.
```

From the undecidability of halting many others follow by **reduction**, that is, by showing that a procedure for the new problem would provide one for the problem already known to be unsolvable. Turing applied the method to the decision problem, translating the operation of a machine into a formula that is valid exactly when the machine performs a certain action.

## The meaning of the thesis {#tesi}

The definition of Turing and that of Church, although stated in very different terms, single out the same class of functions, as Turing proved in an appendix to his work; the same holds for the recursive functions of Gödel and Kleene and for all the models proposed since. On this convergence rests the **Church–Turing thesis**, according to which the functions calculable by an effective procedure are those computable by a Turing machine. The thesis is not a theorem, because one of its terms is an intuitive notion, and the confidence it enjoys derives from the absence of counterexamples over some ninety years.

The boundary between decidable and undecidable problems remains the same for quantum computation, since a circuit on $n$ qubits can be simulated by a Turing machine, by keeping the $2^n$ complex numbers that describe its state and updating them gate after gate to the desired precision; what is undecidable for the latter remains so for the former. The difference concerns the cost of the simulation, and its discussion requires the tools that the next lessons will introduce.

## Exercise: The predecessor {#predecessore}

Build the circuit that replaces every number of three digits with the previous one, and 000 with 111. The check examines the effect on all the inputs.

```inizio
qubit[3] q;
// The predecessor of the number held in q.

```
```soluzione confronta=trasformazione
qubit[3] q;
// The digit of the units always changes.
x q[0];
// If it is now 1, the number ended with 0: a borrow from the digit of weight 2 is needed.
cx q[0], q[1];
// If the digit of weight 2 has also gone from 0 to 1, the borrow continues to the digit of weight 4.
ccx q[1], q[0], q[2];
```
```sbagliata
qubit[3] q;
ccx q[1], q[0], q[2];
cx q[0], q[1];
x q[0];
```
```suggerimento
The predecessor undoes the effect of the successor, and every gate of the previous program is its own inverse.
```
```suggerimento
To invert a sequence of operations one performs the inverses in the opposite order.
```
