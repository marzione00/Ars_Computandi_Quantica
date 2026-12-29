---
titolo: Search without structure
obiettivo: Describe Grover’s algorithm and follow it on four possibilities.
simbolo: ago
slide: 61
fonti: L. K. Grover, A Fast Quantum Mechanical Algorithm for Database Search, 1996 | L. K. Grover, Quantum Mechanics Helps in Searching for a Needle in a Haystack, 1997 | Mermin, §§4.2, 4.5
---
The algorithms of Simon and of Shor owe their effectiveness to a regularity of the function examined. In 1996 Lov Grover, another researcher at Bell Laboratories, raised the opposite question: what advantage can be obtained when nothing is known of the function, except that it takes the value 1 at one or a few points. The answer was an algorithm that finds one of these points with a number of queries proportional to the square root of the number of possibilities. The advantage is more modest than the exponential one, but the field of application is much wider, since almost every search problem can be reduced to this form.

## The problem and its classical cost {#problema}

An oracle evaluates a Boolean function $f$ on a set of $N$ elements. The **solutions** are the elements on which the function returns one. Suppose there is just one solution, equally likely to be in any position. Each negative answer leaves all untested elements equally likely, so the probability of a positive answer after $k$ distinct queries is $k/N$. The mean number of queries up to and including the positive answer is $(N+1)/2$.

If the task is to identify the solution, the last element need not be tested once all others have been ruled out. For four elements, the four possible costs are 1, 2, 3 and 3 queries, with a mean of 9/4.

The word “database” in the title of Grover’s paper deserves some care. A circuit can test an assignment directly from a Boolean formula, as in lesson 6.3. If all we have is a table of $N$ values, reading the entire table to build the oracle already takes work proportional to its length. The query model excludes this setup cost.

## The two operations {#operazioni}

The algorithm starts from the uniform superposition, in which all the amplitudes are $1/\sqrt{N}$, and repeats two operations.

The first is the application of the oracle with the target in the state $\ket{-}$, which through the phase kickback changes the sign of the amplitudes of the solutions:

$$\ket{x} \mapsto (-1)^{f(x)} \ket{x}.$$

The second, the **diffuser**, does not depend on $f$ and transforms every amplitude into its mirror image with respect to the mean $\bar{a}$ of all of them:

$$a_x \mapsto 2\bar{a} - a_x.$$

Equation (2) reverses the deviation of each amplitude from the mean and preserves the mean itself. With eight elements the first query changes the sign of one amplitude, bringing the mean down to about 0.265. Reflection takes the amplitude of the solution from about −0.354 to 0.884, giving a success probability of 25/32.

```figura nome=media
Two iterations of the algorithm on eight elements, with solution 101. The columns pointing downwards represent negative amplitudes, the red line the mean.
```

## Four elements {#quattro}

With $N = 4$ the calculation is completed in a single iteration. The initial amplitudes are 1/2; after the oracle that of the solution is $-1/2$, and the mean

$$\bar{a} = \frac{1}{4}\left(3 \cdot \frac{1}{2} - \frac{1}{2}\right) = \frac{1}{4}.$$

By (2) the three unmarked amplitudes become $2 \cdot 1/4 - 1/2 = 0$ and the amplitude of the solution becomes $2 \cdot 1/4 + 1/2 = 1$. A single query therefore gives the solution with certainty, whereas a classical search can require three queries. In the Amplitudes view the arrow for 11 points left just before measurement. The next section explains the sign difference.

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

In a classical search without replacement each new query adds $1/N$ to the probability of having received a positive answer. After $k$ queries this probability is exactly $k/N$. A final guess among the untested elements gives one more chance of success.

In the early iterations the mean changes very little, so the **amplitude** of the solution increases by about twice the initial amplitude per iteration. After $k$ iterations the amplitude is approximately $2k/\sqrt{N}$ and the probability is approximately $4k^2/N$, provided the accumulated increment dominates the initial amplitude and the iteration count is still small compared with the square root of the number of elements.

## Exercise: The oracle for 10 {#casella_10}

Insert a phase oracle that reverses the sign of the amplitude of 10 alone. Leave the preparation, diffuser and measurement unchanged.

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
```regola dopo=2
Keep the preparation, diffuser and measurement unchanged. The oracle must reverse the sign of the amplitude of 10 alone.
```
```suggerimento
The gate `cz` acts on the state 11 alone: 10 must be transformed into 11, the gate applied, and the transformation undone.
```
