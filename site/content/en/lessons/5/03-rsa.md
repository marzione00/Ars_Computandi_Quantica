---
titolo: From the period to the message
obiettivo: Decrypt an RSA message using only public data.
simbolo: chiave
slide: 115
fonti: Mermin, §§3.1, 3.3, 3.10
---
RSA makes public a modulus $N$, the product of two primes, and an exponent $e$. Whoever wants to send the message $m$ computes $c = m^e \bmod N$. The recipient knows the primes and obtains from them the exponent that leads back to $m$.

Here $N = 15$ and $e = 3$. The message 7 becomes

$$c = 7^3 \bmod 15 = 343 \bmod 15 = 13.$$

Whoever intercepts 13 sees only public numbers: 15, 3 and 13. With a way of finding periods they can get back to the 7 without factoring $N$.

## The period of the ciphertext {#cifrato}

The powers of 13 modulo 15 are 13, 4, 7, 1: the period is 4. The circuit finds it as in the previous lesson. Multiplying by 13 is the same as multiplying by $-2$: the bits are shifted by one place and all flipped, because the complement of a four-bit number is 15 minus that number.

```esempio vista=results
// The period of 13^x modulo 15, with public data only.

// The exponent x, from 0 to 7.
qubit[3] a;
// The remainder of the power.
qubit[4] b;
// Three bits to read the frequency.
bit[3] c;

// Multiplies by 13, that is by -2: shift and inversion.
gate times13 a, b, d, e {
  // The shift: the second digit to the first place.
  swap a, b;
  // The third to the second.
  swap b, d;
  // The fourth to the third, the first to the end.
  swap d, e;
  // The inversion: from n to 15 − n, one digit at a time.
  x a;
  // Second digit.
  x b;
  // Third digit.
  x d;
  // Fourth digit.
  x e;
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
// A factor 13 if the units digit of the exponent is 1.
ctrl @ times13 a[0], b[3], b[2], b[1], b[0];
// A factor 4 if the second digit is 1: 13 squared leaves remainder 4.
ctrl @ times4 a[1], b[3], b[2], b[1], b[0];
// From the distance between the exponents to the frequency.
inv @ qft3 a[2], a[1], a[0];
// Reads a multiple of 2, from which the period 4 follows.
c = measure a;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

The reading 010 is 2/8, that is 1/4: the candidate period is 4, and $13^4 \bmod 15 = 1$ confirms it.

## From the period to the message {#messaggio}

The message and the ciphertext have the same period, because each is a power of the other. What is needed is an exponent $d'$ that cancels the effect of $e$ modulo $r$:

$$3 \cdot d' \equiv 1 \pmod{4}, \quad d' = 3.$$

Then $c^{d'} = 13^3 = 2197$, which divided by 15 leaves remainder 7. The message has been recovered.

The reasoning holds when the message has no divisors in common with $N$; in the other cases a greatest common divisor reveals a factor at once. With a modulus of 2048 bits the classical part remains immediate, while the search for the period requires an error-corrected quantum computer much larger than those that exist.

## Exercise: Another ciphertext {#cifrato_4}

The intercepted ciphertext is 4. Complete the circuit, find the period and check that the message is 4.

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
// The powers of 4 modulo 15.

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
// Period 2: the outcomes are 0 and 4, that is 0 and 1/2.
// d' = 1, because 3 divided by 2 leaves remainder 1: the message is 4.
ctrl @ times4 a[0], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```sbagliata
qubit[3] a;
qubit[4] b;
bit[3] c;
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
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```suggerimento
The square of 4 is 16, which leaves remainder 1: how many factors are left to compute?
```
