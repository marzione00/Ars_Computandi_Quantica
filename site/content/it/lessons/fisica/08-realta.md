---
titolo: Completezza della teoria quantistica e criterio di realtà
obiettivo: Distinguere le ipotesi del teorema di Kochen e Specker da quelle del teorema di Bell e interpretare le correlazioni misurate in due laboratori distanti.
simbolo: legami
fonti: J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | A. Einstein, B. Podolsky, N. Rosen, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | N. Bohr, Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?, 1935 | G. Hermann, Die naturphilosophischen Grundlagen der Quantenmechanik, 1935 | D. Bohm, A Suggested Interpretation of the Quantum Theory in Terms of “Hidden” Variables, 1952 | J. S. Bell, On the Einstein Podolsky Rosen Paradox, 1964 | J. S. Bell, On the Problem of Hidden Variables in Quantum Mechanics, 1966 | S. Kochen, E. P. Specker, The Problem of Hidden Variables in Quantum Mechanics, 1967 | J. F. Clauser, M. A. Horne, A. Shimony, R. A. Holt, Proposed Experiment to Test Local Hidden-Variable Theories, 1969 | N. D. Mermin, Simple Unified Form for the Major No-Hidden-Variables Theorems, 1990 | B. Hensen e altri, Loophole-free Bell Inequality Violation Using Electron Spins Separated by 1.3 Kilometres, 2015 | S. Bravyi, D. Gosset, R. König, Quantum Advantage with Shallow Circuits, 2018
---
Nella discussione con Bohr, Einstein aveva proposto di risalire al cammino di una particella misurando il rinculo del diaframma che essa aveva attraversato. In un articolo del 1935, scritto con Boris Podolsky e Nathan Rosen, considerò due particelle che si erano allontanate dopo aver interagito. A seconda della misura eseguita sulla prima si poteva prevedere la posizione oppure la quantità di moto della seconda senza intervenire su di essa. I tre autori si servirono di questa possibilità per esaminare la completezza della descrizione quantistica.

## Il criterio di realtà di Einstein, Podolsky e Rosen {#epr}

L’argomento di Einstein, Podolsky e Rosen, noto con la sigla EPR, ammette una formulazione particolarmente semplice per lo spin. Nella versione proposta nel 1951 da David Bohm, due particelle preparate in uno stato di singoletto danno esiti opposti ogni volta che gli strumenti sono orientati lungo lo stesso asse. Ai fini dell’argomento conta la possibilità di prevedere l’esito di una misura conoscendo quello dell’altra. Si può quindi usare anche una coppia di qubit i cui esiti concordino nelle due basi considerate, come risulta dalle due scritture dello stato

$$\ket{\Phi} = \frac{\ket{00} + \ket{11}}{\sqrt{2}} = \frac{\ket{++} + \ket{--}}{\sqrt{2}}.$$

Nella prima base, misurando Z sul primo qubit si può prevedere con certezza il risultato di una misura di Z sul secondo. Nella seconda base vale la stessa conclusione per X. Le due previsioni si riferiscono a prove alternative, poiché in ciascuna prova si sceglie quale delle due misure eseguire sul primo qubit.

Secondo il **criterio di realtà** proposto da EPR, se si può prevedere con certezza il valore di una grandezza senza perturbare il sistema, a quella grandezza corrisponde un elemento della realtà fisica. Gli autori assumono inoltre che, una volta separati i sistemi, la scelta della misura sul primo lasci inalterata la realtà fisica del secondo. Da questa ipotesi di **località** dipende il passaggio dalle due previsioni alternative all’attribuzione simultanea di entrambi i valori al secondo qubit.

Poiché nessuno stato del qubit assegna valori certi sia a X sia a Z, dalle premesse di EPR segue che la descrizione quantistica è incompleta anche qualora tutte le sue previsioni siano corrette.

Nella risposta del 1935 Bohr contestò il significato attribuito da EPR all’espressione «senza perturbare il sistema». Pur escludendo un’azione meccanica sulla seconda particella, Bohr riteneva che la scelta dell’apparato per la prima stabilisse le condizioni in cui era possibile formulare la previsione. A suo giudizio mancava dunque il fondamento per attribuire alla seconda particella, indipendentemente da quella scelta, entrambe le proprietà.

