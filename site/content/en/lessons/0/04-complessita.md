---
titolo: The complexity of computation
obiettivo: Distinguish tractable problems from those for which only procedures of prohibitive cost are known.
simbolo: crescita
fonti: J. Hartmanis, R. E. Stearns, On the Computational Complexity of Algorithms, 1965 | J. Edmonds, Paths, Trees, and Flowers, 1965 | S. A. Cook, The Complexity of Theorem-Proving Procedures, 1971 | R. M. Karp, Reducibility Among Combinatorial Problems, 1972 | J. Gill, Computational Complexity of Probabilistic Turing Machines, 1977
---
A problem that can be solved in principle may be inaccessible in practice. Kurt Gödel had already grasped the implications in 1956, when in a letter to John von Neumann he asked how fast the number of steps needed to find the proof of a formula grows with its length, observing that a favourable answer would have allowed the work of the mathematician to be entrusted to a machine. The letter remained unknown for decades, and the theory that would make its question precise developed independently in the following decade.

## Time as a measure {#tempo}

In 1965 Juris Hartmanis and Richard Stearns proposed to classify problems by the number $T(n)$ of steps that a Turing machine performs, in the worst case, on inputs of length $n$, and proved that a sufficiently longer time makes it possible to solve more problems. Since the exact value of $T(n)$ depends on the model of machine, what matters is its trend, which is expressed by neglecting constant factors: one writes $T(n) = O(g(n))$ when there are two constants $c$ and $n_0$ such that

$$T(n) \leq c\,g(n) \quad \text{for every}\; n \geq n_0.$$

Alan Cobham and Jack Edmonds indicated the threshold that was to prevail: a problem is considered tractable when it admits an algorithm of polynomial cost, $O(n^k)$ for some fixed $k$. A polynomial of high degree is as prohibitive as an exponential, and the criterion is therefore partly conventional, but it is justified by two properties of the resulting class **P**: its independence of the model of machine and its stability under the composition of algorithms.

```figura nome=crescita
Three laws of growth, drawn in proportion. For very small inputs the differences are modest, then the exponential trend overtakes every other.
```

## Finding and verifying {#np}

For many problems of great interest only algorithms of exponential cost are known, although a solution, once proposed, can be checked quickly. **Satisfiability** is the model: given a Boolean formula, establish whether there is an assignment of the variables that makes it true. The assignments are $2^n$, but checking one of them only requires evaluating the formula. The class **NP** collects the decision problems that have this property: a language $L$ belongs to it if there is a polynomial algorithm $V$ such that

$$x \in L \quad \Leftrightarrow \quad \text{there is}\; w,\; |w| \leq |x|^k,\; \text{with}\; V(x, w) = 1,$$

where the string $w$, called a certificate, has polynomial length. Every problem in P belongs to NP, because the verifier can ignore the certificate; whether the opposite inclusion also holds is the question **P = NP**, which is still open.

In 1971 Stephen Cook proved that satisfiability represents the whole class: every problem in NP can be transformed in polynomial time into a problem of satisfiability, so that an efficient algorithm for this problem alone would provide one for all the others. Problems with this property are called **NP-complete**. Leonid Levin reached a similar result in the Soviet Union, and in 1972 Richard Karp showed that twenty-one classical problems of combinatorics and optimisation are NP-complete, problems studied separately until then and found to be equivalent up to a polynomial transformation.

```figura nome=classi
The classes P, NP, PSPACE and EXP. The last one certainly contains problems outside the first, but it is not known which of the three inclusions is proper.
```

The position of quantum computation with respect to these classes is known only in part. The factoring of integers, which Shor’s algorithm carries out in polynomial time, belongs to NP, but there are good reasons to believe that it is not NP-complete; for NP-complete problems no efficient quantum algorithm is known, and Grover’s algorithm offers only a quadratic improvement over the examination of all the certificates.

## Chance as a resource {#caso}

In the nineteen-seventies it was discovered that an algorithm can take advantage of random choices. Robert Solovay and Volker Strassen, and independently Michael Rabin, found procedures that establish whether a number is prime with an error probability as small as desired, at a time when no polynomial deterministic algorithm was known; one was found only in 2002. John Gill gave the notion a general form, defining the class BPP of the problems solvable in polynomial time with an error probability not greater than 1/3.

The threshold can be lowered by **amplification**: the computation is repeated an odd number $m$ of times and the most frequent answer is adopted. If each run is wrong with probability at most 1/3, the probability that the majority is wrong is bounded by

$$P_{\text{error}} \leq \left(\frac{8}{9}\right)^{m/2},$$

and decreases exponentially with $m$. The following program carries out one step of a probabilistic procedure: it chooses at random the values of three variables and verifies the formula $(x_2 \vee x_1) \wedge \neg x_0$. The gate H followed by a measurement provides the toss of a coin, and the rest of the circuit is classical.

```esempio vista=results
// Draws a random assignment and verifies the formula (x2 OR x1) AND NOT x0.

// The register contains the three variables of the formula.
qubit[3] a;
// The qubit receives the value of the disjunction x2 OR x1.
qubit w;
// The qubit receives the value of the formula.
qubit v;
// The bit keeps the result of the check.
bit c;
// Draws the value of each variable at random.
h a;
// Negates x2 and x1, according to De Morgan’s law.
x a[{2, 1}];
// Computes the AND of the negations.
ccx a[2], a[1], w;
// Negates the result and obtains the disjunction.
x w;
// Restores x2 and x1.
x a[{2, 1}];
// Negates x0 for the verification of the second part.
x a[0];
// Computes the value of the formula.
ccx w, a[0], v;
// Restores x0.
x a[0];
// Reads 1 when the assignment satisfies the formula.
c = measure v;
```
```uscita
0 5/8
1 3/8
```

Three assignments out of eight satisfy the formula, and a random draw finds one with probability 3/8. When the favourable assignments are rare the method becomes ineffective, and the fraction $M/N$ of the solutions determines the number of attempts, on average $N/M$. Grover’s algorithm, in module 6, will start from the same verification circuit and will reduce that number to a multiple of $\sqrt{N/M}$.

## Exercise: A formula with a single solution {#formula}

Change the verification so that `c` is 1 only for the assignment $x_2 = 1$, $x_1 = 1$, $x_0 = 0$. The probability of finding it by chance must be 1/8.

```inizio
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
// Compute in w the conjunction of x2 and x1, and in v the value of the formula.

c = measure v;
```
```soluzione confronta=uscita
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
// The conjunction of the first two variables.
ccx a[2], a[1], w;
// The second conjunction requires the negation of x0.
x a[0];
ccx w, a[0], v;
x a[0];
c = measure v;
```
```sbagliata
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
cx a[2], w;
x a[0];
ccx w, a[0], v;
c = measure v;
```
```suggerimento
The formula required is $x_2 \wedge x_1 \wedge \neg x_0$, and it is computed with two Toffoli gates.
```
