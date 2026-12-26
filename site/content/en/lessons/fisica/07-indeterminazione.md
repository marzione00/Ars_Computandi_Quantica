---
titolo: Uncertainty and complementarity
obiettivo: Distinguish the meanings of Heisenberg’s principle and define Bohr’s complementarity in its quantitative form.
simbolo: onda
fonti: W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik, 1927 | E. H. Kennard, Zur Quantenmechanik einfacher Bewegungstypen, 1927 | N. Bohr, The Quantum Postulate and the Recent Development of Atomic Theory, 1928 | H. P. Robertson, The Uncertainty Principle, 1929 | W. Heisenberg, Physics and Philosophy, 1958 | W. K. Wootters, W. H. Zurek, Complementarity in the Double-Slit Experiment, 1979 | B.-G. Englert, Fringe Visibility and Which-Way Information, 1996 | M. Ozawa, Universally Valid Reformulation of the Heisenberg Uncertainty Principle, 2003 | D. Howard, Who Invented the “Copenhagen Interpretation”?, 2004 | G. Bacciagaluppi, A. Valentini, Quantum Theory at the Crossroads, 2009 | P. Busch, P. Lahti, R. F. Werner, Proof of Heisenberg’s Error-Disturbance Relation, 2013 | J. Hilgevoord, J. Uffink, The Uncertainty Principle, Stanford Encyclopedia of Philosophy
---
In 1927 quantum mechanics had an almost complete formalism and lacked an agreement on what it means for an experiment. Did the term position, applied to an electron, keep its ordinary meaning or had it lost a part of it? In the course of the year Heisenberg and Bohr gave two answers, connected and different, which later tradition fused under the name of Copenhagen interpretation. The lesson separates them, since the uncertainty relation has at least three meanings, complementarity is an idea distinct from it, and the formulation that has remained in research practice is an inequality that can be verified with two qubits.

## Heisenberg’s microscope {#microscopio}

In the article of March 1927 Heisenberg starts from a question about meaning: what is to be understood by the words “position of an electron”? The answer requires indicating the experiments with which it is measured. To localise an electron with precision $\Delta q$ one must illuminate it with light of a wavelength of the same order, and the scattered quantum transfers to it a momentum that, by de Broglie’s relation, varies uncontrollably by about $h/\Delta q$. It follows that

$$\Delta q\, \Delta p \sim h.$$

Heisenberg connected (1) to the non-commutativity of matrices, and drew from it a conclusion on causality. In the statement that, once the present is known, the future can be computed, it is the premise that is false: the present cannot be known in all its elements. The reader will recognize the structure of Laplace’s argument, with an impediment that now derives from the laws.

Bohr raised objections while the article was in press, and Heisenberg acknowledged them in an addition to the proofs. The reasoning of the microscope attributed the uncertainty to the discontinuity of the impact; Bohr observed that an impact of known size could be subtracted, and that the ignorance depends on the aperture of the lens, that is, on the wave character of the light that forms the image. The ideal experiment thus requires both descriptions, the corpuscular and the wave one.

## Three meanings of an inequality {#significati}

In the same year Earle Kennard proved, starting from the formalism, an exact relation, which Howard Robertson extended in 1929 to every pair of observables. For position and momentum it is

$$\Delta q\, \Delta p \geq \frac{h}{4\pi},$$

where $\Delta q$ and $\Delta p$ are the standard deviations. Module 2 sets out its form for qubits.

```figura nome=pacchetto
The two distributions of a state of minimum uncertainty. The units are chosen so that h/2π is 1.
```

Relation (2) does not coincide with (1). In Kennard’s theorem no measurement disturbs anything: many copies of the same state are prepared, the position is measured on half of them and the momentum on the other half, and the inequality constrains the dispersion of the two sets of outcomes. It is therefore useful to distinguish three statements.

| Statement | What it asserts | Present status |
|---|---|---|
| preparation | no state has both distributions narrow | theorem, since 1927 |
| joint measurement and disturbance | a precise measurement of the one alters the other | different theorems according to the definition of error and of disturbance |
| definition | the two quantities do not possess precise values together | depends on the interpretation |

