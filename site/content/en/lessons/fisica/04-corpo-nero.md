---
titolo: The black body and Planck’s constant
obiettivo: Reconstruct the origin of Planck’s formula and discuss what it means to attribute a discovery to a date and to a person.
simbolo: spettro
fonti: G. Kirchhoff, Über das Verhältniss zwischen dem Emissionsvermögen und dem Absorptionsvermögen der Körper für Wärme und Licht, 1860 | Lord Rayleigh, Remarks upon the Law of Complete Radiation, 1900 | M. Planck, Zur Theorie des Gesetzes der Energieverteilung im Normalspectrum, 1900 | H. Rubens, F. Kurlbaum, On the Heat-Radiation of Long Wave-Length Emitted by Black Bodies at Different Temperatures, 1901 | A. Einstein, Zur Theorie der Lichterzeugung und Lichtabsorption, 1906 | M. J. Klein, Max Planck and the Beginnings of the Quantum Theory, 1962 | T. S. Kuhn, Historical Structure of Scientific Discovery, 1962 | T. S. Kuhn, Black-Body Theory and the Quantum Discontinuity, 1978 | J. D. Norton, The Logical Inconsistency of the Old Quantum Theory of Black Body Radiation, 1987 | J. D. Norton, The Determination of Theory by Evidence, 1993 | O. Darrigol, The Historians’ Disagreements over the Meaning of Planck’s Quantum, 2001 | D. Hoffmann, On the Experimental Context of Planck’s Foundation of Quantum Theory, 2001 | A. Duncan, M. Janssen, Quantization Conditions, 2020
---
The kinetic theory, set out in the previous lesson, had traced heat back to the disordered motion of molecules, and probability entered it as the expression of incomplete knowledge. A hot body, however, also exchanges energy with light, and around the middle of the nineteenth century it remained to be established whether radiation possessed, like a gas, a state of equilibrium that could be described in general terms. The question, which belonged to thermodynamics and seemed unrelated to the constitution of matter, led within forty years to the first constant of the quantum theory, in a way that is still a subject of discussion among historians. This lesson reconstructs both the origin of the formula and that of its interpretation.

## A universal function {#universale}

Every body emits radiation and absorbs a part of what it receives. Between 1859 and 1860 Gustav Kirchhoff proved that the ratio between the two capacities is the same for all bodies, at equal frequency and temperature. If it were not so, two bodies of different material, enclosed in a container and initially at the same temperature, could exchange heat until they created a difference of temperature without any work being performed, in conflict with the second law of thermodynamics. The ratio is therefore a universal function of the frequency $\nu$ and of the temperature $T$.

A body that absorbs all the radiation it receives is called a **black body**. For such a body the emission coincides with Kirchhoff’s function, and it is convenient to describe it by the density $u(\nu, T)$, the energy per unit of volume and of frequency of the radiation in equilibrium with it. Kirchhoff’s result guaranteed the existence of the function and left its form unknown, and the search for that form appeared important because a quantity independent of any particular substance had to express a general property of nature.

Thermodynamics made it possible to narrow the possibilities. In 1884 Ludwig Boltzmann deduced from it that the total energy grows with the fourth power of the temperature, as Josef Stefan had derived five years earlier from measurements. In 1893 Wilhelm Wien showed that the function of two variables reduces to a function $F$ of only one:

$$u(\nu, T) = \nu^3\, F\!\left(\frac{\nu}{T}\right).$$

To know the spectrum at one temperature is therefore to know it at all of them, but beyond this point the general principles do not allow one to proceed, and the determination of $F$ requires a hypothesis on the mechanism of emission or a measurement.

## The Berlin measurements {#misure}

Measurement presupposed a black body, which does not exist in nature. The problem was addressed at the Physikalisch-Technische Reichsanstalt in Berlin, the institute of metrology founded in 1887, where the search for a reliable standard of luminous intensity led to the study of thermal radiation with a precision previously unknown. In 1895 Wien and Otto Lummer proposed to realise the black body as a cavity with walls at uniform temperature, observed through a small hole, according to an idea already contained in Kirchhoff’s work.

```figura nome=cavita
A cavity with a hole. The part absorbed at each encounter with the wall, 80%, is chosen as an example.
```

In 1896 Wien proposed for the unknown function an exponential form, which in present-day notation is written

$$u(\nu, T) = \frac{8\pi h \nu^3}{c^3}\, e^{-h\nu/kT},$$

