---
titolo: Equations with errors
obiettivo: Encrypt a bit by means of an approximate linear system and recognise its structure in the standards.
simbolo: equazioni
fonti: O. Regev, On Lattices, Learning with Errors, Random Linear Codes, and Cryptography, 2005 | V. Lyubashevsky, C. Peikert, O. Regev, On Ideal Lattices and Learning with Errors over Rings, 2010 | A. W. Cross, G. Smith, J. A. Smolin, Quantum Learning Robust Against Noise, 2015 | NIST, FIPS 203, 2024
---
Elimination, the procedure with which systems of linear equations are solved, was described in ancient Chinese mathematics and today bears the name of Gauss. With $n$ unknowns it requires a number of operations proportional to $n^3$, and it is effective also when the coefficients are integers modulo $q$. In 2005 Oded Regev raised an apparently secondary question: what happens if each equation contains a small unknown error. The problem, which has been given the name of **learning with errors** (LWE), turned out to be as difficult as the problems on lattices, and its elementary formulation has made it the foundation of the cryptography of the new standards.

## The problem {#problema}

The secret is a vector $\mathbf{s}$ of $n$ integers modulo $q$. One knows as many pairs $(\mathbf{a}_i, b_i)$ as one wishes, in which $\mathbf{a}_i$ is a random vector and

$$b_i = \mathbf{a}_i \cdot \mathbf{s} + e_i \pmod{q},$$

with errors $e_i$ that are small with respect to $q$ and drawn at random. One asks for $\mathbf{s}$.

Without errors $n$ independent equations suffice. In the presence of errors elimination fails, since combining the equations with arbitrary coefficients modulo $q$ multiplies the errors and adds them up, until they cover all the possible values. Geometrically the vectors $(\mathbf{a}_1 \cdot \mathbf{s}, \mathbf{a}_2 \cdot \mathbf{s}, \ldots)$ form a lattice, and the vector of the $b_i$ is a point close to one of them: recovering $\mathbf{s}$ amounts to finding the nearest point of the lattice. Regev proved that an efficient algorithm for random instances would provide an efficient **quantum** algorithm for the worst case of an approximate problem on lattices, and for this result he received in 2018 the Gödel Prize.

## The encryption of a bit {#cifrare}

The secret key is $\mathbf{s}$, the public one a list of $m$ pairs of the form (1). To encrypt a bit $\mu$ one chooses at random a subset $R$ of the rows, and calculates

$$\mathbf{u} = \sum_{i \in R} \mathbf{a}_i, \quad v = \sum_{i \in R} b_i + \mu \left\lfloor \frac{q}{2} \right\rfloor \pmod{q}.$$

Whoever possesses $\mathbf{s}$ subtracts $\mathbf{u} \cdot \mathbf{s}$ from $v$ and finds

$$v - \mathbf{u} \cdot \mathbf{s} = \sum_{i \in R} e_i + \mu \left\lfloor \frac{q}{2} \right\rfloor \pmod{q},$$

a number close to 0 if the bit is 0, close to $q/2$ if it is 1. The reading is correct as long as the sum of the errors does not exceed $q/4$ in absolute value.

```figura nome=quadrante
Decryption with q = 97. The result is read on the circle of the numbers modulo q, divided into the zones of the two values of the bit.
```

The parameters of a cipher are the result of a compromise: errors that are too small make it possible to go back to the secret, errors that are too large make the reading unreliable. In the experiment, with minimal numbers, both extremes can be observed: setting the error to zero the first four equations reveal the secret, increasing it decryption begins to fail.

```esperimento nome=equazioni
```

## A version with numbers of one bit {#parita}

For $q = 2$ the inner product $\mathbf{a} \cdot \mathbf{s}$ is that of the Bernstein–Vazirani problem, and (1) describes the observation of a linear function with answers that are sometimes wrong. The two situations differ in the type of access: when the function can be queried on a superposition, the secret is found with a single query, and a result of 2015 shows that this remains possible, with a few repetitions, even if the answers are affected by errors. The following program employs a single **quantum sample**, that is, the state $\sum_x \ket{x}\ket{s \cdot x}$, and derives $s = 101$ with probability 1/2, recognising from the value of the last qubit when the result is valid.