The second is that of the microscope. Masanao Ozawa proved in 2003 that the product of the error and of the disturbance, defined in a certain way, can fall below the limit of (2), and replaced it with a broader relation; in 2013 Paul Busch, Pekka Lahti and Reinhard Werner re-established an inequality of the original form by adopting different definitions. Both results are correct. They show that the statement of 1927 was incomplete, because it used the words error and disturbance without defining them. The third statement, finally, exceeds the content of the theorem: in the theory of de Broglie and Bohm a particle has at every instant a position and a velocity, and (2) remains valid as a limit to what can be known of them.

## Complementarity {#complementarita}

Bohr presented his own conception in Como in September 1927, on the occasion of the centenary of the death of Alessandro Volta, and published it the following year. His starting point is a thesis on language. The results of an experiment must be communicated without ambiguity, and to do so one describes instruments and readings with ordinary concepts, refined by classical physics. Such concepts remain indispensable even when the classical theory is false.

Atomic physics imposes a condition on their use. The interaction between the object and the apparatus can neither be made as small as desired nor be determined separately, and the phenomenon therefore comprises the entire experimental arrangement. The descriptions that in classical physics were combined into a single image now require arrangements that exclude one another. Bohr calls **complementary** two descriptions of this kind, when each is necessary to exhaust the information that can be obtained and the simultaneous application of both is impossible. In Como the main pair was formed by localisation in space and time and by causal description, based on the conservation of energy and momentum; after 1935 Bohr insisted on position and momentum, each defined only in the presence of the suitable apparatus.

The doctrine is often set out in forms that Bohr did not maintain. He did not assert that the consciousness of the observer intervenes in phenomena, nor did he speak of the reduction of the wave packet; he regarded the function $\psi$ as a symbolic instrument, without direct reference. Heisenberg, on the contrary, described measurement as a transition from the possible to the actual, and attributed a greater role to the observer. The expression *Copenhagen interpretation* appeared in the nineteen-fifties, and according to the historian Don Howard it was Heisenberg, in writings of 1955 and 1958, who presented as a unitary position what had been a set of divergent opinions. The fifth Solvay congress, held in Brussels in October 1927 and remembered as the victory of that interpretation, ended without agreement: the proceedings, studied by Guido Bacciagaluppi and Antony Valentini, document three programmes under discussion, that of de Broglie, that of Schrödinger and that of Born and Heisenberg.

## Einstein and the two slits {#fenditure}

In Brussels Einstein discussed an ideal experiment with Bohr. A screen with a slit, suspended from springs, receives an impact when it deflects a particle; by measuring its recoil one could establish towards which of the two following slits the particle is directed, while preserving the fringes. Bohr replied that the screen itself is subject to (2). To know its recoil with the necessary precision one must be ignorant of its position by an amount equal to the distance between the fringes, which consequently disappear.

The reply saves the consistency of the theory, and at the same time extends its application to a macroscopic body, which according to Bohr’s doctrine should be described in classical terms. The boundary between object and apparatus can thus be moved, and the theory does not establish where to place it. Heisenberg called it the cut, *Schnitt*. Later criticism will concentrate on this indeterminacy.

The present version of the argument does without impacts. If the particle leaves a trace of the path in a second system, whose corresponding states are $\ket{m_0}$ and $\ket{m_1}$, the contrast of the fringes is reduced to the value $V = |\braket{m_0}{m_1}|$, and the probability of identifying the path correctly exceeds that of a random choice in proportion to a quantity $D$, the **distinguishability**. The two quantities satisfy

$$D^2 + V^2 \leq 1,$$

with the equality sign when the second system is in a pure state.

```figura nome=dualita
The contrast of the fringes and the distinguishability of the paths for three traces of different sharpness.
```

William Wootters and Wojciech Zurek gave a first quantitative version of it in 1979, and Daniel Greenberger and Allaine Yasin obtained in 1988 a related inequality, which concerns the possibility of predicting the path without any trace; the form (3) was obtained in 1995 by Gregg Jaeger, Abner Shimony and Lev Vaidman, and in 1996 by Berthold-Georg Englert. It turns a principle, stated in terms of all or nothing, into a law that admits intermediate degrees.

The program verifies a case of it. The qubit `q` represents the path and the qubit `m` the trace. A controlled rotation takes `m` from $\ket{0}$ to a state that has with it scalar product 3/5; one expects $V = 3/5$ and $D = 4/5$.

