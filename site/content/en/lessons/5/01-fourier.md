---
titolo: The quantum Fourier transform
obiettivo: Build the circuit of the transform and use it to measure a phase.
simbolo: onda
slide: 192
fonti: J. W. Cooley, J. W. Tukey, An Algorithm for the Machine Calculation of Complex Fourier Series, 1965 | M. T. Heideman, D. H. Johnson, C. S. Burrus, Gauss and the History of the Fast Fourier Transform, 1985 | D. Coppersmith, An Approximate Fourier Transform Useful in Quantum Factoring, 1994 | A. Yu. Kitaev, Quantum Measurements and the Abelian Stabilizer Problem, 1995 | Mermin, §3.5
---
In the treatise on the propagation of heat published in 1822 Joseph Fourier maintained that an arbitrary function can be represented as a sum of oscillations of different frequencies. The determination of the amplitudes of these oscillations, that is, the **Fourier transform**, became a universal tool of physics and engineering, because it makes it possible to recognise the periodic regularities of a sequence of data. Simon’s algorithm has already shown an example of it, relative to the XOR; to deal with periods with respect to ordinary addition, on which factoring depends, the transform is needed in its original form.

## The discrete transform and its calculation {#discreta}

A sequence of $Q$ complex numbers $a_0, \ldots, a_{Q-1}$ has as its transform the sequence

$$\hat{a}_y = \frac{1}{\sqrt{Q}} \sum_{x=0}^{Q-1} a_x\, e^{2\pi i\, x y / Q}.$$

The positive sign in the exponent makes (1) the inverse of equation (5) in lesson A.4. Both conventions use the same normalisation.

The direct calculation requires $Q$ products for each of the $Q$ values of $y$, and therefore $Q^2$ operations. In 1965 James Cooley and John Tukey published a procedure which, by repeatedly dividing the sum into the terms of even and of odd position, performs a number of them proportional to $Q \log_2 Q$. The **fast transform** made the numerical processing of signals possible; the idea had been found by Carl Friedrich Gauss, in a study on the orbits of the asteroids that historians date to 1805 and that remained unpublished until the collection of his works.

## The quantum version {#quantistica}

The **quantum Fourier transform**, abbreviated as QFT, applies (1) to the amplitudes of a register of $n$ qubits, with $Q = 2^n$. On the basis states it acts according to the rule

$$\ket{x} \mapsto \frac{1}{\sqrt{Q}} \sum_{y=0}^{Q-1} e^{2\pi i\, x y / Q} \ket{y},$$

where $x$ and $y$ are integers written in base two. The output has amplitudes of equal modulus, and the input determines how rapidly the phase varies from one label to the next: along the whole register it makes $x$ turns.

```figura nome=fasori
The amplitudes produced by the transform of a basis state on three qubits. The direction of the arrow represents the phase.
```

The circuit is derived by observing that the sum (2) is a product. Writing $y = \sum_k y_k 2^k$, the exponential factorises into terms each of which contains a single digit of $y$, and the final state is the tensor product of $n$ independent qubits:

$$\frac{1}{\sqrt{Q}} \bigotimes_{k} \left( \ket{0} + e^{2\pi i\, x 2^k / 2^n} \ket{1} \right).$$

The phase of the qubit relative to $k$ depends only on the last $n - k$ digits of $x$, since the others contribute whole turns. For the qubit with $k = n - 1$ the single digit $x_0$ counts, and the phase is 0 or $\pi$: it is produced by a gate H applied to the qubit that contains $x_0$. For each of the others a gate H supplies the contribution of the most significant digit, and some **controlled phases** add those of the following digits, with angles $\pi/2$, $\pi/4$ and so on. The digits come out in the reverse order, and the final swaps restore the correct one.

