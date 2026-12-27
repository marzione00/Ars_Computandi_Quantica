---
titolo: Dal limite classico alla risorsa quantistica
obiettivo: Valutare in quale senso la fisica classica sia contenuta in quella quantistica e come i limiti della seconda siano divenuti strumenti.
simbolo: crescita
fonti: P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik, 1927 | G. Bachelard, La philosophie du non, 1940 | T. S. Kuhn, The Structure of Scientific Revolutions, 1962 | H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | H. R. Post, Correspondence, Invariance and Heuristics, 1971 | R. P. Feynman, Simulating Physics with Computers, 1982 | W. K. Wootters, W. H. Zurek, A Single Quantum Cannot Be Cloned, 1982 | S. Wiesner, Conjugate Coding, 1983 | D. Deutsch, Quantum Theory, the Church-Turing Principle and the Universal Quantum Computer, 1985 | W. H. Zurek, Decoherence and the Transition from Quantum to Classical, 1991 | N. P. Landsman, Between Classical and Quantum, 2007 | D. Kaiser, How the Hippies Saved Physics, 2011
---
Le lezioni precedenti hanno esaminato quali presupposti della fisica classica siano stati abbandonati nel passaggio a quella quantistica: la continuità dell’energia, le orbite, i valori simultanei, una almeno delle ipotesi di Bell. Quest’ultima lezione affronta due questioni conclusive. La prima riguarda il verso opposto, e chiede come la fisica classica, che continua a descrivere con esattezza i pianeti e le macchine, risulti da una teoria che ne contraddice i principi. La seconda riguarda il modo in cui le stesse limitazioni, a partire dagli anni Settanta, siano state riformulate come mezzi per compiere operazioni altrimenti impossibili, dal quale ha origine il calcolo quantistico.

## Il limite {#limite}

La spiegazione più citata è che la meccanica classica si ottiene quando la costante $h$ si può considerare nulla. Poiché $h$ ha un valore fisso, l’enunciato significa che essa è piccola rispetto alle grandezze del problema aventi le stesse dimensioni, come il prodotto della quantità di moto per la distanza. Per un sasso di cento grammi lanciato a dieci metri al secondo la lunghezza d’onda di de Broglie è circa $7 \cdot 10^{-34}$ metri, e nessun effetto di interferenza è rilevabile.

Un risultato più preciso si deve a Paul Ehrenfest, che nel 1927 dimostrò che i valori medi di posizione e quantità di moto soddisfano

$$\frac{d\langle p \rangle}{dt} = \langle F(q) \rangle,$$

che ha l’aspetto della legge di Newton, senza coincidere con essa: quest’ultima richiederebbe $F(\langle q \rangle)$, la forza nel punto medio, mentre il secondo membro è la media della forza. Le due espressioni coincidono se il pacchetto è stretto rispetto alla scala su cui la forza varia, e finché rimane tale. Per un sistema caotico, nel quale piccole distanze crescono in modo esponenziale, l’approssimazione cessa di valere dopo un tempo che cresce soltanto con il logaritmo di $1/h$. L’instabilità classica, studiata nella prima lezione, limita quindi anche la durata per la quale la descrizione classica è valida.

Anche quando il pacchetto è esteso si trova una corrispondenza, di natura statistica.

```figura nome=limite
La distribuzione della posizione di un oscillatore al livello 1, al 6 e al 40, confrontata con quella classica. L’ascissa è misurata in rapporto all’ampiezza del moto classico.
```

Come si vede dalla figura, il limite non consiste in un’uguaglianza raggiunta gradualmente: al crescere del livello le oscillazioni della curva quantistica diventano più fitte e conservano la propria altezza, mentre ad avvicinarsi alla curva classica è la loro media su intervalli piccoli. La matematica del limite è per questo singolare, e la fisica classica ne emerge insieme a una precisazione su ciò che si decide di non distinguere.

## L’ambiente {#ambiente}