```esempio vista=results
// Records a partial trace of the path and observes how much of the interference remains.

// The first qubit represents the path.
qubit q;
// The second receives the trace.
qubit m;
// The bit keeps the exit of the interferometer.
bit c;
// Divides the particle between the two paths.
h q;
// Rotates the trace only on the second path; the cosine of half the angle is 3/5.
cry(1.854590436) q, m;
// Brings the paths together again.
h q;
// Reads the exit: 0 has probability (1 + 3/5)/2.
c = measure q;
```
```uscita
0 0.8
1 0.2
```

Without a trace the outcome would always be 0, with a perfect trace the two outcomes would be equiprobable. The difference between the two probabilities is $V = 3/5$, and no one has read the qubit `m`. For the fringes to be destroyed it is sufficient that the trace exist, and the knowledge of an observer plays no role.

## The classical counterpart {#classico}

Inequality (2) has an antecedent in the theory of signals. A sound of duration $\Delta t$ occupies a band of frequencies of width at least $1/(4\pi\Delta t)$, and no short recording has a precise pitch. The mathematics is the same, that of the Fourier transform, and momentum is linked to spatial frequency by the relation $p = h/\lambda$. The physical content differs. The amplitude of a classical signal can be measured entirely in a single recording, and the width of the band describes its form; for a particle every measurement provides a single point of the distribution, and the next measurement on the same particle starts from a changed state. Quantum uncertainty results from the union of Fourier’s relation with Born’s rule.

Classical information can be read and copied without altering it, and no principle imposes a price on whoever intercepts a message. The BB84 protocol, set out in module 7, converts complementarity into an instrument: a bit written in the basis $\{\ket{0}, \ket{1}\}$ or in the basis $\{\ket{+}, \ket{-}\}$ cannot be read by someone who does not know the basis without producing errors in the other. What in 1927 appeared as a renunciation became, almost sixty years later, a guarantee. Shannon’s perfect cipher required a secret key distributed in advance, and quantum physics offers a way to verify that the distribution has remained secret.

## Question: Disturbance and definition {#disturbo}

A popular text explains the uncertainty principle by stating that to observe a particle means to strike it. Indicate what the explanation grasps and what it omits.

```risposta
The explanation reproduces Heisenberg’s original reasoning, and concerns the second of the three statements. It is incomplete for two reasons. An impact of known size could be corrected by calculation, so that one must explain why it is uncontrollable, and the explanation refers back to the wave character of the light employed.

The second reason is more important. The image suggests that before the impact the particle had a precise position and a precise momentum, which the instrument has spoilt. Kennard’s inequality holds instead for measurements carried out on different copies, in which no measurement can have disturbed another. The dispersion belongs to the prepared state.

The program of the lesson offers a third argument: the trace recorded in the qubit `m` partly erases the fringes without any exchange of momentum.
```

## Question: Classical concepts {#concetti}

Bohr held it necessary to describe instruments in classical terms. Say whether the existence of quantum computers, which comprise hundreds of controlled qubits, refutes his thesis.

```risposta
If the thesis meant that every large object obeys classical physics, it would be refuted by the interference experiments with molecules of thousands of atoms and by superconducting circuits, visible to the naked eye. Bohr himself, in his reply to Einstein, had applied the uncertainty relation to a macroscopic screen.

The thesis concerns, however, the communication of results. A quantum computation ends with a string of bits, which can be copied, transmitted and compared with that of another laboratory, and the preparation of the circuit is described by a program, which is itself a classical text. In this sense every use of the computer confirms Bohr’s observation.

The question of which physical condition makes a system suitable to act as an apparatus remains without an answer. The thesis indicates where classical language is necessary, and does not explain why it is applicable at that point.
```

## Question: A common flag {#bandiera}

Explain what difference it makes, in assessing a criticism of the Copenhagen interpretation, to know that the expression dates back to the nineteen-fifties.

```risposta
Whoever criticises the Copenhagen interpretation usually attributes to it three theses: the completeness of the state, the instantaneous reduction due to measurement, the role of the observer. The three theses have different authors. The reduction was formulated explicitly by von Neumann and accepted by Heisenberg, and Bohr did not speak of it; the reference to consciousness belongs to Fritz London, to Edmond Bauer and, for a time, to Eugene Wigner.

A criticism directed against the composite position can thus be valid without striking any of the authors to whom it is addressed. To assess it one must reformulate it as a criticism of a definite thesis.

The collective name also had an effect on the discussion, because it presented as an established doctrine, endorsed by the founders, a set of conflicting opinions. The alternatives proposed by David Bohm and by Hugh Everett were judged by comparison with an orthodoxy that in 1927 did not exist.
```