where $c$ is the velocity of light and $h$ and $k$ are two constants. The available measurements, limited to the near infrared, confirmed it. Max Planck devoted himself to its proof from 1897, with an aim that went beyond the spectrum: he hoped to obtain from electromagnetism the irreversibility of thermal phenomena, avoiding the recourse to probability that Boltzmann had judged necessary. Since the universal function is independent of the material, it was legitimate to imagine the walls composed of the simplest oscillators, the **resonators**, electric charges each of which vibrates at a single frequency. If $U$ is the mean energy of a resonator, electromagnetism provides the relation

$$u(\nu, T) = \frac{8\pi\nu^2}{c^3}\, U(\nu, T),$$

which transfers the problem from radiation to matter.

On 18 May 1899 Planck presented a derivation of (2), together with the numerical values of the two constants that appear in it. One of them, which he denoted by $b$, was $6.885 \cdot 10^{-27}$ erg·s, and is the quantity now called Planck’s constant. Its entry into physics thus preceded that of quanta by a year and a half, and took place as a parameter of a law that would prove to be inexact. Planck proposed it, with the velocity of light and the gravitational constant, as the foundation of units of measurement independent of every human convention.

Between February and November of the same year Lummer and Ernst Pringsheim reported growing, and finally systematic, deviations from Wien’s law at the longer wavelengths. The inadequacy of the law was established in the autumn of 1900, when Heinrich Rubens and Ferdinand Kurlbaum measured up to 1500 °C the intensity of a radiation of 51.2 micrometres, isolated by successive reflections on crystals of rock salt. The table gives a part of their data, expressed as the deflection of the instrument with respect to 20 °C, beside the predictions that the authors computed from four formulas, all fitted to the value measured at 1000 °C.

| Temperature | Observed | Wien | Rayleigh | Lummer and Jahnke | Planck |
|---|---|---|---|---|---|
| −188 °C | −20.6 | −107.5 | −19 | −24.5 | −21.9 |
| 250 °C | 31.0 | 63.5 | 28.5 | 31 | 30.4 |
| 500 °C | 64.5 | 96 | 62.5 | 65.5 | 63.8 |
| 1000 °C | 132 | 132 | 132 | 132 | 132 |
| 1500 °C | 196.8 | 147.5 | 202 | 198 | 200 |

```figura nome=isocromatica
The measurements at 51.2 micrometres and three predictions, computed again with the present value of the constants; the differences from the original table are of a few millimetres.
```

## The interpolation of October {#ottobre}

According to a recollection of Georg Hettner, a student of Rubens, Planck learnt of the result during a visit received on 7 October, and found the new formula within a few days. He presented it on 19 October, at the same session in which Kurlbaum reported on the measurements. The reasoning concerned the entropy $S$ of a resonator, linked to the energy by the relation $dS/dU = 1/T$. To Wien’s law there corresponds a second derivative inversely proportional to $U$; at long wavelengths, where the energy turns out to be proportional to the temperature, a derivative inversely proportional to $U^2$. The simplest expression that comprises the two cases is

$$\frac{d^2 S}{dU^2} = -\frac{k}{U\,(h\nu + U)},$$

which reduces to the first form when $U$ is small compared with $h\nu$ and to the second when it is large. Integrating once and solving for $U$ one obtains

$$U = \frac{h\nu}{e^{h\nu/kT} - 1}, \quad u(\nu, T) = \frac{8\pi h\nu^3}{c^3}\, \frac{1}{e^{h\nu/kT} - 1}.$$

```figura nome=spettro
The energy density, in units proportional to the cube of the temperature. The three laws have the same scale.
```

The formula was therefore born as an interpolation between two known behaviours. The preceding table shows that a different expression, that of Lummer and Eugen Jahnke, represented the data equally well, and Rubens and Kurlbaum justified their preference for Planck by its greater simplicity. It is an example of the condition that philosophers of science call underdetermination, by which a finite set of measurements, each with its own error, is compatible with several laws, and the choice requires further criteria, among them simplicity, which by itself does not ensure the truth of the law chosen. For Planck the formula kept the character of a fortunate guess as long as its reason had not been found.

The experiment compares the three laws at any temperature.

```esperimento nome=radiazione
```

## The calculation of December {#dicembre}

The reason was sought in the method that Planck had until then avoided. Boltzmann had identified the entropy of a state with the logarithm of the number $W$ of the microscopic configurations that realise it, $S = k \ln W$, and to carry out the count he had sometimes divided the energy into finite parts, to be made infinitely small at the end of the calculation. In the communication of 14 December 1900 Planck considers $N$ resonators of the same frequency, which together possess an energy composed of $P$ equal elements of size $\varepsilon$. Every distribution of the elements among the resonators is a **complexion**, and their number is

