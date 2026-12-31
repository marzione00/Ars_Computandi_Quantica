---
titolo: Il corpo nero e la costante di Planck
obiettivo: Ricostruire la derivazione della legge di Planck e confrontare i criteri con cui gli storici datano l’introduzione del quanto di energia.
simbolo: spettro
fonti: G. Kirchhoff, Über das Verhältniss zwischen dem Emissionsvermögen und dem Absorptionsvermögen der Körper für Wärme und Licht, 1860 | Lord Rayleigh, Remarks upon the Law of Complete Radiation, 1900 | M. Planck, Zur Theorie des Gesetzes der Energieverteilung im Normalspectrum, 1900 | H. Rubens, F. Kurlbaum, On the Heat-Radiation of Long Wave-Length Emitted by Black Bodies at Different Temperatures, 1901 | A. Einstein, Zur Theorie der Lichterzeugung und Lichtabsorption, 1906 | M. J. Klein, Max Planck and the Beginnings of the Quantum Theory, 1962 | T. S. Kuhn, Historical Structure of Scientific Discovery, 1962 | T. S. Kuhn, Black-Body Theory and the Quantum Discontinuity, 1978 | J. D. Norton, The Logical Inconsistency of the Old Quantum Theory of Black Body Radiation, 1987 | J. D. Norton, The Determination of Theory by Evidence, 1993 | O. Darrigol, The Historians’ Disagreements over the Meaning of Planck’s Quantum, 2001 | D. Hoffmann, On the Experimental Context of Planck’s Foundation of Quantum Theory, 2001 | A. Duncan, M. Janssen, Quantization Conditions, 2020
---
Applicato alla radiazione in equilibrio con le pareti di una cavità, il teorema di equipartizione della lezione O.3 assegna a ciascuno degli infiniti modi del campo la stessa energia media, positiva a ogni temperatura superiore allo zero assoluto. La somma diverge, mentre l’energia misurata nella cavità è finita. La distribuzione dell’energia fra le diverse frequenze consente di individuare dove la previsione teorica si discosti dai dati sperimentali.

Quando Max Planck propose la sua legge, nell’ottobre del 1900, il dato sperimentale che richiedeva una spiegazione era lo scarto dalla legge di Wien. Questa legge descriveva lo spettro con grande precisione alle alte frequenze, ma le misure nell’infrarosso lontano rivelavano deviazioni sistematiche.

## Lo spettro del corpo nero e la legge di spostamento di Wien {#universale}

Fra il 1859 e il 1860 Gustav Kirchhoff dimostrò che, all’equilibrio termico, il rapporto fra il potere emissivo di un corpo e la frazione di radiazione incidente che esso assorbe ha lo stesso valore per tutti i materiali. Si supponga infatti che, a una data frequenza, due corpi alla stessa temperatura presentino valori diversi del rapporto. Basterebbe limitare lo scambio di radiazione a una banda stretta intorno a quella frequenza per produrre fra i corpi una differenza di temperatura, in violazione del secondo principio della termodinamica.

Fissate la direzione di propagazione e la polarizzazione, il rapporto dipende dunque soltanto dalla frequenza $\nu$ e dalla temperatura assoluta $T$.

Per un **corpo nero**, che assorbe tutta la radiazione incidente, il potere emissivo coincide con la funzione universale di Kirchhoff. La radiazione in equilibrio con il corpo nero si descrive mediante la densità spettrale di energia $u(\nu, T)$, il cui integrale su un intervallo di frequenze dà l’energia per unità di volume contenuta in quella banda.

Nel 1879 Josef Stefan ricavò dalle misure che l’emissione totale cresce con la quarta potenza della temperatura assoluta. Cinque anni dopo Ludwig Boltzmann dedusse la stessa dipendenza dalla termodinamica della radiazione.

