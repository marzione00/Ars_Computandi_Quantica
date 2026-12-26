---
titolo: Probability as ignorance
obiettivo: Understand how classical physics introduced probability and what difficulties arose from it.
simbolo: gas
fonti: J. C. Maxwell, Illustrations of the Dynamical Theory of Gases, 1860 | L. Boltzmann, Weitere Studien über das Wärmegleichgewicht unter Gasmolekülen, 1872 | J. Loschmidt, Über den Zustand des Wärmegleichgewichtes eines Systems von Körpern, 1876 | L. Boltzmann, Über die Beziehung zwischen dem zweiten Hauptsatze der mechanischen Wärmetheorie und der Wahrscheinlichkeitsrechnung, 1877 | E. Zermelo, Ueber einen Satz der Dynamik und die mechanische Wärmetheorie, 1896 | J. W. Gibbs, Elementary Principles in Statistical Mechanics, 1902 | P. and T. Ehrenfest, Über zwei bekannte Einwände gegen das Boltzmannsche H-Theorem, 1907 | L. Szilard, Über die Entropieverminderung in einem thermodynamischen System bei Eingriffen intelligenter Wesen, 1929 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | C. H. Bennett, The Thermodynamics of Computation, 1982 | J. Uffink, Boltzmann’s Work in Statistical Physics, Stanford Encyclopedia of Philosophy
---
Classical physics made use of probability long before quanta. From the middle of the nineteenth century it became indispensable for describing systems composed of a large number of particles, and its interpretation gave rise to controversies that anticipate, on some points, those of quantum theory. The prevailing interpretation was Laplace’s: every molecule has a definite position and velocity, and probability measures what we do not know of them. The lesson sets out the programme that resulted, the objections that it met and the link with information that arose from one of them.

## From the mean to the distribution {#distribuzione}

The kinetic theory interprets the pressure of a gas as an effect of the impacts of its molecules, and the temperature as a measure of their mean energy of motion. Rudolf Clausius developed its quantitative form from 1857, attributing a typical velocity to the molecules. Maxwell understood in 1860 that collisions necessarily produce different velocities, and that the object of the theory had to be the **distribution**, that is, the fraction of molecules with each value. The change was profound. The physical law ceased to concern a body and concerned a population, according to a way of reasoning that historians have compared to the statistical studies of society, which Maxwell knew.

An elementary example shows why the large number makes the theory practicable. The molecules of a gas, without interaction, are in the left half or in the right half of a container with equal probability. The number of arrangements with $k$ molecules on the left, out of a total of $n$, is

$$W = \frac{n!}{k!\,(n-k)!}.$$

```figura nome=meta
The probability of each partition, computed for 10 and for 100 molecules. Each column collects the values nearest to the percentage indicated.
```

A complete description of the positions is a **microstate**; the number $k$ alone, which is what can be observed from outside, identifies a **macrostate**, realised by $W$ microstates. The deviations from one half are of the order of $\sqrt{n}$, and in proportion to the total they become imperceptible when $n$ is of the order of $10^{23}$. The laws of thermodynamics, which appeared exact, are from this point of view statistical regularities of very high precision.

## Boltzmann’s theorem and two objections {#obiezioni}

The second law of thermodynamics establishes that the entropy of an isolated system does not decrease. Ludwig Boltzmann sought to deduce it from mechanics, and in 1872 he proved that a quantity $H$, computed from the distribution of the velocities, can only decrease as an effect of collisions, until it reaches its minimum at Maxwell’s distribution. The irreversibility of thermal phenomena seemed to have been traced back to the motion of atoms.

Josef Loschmidt, a colleague and friend of Boltzmann, raised in 1876 a difficulty of principle. The laws of mechanics are symmetric under the reversal of time: if at one instant all the velocities were reversed, the gas would retrace its own history backwards, and $H$ would increase. For every evolution that reduces it there is therefore one, equally admissible, that increases it, and a theorem deduced from mechanics alone cannot distinguish them. In 1896 Ernst Zermelo added a second objection, based on a theorem of Poincaré: a mechanical system enclosed in a finite volume returns, after a sufficient time, as close as desired to its starting state, and no quantity can therefore decrease indefinitely.

