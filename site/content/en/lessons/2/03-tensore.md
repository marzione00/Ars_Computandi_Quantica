---
titolo: Product states and entangled states
obiettivo: Recognise a state that cannot be divided into parts.
simbolo: legami
slide: 449
fonti: Mermin, §1.5 | Wilde, §3.6
---
Some states of two qubits are the product of two single states. Others are not, however the two factors are chosen: they are called **entangled**. The simplest example is the Bell pair,

$$\frac{\ket{00} + \ket{11}}{\sqrt{2}}.$$

To write it as a product one would need $ac = bd = 1/\sqrt{2}$ and $ad = bc = 0$. The last two equalities make at least one of the numbers required by the first two equal to zero, so the factors do not exist.

```esempio vista=bonds
// A Bell pair.

// The first qubit.
qubit a;
// The second qubit.
qubit b;
// a in a superposition: for now the two qubits are independent.
h a;
// In each term b takes the value of a: the bond is born.
cx a, b;
```
```uscita
00 1/2
11 1/2
```

Follow the program in the **Bonds** tab. After the `h` the entropy of both qubits is zero: each has a state of its own. After the `cx` it is 1 bit for each, the largest possible value, while the entropy of the pair stays zero. Everything is known about the whole and nothing about the parts: in the classical world this does not happen.

## A different correlation {#correlazione}

Two coins glued together always show the same face. The Bell pair does more: the results agree even if both qubits are read after an H gate, that is, when a different question is asked.

```esempio vista=interference
// A Bell pair read in the H basis.

// The first qubit of the pair.
qubit a;
// The second qubit of the pair.
qubit b;
// The two outcomes.
bit[2] c;
// A superposition on a.
h a;
// The bond with b: the state is 00 + 11.
cx a, b;
// Rotates a: the reading will concern the H basis.
h a;
// The same rotation on b.
h b;
// Reads a: the outcome is random.
c[1] = measure a;
// Reads b: the outcome equals that of a.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

The **Interference** tab shows why: the contributions to the states 01 and 10 cancel out in pairs. A classical mixture of 00 and 11 has no such cancellation and would give the four outcomes with the same frequency.

## Exercise: The other parity {#parita}

Prepare the state $(\ket{01} + \ket{10})/\sqrt{2}$.

```inizio
qubit a;
qubit b;
// Write the gates here.
```
```soluzione confronta=stato
qubit a;
qubit b;
// A Bell pair with b flipped.
h a;
cx a, b;
x b;
```
```sbagliata
qubit a;
qubit b;
h a;
z a;
cx a, b;
x b;
```
```suggerimento
Start from the Bell pair: which gate on a single qubit changes 00 into 01 and 11 into 10?
```
