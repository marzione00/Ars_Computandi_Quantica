---
titolo: The effects of quantum computing on cryptography
obiettivo: Distinguish the ciphers that are broken from those that are weakened and establish when to replace them.
simbolo: orologio
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | M. Mosca, Cybersecurity in an Era with Quantum Computers, 2018 | NIST, FIPS 203, 204 and 205, 2024 | NIST, IR 8547, Transition to Post-Quantum Cryptography Standards, 2026 | NIST, Statement on Implications of Recent Research on Cryptographic Security, 3 December 2026
---
The security of digital communications has rested, since the end of the seventies, on mathematical problems that are presumed to be difficult. Shor’s algorithm showed that some of them are easy for a quantum computer, and the matter left the theoretical sphere in 2016, when NIST, the United States standards body, opened a public competition for their replacements. Before examining the new constructions it is necessary to establish with precision what is broken, to what extent and with what urgency.

## Public keys and secret keys {#famiglie}

A protected connection uses two families of tools: **public-key cryptography**, which allows two parties who have never met to agree on a key, and anyone to verify a signature, and **symmetric cryptography**, which encrypts the actual data with the key thus established.

The tools of the first family most widespread at present, RSA, the Diffie–Hellman exchange and elliptic curves, can be reduced to the search for a period in a commutative group, and Shor’s algorithm solves them in polynomial time. Lengthening the keys offers no remedy, since, if the cost of the attack grows as $n^3$, doubling the length multiplies it only by eight, while legitimate use also becomes slower.

The tools of the second family are less exposed, because a cipher like AES is designed to be free of regularities, and the general attack is the search for the key. Grover’s algorithm reduces the number of trials from $2^n$ to about

$$\frac{\pi}{4}\, 2^{n/2},$$

and a key of 256 bits therefore offers, against a quantum adversary, a margin not lower than that offered by one of 128 bits against a classical adversary. The following program illustrates the attack on a key of two bits.

```esempio vista=interference
// Finds a key of two bits with Grover’s algorithm; the correct key is 10.

// The register contains the four possible keys.
qubit[2] k;
// Two bits keep the key found.
bit[2] c;
// Prepares the uniform superposition of the keys.
h k;
// The verification begins by inverting the second digit, and transforms 10 into 11.
x k[0];
// Changes the sign of the amplitude of the correct key.
cz k[1], k[0];
// Restores the second digit.
x k[0];
// The diffuser begins by taking the uniform state back to 00.
h k;
// Transforms 00 into 11.
x k;
// Changes the sign of the amplitude of 11.
cz k[1], k[0];
// Takes 11 back to 00.
x k;
// Concludes the diffuser.
h k;
// Reads the correct key with certainty.
c = measure k;
```
```uscita
10 1
```

Even for 128-bit keys the danger is remote, since the attack would require about $2^{64}$ **consecutive** iterations, each of which comprises two complete executions of AES on error-protected qubits, and by Zalka’s theorem presented in module 6 the division among many machines is of little effect; NIST indeed considers symmetric keys of at least 128 bits adequate.

## The time available {#prima}

A machine capable of running Shor’s algorithm on real keys does not exist, and nobody is able to predict with confidence when it will be built. A message intercepted today can however be stored and decrypted later, and the threat therefore concerns the present as well. The condition was expressed by Michele Mosca as an inequality. Let $x$ be the number of years for which a piece of data must remain secret, $y$ the time needed to replace the systems, $z$ the time remaining until the machine is built: some of the data will be exposed when

$$x + y > z.$$

```figura nome=attesa
Mosca’s inequality with sample values. In red the years during which a secret that is still valid can be read.
```

The value of $z$ is uncertain, while $x$ and $y$ often amount to many years: the replacement of an algorithm in an extensive infrastructure has taken in the past from ten to twenty. Digital signatures are subject to a risk of another kind, because a signature forged in the future does not alter the verifications already made; they must however be replaced before the machine exists, and well in advance in the devices that will remain in service for a long time.

## The standards {#standard}

**Post-quantum cryptography** runs on ordinary computers and is founded on problems for which no efficient attack is known, not even a quantum one. At the end of eight years of public evaluation NIST approved, on 13 August 2024, the first three standards.

| Standard | Algorithm | Function | Mathematical problem |
|---|---|---|---|
| FIPS 203 | ML-KEM | establishing a key | lattices |
| FIPS 204 | ML-DSA | signing | lattices |
| FIPS 205 | SLH-DSA | signing | hash functions |

Two more are in preparation: a second signature founded on lattices, derived from Falcon, and HQC, a method for establishing keys selected in March 2025 and based on correcting codes, intended to replace ML-KEM should lattices prove vulnerable.

The report IR 8547, in the final version of October 2026, deprecates the use of RSA and of elliptic curves after 2030 and disallows it, within the scope of the NIST standards, after 2035. In December 2026 the same institute announced a tighter timeline, whose dates have not yet been published.

## Three distinct notions {#distinzioni}

| Notion | Meaning | Requires quantum devices |
|---|---|---|
| quantum computing | a model of computation, and the cause of the threat | yes |
| quantum key distribution | a protocol that transmits qubits, such as BB84 | yes |
| post-quantum cryptography | mathematics executed on ordinary computers | no |

## The classical counterpart {#classico}

Modern cryptography deduces the security of a cipher from an assumption, by means of a reduction: it is proved that whoever broke the cipher would be able to solve a problem believed to be hard. With respect to the theory of NP-completeness, from which the method derives, the differences are two: the hardness must hold for almost all the instances generated at random, rather than in the worst case alone, and the underlying problem has never been proved hard, since a proof would imply that P is different from NP. Confidence derives from prolonged examination by many scholars, and is by its nature provisional. For this reason the standards are founded on different families of problems, and many systems combine a new method and a traditional one, so that security remains as long as at least one of the two holds.

## Exercise: Another key {#chiave_01}

Modify the verification so that the correct key is 01.

```inizio
qubit[2] k;
bit[2] c;
h k;
// The verification of the key.

// The diffuser.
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
// The digit 0 of the key 01 is the first, and it is inverted before and after the controlled phase.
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
The gates X must be applied to the qubit that in the key sought is 0.
```
