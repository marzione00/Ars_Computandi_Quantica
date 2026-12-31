---
titolo: Il modello a circuiti
obiettivo: Tradurre un circuito in istruzioni OpenQASM, determinarne la dimensione e la profondità e distinguere la sintesi esatta di una porta dalla sua approssimazione.
simbolo: circuito
slide: 3
fonti: R. P. Feynman, Quantum Mechanical Computers, 1985 | D. Deutsch, Quantum Computational Networks, 1989 | A. C.-C. Yao, Quantum Circuit Complexity, 1993 | A. Barenco e altri, Elementary Gates for Quantum Computation, 1995 | Mermin, §§1.7, 6.1
---
Nel circuito della lezione 2.5 la porta di Hadamard prepara il qubit di controllo della CNOT e le due porte producono insieme una coppia di Bell. Invertendone l’ordine, la CNOT lascerebbe invariato lo stato iniziale 00 e la successiva H porterebbe il primo qubit nello stato più, lasciando il secondo nello stato zero. Il disegno del circuito consente di seguire l’ordine delle operazioni e di riconoscere il ruolo di ciascun qubit senza calcolare la matrice dell’intera trasformazione.

Nel 1985 Richard Feynman si servì di circuiti per studiare la realizzazione fisica di un calcolo reversibile. David Deutsch, che nello stesso anno aveva proposto una macchina di Turing quantistica, sviluppò nel 1989 la teoria delle reti quantistiche. Nel 1993 Andrew Yao dimostrò che un calcolo eseguito in tempo polinomiale da una macchina di Turing quantistica si può simulare nel **modello a circuiti** con un numero polinomiale di porte.

Una stessa macchina di Turing può elaborare stringhe di lunghezza arbitraria, mentre il numero di linee di un circuito è fissato. Per confrontare i due modelli si considera perciò una famiglia di circuiti, uno per ciascuna lunghezza dell’ingresso. La famiglia è *uniforme* in tempo polinomiale se un unico algoritmo classico, data la lunghezza dell’ingresso, costruisce la descrizione del circuito corrispondente in un tempo limitato da un polinomio in tale lunghezza.

## Lettura di un circuito e trascrizione in OpenQASM {#lettura}

Ogni linea orizzontale rappresenta un qubit, del quale si segue l’evoluzione procedendo da sinistra a destra. I simboli collegati da un tratto verticale appartengono alla stessa operazione. Nel caso della CNOT, il punto pieno indica il controllo e il cerchio con la croce il bersaglio, qualunque sia l’ordine delle due linee nel disegno.

In un circuito booleano si può diramare il segnale in uscita da una porta verso più ingressi. Per diramare nello stesso modo una linea quantistica bisognerebbe poter duplicare uno stato arbitrario, operazione esclusa dal teorema di non clonazione richiamato in 1.3. Si può invece usare lo stesso qubit come controllo di più porte successive.

| Simbolo nel circuito | Istruzione | Effetto nella base di calcolo |
|---|---|---|
| riquadro con la lettera H | `h q;` | trasforma gli stati zero e uno rispettivamente negli stati più e meno |
| punto pieno e cerchio con croce | `cx a, b;` | inverte `b` nei termini in cui `a` vale 1 |
| due punti pieni | `cz a, b;` | cambia il segno delle ampiezze per cui entrambi i qubit valgono 1 |
| due croci | `swap a, b;` | scambia i valori dei due qubit in ciascun termine |
| quadrante | `c = measure q;` | misura il qubit nella base di calcolo e registra l’esito nel bit classico |

Nei programmi del laboratorio, scritti in un sottoinsieme del linguaggio **OpenQASM 3**, si dichiarano i qubit, che il simulatore inizializza nello stato $\ket{0}$, e i bit classici destinati a registrare gli esiti delle misure. A ciascuna operazione della tabella corrisponde un’istruzione in cui i nomi degli operandi identificano le linee del circuito.

## Preparazione e misura di una coppia di Bell {#coppia}

Nel primo programma il qubit `a` occupa la linea superiore e `b` quella inferiore. Se si scrive a sinistra la cifra di `a` e a destra quella di `b`, le istruzioni `h a;` e `cx a, b;` trasformano lo stato iniziale $\ket{00}$ secondo la successione

$$\ket{00} \mapsto \frac{\ket{00} + \ket{10}}{\sqrt{2}} \mapsto \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

