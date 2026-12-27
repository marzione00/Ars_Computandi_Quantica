---
titolo: Measurements and expected values
obiettivo: Compute the expected value of an observable and the precision with which it is estimated.
simbolo: misura
fonti: M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik, 1927 | H. P. Robertson, The Uncertainty Principle, 1929 | N. Metropolis, S. Ulam, The Monte Carlo Method, 1949 | Haroche, Raimond, §2.1
---
The theory provides the probabilities of the outcomes, while a device returns one outcome at a time, and to compare the former with the latter a statistical procedure is needed: the same state is prepared many times, the measurement is repeated and the frequencies are compared with the predictions. This lesson examines the quantity that one most often wants to estimate, the mean value of an observable, and the number of repetitions that the estimate requires.

## The expected value {#atteso}

If the measurement of the observable $A$ gives the value $a_k$ with probability $|\braket{a_k}{\psi}|^2$, the mean of the results over a large number of repetitions tends to the **expected value**

$$\langle A \rangle = \sum_k a_k\, |\braket{a_k}{\psi}|^2 = \bra{\psi} A \ket{\psi},$$

where the last equality is obtained by substituting the spectral decomposition of the previous lesson. The expectation value, which is thus calculated without knowing the eigenvectors, is in general different from all the values that a single measurement can give.

For the state $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$ one finds

$$\langle Z \rangle = \frac{9}{25} - \frac{16}{25} = -\frac{7}{25}, \quad \langle X \rangle = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}, \quad \langle Y \rangle = 0.$$

The three numbers are the coordinates of the point that represents the state on the Bloch sphere. The observation holds for every state, and offers an experimental method for reconstructing an unknown one: the three expected values are estimated separately, on three groups of copies.

The program measures Z on one copy and X on another. The probabilities of the outcome 0 are $(1 + \langle Z \rangle)/2 = 9/25$ for the first and $(1 + \langle X \rangle)/2 = 49/50$ for the second, and the two outcomes are independent.

```esempio vista=results
// Measures Z and X on two copies of the state with amplitudes 3/5 and 4/5.

// The register contains two copies of the state, q[1] for the measurement of Z and q[0] for that of X.
qubit[2] q;
// The two bits keep the outcomes.
bit[2] c;
// Prepares the same state in both qubits.
ry(2 * arccos(0.6)) q;
// On the second copy, transforms the measurement of Z into a measurement of X.
h q[0];
// Reads the first copy.
c[1] = measure q[1];
// Reads the second copy.
c[0] = measure q[0];
```
```uscita
00 0.3528
01 0.0072
10 0.6272
11 0.0128
```

## The precision of the estimate {#precisione}

The dispersion of the results around the mean is described by the **variance** $(\Delta A)^2 = \langle A^2 \rangle - \langle A \rangle^2$. For an observable with values $\pm 1$ one has $A^2 = I$, and therefore

$$(\Delta A)^2 = 1 - \langle A \rangle^2.$$

The mean of $N$ independent results has a variance $N$ times smaller, so that the standard deviation of the estimate is

$$\sigma_N = \frac{\Delta A}{\sqrt{N}}.$$

One more decimal digit requires a hundred times as many measurements.

```figura nome=medie
The mean of the results of a measurement of Z on the state with amplitudes 3/5 and 4/5. The horizontal scale is logarithmic, and the results are simulated.
```

On (4) depends the cost of many applications, since in a calculation whose result is an expectation value, such as the energy of a molecule, the whole circuit is repeated until the statistical uncertainty is acceptable. In the algorithms of the following modules the amplitudes are arranged so that only one outcome, or a few, are very probable, and the repetitions needed are few.

## The uncertainty principle {#indeterminazione}

In 1927 Heisenberg observed that the precision with which the position of a particle can be determined limits that with which its velocity can be known. The general form, proved by Howard Robertson two years later and derived in lesson 5 of Mechanics, concerns any two observables:

$$\Delta A\, \Delta B \geq \frac{1}{2}\,|\langle AB - BA \rangle|.$$

For Z and X the difference between the two products is $2iY$, and the right-hand side becomes $|\langle Y \rangle|$. Consider the state $(\ket{0} + i\ket{1})/\sqrt{2}$, for which $\langle Y \rangle = 1$ and $\langle Z \rangle = \langle X \rangle = 0$: formula (3) gives $\Delta Z = \Delta X = 1$, and the inequality is satisfied as an equality. The uncertainties in (5) are properties of the state, and they appear when the two observables are measured on distinct copies; the disturbance that a measurement causes to the next one, examined in the previous lesson, is a different phenomenon, even though it has the same origin in the failure of the operators to commute.

## The classical counterpart {#classico}

The estimate of a mean by means of random samples is a classical procedure, known as the **Monte Carlo method** since Nicholas Metropolis and Stanislaw Ulam described it in 1949, on the basis of the work done with von Neumann at Los Alamos. The error follows the same law $1/\sqrt{N}$, and a quantum computer employed only as a generator of samples offers no benefit in this respect, except that of giving access to distributions that a classical machine would produce at a prohibitive cost.

The behaviour of the error can nevertheless be improved by a quantum procedure. If the circuit that prepares the state can also be run in reverse, the technique of amplitude amplification, presented in module 6, makes it possible to estimate an expectation value with an error proportional to $1/N$, where $N$ is the number of runs of the circuit. The advantage is quadratic, like that of Grover’s algorithm, and has the same origin.

## Exercise: A given expected value {#mezzo}

Prepare a state for which $\langle Z \rangle = 1/2$.

```inizio
qubit q;
bit c;
// The preparation of the state.

c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
// The probability of 0 must be (1 + 1/2)/2 = 3/4, and therefore the cosine of half the angle √3/2.
ry(pi/3) q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
ry(pi/6) q;
c = measure q;
```
```suggerimento
On the Bloch sphere $\langle Z \rangle$ is the height of the point, equal to the cosine of the angle measured from the upper pole.
```