Il limite non basta a spiegare perché, pur ammettendo l’equazione di Schrödinger, per un corpo di qualunque massa, la sovrapposizione di due posizioni distanti, nessuno ne abbia mai osservata una per un oggetto quotidiano. Nel 1970 Dieter Zeh osservò che un corpo macroscopico non è mai isolato, e l’osservazione fu sviluppata da Zurek a partire dal 1981. L’aria e la luce che lo colpiscono ne registrano la posizione, e l’interferenza fra le due alternative diventa inaccessibile, con il meccanismo che il modulo 1 descrive per un qubit.

Il tempo caratteristico, in un modello di corpo soggetto a urti termici, è il tempo di smorzamento del moto moltiplicato per $(\lambda_T / \Delta x)^2$, dove $\Delta x$ è la separazione e $\lambda_T$ la lunghezza d’onda termica del corpo. Per un grammo a temperatura ambiente e una separazione di un centimetro il fattore vale circa $10^{-41}$, e anche con uno smorzamento lungo quanto l’età dell’universo, dell’ordine di $10^{17}$ secondi, si ottiene un tempo inferiore a $10^{-23}$ secondi. La decoerenza spiega quindi perché il mondo appaia classico, e indica che la classicità dipende dalle condizioni più che dalla grandezza: un sistema macroscopico ben protetto, come un circuito superconduttore, può mostrare sovrapposizioni. Essa lascia aperta, come si è visto, la questione dell’esito unico.

## Il rapporto fra le due teorie {#rivoluzione}

La relazione fra le due teorie ha alimentato una discussione sul progresso scientifico. Thomas Kuhn sostenne nel 1962 che le grandi trasformazioni sostituiscono un **paradigma**, l’insieme di concetti, metodi ed esempi condivisi da una comunità, con un altro, e che i due sono **incommensurabili**, privi di una misura comune. Secondo Kuhn la meccanica di Newton non si deduce propriamente da quella relativistica, perché i termini che compaiono nella formula approssimata, come massa e tempo, conservano il significato nuovo. Un argomento simile vale per il caso presente, perché la posizione che figura nella (1) è una media di esiti, e il teorema di Ehrenfest dimostra che le medie seguono approssimativamente una certa equazione; che esista un corpo il quale possieda quella posizione è un’affermazione ulteriore.

Altri autori hanno sottolineato gli elementi di continuità, e in particolare Heinz Post, che nel 1971 formulò un principio di corrispondenza generalizzato: una teoria nuova deve spiegare il successo della precedente, riducendosi a essa nel dominio in cui questa era confermata. L’espressione riprende quella di Bohr, che le aveva dato il significato più ristretto esposto nella quinta lezione. Nella storia esaminata l’accordo con la fisica classica fu comunque un controllo costante, e la struttura algebrica di Hamilton passò quasi immutata nella teoria di Dirac. Gaston Bachelard aveva proposto nel 1940 una descrizione intermedia, sotto il titolo di filosofia del no. La negazione che caratterizza la nuova scienza non respinge la precedente; ne mostra la validità condizionata, come una geometria non euclidea contiene quella di Euclide quale caso particolare. La **rottura** riguarda i concetti ritenuti evidenti, e la continuità le relazioni.

Dal confronto con i fatti si può ricavare che le due posizioni descrivono livelli diversi.

| Che cosa | Nel passaggio |
|---|---|
| forma delle equazioni di Hamilton | conservata, con prodotti che dipendono dall’ordine |
| leggi di conservazione | conservate, anche nei singoli eventi |
| previsioni nel dominio classico | conservate, entro errori calcolabili |
| stato come elenco dei valori di ogni grandezza | abbandonato |
| probabilità come ignoranza di un valore | mantenuta soltanto in alcune interpretazioni |
| composizione dei sistemi per accostamento | sostituita dal prodotto tensoriale |

Chi consideri le prime righe parlerà di continuità, e chi consideri le altre di rivoluzione. La più importante per il calcolo è l’ultima, la cui rilevanza fu riconosciuta con cinquant’anni di ritardo.

