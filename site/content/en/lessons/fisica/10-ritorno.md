---
titolo: From the classical limit to the quantum resource
obiettivo: Assess in what sense classical physics is contained in quantum physics and how the limits of the latter became instruments.
simbolo: crescita
fonti: P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik, 1927 | G. Bachelard, La philosophie du non, 1940 | T. S. Kuhn, The Structure of Scientific Revolutions, 1962 | H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | H. R. Post, Correspondence, Invariance and Heuristics, 1971 | R. P. Feynman, Simulating Physics with Computers, 1982 | W. K. Wootters, W. H. Zurek, A Single Quantum Cannot Be Cloned, 1982 | S. Wiesner, Conjugate Coding, 1983 | D. Deutsch, Quantum Theory, the Church-Turing Principle and the Universal Quantum Computer, 1985 | W. H. Zurek, Decoherence and the Transition from Quantum to Classical, 1991 | N. P. Landsman, Between Classical and Quantum, 2007 | D. Kaiser, How the Hippies Saved Physics, 2011
---
The previous lessons have followed the passage from classical to quantum physics as a succession of renunciations: of the continuity of energy, of orbits, of simultaneous values, of at least one of Bell’s hypotheses. The path concludes with two questions. The first concerns the opposite direction, and asks how classical physics, which continues to describe planets and machines exactly, results from a theory that contradicts its principles. The second concerns the way in which the same renunciations, from the nineteen-seventies on, were reformulated as means of performing operations that are otherwise impossible. From the second quantum computing originates.

## The limit {#limite}

The most quoted explanation is that classical mechanics is obtained when the constant $h$ can be regarded as zero. Since $h$ has a fixed value, the statement means that it is small compared with the quantities of the problem that have the same dimensions, such as the product of momentum and distance. For a stone of a hundred grams thrown at ten metres per second de Broglie’s wavelength is about $7 \cdot 10^{-34}$ metres, and no effect of interference can be detected.

Paul Ehrenfest gave a more precise result in 1927. The mean values of position and momentum satisfy

$$\frac{d\langle p \rangle}{dt} = \langle F(q) \rangle,$$

which has the appearance of Newton’s law. The resemblance hides a condition: Newton’s law would require $F(\langle q \rangle)$, the force at the mean point, while the right-hand side is the mean of the force. The two expressions coincide if the packet is narrow compared with the scale on which the force varies, and as long as it remains so. For a chaotic system, in which small distances grow exponentially, the approximation ceases to hold after a time that grows only with the logarithm of $1/h$. Two threads of the first lesson meet here: classical instability shortens the validity of the classical description.

Even when the packet is extended one finds a correspondence, of a statistical nature.

```figura nome=limite
The distribution of the position of an oscillator at level 1, at 6 and at 40, compared with the classical one. The abscissa is measured in proportion to the amplitude of the classical motion.
```

The figure shows that the limit is not an equality reached gradually. As the level grows the oscillations of the quantum curve become denser and keep their height; what approaches the classical curve is their mean over small intervals. The mathematics of the limit is for this reason singular, and classical physics emerges from it together with a specification of what one decides not to distinguish.

## The environment {#ambiente}

The limit does not account for an elementary fact. Schrödinger’s equation admits, for a body of any mass, the superposition of two distant positions, and no one has ever observed one for an everyday object. In 1970 Dieter Zeh observed that a macroscopic body is never isolated, and the observation was developed by Zurek from 1981. The air and the light that strike it record its position, and the interference between the two alternatives becomes inaccessible, by the mechanism that module 1 describes for a qubit.

The characteristic time, in a model of a body subject to thermal impacts, is the damping time of the motion multiplied by $(\lambda_T / \Delta x)^2$, where $\Delta x$ is the separation and $\lambda_T$ the thermal wavelength of the body. For one gram at room temperature and a separation of one centimetre the factor is about $10^{-41}$, and even with a damping as long as the age of the universe, of the order of $10^{17}$ seconds, one obtains a time shorter than $10^{-23}$ seconds. Decoherence thus explains why the world appears classical, and indicates that classicality depends on the conditions more than on size: a well-protected macroscopic system, such as a superconducting circuit, can show superpositions. It leaves open, as has been seen, the question of the unique outcome.

## Revolution or continuity {#rivoluzione}

The relation between the two theories has fed a discussion on scientific progress. Thomas Kuhn maintained in 1962 that the great transformations replace one **paradigm**, the set of concepts, methods and examples shared by a community, with another, and that the two are **incommensurable**, without a common measure. According to Kuhn Newton’s mechanics is not properly deduced from relativistic mechanics, because the terms that appear in the approximate formula, such as mass and time, keep the new meaning. The argument applies to the present case. The position that appears in (1) is a mean of outcomes, and Ehrenfest’s theorem proves that the means approximately follow a certain equation; that there exists a body which possesses that position is a further statement.

Other authors have insisted on what persists. Heinz Post formulated in 1971 a generalised correspondence principle: a new theory must explain the success of the previous one, by reducing to it in the domain in which the latter was confirmed. The expression takes up Bohr’s, to which he had given the narrower meaning set out in the fifth lesson. In the history examined the agreement with classical physics was nevertheless a constant check, and Hamilton’s algebraic structure passed almost unchanged into Dirac’s theory. Gaston Bachelard had proposed in 1940 an intermediate description, under the title of philosophy of no. The negation that characterises the new science does not reject the previous one; it shows its conditional validity, as a non-Euclidean geometry contains Euclid’s as a particular case. The **rupture** concerns the concepts held to be evident, and the continuity the relations.

