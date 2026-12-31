---
titolo: Il limite classico e le applicazioni della teoria quantistica
obiettivo: Precisare in quali condizioni le previsioni quantistiche si approssimano a quelle classiche e ricostruire le origini dell’informazione quantistica.
simbolo: crescita
fonti: P. Ehrenfest, Bemerkung über die angenäherte Gültigkeit der klassischen Mechanik innerhalb der Quantenmechanik, 1927 | G. Bachelard, La philosophie du non, 1940 | T. S. Kuhn, The Structure of Scientific Revolutions, 1962 | H. D. Zeh, On the Interpretation of Measurement in Quantum Theory, 1970 | H. R. Post, Correspondence, Invariance and Heuristics, 1971 | R. P. Feynman, Simulating Physics with Computers, 1982 | W. K. Wootters, W. H. Zurek, A Single Quantum Cannot Be Cloned, 1982 | S. Wiesner, Conjugate Coding, 1983 | D. Deutsch, Quantum Theory, the Church-Turing Principle and the Universal Quantum Computer, 1985 | W. H. Zurek, Decoherence and the Transition from Quantum to Classical, 1991 | N. P. Landsman, Between Classical and Quantum, 2007 | D. Kaiser, How the Hippies Saved Physics, 2011
---
Nel modello della misura discusso nella lezione O.9, l’interazione con il sistema osservato può lasciare l’indice dello strumento in una sovrapposizione di stati localizzati in posizioni diverse. Per la meccanica classica, una volta assegnate la posizione e la velocità iniziali, le forze applicate all’indice ne determinano la traiettoria.

Il confronto con la traiettoria classica riguarda anzitutto il moto del centro di ciascun pacchetto d’onda. Anche quando il centro segue con buona approssimazione la traiettoria prevista, resta da stabilire in quali condizioni si possa osservare l’interferenza fra pacchetti localizzati in posizioni diverse.

## Il teorema di Ehrenfest e il moto di un pacchetto d’onda {#limite}

Una prima stima dell’importanza degli effetti ondulatori si ottiene confrontando la costante di Planck $h$ con un’azione caratteristica del sistema, per esempio il prodotto della quantità di moto per la lunghezza del percorso. Poiché dividendo $h$ per la quantità di moto si ottiene la lunghezza d’onda di de Broglie, il confronto equivale a quello fra due lunghezze. Per un sasso di cento grammi che si sposta a dieci metri al secondo la lunghezza d’onda è di circa $7 \cdot 10^{-34}$ metri, trascurabile anche su un percorso di un millimetro.

Per approssimare il moto di un pacchetto d’onda con una traiettoria occorre inoltre sapere come si sposta il suo centro. Nel 1927 Paul Ehrenfest dimostrò che la derivata temporale della posizione media è pari alla quantità di moto media divisa per la massa e che

$$\frac{d\langle p \rangle}{dt} = \langle F(q) \rangle,$$

dove al secondo membro si calcola la media della forza sulla distribuzione delle posizioni. Applicando la legge di Newton al centro del pacchetto si otterrebbe invece $F(\langle q \rangle)$, la forza nella posizione media. Le due operazioni, calcolare la media e valutare la forza, si possono scambiare per una forza lineare, come quella di richiamo di una molla ideale, qualunque sia la larghezza del pacchetto. Negli altri casi l’approssimazione dipende da quanto la forza si discosta dall’andamento lineare nella regione occupata dal pacchetto.

L’instabilità del moto classico, discussa nella lezione O.1, può limitare la durata di questa approssimazione. Quando le traiettorie vicine si separano esponenzialmente, un pacchetto inizialmente stretto può estendersi in breve tempo a regioni nelle quali la linearizzazione della forza è inadeguata. In una stima semiclassica per un sistema caotico, se si esprime la costante di Planck in unità dell’azione caratteristica del sistema, il tempo di validità cresce soltanto come il logaritmo di $1/h$.

