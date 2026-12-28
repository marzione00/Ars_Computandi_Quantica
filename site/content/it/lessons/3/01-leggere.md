---
titolo: Il modello a circuiti
obiettivo: Tradurre un circuito in istruzioni OpenQASM, determinarne la dimensione e la profondità e distinguere la sintesi esatta di una porta dalla sua approssimazione.
simbolo: circuito
slide: 3
fonti: R. P. Feynman, Quantum Mechanical Computers, 1985 | D. Deutsch, Quantum Computational Networks, 1989 | A. C.-C. Yao, Quantum Circuit Complexity, 1993 | A. Barenco e altri, Elementary Gates for Quantum Computation, 1995 | Mermin, §§1.7, 6.1
---
Per preparare la coppia di Bell della lezione 2.5 occorre specificare a quale qubit applicare la porta di Hadamard e quale dei due debba controllare la successiva porta CNOT. In un circuito, la posizione dei simboli sulle linee individua i qubit interessati da ciascuna operazione e l’ordine in cui le porte agiscono su uno stesso qubit. Si può così descrivere il calcolo senza scrivere la matrice che rappresenta l’intera trasformazione.

Nel 1985 Richard Feynman adottò una rappresentazione di questo tipo per studiare la realizzazione fisica di un calcolo reversibile. David Deutsch, che nello stesso anno aveva proposto una macchina di Turing quantistica, sviluppò nel 1989 la teoria delle reti quantistiche. Nel 1993 Andrew Yao dimostrò che un calcolo eseguito in tempo polinomiale da una macchina di Turing quantistica si può simulare nel **modello a circuiti** con un numero polinomiale di porte.

Una stessa macchina di Turing accetta ingressi di lunghezza arbitraria, mentre il numero di linee di un circuito è fissato. Per confrontare i due modelli si considera perciò una famiglia di circuiti, uno per ciascuna lunghezza dell’ingresso. La famiglia è *uniforme* in tempo polinomiale se un unico algoritmo classico, data la lunghezza dell’ingresso, costruisce in tempo polinomiale rispetto a essa la descrizione del circuito corrispondente.

## Linee, simboli e istruzioni OpenQASM {#lettura}

Un circuito si legge da sinistra a destra, seguendo su ciascuna linea orizzontale lo stesso qubit in istanti successivi. Un tratto verticale fra due simboli indica che i qubit partecipano alla stessa operazione. In particolare, per la CNOT il punto pieno identifica il controllo e il cerchio con la croce il bersaglio, indipendentemente da quale dei due occupi la linea superiore.

In un circuito booleano il segnale in uscita da una porta può alimentare più ingressi. Per diramare nello stesso modo una linea quantistica bisognerebbe poter produrre due copie di uno stato arbitrario, operazione esclusa dal teorema di non clonazione richiamato nella lezione 1.3.

| Simbolo nel circuito | Istruzione | Effetto nella base di calcolo |
|---|---|---|
| riquadro con la lettera H | `h q;` | trasforma gli stati zero e uno rispettivamente negli stati più e meno |
| punto pieno e cerchio con croce | `cx a, b;` | inverte `b` nei termini in cui `a` vale 1 |
| due punti pieni | `cz a, b;` | cambia il segno delle ampiezze per cui entrambi i qubit valgono 1 |
| due croci | `swap a, b;` | scambia i valori dei due qubit in ciascun termine |
| quadrante | `c = measure q;` | misura il qubit nella base di calcolo e registra l’esito nel bit classico |

I programmi del laboratorio impiegano un sottoinsieme del linguaggio **OpenQASM 3**. Le dichiarazioni indicano i qubit, che il simulatore inizializza nello stato $\ket{0}$, e i bit classici destinati a raccogliere gli esiti delle misure. Le istruzioni successive descrivono le operazioni nell’ordine di esecuzione.

## Preparazione e misura di una coppia di Bell {#coppia}

Nel primo programma la linea superiore rappresenta il qubit a e quella inferiore il qubit b. Scrivendo le cifre da sinistra a destra nello stesso ordine, si ottiene a partire da $\ket{00}$ la successione

$$\ket{00} \mapsto \frac{\ket{00} + \ket{10}}{\sqrt{2}} \mapsto \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

dove la porta H sul primo qubit produce due termini di uguale ampiezza. Usando il primo qubit come controllo, la CNOT lascia invariato il termine 00 e trasforma 10 in 11. La misura del primo qubit seleziona con uguale probabilità uno dei due termini, in ciascuno dei quali la seconda cifra coincide con la prima.