La legge di Stefan e Boltzmann fissa l’emissione complessiva a ciascuna temperatura e lascia da determinare come essa si ripartisca fra le frequenze. A porre un vincolo sulla forma dello spettro fu Wilhelm Wien, che nel 1893 ricondusse il problema alla determinazione di una funzione $F$ di una sola variabile mediante la legge di spostamento

$$u(\nu, T) = \nu^3\, F\!\left(\frac{\nu}{T}\right).$$

Dalla (1) si può ricavare lo spettro a qualunque temperatura una volta che lo si conosca a una temperatura data. La determinazione di $F$ richiede una misura oppure un’ipotesi sul meccanismo dell’emissione.

## La legge di Wien e le misure nell’infrarosso {#misure}

Nel 1895, alla Physikalisch-Technische Reichsanstalt di Berlino, la ricerca di un campione di intensità luminosa indusse Wien e Otto Lummer a riprendere un’idea di Kirchhoff. Per realizzare una sorgente che approssimasse il corpo nero, proposero di osservare l’interno di una cavità a temperatura uniforme attraverso un piccolo foro.

Un raggio entrato dal foro subisce di norma numerose riflessioni, a ciascuna delle quali le pareti assorbono una parte dell’energia incidente. Poiché soltanto una frazione minima dell’energia riesce a uscire, l’apertura si comporta con buona approssimazione come una superficie nera. Attraverso il foro si può osservare la radiazione emessa dalle pareti perturbando di poco l’equilibrio nella cavità.

```figura nome=cavita
Se a ogni riflessione la parete assorbe l’80% dell’energia che riceve, dopo tre riflessioni rimane lo 0,8% dell’energia iniziale. Le frecce uscenti dal foro rappresentano la radiazione termica delle pareti.
```

Nel 1896 Wien propose una legge di distribuzione che soddisfa la (1) e che, nella notazione odierna, si scrive

$$u(\nu, T) = \frac{8\pi h \nu^3}{c^3}\, e^{-h\nu/kT},$$

dove $c$ è la velocità della luce e $h$ e $k$ sono costanti da determinare sperimentalmente. Le misure nel vicino infrarosso concordavano con la (2). Dal 1897 Planck cercò di dedurla dall’elettromagnetismo nella speranza di spiegare anche l’irreversibilità dei processi termici senza ricorrere all’interpretazione statistica di Boltzmann.

Poiché lo spettro è indipendente dal materiale delle pareti, Planck poté scegliere un modello in cui ogni carica si comporta come un oscillatore armonico di frequenza assegnata. Per questi oscillatori, detti **risonatori**, indicò con $U$ l’energia media e ricavò dall’elettromagnetismo la relazione di equilibrio

$$u(\nu, T) = \frac{8\pi\nu^2}{c^3}\, U(\nu, T),$$

che permette di calcolare la densità spettrale una volta nota l’energia media dei risonatori della frequenza considerata.

Il 18 maggio 1899 Planck presentò una derivazione della (2) e una stima delle due costanti. Per quella che oggi porta il suo nome e che allora indicava con $b$ ottenne $6{,}885 \cdot 10^{-27}$ erg·s. Propose inoltre di fondare un sistema di unità naturali sulle costanti della radiazione, sulla velocità della luce e sulla costante di gravitazione. A questo stadio dell’indagine la costante di Planck figurava come parametro della legge di Wien e la sua determinazione lasciava aperta la questione della divisibilità dell’energia.

Nel corso del 1899 Lummer ed Ernst Pringsheim riscontrarono scarti sistematici dalla (2) alle maggiori lunghezze d’onda. Nell’autunno del 1900 Heinrich Rubens e Ferdinand Kurlbaum riuscirono a isolare, mediante riflessioni successive su cristalli di salgemma, una banda intorno a 51,2 micrometri. Tenendo fissa la lunghezza d’onda, misurarono come variava l’intensità della radiazione al crescere della temperatura della sorgente, fino a 1500 °C.

