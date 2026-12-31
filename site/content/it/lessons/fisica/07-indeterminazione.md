---
titolo: Indeterminazione e complementarità
obiettivo: Distinguere i significati del principio di Heisenberg e definire la complementarità di Bohr nella sua forma quantitativa.
simbolo: onda
fonti: W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik, 1927 | E. H. Kennard, Zur Quantenmechanik einfacher Bewegungstypen, 1927 | N. Bohr, The Quantum Postulate and the Recent Development of Atomic Theory, 1928 | H. P. Robertson, The Uncertainty Principle, 1929 | W. Heisenberg, Physics and Philosophy, 1958 | W. K. Wootters, W. H. Zurek, Complementarity in the Double-Slit Experiment, 1979 | B.-G. Englert, Fringe Visibility and Which-Way Information, 1996 | M. Ozawa, Universally Valid Reformulation of the Heisenberg Uncertainty Principle, 2003 | D. Howard, Who Invented the “Copenhagen Interpretation”?, 2004 | G. Bacciagaluppi, A. Valentini, Quantum Theory at the Crossroads, 2009 | P. Busch, P. Lahti, R. F. Werner, Proof of Heisenberg’s Error-Disturbance Relation, 2013 | J. Hilgevoord, J. Uffink, The Uncertainty Principle, Stanford Encyclopedia of Philosophy
---
Nel 1927 Werner Heisenberg esaminò la possibilità di determinare a un medesimo istante la posizione e la quantità di moto di un elettrone osservato al microscopio. Poiché la luce impiegata per localizzare l’elettrone ne modifica la quantità di moto, per risalire al valore iniziale di quest’ultima occorre stimare il rinculo.

Nello stesso anno Earle Kennard studiò la dispersione dei valori di posizione e quantità di moto che si otterrebbero misurando le due grandezze su campioni distinti di elettroni preparati nello stesso stato. Per interpretare il prodotto delle due incertezze che compare in entrambi i lavori occorre distinguere l’osservazione di un singolo elettrone dall’analisi statistica delle misure sui due campioni.

## Risoluzione e rinculo nel microscopio di Heisenberg {#microscopio}

Nel lavoro del marzo 1927 Heisenberg immagina di illuminare un elettrone e di raccogliere con un obiettivo la luce diffusa. A parità di apertura dell’obiettivo, la distanza minima $\Delta q$ alla quale si distinguono due punti è proporzionale alla lunghezza d’onda della luce impiegata.

A una lunghezza d’onda più breve corrisponde, per la relazione di de Broglie, una maggiore quantità di moto del fotone. Per calcolare quanta ne abbia trasferita all’elettrone occorrerebbe conoscere la direzione del fotone dopo l’urto. L’immagine permette soltanto di stabilire che il fotone è entrato nell’obiettivo lungo una delle direzioni comprese nel suo cono di apertura. Sulla componente del rinculo lungo l’asse di misura della posizione rimane quindi un’incertezza dell’ordine di $h/\Delta q$. Indicando tale incertezza con Δp, si ottiene la stima

$$\Delta q\, \Delta p \sim h.$$

Heisenberg collegò la (1) alla mancata commutazione delle matrici di posizione e quantità di moto e ne trasse una conseguenza per la concezione della causalità discussa nella lezione O.1. La previsione di tutto il moto futuro a partire dallo stato presente, quale l’aveva concepita Laplace, presuppone che si possano determinare esattamente i dati iniziali. Secondo Heisenberg le leggi stesse della fisica impediscono di soddisfare questa premessa.

Nella prima formulazione dell’argomento Heisenberg aveva insistito sulla discontinuità dell’urto. Niels Bohr gli obiettò che, conoscendo con esattezza la quantità di moto trasferita, si sarebbe potuto calcolare l’effetto dell’urto. In un’aggiunta alle bozze Heisenberg accolse l’obiezione e precisò il ruolo della diffrazione. Restringendo l’apertura dell’obiettivo si riduce l’incertezza sulla direzione del fotone a spese della risoluzione dell’immagine.

## La disuguaglianza di Kennard e il disturbo della misura {#significati}

Si misuri la posizione su ciascun elettrone di un primo campione e la quantità di moto su ciascun elettrone di un secondo campione. Poiché la preparazione è la stessa, la teoria associa a un unico stato due distribuzioni di probabilità. Per la posizione e la corrispondente componente della quantità di moto Kennard dimostrò nel 1927 la disuguaglianza

