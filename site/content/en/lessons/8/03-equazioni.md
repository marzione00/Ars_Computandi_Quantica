---
titolo: Equations with errors
obiettivo: Encrypt a bit with a slightly wrong linear system.
simbolo: equazioni
fonti: O. Regev, On Lattices, Learning with Errors, 2005 | NIST, FIPS 203, 2024
---
A system of linear equations is solved by elimination, even with thousands of unknowns. If however each equation contains a small error, the elimination adds the errors together and the result no longer means anything. Finding the solution is the problem of **learning with errors**, proposed by Oded Regev in 2005.

The secret is a vector $\mathbf{s}$ of numbers modulo $q$. The public key is a list of rows

$$b_i = \mathbf{a}_i \cdot \mathbf{s} + e_i \pmod{q},$$

with $\mathbf{a}_i$ chosen at random and small errors $e_i$.

## Encrypting a bit {#cifrare}

1. The sender chooses some rows at random and adds them, obtaining $\mathbf{u}$ and $v$.
2. If the bit is 1 they add $q/2$ to $v$.
3. Whoever knows $\mathbf{s}$ computes $v - \mathbf{u} \cdot \mathbf{s}$. The large parts cancel out and the sum of the errors is left, plus $q/2$ if it was added.
4. A result near 0 means 0, one near $q/2$ means 1.

```esperimento nome=equazioni
```

Take the error to 0: the first four equations are enough to obtain the secret. Take it back to 2: the same elimination gives a vector unrelated to $\mathbf{s}$. As it is increased further, decryption begins to go wrong. The parameters of a real system lie in between: errors large enough to hide the secret and small enough to allow the reading.

## As far as ML-KEM {#mlkem}

ML-KEM, the FIPS 203 standard, uses the same principle with two changes. In place of the single numbers there are polynomials with 256 coefficients modulo 3329, which greatly reduce the size of the keys. The scheme is then strengthened so that it also withstands those who send specially built ciphertexts and watch the answer.

Its task is the **encapsulation** of a key. Bob publishes a key; Alice obtains from it a ciphertext and a secret of 32 bytes; Bob, from the ciphertext, obtains the same secret. From then on the two use a symmetric cipher such as AES.

| Version | Dimension of the lattice | Public key | Ciphertext |
|---|---|---|---|
| ML-KEM-512 | 512 | 800 bytes | 768 bytes |
| ML-KEM-768 | 768 | 1184 bytes | 1088 bytes |
| ML-KEM-1024 | 1024 | 1568 bytes | 1568 bytes |

A public key on an elliptic curve takes 32 bytes: the resistance is paid for in size, much less in computing time.

ML-KEM establishes a key and does not say with whom. Identity requires signatures, such as ML-DSA. It is the same distinction met with BB84: secrecy and authenticity are two separate problems.
