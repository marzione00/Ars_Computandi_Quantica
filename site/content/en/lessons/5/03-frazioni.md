---
titolo: Continued fractions
obiettivo: Reconstruct the period from an approximate reading.
simbolo: quoziente
fonti: Euclid, Elements, book VII | G. H. Hardy, E. M. Wright, An Introduction to the Theory of Numbers, 1938 | P. W. Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, 1997 | Mermin, §3.7, app. K
---
In the previous lesson the period divided exactly the number $Q$ of the exponents, and the reading was an integer multiple of $Q/r$. In general $r$ is unknown and $Q$ is a power of two, so that the coincidence is exceptional. The outcomes then gather around the values $kQ/r$, which are not integers, and the period must be derived from an approximation. The problem of finding a simple fraction close to a given number was solved by Greek mathematics, with a procedure that can be read in Euclid’s *Elements*, and its modern theory goes back to Euler and Lagrange.

## An approximate reading {#approssimata}

Consider the function $f(x) = 2^x \bmod 7$, whose values 1, 2, 4 repeat with period 3. With a register of four qubits $Q = 16$, and $Q/r = 16/3$ is not an integer. The sum (3) of the previous lesson no longer vanishes for all the other values of $y$, and the amplitude remains large only when its addends have close phases, which happens if $r y$ is near a multiple of $Q$. More precisely, for every $k$ there is an integer $y$ such that

$$\left| \frac{y}{Q} - \frac{k}{r} \right| \leq \frac{1}{2Q},$$

and the total probability of reading one of these $r$ values is at least $4/\pi^2$, apart from corrections that are negligible when $Q$ is much larger than $r$.

```esempio vista=results
// Looks for the period of 2^x modulo 7, which does not divide 16.

// The register contains the exponent, from 0 to 15.
qubit[4] a;
// The register contains the remainder, from 1 to 6.
qubit[3] b;
// Four bits keep the reading.
bit[4] c;
// Defines the multiplication by 2 modulo 7, a cyclic shift of the three digits.
gate times2 a, b, d {
  // Takes the second digit to the first place.
  swap a, b;
  // Takes the third digit to the second place and the first to the last.
  swap b, d;
}
// Defines the multiplication by 4 modulo 7, the shift in the opposite direction.
gate times4 a, b, d {
  // Takes the second digit to the last place.
  swap b, d;
  // Completes the shift.
  swap a, b;
}
// Defines the transform on four qubits, with a as the most significant digit.
gate qft4 a, b, d, e {
  // Processes the first digit.
  h a;
  // Adds the contribution of the second digit.
  cp(pi/2) b, a;
  // Adds the contribution of the third digit.
  cp(pi/4) d, a;
  // Adds the contribution of the fourth digit.
  cp(pi/8) e, a;
  // Processes the second digit.
  h b;
  // Adds the contribution of the third digit.
  cp(pi/2) d, b;
  // Adds the contribution of the fourth digit.
  cp(pi/4) e, b;
  // Processes the third digit.
  h d;
  // Adds the contribution of the fourth digit.
  cp(pi/2) e, d;
  // Processes the fourth digit.
  h e;
  // Swaps the first and the last digit.
  swap a, e;
  // Swaps the two central digits.
  swap b, d;
}
// Prepares the superposition of the sixteen exponents.
h a;
// Assigns to the second register the initial value 1.
x b[0];
// Multiplies by 2 if the digit x0 is 1.
ctrl @ times2 a[0], b[2], b[1], b[0];
// Multiplies by 4 if the digit x1 is 1.
ctrl @ times4 a[1], b[2], b[1], b[0];
// Multiplies by 2, the remainder of 2^4 modulo 7, if the digit x2 is 1.
ctrl @ times2 a[2], b[2], b[1], b[0];
// Multiplies by 4, the remainder of 2^8 modulo 7, if the digit x3 is 1.
ctrl @ times4 a[3], b[2], b[1], b[0];
// Applies the inverse transform to the register of the exponents.
inv @ qft4 a[3], a[2], a[1], a[0];
// Reads a number close to a multiple of 16/3.
c = measure a;
```
```uscita
0000 0.335938
0001 0.002817
0010 0.003629
0011 0.005973
0100 0.015625
0101 0.229513
0110 0.058871
0111 0.011698
1000 0.007813
1001 0.011698
1010 0.058871
1011 0.229513
1100 0.015625
1101 0.005973
1110 0.003629
1111 0.002817
```

The three maxima correspond to 0, 5 and 11, the integers nearest to 0, 5.33 and 10.67.

## Euclid’s algorithm {#euclide}

A **continued fraction** expresses a number as a succession of divisions:

$$\frac{11}{16} = \frac{1}{1 + \frac{5}{11}} = \frac{1}{1 + \frac{1}{2 + \frac{1}{5}}}.$$

