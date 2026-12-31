---
titolo: Il problema della misura nelle interpretazioni della meccanica quantistica
obiettivo: Ricavare dalla linearità dell’evoluzione il problema della misura e confrontare le spiegazioni proposte per l’esito registrato dall’apparato.
simbolo: bivio
fonti: E. Schrödinger, Die gegenwärtige Situation in der Quantenmechanik, 1935 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | H. Everett, “Relative State” Formulation of Quantum Mechanics, 1957 | E. P. Wigner, Remarks on the Mind-Body Question, 1961 | G. C. Ghirardi, A. Rimini, T. Weber, Unified Dynamics for Microscopic and Macroscopic Systems, 1986 | T. Maudlin, Three Measurement Problems, 1995 | C. Rovelli, Relational Quantum Mechanics, 1996 | D. Deutsch, The Fabric of Reality, 1997 | C. M. Caves, C. A. Fuchs, R. Schack, Quantum Probabilities as Bayesian Probabilities, 2002 | A. M. Steane, A Quantum Computer Only Needs One Universe, 2003 | M. F. Pusey, J. Barrett, T. Rudolph, On the Reality of the Quantum State, 2012 | D. Frauchiger, R. Renner, Quantum Theory Cannot Consistently Describe the Use of Itself, 2018
---
Nel programma della lezione O.8 i due qubit in esame e i tre qubit ausiliari che registrano le parità della terza colonna del quadrato di Mermin e Peres obbediscono alle stesse leggi di evoluzione. Se si include nella descrizione quantistica anche lo strumento di lettura, occorre spiegare come dalla sua interazione con il registro si giunga alla singola indicazione che lo sperimentatore annota al termine di ciascuna prova.

## La linearità dell’evoluzione e il problema della misura {#misura}

Nella formulazione di von Neumann lo stato di un sistema isolato evolve secondo l’equazione di Schrödinger. Per una misura ideale la regola di Born assegna una probabilità a ciascun esito e il postulato di riduzione specifica lo stato da attribuire al sistema una volta noto il risultato. La distinzione fra i due processi lascia aperta la questione di quali interazioni fisiche giustifichino il ricorso al postulato di riduzione.

Si consideri un apparecchio $A$ predisposto per la lettura di un qubit nella base di calcolo. Quando il qubit si trova in uno degli stati della base, l’interazione lascia inalterato quello stato e ne registra il valore, trasformando $\ket{0}\ket{A}$ in $\ket{0}\ket{A_0}$ e $\ket{1}\ket{A}$ in $\ket{1}\ket{A_1}$. Se il sistema composto è isolato, dalla linearità dell’equazione di Schrödinger segue che

$$(\alpha\ket{0} + \beta\ket{1})\ket{A} \to \alpha\ket{0}\ket{A_0} + \beta\ket{1}\ket{A_1}.$$

Se entrambe le ampiezze sono diverse da zero, nella sovrapposizione finale figurano entrambe le indicazioni dello strumento, ciascuna associata al corrispondente stato del qubit. Nel 1935 Schrödinger illustrò la difficoltà che ne deriva immaginando che il decadimento di un nucleo azionasse un congegno capace di uccidere un gatto chiuso in una cassa. Nella descrizione quantistica dell’insieme, alle due alternative per il nucleo corrispondono due condizioni del gatto, vivo in un termine della sovrapposizione e morto nell’altro.

Nel 1995 Tim Maudlin formulò il problema come un’incompatibilità fra tre tesi. Le prime due affermano che il vettore di stato descrive per intero il sistema fisico e che la sua evoluzione è sempre lineare. Se valgono entrambe, la (1) esaurisce la descrizione dello stato finale. La terza tesi richiede che ciascuna misura abbia un unico esito. Per soddisfarla occorrerebbe poter distinguere nella descrizione finale la prova in cui lo strumento indica 0 da quella in cui indica 1.

```figura nome=trilemma
I tre riquadri rappresentano le tesi del trilemma di Maudlin. Il riquadro che si attenua indica a quale tesi rinunciano, nell’ordine, la teoria di de Broglie e Bohm, le teorie del collasso e l’interpretazione di Everett.
```