Per l’oscillatore armonico l’equazione del moto della posizione media coincide esattamente con quella classica. Il confronto fra le distribuzioni delle posizioni richiede però di precisare come si esegue l’osservazione. In uno stato stazionario quantistico la posizione media coincide con il centro di oscillazione. La stessa media si ottiene osservando l’oscillatore classico a un istante scelto uniformemente nel periodo, benché sia più probabile trovarlo vicino agli estremi, dove si muove più lentamente.

```figura nome=limite
L’ascissa è la posizione divisa per l’ampiezza dell’oscillazione classica alla stessa energia. Gli estremi del moto classico corrispondono a −1 e +1. La curva azzurra mostra la densità di probabilità quantistica per i livelli 1, 6 e 40, quella color ambra la densità classica.
```

A ciascun intervallo di posizioni che lo strumento distingue dai vicini corrisponde una probabilità, data dall’area sotto la curva fra gli estremi dell’intervallo. Ai livelli più alti la densità quantistica presenta ancora massimi e minimi pronunciati, che si susseguono però a distanze sempre minori. Quando in un intervallo cadono molte oscillazioni, le aree sotto le due curve diventano prossime anche se le altezze in un singolo punto differiscono sensibilmente.

## La decoerenza di una sovrapposizione di posizioni {#ambiente}

Nel confronto fra le due distribuzioni si è tenuto conto della risoluzione dello strumento. Anche con una risoluzione sufficiente a distinguere le frange, l’interferenza fra due pacchetti d’onda può risultare inosservabile per effetto dell’interazione con l’ambiente.

Nella teoria della decoerenza, alla quale contribuirono Dieter Zeh nel 1970 e Wojciech Zurek a partire dal 1981, la luce diffusa da un corpo e le molecole che lo urtano conservano informazioni sulla sua posizione. Quanto meglio le tracce lasciate nell’ambiente permettono di distinguere le due posizioni, tanto minore è il contrasto delle frange osservabili sul solo corpo. Il terzo esempio di Origini permette di seguire questa diminuzione dopo tre interazioni successive.

In un modello di moto browniano quantistico ad alta temperatura, Zurek stima il tempo di decoerenza moltiplicando il tempo di smorzamento del moto per il fattore $(\lambda_T / \Delta x)^2$, dove $\Delta x$ è la distanza fra le due posizioni e $\lambda_T$ la lunghezza d’onda termica del corpo. Per una massa di un grammo a temperatura ambiente e una distanza di un centimetro, il fattore è dell’ordine di $10^{-41}$. Anche assumendo per lo smorzamento un tempo dell’ordine di $10^{17}$ secondi, paragonabile all’età dell’universo, la formula darebbe per la decoerenza meno di $10^{-23}$ secondi.

Il valore numerico risulta da un’estrapolazione del modello. Il confronto fra le due scale di tempo indica che l’interferenza può diventare quasi inosservabile prima che lo smorzamento modifichi sensibilmente il moto. In un circuito superconduttore si cerca di ridurre proprio l’interazione fra l’ambiente e le grandezze che distinguono gli stati del circuito, così da conservarne la coerenza per la durata del calcolo.

## La corrispondenza fra teorie e il mutamento dei concetti fisici {#rivoluzione}

Il teorema di Ehrenfest permette di precisare una difficoltà che Thomas Kuhn discusse nel 1962 a proposito del rapporto fra la meccanica di Newton e la relatività. Nella terminologia di Kuhn, un **paradigma** comprende gli esempi di soluzione dei problemi e i criteri di ricerca condivisi da una comunità scientifica. Due paradigmi possono risultare **incommensurabili** quando il mutamento dei concetti impedisce di tradurre senza residui gli enunciati dell’uno nei termini dell’altro.

