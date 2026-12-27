---
titolo: Information and secrecy
obiettivo: Measure information and establish when a cipher is unbreakable.
simbolo: chiave
fonti: C. E. Shannon, A Mathematical Theory of Communication, 1948 | C. E. Shannon, Communication Theory of Secrecy Systems, 1949 | W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | Wilde, §§2.1, 2.2, 10.1
---
Complexity theory measures the cost of a computation and disregards the content of the data on which it operates. A second quantity, information, received a mathematical definition in 1948, when Claude Shannon, a researcher at Bell Laboratories, published a work on the technical problem of transmitting messages over noisy lines. His approach deliberately disregarded meaning: a message appears in it as an element chosen from a set of possibilities, and the measure of information depends only on the number of the alternatives and on their probability.

## Shannon’s entropy {#entropia}

If a source emits the symbols $x$ with probability $p(x)$, the amount of information provided by a symbol is the greater the less probable it was, and its average is the **entropy**

$$H(X) = - \sum_x p(x) \log_2 p(x),$$

measured in bits. Between two alternatives the entropy reaches its maximum, 1 bit, when they are equally probable, and vanishes when the result is certain.

```figura nome=entropia
The entropy of a coin as a function of the probability of heads. The height of the column is the number of bits needed, on average, to record a toss.
```

The choice of this function is justified by the role it plays in the theorems. Shannon’s first theorem states that a long sequence of $N$ independent symbols can be encoded with a number of bits as close as desired to $N H(X)$, and that no code can go below this value without losing information, so that entropy represents the limit of compression. John von Neumann had introduced its analogue for quantum states as early as 1927, and modules 2 and 7 will make use of it.

## Transmission through a channel {#canale}

The second problem concerns noise. The most obvious remedy, the repetition of each bit, carries a high cost: when the message is tripled the probability of error per bit passes from $p$ to

$$p' = 3p^2(1 - p) + p^3,$$

which is smaller than $p$ when $p < 1/2$, while the rate of transmission is reduced to one third. It was commonly believed that to make the error arbitrarily small one had to accept an arbitrarily low rate.

```figura nome=canale
The scheme of a communication according to Shannon, with a repetition code that corrects one error.
```

Shannon proved instead that with every channel there is associated a **capacity** $C$, equal to the maximum of the information that the output provides about the input, and that at any rate below $C$ there exist codes whose probability of error is arbitrarily small. For a channel that flips each bit with probability $p$ it is

$$C = 1 + p \log_2 p + (1 - p) \log_2 (1 - p).$$

The proof guarantees that the codes exist without constructing them, and the search for them occupied the discipline for half a century, beginning with the codes that Richard Hamming published in 1950. The Steane code, which in module 7 will protect a qubit from any single error, is built from one of them.

## Perfect secrecy {#segreto}

During the war Shannon had applied the same ideas to cryptography, in a report published in 1949. A cipher offers **perfect secrecy** when knowledge of the ciphertext leaves the probabilities of the messages unchanged, and the one-time pad, described by Frank Miller in 1882 and developed again from the telegraphic device that Gilbert Vernam conceived around 1917, has this property. It adds to the message $m$ a key $k$ of the same length, drawn at random and used only once:

$$c = m \oplus k, \quad c \oplus k = m.$$

For every ciphertext and every message there is one and only one key that transforms the latter into the former; since the keys are equally probable, the ciphertext is compatible to the same extent with all the messages.

```figura nome=cifrario
The one-time pad. With another key, the same ciphertext corresponds to a different message.
```

The following program encrypts the message 10 with a random key. The distribution of the ciphertext turns out to be uniform, and would be the same for any other message.

```esempio vista=results
// Encrypts the message 10 with a key of two bits drawn at random.

// The register contains the key.
qubit[2] k;
// The register contains the message, which will become the ciphertext.
qubit[2] m;
// Two bits keep the ciphertext.
bit[2] c;
// Writes the message 10.
x m[1];
// Draws the key with uniform probability.
h k;
// Adds the key to the message, one bit at a time.
cx k, m;
// Reads the ciphertext.
c = measure m;
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

Shannon also proved that perfect secrecy demands a key at least as long as the message, and this condition moves the difficulty without removing it, since the key must reach both parties by a secure route.

## Computational secrecy {#computazionale}

Present-day communications have abandoned perfect secrecy in favour of a secrecy founded on the cost of computation. In 1976 Whitfield Diffie and Martin Hellman showed that two people can agree on a key over an intercepted line, provided that there exists a **one-way function**, easy to compute and hard to invert; the following year Ronald Rivest, Adi Shamir and Leonard Adleman built the RSA system on related principles. In both cases security depends on the cost of the best known algorithms, and therefore on complexity assumptions that nobody has proved.

The later modules take up the question from three sides. Shor’s algorithm invalidates the assumptions on which Diffie–Hellman and RSA rest; quantum key distribution, in module 7, addresses by physical means the problem that the Vernam cipher left unsolved; post-quantum cryptography, in module 8, keeps the computational approach and replaces its hard problems.

## Exercise: Decryption {#decifrare}

The register `m` contains the ciphertext obtained by adding the key `k` to the message. Add the operation with which the receiver recovers the message, so that the outcome is 10 with certainty.

```inizio
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
// The encryption.
cx k, m;
// The decryption.

c = measure m;
```
```soluzione confronta=uscita
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
cx k, m;
// Adding the key a second time cancels its effect.
cx k, m;
c = measure m;
```
```sbagliata
qubit[2] k;
qubit[2] m;
bit[2] c;
x m[1];
h k;
cx k, m;
h k;
c = measure m;
```
```regola richiede="cx\s+k[^;]*;[\s\S]*cx\s+k[^;]*;"
The decryption must make use of the key.
```
```suggerimento
The XOR with the same string, applied twice, returns the starting value.
```
