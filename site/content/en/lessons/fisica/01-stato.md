---
titolo: The state and the law
obiettivo: Define the state of a classical system and distinguish the determinism of a theory from the possibility of prediction.
simbolo: moto
fonti: I. Newton, Philosophiae Naturalis Principia Mathematica, 1687 | J.-L. Lagrange, Méchanique analitique, 1788 | P.-S. Laplace, Essai philosophique sur les probabilités, 1814 | W. R. Hamilton, On a General Method in Dynamics, 1834 | H. Poincaré, Science et méthode, 1908 | K. R. Popper, The Open Universe, 1982 | J. Earman, A Primer on Determinism, 1986 | J. D. Norton, Causation as Folk Science, 2003 | C. Hoefer, Causal Determinism, Stanford Encyclopedia of Philosophy
---
Quantum mechanics is usually presented by contrast with classical mechanics, whose certainty, causality and objective description it is said to have abandoned. A judgement of this kind presupposes that it is clear what classical physics asserted, and the presupposition needs examination: many of the theses attributed to it were formulated by philosophers, others were refuted by nineteenth-century physicists, and others still do not follow from its equations. The first three lessons of this part therefore examine the theory from which the passage began. The present one concerns the concept of state, which quantum mechanics kept while changing its content, and the relation between the state, the law and the prediction.

## From forces to the state {#leggi}

Isaac Newton’s *Principia*, published in 1687, explain the fall of bodies and the motion of the planets with the same laws. The second of them, in the form that it was given in the following century, links the force $F$ acting on a body of mass $m$ to the change of its velocity:

$$m\,\frac{d^2 q}{dt^2} = F(q),$$

where $q$ is the position. With (1) the question that the theory of motion must answer changes: uniform motion, which Aristotelian physics attributed to the continued action of a cause, requires no explanation, and the cause intervenes only when the velocity changes. The equation accordingly determines the second derivative of the position, and to obtain the motion one must assign two initial data, the position and the velocity at one instant.

The pair of data constitutes the **state** of the system, a term denoting the set of the pieces of information which, known at one instant, make any knowledge of the past superfluous for determining the future. The position alone is insufficient, since a pendulum that crosses the vertical towards the right and one that crosses it towards the left occupy the same point and have different motions. The acceleration, on the other hand, would be superfluous, because (1) derives it from the position. What constitutes the state is therefore established by the law, and a theory with different laws may require a different state.

Between the eighteenth and the nineteenth century mechanics took a form independent of the coordinates and of the very notion of force. In 1788 Joseph-Louis Lagrange reduced it to an analytical procedure, and took pride in having eliminated its figures; William Rowan Hamilton, in two memoirs of 1834 and 1835, expressed it through a single function $H(q, p)$, which in the most common cases is the energy written in terms of the position and of the **momentum** $p$, the product of mass and velocity:

$$\frac{dq}{dt} = \frac{\partial H}{\partial p}, \quad \frac{dp}{dt} = -\frac{\partial H}{\partial q}.$$

The two equations are of first order, and assign to each pair $(q, p)$ the instantaneous change of the pair itself. Hamilton arrived at them by developing an analogy between the trajectory of a body and the path of a ray of light, which the next lesson will clarify and which Erwin Schrödinger would take up again in 1926. From the function $H$ derives the Hamiltonian operator, which takes its place in the quantum theory and on which the evolution of every qubit described in this book depends.

## Phase space {#fasi}

A system with one coordinate has a state of two numbers, which can be represented by a point of a plane. The set of all the states is the **phase space**, and for $N$ particles free to move in three dimensions it has $6N$ dimensions. The evolution appears as the motion of a single point, and (2) assigns a velocity to every position, like the current of a fluid.

```figura nome=pendolo
The phase space of a pendulum without friction. The trajectories are the lines of constant energy, computed for four values.
```

From the representation two properties of the motion are obtained. In the first place only one trajectory passes through each point, since, if two were to meet, the same state would have two futures. In the second place, by a theorem that Joseph Liouville proved in 1838 in a more general mathematical context, the motion preserves the measure of sets of states. A region of phase space, carried along by the motion, may be deformed at will, while its volume remains constant. Distinct states thus remain distinct, and no information about the initial state is erased by the law. Real machines lose energy through friction and seem to contradict the statement; the contradiction disappears when the molecules that receive the lost energy are included in the description.