Secondo Kuhn, anche quando si ritrova la forma delle equazioni newtoniane nel limite delle piccole velocità, le nozioni relativistiche di massa e di tempo conservano il significato acquisito nella nuova teoria. La (1) offre un esempio analogo per la posizione. Nel caso dell’oscillatore armonico la grandezza che soddisfa l’equazione classica è una media su molte preparazioni. Attribuire quella posizione a ogni singolo oscillatore darebbe una previsione errata perfino nei casi in cui l’equazione per la media è esatta.

Nel 1971 Heinz Post chiamò principio di corrispondenza generalizzato il requisito che una nuova teoria renda conto dei successi della precedente entro il dominio in cui questa era stata confermata. La corrispondenza di Bohr, esaminata nella lezione O.5, riguardava più specificamente il rapporto fra le transizioni atomiche e le componenti del moto classico.

Nella *Filosofia del no* del 1940 Gaston Bachelard aveva studiato come una teoria più generale possa circoscrivere il campo di validità di una nozione prima considerata evidente. Nel passaggio alla meccanica quantistica si può riconoscere una **rottura** di questo genere nell’abbandono dell’idea che lo stato assegni simultaneamente un valore a ogni grandezza.

Il confronto fra le due meccaniche assume dunque forme diverse a seconda che si considerino le equazioni del moto, la precisione delle previsioni o le proprietà attribuite a un sistema.

| Meccanica classica | Meccanica quantistica |
|---|---|
| equazioni di Hamilton per le grandezze canoniche | equazioni di Heisenberg per operatori il cui prodotto dipende in generale dall’ordine |
| conservazione dell’energia per un sistema isolato con hamiltoniana indipendente dal tempo | invarianza della distribuzione delle energie nelle stesse condizioni |
| traiettoria determinata dalle condizioni iniziali | moto approssimativamente classico del centro di un pacchetto in condizioni opportune |
| valori simultanei di posizione e quantità di moto | vincolo sulle dispersioni delle due grandezze |
| probabilità come descrizione statistica di un insieme di traiettorie | probabilità degli esiti di una misura secondo la regola di Born |
| spazio delle fasi del sistema composto dato dal prodotto cartesiano degli spazi delle fasi delle parti | spazio degli stati del sistema composto dato dal prodotto tensoriale degli spazi delle parti |

Nel prodotto cartesiano, specificare un punto per ciascuna delle parti equivale a specificare un punto per il sistema composto. Per due qubit in uno stato entangled, invece, le distribuzioni degli esiti locali, anche se note per tutte le basi di misura, non bastano a ricostruire le correlazioni fra i due. La descrizione di queste correlazioni contribuisce al costo della simulazione di un sistema quantistico.

## Preparazione degli stati, non clonazione e simulazione quantistica {#risorsa}

Intorno al 1970 Stephen Wiesner propose di autenticare una banconota mediante una sequenza di sistemi quantistici. Per ciascuno di essi l’emittente avrebbe annotato sia lo stato preparato sia la base in cui verificarlo. Chi conosce la base può ripetere la verifica, mentre una lettura in una base incompatibile può alterare gli esiti delle verifiche successive. Il lavoro di Wiesner apparve soltanto nel 1983. Charles Bennett, che ne conosceva già il contenuto, riprese con Gilles Brassard l’idea di impiegare basi diverse per la distribuzione di una chiave nel protocollo BB84.

La possibilità di riprodurre uno stato ignoto era stata esaminata anche in relazione a una proposta di Nick Herbert per trasmettere segnali più veloci della luce. Il dispositivo avrebbe dovuto produrre numerose copie identiche di uno dei membri di una coppia entangled. Nel 1982 William Wootters e Wojciech Zurek dimostrarono che nessuna operazione può duplicare esattamente ogni possibile stato di ingresso. Alla stessa conclusione giunse indipendentemente Dennis Dieks. GianCarlo Ghirardi aveva già formulato un argomento in tal senso nella relazione di valutazione sull’articolo di Herbert.

Le condizioni in cui è possibile distinguere, riprodurre o correlare gli stati determinano quali operazioni si possono eseguire su informazioni codificate in sistemi quantistici.

