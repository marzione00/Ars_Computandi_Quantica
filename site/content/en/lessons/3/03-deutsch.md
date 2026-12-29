---
titolo: The algorithms of Deutsch and of Deutsch–Jozsa
obiettivo: Determine a global property of a function with a single query.
simbolo: oracolo
slide: 94
fonti: D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | D. Deutsch, R. Jozsa, Rapid Solution of Problems by Quantum Computation, 1992 | R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, Quantum Algorithms Revisited, 1998 | Mermin, §2.2
---
In the article of 1985 that defined the universal quantum computer, David Deutsch wanted to show that the new machine could carry out at least one task in a way precluded to classical ones. The example he chose concerns a function of a single bit and has no practical use, but it already contains the procedure of the later algorithms, which consists in placing the function in a phase and making its values interfere. In the original version the procedure provided an answer only in half of the cases; the formulation in use today, which always succeeds, was published in 1998 by Richard Cleve, Artur Ekert, Chiara Macchiavello and Michele Mosca, who recognised a common structure in the various known algorithms.

## Deutsch’s problem {#problema}

Of the four functions from one bit to one bit two are **constant**, $f(x) = 0$ and $f(x) = 1$, and two **balanced**, $f(x) = x$ and $f(x) = 1 \oplus x$. The function is accessible only through an oracle, that is, a device that computes its values and whose construction is unknown, and the question is whether it is constant or balanced, which amounts to determining the bit $f(0) \oplus f(1)$.

A classical procedure must query the oracle twice, since after a single answer, for example $f(0) = 0$, both a constant function and a balanced one remain possible, and no processing of that value makes it possible to decide.

## The quantum solution {#deutsch}

Prepare the target of the oracle in the state $\ket{-}$. By the phase kickback set out in the first lesson, the oracle multiplies each term by a sign determined by the value of the function:

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-}.$$

If the input register is in the state $\ket{+}$, after the query it contains $((-1)^{f(0)}\ket{0} + (-1)^{f(1)}\ket{1})/\sqrt{2}$, and the last H gate transforms it into

$$\frac{(-1)^{f(0)} + (-1)^{f(1)}}{2}\ket{0} + \frac{(-1)^{f(0)} - (-1)^{f(1)}}{2}\ket{1}.$$

If the two values coincide the second amplitude is zero, and the measurement gives 0; if they are different the first is zero, and the measurement gives 1. The outcome is equal to $f(0) \oplus f(1)$ with certainty, after a single query.

```figura nome=deutsch
The amplitudes of the register for the four functions, after the oracle and before the measurement. The columns that point downwards are negative.
```

```esempio vista=interference
// Recognises that the function f(x) = 1 XOR x is balanced.

// The register contains the input of the function.
qubit a;
// The qubit is the target of the oracle.
qubit b;
// The bit receives the answer.
bit c;
// Takes the target to the state 1.
x b;
// Takes the target to the state minus.
h b;
// Prepares the superposition of the two inputs.
h a;
// The oracle adds the value of x to the target.
cx a, b;
// The oracle adds 1 to the target, and the query is complete.
x b;
// Makes the two signs interfere.
h a;
// The outcome 1 indicates that the two values of the function are different.
c = measure a;
```
```uscita
1 1
```

The algorithm establishes the relation between the two values and leaves the values themselves unknown: for the function $f(x) = x$ and for its negation the outcome is identical, and the final states differ by an overall sign, which is unobservable. A single bit of information is obtained, as much as a classical query would provide, but it concerns both values of the function.

## The generalisation to many inputs {#jozsa}

In 1992 Deutsch and Richard Jozsa extended the problem to functions of $n$ bits, which are known in advance to be constant or balanced, that is, to take the value 1 on exactly half of the inputs. The circuit is the one already described, with $n$ qubits in the register. After the oracle the state is a sum of $2^n$ terms with signs $(-1)^{f(x)}$; the application of H to each qubit transforms every $\ket{x}$ into a combination in which $\ket{0 \ldots 0}$ always appears with the coefficient $1/\sqrt{2^n}$, and the amplitude of this outcome is

$$A_{0 \ldots 0} = \frac{1}{2^n}\sum_x (-1)^{f(x)}.$$

It is the mean of the signs, and is $\pm 1$ for a constant function, 0 for a balanced one. If the measurement gives $0 \ldots 0$ the function is constant; any other outcome proves that it is balanced.

```esempio vista=amplitudes
// Recognises that the function f(x) = x2 XOR (x1 AND x0) is balanced.

// The register contains the three bits of the input.
qubit[3] a;
// The qubit is the target of the oracle.
qubit b;
// Three bits store the reading of the register.
bit[3] c;
// Takes the target to the state 1.
x b;
// Takes the target to the state minus.
h b;
// Prepares the superposition of the eight inputs.
h a;
// The oracle adds the digit x2 to the target.
cx a[2], b;
// The oracle adds the conjunction of the other two digits to the target.
ccx a[1], a[0], b;
// Makes the eight signs interfere.
h a;
// An outcome different from 000 proves that the function is balanced.
c = measure a;
```
```uscita
100 1/4
101 1/4
110 1/4
111 1/4
```

The function of the example is 1 on four of the eight inputs, and the outcome 000 has zero probability in agreement with (3).

## The comparison with classical procedures {#confronto}

A deterministic procedure that must answer with certainty may be forced to make $2^{n-1} + 1$ queries: as long as it has examined at most half of the inputs, always obtaining the same value, both possibilities remain open. With respect to this term of comparison the advantage of the quantum algorithm is exponential.

The advantage reduces to a constant number of queries if a small probability of error is allowed. A probabilistic procedure queries the function on $k$ random inputs and declares it constant if the answers are all equal, so that it errs only when the function is balanced, with probability

$$P_{\text{error}} = 2 \cdot \frac{1}{2^k} = \frac{1}{2^{k-1}},$$

independent of $n$, and eleven queries are sufficient to reduce the error to less than one in a thousand. The problem therefore belongs to the class BPP, and the separation proved by Deutsch and Jozsa concerns exact procedures only.

This observation directed the research that followed: the demand for a problem in which the advantage would withstand comparison with probabilistic algorithms as well led within two years to the works of Bernstein and Vazirani, of Simon and of Shor, which are the subject of the next two modules.

## Exercise: A constant function {#costante}

Insert the oracle for the constant function 1 between the two layers of Hadamard gates on the input register. The oracle must act on the target b alone and add 1 modulo two for every input. Both constant functions give the measurement outcome 00, so the checker also tests how the oracle acts on the target.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// The oracle.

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
// The value 1 is added to the target whatever the input is.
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
```regola dopo=4 bersaglio=b
Keep the original preparation and readout. The inserted gates must swap the two amplitudes of b without using controls or introducing a relative phase.
```
```suggerimento
The value to be added does not depend on the register `a`, and the oracle has no controls.
```
