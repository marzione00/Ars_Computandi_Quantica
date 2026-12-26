---
titolo: Light quanta and atomic models
obiettivo: Examine how an inconsistent theory guided research, from the light quantum of 1905 to de Broglie’s wave.
simbolo: atomo
fonti: J. J. Balmer, Notiz über die Spectrallinien des Wasserstoffs, 1885 | A. Einstein, Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt, 1905 | E. Rutherford, The Scattering of α and β Particles by Matter and the Structure of the Atom, 1911 | N. Bohr, On the Constitution of Atoms and Molecules, 1913 | R. A. Millikan, A Direct Photoelectric Determination of Planck’s “h”, 1916 | A. H. Compton, A Quantum Theory of the Scattering of X-rays by Light Elements, 1923 | N. Bohr, H. A. Kramers, J. C. Slater, The Quantum Theory of Radiation, 1924 | W. Bothe, H. Geiger, Über das Wesen des Comptoneffekts, 1925 | L. de Broglie, Recherches sur la théorie des quanta, 1924 | I. Lakatos, Falsification and the Methodology of Scientific Research Programmes, 1970 | R. H. Stuewer, Einstein’s Revolutionary Light-Quantum Hypothesis, 2006
---
Between 1905 and 1925 physics worked without a unified theory. Quantum rules were added to classical mechanics and electromagnetism, which they contradicted, and the choice of which laws to apply depended on the problem. The body of these procedures later took the name of old quantum theory. The lesson follows its main stages, and aims to explain how a set of hypotheses in mutual conflict could guide research for twenty years, producing exact predictions.

## Einstein’s argument {#luce}

In March 1905 Einstein completed an article in which he proposed that light is composed of independent quanta. Textbooks derive the hypothesis from the photoelectric effect, which in the original appears among the applications. The reasoning starts from entropy. At high frequencies Wien’s law holds, and from it Einstein obtained how the entropy of a radiation of frequency $\nu$ and energy $E$ varies when the volume that contains it passes from $V_0$ to $V$:

$$S - S_0 = k \ln \left(\frac{V}{V_0}\right)^{E/h\nu}.$$

In a gas of $n$ independent molecules the same variation is $k \ln (V/V_0)^n$, since each of them is in the smaller volume with probability $V/V_0$, and the probabilities are multiplied. The comparison shows that radiation behaves, as far as entropy is concerned, as if it consisted of $E/h\nu$ independent particles of energy $h\nu$. The argument uses no model of emission, and transfers to the electromagnetic field Boltzmann’s relation between entropy and probability, which Planck had used for matter.

The title declares that this is a *heuristic* point of view. Einstein knew that the phenomena of interference require the wave theory, and presented the hypothesis as a guide to discovery, valid for emission and absorption, whose reconciliation with the rest was lacking. In 1909 he computed the fluctuations of the energy of a cavity, and found the sum of two terms, one proper to particles and one proper to waves. He concluded that the future theory would have to fuse the two descriptions.

## The photoelectric effect and Millikan’s caution {#fotoelettrico}

Light that strikes a metal frees electrons from it. If each electron receives the energy of a single quantum, and spends a quantity $W$ characteristic of the metal to leave it, the greatest energy with which it moves away is

$$E_{max} = h\nu - W.$$

```figura nome=fotoelettrico
The greatest energy of the electrons freed from sodium and from zinc. The exit energy of the two metals, 2.3 and 4.3 electronvolts, is rounded.
```

Equation (2) was a prediction, given that in 1905 only the existence of a threshold and the independence of the energy from the intensity were known. The verification required a decade. Robert Millikan, who regarded the hypothesis as untenable because it was contrary to the established facts of interference, built an apparatus in which the surface of the metal was scraped in vacuum, and in 1916 he confirmed the linear relation, obtaining for $h$ the value $6.57 \cdot 10^{-27}$ erg·s. In the same article he called the hypothesis of light quanta reckless and declared that the equation, however exact, lacked a satisfactory theory. The Nobel prize awarded to Einstein for 1921 cites the discovery of the law of the photoelectric effect, and is silent on quanta.

Millikan’s attitude is sometimes told as a case of obstinacy. From the logical point of view it was correct: the confirmation of a consequence does not prove the premise, and a premise in conflict with a century of optics deserved caution. Almost all physicists shared his judgement, Planck and Bohr included. The episode documents the distinction between a law, which connects measurable quantities, and the interpretation from which it was obtained.

## Bohr’s atom {#bohr}

In 1909 Hans Geiger and Ernest Marsden observed that some α particles, directed against a gold foil, came back. Ernest Rutherford deduced in 1911 that at the centre of the atom an intense electric charge is concentrated in a very small volume, and left undetermined its sign, on which his conclusions did not depend. In the years immediately following the model took the form that has become customary, with a positive nucleus that contains almost all the mass and the electrons arranged around it, and it was in conflict with electromagnetism. A charge moving on an orbit radiates energy, and the electron should have fallen on the nucleus in a time of the order of $10^{-11}$ seconds.