$$W = \frac{(N + P - 1)!}{P!\,(N - 1)!}.$$

```figura nome=complessioni
The count in the case of three resonators.
```

When $N$ and $P$ are large the factorials are approximated by Stirling’s formula. Setting $x = P/N = U/\varepsilon$, the entropy of a single resonator is

$$S = k\,[(1 + x)\ln(1 + x) - x \ln x],$$

and the condition $dS/dU = 1/T$ leads to

$$U = \frac{\varepsilon}{e^{\varepsilon/kT} - 1}.$$

Equation (3) and Wien’s law (1) require $U$ to be the product of the frequency and a function of $\nu/T$, and this happens only if the energy element is proportional to the frequency, $\varepsilon = h\nu$. The formula of October is thus recovered.

Everything depends on having kept the element $\varepsilon$ finite, since, if it were made to tend to zero, as Boltzmann’s procedure prescribed, (8) would give $U = kT$ for every frequency. This is the prediction of classical statistical mechanics, according to which the energy is distributed in equal parts among all the oscillators; since the possible frequencies are unlimited, the total energy of the radiation would be infinite.

```figura nome=risonatori
The mean energy of a resonator, in proportion to kT, for five values of the frequency.
```

There was moreover an independent check on the derivation. From the measurements of radiation Planck obtained $h = 6.55 \cdot 10^{-27}$ erg·s and $k = 1.346 \cdot 10^{-16}$ erg/K. The constant $k$ is the ratio between the gas constant, known from chemistry, and the number of molecules contained in a mole, which was therefore

$$\frac{8.31 \cdot 10^{7}}{1.346 \cdot 10^{-16}} \approx 6.17 \cdot 10^{23}.$$

Dividing by this number the charge carried by a mole in electrolysis one obtained the elementary charge, $4.69 \cdot 10^{-10}$ electrostatic units, just over 2% below the present value. The estimates that Planck cites, by Franz Richarz and by Joseph John Thomson, were 1.29 and 6.5 in the same units, and he claimed for his own value a precision much higher than that of any earlier determination. The spectrum of a cavity thus provided the charge of the electron, and the convergence of such distant phenomena was a much stronger argument in favour of the theory than the agreement with the spectrum from which it had been obtained.

## What was discovered, and by whom {#scoperta}

Textbooks often give 14 December 1900 as the birth of quantum theory, and attribute to Planck the hypothesis that the energy of the resonators can take only values that are multiples of $h\nu$. The text of the communication is less explicit, since Planck calls the introduction of finite elements the essential point of the calculation, but adds that, if the ratio between the total energy and $\varepsilon$ is not an integer, a nearby integer will be taken for $P$, a remark difficult to reconcile with the idea that the intermediate values are forbidden. Historians have proposed different interpretations of it, summarised below.

| Author | Interpretation of what Planck did in 1900 |
|---|---|
| Martin Klein, 1962 | the energy of the resonators is quantised, that of the radiation remains continuous |
| Thomas Kuhn, 1978 | the energy remains continuous; the discontinuity is introduced by Einstein and by Ehrenfest in 1906 |
| Allan Needell, 1980 | the behaviour of the single resonator is deliberately left undetermined |
| Olivier Darrigol, 2001 | the energy elements serve the count, and do not imply a physical discontinuity |

The classification is the one proposed by Darrigol, and it does not accommodate the position of Jochen Büttner, Jürgen Renn and Matthias Schemmel, according to whom the very question whether in 1900 Planck had gone beyond classical physics is ill posed.

The disagreement concerns in part the documents and in part the very concept of discovery. In an article of 1962 Kuhn had distinguished discoveries of an object already predicted, which can be dated, from those in which the observation precedes the concepts needed to describe it: the latter comprise both the recognition *that* something exists and the understanding of *what* it is, and they therefore extend over time and over several people. The example that he discusses is oxygen, isolated by Joseph Priestley and interpreted by Antoine Lavoisier. Applied to the quantum, the distinction orders the facts plausibly: in 1899 the constant appears, in October 1900 the law, in December a calculation that requires finite elements, and only later the physical meaning of that finiteness.

The import of the hypothesis was recognised gradually, beginning with Albert Einstein, who in 1905 attributed a discrete structure to radiation itself, and the following year observed that Planck’s theory presupposed it without stating so. He also pointed out its inconsistency: relation (3) is deduced from electromagnetism, in which the energy of a resonator varies continuously, while (6) supposes it composed of finite elements. Planck accepted the quantisation of the resonators in 1908, and modified it again in 1911. Between 1911 and 1912 Paul Ehrenfest and Henri Poincaré proved, independently, a stronger result: with very weak hypotheses, the finiteness of the total energy and the form of the observed spectrum impose a discontinuity. While in 1900 the quantum was a hypothesis sufficient to deduce the law, after 1912 it was known that, granted those premises, no theory without discontinuity could have reproduced it.

