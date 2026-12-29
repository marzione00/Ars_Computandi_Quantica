---
titolo: From the classical limit to the quantum resource
obiettivo: Assess in what sense classical physics is contained in quantum physics and how the limits of the latter became instruments.
simbolo: crescita
fonti: P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik, 1927 | G. Bachelard, La philosophie du non, 1940 | T. S. Kuhn, The Structure of Scientific Revolutions, 1962 | H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | H. R. Post, Correspondence, Invariance and Heuristics, 1971 | R. P. Feynman, Simulating Physics with Computers, 1982 | W. K. Wootters, W. H. Zurek, A Single Quantum Cannot Be Cloned, 1982 | S. Wiesner, Conjugate Coding, 1983 | D. Deutsch, Quantum Theory, the Church-Turing Principle and the Universal Quantum Computer, 1985 | W. H. Zurek, Decoherence and the Transition from Quantum to Classical, 1991 | N. P. Landsman, Between Classical and Quantum, 2007 | D. Kaiser, How the Hippies Saved Physics, 2011
---
The preceding lessons have examined which presuppositions of classical physics were abandoned in the passage to quantum physics: the continuity of energy, the orbits, simultaneous values, at least one of Bell’s hypotheses. This last lesson addresses two concluding questions. The first concerns the opposite direction, and asks how classical physics, which continues to describe the planets and machines accurately, results from a theory that contradicts its principles. The second concerns the way in which the same limitations, from the 1970s onwards, were reformulated as means for performing operations otherwise impossible, from which quantum computation originates.

## The limit {#limite}

The most quoted explanation is that classical mechanics is obtained when the constant $h$ can be regarded as zero. Since $h$ has a fixed value, the statement means that it is small compared with the quantities of the problem that have the same dimensions, such as the product of momentum and distance. For a stone of a hundred grams thrown at ten metres per second de Broglie’s wavelength is about $7 \cdot 10^{-34}$ metres, and no effect of interference can be detected.

A more precise result is due to Paul Ehrenfest, who proved in 1927 that the mean values of position and momentum satisfy

$$\frac{d\langle p \rangle}{dt} = \langle F(q) \rangle,$$

which has the appearance of Newton’s law, without coinciding with it: the latter would require $F(\langle q \rangle)$, the force at the mean point, while the right-hand side is the mean of the force. The two expressions coincide if the packet is narrow compared with the scale on which the force varies, and as long as it remains so. For a chaotic system, in which small distances grow exponentially, the approximation ceases to hold after a time that grows only with the logarithm of $1/h$. Classical instability, studied in the first lesson, thus also limits the duration for which the classical description is valid.

Even when the packet is extended one finds a correspondence, of a statistical nature.

```figura nome=limite
The distribution of the position of an oscillator at level 1, at 6 and at 40, compared with the classical one. The abscissa is measured in proportion to the amplitude of the classical motion.
```

As the figure shows, the limit does not consist in an equality reached gradually: as the level increases the oscillations of the quantum curve become denser and keep their height, while what approaches the classical curve is their average over small intervals. The mathematics of the limit is for this reason singular, and classical physics emerges from it together with a specification of what one decides not to distinguish.

## The environment {#ambiente}

The limit is not enough to explain why, although the Schrödinger equation admits, for a body of any mass, the superposition of two distant positions, nobody has ever observed one for an everyday object. In 1970 Dieter Zeh observed that a macroscopic body is never isolated, and the observation was developed by Zurek from 1981. The air and the light that strike it record its position, and the interference between the two alternatives becomes inaccessible, by the mechanism that module 1 describes for a qubit.

The characteristic time, in a model of a body subject to thermal impacts, is the damping time of the motion multiplied by $(\lambda_T / \Delta x)^2$, where $\Delta x$ is the separation and $\lambda_T$ the thermal wavelength of the body. For one gram at room temperature and a separation of one centimetre the factor is about $10^{-41}$, and even with a damping as long as the age of the universe, of the order of $10^{17}$ seconds, one obtains a time shorter than $10^{-23}$ seconds. Decoherence thus explains why the world appears classical, and indicates that classicality depends on the conditions more than on size: a well-protected macroscopic system, such as a superconducting circuit, can show superpositions. It leaves open, as has been seen, the question of the unique outcome.