## L’impiego dei limiti quantistici {#risorsa}

Nei decenni successivi alla guerra lo studio dei fondamenti fu considerato marginale, e chi vi si dedicava incontrava difficoltà di carriera, sicché la ripresa dell’interesse avvenne per vie indirette. Alla fine degli anni Sessanta Stephen Wiesner, allora studente a New York, si chiese che cosa si potesse fare con uno stato che non può essere letto senza disturbarlo, e concepì banconote impossibili da falsificare; l’articolo fu respinto da una rivista di teoria dell’informazione, e apparve soltanto nel 1983. Charles Bennett, che ne conosceva il contenuto, lo sviluppò con Gilles Brassard nel protocollo BB84. Anche da un errore derivò un risultato importante. All’inizio degli anni Ottanta Nick Herbert propose di trasmettere segnali più veloci della luce copiando un membro di una coppia entangled; per spiegare dove il ragionamento sbagliasse, Wootters e Zurek, e indipendentemente Dennis Dieks, dimostrarono nel 1982 che uno stato ignoto non si può copiare. GianCarlo Ghirardi aveva già esposto l’argomento nella relazione con cui, come revisore, sconsigliava la pubblicazione della proposta.

In ciascuno di questi casi, elencati nella tabella, una proprietà considerata come un limite ha trovato un impiego.

| Proprietà | Formulazione come limite | Impiego |
|---|---|---|
| complementarità | non si possono conoscere due grandezze | chiavi segrete, 1984 |
| impossibilità di copiare | uno stato ignoto non si duplica | denaro e firme quantistiche |
| violazione di Bell | non esistono valori prestabiliti locali | casualità certificata |
| entanglement | le parti non hanno uno stato proprio | teletrasporto, 1993 |
| $2^n$ ampiezze | la simulazione classica è intrattabile | calcolo quantistico |

La simulazione, che occupa l’ultima riga, fu discussa da Richard Feynman nel maggio del 1981, in una relazione tenuta a una conferenza presso il Massachusetts Institute of Technology. Un calcolatore classico che imiti $n$ particelle quantistiche deve aggiornare un numero esponenziale di ampiezze, e se le probabilità vengono simulate estraendo valori locali il teorema di Bell garantisce che i conti non tornano. Feynman trasse dalla difficoltà una proposta: impiegare come calcolatore un sistema quantistico. David Deutsch definì nel 1985 il calcolatore quantistico universale, e lo accompagnò con una tesi, secondo la quale ogni sistema fisico finito può essere simulato perfettamente da una macchina universale che operi con mezzi finiti. La tesi di Church e Turing, enunciata come affermazione sui procedimenti dell’uomo, veniva trasformata in un principio fisico, la cui verità dipende dalle leggi della natura.

```figura nome=passaggio
Le tappe principali della storia esposta in questa parte. L’altezza dei gradini indica soltanto la successione.
```

## Il corrispettivo classico {#classico}

L’informatica aveva utilizzato un limite in questo modo prima della fisica. La crittografia moderna si fonda sulla difficoltà di certi problemi, e l’incapacità degli algoritmi conosciuti di fattorizzare in fretta diventa nel 1977 la garanzia di un cifrario; nella teoria della complessità un’impossibilità dimostrata, o ritenuta tale con buone ragioni, è pertanto un’informazione utilizzabile. L’algoritmo di Shor ha mostrato che la garanzia di RSA era relativa alla fisica classica, e il modulo 8 espone quali limiti l’abbiano sostituita.

Turing definì il calcolo analizzando ciò che una persona può fare con carta e matita, e suppose implicitamente che i simboli siano distinti, stabili e copiabili, cioè dotati delle proprietà dello stato classico esaminate nella prima lezione. Quando queste vengono sostituite da quelle dello stato quantistico, l’insieme delle funzioni calcolabili resta invariato, perché ogni circuito quantistico si può simulare con tempo sufficiente, mentre per alcuni problemi, e per quanto si sa, muta il costo. L’efficienza di un calcolo, a differenza della calcolabilità, dipende quindi dalla teoria fisica che descrive la macchina.

