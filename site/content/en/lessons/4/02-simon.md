---
titolo: Simon
obiettivo: Obtain a hidden period from equations modulo 2.
simbolo: coppie
slide: 60
fonti: Mermin, §2.5, app. G
---
In Simon's problem the function gives the same value to two inputs exactly when they differ by a fixed string $s$:

$$f(x) = f(y) \quad \Leftrightarrow \quad y = x \oplus s.$$

The string is a period with respect to the XOR. A classical procedure must hope to come across two inputs with the same value, and the number of attempts grows like $2^{n/2}$. The quantum algorithm needs a number proportional to $n$.

```esempio vista=interference
// Simon with s = 101: f(x) = (x2 ⊕ x0, x1).

// The input of the function.
qubit[3] a;
// The place for the two bits of f(x).
qubit[2] b;
// Three bits to read an equation on s.
bit[3] c;
// The eight inputs together.
h a;
// The oracle: b[1] takes x2.
cx a[2], b[1];
// b[1] becomes x2 ⊕ x0.
cx a[0], b[1];
// b[0] takes x1.
cx a[1], b[0];
// The inputs x and x ⊕ s have the same b: their amplitudes interfere.
h a;
// Every outcome y satisfies y · s = 0.
c = measure a;
```
```uscita
000 1/4
010 1/4
101 1/4
111 1/4
```

Each value of `b` is bound to a pair of inputs, $x$ and $x \oplus s$. After the last H gates the two contributions to outcome $y$ have signs whose product is $(-1)^{s \cdot y}$. When $s \cdot y = 1$ they cancel out: only the outcomes with $s \cdot y = 0$ are left.

## From the readings to the string {#equazioni}

Each reading provides an equation that $s$ must satisfy. In the example, with $s = s_2 s_1 s_0$:

| Reading | Equation |
|---|---|
| 010 | $s_1 = 0$ |
| 101 | $s_2 \oplus s_0 = 0$ |
| 111 | $s_2 \oplus s_1 \oplus s_0 = 0$ |

The first two are enough: $s_1 = 0$ and $s_2 = s_0$. Excluding the zero solution, 101 is left. The reading 000 teaches nothing, and the third equation follows from the other two. This is why the number of executions varies: $n - 1$ independent equations are needed, and on average the useless repetitions are few.

The register `b` is either measured or ignored, with the same result: it is enough that the pairs remain bound to its values. The structure of the procedure will return almost unchanged in module 5, where the XOR becomes a sum of integers.

## Exercise: The period 11 {#periodo_11}

Write an oracle on two bits with period $s = 11$, using the qubit `b`. The possible outcomes must be 00 and 11.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
h a;
// The oracle: f(00) = f(11) and f(01) = f(10).

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
h a;
// The parity does not change when both bits are flipped.
cx a[1], b;
cx a[0], b;
h a;
c = measure a;
```
```sbagliata
qubit[2] a;
qubit b;
bit[2] c;
h a;
cx a[1], b;
h a;
c = measure a;
```
```suggerimento
Which function of two bits stays the same when both are flipped?
```