The most widespread account presents a different order, according to which Planck solved the “ultraviolet catastrophe”, that is, the infinite energy predicted by classical physics, but the chronology rules this out. The note that Lord Rayleigh published in June 1900 contained an exponential factor that eliminated the divergence; the complete classical prediction was formulated in 1905, by Rayleigh, James Jeans and Einstein; the expression is due to Ehrenfest, in 1911. A reconstruction of this kind arranges the events according to their logical connection, and is legitimate as an exposition of the theory. If it is taken for a description of the facts, problems that had not yet arisen are attributed to the authors, and one overlooks that a correct law was deduced from mutually conflicting premises, and that the understanding of what had been proved followed the proof by some years.

## The classical counterpart {#classico}

Planck’s count can be expressed entirely in terms of information theory. A complexion is described by a string of $N + P - 1$ digits, which contains a digit 1 for every element of energy and a digit 0 for every passage to the next resonator, and (6) is the number of such strings. To indicate which complexion has occurred one needs $\log_2 W$ bits; in the case of three resonators and three elements they are about 3.3. The entropy

$$S = k \ln W = (k \ln 2)\, \log_2 W$$

is the same quantity expressed in thermodynamic units, and the factor $k \ln 2$ is the one that appears in Landauer’s principle, set out in module 0.

From this there also emerges the meaning that the finiteness of $\varepsilon$ has for information. If the energy of an oscillator varied continuously, the number of its states would be infinite, and the same would hold for the information needed to specify one of them; classical statistical mechanics avoided the difficulty by considering only differences of entropy, while with finite elements the states below an assigned energy can be counted. A superconducting qubit depends on this circumstance: at 15 millikelvin and at a frequency of 5 gigahertz the ratio $h\nu/kT$ is about 16, (5) gives a negligible thermal energy, and the two lowest levels remain distinct enough to represent 0 and 1, as will be seen in module 1.

## Question: The constant before the quantum {#costante}

The constant $h$ appears with an almost exact numerical value in May 1899. Explain in what sense it was already known and in what sense it was not, and say whether its appearance can be regarded as the date of birth of quantum theory.

```risposta
In 1899 the constant was known as a number: it fixed the scale of frequencies in Wien’s law, and could be measured without any hypothesis on the nature of energy. What was missing was the exact law in which it appears and the relation $\varepsilon = h\nu$, which gives it the meaning of a limit to the division of energy.

To regard that date as the beginning of the theory would mean identifying a concept with the value of a parameter. The same symbol was in fact retained while the theory containing it changed, and with it what the symbol refers to. An alternative answer is defensible: whoever holds that a universal constant has a meaning independent of the theory may maintain that Planck had discovered it, and was unaware of its consequences.
```

## Question: Two formulas for the same data {#semplicita}

The formulas of Planck and of Lummer and Jahnke represented the measurements with comparable precision. Indicate which reasons justified the choice of the former in October 1900 and which were added later.

```risposta
In October the only available argument was simplicity, explicitly invoked by Rubens and Kurlbaum. It is a reasonable criterion for research, since a formula with fewer parameters is more easily exposed to refutation, and it has no demonstrative value.

In December two others were added. Planck’s formula was deduced from a general hypothesis, while the other remained an empirical rule, and its constants determined quantities unrelated to radiation, Avogadro’s number and the elementary charge, which could be measured in another way. The agreement with independent determinations, which was consolidated in the following decade, distinguishes a well-founded law from a good interpolation.
```

## Question: Premises in conflict {#contrasto}

The derivation of 1900 combines a relation that presupposes a continuous energy with a count that supposes it divided into elements. From contradictory premises any conclusion can be deduced. Explain why the result nevertheless keeps a value.

```risposta
The objection holds for a theory understood as a closed deductive system, whereas in practice the two premises were used in distinct parts of the argument, and nobody drew arbitrary consequences from them. John Norton showed in 1987 that the law can be obtained from a narrower set of hypotheses, free from contradiction: relation (3) requires only some consequences of electromagnetism, which can be assumed without accepting its entire description of the resonator.

The inconsistency also had a positive function, because it indicated where classical physics had to be modified. The same method will be applied deliberately by Niels Bohr in his model of the atom, the subject of the following lesson.
```