## L’additività dei valori medi nel teorema di von Neumann {#von_neumann}

Una teoria che completasse la descrizione quantistica mediante **variabili nascoste** dovrebbe riprodurre le medie osservate quando si ignora il valore di tali variabili. Nel 1932 John von Neumann aveva dimostrato che, sotto le ipotesi del suo trattato, quelle medie non si possono ottenere mescolando stati nei quali ogni osservabile ha un valore determinato. Una delle ipotesi riguarda l’additività dei valori medi, che vale in meccanica quantistica anche per osservabili incompatibili.

Si consideri la misura di $X + Z$, i cui possibili esiti sono $\pm\sqrt{2}$. Si misurino poi separatamente $X$ e $Z$ su due nuovi campioni preparati nello stesso stato. In entrambi i campioni i soli esiti possibili sono $\pm 1$. L’additività stabilisce che la somma dei due valori medi coincide con il valore medio della prima osservabile. Per i singoli esiti la stessa relazione è impossibile, poiché nessuna somma di due numeri scelti fra $\pm 1$ può dare $\sqrt{2}$.

Come osservarono Grete Hermann nel 1935 e John Bell in un articolo pubblicato nel 1966, estendere l’additività a ogni stato ipotetico in cui i valori siano già determinati equivale a imporla ai singoli valori. Per grandezze che richiedono apparati diversi, l’accordo fra le medie sperimentali non giustifica questa estensione.

Nel 1952 Bohm aveva sviluppato una proposta di Louis de Broglie del 1927 in cui le particelle hanno posizioni determinate, mentre l’esito di una misura di spin dipende anche dall’apparato. Lo studio di questa teoria indusse Bell a esaminare quali vincoli sulle variabili nascoste si potessero giustificare in base alle condizioni fisiche della misura.

## La contestualità nel quadrato di Mermin e Peres {#contestualita}

Le osservabili che si possono misurare insieme formano un **contesto**. Un’assegnazione di valori si dice **non contestuale** se attribuisce a ciascuna osservabile lo stesso valore in tutti i contesti in cui compare. Si richieda ora che i valori rispettino le relazioni algebriche fra osservabili soltanto all’interno di ciascun contesto.

Nel 1967 Simon Kochen ed Ernst Specker dimostrarono, con una costruzione che impiegava 117 direzioni nello spazio tridimensionale, che già queste condizioni possono risultare incompatibili. Il quadrato proposto da David Mermin e Asher Peres nel 1990 permette di seguire il ragionamento su nove osservabili di due qubit. In ogni casella la prima lettera indica l’operatore che agisce sul primo qubit e la seconda quello che agisce sul secondo, con I per l’identità.

```figura nome=quadrato
I segni a destra e in basso indicano i prodotti degli esiti previsti per ciascuna riga e colonna. Nell’ultima immagine il valore +1 assegnato a tutte le caselle soddisfa cinque condizioni su sei.
```

Le tre osservabili di una riga commutano fra loro, come pure quelle di una colonna. Ogni casella appartiene quindi a due contesti. Il prodotto degli operatori è l’identità in ciascuna riga e nelle prime due colonne, mentre nella terza si ottiene

$$XX \cdot ZZ \cdot YY = -I,$$

poiché nel prodotto dei primi due operatori la relazione $XZ = -iY$ interviene una volta per qubit.

Si attribuisca a ogni casella un valore $\pm 1$ che rimanga lo stesso sia nella riga sia nella colonna. Moltiplicando i nove valori per righe si dovrebbe ottenere $+1$ e moltiplicandoli per colonne si dovrebbe ottenere $-1$. I due calcoli differiscono soltanto per l’ordine dei fattori, per cui nessuna delle 512 assegnazioni può rispettare tutte le condizioni. La dimostrazione vale per qualunque stato iniziale dei due qubit.

Il programma prepara lo stato $\ket{0}\ket{+}$ e registra su tre qubit ausiliari le parità corrispondenti a XX, ZZ e YY, nell’ordine in cui si leggono i bit da sinistra a destra. Il bit 0 rappresenta l’autovalore $+1$ e il bit 1 l’autovalore $-1$. Per la (2), una volta letti i primi due bit si può prevedere il terzo, poiché il numero complessivo di 1 deve essere dispari.