La tabella riproduce parte del confronto pubblicato da Rubens e Kurlbaum dopo la presentazione della formula di Planck. La deviazione dello strumento, espressa in millimetri, è riferita alla lettura a 20 °C. A 1000 °C le quattro formule danno tutte lo stesso valore perché gli autori le adattarono alla misura eseguita a quella temperatura. La loro capacità di riprodurre le osservazioni si giudica quindi dalle altre righe della tabella.

| Temperatura | Deviazione osservata | Wien | Rayleigh | Lummer e Jahnke | Planck |
|---|---|---|---|---|---|
| −188 °C | −20,6 | −107,5 | −19 | −24,5 | −21,9 |
| 250 °C | 31,0 | 63,5 | 28,5 | 31 | 30,4 |
| 500 °C | 64,5 | 96 | 62,5 | 65,5 | 63,8 |
| 1000 °C | 132 | 132 | 132 | 132 | 132 |
| 1500 °C | 196,8 | 147,5 | 202 | 198 | 200 |

A 250 °C la legge di Wien dà 63,5 mm contro i 31,0 mm osservati. A 1500 °C lo scarto ha segno opposto e la previsione è inferiore di quasi 50 mm alla misura. Nella (2), a frequenza fissa, il fattore esponenziale si avvicina all’unità al crescere della temperatura. La densità spettrale tende quindi a un valore finito, mentre la deviazione misurata continua a crescere con andamento pressoché lineare.

```figura nome=isocromatica
I punti indicano le deviazioni misurate a 51,2 micrometri fra 20 e 1500 °C. Le curve di Wien, Rayleigh e Planck sono ricalcolate con i valori odierni delle costanti e differiscono di pochi millimetri dai valori della tabella.
```

## L’interpolazione di Planck dell’ottobre 1900 {#ottobre}

Secondo la testimonianza di Georg Hettner, il suo maestro Rubens comunicò a Planck i risultati delle misure il 7 ottobre 1900. Il 19 ottobre, nella stessa seduta in cui Kurlbaum ne diede notizia, Planck presentò una formula che raccordava l’andamento osservato nell’infrarosso lontano con quello già noto alle frequenze più alte.

Per costruire l’interpolazione Planck studiò la variazione dell’entropia $S$ di un risonatore con l’energia media. Dalla relazione $dS/dU = 1/T$ segue che la derivata seconda dell’entropia si ottiene derivando l’inverso della temperatura rispetto all’energia. In entrambi i regimi la derivata seconda è negativa. Il suo valore assoluto è inversamente proporzionale a $U$ nel regime di validità della (2) e a $U^2$ alle grandi lunghezze d’onda, dove l’energia media cresce in proporzione alla temperatura assoluta. Planck propose per la derivata seconda l’espressione

$$\frac{d^2 S}{dU^2} = -\frac{k}{U\,(h\nu + U)},$$

nel cui denominatore prevale il termine lineare quando $U$ è piccola rispetto a $h\nu$ e quello quadratico nel limite opposto. La costante di integrazione si determina osservando che la derivata prima dell’entropia tende a zero al crescere indefinito della temperatura. Risolvendo rispetto a $U$ e sostituendo il risultato nella (3) si ottiene la **legge di Planck**

$$U = \frac{h\nu}{e^{h\nu/kT} - 1}, \quad u(\nu, T) = \frac{8\pi h\nu^3}{c^3}\, \frac{1}{e^{h\nu/kT} - 1}.$$

```figura nome=spettro
In ascissa figura il rapporto hν/kT, in ordinata la densità per unità di frequenza espressa in unità proporzionali al cubo della temperatura. Per piccoli valori del rapporto la curva di Planck si avvicina a quella dell’equipartizione, per valori grandi a quella di Wien.
```