in cui la prima freccia indica l’azione di H e la seconda quella della CNOT. Dei due termini di uguale ampiezza prodotti da H, soltanto 10 ha il controllo a uno. La CNOT lo trasforma perciò in 11 e lascia invariato 00. Poiché in entrambi i termini le due cifre coincidono, noto l’esito della prima lettura si può prevedere con certezza quello della seconda.

```figura nome=coppia
Le colonne rappresentano le ampiezze nella base di calcolo. Nell’ultimo fotogramma, relativo a una prova in cui la prima misura ha dato 1, rimane la sola colonna di 11, di altezza uno.
```

```esempio vista=amplitudes
// Il circuito prepara una coppia di Bell e misura entrambi i qubit nella base di calcolo.

// Il primo qubit occupa nel disegno la linea superiore.
qubit a;
// Il secondo qubit occupa la linea inferiore.
qubit b;
// Il registro conserva a sinistra l’esito di a e a destra quello di b.
bit[2] c;
// La porta H assegna la stessa ampiezza a 00 e a 10.
h a;
// La CNOT trasforma 10 in 11 e lascia invariato 00.
cx a, b;
// La prima lettura dà 0 e 1 con uguale probabilità.
c[1] = measure a;
// La seconda lettura restituisce lo stesso bit della prima.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

Con **Esegui** si ottiene la distribuzione degli esiti. La cifra di sinistra corrisponde a `c[1]`, dove si registra il risultato della lettura di `a`, e quella di destra a `c[0]`, dove si registra quello di `b`.

Per seguire una singola esecuzione si torni all’inizio con «Da capo» e si avanzi con **Passo** fino alla misura di `a`. Si scelga l’altro esito e si misuri `b`, verificando che la seconda cifra concordi con la prima anche nel ramo così selezionato.

## Universalità delle porte e costo della sintesi di un circuito {#universalita}

Nel calcolo booleano la porta NAND è universale perché, come si è visto in 0.3, ogni funzione booleana si può esprimere mediante sole NAND. Nel calcolo quantistico un insieme di porte è **universale** in senso esatto se ogni trasformazione unitaria si può realizzare con una successione finita di porte dell’insieme. Nel 1995 Adriano Barenco e collaboratori dimostrarono che per una trasformazione arbitraria su $n$ qubit bastano le porte su un qubit e la CNOT.

La costruzione di Barenco ammette tutte le rotazioni di un qubit. Già per un asse fissato, gli angoli fra zero e mezzo giro formano un continuo, mentre le successioni finite di porte scelte da un insieme finito sono numerabili. Per un insieme finito di porte si richiede allora che ogni trasformazione si possa approssimare con precisione arbitraria, a meno di una fase globale.

Le porte H e T consentono di approssimare le rotazioni di un qubit e, insieme alla CNOT, costituiscono un insieme universale in questo secondo senso. Per il teorema di Solovay–Kitaev, fissata una tolleranza $\varepsilon$ in norma di operatore, per approssimare una singola rotazione basta una successione di H e T di lunghezza al più dell’ordine di

$$\log^c \frac{1}{\varepsilon},$$

dove l’esponente $c$ è indipendente dalla precisione richiesta. Dimezzando la tolleranza si raddoppia l’argomento del logaritmo, per cui la base della potenza aumenta del logaritmo di due.

La **dimensione** di un circuito è il numero delle sue porte. Per calcolarne la **profondità** si raggruppano in uno stesso strato le operazioni eseguibili in parallelo su qubit disgiunti e si cerca il minimo numero di strati compatibile con le dipendenze fra le porte.

Per preparare due coppie di Bell indipendenti occorrono quattro porte, ma bastano due strati, perché le due H possono agire in parallelo e così pure le due CNOT. La profondità è esattamente due perché, per ciascuna coppia, la CNOT deve seguire la H. Per risalire al tempo di esecuzione occorre conoscere anche la durata fisica delle operazioni.

Per stimare il costo della sintesi esatta si confronti il numero dei parametri liberi del circuito con quello della trasformazione da realizzare. Per una matrice unitaria su $n$ qubit il numero di parametri reali indipendenti è il quadrato del numero di righe, ossia quattro elevato a $n$. A parità di disposizione delle porte, ciascuna operazione su un qubit introduce al più quattro parametri reali e la CNOT nessuno. La sintesi esatta di quasi tutte le trasformazioni unitarie richiede quindi un numero di porte che cresce esponenzialmente con il numero dei qubit.

## Ritorno di fase sul qubit di controllo {#versi}

Nella base di calcolo la CNOT lascia invariata la cifra di controllo. Se però il controllo è in una sovrapposizione, l’inversione del bersaglio può modificare la fase relativa delle due ampiezze. Si prepari il bersaglio nello stato $\ket{-}$, autovettore di X con autovalore $-1$. Poiché X agisce soltanto nel termine in cui il controllo vale uno, si ottiene

$$(\alpha\ket{0} + \beta\ket{1})\ket{-} \mapsto (\alpha\ket{0} - \beta\ket{1})\ket{-}.$$

Lo stato del bersaglio si raccoglie a fattor comune e il segno meno compare nella seconda ampiezza del controllo. L’effetto sul controllo equivale quindi all’azione di Z e prende il nome di **ritorno di fase**.

Nel programma il controllo passa dallo stato più allo stato meno. Poiché i due stati danno le stesse probabilità nella base di calcolo, per distinguerli si applica H prima della lettura. Si ottiene così uno con certezza.

```esempio vista=spheres
// Il circuito rileva sul controllo la fase introdotta dalla CNOT.

