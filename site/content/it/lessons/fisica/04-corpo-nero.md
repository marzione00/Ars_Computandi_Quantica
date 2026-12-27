---
titolo: Il corpo nero e la costante di Planck
obiettivo: Ricostruire l’origine della formula di Planck e discutere che cosa significhi attribuire una scoperta a una data e a una persona.
simbolo: spettro
fonti: G. Kirchhoff, Über das Verhältniss zwischen dem Emissionsvermögen und dem Absorptionsvermögen der Körper für Wärme und Licht, 1860 | Lord Rayleigh, Remarks upon the Law of Complete Radiation, 1900 | M. Planck, Zur Theorie des Gesetzes der Energieverteilung im Normalspectrum, 1900 | H. Rubens, F. Kurlbaum, On the Heat-Radiation of Long Wave-Length Emitted by Black Bodies at Different Temperatures, 1901 | A. Einstein, Zur Theorie der Lichterzeugung und Lichtabsorption, 1906 | M. J. Klein, Max Planck and the Beginnings of the Quantum Theory, 1962 | T. S. Kuhn, Historical Structure of Scientific Discovery, 1962 | T. S. Kuhn, Black-Body Theory and the Quantum Discontinuity, 1978 | J. D. Norton, The Logical Inconsistency of the Old Quantum Theory of Black Body Radiation, 1987 | J. D. Norton, The Determination of Theory by Evidence, 1993 | O. Darrigol, The Historians’ Disagreements over the Meaning of Planck’s Quantum, 2001 | D. Hoffmann, On the Experimental Context of Planck’s Foundation of Quantum Theory, 2001 | A. Duncan, M. Janssen, Quantization Conditions, 2020
---
La teoria cinetica, esposta nella lezione precedente, aveva ricondotto il calore al moto disordinato delle molecole, e la probabilità vi interveniva come espressione di una conoscenza incompleta. Un corpo caldo scambia però energia anche con la luce, e intorno alla metà dell’Ottocento rimaneva da stabilire se la radiazione possedesse, al pari di un gas, uno stato di equilibrio descrivibile in termini generali. La questione apparteneva alla termodinamica e sembrava estranea alla costituzione della materia. La sua soluzione condusse, nell’arco di quarant’anni, alla prima costante della teoria quantistica, e il modo in cui vi condusse è ancora oggetto di discussione fra gli storici. Questa lezione segue entrambe le vicende, quella della formula e quella della sua interpretazione.

## Una funzione universale {#universale}

Ogni corpo emette radiazione e assorbe una parte di quella che riceve. Fra il 1859 e il 1860 Gustav Kirchhoff dimostrò che il rapporto fra le due capacità è lo stesso per tutti i corpi, a parità di frequenza e di temperatura. Se così non fosse, due corpi di materiale diverso, racchiusi in un recipiente e inizialmente alla stessa temperatura, potrebbero scambiarsi calore fino a creare un dislivello termico senza che alcun lavoro venga compiuto, in contrasto con il secondo principio della termodinamica. Il rapporto è dunque una funzione universale della frequenza $\nu$ e della temperatura $T$.

Si chiama **corpo nero** un corpo che assorbe tutta la radiazione che riceve. Per un corpo siffatto l’emissione coincide con la funzione di Kirchhoff, e conviene descriverla mediante la densità $u(\nu, T)$, l’energia per unità di volume e di frequenza della radiazione in equilibrio con esso. Il risultato di Kirchhoff garantiva l’esistenza della funzione e ne lasciava ignota la forma, la cui ricerca appariva importante perché una grandezza indipendente da ogni sostanza particolare doveva esprimere una proprietà generale della natura.

La termodinamica permise di restringere le possibilità. Nel 1884 Ludwig Boltzmann ne dedusse che l’energia totale cresce con la quarta potenza della temperatura, come Josef Stefan aveva ricavato cinque anni prima dalle misure. Nel 1893 Wilhelm Wien mostrò che la funzione di due variabili si riduce a una funzione $F$ di una sola:

$$u(\nu, T) = \nu^3\, F\!\left(\frac{\nu}{T}\right).$$

Conoscere lo spettro a una temperatura equivale dunque a conoscerlo a tutte, ma oltre questo punto i principi generali non consentono di procedere, e la determinazione di $F$ richiede un’ipotesi sul meccanismo dell’emissione oppure una misura.

## Le misure di Berlino {#misure}