```esempio vista=amplitudes
// Applies the Fourier transform on two qubits to the input 01.

// The register represents a number from 0 to 3.
qubit[2] q;
// Prepares the input 1, written 01 in base two.
x q[0];
// The gate H processes the most significant digit.
h q[1];
// The controlled phase adds a quarter of a turn when both digits are 1.
cp(pi/2) q[0], q[1];
// The gate H processes the least significant digit.
h q[0];
// The swap brings the digits back to the correct order.
swap q[1], q[0];
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

The arrows of the four amplitudes, visible in the panel **Amplitudes**, form angles of 0°, 90°, 180° and 270°, in agreement with (2) for $x = 1$.

The circuit contains $n$ gates H and $n(n-1)/2$ controlled phases. In 1994 Don Coppersmith showed that the smallest phases can be omitted with a negligible error, reducing the number of gates to a value proportional to $n \log n$ and, above all, avoiding rotations of unattainable precision.

## The measurement of a phase {#frequenza}

Suppose the amplitudes have equal magnitude and the phase of each term relative to the first is $2\pi\phi y$ radians, where the increment is measured in turns from zero up to, but excluding, one. If $\phi = m/2^n$ for an integer $m$, the state is precisely the right-hand side of (2) for $x = m$. The inverse QFT therefore returns $\ket{m}$, and a single measurement gives the exact value of $\phi$.

On this observation rests the algorithm of **phase estimation**, which Alexei Kitaev formulated in 1995 and which brings most of the algorithms of this module under a single scheme. The eigenvalues of a unitary operator are numbers of the form $e^{2\pi i \phi}$; if an eigenvector is available and the powers of the operator are applied under the control of a register, the phase kickback deposits in the register precisely the phases required, and the inverse transform extracts $\phi$ from them. The following program is limited to the last part: the phases are prepared directly, with an advance of 3/8 of a turn.

```esempio vista=interference
// Recognises a phase that advances by 3/8 of a turn at every label.

// The register contains three qubits, and distinguishes eight values of the phase.
qubit[3] q;
// Three bits keep the result.
bit[3] c;
// Defines the transform on three qubits, with a as the most significant digit.
gate qft3 a, b, d {
  // Processes the first digit.
  h a;
  // Adds the contribution of the second digit.
  cp(pi/2) b, a;
  // Adds the contribution of the third digit.
  cp(pi/4) d, a;
  // Processes the second digit.
  h b;
  // Adds the contribution of the third digit.
  cp(pi/2) d, b;
  // Processes the third digit.
  h d;
  // Brings the digits back to the correct order.
  swap a, d;
}
// Prepares eight equal amplitudes.
h q;
// Repeats the following instruction for each qubit of the register.
for int k in [0:2] {
  // The qubit k has weight 2^k, and receives a phase multiplied by the same factor.
  p(2*pi * 3/8 * 2**k) q[k];
}
// Applies the inverse transform, which converts the advance of the phase into a number.
inv @ qft3 q[2], q[1], q[0];
// Reads 011, that is 3, the numerator of the fraction 3/8.
c = measure q;
```
```uscita
011 1
```

When $\phi$ is not an exact multiple of $2^{-n}$, several outcomes are possible. Distance is measured around the circle, where one full turn is equivalent to zero. The probability of reading the closest grid point is at least $4/\pi^2 \approx 0.405$. In a tie this bound applies to each of the two closest points. For a proof see Appendix C of the paper by Cleve, Ekert, Macchiavello and Mosca cited in lesson 3.3. More qubits can make the probability of exceeding a fixed angular tolerance arbitrarily small. The probability of reading the single closest point need not increase at every step. Replace 3/8 with 0.3 in the phase gate and compare the results with the four-qubit example.

## The classical counterpart {#classico}

The comparison between $n^2$ quantum gates and $n 2^n$ classical operations seems to indicate an exponential advantage, which must however be interpreted with caution, because the fast transform returns the list of the $2^n$ coefficients, while the quantum one keeps them in the amplitudes, from which a measurement extracts only one index, with probability equal to the squared modulus. The input too is an obstacle, since loading $2^n$ arbitrary data into the amplitudes of a register requires in general a number of gates of the same order. For signal processing the fast transform therefore remains irreplaceable, and the QFT is useful when the input is produced by a short circuit and the problem is solved by knowing the position of the maxima, two conditions that the search for a period satisfies.

## Exercise: The transform of zero {#qft_zero}

Prepare the Fourier transform of $\ket{00}$ with as few gates as possible. The four amplitudes must have equal magnitudes and equal phases. Applying the same gate to each qubit in one instruction counts as two gates.

```inizio
qubit[2] q;
// Insert the gates that prepare four equal amplitudes.

```
```soluzione confronta=stato
qubit[2] q;
// Each H prepares the plus state, so all four amplitudes are 1/2.
h q;
```
```sbagliata
qubit[2] q;
h q[1];
```
```regola numero=2
Count the gates after expanding instructions on the register. Two gates suffice to prepare four equal amplitudes.
```
```suggerimento
Check the value of the control when the phase gate acts. Determine whether the final swap changes a product of two identical states.
```
