---
titolo: Automata, languages and models of computation
obiettivo: Order the machines by the memory they have and compare their power.
simbolo: automa
fonti: S. C. Kleene, Representation of Events in Nerve Nets and Finite Automata, 1956 | N. Chomsky, Three Models for the Description of Language, 1956 | M. O. Rabin, D. Scott, Finite Automata and Their Decision Problems, 1959
---
The Turing machine describes everything that is computable, and for this reason it is ill suited to distinguishing simple problems from complex ones. In the nineteen-fifties, while electronic computers were coming into use, attention turned to weaker machines, born of interests far removed from one another: the model of neurons proposed by Warren McCulloch and Walter Pitts in 1943, which Stephen Kleene translated into the theory of automata, and the mathematical study of languages undertaken by Noam Chomsky. The two lines of research led to a common classification, in which to every type of grammar there corresponds a type of machine, characterised by the memory at its disposal.

## Problems and languages {#linguaggi}

Different machines are compared on problems whose answer is either affirmative or negative. Given an alphabet $\Sigma$, the set of the finite words that can be formed with it is denoted by $\Sigma^*$; a decision problem is then identified with the **language** $L \subseteq \Sigma^*$ of the words for which the answer is yes, and to solve it means to recognise whether a given word belongs to it. The multiples of 3 written in base two, the expressions with balanced brackets and the programs that halt are, in this sense, three languages.

## Finite automata {#automi}

The simplest machine has no auxiliary tape: it reads the word from left to right, one symbol at a time, and its only memory is the state in which it finds itself. A **finite automaton** is determined by a finite set $Q$ of states, by a transition function $\delta : Q \times \Sigma \to Q$, by an initial state and by a set of accepting states; the word belongs to the language if the reading ends in one of the latter.

An example is the recognition of the multiples of 3, which rests on a property of binary notation: appending a digit $b$ to a number $m$ turns it into $2m + b$, and the remainder of the division by 3 is updated according to the rule

$$r' = (2r + b) \bmod 3,$$

which depends only on the previous remainder and on the digit read. Three states, one for each remainder, are therefore sufficient for numbers of any length.

```figura nome=automa
The automaton that computes the remainder of the division by 3. The arrow followed at each step is determined by the state and by the digit read.
```

Because the memory is limited, some languages, even of elementary structure, are beyond the reach of every finite automaton. The proof is provided by the language of the words formed by $k$ zeros followed by $k$ ones. An automaton with $N$ states that reads $N + 1$ zeros passes twice through the same state, after reading $i$ of them and after reading $j$, with $i \neq j$; from then on it behaves in the same way in the two cases, and if it accepts the word with $i$ zeros and $i$ ones it necessarily also accepts the one with $j$ zeros and $i$ ones, which does not belong to the language. No finite automaton can therefore recognise it, because it would have to count without limit.

## The Chomsky hierarchy {#gerarchia}

Adding memory progressively enlarges the class of the languages that can be recognised. A stack, from which only the last symbol deposited can be read, makes it possible to treat the context-free languages, which describe the nested structure of arithmetical expressions and of programs; a tape of length proportional to the input leads to the context-sensitive languages, and an unlimited tape to the Turing machine. The inclusions between the four levels are all proper.

```figura nome=linguaggi
The four levels of the Chomsky hierarchy, with the kind of memory that each requires.
```

Above the Turing machine the hierarchy stops, because the enrichments that have been proposed do not extend the class of the computable functions: several tapes, a two-dimensional tape or a random-access memory, like that of real computers, define models that simulate one another with a polynomial increase in time.

## Choice and chance {#nondeterminismo}

Two extensions of the Turing machine prepare the comparison with quantum computation. The first originates in a paper of 1959, in which Michael Rabin and Dana Scott defined **nondeterministic** finite automata; transferred to the Turing machine, it allows one and the same configuration to have several successors, and establishes that a word is accepted when at least one of the possible paths leads to acceptance. A deterministic machine can simulate the one thus extended by examining the paths one after the other, but their number generally grows exponentially with the length of the computation.

A **probabilistic** machine also allows several successors, each of which is however assigned a probability. The distribution of the configurations is a vector $p$ of non-negative numbers with sum 1, and a step of the computation transforms it by means of a matrix $S$ whose columns have sum 1:

$$p' = S\,p, \quad \sum_i S_{ij} = 1.$$

A quantum machine replaces the vector of probabilities with a vector of complex numbers and the stochastic matrix with a unitary matrix, which preserves the sum of the squared moduli. The three notions therefore differ in the way in which the contributions of the paths leading to the same configuration are combined: in the nondeterministic machine it is sufficient that one exists, in the probabilistic one the contributions add up without being able to cancel, in the quantum one they can interfere.

The following program compares the last two. The gate H applied to `q[1]` twice in a row brings the qubit back to its initial state, because the two paths that lead to 1 have opposite signs; the measurement inserted between the two applications on `q[0]` turns the amplitudes into probabilities, and the result is that of a coin tossed twice.

```esempio vista=results
// Compares two consecutive H gates with two tosses of a coin.

// q[1] follows the quantum rules, q[0] is read halfway through the computation.
qubit[2] q;
// The two bits keep the results.
bit[2] c;
// Performs the first step of the quantum machine.
h q[1];
// Performs the second step, in which the paths interfere.
h q[1];
// Performs the first toss of the coin.
h q[0];
// Reading the first toss removes the superposition.
c[0] = measure q[0];
// Performs the second toss.
h q[0];
// Reads the result of the quantum machine, which is always 0.
c[1] = measure q[1];
// Reads the second toss, which gives 0 and 1 with equal probability.
c[0] = measure q[0];
```
```uscita
00 1/2
01 1/2
```

The widespread opinion that a quantum computer examines all the possibilities and picks the right one confuses the third notion with the first.

## Exercise: An automaton for parity {#parita}

An automaton with two states accepts the words that contain an odd number of 1s: the state changes when the digit read is 1 and stays the same when it is 0. Complete the circuit, in which the qubit `m` represents the state and the register `a` the word, read from `a[2]` to `a[0]`.

```inizio
qubit[3] a;
qubit m;
// The reading of the first digit.
cx a[2], m;
// The reading of the other two.

```
```soluzione confronta=trasformazione
qubit[3] a;
qubit m;
cx a[2], m;
// The second digit changes the state when it is 1.
cx a[1], m;
// The third digit acts in the same way.
cx a[0], m;
```
```sbagliata
qubit[3] a;
qubit m;
cx a[2], m;
ccx a[1], a[0], m;
```
```suggerimento
The transition function is $\delta(s, b) = s \oplus b$, and the same rule holds at every reading.
```
