---
titolo: Two paths, one outcome
obiettivo: Follow two possibilities that add up or cancel out.
simbolo: fenditure
slide: 96
fonti: Mermin, §1.6 | Haroche, Raimond, §2.2
---
A particle that can follow two paths often arrives at places that neither of the two paths, by itself, would make so likely or so unlikely. To describe this behaviour each possibility receives a number with a direction, the **amplitude**. The amplitudes are added first, and only afterwards is the probability calculated: it is the square of the length of the sum.

The shortest program that shows the phenomenon uses a single qubit. The value 0 stands for one path, the value 1 for the other. The H gate divides the particle between the two and, used a second time, rejoins them.

```esempio vista=interference
// One qubit that follows two paths: 0 is the first, 1 is the second.

// The particle. It starts on path 0.
qubit q;
// The bit that will hold the outcome of the reading.
bit c;
// The first splitter: the two possibilities have the same amplitude.
h q;
// A delay on path 1: its amplitude changes direction.
p(pi) q;
// The second splitter rejoins the two paths.
h q;
// The detector: which exit the particle comes out of.
c = measure q;
```
```uscita
1 1
```

Follow the program in slow motion in the **Interference** tab. At the last H each exit receives two contributions. For exit 0 the two arrows are opposite and cancel out; for exit 1 they point the same way and reinforce each other. The delay changed no probability when it was applied, and yet it decided the result.

## The delay makes the difference {#ritardo}

The angle of `p` is the **phase**: how far the arrow of path 1 is turned with respect to that of path 0. With a phase $\varphi$ the probability of reading 0 is

$$P(0) = \frac{1 + \cos\varphi}{2}.$$

With $\varphi = 0$ one always reads 0, with $\varphi = 180°$ always 1. At 90° the two arrows are perpendicular and the outcomes are equally likely again.

```esempio vista=interference
// The same apparatus, with a delay of a quarter turn.

// The particle, on path 0.
qubit q;
// The bit for the outcome.
bit c;
// Splits the two paths.
h q;
// A delay of 90 degrees: the two contributions become perpendicular.
p(pi/2) q;
// Rejoins the two paths.
h q;
// Reads the exit: 0 and 1 are equally likely.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

The two-slit experiment is the same sum repeated for each point of the screen: as one moves along it, the difference between the paths changes and the phase changes with it.

```esperimento nome=fenditure
```

## Exercise: Three times out of four {#tre_su_quattro}

Choose the delay so that outcome 0 has probability 3/4.

```inizio
qubit q;
bit c;
h q;
// Change this angle.
p(pi) q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
h q;
// cos(60°) = 1/2, so (1 + 1/2)/2 = 3/4.
p(pi/3) q;
h q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
h q;
p(pi/4) q;
h q;
c = measure q;
```
```suggerimento
The formula requires $1 + \cos\varphi$ to be $3/2$.
```
```suggerimento
A cosine equal to $1/2$ corresponds to 60 degrees, written `pi/3` in the program.
```
