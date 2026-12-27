---
titolo: Search without structure
obiettivo: Describe Grover’s algorithm and follow it on four possibilities.
simbolo: ago
slide: 61
fonti: L. K. Grover, A Fast Quantum Mechanical Algorithm for Database Search, 1996 | L. K. Grover, Quantum Mechanics Helps in Searching for a Needle in a Haystack, 1997 | Mermin, §§4.2, 4.5
---
The algorithms of Simon and of Shor owe their effectiveness to a regularity of the function examined. In 1996 Lov Grover, another researcher at Bell Laboratories, raised the opposite question: what advantage can be obtained when nothing is known of the function, except that it takes the value 1 at one or a few points. The answer was an algorithm that finds one of these points with a number of queries proportional to the square root of the number of possibilities. The advantage is more modest than the exponential one, but the field of application is much wider, since almost every search problem can be reduced to this form.

## The problem and its classical cost {#problema}

Let $f$ be a function that associates a bit with each of $N$ elements, and let the **solutions** be the elements on which it is 1. Suppose that there is a single solution and that the function is accessible only through an oracle. A classical procedure examines the elements one after another, and since every negative answer excludes only the element queried, after $k$ queries the probability of having met the solution is $k/N$; on average $(N+1)/2$ of them are needed, and no classical strategy can reduce their number.

The title of the original article refers to the search of a database, but the comparison must be understood with caution. The oracle is a circuit capable of recognising a solution when it is presented with one, for example of verifying whether a key correctly decrypts a message or whether an assignment satisfies a formula. For a list of data without rules the circuit would have to contain the list itself, and its construction would have a cost proportional to $N$, sufficient to cancel the benefit.

## The two operations {#operazioni}

The algorithm starts from the uniform superposition, in which all the amplitudes are $1/\sqrt{N}$, and repeats two operations.

The first is the application of the oracle with the target in the state $\ket{-}$, which through the phase kickback changes the sign of the amplitudes of the solutions:

$$\ket{x} \mapsto (-1)^{f(x)} \ket{x}.$$

The second, the **diffuser**, does not depend on $f$ and transforms every amplitude into its mirror image with respect to the mean $\bar{a}$ of all of them:

$$a_x \mapsto 2\bar{a} - a_x.$$

The oracle makes the amplitude of the solution negative and leaves the mean slightly lower than the remaining amplitudes. The reflection that follows brings the latter back almost to their previous value and transfers to the solution about twice the mean, increasing its modulus.

```figura nome=media
Two iterations of the algorithm on eight elements, with solution 101. The columns pointing downwards represent negative amplitudes, the red line the mean.
```

## Four elements {#quattro}

With $N = 4$ the calculation is completed in a single iteration. The initial amplitudes are 1/2; after the oracle that of the solution is $-1/2$, and the mean

$$\bar{a} = \frac{1}{4}\left(3 \cdot \frac{1}{2} - \frac{1}{2}\right) = \frac{1}{4}.$$

By (2) the three ordinary amplitudes become $2 \cdot 1/4 - 1/2 = 0$, and that of the solution $2 \cdot 1/4 + 1/2 = 1$. The measurement gives the solution with certainty after a single query, while a classical procedure requires up to three.

```esempio vista=amplitudes
// Finds the solution 11 among four elements with a single query.

// The register distinguishes four elements.
qubit[2] q;
// Two bits keep the element found.
bit[2] c;
// Prepares four amplitudes equal to 1/2.
h q;
// The oracle changes the sign of the amplitude of 11.
cz q[1], q[0];
// The diffuser begins by taking the uniform state back to 00.
h q;
// Transforms 00 into 11.
x q;
// Changes the sign of the amplitude of 11.
cz q[1], q[0];
// Takes 11 back to 00.
x q;
// Concludes the diffuser, and concentrates the amplitude on the solution.
h q;
// Reads the solution, which appears with certainty.
c = measure q;
```
```uscita
11 1
```

## The circuit of the diffuser {#diffusore}

The mean of the amplitudes is related to the inner product with the uniform state $\ket{u}$, since $\braket{u}{\psi} = \sqrt{N}\,\bar{a}$. Formula (2) is therefore equivalent to the operator

$$D = 2\ket{u}\bra{u} - I,$$

a reflection that leaves $\ket{u}$ unchanged and changes the sign of every state orthogonal to it. The gates H transform $\ket{u}$ into $\ket{0 \ldots 0}$ and vice versa, so that between two series of gates H it is sufficient to have an operation that distinguishes $\ket{0 \ldots 0}$ from the other basis states. The program carries it out with the gates X and a controlled phase, which change the sign of $\ket{00}$ alone; the result is the operator $-D$, and the difference consists in a common phase, without observable effects.

In the following program the solution is 01, and only the oracle changes.

```esempio vista=interference
// Finds the solution 01 among four elements with the same diffuser.

// The register distinguishes four elements.
qubit[2] q;
// Two bits keep the element found.
bit[2] c;
// Prepares four amplitudes equal to 1/2.
h q;
// The oracle inverts the first digit, and thus transforms 01 into 11.
x q[1];
// Changes the sign of the amplitude of 11.
cz q[1], q[0];
// Restores the first digit: the sign remains associated with 01.
x q[1];
// The diffuser begins by taking the uniform state back to 00.
h q;
// Transforms 00 into 11.
x q;
// Changes the sign of the amplitude of 11.
cz q[1], q[0];
// Takes 11 back to 00.
x q;
// Concludes the diffuser, and concentrates the amplitude on the solution.
h q;
// Reads the solution, which appears with certainty.
c = measure q;
```
```uscita
01 1
```

## The classical counterpart {#classico}

Exhaustive search is the most general procedure in computer science, and the term of comparison for all the others. A probabilistic algorithm that draws elements at random has at each step a probability of success $1/N$, and after $k$ steps a probability close to $k/N$, which grows linearly with the number of attempts. Grover’s algorithm increases at every step, by an almost constant quantity, the **amplitude** of the solution, which after $k$ steps is of the order of $2k/\sqrt{N}$; the probability, which is its square, grows as $4k^2/N$. The quadratic advantage therefore derives from Born’s rule, because what grows in proportion to the number of steps is the amplitude, of which the probability is the square.

## Exercise: The oracle for 10 {#casella_10}

Write the oracle that changes the sign of the amplitude of 10.

```inizio
qubit[2] q;
bit[2] c;
h q;
// The oracle.

// The diffuser.
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit[2] q;
bit[2] c;
h q;
// The second digit is inverted before the controlled phase and restored after it.
x q[0];
cz q[1], q[0];
x q[0];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[2] q;
bit[2] c;
h q;
z q[1];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```suggerimento
The gate `cz` acts on the state 11 alone: 10 must be transformed into 11, the gate applied, and the transformation undone.
```