## The relation between the two theories {#rivoluzione}

The relation between the two theories has fed a discussion on scientific progress. Thomas Kuhn maintained in 1962 that the great transformations replace one **paradigm**, the set of concepts, methods and examples shared by a community, with another, and that the two are **incommensurable**, without a common measure. According to Kuhn Newton’s mechanics is not properly deduced from relativistic mechanics, because the terms that appear in the approximate formula, such as mass and time, keep the new meaning. A similar argument holds for the present case, because the position appearing in (1) is an average of outcomes, and Ehrenfest’s theorem proves that the averages approximately follow a certain equation; that there exists a body having that position is a further statement.

Other authors have emphasised the elements of continuity, and in particular Heinz Post, who in 1971 formulated a generalised correspondence principle: a new theory must explain the success of the preceding one, reducing to it in the domain in which the latter was confirmed. The expression takes up Bohr’s, to which he had given the narrower meaning set out in the fifth lesson. In the history examined the agreement with classical physics was nevertheless a constant check, and Hamilton’s algebraic structure passed almost unchanged into Dirac’s theory. Gaston Bachelard had proposed in 1940 an intermediate description, under the title of philosophy of no. The negation that characterises the new science does not reject the previous one; it shows its conditional validity, as a non-Euclidean geometry contains Euclid’s as a particular case. The **rupture** concerns the concepts held to be evident, and the continuity the relations.

From the comparison with the facts one may infer that the two positions describe different levels.

| What | In the passage |
|---|---|
| form of Hamilton’s equations | preserved, with products that depend on the order |
| conservation laws | preserved, also in single events |
| predictions in the classical domain | preserved, within computable errors |
| state as the list of the values of every quantity | abandoned |
| probability as ignorance of a value | maintained only in some interpretations |
| composition of systems by juxtaposition | replaced by the tensor product |

Whoever considers the first rows will speak of continuity, and whoever considers the others of revolution. The most important for computation is the last, whose relevance was recognised fifty years late.

## The use of quantum limits {#risorsa}

In the decades after the war the study of foundations was considered marginal, and those who devoted themselves to it met with career difficulties, so that the revival of interest came about by indirect routes. At the end of the nineteen-sixties Stephen Wiesner, then a student in New York, asked himself what could be done with a state that cannot be read without disturbing it, and conceived banknotes impossible to forge; the article was rejected by a journal of information theory, and appeared only in 1983. Charles Bennett, who knew its content, developed it with Gilles Brassard into the BB84 protocol. An important result also came from an error. At the beginning of the 1980s Nick Herbert proposed to transmit signals faster than light by copying one member of an entangled pair; to explain where the reasoning went wrong, Wootters and Zurek, and independently Dennis Dieks, proved in 1982 that an unknown state cannot be copied. GianCarlo Ghirardi had already set out the argument in the report in which, as a referee, he advised against publishing the proposal.

In each of these cases, listed in the table, a property regarded as a limit has found a use.

| Property | Formulation as a limit | Use |
|---|---|---|
| complementarity | two quantities cannot be known | secret keys, 1984 |
| impossibility of copying | an unknown state is not duplicated | quantum money and signatures |
| violation of Bell | no local pre-established values exist | certified randomness |
| entanglement | the parts have no state of their own | teleportation, 1993 |
| $2^n$ amplitudes | classical simulation is intractable | quantum computing |

Simulation, which occupies the last row, was discussed by Richard Feynman in May 1981, in a talk given at a conference at the Massachusetts Institute of Technology. A classical computer that imitates $n$ quantum particles must update an exponential number of amplitudes, and if the probabilities are simulated by drawing local values Bell’s theorem guarantees that the accounts do not balance. Feynman drew a proposal from the difficulty: to use a quantum system as a computer. In 1985 David Deutsch defined the universal quantum computer, and accompanied it with a thesis, according to which every finite physical system can be simulated perfectly by a universal machine that operates by finite means. The thesis of Church and Turing, stated as a claim about the procedures of a human being, was turned into a physical principle, whose truth depends on the laws of nature.

