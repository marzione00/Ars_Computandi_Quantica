---
titolo: Finding the period
obiettivo: Determine with a measurement the period of a modular multiplication.
simbolo: periodo
slide: 152
fonti: P. W. Shor, Algorithms for Quantum Computation: Discrete Logarithms and Factoring, 1994 | P. W. Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, 1997 | P. W. Shor, The Early Days of Quantum Computation, 2022 | Mermin, §§3.4, 3.7
---
In the spring of 1994 Peter Shor, a researcher at Bell Laboratories, found a quantum algorithm for discrete logarithms and, in the same week in which he presented it at a seminar, one for factoring. The starting point was the work of Daniel Simon: by replacing the XOR with the addition of integers, and the Walsh–Hadamard transform with that of Fourier, the same scheme makes it possible to find the period of a function defined on the natural numbers. The news spread even before the article was written, and quantum computing, cultivated until then by a few specialists, became a recognised field of research.

## The order of a number {#ordine}

Let $a$ and $N$ be two integers without common divisors. The powers of $a$, reduced modulo $N$, take a finite number of values and sooner or later repeat; since multiplication by $a$ is invertible, the first repetition is the value 1. The smallest positive integer $r$ for which

$$a^r \equiv 1 \pmod{N}$$

is called the **order** of $a$ modulo $N$, and it is the period of the function $f(x) = a^x \bmod N$. For $a = 2$ and $N = 15$ the remainders are 1, 2, 4, 8, 1, 2, 4, 8, and the order is 4.

When $N$ has hundreds of digits the order is in general comparable in size with $N$ itself, and calculating the powers one after another up to the repetition is impracticable. The value of the function at a single point is instead obtained quickly, even for an enormous $x$, by means of successive squares: one calculates $a$, $a^2$, $a^4$, $a^8$, and multiplies together those that correspond to the digits 1 of $x$. The number of multiplications is at most twice the number of binary digits of $x$.

## The scheme of the algorithm {#schema}

The circuit employs a register `a` for the exponent, with $Q = 2^t$ possible values, and a register `b` for the remainder. After the gates H and the reversible calculation of $f$ the state is

$$\frac{1}{\sqrt{Q}} \sum_{x=0}^{Q-1} \ket{x}\ket{a^x \bmod N}.$$

Suppose that the register `b` is read: the exponents compatible with the remainder observed form the progression $x_0, x_0 + r, x_0 + 2r, \ldots$, and the register `a` is reduced to their superposition. A direct reading would give one of them at random, and since $x_0$ varies at every run $r$ could not be derived from it. The Fourier transform eliminates the dependence on $x_0$: a translation of the sequence multiplies the coefficients by a phase and leaves their moduli unchanged.

If $r$ divides $Q$, the terms of the progression are $Q/r$ and the amplitude of the outcome $y$ is proportional to

$$\sum_{j=0}^{Q/r - 1} e^{2\pi i\, j r y / Q},$$

which equals $Q/r$ when $y$ is a multiple of $Q/r$ and vanishes in every other case, because the addends are spread uniformly along the circle. The possible outcomes are therefore the $r$ numbers

$$y = k\,\frac{Q}{r}, \quad k = 0, 1, \ldots, r - 1,$$

each with probability $1/r$. As in Simon’s algorithm, the measurement of the second register can be omitted without changing the probabilities.

```figura nome=pettine
The register of the exponents for a = 2 and N = 15, with Q = 16. The colours indicate the remainder; the red columns are the moduli after the transform.
```

## A circuit for multiplication modulo 15 {#moltiplicare}

The base 2 and the modulus 15 allow a circuit of minimal size. Doubling a number of four bits modulo 15 amounts to shifting its digits by one place to the left, bringing the one that goes out back to the end, since $16 \equiv 1$; three swaps are sufficient. The calculation of $2^x$ applies the multiplication by 2 when the digit $x_0$ is 1, that by $2^2 = 4$ when the digit $x_1$ is 1, and no operation for the digit $x_2$, since $2^4 = 16 \equiv 1$.