La misura presupponeva un corpo nero, che in natura non esiste. Il problema fu affrontato alla Physikalisch-Technische Reichsanstalt di Berlino, l’istituto di metrologia fondato nel 1887, dove la ricerca di un campione affidabile di intensità luminosa portò a studiare la radiazione termica con una precisione prima sconosciuta. Nel 1895 Wien e Otto Lummer proposero di realizzare il corpo nero come una cavità dalle pareti a temperatura uniforme, osservata attraverso un piccolo foro, secondo un’idea contenuta già nel lavoro di Kirchhoff.

```figura nome=cavita
Una cavità con un foro. La parte assorbita a ogni incontro con la parete, l’80%, è scelta come esempio.
```

Nel 1896 Wien propose per la funzione incognita una forma esponenziale, che nella notazione attuale si scrive

$$u(\nu, T) = \frac{8\pi h \nu^3}{c^3}\, e^{-h\nu/kT},$$

dove $c$ è la velocità della luce e $h$ e $k$ sono due costanti. Le misure disponibili, limitate al vicino infrarosso, la confermavano. Max Planck si dedicò alla sua dimostrazione a partire dal 1897, con un obiettivo che oltrepassava lo spettro: egli sperava di ricavare dall’elettromagnetismo l’irreversibilità dei fenomeni termici, evitando il ricorso alla probabilità che Boltzmann aveva ritenuto necessario. Poiché la funzione universale è indipendente dal materiale, era lecito immaginare le pareti composte dagli oscillatori più semplici, i **risonatori**, cariche elettriche che vibrano ciascuna a una sola frequenza. Se $U$ è l’energia media di un risonatore, l’elettromagnetismo fornisce la relazione

$$u(\nu, T) = \frac{8\pi\nu^2}{c^3}\, U(\nu, T),$$

che trasferisce il problema dalla radiazione alla materia.

Il 18 maggio 1899 Planck presentò una derivazione della (2), insieme ai valori numerici delle due costanti che vi compaiono. Una di esse, che egli indicava con $b$, valeva $6{,}885 \cdot 10^{-27}$ erg·s, ed è la grandezza oggi chiamata costante di Planck. Il suo ingresso nella fisica precedette quindi di un anno e mezzo quello dei quanti, e avvenne come parametro di una legge che si sarebbe dimostrata inesatta. Planck la propose, con la velocità della luce e la costante di gravitazione, come fondamento di unità di misura indipendenti da ogni convenzione umana.

Fra il febbraio e il novembre dello stesso anno Lummer ed Ernst Pringsheim segnalarono scostamenti crescenti, e infine sistematici, dalla legge di Wien alle lunghezze d’onda maggiori. L’inadeguatezza della legge fu accertata nell’autunno del 1900, quando Heinrich Rubens e Ferdinand Kurlbaum misurarono fino a 1500 °C l’intensità di una radiazione di 51,2 micrometri, isolata per riflessioni successive su cristalli di salgemma. La tabella riporta una parte dei loro dati, espressi come deviazione dello strumento rispetto a 20 °C, accanto alle previsioni che gli autori calcolarono da quattro formule, tutte adattate al valore misurato a 1000 °C.

| Temperatura | Osservata | Wien | Rayleigh | Lummer e Jahnke | Planck |
|---|---|---|---|---|---|
| −188 °C | −20,6 | −107,5 | −19 | −24,5 | −21,9 |
| 250 °C | 31,0 | 63,5 | 28,5 | 31 | 30,4 |
| 500 °C | 64,5 | 96 | 62,5 | 65,5 | 63,8 |
| 1000 °C | 132 | 132 | 132 | 132 | 132 |
| 1500 °C | 196,8 | 147,5 | 202 | 198 | 200 |

```figura nome=isocromatica
Le misure a 51,2 micrometri e tre previsioni, ricalcolate con il valore attuale delle costanti; le differenze rispetto alla tabella originale sono di pochi millimetri.
```

## L’interpolazione di ottobre {#ottobre}

Secondo un ricordo di Georg Hettner, allievo di Rubens, Planck apprese il risultato in occasione di una visita ricevuta il 7 ottobre, e trovò la nuova formula in pochi giorni. La presentò il 19 ottobre, nella stessa seduta in cui Kurlbaum riferì sulle misure. Il ragionamento riguardava l’entropia $S$ di un risonatore, legata all’energia dalla relazione $dS/dU = 1/T$. Alla legge di Wien corrisponde una derivata seconda inversamente proporzionale a $U$; alle grandi lunghezze d’onda, dove l’energia risulta proporzionale alla temperatura, una derivata inversamente proporzionale a $U^2$. L’espressione più semplice che comprenda i due casi è

$$\frac{d^2 S}{dU^2} = -\frac{k}{U\,(h\nu + U)},$$