```figura nome=passaggio
The eight steps trace the developments discussed in the lesson, from Newton’s Principia in 1687 to Deutsch’s model of quantum computation in 1985. The steps are equally spaced, so the dates give the time elapsed between successive results.
```

## The classical counterpart {#classico}

Computer science had made use of a limit in this way before physics. Modern cryptography rests on the hardness of certain problems, and the inability of the known algorithms to factorise quickly becomes in 1977 the guarantee of a cipher; in the theory of complexity an impossibility that is proved, or held to be such with good reason, is therefore usable information. Shor’s algorithm showed that the guarantee of RSA was relative to classical physics, and module 8 sets out which limits have replaced it.

Turing defined computation by analysing what a person can do with pencil and paper, and implicitly supposed that the symbols are distinct, stable and copyable, that is, endowed with the properties of the classical state examined in the first lesson. When these are replaced by those of the quantum state, the set of the computable functions remains unchanged, because every quantum circuit can be simulated given sufficient time, while for some problems, and as far as is known, the cost changes. The efficiency of a computation, unlike computability, therefore depends on the physical theory that describes the machine.

The consequences of this fact are the subject of modules 1 to 8, for which the two parts that follow, Algebra and Mechanics, provide the instruments; module 1 starts again from the interference of a single particle, and builds on it the notion of qubit.

## Question: The meaning of “reduces to” {#riduzione}

Affirm or deny, giving reasons for the answer, that classical mechanics is a particular case of quantum mechanics.

```risposta
The statement is true for a part of the predictions. For bodies of large mass, in interaction with the environment and observed with ordinary instruments, quantum theory provides the same numbers as the classical one, and indicates the error that is made by using the latter.

As a general statement, however, it is inaccurate, because a particular case is obtained by assigning values to the parameters of a theory, and no value of $h$ other than zero eliminates superposition. Classical physics is obtained by adding hypotheses on the initial conditions, on the environment and on the degree of detail, and for unique outcomes an interpretation is also necessary.

Bohr would add that quantum theory presupposes the classical one in order to describe instruments. The relation between the two theories would then be one of mutual dependence, and the elimination of this circularity is one of the declared aims of research on decoherence.
```

## Question: Two readings of history {#letture}

Choose an episode of this part and show how Kuhn and Lakatos would describe it.

```risposta
Consider the period from 1922 to 1925. Kuhn would recognise in it a crisis: anomalies accumulate, the rules of Bohr’s atom are applied in different ways in different laboratories, the protagonists express dismay, and the community becomes ready to change the foundations. The adoption of the new mechanics would also depend on factors extraneous to logic, such as the age of the innovators and philosophical convictions.

Lakatos would describe a research programme that had become degenerating, incapable of new predictions, replaced by another that explained the successes of the previous one and added others. The change would be rational, and could be reconstructed as such even if the participants had a confused perception of it.

The documents support a part of both descriptions. The dismay of Pauli and of Born is attested by letters, and the correspondence principle shows a continuity of method that the image of a complete break does not capture.
```

## Question: Limit or resource {#limite_risorsa}

Choose a property of the table and discuss whether its transformation into a resource has changed what is understood of it.

```risposta
An example is entanglement, which in 1935 Schrödinger regarded as the characteristic trait of the theory and presented as a difficulty, since the maximal knowledge of the whole does not include that of the parts, and which for fifty years remained a qualitative property, present or absent.

Its use in teleportation and in superdense coding made it necessary to measure its quantity, to establish how many perfect pairs can be extracted from imperfect pairs, to distinguish the operations that create it from those that consume it. From this came concepts absent from the earlier discussion, such as entropy of entanglement, and the discovery that some circuits with maximal entanglement are easily simulated.

The transformation has therefore increased the knowledge of entanglement, without however establishing what it is. A resource can be defined precisely through the operations that it allows, and this definition is compatible with all the interpretations of the previous lesson.
```
