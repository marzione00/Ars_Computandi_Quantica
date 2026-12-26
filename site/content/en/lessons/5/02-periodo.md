---
titolo: Finding a period
obiettivo: Obtain from a measurement the period of a modular multiplication.
simbolo: periodo
slide: 152
fonti: Mermin, §§3.4, 3.7
---
The powers of a number, reduced modulo $N$, repeat themselves. For base 2 and modulus 15 the remainders are 1, 2, 4, 8, 1, 2, 4, 8…: the period is $r = 4$. With large numbers finding $r$ is hard for every known classical method, and the security of RSA depends on $r$.

The circuit has two registers. In the first, `a`, all the exponents $x$ are prepared; in the second, `b`, $2^x \bmod 15$ is computed. Each remainder is bound to the exponents that produce it, which are 4 apart. The inverse QFT turns that distance into a frequency.

## Multiplying modulo 15 {#moltiplicare}

Base 2 allows a tiny circuit. Doubling a four-bit number modulo 15 is the same as shifting the bits by one place, bringing the one that falls out back to the end: three swaps are enough. For $2^x$, “times 2” is applied when bit 0 of the exponent is 1, “times 4” when bit 1 is 1; “times 16” is the identity, because 16 leaves remainder 1.

```esempio vista=results
// The period of 2^x modulo 15.

// The exponent x, from 0 to 7.
qubit[3] a;
// The remainder of the power, from 0 to 14.
qubit[4] b;
// Three bits to read the frequency.
bit[3] c;

// Multiplies by 2 modulo 15: the four bits shift by one place.
gate times2 a, b, d, e {
  // The second digit moves to the first place.
  swap a, b;
  // The third moves to the second.
  swap b, d;
  // The fourth moves to the third, and the first arrives at the end.
  swap d, e;
}
// Multiplies by 4 modulo 15: a shift by two places.
gate times4 a, b, d, e {
  // The first digit and the third are exchanged.
  swap a, d;
  // The second and the fourth are exchanged.
  swap b, e;
}
// The QFT on three qubits; a is the most significant.
gate qft3 a, b, d {
  // The most significant digit.
  h a;
  // The second digit adds a quarter turn to it…
  cp(pi/2) b, a;
  // …the third an eighth.
  cp(pi/4) d, a;
  // The second digit.
  h b;
  // The third adds a quarter turn to it.
  cp(pi/2) d, b;
  // The last digit.
  h d;
  // Puts the digits back in the right order.
  swap a, d;
}

// The eight exponents together.
h a;
// The second register starts from 1.
x b[0];
// If the units digit of the exponent is 1, it multiplies by 2.
ctrl @ times2 a[0], b[3], b[2], b[1], b[0];
// If the second digit is 1, it multiplies by 4. For the third the factor would be 16, which leaves remainder 1.
ctrl @ times4 a[1], b[3], b[2], b[1], b[0];
// From the distance between the exponents to the frequency.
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

## Reading the period {#leggere}

The outcomes are 0, 2, 4, 6: multiples of $Q/r = 8/4 = 2$. Each reading $m$ provides the fraction $m/Q = k/r$.

| Reading | Fraction | Denominator |
|---|---|---|
| 010 | 2/8 = 1/4 | 4 |
| 110 | 6/8 = 3/4 | 4 |
| 100 | 4/8 = 1/2 | 2, a divisor of 4 |
| 000 | 0 | no indication |

Half of the readings give the period at once; the others require a repetition. The candidate is checked with an immediate classical calculation: $2^4 = 16$ leaves remainder 1.

In this example the period divides 8 exactly and the peaks fall on whole numbers. In general they fall nearby, and the fraction is reconstructed with **continued fractions**. For this reason the register of the exponents usually has twice as many bits as $N$. The multiplication, here, comes down to a few swaps; for a generic modulus a complete arithmetic circuit is needed, and it is the most expensive part of Shor's algorithm.

## Exercise: Another period {#base_4}

Change the circuit so that it computes $4^x \bmod 15$. The period becomes 2 and there are two outcomes.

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
// A single controlled multiplication: for which bit of the exponent?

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
// 4 to the power 1 is 4; its square, 16, already leaves remainder 1.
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
$4^x = 4^{x_0} \cdot 16^{x_1} \cdot 256^{x_2}$. Which of these factors leave a remainder other than 1?
```
