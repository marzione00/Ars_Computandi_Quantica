---
titolo: A gate is a matrix
obiettivo: Read a unitary matrix by columns and compose two gates.
simbolo: matrice
slide: 354
fonti: Mermin, §§1.3, 1.6
---
A gate transforms the state linearly, so it is enough to know what it does to the basis vectors. The results, side by side, are the **columns** of its matrix.

The H gate sends $\ket{0}$ to $(\ket{0} + \ket{1})/\sqrt{2}$ and $\ket{1}$ to $(\ket{0} - \ket{1})/\sqrt{2}$, hence

$$H = \frac{1}{\sqrt{2}} \pmatrix{1 & 1 \\ 1 & -1}.$$

The probabilities must always add up to 1. The matrices that guarantee this for every state are the **unitary** ones: their inverse is obtained by transposing and conjugating, $U^\dagger U = I$. It follows that every gate can be undone.

## Composing {#comporre}

In a circuit time goes from left to right; in a product of matrices the rightmost factor acts first. Applying H, then Z, then H corresponds to the product $H Z H$, which turns out to be equal to X.

```esempio vista=matrix
// H, Z, H: a phase becomes an exchange.

// The qubit, in the state 0.
qubit q;
// The two amplitudes become equal.
h q;
// The second changes sign.
z q;
// The difference in sign brings everything to the value 1.
h q;
```
```uscita
1 1
```

Look at the **Matrix** tab at each step, then go back to the amplitudes. Z only changes a sign; the two H gates turn it into an exchange between 0 and 1. This identity will return in all the algorithms: information is written in the phases and made readable at the end.

## The order matters {#ordine}

Products of matrices depend on the order. Here the same pair of gates acts on the two qubits in opposite order.

```esempio vista=spheres
// The same two gates in a different order.

// The qubit that receives H first and then Z.
qubit a;
// The qubit that receives Z first and then H.
qubit b;
// Two bits: c[1] for a, c[0] for b.
bit[2] c;
// a becomes 0 + 1.
h a;
// a becomes 0 − 1.
z a;
// On 0 the gate Z has no effect.
z b;
// b becomes 0 + 1.
h b;
// A last H makes the difference visible: a ends in 1.
h a;
// b ends in 0.
h b;
// Reads a.
c[1] = measure a;
// Reads b.
c[0] = measure b;
```
```uscita
10 1
```

## Exercise: Z without Z {#z_senza_z}

Build a gate equivalent to Z using only `h` and `x`. The check tries all the inputs.

```inizio
qubit q;
// Write the gates here.
```
```soluzione confronta=trasformazione
qubit q;
// The same identity, read the other way.
h q;
x q;
h q;
```
```sbagliata
qubit q;
x q;
h q;
x q;
```
```regola vieta="\b(z|s|t|p|rz|rx|ry|U|y|cz)\b"
Use only h and x.
```
```suggerimento
If $H Z H = X$, multiplying on the left and on the right by H one finds…
```