Boltzmann replied to Loschmidt in 1877 by changing the meaning of the theorem. The entropy of a macrostate is proportional to the logarithm of the number of microstates that realise it,

$$S = k \ln W,$$

in the form that Planck would write in 1900 and that was carved on the tomb of Boltzmann, who never expressed it in these terms. The passage from an ordered state to a disordered one is then the passage from a macrostate with few microstates to one that comprises an immensely larger number of them. The opposite evolution is possible, and so improbable that it is never observed.

```figura nome=urna
The urn model, proposed in 1907 by Paul and Tatiana Ehrenfest. The draws are generated by a fixed sequence, and the red path repeats the same moves in reverse order.
```

The Ehrenfests’ model reproduces the situation with elementary means. The rule treats the two directions of time in the same way, the return to the initial state is certain in principle, with forty balls it occurs on average once every $2^{40}$ draws, about a million million, and yet whoever observes the system sees an approach to equilibrium.

The reply shifts the difficulty without eliminating it. Statistical reasoning, applied to the past, leads to the conclusion that yesterday too the entropy was in all probability greater than today, in conflict with what we remember. To obtain the observed asymmetry one must add a hypothesis on the initial conditions, namely that the universe was in the past in a state of very low entropy. The hypothesis is reasonable and independent of the laws of motion, as Boltzmann recognised in 1895 when he admitted that the equations of mechanics alone do not suffice to prove the decrease of $H$. What justifies it is still under discussion.

## The ensemble and ignorance {#ignoranza}

Josiah Willard Gibbs gave the discipline the name of statistical mechanics, which appears in the title of a communication of his of 1884, and in 1902 a general formulation. Instead of following one system, he considered an imaginary set of copies, distributed in phase space with a density $\rho(q, p)$ that depends on how much is known of the system. Probability is thus separated from dynamics: every copy evolves according to Hamilton’s equations, and $\rho$ is carried by the motion like an incompressible fluid. The entropy is a functional of the density,

$$S = -k \int \rho \ln \rho \; dq\,dp,$$

which has the same form as the one that Shannon would introduce in 1948 for messages.

The approach makes an ambiguity evident. If the density expresses the knowledge of an observer, the entropy varies from one person to another, and it seems strange that the work a machine can perform should depend on it. If it expresses a property of the system, one must say which, since the system occupies a single point of phase space. The two readings are called **epistemic** and **objective**, and classical physics could leave the choice in suspense because no prediction depended on it. Note however what they have in common: behind the distribution there is always a microstate, of which the distribution represents a partial knowledge. The question whether the quantum state too is a distribution of this kind, with a hidden microstate behind it, is the question of incompleteness raised by Einstein, and will be discussed in the eighth lesson.

There is finally a point on which the theory came into conflict with experience. The theorem of **equipartition** assigns to every oscillator, in equilibrium at temperature $T$, the mean energy $kT$. The specific heats of gases were lower than predicted, as if a part of the internal motions of the molecules did not receive its share, and Maxwell recognised in this the greatest difficulty of the theory. Applied to the radiation of a cavity, which has infinitely many modes, the same theorem predicts an infinite energy. The next lesson will show how the first quantum came from this domain.

## The demon and information {#diavoletto}

In a letter of 1867, and then in a book of 1871, Maxwell imagined a being able to observe the single molecules, placed beside a door between two containers at the same temperature. By opening it only to the fast molecules in one direction and to the slow ones in the other, it would heat one container and cool the second without performing work, in conflict with the second law. Maxwell intended to show that the law has a statistical validity, and that it depends on our inability to act on single molecules.

The modern form of the problem is due to Leo Szilard, who in 1929 reduced the gas to a single molecule. A partition confines it to one of the two halves of the container; whoever knows which half contains it can let it expand against a piston, and obtain from it a work

$$L = kT \ln 2.$$

One bit of information is thus converted into a definite quantity of energy. To save the second law the cycle must cost at least as much somewhere. Szilard, and later Léon Brillouin, attributed the cost to the acquisition of the datum, that is, to the measurement. Rolf Landauer showed in 1961 that an inevitable cost belongs to erasure, and Charles Bennett completed the argument in 1982: the measurement can be carried out reversibly, and the demon pays when it has to free its memory in order to begin again. Landauer’s principle, set out in module 0, thus solves a problem posed a century earlier by the theory of gases.

