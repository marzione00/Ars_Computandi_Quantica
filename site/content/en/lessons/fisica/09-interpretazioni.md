---
titolo: The interpretations compared
obiettivo: State the measurement problem and compare what the main interpretations keep and what they abandon.
simbolo: bivio
fonti: E. Schrödinger, Die gegenwärtige Situation in der Quantenmechanik, 1935 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | H. Everett, “Relative State” Formulation of Quantum Mechanics, 1957 | E. P. Wigner, Remarks on the Mind-Body Question, 1961 | G. C. Ghirardi, A. Rimini, T. Weber, Unified Dynamics for Microscopic and Macroscopic Systems, 1986 | T. Maudlin, Three Measurement Problems, 1995 | C. Rovelli, Relational Quantum Mechanics, 1996 | D. Deutsch, The Fabric of Reality, 1997 | C. M. Caves, C. A. Fuchs, R. Schack, Quantum Probabilities as Bayesian Probabilities, 2002 | A. M. Steane, A Quantum Computer Only Needs One Universe, 2003 | M. F. Pusey, J. Barrett, T. Rudolph, On the Reality of the Quantum State, 2012 | D. Frauchiger, R. Renner, Quantum Theory Cannot Consistently Describe the Use of Itself, 2018
---
A physical theory is composed of equations and of an explanation of what they represent. For quantum mechanics the equations have been agreed upon since 1932, while the explanation remains controversial, and since some of the numerous proposals modify the equations themselves the term interpretation is applied loosely. This lesson sets out the problem from which the interpretations originate and compares them according to a uniform scheme, without expressing a preference. The aim is to enable the reader to recognise, in a statement about quantum physics, which interpretation is presupposed in it.

## The measurement problem {#misura}

The textbook formulation contains two rules of evolution, which von Neumann called processes of two kinds. As long as the system is isolated the state follows the Schrödinger equation, which is linear and deterministic; when it is measured it is reduced to one of the possible outcomes, with Born’s probability. The formulation does not say which interactions are measurements, and an apparatus is composed of atoms to which the first rule applies.

Let the first rule then be applied to the whole. An apparatus $A$ that correctly records the values 0 and 1 turns $\ket{0}\ket{A}$ into $\ket{0}\ket{A_0}$ and $\ket{1}\ket{A}$ into $\ket{1}\ket{A_1}$. By linearity

$$(\alpha\ket{0} + \beta\ket{1})\ket{A} \to \alpha\ket{0}\ket{A_0} + \beta\ket{1}\ket{A_1}.$$

The final state contains both readings, and neither is privileged. In 1935 Schrödinger drew from it an illustration, the cat shut in with a device operated by a radioactive atom, to show that atomic indeterminacy would be transferred to an object observable with the naked eye. The example was a criticism: he held the consequence to be ridiculous, and concluded that the quantum state is an inadequate description.

In 1995 Tim Maudlin gave the difficulty a form that makes its logic evident. Three statements, each of which appears plausible, are incompatible with one another: the quantum state is a complete description of the system; it always evolves according to a linear equation; measurements have unique outcomes.

```figura nome=trilemma
The three statements and the renunciations that define the main families of interpretations.
```

If in fact the state is complete and the evolution is linear, the right-hand side of (1) describes the final situation in full, and in it no outcome has occurred in preference to the other. Whoever wishes to maintain consistency must abandon at least one of the three, and the choice provides a criterion of classification.

## The theory of de Broglie and Bohm {#bohm}

The theory proposed by de Broglie in 1927 and rediscovered by Bohm in 1952 denies completeness. The particles have at every instant a position $Q$, and the wave determines its velocity:

$$\frac{dQ}{dt} = \frac{h}{2\pi m}\; \mathrm{Im}\, \frac{\nabla\psi}{\psi}.$$

```figura nome=guida
The trajectories computed from (2) for a wave that leaves two slits. The starting positions are chosen at regular intervals.
```

Equation (2) is deterministic, and probability again represents ignorance of the initial position. If the latter is distributed according to Born’s rule at one instant, it remains so distributed later, and the predictions coincide with the ordinary ones. The measurement problem disappears, since the pointer of the apparatus is formed by particles that are in a precise place. By contrast, for two entangled particles the velocity of one depends on the instantaneous position of the other, at whatever distance, and the theory realises the non-locality that Bell’s theorem requires of every proposal of this type. The extension to relativity is consequently problematic, although the impossibility of transmitting signals is respected.

## The collapse theories {#collasso}

