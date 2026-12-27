---
titolo: Factoring and RSA
obiettivo: Deduce from the period the factors of a number and the message hidden by a ciphertext.
simbolo: chiave
slide: 115
fonti: R. L. Rivest, A. Shamir, L. Adleman, A Method for Obtaining Digital Signatures and Public-Key Cryptosystems, 1978 | G. L. Miller, Riemann’s Hypothesis and Tests for Primality, 1976 | F. Boudot and others, Comparing the Difficulty of Factorization and Discrete Logarithm, 2020 | S. A. Weis, RSA-896, 2026 | C. Gidney, How to Factor 2048 Bit RSA Integers with Less Than a Million Noisy Qubits, 2025 | Mermin, §§3.1, 3.3, 3.10
---
Multiplying two prime numbers is an elementary operation, whereas going back from the product to the factors is a problem to which Gauss, in 1801, already attached great importance, and which for almost two centuries interested only mathematicians. In 1977 Ronald Rivest, Adi Shamir and Leonard Adleman, seeking a realisation of the idea of a public key that Diffie and Hellman had formulated the year before, made it the foundation of a cipher; Shor’s algorithm, seventeen years later, showed that the difficulty on which it rests depends on the model of computation.

## From the period to the factors {#fattori}

The reduction of factoring to the search for the order is classical, and derives from the studies on prime numbers carried out by Gary Miller in the seventies. Let $N$ be an odd composite number, and let $a$ be an integer chosen at random, without divisors in common with $N$. If the order $r$ of $a$ is even, from the definition it follows that

$$a^r - 1 = (a^{r/2} - 1)(a^{r/2} + 1) \equiv 0 \pmod{N}.$$

The first factor is not divisible by $N$, since $r/2$ is smaller than the order. If the second is not either, the prime divisors of $N$ are shared between the two, and the greatest common divisor

$$\mathrm{gcd}(a^{r/2} - 1,\; N)$$

is a proper divisor of $N$. It can be proved that the random choice of $a$ is favourable with probability at least 1/2, when $N$ has at least two distinct prime factors.

For $N = 15$ and $a = 2$ the order is 4 and $2^{2} = 4$: the greatest common divisors of 3 and of 5 with 15 are the two factors sought. The only part that requires a quantum computer is the determination of $r$; the choice of $a$, the greatest common divisor, the continued fractions and the checks are carried out with an ordinary computer.

## The RSA cipher {#rsa}

Whoever intends to receive messages chooses two primes $p$ and $q$, publishes their product $N$ together with an exponent $e$, and keeps an exponent $d$ such that

$$e\, d \equiv 1 \pmod{(p-1)(q-1)}.$$

The message $m$, a number smaller than $N$, is encrypted by calculating $c = m^e \bmod N$ and decrypted by calculating $c^d \bmod N$. The second calculation returns $m$ by a theorem of Euler’s, according to which $m^{(p-1)(q-1)} \equiv 1$ for every $m$ without divisors in common with $N$. The calculation of $d$ is immediate for anyone who knows $p$ and $q$, and is believed to be impracticable for everyone else.

## The message from the period {#messaggio}

The knowledge of the order makes it possible to decrypt a message even without decomposing $N$. The ciphertext $c$ and the message $m$ have the same order $r$, because each is a power of the other. Once $r$ has been found, one calculates an exponent $d'$ that inverts $e$ modulo $r$, and the result is

$$c^{d'} = m^{e d'} = m^{1 + j r} \equiv m \pmod{N}.$$

Let for example $N = 15$ and $e = 3$, and suppose that the ciphertext $c = 13$ is intercepted. The powers of 13 modulo 15 are 13, 4, 7, 1, and the order is 4. From $3 d' \equiv 1 \pmod{4}$ one derives $d' = 3$, and the message is $13^3 = 2197 \equiv 7$. The verification is immediate, since $7^3 = 343 \equiv 13$.

```figura nome=ciclo
The powers of the ciphertext 13 modulo 15. The message 7 is one of the values met along the cycle.
```