The story has a precise epistemological interest. A difficulty that arose within physics was overcome by treating the observer as a physical system, endowed with a memory that occupies states and must be erased. The theory of quantum measurement will face a difficulty of a different nature with a similar move, by including the apparatus in the description; in that case, as will be seen, the move will not suffice to make the problem disappear.

## The classical counterpart {#classico}

Theoretical computer science uses probability in the two meanings discussed. In the average-case analysis of an algorithm the inputs are distributed according to a law that expresses our ignorance, and the result holds only if the hypothesis on the inputs is appropriate. A probabilistic algorithm, of the class **BPP** defined in module 0, introduces chance deliberately instead, and provides a guarantee for every input, whatever it may be. Most scholars conjecture that BPP coincides with P, that is, that chance can be replaced by sequences computed deterministically without substantial loss of efficiency. If the conjecture were true, classical randomness would be a convenience, in agreement with Laplace’s idea.

The randomness of quantum outcomes has a different status, which can be stated in operational terms. A classical generator produces a sequence that whoever knows its internal state can predict, and its unpredictability is relative to the ignorance of an adversary. When two devices violate Bell’s inequality, the violation certifies that the outcomes were not fixed in advance by any accessible variable, under the hypotheses that will be discussed, and certifies it even to those who do not trust the manufacturer. Classical ignorance can in principle be filled, while for quantum probability this possibility is precisely what the theorems of the second half of the twentieth century have subjected to constraints.

## Question: Whose entropy? {#entropia_di_chi}

A gas is composed of two varieties of molecules that no available instrument distinguishes. One physicist is unaware of their existence, a second has just built an instrument that separates them. Say whether the entropy of mixing of the two varieties exists.

```risposta
For the first physicist the mixing of the two varieties produces no observable effect, and the entropy that he attributes to the gas does not change. The second can build a machine that obtains work from the mixing, and to describe its operation he must include a change of entropy. Both make correct predictions about the experiments that they are able to carry out.

Entropy is thus relative to the set of quantities that one decides to control. The conclusion is weaker than the one according to which it would be subjective: once the quantities are fixed, the value is the same for everyone, and the work that can be obtained is a fact independent of opinions.

The example goes back to Gibbs, and Edwin Jaynes made of it an argument in favour of the epistemic reading. A supporter of the objective reading replies that it shows the dependence of entropy on the available interactions, and that these are physical properties of the instruments.
```

## Question: The direction of time {#tempo}

A film shows a drop of ink that forms spontaneously in a glass of coloured water. Explain in what sense the film represents a possible process and why anyone recognises it as projected backwards.

```risposta
The process respects the laws of motion: it is the reversed succession of a real process, and the reversal of the velocities turns solutions into solutions. No fundamental law forbids it.

It is recognised as reversed because it would require an initial arrangement of the molecules of unattainable precision. Among the microstates compatible with uniformly coloured water, those that lead to the formation of a drop are so small a fraction that the wait would exceed the age of the universe.

The explanation contains a hypothesis that should be declared. It is supposed that initial states are typical, and that this holds for initial states and does not hold for final ones. The asymmetry between past and future is thus introduced by this choice, and its justification concerns the history of the universe.
```

## Question: Two kinds of mixture {#mescolanza}

A covered coin shows heads or tails with probability 1/2. A qubit is in the state $\ket{+}$. Indicate which experiment distinguishes the second situation from the first, and what follows from it about the interpretation of probability.

```risposta
A measurement in the computational basis gives equiprobable outcomes in both cases. By applying an H gate to the qubit before the measurement one always obtains 0, because the contributions of the two terms interfere. No operation on the covered coin that is independent of its face can produce a certain outcome.

If the qubit had possessed a value, 0 or 1, that was merely unknown, the H gate would have acted on $\ket{0}$ or on $\ket{1}$, and in both cases the subsequent outcome would have been random. The simplest hypothesis of ignorance is therefore refuted by a single program of two instructions.

The result does not exclude every interpretation in terms of ignorance. The state $\ket{+}$ could represent an incomplete knowledge of variables other than the value 0 or 1, as happens in the theory of de Broglie and Bohm, where the unknown variable is the position. The conditions that hypotheses of this kind must satisfy are the subject of the lesson on reality.
```