| Proprietà | Conseguenza fisica o computazionale | Applicazione |
|---|---|---|
| complementarità | la misura in una base può alterare le statistiche nell’altra | distribuzione di chiavi con BB84, 1984 |
| teorema di non clonazione | nessuna operazione duplica esattamente tutti gli stati | autenticazione di banconote quantistiche |
| violazione delle disuguaglianze di Bell | le correlazioni sono incompatibili con i modelli locali a scelte indipendenti | certificazione della casualità sotto ipotesi esplicite sugli apparati |
| entanglement | le distribuzioni locali lasciano indeterminate le correlazioni | teletrasporto con una coppia condivisa e un messaggio classico, 1993 |
| $2^n$ ampiezze per uno stato puro di n qubit | la rappresentazione esplicita richiede uno spazio esponenziale | simulazione di sistemi quantistici |

Nel maggio 1981, in una relazione al Massachusetts Institute of Technology pubblicata l’anno successivo, Richard Feynman esaminò il costo di simulare un sistema quantistico. Per $n$ particelle con due stati di base ciascuna, l’aggiunta di una particella raddoppia il numero delle ampiezze da aggiornare se si conserva l’intero vettore di stato. Uno stato prodotto ammette tuttavia una descrizione molto più breve, poiché basta conservare le due ampiezze di ciascuna particella.

Feynman propose di riprodurre l’evoluzione di un sistema quantistico mediante le interazioni controllate di un altro. Nel 1985 David Deutsch definì un calcolatore quantistico universale e formulò un principio fisico ispirato alla tesi di Church e Turing. Secondo tale principio, ogni sistema fisico realizzabile con mezzi finiti ammette una simulazione perfetta da parte di una macchina universale che operi con mezzi finiti. La portata di questa congettura dipende dalle leggi fisiche che governano tanto il sistema quanto il simulatore.

```figura nome=passaggio
Gli otto gradini della cronologia sono equidistanti. Per confrontare gli intervalli di tempo fra un risultato e l’altro occorre leggere le date, dai Principia di Newton del 1687 al modello di calcolo quantistico di Deutsch del 1985.
```

## Calcolabilità e costo della simulazione {#classico}

Per valutare il costo di una simulazione si deve specificare il modello di calcolo e stabilire come varino il tempo e la memoria richiesti al crescere della dimensione dell’ingresso. La teoria della complessità introdotta nel modulo 0 offre gli strumenti per questo confronto, dal quale dipende anche la scelta dei sistemi crittografici discussa nel modulo 8.

Nell’analisi di Turing una persona che calcola su carta riconosce simboli distinti e può copiarli senza alterare l’originale. Le operazioni disponibili su un qubit sono diverse, poiché esistono coppie di stati che nessuna misura consente di distinguere con certezza. Una macchina classica può comunque simulare le porte di questo corso, calcolando le ampiezze con precisione arbitraria e ricavandone le probabilità di lettura.

Si supponga che un algoritmo generi il circuito per ogni dimensione dell’ingresso e che la probabilità della risposta corretta superi un mezzo di un margine fisso. Basta allora calcolare le probabilità con un errore inferiore a tale margine per riconoscere la risposta corretta. In queste condizioni la simulazione conserva la calcolabilità, anche quando il tempo richiesto cresce esponenzialmente. Per dimostrare un vantaggio quantistico occorre confrontare il circuito anche con i procedimenti classici che risolvono lo stesso problema senza simularne l’evoluzione.

Quando più cammini indistinguibili conducono allo stesso esito, la probabilità dell’esito è il quadrato del modulo della somma delle rispettive ampiezze complesse. La rappresentazione geometrica dei numeri complessi, introdotta in Algebra, permette di interpretare il caso in cui due contributi si annullano a vicenda. La somma delle ampiezze ricorre in Meccanica nello studio degli stati e delle misure e nel modulo 1 nel calcolo delle frange di interferenza prodotte da singole particelle.

## Domanda: Il limite classico dell’oscillatore armonico {#riduzione}