Fra queste proposte, i modelli di collasso spontaneo si distinguono per una conseguenza sperimentale. Modificando la legge di evoluzione dello stato, prevedono in determinate condizioni scostamenti misurabili dalle probabilità calcolate con l’equazione di Schrödinger.

## Le posizioni delle particelle nella teoria di de Broglie e Bohm {#bohm}

Nella teoria proposta da de Broglie nel 1927 e sviluppata da Bohm nel 1952, per descrivere una particella occorre specificare, oltre alla funzione d’onda, la posizione $Q$ che essa occupa a un dato istante. Per una particella di massa m priva di spin, in assenza di campo magnetico, la legge che ne determina la velocità è

$$\frac{dQ}{dt} = \frac{h}{2\pi m}\; \mathrm{Im}\, \frac{\nabla\psi}{\psi}.$$

```figura nome=guida
Il tempo cresce da sinistra a destra e l’ordinata indica la posizione trasversale. Ciascuna curva si ottiene integrando la (2) a partire da uno dei punti segnati presso le due fenditure. La linea tratteggiata indica l’asse di simmetria.
```

Nella (2) il simbolo Im indica la parte immaginaria del rapporto fra il gradiente della funzione d’onda e la funzione stessa, valutato nella posizione occupata dalla particella. Nell’esperimento delle due fenditure la particella attraversa una sola apertura, mentre la sua velocità successiva dipende dall’onda proveniente da entrambe.

Per passare dalla traiettoria di una particella alla distribuzione degli arrivi sullo schermo occorre specificare la distribuzione delle posizioni iniziali. Si ha **equilibrio quantistico** quando la densità delle posizioni coincide con il quadrato del modulo della funzione d’onda. Se questa condizione vale all’istante iniziale, la (2) e l’equazione di Schrödinger ne garantiscono la validità a ogni istante successivo.

Anche le particelle che costituiscono l’indice di uno strumento hanno posizioni determinate. Quando ai termini della (1) corrispondono posizioni macroscopicamente distinte dell’indice, la sua configurazione effettiva individua l’esito. Per un sistema di più particelle in uno stato entangled, la velocità di ciascuna può dipendere dalle posizioni simultanee delle altre, anche se molto lontane. Questa dipendenza non locale rende delicata la formulazione relativistica della teoria. In equilibrio quantistico le statistiche osservabili coincidono con quelle ordinarie e rispettano il divieto di trasmettere segnali più veloci della luce.

## La localizzazione spontanea nel modello di Ghirardi, Rimini e Weber {#collasso}

Nel modello di **collasso** spontaneo proposto nel 1986 da GianCarlo Ghirardi, Alberto Rimini e Tullio Weber, detto GRW, l’evoluzione di Schrödinger è interrotta da localizzazioni casuali. Con i parametri scelti dagli autori, per ciascuna particella l’intervallo medio fra due localizzazioni è di $10^{16}$ secondi, circa trecento milioni di anni, e la lunghezza caratteristica della localizzazione è di $10^{-7}$ metri.

Per un indice composto di $10^{23}$ particelle, la somma delle frequenze individuali dà in media una localizzazione ogni $10^{-7}$ secondi. Si supponga che, nelle due posizioni dell’indice, una stessa particella occupi due regioni separate da una distanza molto maggiore della lunghezza di localizzazione. Quando la particella si localizza in una delle due regioni, si riduce drasticamente l’ampiezza dell’intero termine che descrive l’indice nell’altra posizione.

Secondo il modello, in un interferometro la perdita di contrasto delle frange dipende, a parità di isolamento dall’ambiente, dalla composizione dell’oggetto, dalla distanza fra i cammini e dalla durata dell’esperimento. Misurando il contrasto in queste condizioni si possono porre limiti ai parametri del modello. Se i limiti escludessero i valori proposti nel 1986, si avrebbe una falsificazione, nel senso di Popper, di quella particolare versione della teoria.

## Gli stati relativi nell’interpretazione di Everett {#everett}

Nel 1957 Hugh Everett estese la descrizione della (1) all’osservatore che legge lo strumento. In seguito all’interazione, all’indicazione 0 corrisponde uno stato in cui l’osservatore ricorda di aver letto 0 e all’indicazione 1 uno stato in cui ricorda di aver letto 1. L’esito è dunque univoco rispetto a ciascuno stato della memoria, mentre la descrizione complessiva conserva la sovrapposizione.