$$\Delta q\, \Delta p \geq \frac{h}{4\pi},$$

dove $\Delta q$ e $\Delta p$ indicano ora gli scarti quadratici medi delle due distribuzioni. Ciascun elettrone è sottoposto a una sola misura, sicché il limite della (2) vale anche se gli errori degli strumenti sono trascurabili. Nel 1929 Howard Robertson estese il risultato a coppie di osservabili più generali. La lezione M.5 ne presenta la dimostrazione e il modulo 2 ne discute l’applicazione ai qubit.

```figura nome=pacchetto
Le due gaussiane sono riportate alla stessa altezza per confrontarne le larghezze. Quando lo scarto quadratico medio della posizione scende da 1 a 0,4, quello della quantità di moto sale da 0,5 a 1,25. Nelle unità scelte, in cui h/2π vale 1, il prodotto conserva il valore minimo di 0,5.
```

Mentre l’incertezza sul rinculo nella (1) dipende dal modo in cui si osserva l’elettrone, le dispersioni della (2) caratterizzano lo stato preparato. Un’ulteriore questione riguarda la possibilità di attribuire all’elettrone valori simultanei delle due grandezze prima di ogni misura.

| Problema | Oggetto del confronto | Portata del risultato |
|---|---|---|
| Preparazione dello stato | Dispersioni della posizione e della quantità di moto in due campioni preparati allo stesso modo | Il loro prodotto soddisfa la (2). |
| Misura e disturbo | Errore nella misura della posizione e alterazione della quantità di moto | La relazione dipende da come si definiscono errore e disturbo. |
| Attribuzione di valori | Posizione e quantità di moto attribuite alla particella prima della misura | La possibilità di assegnare valori simultanei dipende dall’interpretazione della teoria. |

Per valutare le prestazioni di uno strumento occorre specificare su quali stati lo si mette alla prova. Nel 2003 Masanao Ozawa formulò per uno stato assegnato una disuguaglianza in cui, accanto all’errore della misura e al disturbo, intervengono le dispersioni iniziali. Con le sue definizioni il solo prodotto dell’errore per il disturbo può scendere sotto il limite numerico della (2).

Nel 2013 Paul Busch, Pekka Lahti e Reinhard Werner confrontarono le distribuzioni prodotte da una misura congiunta approssimata di posizione e quantità di moto con quelle delle corrispondenti misure ideali. Valutando per ciascuna grandezza l’estremo superiore dello scarto al variare dello stato iniziale, ottennero un limite inferiore per il prodotto dei due errori. Il limite così stabilito riguarda le prestazioni dell’apparecchio sull’insieme degli stati possibili.

Per dedurre dalla (2) una conclusione sui valori che la particella possiederebbe prima della misura occorrono ulteriori ipotesi. Nella teoria di de Broglie e Bohm, per esempio, la particella segue una traiettoria lungo la quale la legge del moto ne determina la velocità. Il risultato di una misura della quantità di moto dipende anche dalla disposizione sperimentale e in generale differisce dal prodotto della massa per la velocità iniziale.

## La complementarità di Bohr e l’interpretazione di Copenaghen {#complementarita}

Nel settembre del 1927, al congresso di Como per il centenario della morte di Alessandro Volta, Bohr espose una concezione del rapporto fra oggetto e strumento che sviluppò in un articolo pubblicato l’anno seguente. Per comunicare il risultato di un esperimento occorre precisare come sono disposti gli strumenti e quali indicazioni si sono lette. Nel descrivere, per esempio, la posizione di una fenditura rispetto a una lastra fotografica si impiegano i concetti della fisica classica anche quando le particelle osservate seguono le leggi della meccanica quantistica.

Per Bohr, nelle condizioni in cui l’interazione con lo strumento è essenziale alla definizione della grandezza misurata, la descrizione del fenomeno comprende anche la disposizione sperimentale. Due descrizioni sono **complementari** quando occorrono entrambe per esaurire le informazioni accessibili sul sistema e ciascuna richiede condizioni sperimentali incompatibili con quelle dell’altra.