```esempio vista=results
// Looks for the period of 2^x modulo 15.

// The register contains the exponent, from 0 to 7.
qubit[3] a;
// The register contains the remainder of the power.
qubit[4] b;
// Three bits keep the reading of the first register.
bit[3] c;
// Defines the multiplication by 2 modulo 15, a cyclic shift by one place.
gate times2 a, b, d, e {
  // Takes the second digit to the first place.
  swap a, b;
  // Takes the third digit to the second place.
  swap b, d;
  // Takes the fourth digit to the third place and the first to the last.
  swap d, e;
}
// Defines the multiplication by 4 modulo 15, a shift by two places.
gate times4 a, b, d, e {
  // Swaps the first and the third digit.
  swap a, d;
  // Swaps the second and the fourth digit.
  swap b, e;
}
// Defines the transform on three qubits, with a as the most significant digit.
gate qft3 a, b, d {
  // Processes the first digit.
  h a;
  // Adds the contribution of the second digit.
  cp(pi/2) b, a;
  // Adds the contribution of the third digit.
  cp(pi/4) d, a;
  // Processes the second digit.
  h b;
  // Adds the contribution of the third digit.
  cp(pi/2) d, b;
  // Processes the third digit.
  h d;
  // Brings the digits back to the correct order.
  swap a, d;
}
// Prepares the superposition of the eight exponents.
h a;
// Assigns to the second register the initial value 1.
x b[0];
// Multiplies by 2 if the digit x0 of the exponent is 1.
ctrl @ times2 a[0], b[3], b[2], b[1], b[0];
// Multiplies by 4 if the digit x1 is 1.
ctrl @ times4 a[1], b[3], b[2], b[1], b[0];
// Applies the inverse transform to the register of the exponents.
inv @ qft3 a[2], a[1], a[0];
// Reads a multiple of 8 divided by the period.
c = measure a;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

With $Q = 8$ and $r = 4$ formula (4) predicts the outcomes 0, 2, 4 and 6, as is observed. The use of the inverse transform in place of the direct one changes the sign of the phases and leaves the probabilities equal.

## From the reading to the period {#leggere}

Every reading $y$ gives the fraction $y/Q = k/r$, which reduced to its lowest terms has as denominator $r$ or one of its divisors.

| Reading | Fraction | Denominator |
|---|---|---|
| 010 | 2/8 = 1/4 | 4 |
| 110 | 6/8 = 3/4 | 4 |
| 100 | 4/8 = 1/2 | 2, a divisor of 4 |
| 000 | 0 | no information |

The value found is checked at once, by verifying (1). If the check fails the run is repeated, and the denominators obtained in different trials are combined by means of the least common multiple. The probability that $k$ and $r$ have no common divisors decreases very slowly with $r$, so that a few repetitions are sufficient even for very large numbers.

The example is favourable in two respects, since the period divides $Q$ and the multiplication is a simple shift. The first condition will be dropped in the next lesson; as for the second, a generic modulus requires a complete arithmetic circuit, which with elementary methods uses a number of gates of the order of $n^3$ for numbers of $n$ bits, and which makes up almost the entire cost of the algorithm.

## The classical counterpart {#classico}

The best general procedure for finding a period by consulting the function as a closed box looks for a collision, and requires a number of evaluations of the order of $\sqrt{r}$: with numbers of 600 digits it is out of the question. Shor’s problem differs from Simon’s, however, in one essential respect, because the function $a^x \bmod N$ is given by a formula, and a classical algorithm can exploit its structure. The quantum advantage is therefore not proved: it rests on the absence of an efficient classical procedure, sought without success ever since the question acquired practical importance, and from which, by the reduction that the fourth lesson will present, a fast method of factoring would also be obtained.

## Exercise: The period of base 4 {#base_4}

Complete the circuit so that it calculates $4^x \bmod 15$, whose period is 2.

```inizio
qubit[3] a;
qubit[4] b;
bit[3] c;
gate times4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// The controlled multiplication.

inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```soluzione confronta=uscita
qubit[3] a;
qubit[4] b;
bit[3] c;
gate times4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// The digit x0 carries a factor 4; for the others the factors are 16 and 256, both with remainder 1.
ctrl @ times4 a[0], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```sbagliata
qubit[3] a;
qubit[4] b;
bit[3] c;
gate times4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
ctrl @ times4 a[1], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```suggerimento
Write $4^x = 4^{x_0} \cdot 16^{x_1} \cdot 256^{x_2}$ and calculate the remainders of the three factors.
```