Si valuti l’affermazione secondo cui la meccanica classica sarebbe un caso particolare della meccanica quantistica. Si distinguano, per l’oscillatore armonico, l’equazione del moto della posizione media e la distribuzione degli esiti di una misura di posizione.

```risposta
Nell’oscillatore armonico la forza è proporzionale allo spostamento dal punto di equilibrio. Poiché la media degli spostamenti è lo spostamento della posizione media, il teorema di Ehrenfest dà per quest’ultima esattamente l’equazione classica. Nel primo stato eccitato, per esempio, la posizione media coincide con il centro di oscillazione, dove la densità di probabilità si annulla.

Per confrontare le probabilità occorre specificare l’energia e la risoluzione della misura. A energia elevata, per intervalli che comprendano molte oscillazioni della densità quantistica, si ritrovano con buona approssimazione le frequenze relative con cui l’oscillatore classico visita gli stessi intervalli. In questo confronto la costante $h$ conserva il proprio valore.

Si è dunque ottenuta un’identità fra due equazioni e un accordo approssimato fra due distribuzioni osservate a una data risoluzione. Nessuno dei due risultati autorizza ad attribuire all’oscillatore in uno stato stazionario la traiettoria di un singolo oscillatore classico.
```

## Domanda: La crisi del modello atomico di Bohr secondo i criteri di Kuhn e Lakatos {#letture}

Si confrontino due ricostruzioni del passaggio dalla teoria dei quanti di Bohr alla meccanica delle matrici, applicando rispettivamente la nozione di paradigma di Kuhn e quella di programma di ricerca di Lakatos.

```risposta
In una ricostruzione ispirata a Kuhn, le difficoltà incontrate nell’estendere all’elio il calcolo dello spettro dell’idrogeno assumono rilievo quando mettono in discussione la funzione esemplare del modello di Bohr. Heisenberg modificò l’impostazione del problema prendendo come punto di partenza del calcolo le transizioni fra coppie di stati stazionari al posto delle orbite dell’elettrone.

Secondo i criteri di Lakatos, per giudicare la meccanica delle matrici come programma di ricerca occorre stabilire quali risultati della teoria di Bohr essa abbia conservato e quali nuove previsioni abbiano ricevuto conferma. La derivazione dello spettro dell’idrogeno documenta il recupero di un successo della teoria precedente. Il giudizio sul carattere progressivo del programma dipende anche dalle verifiche delle nuove previsioni.

Il principio di corrispondenza interessa entrambe le ricostruzioni. Aveva guidato la ricerca sulle orbite e suggerì a Heisenberg le relazioni fra le ampiezze di transizione. La continuità di questo procedimento si può così documentare anche dove cambia il significato delle grandezze che entrano nel calcolo.
```

## Domanda: L’entanglement nel teletrasporto quantistico {#limite_risorsa}

Si confronti la descrizione dell’entanglement proposta da Schrödinger nel 1935 con quella richiesta per valutare il costo di un protocollo di teletrasporto.

```risposta
Schrödinger osservò che la conoscenza più completa consentita dalla teoria per un sistema composto può lasciare indeterminati gli esiti di misure sulle singole parti. Per una coppia di Bell, ad esempio, si conosce lo stato puro della coppia eppure ogni misura locale nella base di calcolo dà due esiti equiprobabili.

Nel teletrasporto di un qubit, una coppia di Bell condivisa permette di trasferire lo stato mediante operazioni locali e l’invio di due bit classici. Al termine del protocollo i due partecipanti non dispongono più della coppia iniziale. Per ripetere il trasferimento con lo stesso procedimento occorre procurarsene un’altra.

Se si dispone soltanto di coppie imperfette, diventa rilevante stabilire quante coppie prossime a quella ideale se ne possano ricavare con operazioni locali e comunicazione classica. La risposta fornisce una misura operativa dell’entanglement disponibile per il protocollo, compatibile con interpretazioni diverse dello stato quantistico.
```
