---
titolo: What falls and what remains
obiettivo: Tell the effect of Shor from that of Grover on the ciphers.
simbolo: orologio
fonti: NIST, FIPS 203, 204, 205, 2024 | NIST IR 8547
---
Today's cryptography uses two families of tools, and a quantum computer strikes them in very different ways.

**Public key.** RSA, Diffie–Hellman and elliptic curves rest on the difficulty of finding a hidden period. Shor's algorithm finds it in a time that grows like a power of the length of the key: making the key longer is not enough as a defence. Both key exchange and signatures fall.

**Secret key.** For a cipher such as AES, without a structure to exploit, Grover's search is what is left: with keys of $n$ bits the trials go down from $2^n$ to about $2^{n/2}$. Doubling the length of the key restores the margin.

```esempio vista=interference
// A two-bit key found with Grover. The verifier recognises the right key: here it is 10.

// The four possible keys.
qubit[2] k;
// Two bits for the key that is found.
bit[2] c;
// All the keys with the same amplitude.
h k;
// The verification: it flips k[0], so that 10 becomes 11.
x k[0];
// Flips the sign of the correct key.
cz k[1], k[0];
// Puts k[0] back as it was.
x k[0];
// The diffuser: it takes the mean of the amplitudes to the state 00.
h k;
// Takes 00 to 11.
x k;
// Flips the sign of 11.
cz k[1], k[0];
// Takes 11 back to 00.
x k;
// Returns to the keys: the solution has been reflected about the mean.
h k;
// Reads the key: 10 with certainty.
c = measure k;
```
```uscita
10 1
```

With 128 bits about $2^{64}$ iterations would be needed **one after the other**, each of them a whole AES encryption performed on error-corrected qubits. Dividing the work among many machines helps little: with $k$ machines the time is reduced only by $\sqrt{k}$.

## Why start earlier {#prima}

Whoever intercepts an encrypted message today can keep it and decrypt it once they have the right machine. This is called *store now, decrypt later*. If $x$ is the number of years for which a datum must stay secret, $y$ the number needed to change the systems and $z$ the time left before a quantum computer able to attack them, the protection comes too late when

$$x + y > z.$$

The value of $z$ is unknown; $x$ and $y$ are often many years.

## The new standards {#standard}

**Post-quantum cryptography** runs on ordinary computers and uses problems for which no efficient attack is known, not even a quantum one. On 13 August 2024 NIST published the first three standards.

| Standard | Name | Function | Problem |
|---|---|---|---|
| FIPS 203 | ML-KEM | establishing a key | lattices |
| FIPS 204 | ML-DSA | signing | lattices |
| FIPS 205 | SLH-DSA | signing | hash functions |

The calendar of NIST provides that RSA and elliptic curves will no longer be allowed after 2035. “No known attack” is a cautious statement: the confidence comes from years of failed attempts, without a proof. This is why the standards use problems that differ from one another, and many systems combine a new algorithm with a traditional one.

## Three things to be kept apart {#distinzioni}

| Name | What it is | Needs quantum hardware |
|---|---|---|
| Quantum computing | the threat, and a tool | yes |
| QKD, such as BB84 | key exchange with physical states | yes |
| Post-quantum | mathematics on ordinary computers | no |

## Exercise: Another key {#chiave_01}

Change the verifier so that the right key is 01.

```inizio
qubit[2] k;
bit[2] c;
h k;
// Verification.

// Diffuser.
h k;
x k;
cz k[1], k[0];
x k;
h k;
c = measure k;
```
```soluzione confronta=uscita
qubit[2] k;
bit[2] c;
h k;
x k[1];
cz k[1], k[0];
x k[1];
h k;
x k;
cz k[1], k[0];
x k;
h k;
c = measure k;
```
```sbagliata
qubit[2] k;
bit[2] c;
h k;
cz k[1], k[0];
h k;
x k;
cz k[1], k[0];
x k;
h k;
c = measure k;
```
```suggerimento
In the key 01 the zero is `k[1]`.
```