A Como Bohr discusse in particolare il rapporto fra la localizzazione di un evento nello spazio e nel tempo e la descrizione causale del processo mediante le leggi di conservazione dell’energia e della quantità di moto. Negli scritti successivi al 1935 tornò più volte sulle condizioni sperimentali in cui si definiscono la posizione e la quantità di moto.

Nella concezione di Bohr la funzione $\psi$ ha un significato simbolico. L’esigenza di descrivere gli strumenti in termini classici riguarda la comunicazione dei risultati e non implica che la coscienza dell’osservatore provochi la riduzione del pacchetto d’onda. Heisenberg descrisse la misura come un passaggio dal possibile all’attuale, soffermandosi sul ruolo della registrazione di un risultato.

La denominazione *interpretazione di Copenaghen* si diffuse negli anni Cinquanta. Secondo lo storico Don Howard, gli scritti di Heisenberg del 1955 e del 1958 contribuirono a presentare come una dottrina unitaria posizioni fra loro diverse.

Per ricostruire i termini del dibattito all’epoca del quinto congresso Solvay, tenuto a Bruxelles nell’ottobre del 1927, Guido Bacciagaluppi e Antony Valentini ne hanno esaminato gli atti. Vi si confrontano ancora l’onda pilota di de Broglie, la meccanica ondulatoria di Schrödinger e la formulazione di Born e Heisenberg.

## Il rinculo del diaframma e l’interferenza fra due cammini {#fenditure}

Nel resoconto che Bohr diede delle discussioni con Einstein a Bruxelles, una particella attraversa una fenditura praticata in un diaframma prima di raggiungere uno schermo con due fenditure. Su una lastra posta oltre lo schermo si registrano, dopo molti passaggi, le frange di interferenza. Se si sospende il primo diaframma a molle, dal suo rinculo si può tentare di dedurre verso quale delle due fenditure sia stata deviata la particella.

Per distinguere le due direzioni occorre conoscere con sufficiente precisione la quantità di moto del diaframma prima e dopo il passaggio della particella. Applicando la (2) al diaframma, Bohr osservò che la precisione richiesta sul rinculo comporta una dispersione nella posizione della prima fenditura. A posizioni diverse della fenditura corrispondono posizioni diverse delle frange sulla lastra. Quando la precisione sul rinculo è sufficiente a distinguere i cammini, lo spostamento delle frange è tale che, sovrapponendo molte registrazioni, i massimi e i minimi si confondono.

Con il diaframma fissato al sostegno, la prima fenditura serve da riferimento per determinare la geometria dell’esperimento. Quando se ne studia il rinculo, il diaframma entra a far parte del sistema descritto quantisticamente e per misurarne il moto occorre un altro riferimento. Il confine fra sistema e apparecchio, che Heisenberg chiamò *Schnitt*, «taglio», dipende dunque dalla funzione assegnata a ciascuna parte del dispositivo.

Per formulare il problema in termini moderni si consideri un interferometro con due cammini equiprobabili. Si fa variare la fase relativa fra i cammini e, a una delle due uscite, si misurano l’intensità massima e la minima. Il rapporto fra la loro differenza e la loro somma definisce il contrasto delle frange.

Si supponga che il contrasto sia inizialmente massimo e che la particella interagisca con un secondo sistema, il marcatore, il cui stato finale dipende dal cammino. Se ai due cammini corrispondono gli stati puri normalizzati $\ket{m_0}$ e $\ket{m_1}$, il contrasto dopo l’interazione vale $V = |\braket{m_0}{m_1}|$.

Per quantificare l’informazione sul cammino si considera la misura che consente di distinguere i due stati del marcatore con la massima probabilità di successo. Sottraendo un mezzo da questa probabilità e raddoppiando la differenza si ottiene la **distinguibilità** $D$, che vale zero se gli stati sono identici e uno se sono ortogonali. Anche quando il marcatore è preparato in uno stato misto vale la relazione

$$D^2 + V^2 \leq 1,$$

che diventa un’uguaglianza nel caso ideale di un marcatore inizialmente puro e di un’interazione unitaria con i due cammini.

```figura nome=dualita
L’ascissa indica il contrasto delle frange, l’ordinata la distinguibilità dei cammini. Il punto intermedio dell’arco corrisponde a un contrasto di circa l’81% e a una distinguibilità di circa il 59%. Come ai due estremi, la somma dei quadrati delle coordinate vale uno.
```