```figura nome=rami
Si misurano in successione due qubit preparati indipendentemente con ampiezze 3/5 e 4/5. I pesi dei due rami dopo la prima misura sono 9/25 e 16/25. Dopo la seconda, il peso di ciascun ramo è il prodotto dei pesi corrispondenti ai due esiti.
```

Intorno al 1970 Bryce DeWitt diffuse il nome di interpretazione a molti mondi. La scelta della base determina quali termini compaiano nella sovrapposizione. Per identificare i rami che corrispondono a registrazioni distinte occorre spiegare perché una particolare base sia adatta a descrivere la memoria dello strumento. Le formulazioni successive ricorrono alla teoria della decoerenza per individuare gli stati dell’apparecchio che conservano un’indicazione stabile nel corso di letture ripetute.

Una seconda questione riguarda i pesi dei rami. Se ogni esito con ampiezza diversa da zero figura nella descrizione finale, occorre spiegare in quale senso un esito sia più probabile di un altro. David Deutsch e David Wallace hanno cercato di ricavare la regola di Born dai criteri di scelta di un agente razionale. La discussione verte in particolare sulla possibilità di giustificare quei criteri indipendentemente dalla regola che si vuole dedurre.

## Lo stato nella meccanica quantistica relazionale e nel QBismo {#informazione}

Per Carlo Rovelli, che nel 1996 propose la meccanica quantistica **relazionale**, l’interazione fra due sistemi fisici permette di attribuire a una grandezza di uno di essi un valore relativo all’altro. Nella (1) basta che l’apparecchio interagisca con il qubit perché si possa parlare di un esito relativo all’apparecchio. Un terzo sistema che non abbia partecipato all’interazione può ancora descrivere la coppia mediante lo stato entangled.

Nel **QBismo** il riferimento è a un agente che valuta le probabilità delle possibili conseguenze delle proprie azioni. Lo stato quantistico esprime queste valutazioni, che l’agente aggiorna alla luce dell’esito di cui ha esperienza. Fra i precedenti di questa concezione vi è la lettura bayesiana delle probabilità quantistiche esposta nel 2002 da Carlton Caves, Christopher Fuchs e Rüdiger Schack.

Un significato diverso dell’espressione «stato di conoscenza» si incontra nei modelli in cui, come nella meccanica statistica di Gibbs, a ogni preparazione si associa una distribuzione di probabilità su stati fisici sottostanti. Nel 2012 Matthew Pusey, Jonathan Barrett e Terry Rudolph esaminarono tali modelli assumendo che a preparazioni indipendenti corrispondano stati fisici indipendenti. Dimostrarono che, per riprodurre le previsioni quantistiche, le distribuzioni associate a due diversi stati puri devono avere sovrapposizione nulla. Per applicare il teorema a una data interpretazione occorre dunque stabilire quali siano gli stati fisici postulati e come si compongano le preparazioni indipendenti.

## La descrizione dello stato e l’unicità dell’esito {#schema}

| Formulazione | Descrizione del sistema | Trattamento della misura | Unicità dell’esito | Questione da esaminare |
|---|---|---|---|---|
| von Neumann | stato quantistico | riduzione alla lettura | per ogni prova | condizioni di applicazione della riduzione |
| de Broglie e Bohm | onda e posizioni | moto delle particelle dell’indice | per ogni configurazione effettiva | non località della legge del moto |
| GRW | stato soggetto a localizzazioni | collasso spontaneo | con soppressione degli altri termini | limiti sperimentali sui due parametri |
| Everett | stato dell’insieme | evoluzione lineare | rispetto a ciascun ramo | interpretazione dei pesi |
| meccanica relazionale | proprietà relative a un sistema | interazione fisica | rispetto al sistema che interagisce | confronto fra registrazioni |
| QBismo | aspettative dell’agente | aggiornamento delle probabilità | per l’agente che fa l’esperienza | accordo fra agenti |