la quale si riduce alla prima forma quando $U$ è piccola rispetto a $h\nu$ e alla seconda quando è grande. Integrando una volta e risolvendo rispetto a $U$ si ottiene

$$U = \frac{h\nu}{e^{h\nu/kT} - 1}, \quad u(\nu, T) = \frac{8\pi h\nu^3}{c^3}\, \frac{1}{e^{h\nu/kT} - 1}.$$

```figura nome=spettro
La densità di energia, in unità proporzionali al cubo della temperatura. Le tre leggi hanno la stessa scala.
```

La formula nacque pertanto come interpolazione fra due comportamenti noti. La tabella precedente mostra che un’espressione differente, quella di Lummer ed Eugen Jahnke, rappresentava i dati altrettanto bene, e Rubens e Kurlbaum motivarono la preferenza per Planck con la maggiore semplicità. È un esempio della condizione che i filosofi della scienza chiamano sottodeterminazione, per la quale un insieme finito di misure, ciascuna con il proprio errore, è compatibile con più leggi, e la scelta richiede criteri ulteriori, fra i quali la semplicità, che da sola non assicura la verità della legge prescelta. Per Planck la formula conservava il carattere di una congettura fortunata finché non se ne fosse trovata la ragione.

L’esperimento confronta le tre leggi a una temperatura qualsiasi.

```esperimento nome=radiazione
```

## Il calcolo di dicembre {#dicembre}

La ragione fu cercata nel metodo che Planck aveva fino ad allora evitato. Boltzmann aveva identificato l’entropia di uno stato con il logaritmo del numero $W$ delle configurazioni microscopiche che lo realizzano, $S = k \ln W$, e per eseguire il conteggio aveva talvolta diviso l’energia in parti finite, da rendere infinitamente piccole alla fine del calcolo. Nella comunicazione del 14 dicembre 1900 Planck considera $N$ risonatori della stessa frequenza, che possiedono insieme un’energia composta di $P$ elementi uguali di grandezza $\varepsilon$. Ogni ripartizione degli elementi fra i risonatori è una **complessione**, e il loro numero è

$$W = \frac{(N + P - 1)!}{P!\,(N - 1)!}.$$

```figura nome=complessioni
Il conteggio nel caso di tre risonatori.
```

Quando $N$ e $P$ sono grandi i fattoriali si approssimano con la formula di Stirling. Posto $x = P/N = U/\varepsilon$, l’entropia di un singolo risonatore risulta

$$S = k\,[(1 + x)\ln(1 + x) - x \ln x],$$

e la condizione $dS/dU = 1/T$ conduce a

$$U = \frac{\varepsilon}{e^{\varepsilon/kT} - 1}.$$

La (3) e la legge di Wien (1) richiedono che $U$ sia il prodotto della frequenza per una funzione di $\nu/T$, e ciò accade soltanto se l’elemento di energia è proporzionale alla frequenza, $\varepsilon = h\nu$. Si ritrova così la formula di ottobre.

Tutto dipende dall’avere mantenuto finito l’elemento $\varepsilon$, poiché, se lo si facesse tendere a zero, come prescriveva il procedimento di Boltzmann, la (8) darebbe $U = kT$ per ogni frequenza. Questa è la previsione della meccanica statistica classica, secondo la quale l’energia si distribuisce in parti uguali fra tutti gli oscillatori; poiché le frequenze possibili sono illimitate, l’energia complessiva della radiazione risulterebbe infinita.

```figura nome=risonatori
L’energia media di un risonatore, in rapporto a kT, per cinque valori della frequenza.
```

Della derivazione esisteva inoltre un controllo indipendente. Dalle misure di radiazione Planck ricavò $h = 6{,}55 \cdot 10^{-27}$ erg·s e $k = 1{,}346 \cdot 10^{-16}$ erg/K. La costante $k$ è il rapporto fra la costante dei gas, nota dalla chimica, e il numero di molecole contenute in una mole, che risultava quindi

$$\frac{8{,}31 \cdot 10^{7}}{1{,}346 \cdot 10^{-16}} \approx 6{,}17 \cdot 10^{23}.$$

Dividendo per questo numero la carica trasportata da una mole nell’elettrolisi si otteneva la carica elementare, $4{,}69 \cdot 10^{-10}$ unità elettrostatiche, inferiore di poco più del 2% al valore attuale. Le stime che Planck cita, di Franz Richarz e di Joseph John Thomson, erano 1,29 e 6,5 nelle stesse unità, ed egli rivendicò per il proprio valore una precisione molto superiore a ogni determinazione precedente. Lo spettro di una cavità forniva dunque la carica dell’elettrone, e la convergenza di fenomeni tanto lontani costituiva un argomento a favore della teoria assai più forte dell’accordo con lo spettro dal quale essa era stata ricavata.

