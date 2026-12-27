---
titolo: Origins
obiettivo: Verify with three programs the differences between classical probability and amplitudes discussed in the historical part.
---
## The covered coin and the superposition {#moneta}

A covered coin and a qubit in the state $\ket{+}$ give the same outcomes in a direct reading, and are distinguished by applying an H gate to both before the reading. The program realises the coin with a qubit that has already been measured, whose value is definite and unknown to anyone who does not read the first bit. After the H gate the outcome of the coin is random, that of the superposition is always 0, because the contributions of the two alternatives interfere.

```esempio vista=results
// Compares a covered coin with a superposition.

// The first qubit represents the coin.
qubit m;
// The second will remain in superposition.
qubit q;
// The first bit keeps the face of the coin, the other two the final outcomes.
bit[3] c;
// Puts the coin in a state with equiprobable faces.
h m;
// Prepares the second qubit in the same way.
h q;
// Tosses the coin: from here on its value is definite.
c[2] = measure m;
// Applies an H gate to the coin.
h m;
// Applies the same gate to the superposition.
h q;
// The outcome of the coin is random.
c[1] = measure m;
// The outcome of the superposition is always 0.
c[0] = measure q;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

## A trace recorded and then erased {#cancellatore}

The complete recording of the path eliminates the fringes, and the lesson on complementarity proves that what eliminates them is the existence of the trace. The example examines what happens if the latter is read in a basis that provides no information about the path. The exit of the interferometer, considered alone, remains random; by dividing the executions according to the outcome of the trace one finds two groups, in each of which the exit is certain. The interference was therefore present in the correlations, and is recovered by comparing the two lists of outcomes.

```esempio vista=results
// Records the path and reads the trace in a basis that does not reveal it.

// The path of the particle.
qubit q;
// The trace of the path.
qubit m;
// The first bit keeps the outcome of the trace, the second the exit.
bit[2] c;
// Divides the particle between the two paths.
h q;
// Copies the value of the path into the trace.
cx q, m;
// Brings the paths together again.
h q;
// Chooses for the trace the basis of the states plus and minus.
h m;
// Reads the trace: the outcome does not say which path was travelled.
c[1] = measure m;
// Reads the exit, which always coincides with the outcome of the trace.
c[0] = measure q;
```
```uscita
00 1/2
11 1/2
```

## The environment that records little by little {#ambiente}

A macroscopic body loses its superpositions because a large number of particles record its state, each of them imperfectly. In the program three qubits of the environment rotate by 60 degrees when the system is 1, and each reduces the contrast by a factor $\cos 30° \approx 0.866$. With three records the contrast is $0.866^3 \approx 0.650$, and the probability of the outcome 0 is $(1 + 0.650)/2 \approx 0.825$. The decrease is exponential in the number of particles: with a hundred of them the contrast would be less than one millionth.

```esempio vista=results
// Three particles of the environment partly record the state of a qubit.

// The observed system.
qubit q;
// The environment, formed by three qubits.
qubit[3] e;
// The bit keeps the outcome of the system.
bit c;
// Prepares the superposition.
h q;
// The first particle rotates by 60 degrees if the system is 1.
cry(pi/3) q, e[2];
// The second undergoes the same effect.
cry(pi/3) q, e[1];
// The third completes the record.
cry(pi/3) q, e[0];
// Checks how much of the superposition remains: without environment the outcome would always be 0.
h q;
// Reads the system.
c = measure q;
```
```uscita
0 0.824760
1 0.175240
```
