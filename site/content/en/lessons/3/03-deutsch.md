---
titolo: Deutsch and Deutsch–Jozsa
obiettivo: Turn the value of a function into a sign.
simbolo: oracolo
slide: 94
fonti: Mermin, §2.2
---
A function $f$ turns a bit into a bit. It is given as an **oracle**, a box that can be queried without seeing how it is made. The question is: are $f(0)$ and $f(1)$ equal or different?

A classical procedure must query the box twice. Deutsch's algorithm uses phase kickback and queries it only once. With the target prepared in the state $\ket{-}$, the oracle writes the value of the function in a sign:

$$\ket{x}\ket{-} \mapsto (-1)^{f(x)}\ket{x}\ket{-}.$$

```esempio vista=interference
// Deutsch: f(x) = 1 ⊕ x, a case in which the two values are different.

// The input of the function.
qubit a;
// The target, to which the oracle adds f(x).
qubit b;
// The bit for the answer.
bit c;
// The target goes to 1…
x b;
// …and then to the minus state.
h b;
// Both inputs together.
h a;
// The oracle begins here: it adds x.
cx a, b;
// It adds 1. The oracle ends: the query is a single one.
x b;
// The two alternatives interfere.
h a;
// 0: equal values. 1: different values.
c = measure a;
```
```uscita
1 1
```

If $f$ is constant the two signs are equal and the last H brings `a` back to 0. If the values are different, the signs are opposite and the result is 1. The value of $f(0)$ remains unknown: the algorithm answers only the question asked, which concerns a relation between the two values.

## Many inputs {#jozsa}

In the Deutsch–Jozsa problem the function has $n$ input bits and it is known in advance that it is either **constant** or **balanced**, that is, equal to 1 on half of the inputs. The circuit is the same with $n$ lines. The amplitude of the state $0 \ldots 0$ at the end is the mean of the signs:

$$\frac{1}{2^n}\sum_x (-1)^{f(x)}.$$

For a constant function the mean is $\pm 1$, for a balanced one 0. It is therefore enough to look at whether the register is all zeros.

```esempio vista=amplitudes
// Deutsch–Jozsa with three bits: f(x) = x2 ⊕ (x1 ∧ x0), balanced.

// The three bits of the input.
qubit[3] a;
// The target of the oracle.
qubit b;
// Three bits for the reading of the register.
bit[3] c;
// Takes the target to 1.
x b;
// The target is in the minus state.
h b;
// The eight inputs together.
h a;
// The oracle, first part: it adds x2.
cx a[2], b;
// Second part: it adds x1 ∧ x0.
ccx a[1], a[0], b;
// The eight signs interfere.
h a;
// An outcome other than 000 says that the function is balanced.
c = measure a;
```
```uscita
100 1/4
101 1/4
110 1/4
111 1/4
```

A classical procedure that admits no errors may need $2^{n-1} + 1$ queries. If a small probability of being wrong is accepted, a few random trials are enough for it too: the advantage depends on what is asked.

## Exercise: A constant function {#costante}

Write the oracle of the function that is always 1. The outcome must be 00.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// The oracle: adds f(x) = 1 to b.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// Adding 1 means flipping b, whatever the input.
x b;
h a;
c = measure a;
```
```sbagliata
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
cx a[0], b;
h a;
c = measure a;
```
```regola richiede="x\s+b\s*;[\s\S]*\bx\s+b\s*;"
The oracle is still empty: as it is, it computes the function that is always 0.
```
```suggerimento
The value added does not depend on `a`, so the oracle contains no controls.
```