A second set of data had long awaited an explanation. Atoms emit light only at certain frequencies, and in 1885 Johann Balmer, a schoolteacher in Basel, had captured the visible lines of hydrogen in a formula that can be written

$$\nu = R c \left(\frac{1}{2^2} - \frac{1}{n^2}\right), \quad n = 3, 4, 5, \ldots$$

where $R$ is a constant. Niels Bohr connected the two questions in 1913 by means of two postulates. The atom can be only in certain **stationary states**, in which it does not radiate; light is emitted or absorbed in the passage between two of them, with a frequency determined by the difference of energy, $h\nu = E_m - E_n$. To select the states Bohr imposed, in one of the formulations that he gave, that the angular momentum be a whole multiple of $h/2\pi$. Applying ordinary mechanics for the rest one obtains

$$E_n = -\frac{2\pi^2 m e^4}{h^2}\,\frac{1}{n^2},$$

with $m$ and $e$ the mass and the charge of the electron. Balmer’s constant turned out to be expressed by quantities measured in entirely different experiments, and the agreement was within the errors.

```figura nome=atomo
The differences of energy between the levels are in proportion. The wavelength is computed from (4).
```

The second hypothesis broke with tradition more seriously than the first. In classical physics the frequency of the emitted light is the one with which the charge moves; for Bohr it depends on the state of departure and on that of arrival, and the passage between the two remains without a description. Rutherford objected that the electron seemed to have to know in advance where it was going to stop. The model assigned a cause to the spectrum as a whole, and gave up assigning one to the single event.

## An inconsistent theory and its success {#programma}

Bohr used electromagnetism to compute the attraction of the nucleus, and suspended it when it predicted radiation. His guide in the choice came from a comparison with the classical motion, which begins to be visible for large numbers $n$. The frequency of the passage from $n$ to $n-1$ and that of the orbital motion, which for small values of $n$ are different, approach each other as $n$ grows: their ratio is 3 for $n = 2$, about 1.17 for $n = 10$ and 1.015 for $n = 100$. In 1920 Bohr called **correspondence principle** a stronger statement: to every allowed passage between two states there corresponds a harmonic component of the classical motion, even when the numbers $n$ are small. From it one obtains which passages are possible, and the intensity of the lines can be estimated. The agreement for large $n$ was in his eyes a consequence, and he rejected the reading, later usual in textbooks, that reduces the principle to the classical limit of the theory.

The philosopher Imre Lakatos discussed this case in 1970. A contradictory theory, judged according to logic, should be rejected; Lakatos proposed to assess theories in succession, as stages of a **research programme** endowed with a core of protected hypotheses and with a belt of modifiable assumptions. A programme is progressive if its modifications lead to new predictions, and a part of these is confirmed. Bohr’s model was so to a remarkable degree. Some lines attributed to hydrogen were reassigned by Bohr to helium deprived of an electron, and experiment proved him right; to the spectroscopist Alfred Fowler, who had noticed a discrepancy of four parts in ten thousand, he replied by considering the motion of the nucleus, and the agreement was restored. The inconsistency was tolerated as a problem to be solved, and the programme proceeded without waiting for the solution.

From 1922 the balance changed. The helium atom, the action of magnetic fields on the lines and the ionised hydrogen molecule resisted every adaptation, and the new rules were introduced case by case. In Lakatos’s terminology the programme had become degenerating. The judgement was shared by many of the protagonists, and explains their readiness to accept a radical reform in 1925.

## Compton’s evidence and the last resistance {#compton}

In 1923 Arthur Compton found that X-rays scattered by matter increase their wavelength, and explained the phenomenon as the collision between a quantum and an almost free electron. The quantum has, besides the energy $h\nu$, the momentum $h\nu/c$. Imposing the conservation of both, the increase for a deviation of angle $\theta$ is

$$\Delta\lambda = \frac{h}{m c}\,(1 - \cos\theta).$$

```figura nome=compton
The increase of the wavelength as a function of the angle, computed from (5). The factor h/mc is 2.43 picometres.
```

Bohr was prepared to give up the conservation of energy rather than the continuity of light. In an article of 1924, written with Hendrik Kramers and John Slater, he proposed that the conservation laws hold only on average over many events, and that the emission of a recoil electron and that of the scattered ray are independent facts, each with its own probability. The hypothesis had the merit of being testable. Walther Bothe and Hans Geiger connected two counters so as to record simultaneous events, and in April 1925 they reported that the two facts coincide much more often than chance allows. Compton and Alfred Simon reached the same conclusion by photographing the tracks. Bohr acknowledged the defeat of the theory, and the conservation of energy in single processes was not called into question again.