```figura nome=coppia
L’altezza delle colonne rappresenta l’ampiezza di ciascuno stato di base. Nell’ultimo fotogramma la misura del primo qubit ha dato 1 e l’ampiezza di 11 è diventata unitaria.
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

Con **Esegui** si ottiene la distribuzione delle probabilità, mentre con **Passo** si segue una singola esecuzione. Dopo la prima misura si può selezionare il ramo alternativo e verificare che anche in quel caso il secondo esito concordi con il primo. Nella tabella degli esiti la cifra di sinistra corrisponde al bit di indice 1, al quale il programma assegna il risultato della prima misura. Quella di destra corrisponde al bit di indice 0 e riporta il risultato della seconda.

## Universalità, dimensione e profondità di un circuito {#universalita}

La porta NAND è universale per il calcolo booleano perché ogni funzione booleana si può esprimere mediante sole NAND, come si è visto nella lezione 0.3. Per un circuito quantistico l’universalità riguarda le trasformazioni unitarie. Un insieme di porte è **universale** in senso esatto se permette di realizzare ogni trasformazione unitaria con un circuito finito. Nel 1995 Adriano Barenco e collaboratori dimostrarono che per una trasformazione arbitraria su $n$ qubit bastano le porte su un qubit e la CNOT.

La costruzione di Barenco ammette tutte le rotazioni di un qubit. Se si dispone soltanto di un insieme finito di porte, le successioni finite sono numerabili, mentre gli angoli di rotazione formano un continuo. Si richiede allora che ogni trasformazione si possa approssimare con precisione arbitraria, a meno di una fase globale.

Le porte H e T consentono di approssimare le rotazioni di un qubit e, insieme alla CNOT, costituiscono un insieme universale in questo senso. Il teorema di Solovay–Kitaev fornisce un limite superiore al costo dell’approssimazione. Fissata una tolleranza $\varepsilon$ in norma di operatore, per una singola rotazione basta una successione di H e T di lunghezza al più dell’ordine di

$$\log^c \frac{1}{\varepsilon},$$

dove $c$ è una costante indipendente dalla precisione richiesta. Se si dimezza la tolleranza, l’argomento della potenza aumenta soltanto del logaritmo di due.

La **dimensione** di un circuito è il numero delle sue porte. Per definirne la **profondità** si dispongono nello stesso strato le operazioni che si possono eseguire in parallelo su qubit disgiunti. La profondità è il minimo numero di strati che rispetta le dipendenze fra le operazioni. Nella preparazione di due coppie di Bell indipendenti, ad esempio, le due H possono agire nel primo strato e le due CNOT nel secondo. Il circuito ha quindi dimensione quattro e profondità due. Per risalire al tempo di esecuzione occorre conoscere anche la durata fisica delle operazioni.

Per valutare il costo della sintesi esatta si possono contare i parametri della trasformazione. Una matrice unitaria su $n$ qubit ha un numero di parametri reali indipendenti pari al quadrato del numero di righe, ossia quattro elevato a $n$. Per ogni disposizione fissata delle porte, ciascuna porta su un qubit introduce al più quattro parametri reali e la CNOT nessuno. La sintesi esatta di quasi tutte le matrici unitarie richiede pertanto un numero di porte che cresce esponenzialmente con il numero dei qubit.

## Ritorno di fase dalla CNOT al qubit di controllo {#versi}

Su ciascuno stato della base di calcolo la CNOT conserva il valore del controllo. Per studiarne l’effetto sulle ampiezze di una sovrapposizione, si prepari il bersaglio nello stato $\ket{-}$, autovettore di X con autovalore $-1$. Invertendo il bersaglio nella sola componente in cui il controllo vale uno si ottiene

$$(\alpha\ket{0} + \beta\ket{1})\ket{-} \mapsto (\alpha\ket{0} - \beta\ket{1})\ket{-}.$$

Poiché il bersaglio compare come fattore comune nei due termini, il suo stato rimane invariato. Il cambiamento di segno equivale a una porta Z sul controllo e prende il nome di **ritorno di fase**. Nel programma il controllo, preparato nello stato più, passa quindi allo stato meno. L’ultima porta H rende osservabile il cambiamento di fase con una lettura nella base di calcolo.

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

Se il registro parte da uno stato della base di calcolo e ogni porta permuta i vettori della base, a ogni passo è occupata una sola delle $2^n$ configurazioni possibili. Per simulare il circuito basta aggiornare gli $n$ bit che individuano la configurazione corrente. La lezione successiva mostra come ricondurre a questo caso il calcolo di una funzione booleana su un ingresso assegnato.

Una simulazione classica efficiente è possibile anche per i circuiti di Clifford, generati dalle porte H, S e CNOT, con ingressi nella base di calcolo e misure nella stessa base. Per il teorema di Daniel Gottesman ed Emanuel Knill, in questo caso il costo della simulazione è polinomiale nel numero dei qubit e delle porte. Fra gli stati che questi circuiti preparano a partire da qubit inizialmente a zero vi sono le coppie di Bell e lo stato GHZ a tre qubit della raccolta di esempi. La presenza di entanglement da sola non garantisce dunque un vantaggio computazionale. La lezione A.9 ne discute il ruolo nella simulazione dei circuiti su stati puri. L’aggiunta della porta T permette di uscire dalla classe di Clifford e rende universale l’insieme delle porte.

## Esercizio: Scambio di due qubit mediante tre CNOT {#scambio}

Si scambino gli stati dei due qubit impiegando esattamente tre porte `cx`. Poiché le CNOT agiscono per linearità, basta che la stessa successione scambi le due cifre in ciascuno dei quattro stati di base.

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
Se si calcola lo XOR di due bit e si ripete l’operazione con uno dei due, si ritrova il valore dell’altro.
```
```suggerimento
Si alternino i ruoli di controllo e bersaglio nelle tre applicazioni della CNOT.
```