Le conseguenze di questo fatto sono l’argomento dei moduli da 1 a 8, ai quali le due parti seguenti, Algebra e Meccanica, forniscono gli strumenti; il modulo 1 riprende dall’interferenza di una sola particella, e costruisce su di essa la nozione di qubit.

## Domanda: Il significato di «si riduce a» {#riduzione}

Si affermi o si neghi, motivando la risposta, che la meccanica classica è un caso particolare di quella quantistica.

```risposta
L’affermazione è vera per una parte delle previsioni. Per corpi di massa elevata, in interazione con l’ambiente e osservati con strumenti ordinari, la teoria quantistica fornisce gli stessi numeri di quella classica, e indica l’errore che si commette usando la seconda.

Come enunciato generale, tuttavia, essa è inesatta, perché un caso particolare si ottiene assegnando valori ai parametri di una teoria, e nessun valore di $h$ diverso da zero elimina la sovrapposizione. La fisica classica si ricava aggiungendo ipotesi sulle condizioni iniziali, sull’ambiente e sul grado di dettaglio, e per gli esiti unici è necessaria anche un’interpretazione.

Bohr aggiungerebbe che la teoria quantistica presuppone quella classica per descrivere gli apparecchi. Il rapporto fra le due teorie sarebbe allora di dipendenza reciproca, e l’eliminazione di questa circolarità è uno degli obiettivi dichiarati della ricerca sulla decoerenza.
```

## Domanda: Due letture della storia {#letture}

Si scelga un episodio di questa parte e si mostri come lo descriverebbero Kuhn e Lakatos.

```risposta
Si consideri il periodo dal 1922 al 1925. Kuhn vi riconoscerebbe una crisi: le anomalie si accumulano, le regole dell’atomo di Bohr vengono applicate in modo diverso nei diversi laboratori, i protagonisti esprimono sconforto, e la comunità diventa disponibile a mutare i fondamenti. L’adozione della nuova meccanica dipenderebbe anche da fattori estranei alla logica, come l’età degli innovatori e le convinzioni filosofiche.

Lakatos descriverebbe un programma di ricerca divenuto regressivo, incapace di previsioni nuove, sostituito da un altro che spiegava i successi del precedente e ne aggiungeva altri. Il cambiamento sarebbe razionale, e ricostruibile come tale anche se i partecipanti ne ebbero una percezione confusa.

I documenti sostengono una parte di entrambe le descrizioni. Lo sconforto di Pauli e di Born è attestato dalle lettere, e il principio di corrispondenza mostra una continuità di metodo che l’immagine di una rottura completa non coglie.
```

## Domanda: Limite o risorsa {#limite_risorsa}

Si scelga una proprietà della tabella e si discuta se la sua trasformazione in risorsa abbia modificato ciò che se ne comprende.

```risposta
Un esempio è l’entanglement, che nel 1935 Schrödinger riteneva il tratto caratteristico della teoria e presentava come una difficoltà, poiché la conoscenza massima dell’insieme non comprende quella delle parti, e che per cinquant’anni rimase una proprietà qualitativa, presente o assente.

L’impiego nel teletrasporto e nella codifica superdensa rese necessario misurarne la quantità, stabilire quante coppie perfette si possano estrarre da coppie imperfette, distinguere le operazioni che lo creano da quelle che lo consumano. Ne sono derivati concetti assenti dalla discussione precedente, come l’entropia di entanglement, e la scoperta che alcuni circuiti con entanglement massimo si simulano facilmente.

La trasformazione ha quindi accresciuto la conoscenza dell’entanglement, senza però stabilire che cosa esso sia. Una risorsa si può definire con precisione attraverso le operazioni che permette, e questa definizione è compatibile con tutte le interpretazioni della lezione precedente.
```