```esempio vista=results
// Il circuito misura congiuntamente XX, ZZ e YY.

// Le tre osservabili agiscono sulla stessa coppia di qubit.
qubit[2] q;
// Ciascun ausiliario registra la parità di una coppia di valori nella base prescelta.
qubit[3] a;
// Da sinistra a destra si leggono gli esiti di XX, ZZ e YY.
bit[3] c;
// La porta H prepara q[0] nello stato più e lascia q[1] nello stato zero.
h q[0];
// Le due porte H portano gli autostati di X nella base di calcolo.
h q;
// Il qubit q[1] dà il primo contributo alla parità registrata in a[2].
cx q[1], a[2];
// Il contributo di q[0] completa il calcolo della parità per XX.
cx q[0], a[2];
// Le porte H annullano il cambiamento di base sui due qubit.
h q;
// Il qubit q[1] controlla la prima inversione condizionata di a[1].
cx q[1], a[1];
// Il qubit q[0] completa il calcolo della parità per ZZ.
cx q[0], a[1];
// Le porte S inverse trasformano gli autostati di Y in autostati di X.
sdg q;
// Le porte H portano questi ultimi nella base di calcolo.
h q;
// Il qubit q[1] controlla la prima inversione condizionata di a[0].
cx q[1], a[0];
// Il qubit q[0] completa il calcolo della parità per YY.
cx q[0], a[0];
// La misura dei tre ausiliari restituisce una stringa con un numero dispari di 1.
c = measure a;
```
```uscita
001 1/4
010 1/4
100 1/4
111 1/4
```

Nello stato preparato dal programma ciascuna coppia di valori dei primi due bit ha probabilità un quarto. Alla coppia 11, per esempio, corrisponde necessariamente la stringa 111, mentre alla coppia 10 corrisponde 100.

Le tre parità così registrate appartengono alla terza colonna. Per misurare le osservabili della prima riga occorrerebbe associare a XX le misure di XI e IX, cambiando la disposizione sperimentale. In una teoria contestuale, anche il valore attribuito a XX può dipendere da questa scelta.

## La località di Bell e la disuguaglianza CHSH {#bell}

Nel 1964 Bell dimostrò che una teoria locale a variabili nascoste che riproduca le anticorrelazioni perfette del singoletto impone un limite alle correlazioni fra misure lungo assi diversi. Per confrontare il suo risultato con gli esperimenti conviene esporre la versione probabilistica del teorema e usare la disuguaglianza proposta nel 1969 da John Clauser, Michael Horne, Abner Shimony e Richard Holt, nota dalle loro iniziali come CHSH.

In ciascun laboratorio si sceglie fra due misure, ciascuna con esito +1 o −1. Si indichino con $a$ e $b$ le misure scelte, con $A$ e $B$ gli esiti e con $\lambda$ una descrizione completa delle cause comuni nel passato dei due sistemi. La condizione di **località** richiede che, fissato $\lambda$, la probabilità congiunta si fattorizzi nel prodotto di due probabilità, ciascuna delle quali dipende soltanto dalla misura locale e dalle cause già specificate.

$$P(A, B \mid a, b, \lambda) = P(A \mid a, \lambda)\, P(B \mid b, \lambda).$$

L’**indipendenza delle scelte** richiede che la distribuzione di $\lambda$ sia la stessa per tutte le combinazioni di $a$ e $b$. Dall’indipendenza delle scelte e dalla località segue la disuguaglianza CHSH. I suoi due estremi, $-2$ e $2$, delimitano i valori possibili di una quantità $S$ che si ricava dalle correlazioni fra gli esiti dei due laboratori. Per ciascuna delle quattro coppie di misure, ottenute combinando due scelte di $a$ con due di $b$, si calcola la media del prodotto degli esiti. Si sommano tre di queste medie e si sottrae la quarta. Il modulo 2 presenta la derivazione della disuguaglianza e il calcolo per lo stato (1).

```figura nome=piani
Le sedici colonne a sinistra rappresentano i valori di S per le possibili assegnazioni di quattro risposte, due per laboratorio. Le linee tratteggiate delimitano l’intervallo delle medie. La colonna a destra indica la previsione quantistica per le direzioni di misura scelte nel modulo 2.
```