## Che cosa fu scoperto, e da chi {#scoperta}

I manuali indicano spesso nel 14 dicembre 1900 la nascita della teoria quantistica, e attribuiscono a Planck l’ipotesi che l’energia dei risonatori possa assumere soltanto valori multipli di $h\nu$. Il testo della comunicazione è meno esplicito, giacché Planck chiama l’introduzione di elementi finiti il punto essenziale del calcolo, ma aggiunge che, se il rapporto fra l’energia totale ed $\varepsilon$ non è intero, si prenderà per $P$ un intero vicino, avvertenza difficile da conciliare con l’idea che i valori intermedi siano vietati. Gli storici ne hanno proposto interpretazioni diverse, riassunte di seguito.

| Autore | Interpretazione dell’operato di Planck nel 1900 |
|---|---|
| Martin Klein, 1962 | l’energia dei risonatori è quantizzata, quella della radiazione resta continua |
| Thomas Kuhn, 1978 | l’energia resta continua; la discontinuità è introdotta da Einstein e da Ehrenfest nel 1906 |
| Allan Needell, 1980 | il comportamento del singolo risonatore è lasciato deliberatamente indeterminato |
| Olivier Darrigol, 2001 | gli elementi di energia servono al conteggio, e non implicano una discontinuità fisica |

La classificazione è quella proposta da Darrigol, e vi sfugge la posizione di Jochen Büttner, Jürgen Renn e Matthias Schemmel, secondo i quali è mal posta la domanda stessa se nel 1900 Planck avesse oltrepassato la fisica classica.

La divergenza riguarda in parte i documenti e in parte il concetto stesso di scoperta. In un articolo del 1962 Kuhn aveva distinto le scoperte di un oggetto già previsto, che si lasciano datare, da quelle in cui l’osservazione precede i concetti necessari a descriverla: queste ultime comprendono sia il riconoscere *che* qualcosa esiste sia il comprendere *che cosa* sia, e si estendono perciò nel tempo e fra più persone. L’esempio che egli discute è l’ossigeno, isolato da Joseph Priestley e interpretato da Antoine Lavoisier. Applicata al quanto, la distinzione ordina i fatti in modo plausibile: nel 1899 compare la costante, nell’ottobre del 1900 la legge, in dicembre un calcolo che richiede elementi finiti, e soltanto in seguito il significato fisico di quella finitezza.

La portata dell’ipotesi fu riconosciuta gradualmente, a partire da Albert Einstein, che nel 1905 attribuì alla radiazione stessa una struttura discreta, e l’anno successivo osservò che la teoria di Planck la presupponeva senza dichiararlo. Egli ne indicò anche l’incoerenza: la relazione (3) è dedotta dall’elettromagnetismo, nel quale l’energia di un risonatore varia con continuità, mentre la (6) la suppone composta di elementi finiti. Planck accettò la quantizzazione dei risonatori nel 1908, e la modificò di nuovo nel 1911. Fra il 1911 e il 1912 Paul Ehrenfest e Henri Poincaré dimostrarono, indipendentemente, un risultato più forte: con ipotesi assai deboli, la finitezza dell’energia totale e la forma dello spettro osservato impongono una discontinuità. Mentre nel 1900 il quanto era un’ipotesi sufficiente a dedurre la legge, dopo il 1912 si sapeva che, ammesse quelle premesse, nessuna teoria priva di discontinuità avrebbe potuto riprodurla.

Il racconto più diffuso presenta un ordine diverso, secondo il quale Planck avrebbe risolto la «catastrofe ultravioletta», cioè l’energia infinita prevista dalla fisica classica, ma la cronologia lo esclude. La nota che Lord Rayleigh pubblicò nel giugno del 1900 conteneva un fattore esponenziale che eliminava la divergenza; la previsione classica completa fu formulata nel 1905, da Rayleigh, James Jeans ed Einstein; l’espressione si deve a Ehrenfest, nel 1911. Una ricostruzione di questo genere dispone gli eventi secondo la loro connessione logica, ed è legittima come esposizione della teoria. Se la si prende per una descrizione dei fatti, si attribuiscono agli autori problemi che non si erano ancora posti, e si trascura che una legge corretta fu dedotta da premesse in reciproco contrasto, e che la comprensione di che cosa fosse stato dimostrato seguì la dimostrazione di alcuni anni.

## Il corrispettivo classico {#classico}