The classical state has a further character, which appears obvious until one meets its denial. Every quantity of the system, the energy as well as the angular momentum, is a function of $q$ and $p$, and has a definite value at each point of phase space. To know the state is therefore equivalent to knowing the value of all the quantities, and measurement ascertains a value that already existed before it. This property, which classical physics did not state because no one doubted it, will be examined in the lesson devoted to reality.

## Determinism {#determinismo}

In 1814 Pierre-Simon Laplace opened his essay on probabilities by describing an intelligence that knew, at one instant, all the forces of nature and the position of all the beings that compose it. If it were vast enough to submit the data to analysis, it would embrace in a single formula the movements of the largest bodies and those of the lightest atom, and the future would be present to it as much as the past. The passage is usually cited as a programmatic statement of classical physics, but it stands at the beginning of a treatise on probability, and serves to show that the latter expresses the limits of our knowledge, very far from that of the hypothetical intelligence.

It is useful to separate three claims that the passage brings together.

| Claim | Object | What it requires |
|---|---|---|
| **determinism** | the law | that every state have a single future |
| **predictability** | knowledge | that the state can be measured, and the future computed |
| **causality** | explanation | that every event have a cause that precedes it |

Determinism is a mathematical property of the equations, the existence and uniqueness of the solution, and can be ascertained without reference to any observer. Predictability depends instead on the precision of the instruments and on computing power. Karl Popper, in a work published in 1982, defined determinism by means of predictability with a prescribed degree of precision, and later criticism has objected that he merged two concepts whose independence is shown by the following example.

## Determinism and predictability {#previsione}

Consider a system whose state is a number $x$ between 0 and 1, and whose law, applied at regular intervals, doubles the number and subtracts its whole part. The state 0.3 becomes 0.6, then 0.2, then 0.4. The law is deterministic in the strictest sense, and each step can be computed in one’s head. Written in base two, the state is a sequence of digits, and the doubling moves its point one place to the right, eliminating the first of them.

```figura nome=previsione
The window shows ten binary digits of two states. The equal digits are in blue, the different ones in amber.
```

If the initial state is known to ten digits, after ten steps none of them is known any longer. Two states separated by a distance $\delta$ lie after $n$ steps at a distance $2^n \delta$, as long as this remains small, and the number of steps for which a forecast keeps its error below a threshold $\Delta$ is

$$n = \log_2 \frac{\Delta}{\delta}.$$

The logarithmic dependence severely limits Laplace’s programme, given that making the initial measurement a thousand times more precise adds only ten steps to the prediction. A system with this property is called **chaotic**.

Henri Poincaré met the phenomenon while studying the motion of three bodies subject to gravitation. The memoir with which in 1889 he won the prize established by King Oscar II of Sweden contained an error, discovered during printing; in correcting it he recognised that the trajectories can be so complex that he gave up drawing them. In a book of 1908 he drew the general consequence, observing that a minimal cause that has escaped our attention can produce a considerable effect, which is then attributed to chance. The randomness of a die or of the weather is thus compatible with laws that contain no random element, and its origin lies in the combination of an unstable law with finite knowledge.

The pendulum, which without friction or external forces is the most regular of systems, becomes chaotic when a periodic force pushes it with sufficient intensity. The experiment compares two of them that start from almost the same angle.

```esperimento nome=pendoli
```

## Where determinism fails {#cupola}

The uniqueness of the future is a theorem that requires hypotheses, and Newton’s laws alone do not guarantee them. The simplest case was described by the philosopher John Norton in 2003. A point mass is placed, at rest, on the summit of a frictionless dome whose shape is chosen so that, at a distance $r$ from the top measured along the surface, the acceleration is $\sqrt{r}$, in suitable units. The equation of motion

$$\frac{d^2 r}{dt^2} = \sqrt{r}$$

admits the solution $r = 0$, in which the point remains at rest forever. It also admits, for every instant $T$ chosen at will, the solution in which the point stays still until $T$ and then moves according to

$$r = \frac{(t - T)^4}{144}.$$

The verification takes a differentiation: the second derivative of (5) is $(t-T)^2/12$, equal to the square root of $(t-T)^4/144$. The same initial state therefore has infinitely many futures, and the theory does not even assign them a probability. The mathematical cause lies in the infinite curvature of the dome at the top, which violates the hypothesis of the uniqueness theorem. One may reply that such surfaces do not exist, or that classical mechanics must be defined so as to exclude them; in both cases determinism turns out to be a requirement added to the laws, and loses the character of a necessary consequence. Other examples, such as the simultaneous collisions of three bodies and particles that reach infinite distances in a finite time, lead to the same conclusion.