Il processo di decoerenza si può studiare indipendentemente dalla scelta fra queste interpretazioni. Se le due indicazioni dello strumento lasciano tracce distinguibili nell’ambiente, diventa difficile osservare l’interferenza con misure sul solo insieme formato dal qubit e dall’apparecchio. Per precisare la portata di questo risultato conviene esaminare un caso in cui si conservi il controllo di tutti i sistemi che partecipano alla registrazione.

## L’amico di Wigner e la reversibilità della registrazione {#wigner}

Nel 1961 Eugene Wigner immaginò che un amico, chiuso in un laboratorio, eseguisse una misura e ne leggesse l’esito. Si supponga che la misura riguardi un qubit preparato nello stato $\ket{+}$. Per l’amico che ha letto 0, una seconda misura nella stessa base darà certamente 0. Wigner, che si trova all’esterno, può applicare l’equazione di Schrödinger all’intero laboratorio isolato, includendo nella sovrapposizione anche le registrazioni dell’amico.

Nel programma un secondo qubit rappresenta la memoria dello strumento. La prima porta CNOT correla la memoria al qubit in esame, come nella (1). Finché nessuno legge la memoria e nessuna traccia passa all’ambiente, si può invertire la registrazione applicando una seconda CNOT. La porta H finale permette di verificare se si è recuperato lo stato iniziale del qubit.

```esempio vista=results
// Il circuito verifica la reversibilità di una registrazione su un qubit di memoria.

// Il qubit q rappresenta il sistema in esame.
qubit q;
// Il qubit a rappresenta la memoria inizialmente nello stato zero.
qubit a;
// Il bit c conserva l’esito dell’unica misura del circuito.
bit c;
// La porta H prepara q nello stato più.
h q;
// La prima CNOT correla i valori di q e di a nella base di calcolo.
cx q, a;
// La seconda CNOT riporta la memoria a zero e ripristina lo stato più di q.
cx q, a;
// La porta H trasforma lo stato più nello stato zero.
h q;
// La lettura di q dà 0 con probabilità uno.
c = measure q;
```
```uscita
0 1
```

La memoria tornerebbe a zero anche se fra le due CNOT la si misurasse nella base di calcolo e si trascurasse l’esito. A distinguere i due casi è la misura finale del qubit in esame. Nel programma la seconda CNOT ripristina la sovrapposizione iniziale e si ottiene sempre 0. Se si fosse misurata la memoria, alla porta H arriverebbe uno dei due stati della base e la lettura finale darebbe 0 e 1 con uguale probabilità.

Il confronto permette di verificare la coerenza di due qubit. Rimane aperta la questione posta da Wigner, che all’epoca attribuiva alla coscienza dell’amico un ruolo nella riduzione dello stato.

Nel 2018 Daniela Frauchiger e Renato Renner studiarono un esperimento ideale con due laboratori. Nel loro protocollo ciascun agente applica la teoria quantistica anche ai laboratori altrui per formulare previsioni certe. Se tutti gli agenti fanno proprie le conclusioni certe degli altri e attribuiscono un unico valore a ciascun esito in esame, giungono a conclusioni incompatibili. La discussione verte in particolare sulle condizioni in cui un agente possa adottare la previsione di un altro pur descrivendone quantisticamente il laboratorio.

## Semantica dei programmi e interpretazioni del calcolo quantistico {#classico}

La semantica operazionale di un linguaggio descrive i passi di esecuzione di un programma, mentre una semantica denotazionale può associargli direttamente una funzione dagli ingressi alle uscite. Per un dato linguaggio si può dimostrare, sotto opportune ipotesi, che le due descrizioni concordano sul risultato di ogni calcolo. Nel confronto fra interpretazioni della meccanica quantistica l’accordo sulle distribuzioni degli esiti ha una portata analoga. Resta tuttavia da valutare ciò che ciascuna interpretazione afferma sui processi fisici che avvengono durante il calcolo.

Deutsch ha interpretato l’evoluzione delle componenti di una sovrapposizione nel corso di un algoritmo quantistico come un calcolo distribuito fra i mondi di Everett. Nel 2003 Andrew Steane ha contestato l’identificazione di ciascuna componente con un calcolo autonomo, richiamando l’attenzione sulle operazioni che combinano le ampiezze prima della lettura.