```esempio vista=interference
// Derives the secret 101 from a quantum sample of the function s · x.

// The register contains the superposition of the vectors a.
qubit[3] a;
// The qubit contains the value of the inner product.
qubit b;
// The first three bits keep the secret, the last indicates whether the result is valid.
bit[4] c;
// Prepares the superposition of the eight vectors.
h a;
// Adds the contribution of the first digit of the secret.
cx a[2], b;
// Adds the contribution of the last digit, and completes the sample.
cx a[0], b;
// Applies the transform to the register.
h a;
// Applies the same transform to the qubit of the value.
h b;
// Reads the register.
c[1:3] = measure a;
// Reads the check qubit: if it is 1 the register contains the secret.
c[0] = measure b;
```
```uscita
0000 1/2
1011 1/2
```

The attack is inapplicable to ciphers, because whoever wants to break them has numerical pairs already measured, which no operation can recompose into a superposition. The security hypothesis must therefore be referred to classical samples, and the observation confirms what was said in module 4: the same function can be easy or difficult according to the way in which it may be consulted.

## From LWE to ML-KEM {#mlkem}

The previous scheme transmits one bit at a time with very extensive keys. In 2010 Vadim Lyubashevsky, Chris Peikert and Regev replaced the numbers with polynomials, considered modulo $X^{n} + 1$; a single multiplication between polynomials, carried out quickly with a discrete Fourier transform, is equivalent to $n$ equations. The standard **ML-KEM** adopts polynomials with 256 coefficients modulo 3329, organised in small matrices, and varies their dimensions according to the level of security. This structure is the cause both of the efficiency and of the attention paid to the attacks described in the previous lesson.

FIPS 203 specifies ML-KEM as a **key-encapsulation** mechanism. Bob generates a key pair and publishes the encapsulation key. Alice uses that key to obtain a 32-byte shared secret and a ciphertext, which she sends to Bob. Bob uses his private decapsulation key to recover the same secret from the ciphertext.

The table shows the sizes of the two objects that may travel over the public channel. The shared secret has the same length for all three parameter sets and stays with the two parties.

| Version | Dimension of the lattice | Public key | Ciphertext |
|---|---|---|---|
| ML-KEM-512 | 512 | 800 bytes | 768 bytes |
| ML-KEM-768 | 768 | 1184 bytes | 1088 bytes |
| ML-KEM-1024 | 1024 | 1568 bytes | 1568 bytes |

The volume of data exchanged with ML-KEM-768 depends on how Alice obtains Bob’s public key. If Bob sends it as part of the session, the key and ciphertext together occupy 2272 bytes. If Alice already holds an authenticated copy, she need only send the 1088-byte ciphertext for encapsulation. Other protocol data must be counted separately in both cases.

Authenticating the public key is a separate requirement. To establish whom she shares the secret with, Alice must verify that the encapsulation key belongs to Bob. A certificate signed by an authority Alice trusts can attest to that binding.

## The classical counterpart {#classico}

The reconstruction of a linear function from wrong observations is one of the fundamental problems of learning theory, in which it constitutes an example of a simple rule that no known method manages to learn efficiently, and of coding theory, in which it corresponds to the decoding of a random linear code. On this last formulation Robert McEliece founded in 1978 a cipher that has resisted for almost half a century, and HQC comes from the same family. The same difficulty therefore presents itself, in different languages, in statistics, in coding theory and in the geometry of numbers.

## Exercise: Another secret {#segreto_110}

Modify the preparation of the sample so that the secret is 110.

```inizio
qubit[3] a;
qubit b;
bit[4] c;
h a;
// The sample of the function s · x.

h a;
h b;
c[1:3] = measure a;
c[0] = measure b;
```
```soluzione confronta=uscita
qubit[3] a;
qubit b;
bit[4] c;
h a;
// The digits equal to 1 are the first and the second.
cx a[2], b;
cx a[1], b;
h a;
h b;
c[1:3] = measure a;
c[0] = measure b;
```
```sbagliata
qubit[3] a;
qubit b;
bit[4] c;
h a;
cx a[1], b;
cx a[0], b;
h a;
h b;
c[1:3] = measure a;
c[0] = measure b;
```
```suggerimento
Every digit of the secret equal to 1 corresponds to a gate `cx` from the qubit of that position to the qubit `b`.
```
