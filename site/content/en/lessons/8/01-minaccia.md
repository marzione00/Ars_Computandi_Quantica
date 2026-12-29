---
titolo: The effects of quantum computing on cryptography
obiettivo: Distinguish the roles of encryption and digital signatures and relate the migration schedule to the time for which data must remain confidential.
simbolo: orologio
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | M. Mosca, Cybersecurity in an Era with Quantum Computers, 2018 | NIST, FIPS 203, 204 and 205, 2024 | NIST, IR 8547, Transition to Post-Quantum Cryptography Standards, 2026 | NIST, Statement on Implications of Recent Research on Cryptographic Security, 3 December 2026
---
Medical records may need to remain confidential for decades after the system used to transmit them has been replaced. Planning a change of cryptographic system therefore requires estimates both of the protection period for each record and of the time needed to update the software and devices that handle it.

In 2016 the US National Institute of Standards and Technology (NIST) began a public selection process for algorithms intended to protect communications in the presence of quantum computers. Identifying which parts of a system the new standards cover requires distinguishing the roles that keys play in a communication protocol.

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

## Confidentiality periods and migration time {#prima}

Some applications continue to use an existing system until migration is complete. Consider the last record transmitted by such an application. Its confidentiality period begins on the date of transmission, possibly years after migration began.

Michele Mosca expressed this relation in terms of three intervals. Let $x$ be the required confidentiality period, $y$ the time needed to complete migration and $z$ the estimated time before the existing system ceases to provide adequate protection. With all three intervals measured in years, the last records will still require protection beyond that date if

$$x + y > z.$$

```figura nome=attesa
The upper bar shows the migration period followed by the confidentiality period for the last record. In the second case the two periods add up to sixteen years, while the lower bar allows fifteen. The red segment marks the one-year difference.
```

The estimate of $z$ depends on forecasts of technological progress. The value of $x$ depends on the nature of the data and the applicable confidentiality requirements. Estimating $y$ requires an inventory of the systems to be updated, including applications that rely on external services.

For digital signatures, the service life of the devices that verify them also matters. A device that accepts only signed updates must support the new signature format before the manufacturer stops using the old one.

## NIST standards for key establishment and digital signatures {#standard}

**Post-quantum cryptography** runs on conventional computers. On 13 August 2024 NIST published the first three standards to emerge from the selection process it began in 2016. The first specifies a method for establishing a shared key. The other two specify how to generate and verify digital signatures.

| Standard | Algorithm | Function | Mathematical basis |
|---|---|---|---|
| FIPS 203 | ML-KEM | key encapsulation | lattices |
| FIPS 204 | ML-DSA | digital signatures | lattices |
| FIPS 205 | SLH-DSA | digital signatures | hash functions |

Selection for standardisation precedes publication of the standard. NIST also selected Falcon for digital signatures. In March 2025 it selected HQC, based on error-correcting codes, as an alternative to ML-KEM for key establishment.

In its October 2026 report IR 8547, NIST identified two stages for the public-key schemes covered by the transition, including RSA and the elliptic-curve schemes listed in the report. The schedule calls for deprecation after 2030 and disallowance under NIST standards and guidelines after 2035. The statement of 3 December 2026 urges organisations to prioritise critical systems and announces a revision of the schedule without specifying new dates.

## Physical resources for quantum computation and key distribution {#distinzioni}

| Field | Operation | Physical resources |
|---|---|---|
| quantum computing | run a quantum circuit | qubits, gates and measurement equipment |
| quantum key distribution | establish a key, as in BB84 | a quantum channel and an authenticated classical channel |
| post-quantum cryptography | establish a key or sign a document | classical computers and channels |

## Reductions and assumptions in security proofs {#classico}

In lesson 0.4 a reduction transferred a result from one decision problem to another. A security proof by reduction establishes the conditions under which an assumption about the underlying problem guarantees a property of the protocol. The statement specifies how the keys are generated, what information is available to the participants and with what probability the property must hold.

Consider the assurance provided by a digital signature. The recipient verifies the signature using a given public key. To attribute the document to the sender, the recipient also needs a reliable binding between the key and the claimed identity. A certificate can attest to that binding.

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