The comparison with the facts suggests that the two positions describe different levels.

| What | In the passage |
|---|---|
| form of Hamilton’s equations | preserved, with products that depend on the order |
| conservation laws | preserved, also in single events |
| predictions in the classical domain | preserved, within computable errors |
| state as the list of the values of every quantity | abandoned |
| probability as ignorance of a value | maintained only in some interpretations |
| composition of systems by juxtaposition | replaced by the tensor product |

Whoever considers the first rows will speak of continuity, and whoever considers the others of revolution. The last is the one that has the greatest consequences for computation, and was recognised as such with fifty years of delay.

## From paradox to resource {#risorsa}

In the decades after the war the study of foundations was regarded as marginal, and those who devoted themselves to it met difficulties in their careers. The change came about by indirect ways. At the end of the nineteen-sixties Stephen Wiesner, then a student in New York, asked himself what could be done with a state that cannot be read without disturbing it, and conceived banknotes impossible to forge; the article was rejected by a journal of information theory, and appeared only in 1983. Charles Bennett, who knew its content, developed it with Gilles Brassard into the BB84 protocol. An error had equally fruitful consequences. At the beginning of the nineteen-eighties Nick Herbert proposed to transmit signals faster than light by copying one member of an entangled pair; to explain where the reasoning went wrong, Wootters and Zurek, and independently Dennis Dieks, proved in 1982 that an unknown state cannot be copied. GianCarlo Ghirardi had already set out the argument in the report in which, as a referee, he advised against publishing the proposal.

The pattern is repeated. To every property that appeared as a limit there corresponds a use.

| Property | Formulation as a limit | Use |
|---|---|---|
| complementarity | two quantities cannot be known | secret keys, 1984 |
| impossibility of copying | an unknown state is not duplicated | quantum money and signatures |
| violation of Bell | no local pre-established values exist | certified randomness |
| entanglement | the parts have no state of their own | teleportation, 1993 |
| $2^n$ amplitudes | classical simulation is intractable | quantum computing |

The last row has a history of its own. In May 1981 Richard Feynman gave a talk on the simulation of physics at a conference at the Massachusetts Institute of Technology. A classical computer that imitates $n$ quantum particles must update an exponential number of amplitudes, and if the probabilities are simulated by drawing local values Bell’s theorem guarantees that the accounts do not balance. Feynman drew a proposal from the difficulty: to use a quantum system as a computer. In 1985 David Deutsch defined the universal quantum computer, and accompanied it with a thesis, according to which every finite physical system can be simulated perfectly by a universal machine that operates by finite means. The thesis of Church and Turing, stated as a claim about the procedures of a human being, was turned into a physical principle, whose truth depends on the laws of nature.

```figura nome=passaggio
The main stages of the history set out in this part. The height of the steps indicates only the succession.
```

## The classical counterpart {#classico}

Computer science had known conversions of the same kind before physics. Modern cryptography rests on the difficulty of certain problems: a limit of algorithms, the inability to factor quickly, became in 1977 the guarantee of a cipher. Complexity theory teaches that an impossibility that has been proved, or is held to be such with good reasons, is usable information. Shor’s algorithm showed that the guarantee of RSA was relative to classical physics, and module 8 sets out which limits have replaced it.

The path authorises a remark on the relation between the two disciplines. Turing defined computation by analysing what a person can do with paper and pencil, and implicitly supposed that symbols are distinct, stable and copyable. These are the properties of the classical state examined in the first lesson. When they are replaced by those of the quantum state, the set of computable functions remains unchanged, because every quantum circuit can be simulated given sufficient time; what changes is the cost, for some problems and as far as is known. Computability belongs to logic, and efficiency to physics.

The modules that follow develop the consequences of this fact. The first starts again from the interference of a single particle, and builds on it the notion of qubit.

## Question: The meaning of “reduces to” {#riduzione}

Affirm or deny, giving reasons for the answer, that classical mechanics is a particular case of quantum mechanics.

```risposta
The statement is true for a part of the predictions. For bodies of large mass, in interaction with the environment and observed with ordinary instruments, quantum theory provides the same numbers as the classical one, and indicates the error that is made by using the latter.

Taken literally the statement is inexact. A particular case is obtained by assigning values to the parameters of a theory, and no value of $h$ different from zero eliminates superposition. Classical physics is obtained by adding hypotheses on the initial conditions, on the environment and on the degree of detail, and for unique outcomes an interpretation is also necessary.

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
Consider entanglement. In 1935 Schrödinger held it to be the characteristic trait of the theory, and presented it as a difficulty: maximal knowledge of the whole does not comprise that of the parts. For fifty years it remained a qualitative property, present or absent.

Its use in teleportation and in superdense coding made it necessary to measure its quantity, to establish how many perfect pairs can be extracted from imperfect pairs, to distinguish the operations that create it from those that consume it. From this came concepts absent from the earlier discussion, such as entropy of entanglement, and the discovery that some circuits with maximal entanglement are easily simulated.

The transformation has thus produced knowledge, and has left intact the question of what entanglement is. A resource can be defined precisely through the operations that it allows, and this definition is compatible with all the interpretations of the previous lesson.
```