A 500 °C, contro i 64,5 mm osservati, la formula di Planck dà 63,8 mm e quella di Lummer ed Eugen Jahnke 65,5 mm. Lo scarto è dunque minore per la formula di Planck, ma il confronto si inverte all’ultima riga della tabella. Considerate nel loro insieme, le misure consentivano di attribuire alle due formule una precisione comparabile. Rubens e Kurlbaum motivarono la preferenza per quella di Planck con la sua maggiore semplicità.

Questa situazione, in cui le misure disponibili lasciano aperta la scelta fra più leggi, prende il nome di *sottodeterminazione*. Per discriminare fra le due formule si potevano estendere le misure ad altre regioni dello spettro oppure cercare, per una delle due, una giustificazione teorica che consentisse verifiche indipendenti.

Nell’esperimento la densità spettrale è espressa per unità di lunghezza d’onda. Poiché a intervalli uguali di lunghezza d’onda corrispondono intervalli di frequenza di diversa ampiezza, per passare dalla figura al grafico dell’esperimento occorre trasformare anche la scala delle ordinate. Portando la temperatura da 3000 a 6000 K si può verificare che la lunghezza d’onda del massimo si dimezza.

```esperimento nome=radiazione
```

## Il conteggio delle complessioni nel dicembre 1900 {#dicembre}

Per dare un fondamento teorico alla (5), Planck riprese il metodo statistico di Boltzmann. Se $W$ è il numero di configurazioni microscopiche compatibili con un dato macrostato, l’entropia di quest’ultimo vale $S = k \ln W$. Per contare le configurazioni, Boltzmann aveva talvolta suddiviso l’energia in parti uguali, facendo poi tendere a zero l’energia di ciascuna parte.

Nella comunicazione del 14 dicembre 1900 Planck considera $N$ risonatori della stessa frequenza e ne suddivide l’energia complessiva in $P$ elementi uguali di energia $\varepsilon$. Una **complessione** è una ripartizione degli elementi fra i risonatori, specificata dal numero di elementi che ciascuno riceve.

Per rappresentare una ripartizione si dispongono gli elementi in fila e si inserisce un separatore a ogni passaggio da un risonatore al successivo. Due separatori consecutivi indicano che al risonatore intermedio non spetta alcun elemento. Per lo stesso motivo è ammesso un separatore all’inizio o alla fine della fila. Il numero di complessioni coincide quindi con il numero di modi in cui si possono scegliere le posizioni dei separatori,

$$W = \frac{(N + P - 1)!}{P!\,(N - 1)!}.$$

```figura nome=complessioni
La prima ripartizione assegna due elementi al primo risonatore, uno al secondo e nessuno al terzo. Nell’ultima la stessa energia totale è suddivisa in sei elementi anziché in tre. Le ripartizioni possibili passano così da 10 a 28.
```

Per $N$ e $P$ grandi si calcola il logaritmo della (6) con la formula di Stirling. Dividendo l’entropia complessiva per il numero dei risonatori e ponendo $x = P/N = U/\varepsilon$, si ottiene per l’entropia di un risonatore la formula

$$S = k\,[(1 + x)\ln(1 + x) - x \ln x],$$

dalla quale, derivando rispetto all’energia media e imponendo la condizione di equilibrio $dS/dU = 1/T$, si ricava

$$U = \frac{\varepsilon}{e^{\varepsilon/kT} - 1}.$$

Dal confronto fra la (3) e la legge di spostamento (1) segue che $U$ deve essere il prodotto della frequenza per una funzione del solo rapporto $\nu/T$. Affinché la (8) abbia questa forma, l’elemento di energia deve essere proporzionale alla frequenza. Posto $\varepsilon = h\nu$, si ritrova la legge di ottobre.