// Il qubit a controlla l’inversione.
qubit a;
// Il qubit b è il bersaglio della CNOT.
qubit b;
// Il bit conserva l’esito della misura del controllo.
bit c;
// La prima porta H prepara il controllo nello stato più.
h a;
// La porta X inverte il bersaglio, inizialmente nello stato 0.
x b;
// La porta H trasforma lo stato 1 nello stato meno.
h b;
// La CNOT trasforma lo stato più del controllo nello stato meno e lascia invariato il bersaglio.
cx a, b;
// La porta H trasforma lo stato meno del controllo nello stato 1.
h a;
// La lettura del controllo dà 1 con certezza.
c = measure a;
```
```uscita
1 1
```

## Simulazione classica delle permutazioni e dei circuiti di Clifford {#classico}

Se il registro parte da uno stato della base di calcolo e ogni porta permuta i vettori della base, a ciascun passo una sola delle $2^n$ configurazioni possibili ha ampiezza non nulla. Per simulare il circuito basta quindi aggiornare gli $n$ bit che individuano la configurazione corrente. In 3.2 si mostrerà come ricondurre a questo caso il calcolo di una funzione booleana su un ingresso assegnato.

Le porte H, S e CNOT generano i circuiti di Clifford. Per il teorema di Daniel Gottesman ed Emanuel Knill, se la preparazione e le misure avvengono nella base di calcolo, il costo della simulazione classica di questi circuiti è polinomiale nel numero dei qubit e delle porte.

Fra gli stati che si possono preparare in questo modo a partire da qubit inizialmente a zero figurano la coppia di Bell e lo stato GHZ a tre qubit della raccolta di esempi. La presenza di entanglement è dunque compatibile con una simulazione classica efficiente, come si è discusso in A.9 per gli stati puri. Aggiungendo la porta T alle porte di Clifford si ottiene un insieme universale nel senso dell’approssimazione.

## Esercizio: Scambio di due qubit mediante tre CNOT {#scambio}

Si realizzi lo scambio degli stati di due qubit impiegando esattamente tre porte `cx`. Per linearità è sufficiente verificare che la successione scelta scambi le due cifre in ciascuno dei quattro stati di base.

```inizio
qubit a;
qubit b;
// Si inseriscano le tre CNOT che scambiano gli stati di a e di b.

```
```soluzione confronta=trasformazione
qubit a;
qubit b;
// Per ogni ingresso di base, b assume il valore dello XOR fra le due cifre.
cx a, b;
// La seconda CNOT sostituisce la prima cifra con il valore iniziale della seconda.
cx b, a;
// La terza CNOT elimina da b il contributo della seconda cifra e vi lascia la prima.
cx a, b;
```
```sbagliata
qubit a;
qubit b;
cx a, b;
cx b, a;
```
```sbagliata
qubit a;
qubit b;
h b;
cz a, b;
h b;
cx b, a;
cx a, b;
```
```regola porte="cx" numero=3
Lo scambio deve impiegare esattamente tre porte cx.
```
```suggerimento
Si consideri lo XOR delle due cifre iniziali. Sommandovi di nuovo la prima cifra modulo due si ritrova la seconda, perché il contributo della prima si annulla.
```
```suggerimento
Si alternino i ruoli di controllo e bersaglio nelle tre applicazioni della CNOT.
```