Dal numero dei coefficienti che descrivono lo stato di un registro non si può dedurre quanti processi fisici abbiano luogo. Anche per elencare le probabilità di tutte le configurazioni di $n$ bit classici si scrivono $2^n$ numeri. Nel circuito quantistico l’interferenza fa sì che le probabilità finali dipendano dalle fasi relative fra le ampiezze. Confrontando le probabilità previste per ciascun esito si può verificare in quale misura le diverse descrizioni del calcolo concordino.

## Domanda: Sovrapposizione e valori di una misura {#riconoscere}

Un manuale afferma che «un qubit è contemporaneamente 0 e 1, e la misura lo costringe a scegliere». Si individuino le ipotesi implicite nella frase e si riformuli il passo in termini di previsioni sperimentali.

```risposta
I numeri 0 e 1 designano qui i due esiti possibili di una misura nella base di calcolo. Attribuirli simultaneamente al qubit equivale a trattare i termini di una sovrapposizione come valori posseduti prima della misura. Anche nella descrizione di Everett l’unicità del valore si riferisce a una registrazione in un ramo. Il verbo «scegliere» suggerisce inoltre un processo fisico di selezione che la sola regola delle probabilità lascia indeterminato.

Per formulare la previsione basta specificare la preparazione e la misura. Se un qubit è preparato in uno stato puro, combinazione lineare di $\ket{0}$ e $\ket{1}$, una misura nella base di calcolo dà 0 o 1 con probabilità pari ai quadrati dei moduli dei rispettivi coefficienti.
```

## Domanda: Criteri di scelta fra interpretazioni empiricamente equivalenti {#identiche}

Si confrontino due interpretazioni che forniscono le stesse previsioni sperimentali. Si discuta se il criterio di semplicità consenta di preferirne una e si porti un esempio delle conseguenze che una scelta interpretativa può avere sulla ricerca.

```risposta
Nella teoria di de Broglie e Bohm occorre specificare le posizioni iniziali delle particelle e una legge del moto oltre all’equazione di Schrödinger. Se si misura la semplicità dal numero di leggi fondamentali, la formulazione di Everett può apparire preferibile. Se il criterio riguarda invece la descrizione dell’esito di una singola prova, conoscere la posizione dell’indice permette di identificarlo direttamente nella teoria di Bohm.

Per chi adotta una concezione strumentalista, l’accordo sulle previsioni può bastare a giustificare la scelta della descrizione più conveniente per il calcolo. Chi intende anche stabilire quali entità fisiche esistano dovrà motivare il peso che attribuisce a ciascun criterio.

Sul piano storico, l’interesse di Bell per la teoria di Bohm lo indusse a studiare la località delle teorie a variabili nascoste. Deutsch riconobbe nell’opera di Everett uno dei motivi che lo portarono a formulare la nozione di calcolatore quantistico universale.
```

## Domanda: La decoerenza e lo stato ridotto dell’apparato {#decoerenza_basta}

Si supponga che le due indicazioni dello strumento nella (1) lascino tracce quasi perfettamente distinguibili nell’ambiente. Si precisi in che misura le statistiche ricavate dal qubit e dallo strumento giustifichino l’attribuzione di un esito unico a ciascuna prova.

```risposta
Quando si trascurano i gradi di libertà dell’ambiente, il qubit e lo strumento si descrivono mediante la matrice densità ridotta, definita nella lezione A.10. I termini responsabili dell’interferenza sono proporzionali al prodotto scalare fra gli stati dell’ambiente associati alle due indicazioni. Se le tracce sono quasi perfettamente distinguibili, questo prodotto è prossimo a zero.

Le statistiche delle misure sul qubit e sullo strumento sono allora molto vicine a quelle di una miscela in cui ciascuna prova ha già un esito definito, ignoto a chi osserva. Nel caso limite di tracce ortogonali l’accordo è esatto.

Se l’intero sistema evolve secondo l’equazione di Schrödinger, nella descrizione che include l’ambiente figurano ancora entrambi i termini. L’accordo fra le statistiche locali, anche quando è esatto, lascia quindi indeterminata l’attribuzione di un esito unico a ciascuna prova.
```