Se, seguendo il procedimento di Boltzmann, si fa tendere a zero l’elemento di energia $\varepsilon$, basta arrestare al termine lineare lo sviluppo dell’esponenziale nella (8). Sottraendo l’unità rimane al denominatore il rapporto fra l’energia dell’elemento e l’energia termica. Si ritrova così la previsione dell’equipartizione, $U = kT$ per ogni frequenza. In tal caso la densità spettrale della (3) cresce come il quadrato della frequenza e il suo integrale diverge.

Mantenendo finito l’elemento di energia, come nella (5), alle alte frequenze l’energia media decresce esponenzialmente. Il prodotto per il fattore quadratico della (3) è allora integrabile e l’energia della radiazione per unità di volume rimane finita.

```figura nome=risonatori
Le cinque colonne rappresentano l’energia media in unità di kT per frequenze crescenti da sinistra a destra. Sulla base si leggono i valori iniziali di hν/kT. Nell’ultimo confronto la temperatura raddoppia e ciascun rapporto si dimezza.
```

Il calcolo statistico consentiva di confrontare le misure di radiazione con quelle di elettrolisi. Dallo spettro Planck ricavò $h = 6{,}55 \cdot 10^{-27}$ erg·s e $k = 1{,}346 \cdot 10^{-16}$ erg/K. Poiché il prodotto di $k$ per il numero di molecole in una mole è la costante molare dei gas, già nota, per il numero di Avogadro ottenne

$$\frac{8{,}31 \cdot 10^{7}}{1{,}346 \cdot 10^{-16}} \approx 6{,}17 \cdot 10^{23}.$$

La costante di Faraday misura la carica trasferita nell’elettrolisi per mole di elettroni. Dividendola per il numero di Avogadro, Planck stimò la carica elementare in $4{,}69 \cdot 10^{-10}$ unità elettrostatiche. Le stime di Franz Richarz e di Joseph John Thomson, citate a confronto, erano rispettivamente di 1,29 × 10⁻¹⁰ e 6,5 × 10⁻¹⁰ nelle stesse unità. Le determinazioni successive avrebbero confermato la precisione della stima di Planck, inferiore di poco più del 2% al valore oggi accettato.

## Il significato fisico degli elementi di energia {#scoperta}

Il 14 dicembre 1900, giorno in cui Planck presentò il calcolo delle complessioni, segna per convenzione l’inizio della teoria quantistica. Gli storici discutono se Planck già allora ritenesse che un singolo risonatore potesse assumere soltanto energie multiple di $h\nu$.

Nel descrivere il procedimento Planck insiste sulla necessità di introdurre elementi finiti. Aggiunge però che, se il quoziente fra l’energia totale ed $\varepsilon$ non è intero, si può assumere per $P$ un intero vicino. La possibilità di arrotondare il quoziente ha indotto alcuni storici a distinguere la suddivisione adottata per il conteggio da un vincolo fisico sui valori dell’energia.

| Storico e anno dello studio | Interpretazione della comunicazione del 1900 |
|---|---|
| Martin Klein, 1962 | Planck quantizza l’energia dei risonatori e mantiene continua quella della radiazione. |
| Thomas Kuhn, 1978 | Per Planck l’energia varia con continuità. L’ipotesi della discontinuità nell’energia dei risonatori risale al 1906, con i lavori di Einstein e di Ehrenfest. |
| Allan Needell, 1980 | Planck lascia aperta la questione di come vari l’energia del singolo risonatore. |
| Olivier Darrigol, 2001 | L’uso di elementi finiti nel conteggio è compatibile con interpretazioni diverse della dinamica dei risonatori. |

La tabella segue la ricostruzione di Darrigol. Jochen Büttner, Jürgen Renn e Matthias Schemmel mettono in discussione la distinzione stessa fra fisica classica e fisica quantistica quando la si applica ai problemi che Planck si poneva nel 1900.