La (3) ammette che, a parità di condizioni, l’esito sia casuale. Per riprodurre le probabilità locali si possono estrarre in anticipo, secondo la distribuzione prescritta per ciascuna misura, le risposte a entrambe le possibili richieste. Poiché le due estrazioni in un laboratorio si possono effettuare indipendentemente da quelle nell’altro una volta fissate le cause comuni, si ottiene proprio la distribuzione congiunta della (3). L’indipendenza delle scelte permette allora di usare la stessa miscela dei sedici piani per tutte e quattro le medie. Il limite vale quindi anche per i modelli probabilistici.

## Le verifiche sperimentali delle disuguaglianze di Bell {#esperimenti}

Nel 1972 Stuart Freedman e Clauser osservarono una violazione di una disuguaglianza di Bell con coppie di fotoni. Nel 1982 Alain Aspect e i suoi collaboratori variarono le direzioni di misura durante il volo dei fotoni. Per interpretare i dati occorreva ancora stabilire se le coppie rivelate costituissero un campione rappresentativo. Bisognava inoltre escludere che un segnale partito da una stazione al momento della scelta potesse raggiungere l’altra prima della registrazione dell’esito.

Nel 2015 tre esperimenti indipendenti soddisfecero entrambe le condizioni. A Delft, dove si misuravano gli spin di due elettroni in diamanti distanti 1,3 chilometri, Bas Hensen e i suoi collaboratori ottennero $S = 2{,}42 \pm 0{,}20$ su 245 prove. Per gli esperimenti con particelle entangled, le violazioni delle disuguaglianze di Bell e i contributi all’informazione quantistica, Aspect, Clauser e Anton Zeilinger ricevettero il premio Nobel nel 2022.

Il limite di 2 riguarda le medie teoriche. Anche per un modello locale, la stima ricavata da un campione finito può superarlo. Per giudicare il significato di una violazione occorre quindi valutare, nelle ipotesi del modello, la probabilità di uno scostamento almeno pari a quello osservato.

I dati raccolti in queste prove risultano statisticamente incompatibili con i modelli che soddisfano congiuntamente la (3) e l’indipendenza delle scelte. Come nell’esempio discusso da Duhem nella lezione O.2, l’esperimento mette alla prova le due premesse insieme e lascia aperta la scelta di quella a cui rinunciare.

La meccanica quantistica ammette correlazioni che violano la (3) pur lasciando inalterata la distribuzione degli esiti locali al variare della misura lontana. Per riconoscere la correlazione occorre confrontare le registrazioni dei due laboratori, il che impedisce di servirsene per trasmettere segnali istantanei. Nel **superdeterminismo** si rinuncia invece all’indipendenza delle scelte, ammettendo cause comuni alla preparazione della coppia e alla selezione delle misure.

Con l’espressione «metafisica sperimentale» Shimony indicava la possibilità di sottoporre a verifica le conseguenze di ipotesi sulla realtà fisica. Rimane controverso il significato da attribuire al singolo esito di una misura, al centro della discussione sull’interpretazione di Everett nella lezione O.9.

## Le condizioni di parità e il gioco del quadrato {#classico}

Il quadrato di Mermin e Peres offre un esempio di problema di soddisfacibilità nel senso del modulo 0. Scrivendo ogni segno come $(-1)^{x}$, con $x$ uguale a 0 o a 1, si ottengono sei equazioni lineari modulo 2. Nella loro somma ciascuna incognita compare due volte, mentre solo la terza colonna richiede una parità dispari. Si ottiene così $0 = 1$. L’eliminazione di Gauss permette di riconoscere in tempo polinomiale l’incompatibilità di un sistema lineare di questo tipo.

Un arbitro estrae ora una riga e una colonna, indipendentemente e con probabilità uniformi. Due giocatori, che durante la prova non possono comunicare, devono riportare rispettivamente i tre segni della riga e i tre della colonna, rispettando le parità prescritte e concordando sul segno della casella comune. Se le risposte fossero concordi in tutti e nove i casi, definirebbero una soluzione del sistema. Per le strategie classiche la probabilità di vittoria è dunque al più 8/9. Il limite si raggiunge assegnando ovunque +1, salvo in una casella della terza colonna nella risposta del secondo giocatore.