The **collapse** theories instead modify the equation: in the version of GianCarlo Ghirardi, Alberto Rimini and Tullio Weber, of 1986, every particle undergoes at random, on average once every $10^{16}$ seconds, a localisation within about $10^{-7}$ metres. For an isolated atom the event is negligible, since the mean waiting time is hundreds of millions of years, while in a body of $10^{23}$ particles one occurs every $10^{-7}$ seconds, and since the positions are entangled the localisation of a single one draws the others along. One and the same law accounts in this way for the difference between the microscopic and the macroscopic.

The proposal is more exposed to refutation than the others, which according to Popper’s criterion is a merit. Its predictions differ from the ordinary ones: interference should disappear for sufficiently large objects, and matter should emit a weak spontaneous radiation. Experiments have so far narrowed the interval of the admissible parameters without detecting deviations. A further constraint would come from a large quantum computer whose operation agreed with the predictions.

## Everett’s interpretation {#everett}

Hugh Everett, in the thesis defended in Princeton and published in 1957, took (1) literally. If the observer is a physical system, after the measurement he is in a superposition of states, in each of which he has recorded a definite outcome and remembers having observed a single result. The uniqueness of the outcome is true relative to every term, and false for the whole.

```figura nome=rami
The terms that are formed with two successive measurements of qubits with amplitudes 3/5 and 4/5.
```

Around 1970 Bryce DeWitt gave the conception the name of many-worlds interpretation. It keeps the equation and completeness, and avoids every action at a distance. It has been objected in the first place that the terms are ill defined, given that a state can be decomposed in infinitely many ways; decoherence, treated in module 1, indicates the basis in which the terms cease to interfere, and it is a widespread opinion among its supporters that this is sufficient. A second objection concerns the meaning of probability when every outcome is realised. David Deutsch and David Wallace have proposed to deduce Born’s rule from principles of rational choice, and the critics hold that the deduction presupposes what it should prove.

## Reinterpreting the state {#informazione}

A fourth family rejects the presupposition that the state represents the system in an absolute way. In Carlo Rovelli’s **relational** quantum mechanics, of 1996, outcomes are facts relative to the system with which the interaction takes place, and two observers can provide different and equally correct descriptions. In **QBism**, developed by Christopher Fuchs, Carlton Caves and Rüdiger Schack from 2002, the state expresses the expectations of an agent, and the reduction is the updating of an opinion. Both refer back to Bohr, with the difference that his reference to the apparatus is replaced by one to any system whatever or to an agent.

These positions dissolve the problem by denying its premise, and must answer a corresponding question: what there is in the world that makes the predictions effective. A result of 2012 introduces a constraint on it. Matthew Pusey, Jonathan Barrett and Terry Rudolph proved that, if every system has a real physical state and if systems prepared independently have independent real states, two different pure quantum states cannot correspond to the same real state. The quantum state cannot therefore be, under those hypotheses, the incomplete knowledge of an underlying reality, like Gibbs’s distribution. QBism and the relational interpretation escape the theorem because they reject its first hypothesis.

## A scheme of comparison {#schema}

| Proposal | What exists | Evolution | Unique outcome | What it costs |
|---|---|---|---|---|
| textbooks | state and classical instruments | two rules | yes | an undefined boundary |
| de Broglie and Bohm | state and positions | deterministic | yes | explicit non-locality |
| collapse | state, spontaneously reduced | random, non-linear | yes | two new constants |
| Everett | state | deterministic, linear | relative to the term | meaning of probability |
| relational | facts relative to a system | linear, for every system | relative to the observer | no absolute description |
| QBism | experiences of an agent | rule of coherence | yes, for the agent | the state does not describe the world |

Decoherence is absent from the table because it does not constitute an interpretation: it follows from the ordinary equation, explains why the interference between the two readings of an apparatus is unobservable, and leaves both terms in (1). All the proposals make use of it, and none can substitute it for an answer.

## Wigner’s friend {#wigner}

Eugene Wigner proposed in 1961 a case in which the interpretations diverge. A friend, shut in a laboratory, measures a qubit in the state $\ket{+}$ and reads an outcome. Wigner, outside, applies Schrödinger’s equation to the whole laboratory, and attributes to it a state in which the two outcomes are superposed. The program represents the friend by a single qubit of memory; Wigner later carries out the inverse operations, possible in principle on a perfectly isolated system.

```esempio vista=results
// A friend records an outcome, and from outside the record is undone.

// The observed qubit.
qubit q;
// The memory of the friend, initially empty.
qubit a;
// The bit keeps the outcome of the final check.
bit c;
// Prepares the qubit in the state plus.
h q;
// The friend records the value of the qubit in the memory.
cx q, a;
// From outside the record is undone with the inverse operation.
cx q, a;
// Turns the state plus into 0.
h q;
// The check always gives 0, as if the friend had obtained no outcome.
c = measure q;
```
```uscita
0 1
```