The terms 1, 2, 5 are the quotients of the successive divisions of 16 by 11, of 11 by 5 and of 5 by 1, that is, those of Euclid’s algorithm for the greatest common divisor. Interrupting the expansion one obtains the **convergents**, in order 1/1, 2/3 and 11/16, each of which is the best approximation among all the fractions with a denominator not greater than its own.

```figura nome=quoziente
The expansion of 11/16 represented by means of a rectangle filled with squares. The number of squares of each size is a term of the continued fraction.
```

If $p_j/q_j$ are the convergents and $c_j$ the terms, numerators and denominators are calculated with the rule

$$p_j = c_j\, p_{j-1} + p_{j-2}, \quad q_j = c_j\, q_{j-1} + q_{j-2}.$$

## The theorem that justifies the method {#teorema}

A classical theorem states that, if a fraction $k/r$ in its lowest terms is less than $1/(2r^2)$ away from a number $\phi$, it is one of the convergents of $\phi$. To apply it to the reading $\phi = y/Q$, compare the error guaranteed by (1) with the one allowed:

$$\frac{1}{2Q} \leq \frac{1}{2N^2} < \frac{1}{2r^2} \quad \text{if}\; Q \geq N^2.$$

The second inequality holds because the period is smaller than $N$. The register of the exponents must therefore have a number of qubits at least double the number of binary digits of $N$, and with this choice the period appears among the denominators of the convergents. The calculation is classical and very fast, since Euclid’s algorithm requires a number of divisions proportional to the number of digits.

In the example the reading 11 gives the convergents 1/1, 2/3 and 11/16. The last has a denominator greater than 7, and must be discarded; the denominator 3 passes the check, because $2^3 = 8$ gives remainder 1 in the division by 7. The reading 5 leads to the same result, with the convergents 1/3 and 5/16. The less probable 6 and 10 also satisfy the condition of the theorem, since $|6/16 - 1/3| \approx 0.042 < 1/18$, and the probability that a single run reveals the period is altogether 0.577. The register of the example has only 16 values, fewer than the 49 required by (4): the condition is sufficient, and in particular cases the method succeeds even with a shorter register.

## The classical counterpart {#classico}

The reconstruction of a rational number from an approximation is an ordinary tool of theoretical computer science, and is met whenever an exact result must be derived from a calculation in floating point. Cryptography offers a significant application of it: in 1990 Michael Wiener proved that, if the secret exponent of RSA is too small, it can be read among the convergents of the fraction $e/N$, formed by public data alone. The same tool that completes the quantum attack had thus served for a classical attack, against keys chosen improperly.

The generalisation to several dimensions, which consists in approximating several numbers at the same time with fractions of equal denominator, leads to the search for short vectors in a lattice. It is easy when the dimension is fixed, becomes difficult when it grows, and will be the subject of module 8.

## Exercise: Another base modulo 7 {#base_4_mod_7}

The powers of 4 modulo 7 are 4, 2, 1. Complete the circuit so that it calculates $4^x \bmod 7$, giving for each digit of the exponent the correct multiplication.

```inizio
qubit[4] a;
qubit[3] b;
bit[7] c;
gate times2 a, b, d {
  swap a, b;
  swap b, d;
}
gate times4 a, b, d {
  swap b, d;
  swap a, b;
}
h a;
x b[0];
// The four controlled multiplications.

c[{6, 5, 4, 3}] = measure a;
c[{2, 1, 0}] = measure b;
```
```soluzione confronta=uscita
qubit[4] a;
qubit[3] b;
bit[7] c;
gate times2 a, b, d {
  swap a, b;
  swap b, d;
}
gate times4 a, b, d {
  swap b, d;
  swap a, b;
}
h a;
x b[0];
// The successive squares of 4 give the remainders 4, 2, 4, 2.
ctrl @ times4 a[0], b[2], b[1], b[0];
ctrl @ times2 a[1], b[2], b[1], b[0];
ctrl @ times4 a[2], b[2], b[1], b[0];
ctrl @ times2 a[3], b[2], b[1], b[0];
c[{6, 5, 4, 3}] = measure a;
c[{2, 1, 0}] = measure b;
```
```sbagliata
qubit[4] a;
qubit[3] b;
bit[7] c;
gate times2 a, b, d {
  swap a, b;
  swap b, d;
}
gate times4 a, b, d {
  swap b, d;
  swap a, b;
}
h a;
x b[0];
ctrl @ times2 a[0], b[2], b[1], b[0];
ctrl @ times4 a[1], b[2], b[1], b[0];
ctrl @ times2 a[2], b[2], b[1], b[0];
ctrl @ times4 a[3], b[2], b[1], b[0];
c[{6, 5, 4, 3}] = measure a;
c[{2, 1, 0}] = measure b;
```
```suggerimento
The digit $x_k$ carries a factor $4^{2^k}$, whose remainder is obtained by squaring the previous one.
```
