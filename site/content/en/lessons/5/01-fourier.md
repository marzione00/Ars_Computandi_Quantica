---
titolo: The Fourier transform
obiettivo: Build the circuit and read a frequency.
simbolo: onda
slide: 192
fonti: Mermin, §3.5
---
The Fourier transform recognises repetitions: it turns a periodic sequence into a few peaks, whose distance reveals the period. The quantum version, the **QFT**, acts on the amplitudes. With $Q = 2^n$,

$$\ket{x} \mapsto \frac{1}{\sqrt{Q}} \sum_{y=0}^{Q-1} e^{2\pi i\, x y / Q} \ket{y}.$$

The output always has amplitudes of equal modulus. The input $x$ decides how much the phase turns in going from one label to the next: $x$ full turns along the whole register.

```esempio vista=amplitudes
// QFT on two qubits, with input 01.

// Two qubits, which count from 0 to 3.
qubit[2] q;
// The input: the number 1, that is 01.
x q[0];
// The most significant qubit.
h q[1];
// A phase of 90 degrees when both are 1.
cp(pi/2) q[0], q[1];
// The least significant qubit.
h q[0];
// Puts the bits back in the right order.
swap q[1], q[0];
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

The four final arrows point to 0°, 90°, 180° and 270°: one full turn, as $x = 1$ requires. With the input 10 they would make two turns, alternating 0° and 180°.

The circuit for $n$ qubits uses $n$ H gates and $n(n-1)/2$ controlled phases, while the classical fast transform takes about $n 2^n$ operations. The comparison calls for caution: a measurement after the QFT draws a label at random, with probability equal to the square of the modulus of its coefficient, and the complete list remains inaccessible.

## Reading a frequency {#frequenza}

The inverse transform goes the other way. If the phases turn by a regular step, it gathers them all in a single label. This is the way to measure a phase.

```esempio vista=interference
// A phase that advances by 3/8 of a turn at each step, recognised by the inverse QFT.

// Three qubits: eight values, from 0 to 7.
qubit[3] q;
// Three bits to read the frequency.
bit[3] c;
// The QFT on three qubits; a is the most significant.
gate qft3 a, b, d {
  // The most significant digit.
  h a;
  // The second digit adds a quarter turn to it…
  cp(pi/2) b, a;
  // …the third an eighth.
  cp(pi/4) d, a;
  // The second digit.
  h b;
  // The third adds a quarter turn to it.
  cp(pi/2) d, b;
  // The last digit.
  h d;
  // Puts the digits back in the right order.
  swap a, d;
}
// Eight equal amplitudes.
h q;
// k goes through the three qubits.
for int k in [0:2] {
  // Qubit k turns by 3/8 of a turn times 2^k: the phases become regular.
  p(2*pi * 3/8 * 2**k) q[k];
}
// inv @ goes through the gate backwards: the phases become a number.
inv @ qft3 q[2], q[1], q[0];
// Reads 011, that is 3.
c = measure q;
```
```uscita
011 1
```

With a frequency that is not an exact multiple of 1/8 the reading concentrates on the nearest values. Try replacing 3/8 with 0.3 and look at the **Results** tab.

## Exercise: The transform of zero {#qft_zero}

The QFT of $\ket{00}$ has all the phases equal. Build it on the two qubits with the smallest number of gates.

```inizio
qubit[2] q;
// Write the gates here.
```
```soluzione confronta=stato
qubit[2] q;
// Without any 1 the controlled phases do not act: the two H gates are left.
h q;
```
```sbagliata
qubit[2] q;
h q[1];
```
```suggerimento
Which gates of the circuit have an effect when all the controls are 0?
```