If the friend’s record had reduced the state, the final check would give 0 and 1 with equal probability. The certain outcome shows that one qubit of memory reduces nothing, and no interpretation contests it. The question concerns a conscious friend, and the answers diverge. For Wigner, in those years, consciousness would have caused the reduction; for collapse theories size causes it; for Everett the friend had two experiences, later erased together with the memories; for the relational interpretation the outcome was a fact for the friend and was not one for Wigner. Daniela Frauchiger and Renato Renner showed in 2018 that, by combining two laboratories of this type, three apparently innocuous hypotheses lead to contradictory predictions: that the theory holds at every scale, that the conclusions of different agents can be combined, that every measurement has a single outcome for the person who carries it out.

## The classical counterpart {#classico}

A programming language has a semantics, which assigns a meaning to programs, and the same language admits several. Operational semantics describes the steps of an abstract machine, denotational semantics associates a function with every program. It is proved that they agree on the result of every program, and the choice depends on the purpose. The situation of the interpretations that provide the same predictions is similar, and may lead one to hold the dispute to be idle. The comparison has a limit, however, since a semantics is a definition, adopted by whoever designs the language, while an interpretation contains statements about what exists.

Quantum computing has been invoked in support of one of the positions. Deutsch asked where the computation is carried out when Shor’s algorithm factors a number using more amplitudes than there are atoms in the visible universe, and answered that it is distributed among Everett’s worlds. Andrew Steane replied, in an article published in 2003, that superposition does not amount to carrying out many computations simultaneously: the information processed in a given time would be the same as in a classical computer, and the difference would lie in the more flexible kind of operations available. One may add that a classical probability distribution on $n$ bits also contains $2^n$ numbers, without anyone deducing as many worlds from it. Deutsch’s argument played a historical role, since its author declared that he arrived at the quantum computer by reflecting on Everett; as a proof it is not conclusive, since all the interpretations of the table predict the same behaviour for the algorithm.

## Question: Recognising an interpretation {#riconoscere}

A textbook writes: “A qubit is simultaneously 0 and 1, and the measurement forces it to choose”. Identify the interpretative theses contained in the sentence, and propose a neutral version of it.

```risposta
The first part interprets superposition as the simultaneous possession of two values, a thesis that none of the proposals examined maintains in this form; the closest, Everett’s, applies to recorded outcomes and not to the isolated qubit. The second part presents measurement as a physical action that produces the value, in agreement with the reduction of the textbooks and in conflict with Everett and with de Broglie and Bohm. To the verb choose, finally, there corresponds no physical content.

A neutral version is the following: the state of a qubit is a combination of $\ket{0}$ and $\ket{1}$, and the squares of the moduli of the coefficients give the probabilities of the two outcomes of a measurement. The sentence states only what is verified in the laboratory, and is the one adopted in this book.
```

## Question: Identical predictions {#identiche}

If two interpretations provide the same predictions for every experiment, say whether there is a reason to prefer one of them.

```risposta
Since experiment, by hypothesis, cannot decide, there remain the criteria that science habitually uses: simplicity, compatibility with other theories, the capacity to suggest developments. Their use is reasonable, but leads to discordant results, since those who measure simplicity by the number of laws prefer Everett, and those who measure it by the number of entities reject him.

An instrumentalist concludes that the question has no object. A realist observes that the case is common, since experience always underdetermines theory, and that one does not for this reason give up asking how the world is made.

The opinion of the instrumentalist, for whom the question has no object, meets an objection in the history of the discipline, since the interest in Bohm’s theory led Bell to his inequality, and that in Everett’s led Deutsch to the universal computer. Interpretations equivalent in their predictions can therefore suggest different lines of research.
```

## Question: Is decoherence enough? {#decoerenza_basta}

Explain why decoherence is regarded by some as the solution of the measurement problem, and what objection is made to it.

```risposta
Decoherence accounts in the first place for the fact that interference between macroscopically different states is not observed, because the environment records their difference in very short times, and in the second place for the fact that the states that resist this recording are those that appear classical to us, with definite positions. For whoever is limited to the qubit and the apparatus, the resulting density matrix, defined in lesson 10 of Algebra, is identical to that of a mixture of outcomes, each with its own probability.

From the identity of the two matrices, however, it does not follow that they admit the same interpretation. An ordinary mixture describes a system that is in one of the states, unknown; the matrix obtained by disregarding the environment describes a part of a whole that still contains all the terms. The passage from one term and the other to one term or the other requires a further hypothesis.

Decoherence therefore accounts for the absence of interference, while for the uniqueness of the outcome an interpretation is needed.
```