It is customary to set a deterministic and predictable classical physics against a quantum physics lacking both characters. From the preceding results it follows that predictability was already limited in the former, and that determinism was a general property of it, though subject to exceptions. As for the latter, the Schrödinger equation determines the future state uniquely, and the problem of indeterminism will concern the relation between the state and the outcomes of measurements.

## The classical counterpart {#classico}

The Turing machine, described in module 0, has a state in the sense defined in this lesson. Its **configuration**, which comprises the internal state, the content of the tape and the position of the head, makes knowledge of the previous steps superfluous, and the table of rules plays the part of the law. The set of configurations is the counterpart of phase space, with the difference that its elements form a discrete set. The machine is deterministic when every configuration is followed by a single configuration, and the definition coincides with the one used for the equations.

The two laws differ with regard to reversibility, since Hamilton’s preserves the distinction between states, while an arbitrary Turing machine can lead different configurations to the same one, for example when it erases a symbol. Hamiltonian motion thus corresponds only to *reversible* machines, studied by Rolf Landauer and Charles Bennett, and the same condition holds for quantum circuits. With regard to prediction, by contrast, the situation is similar. In 1936 Alan Turing proved that no procedure can establish, for every machine and every input, whether the computation will come to an end, so that for some questions about the future of the machine, although it is fixed by the table, a general method of answering is lacking. The limit is different from that of chaos, in that it holds even when the initial state is known exactly, but in both cases a determined future proves inaccessible to knowledge.

## Question: Laplace’s intelligence {#laplace}

Say whether quantum mechanics refutes Laplace’s thesis, keeping apart the three meanings discussed in the lesson.

```risposta
The thesis contains a claim about the laws, a claim about knowledge and one about the nature of probability. The second was hypothetical already for Laplace, who attributed complete prediction to an intelligence beyond human reach, and the theory of chaos has shown how far the hypothesis is from real possibilities even in the presence of classical laws.

For the first the answer depends on the interpretation of quantum theory. In the textbook formulation the outcome of a measurement is not determined by the state, and the thesis is false. There are however interpretations, such as that of de Broglie and Bohm, in which the laws are deterministic and the probabilities again express ignorance, and others, such as Everett’s, in which the evolution is deterministic and every outcome occurs.

The third statement is the one most directly contested by quantum physics, since in most interpretations the probability of an outcome persists even for someone who knows the state completely. To assert without qualification that quantum mechanics has refuted determinism thus amounts to choosing an interpretation without declaring it.
```

## Question: What belongs to the state {#stato_completo}

A body moves in a fluid, and the force that acts on it also depends on the wake produced earlier. Discuss whether the position and the velocity of the body constitute its state.

```risposta
The position and velocity of the body are insufficient, because two bodies with the same values and with different wakes would have different motions, and it seems that the law must contain the past history.

The difficulty is resolved by enlarging the system, because the wake is a present configuration of the fluid, and if the velocity and pressure of the fluid at every point are included in the description the past again becomes superfluous. A dependence on history thus signals that the system considered is a part of a larger one.

A similar situation will arise in the quantum theory, where a qubit in contact with an environment does not have a law of evolution of its own in the form of the Schrödinger equation, which is recovered by considering the qubit and the environment together. Those who hold the quantum description to be incomplete maintain, in a similar way, that something has been omitted from the state.
```

## Question: The dome and physics {#obiezione}

A physicist objects to Norton’s example that no real dome has an infinite curvature at a point, and that the example is therefore of no interest. Assess the objection.

```risposta
The objection is correct as regards real objects, which are made of atoms and to which the notion of a geometrical surface applies only approximately. It shifts the discussion, however, from the theory to its application, and the example was addressed to the former.

The question was whether determinism follows from Newton’s laws. A single case that is compatible with them and lacks a unique future suffices to establish that it does not follow. Whoever intends to keep it must add a condition, for example that forces vary in a sufficiently regular way, and justify it with physical reasons or with a convention. The condition is reasonable, but it remains established that the determinism of classical physics depends on it as well.

The objection itself contains a further indication: to exclude the dome one appeals to the atomic structure of matter, which is described by quantum mechanics.
```