La controversia riguarda anche il criterio con cui si attribuisce una scoperta. Nel 1962 Kuhn osservò che, se una teoria ha già previsto l’esistenza di un oggetto, spesso è possibile datarne la scoperta alla prima osservazione. Quando mancano i concetti necessari a interpretare il fenomeno, osservazione e spiegazione possono spettare a studiosi diversi. Kuhn discuteva il caso dell’ossigeno, che Joseph Priestley riuscì a isolare e di cui Antoine Lavoisier chiarì il ruolo nella combustione.

Nel caso dei quanti, alla prima stima della costante nel 1899 seguirono la formulazione della legge spettrale nell’ottobre del 1900 e il calcolo delle complessioni in dicembre. Il significato fisico degli elementi di energia fu oggetto di discussione ancora per oltre un decennio.

Nel 1905 Albert Einstein attribuì alla radiazione stessa una struttura discreta. L’anno seguente osservò che, se si interpreta la (6) come una restrizione sui valori possibili dell’energia dei risonatori, si entra in conflitto con l’elettromagnetismo da cui Planck aveva ricavato la (3). In quella teoria, infatti, l’energia di un risonatore varia con continuità. Planck accolse nel 1908 l’ipotesi della quantizzazione dell’energia dei risonatori e ne modificò la formulazione nel 1911.

Fra il 1911 e il 1912 Ehrenfest e Poincaré esaminarono indipendentemente il problema inverso. Anziché assumere una distribuzione delle energie per dedurne lo spettro, cercarono di stabilire quali distribuzioni fossero compatibili con la legge di Planck. Nelle ipotesi statistiche dei loro calcoli, per riprodurre la legge a tutte le frequenze occorreva ammettere valori discreti dell’energia.

La divergenza che si ricava dal teorema di equipartizione acquistò rilievo dopo il 1900. Nella nota del giugno di quell’anno Lord Rayleigh aveva introdotto un fattore esponenziale che rendeva finita l’energia totale. La previsione classica completa si deve ai lavori di Rayleigh, James Jeans ed Einstein del 1905 e l’espressione «catastrofe ultravioletta» risale a Ehrenfest nel 1911.

Il confronto fra la (5) e la previsione dell’equipartizione chiarisce perché alle alte frequenze il contributo dei singoli modi decresca abbastanza rapidamente da rendere finita l’energia totale. A indurre Planck a modificare la legge di Wien erano state invece le misure alle basse frequenze, nell’infrarosso lontano.

## La codifica delle complessioni e l’entropia {#classico}

Nella figura dei tre risonatori la stringa 11010 rappresenta la prima complessione. Ogni 1 indica un elemento di energia e ogni 0 separa due risonatori consecutivi. Lo zero finale segnala quindi che il terzo risonatore non riceve alcun elemento. In generale una stringa di $N + P - 1$ cifre con il numero prescritto di separatori descrive una sola complessione e la (6) conta tutte le stringhe ammissibili.

In teoria dell’informazione, se le complessioni sono equiprobabili, l’entropia di Shannon della distribuzione è $\log_2 W$ bit. Per le dieci complessioni dell’esempio si ottengono circa 3,3 bit, mentre per assegnare a ciascuna una parola binaria distinta di lunghezza fissa occorrono quattro bit. La relazione con l’entropia termodinamica si legge nell’identità

$$S = k \ln W = (k \ln 2)\, \log_2 W$$

in cui $k \ln 2$ esprime la variazione di entropia termodinamica corrispondente a un bit. Lo stesso fattore compare nel principio di Landauer discusso nel modulo 0.

Con un elemento di energia finito $\varepsilon$ si può contare quanti valori dell’energia di un risonatore cadano sotto una soglia assegnata. Se l’energia varia con continuità, occorre invece specificare con quale risoluzione si intendano distinguere due valori vicini.

Per preparare il qubit superconduttore descritto nel modulo 1 si raffredda il circuito finché l’energia termica è piccola rispetto alla separazione dei due livelli. Per una frequenza di transizione di 5 gigahertz e una temperatura di 15 millikelvin, $h\nu/kT$ vale circa 16. In queste condizioni la (5) assegna a un risonatore della stessa frequenza un’energia termica media trascurabile rispetto alla separazione dei livelli del qubit.