Nel 1979 William Wootters e Wojciech Zurek studiarono quantitativamente il caso in cui il rinculo fornisce soltanto un’indicazione parziale del cammino. Daniel Greenberger e Allaine Yasin considerarono nel 1988 la possibilità di prevedere il cammino sulla base delle diverse intensità dei due fasci, prima di consultare un eventuale marcatore. La relazione fra la distinguibilità dei cammini e il contrasto delle frange fu studiata da Gregg Jaeger, Abner Shimony e Lev Vaidman nel 1995 e da Berthold-Georg Englert nel 1996.

Nel programma il qubit `q` rappresenta i due cammini e il qubit `m` funge da marcatore. Mentre sul primo cammino `m` rimane nello stato $\ket{0}$, sul secondo subisce una rotazione il cui angolo è scelto in modo che il prodotto scalare fra i due stati del marcatore valga 3/5. Si prevedono quindi un contrasto $V = 3/5$ e, per la (3) con il segno di uguaglianza, una distinguibilità $D = 4/5$.

```esempio vista=results
// Il circuito calcola le probabilità alle due uscite di un interferometro con un marcatore di cammino.

// I valori 0 e 1 del qubit q identificano i due cammini.
qubit q;
// Il marcatore m parte dallo stato 0.
qubit m;
// Il bit c registra l’uscita dell’interferometro.
bit c;
// La prima porta H assegna la stessa ampiezza ai due cammini.
h q;
// La rotazione agisce su m soltanto sul cammino 1. Il coseno di metà dell’angolo vale circa 3/5.
cry(1.854590436) q, m;
// La seconda porta H ricombina le ampiezze dei due cammini.
h q;
// La misura del qubit q indica da quale uscita emerge la particella.
c = measure q;
```
```uscita
0 0.8
1 0.2
```

Nel circuito la probabilità di ottenere 0 è 0,8 e quella di ottenere 1 è 0,2. Poiché il prodotto scalare è reale e positivo, la fase scelta realizza il massimo della probabilità all’uscita 0 e il minimo all’uscita 1. Variando la fase si osserverebbero gli stessi due valori estremi a ciascuna uscita. Il rapporto fra la loro differenza e la loro somma dà quindi $V = 3/5$.

Una misura ottimale sul marcatore `m` permetterebbe di identificare il cammino con una probabilità di successo del 90%. Nel circuito si misura soltanto il qubit che rappresenta i due cammini. La correlazione fra i due qubit riduce il contrasto delle frange anche in assenza di una lettura del marcatore.

## Indeterminazione di Fourier e complementarità delle basi di un qubit {#classico}

Una relazione della stessa forma della (2) vale per un segnale classico e la sua trasformata di Fourier. Se si definisce la durata $\Delta t$ come lo scarto quadratico medio del tempo, pesato con l’intensità del segnale, la dispersione delle frequenze, calcolata in modo analogo sullo spettro, è almeno $1/(4\pi\Delta t)$. Le due larghezze si possono ricavare dalla stessa registrazione.

Per una particella la relazione di de Broglie $p = h/\lambda$ lega la quantità di moto alla frequenza spaziale. Mediante la trasformata di Fourier si passa dalla funzione d’onda in posizione a quella in quantità di moto. Poiché la regola di Born attribuisce ai quadrati dei loro moduli il significato di densità di probabilità, per stimare sperimentalmente le due dispersioni occorre ripetere la preparazione, come nell’esperimento descritto a proposito della (2).

Anche per un qubit la distribuzione degli esiti dipende dalla grandezza che si sceglie di misurare. Nel protocollo BB84, descritto nel modulo 7, ciascun bit viene codificato scegliendo a caso fra la base $\{\ket{0}, \ket{1}\}$ e la base $\{\ket{+}, \ket{-}\}$. Le due basi sono complementari nel senso che uno stato che dà un risultato certo nella prima produce due esiti equiprobabili nella seconda, e viceversa.

Per il cifrario di Shannon discusso nel modulo 0 occorre che i due interlocutori dispongano di una chiave segreta comune. Nella distribuzione quantistica della chiave, il confronto di una parte dei risultati attraverso un canale classico autenticato permette di stimare il tasso di errore. Da questa stima e dalle ipotesi sul funzionamento degli apparati dipende la lunghezza della chiave segreta che si può ricavare dai dati rimanenti.