Se i giocatori condividono due coppie di Bell, ciascuno può misurare sui propri qubit le tre osservabili richieste. Le identità fra gli operatori garantiscono le parità. Nella casella comune le misure di X e di Z su una coppia nello stato (1) danno esiti concordi. Per Y gli esiti sono opposti, ma Y compare soltanto in YY, dove le due inversioni di segno si compensano. I giocatori concordano quindi nella casella comune qualunque sia la scelta dell’arbitro.

Nel 2018 Sergey Bravyi, David Gosset e Robert König impiegarono correlazioni di questo genere nello studio della profondità dei circuiti. Per il problema di individuare una funzione lineare nascosta su una griglia bidimensionale costruirono un circuito quantistico di profondità costante. Dimostrarono inoltre che, per riuscire con probabilità elevata, un circuito classico probabilistico con un numero limitato di ingressi per porta richiede una profondità almeno logaritmica nella dimensione dell’ingresso.

## Domanda: Località e realismo nelle prove di Bell {#localita_realismo}

Si valuti la tesi secondo cui la violazione di una disuguaglianza di Bell dimostrerebbe che la realtà fisica dipende dall’osservazione. Si illustri la risposta con la teoria di de Broglie e Bohm.

```risposta
Nella derivazione della disuguaglianza CHSH intervengono la fattorizzazione delle probabilità e l’indipendenza delle scelte. Una violazione statisticamente significativa depone contro l’insieme di queste ipotesi. Per ricavarne una conclusione sul realismo bisognerebbe mostrare che ogni teoria che ammette una realtà fisica indipendente dall’osservatore le soddisfa entrambe.

Nella teoria di de Broglie e Bohm le particelle hanno una posizione anche in assenza di misure. Per due particelle entangled la legge del moto di ciascuna può dipendere dalla configurazione dell’intero sistema, compreso l’apparato lontano.

La teoria ammette quindi una realtà fisica indipendente dall’osservatore e riproduce le correlazioni quantistiche rinunciando alla fattorizzazione. L’esempio mostra quale difficoltà si incontri nell’identificare il realismo con una delle premesse del teorema.
```

## Domanda: La concordanza degli esiti in una sola base {#guanti}

Una sorgente invia ai due laboratori copie dello stesso bit, estratto a caso con probabilità uniformi. Si confrontino i dati così ottenuti con quelli di una misura di Z su entrambi i qubit dello stato (1). Si indichi come distinguere i due casi.

```risposta
In entrambi i casi si ottengono soltanto le coppie 00 e 11, ciascuna con probabilità un mezzo. Se si dispone dei soli risultati di questa misura, la preparazione di due copie di un bit casuale rende conto dell’intera distribuzione osservata.

Si codifichino ora le copie del bit nei corrispondenti stati della base di calcolo. Misurando X da entrambe le parti si ottengono tutte e quattro le coppie con uguale probabilità, mentre per lo stato (1) gli esiti continuano a concordare. Per escludere anche i modelli locali che assegnano in anticipo risposte concordi per ciascuna delle due basi occorre un confronto ulteriore. Con le direzioni del modulo 2 il valore di $S$ raggiunge circa 2,83.

Le statistiche della misura di X distinguono dunque le due preparazioni considerate. La prova CHSH consente una conclusione più generale, poiché il limite superiore di 2 vale per ogni distribuzione dei sedici piani indipendente dalle scelte di misura.
```

## Domanda: Contesto di misura e separazione spaziale {#contesto}

Si confronti il ruolo dell’apparato nella misura di XX per riga e per colonna con quello della scelta della misura in una stazione lontana nella prova CHSH.

```risposta
Nel primo contesto si misura X su ciascun qubit e si ricava XX dal prodotto degli esiti di XI e IX. Nel secondo si misurano congiuntamente XX, ZZ e YY, come nel programma. Una teoria che specifichi l’interazione dei qubit con l’apparato può far dipendere l’esito di XX dalla diversa disposizione degli strumenti nello stesso laboratorio.

Nella prova CHSH si fa variare la misura eseguita nell’altro laboratorio. La distanza fra le stazioni e l’intervallo fra la scelta lontana e la registrazione locale possono essere tali da escludere che un segnale luminoso giunga in tempo per influire sull’esito. Questa circostanza motiva l’esame della condizione di località espressa dalla (3), che impone alle probabilità un vincolo più restrittivo della sola impossibilità di comunicare mediante la scelta della misura.
```