## Domanda: Il significato della costante di Planck nel 1899 {#costante}

Nel maggio del 1899 Planck aveva già ottenuto una stima della costante $h$. Si confronti il ruolo del parametro nella legge di Wien con quello che assume nel conteggio del dicembre 1900 e si precisi quale scoperta si possa datare al 1899.

```risposta
Nel 1899 Planck poteva stimare il parametro a partire dalle misure dello spettro. Il valore così ottenuto dava la scala dell’energia media dei risonatori a una frequenza assegnata. La relazione $\varepsilon = h\nu$ compare nel calcolo del dicembre 1900, dove la costante determina l’energia di ciascuno degli elementi da distribuire fra i risonatori.

Al 1899 si può dunque far risalire la prima determinazione numerica della costante. Se si assume come criterio per datare l’introduzione del quanto l’impiego di elementi finiti nel conteggio, la data pertinente è il dicembre 1900. Se si richiede anche un’affermazione esplicita sui valori fisicamente accessibili a un singolo risonatore, l’istruzione di arrotondare il numero di elementi lascia spazio alle diverse interpretazioni discusse nella lezione.
```

## Domanda: Le misure di Rubens e Kurlbaum e la scelta della legge spettrale {#semplicita}

Per ciascuna delle due formule, quella di Planck e quella di Lummer e Jahnke, si calcolino gli scarti dalle misure a 500 e a 1500 °C. Si spieghi perché il confronto a 1000 °C abbia un diverso valore probatorio e quale ulteriore verifica sia divenuta possibile grazie al calcolo di dicembre.

```risposta
A 500 °C gli scarti in valore assoluto sono di 0,7 mm per Planck e di 1,0 mm per Lummer e Jahnke. A 1500 °C l’ordine si inverte, con scarti rispettivamente di 3,2 e 1,2 mm. A 1000 °C lo scarto è nullo per entrambe le formule perché quella misura è servita a fissarne la scala. Poiché il confronto non favoriva sistematicamente una delle due formule, Rubens e Kurlbaum motivarono la preferenza per quella di Planck con la sua maggiore semplicità.

Il calcolo di dicembre mise in relazione una delle costanti ricavate dallo spettro con il numero di Avogadro. Dalle misure di elettrolisi si poteva allora risalire alla carica elementare e confrontarla con le stime ottenute per altre vie. Questo confronto aveva il vantaggio di impiegare dati indipendenti da quelli usati per determinare la forma della legge spettrale.
```

## Domanda: La continuità dell’energia e il conteggio di Planck {#contrasto}

Si individuino nella derivazione della legge di Planck i passaggi in cui intervengono l’elettromagnetismo classico e il conteggio statistico. Attribuendo agli elementi di energia un significato fisico, si stabilisca quali ipotesi diventino incompatibili e quali relazioni conservino la loro validità.

```risposta
Nell’elettromagnetismo da cui si deduce la (3) il risonatore può acquistare o cedere energia con continuità. Se alle complessioni della (6) si fanno corrispondere tutti e soli gli stati fisicamente accessibili, l’energia di ciascun risonatore può variare soltanto per multipli dell’elemento di energia. Le due descrizioni della dinamica sono dunque incompatibili.

Per ricavare lo spettro si usa però soltanto il rapporto che la (3) stabilisce all’equilibrio fra densità spettrale ed energia media. Nel 1987 John Norton ha mostrato come isolare, entro la vecchia teoria dei quanti, un insieme di ipotesi sufficiente a ricavare la legge di Planck ed esente da questa particolare contraddizione. La ricostruzione di Norton permette di distinguere la relazione fra grandezze medie dalle ipotesi sul moto istantaneo con cui la si era inizialmente giustificata.
```