The episode deserves attention for what survived of it. The idea of a wave that determines only probabilities reappeared the following year, in a different form, in Born’s interpretation, and the technique of coincidences is the one with which the correlations between entangled photons are verified today.

## The wave of matter {#materia}

In 1923 Louis de Broglie reversed the direction of the analogy. If energy and momentum must be attributed, as to a particle, to light, which is described by a wave, a wave might belong to the particle, of length

$$\lambda = \frac{h}{p}.$$

Bohr’s condition acquired a meaning. A wave that closes on itself along an orbit of radius $r$ is preserved only if the circumference contains a whole number of wavelengths, $2\pi r = n\lambda$; substituting (6) one finds that the angular momentum $rp$ is equal to $nh/2\pi$. The whole number, imposed by Bohr as a postulate, followed from the same reason for which a string fixed at its ends emits only certain notes. De Broglie further observed that the laws of ray optics and those of mechanics, which Hamilton had written in the same form, would be two limiting cases of a wave theory. The thesis, defended in November 1924, was sent by Paul Langevin to Einstein, whose favourable judgement ensured its diffusion. The experimental confirmation came in 1927 and is reported in module 1.

## The classical counterpart {#classico}

A digital circuit operates on continuous voltages and interprets them as 0 and 1. Discreteness is introduced into it by the designer, who establishes two intervals separated by a forbidden zone and builds gates able to bring every voltage back to the centre of its interval. The restoration dissipates energy, and is the reason why a digital signal passes through billions of gates without degrading, while an analogue one accumulates errors.

In the atom discreteness is a consequence of the law, and the levels are the same in all the atoms of the same species. On this depends the definition of the second adopted in 1967, which counts 9,192,631,770 oscillations of the radiation corresponding to a passage between two levels of caesium: no manufactured object has a comparable reproducibility. A qubit seems to combine the advantages of the two cases, since its basis levels are discrete. The comparison has however a precise limit. Discrete are the outcomes of the measurement and the energies, while the amplitudes of a superposition vary continuously, and a small error on them is not corrected by any threshold. Quantum error correction, set out in module 7, re-establishes discreteness by measuring only the parity checks, and performs for the quantum state the function that the forbidden zone performs for the bit.

## Question: Millikan’s judgement {#millikan}

Millikan verified Einstein’s equation and rejected its hypothesis. Say whether his position was coherent, and what should have led him to modify it.

```risposta
The position was coherent. An equation can be true even when the reasoning from which it comes is false, and Planck’s formula was a recent precedent. The hypothesis of quanta was moreover in conflict with interference, which no one was able to explain with independent particles.

What could contribute to modify it was evidence that showed an aspect of the quantum different from the energy, and independent of the matter that receives it. The Compton effect provided it, since it attributes a momentum to the quantum and follows its collision in single events. The experiment of Bothe and Geiger excluded the last coherent alternative.

The story also shows that acceptance depended on the absence of rival theories. It is known today that the photoelectric effect can be described by treating light as a classical wave and quantising the metal alone, so that Millikan’s caution towards that experiment is justified in retrospect as well.
```

## Question: Contradiction and progress {#contraddizione}

Compare the judgements that a supporter of logic alone and one of Lakatos would give of Bohr’s model in 1913 and in 1924.

```risposta
Whoever regards consistency as a necessary condition would reject the model at both dates, because the electron that does not radiate contradicts the equations used to compute its orbit. The judgement overlooks that in 1913 no consistent theory explained the spectrum, and that the consistency of classical physics coexisted with false predictions.

For Lakatos the value of a programme is measured by its capacity to anticipate facts. In 1913 the model predicted Balmer’s constant and the spectrum of ionised helium, and deserved confidence; in 1924 the modifications followed the experiments instead of preceding them, and the confidence was to be withdrawn.

Against Lakatos it may be objected that the distinction becomes sharp only when the story is over. A programme in difficulty can recover, and the criterion describes the past well without prescribing to the researcher when to change course. Lakatos recognised that even a degenerating programme can recover, and for this reason his criterion assesses the condition of a programme at a given moment without condemning it once and for all.
```

## Question: The jump {#salto}

Rutherford observed that in Bohr’s model the electron must know at which level it will arrive in order to emit the correct frequency. Explain the difficulty and indicate what later quantum mechanics changed.

```risposta
The frequency depends on the difference between initial and final energy. If the emission began while the electron leaves the first level, the frequency would be determined by a fact still in the future. The objection presupposes a process distributed in time, with a beginning and an end, and Bohr replied by giving up its description.

In the later theory the atom and the field form a single system, whose state evolves continuously into a superposition of two terms: excited atom and absence of light, atom in the lower level and light emitted. The frequency results from the entire evolution, and has an indeterminacy linked to the duration of the process.

The question of when the passage occurs thus receives an answer only for the superposition, and arises again for the outcome of the measurement. Rutherford’s difficulty is in this sense an anticipation of the measurement problem.
```