Il conteggio di Planck si può esprimere per intero in termini di teoria dell’informazione. Una complessione si descrive con una stringa di $N + P - 1$ cifre, che contiene una cifra 1 per ogni elemento di energia e una cifra 0 per ogni passaggio al risonatore successivo, e la (6) è il numero di tali stringhe. Per indicare quale complessione si sia realizzata occorrono $\log_2 W$ bit; nel caso di tre risonatori e tre elementi sono circa 3,3. L’entropia

$$S = k \ln W = (k \ln 2)\, \log_2 W$$

è la stessa quantità espressa in unità termodinamiche, e il fattore $k \ln 2$ è quello che compare nel principio di Landauer, esposto nel modulo 0.

Ne risulta anche il significato della finitezza di $\varepsilon$ per l’informazione. Se l’energia di un oscillatore variasse con continuità, il numero dei suoi stati sarebbe infinito, e lo stesso varrebbe per l’informazione necessaria a specificarne uno; la meccanica statistica classica evitava la difficoltà considerando soltanto differenze di entropia, mentre con elementi finiti gli stati sotto un’energia assegnata si possono contare. Un qubit superconduttore dipende da questa circostanza: a 15 millikelvin e a una frequenza di 5 gigahertz il rapporto $h\nu/kT$ vale circa 16, la (5) dà un’energia termica trascurabile, e i due livelli inferiori restano distinti abbastanza da rappresentare 0 e 1, come si vedrà nel modulo 1.

## Domanda: La costante prima del quanto {#costante}

La costante $h$ compare con un valore numerico quasi esatto nel maggio del 1899. Si spieghi in quale senso essa fosse già nota e in quale senso non lo fosse, e si dica se la sua comparsa possa essere considerata la data di nascita della teoria quantistica.

```risposta
Nel 1899 la costante era nota come numero: fissava la scala delle frequenze nella legge di Wien, e poteva essere misurata senza alcuna ipotesi sulla natura dell’energia. Mancavano la legge esatta in cui essa figura e la relazione $\varepsilon = h\nu$, che le attribuisce il significato di un limite alla divisione dell’energia.

Considerare quella data come l’inizio della teoria significherebbe identificare un concetto con il valore di un parametro. Lo stesso simbolo fu infatti conservato mentre cambiava la teoria che lo contiene, e con essa ciò a cui il simbolo si riferisce. Una risposta alternativa è difendibile: chi ritenga che una costante universale possieda un significato indipendente dalla teoria può sostenere che Planck l’avesse scoperta, e ne ignorasse le conseguenze.
```

## Domanda: Due formule per gli stessi dati {#semplicita}

Le formule di Planck e di Lummer e Jahnke rappresentavano le misure con precisione paragonabile. Si indichi quali ragioni giustificassero la scelta della prima nell’ottobre del 1900 e quali si aggiunsero in seguito.

```risposta
In ottobre il solo argomento disponibile era la semplicità, invocata esplicitamente da Rubens e Kurlbaum. Si tratta di un criterio ragionevole per la ricerca, poiché una formula con meno parametri si espone più facilmente alla smentita, e privo di valore dimostrativo.

In dicembre se ne aggiunsero altri due. La formula di Planck si deduceva da un’ipotesi generale, mentre l’altra rimaneva una regola empirica, e le sue costanti determinavano grandezze estranee alla radiazione, il numero di Avogadro e la carica elementare, che si potevano misurare in altro modo. L’accordo con determinazioni indipendenti, che si consolidò nel decennio successivo, distingue una legge fondata da una buona interpolazione.
```

## Domanda: Premesse in contrasto {#contrasto}

La derivazione del 1900 combina una relazione che presuppone un’energia continua con un conteggio che la suppone divisa in elementi. Da premesse contraddittorie si può dedurre qualunque conclusione. Si spieghi perché il risultato conservi ciononostante un valore.

```risposta
L’obiezione vale per una teoria intesa come sistema deduttivo chiuso, laddove nella pratica le due premesse erano impiegate in parti distinte del ragionamento, e nessuno ne traeva conseguenze arbitrarie. John Norton ha mostrato nel 1987 che la legge si ricava da un insieme più ristretto di ipotesi, prive di contraddizione: la relazione (3) richiede soltanto alcune conseguenze dell’elettromagnetismo, che si possono assumere senza accettarne l’intera descrizione del risonatore.

L’incoerenza ebbe anche una funzione positiva, perché indicò dove la fisica classica dovesse essere modificata. Il modello atomico di Niels Bohr, oggetto della lezione seguente, applicherà deliberatamente lo stesso metodo.
```
