---
titolo: Superdense coding
obiettivo: Send two bits with one qubit and read the balance of the entropies.
simbolo: busta
slide: 46
fonti: Mermin, §6.4 | Wilde, §§6.2, 11.4
---
A qubit sent by itself carries at most one bit. If however Alice and Bob already own the two qubits of a Bell pair, a single qubit sent is enough to transmit **two** bits.

Alice acts only on her own qubit, `a`. With four different operations she takes the pair to four orthogonal states.

| Message | Operation | State of the pair, without $1/\sqrt{2}$ |
|---|---|---|
| 00 | none | $\ket{00} + \ket{11}$ |
| 01 | X | $\ket{01} + \ket{10}$ |
| 10 | Z | $\ket{00} - \ket{11}$ |
| 11 | X, then Z | $\ket{01} - \ket{10}$ |

The second bit decides the parity, the first one the sign. Bob, having received `a`, undoes the preparation of the pair and reads both.

```esempio vista=amplitudes
// Superdense coding of the message 11.

// Alice’s qubit.
qubit a;
// Bob’s qubit.
qubit b;
// The two bits read by Bob.
bit[2] c;
// The shared pair, prepared in advance: first the superposition…
h a;
// …then the bond.
cx a, b;
// The two qubits part.
barrier a, b;
// Alice encodes the second bit with X.
x a;
// She encodes the first bit with Z.
z a;
// Alice sends a.
barrier a, b;
// Bob undoes the preparation: first the bond…
cx a, b;
// …then the superposition.
h a;
// The first bit of the message.
c[1] = measure a;
// The second bit.
c[0] = measure b;
```
```uscita
11 1
```

Before receiving `a`, Bob holds a qubit that gives 0 and 1 with the same probability, whatever the message. Alice's operation by itself tells him nothing.

## The balance of the entropies {#entropia}

The **von Neumann entropy** measures how undetermined a state is: 0 for a pure state, 1 bit for a completely random qubit. For the Bell pair $S(AB) = 0$ and $S(B) = 1$. The conditional entropy

$$S(A|B) = S(AB) - S(B)$$

is therefore $-1$. With classical variables it cannot be negative: knowing $B$ does not make $A$ more certain than certain. The capacity of superdense coding is $1 - S(A|B)$, which for the Bell pair gives 2 bits per qubit sent. The additional bit comes from the entanglement, which the protocol consumes.

```esempio vista=bonds
// A weakly entangled pair: the resource is smaller.

// The first qubit.
qubit a;
// The second qubit.
qubit b;
// A small angle unbalances the two alternatives.
ry(pi/5) a;
// The bond concerns almost only the term 00.
cx a, b;
```
```uscita
00 0.904508
11 0.095492
```

The **Bonds** tab shows here $S(A|B) \approx -0.45$: with this pair the capacity falls to about 1.45 bits.

## Exercise: The message 10 {#messaggio_10}

Complete Alice's encoding so that Bob reads 10.

```inizio
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// Alice encodes, acting only on a.

cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```soluzione confronta=uscita
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
// Only the relative sign changes.
z a;
cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```sbagliata
qubit a;
qubit b;
bit[2] c;
h a;
cx a, b;
x a;
cx a, b;
h a;
c[1] = measure a;
c[0] = measure b;
```
```suggerimento
The first bit is written in the sign between the two terms.
```