## Domanda: Disturbo della misura e indeterminazione dello stato {#disturbo}

Si confrontino il microscopio di Heisenberg e le misure di posizione e quantità di moto su due campioni preparati nello stesso stato. Si precisi in quale caso sia necessario considerare il rinculo e si indichi quale fenomeno riproduca il circuito a due qubit della lezione.

```risposta
Nel microscopio, per risalire dalla quantità di moto finale dell’elettrone a quella iniziale occorrerebbe conoscere il rinculo. Anche conoscendo la lunghezza d’onda della luce incidente, l’immagine lascia incerta la direzione del fotone diffuso entro l’apertura dell’obiettivo. Riducendo l’apertura si perde risoluzione nella misura della posizione.

Nella prova della relazione di Kennard si misura la posizione sugli elettroni del primo campione e la quantità di moto su quelli del secondo. Nessun elettrone del secondo campione ha quindi subito il rinculo dovuto alla misura della posizione. Il vincolo della (2) sulle due dispersioni riguarda lo stato comune alle due preparazioni.

Nel circuito la rotazione controllata correla il cammino al qubit `m`. Per calcolare il contrasto delle frange basta conoscere il prodotto scalare fra i due stati del marcatore. Il circuito riproduce dunque l’effetto di una registrazione parziale del cammino sull’interferenza, senza formulare ipotesi sulla dinamica del rinculo.
```

## Domanda: La descrizione classica di un esperimento con qubit {#concetti}

In un laboratorio si programma un calcolatore quantistico e si trasmettono i risultati a un secondo laboratorio che intende ripetere l’esperimento. Si individuino le informazioni che i due laboratori devono scambiarsi e si discuta in quale senso, secondo Bohr, la loro descrizione richieda concetti classici.

```risposta
Per ripetere l’esperimento occorre conoscere la preparazione iniziale, la sequenza delle porte e la base in cui si esegue la misura. Per confrontare i dati servono inoltre la convenzione con cui si leggono i bit, il numero di prove e le frequenze dei diversi esiti. Queste informazioni si possono comunicare mediante un programma e una tabella di risultati.

Nella lettura di Bohr, la descrizione classica riguarda le condizioni in cui si è svolto l’esperimento e i dati che i due laboratori possono confrontare. Tale esigenza è compatibile con la descrizione quantistica del registro, quale che sia il numero dei qubit. Anche il diaframma dell’esperimento di Einstein si tratta quantisticamente quando se ne studia il rinculo.

Resta da spiegare per quale processo fisico l’interazione con lo strumento dia luogo a una registrazione stabile che i due laboratori possano consultare. Le condizioni necessarie per comunicare l’esito di una prova, da sole, non determinano la dinamica dell’apparato.
```

## Domanda: La misura nelle interpretazioni di Bohr e di Heisenberg {#bandiera}

Un commento al congresso Solvay del 1927 attribuisce alla scuola di Copenaghen la tesi che la coscienza dell’osservatore provochi la riduzione della funzione d’onda. Si esamini l’attribuzione alla luce degli atti del congresso e degli scritti successivi sulla misura.

```risposta
Gli atti del congresso documentano il confronto fra più programmi di ricerca. L’espressione «interpretazione di Copenaghen» si diffuse quasi trent’anni dopo e il suo uso retrospettivo rischia di attribuire ai partecipanti un accordo più ampio di quello documentato. Per stabilire se Bohr e Heisenberg condividessero la tesi in esame occorre cercarne riscontro negli scritti di entrambi.

Bohr insisteva sulla necessità di descrivere le condizioni sperimentali e di comunicare il risultato in termini classici. Heisenberg discusse il passaggio dalle possibilità di esito alla registrazione di un evento. Da nessuna delle due affermazioni segue che la coscienza produca un cambiamento fisico nello stato del sistema.

Occorre distinguere inoltre la regola di riduzione dello stato, formulata esplicitamente da von Neumann, dalle ipotesi sul ruolo della coscienza nella misura, discusse in seguito da Fritz London ed Edmond Bauer e, per un periodo, da Eugene Wigner. Una critica a queste ultime ipotesi va riferita agli autori e ai testi in cui furono effettivamente sostenute.
```