The following circuit determines the order starting from the public data alone. Multiplying by 13 modulo 15 amounts to multiplying by $-2$: the shift already used for the factor 2 is carried out and all the digits are inverted, since the complement of a number of four bits is its difference from 15.

```esempio vista=results
// Determines the period of 13^x modulo 15.

// The register contains the exponent, from 0 to 7.
qubit[3] a;
// The register contains the remainder of the power.
qubit[4] b;
// Three bits keep the reading of the first register.
bit[3] c;
// Defines the multiplication by 13 modulo 15, equivalent to the one by −2.
gate times13 a, b, d, e {
  // Begins the cyclic shift, which multiplies by 2.
  swap a, b;
  // Continues the shift.
  swap b, d;
  // Completes the shift.
  swap d, e;
  // Inverts the first digit: the complement transforms n into 15 − n.
  x a;
  // Inverts the second digit.
  x b;
  // Inverts the third digit.
  x d;
  // Inverts the fourth digit.
  x e;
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
// Multiplies by 13 if the digit x0 of the exponent is 1.
ctrl @ times13 a[0], b[3], b[2], b[1], b[0];
// Multiplies by 4, the remainder of 13 squared, if the digit x1 is 1.
ctrl @ times4 a[1], b[3], b[2], b[1], b[0];
// Applies the inverse transform to the register of the exponents.
inv @ qft3 a[2], a[1], a[0];
// Reads a multiple of 2, from which the period 4 is derived.
c = measure a;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

## The cost of the attack {#costo}

The best classical algorithm known, the number field sieve, has for an integer $N$ a running time that grows as

$$\exp\left( 1.92\, (\ln N)^{1/3} (\ln \ln N)^{2/3} \right),$$

less rapidly than an exponential in the number $n$ of the digits and more rapidly than every polynomial. In 2020 a group of French and American researchers decomposed a number of 250 decimal digits, 829 bits, with about 2700 years of work of a single processor. The public record, as of December 2026, concerns a number of 270 digits, 896 bits, decomposed in September of the same year by a researcher of the company Anthropic by means of the same algorithm, run for about ten days on a large number of graphics processors. Shor’s algorithm requires a number of operations of the order of $n^3$, and with the 2048 bits of the keys in use it is within the reach of a quantum computer that has a sufficient number of error-corrected qubits.

The estimates of the resources required have fallen rapidly. In 2019 Craig Gidney and Martin Ekerå calculated that 20 million physical qubits, with an error of 0.1% per gate, would have factorised an integer of 2048 bits in eight hours. In 2025 Gidney himself reduced the estimate to less than a million qubits, with the same assumptions and a time of less than a week; later works, based on other codes and other architectures, propose values that are lower still. The existing processors have from a hundred to a few thousand, and the demonstrations published on very small numbers used circuits simplified thanks to the knowledge of the result. Module 8 discusses which measures are reasonable in this situation.

## The classical counterpart {#classico}

In the classification of complexity factorisation occupies an intermediate position. The problem of deciding whether an integer has a factor smaller than an assigned threshold belongs to NP, since a factor is verified with a division, and it also belongs to the class of problems whose negative answer can be certified, since the complete factorisation proves it. If it were NP-complete the two classes would coincide, a hypothesis considered very unlikely, and for this reason no indications about the NP-complete problems can be drawn from Shor’s algorithm. It does prove, however, that a problem of great importance, which despite all attempts has not been placed in BPP, belongs to BQP, and thus provides the strongest argument in favour of the thesis that the two classes are different.

## Exercise: Another ciphertext {#cifrato_4}

With the same public key the ciphertext 4 is intercepted. Complete the circuit that determines its period; from the result deduce that the message is 4.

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
// The outcomes are 0 and 4, that is 0 and 1/2: the period is 2. The inverse of 3 modulo 2 is 1, and the message is 4.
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
The square of 4 gives remainder 1 in the division by 15, and a single controlled multiplication is sufficient.
```
