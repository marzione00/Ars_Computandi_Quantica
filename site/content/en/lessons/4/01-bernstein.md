---
titolo: Bernstein–Vazirani
obiettivo: Read a secret string with a single query.
simbolo: nascosta
slide: 3
fonti: Mermin, §2.4
---
A box hides a string of bits $s$. At each query it receives $x$ and returns the parity of the bits of $x$ in the positions where $s$ is 1:

$$f(x) = s \cdot x = s_{n-1}x_{n-1} \oplus \cdots \oplus s_0 x_0.$$

With classical methods each answer contains one bit, and $n$ queries are needed to know $s$. The Bernstein–Vazirani algorithm uses one.

```esempio vista=amplitudes
// Bernstein–Vazirani with the hidden string 101.

// One qubit for each digit of the string.
qubit[3] a;
// The target of the oracle.
qubit b;
// Three bits to read the string.
bit[3] c;
// Takes the target to 1.
x b;
// The target is in the minus state.
h b;
// The register holds all the inputs.
h a;
// The oracle: a CNOT for the first 1 of the string.
cx a[2], b;
// A CNOT for the second 1. The 0 in the middle needs no gate.
cx a[0], b;
// The eight amplitudes interfere.
h a;
// Reads the string in a single stroke.
c = measure a;
```
```uscita
101 1
```

After the oracle all the amplitudes have the same modulus and different signs: the pattern of the signs is the fingerprint of the string. The final H gates recognise the fingerprint and concentrate the whole amplitude on $\ket{s}$.

## Why it works {#perche}

There is a way of reading the circuit without adding eight terms. A `cx` between two pairs of H gates exchanges control and target. With the H gates at the beginning and at the end, the CNOTs of the oracle act the other way round: it is `b`, which is 1, that flips the qubits `a[2]` and `a[0]`.

```esempio vista=spheres
// A CNOT enclosed between H gates points the opposite way.

// The qubit that appears as the control.
qubit a;
// The qubit that appears as the target.
qubit b;
// b starts from 1.
x b;
// Change of basis on a.
h a;
// Change of basis on b.
h b;
// A CNOT written with control a and target b.
cx a, b;
// Undoes the change of basis on a.
h a;
// Undoes it on b. The overall effect: b is 1 and has flipped a.
h b;
```
```uscita
11 1
```

The string is therefore written directly in the register, one position for each CNOT.

## Exercise: Another string {#stringa}

Change the oracle so that the register reads 0110.

```inizio
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
// The oracle.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
cx a[2], b;
cx a[1], b;
h a;
c = measure a;
```
```sbagliata
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
cx a[3], b;
cx a[0], b;
h a;
c = measure a;
```
```regola vieta="\bx\s+a"
The string must come from the oracle: use the cx gates.
```
```suggerimento
The first digit read is `a[3]`, the last one `a[0]`.
```
