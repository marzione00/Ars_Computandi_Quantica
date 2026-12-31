---
titolo: Il calcolo reversibile nei circuiti quantistici
obiettivo: Costruire un circuito reversibile per una funzione booleana e ripristinare lo stato iniziale dei qubit ausiliari senza alterare il risultato.
simbolo: reversibile
slide: 59
fonti: C. H. Bennett, Logical Reversibility of Computation, 1973 | E. Fredkin, T. Toffoli, Conservative Logic, 1982 | C. H. Bennett, Time/Space Trade-Offs for Reversible Computation, 1989 | Mermin, §§2.1, 2.3
---
Gli ingressi 00, 01 e 10 danno tutti zero come risultato della congiunzione e diventerebbero indistinguibili se si conservasse soltanto quel bit. In un circuito quantistico l’unitarietà delle porte impone che i tre vettori ortogonali che rappresentano gli ingressi rimangano ortogonali anche dopo la trasformazione.

Una possibilità consiste nel conservare l’ingresso e scrivere il risultato in un registro separato. Per estendere questa costruzione a un’intera rete di porte booleane occorre stabilire come impiegare i risultati intermedi e come riportare allo stato iniziale i qubit che li contengono.

## Rappresentazione reversibile di una funzione booleana {#forma}

Sia $f$ una funzione che a una stringa di $n$ bit associa una stringa di $m$ bit. Quando due ingressi distinti hanno la stessa immagine, la corrispondenza $\ket{x} \mapsto \ket{f(x)}$ manda due vettori ortogonali nello stesso vettore. Si introduca perciò un secondo registro, lungo quanto l’uscita, e si sommi il valore della funzione al suo contenuto iniziale mediante lo XOR cifra per cifra. Sui vettori della base di calcolo si definisce così la trasformazione

$$U_f \ket{x}\ket{y} = \ket{x}\ket{y \oplus f(x)}.$$

Se il secondo registro parte da zero, dopo una sola applicazione della (1) contiene il valore della funzione. Qualunque sia il suo contenuto iniziale, una seconda applicazione lo ripristina, perché l’ingresso rimane invariato e lo XOR di una stringa con se stessa dà la stringa nulla. La (1) è dunque una permutazione dei vettori della base di calcolo che coincide con la propria inversa e che, estesa per linearità, agisce unitariamente su qualunque sovrapposizione.

Per la congiunzione di due bit la (1) è la **porta di Toffoli**, indicata in OpenQASM con `ccx`. Nel programma i due qubit del registro `a` controllano l’inversione del bersaglio `b`, che ha luogo soltanto nel termine in cui entrambi i controlli valgono uno.

```esempio vista=amplitudes
// Il circuito calcola la congiunzione su una sovrapposizione uniforme dei quattro ingressi.

// Il registro a contiene i due qubit di controllo.
qubit[2] a;
// Il bersaglio b parte dallo stato zero.
qubit b;
// L’istruzione applica una porta H a ciascuno dei due controlli.
h a;
// La porta di Toffoli trasforma 110 in 111 e lascia invariati gli altri tre termini presenti.
ccx a[1], a[0], b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

Le prime due cifre di ogni riga identificano l’ingresso e la terza ne dà la congiunzione. Dei quattro termini preparati dalle porte H, l’unico che la Toffoli modifica è 110, che diventa 111. Poiché le quattro ampiezze hanno lo stesso modulo, l’ultima cifra vale uno con probabilità 1/4 e zero con probabilità 3/4. Il simulatore riporta la distribuzione completa, mentre in ciascuna prova si leggerebbe una sola delle quattro stringhe.

## Ripristino del registro di lavoro con il procedimento di Bennett {#ausiliari}

In un circuito booleano il risultato di una porta può alimentare più porte successive. Per conservarlo nella versione reversibile si assegna a ciascuna porta un qubit ausiliario inizialmente a zero. Una Toffoli vi scrive la congiunzione delle due cifre di controllo. Per ottenere la negazione di un bit, si trasferisce il suo valore nell’ausiliario mediante una CNOT e poi lo si inverte con X. Come si è visto in 0.3, congiunzione e negazione bastano per esprimere qualunque funzione booleana.

Se il circuito booleano contiene $T$ porte, ciascuna con una sola uscita, questa costruzione richiede $T$ qubit ausiliari, che nel loro insieme formano il registro di lavoro. Una volta sommato il risultato al registro di destinazione si ha

$$\ket{x}\ket{0}\ket{y} \mapsto \ket{x}\ket{g(x)}\ket{y \oplus f(x)},$$

dove $g(x)$ è la stringa dei valori calcolati nel registro di lavoro per l’ingresso $x$. Due ingressi per i quali questa stringa è diversa lasciano il registro di lavoro in stati ortogonali. Come per i due cammini di 1.4, finché si agisce soltanto sugli altri registri le ampiezze associate a questi ingressi non possono interferire. L’interferenza rimane possibile fra termini che lasciano negli ausiliari la stessa stringa.

Nel procedimento proposto nel 1973 da Charles Bennett, il blocco reversibile $C$ calcola nel registro di lavoro sia i valori intermedi sia il risultato. Una CNOT per ciascuna cifra somma poi il risultato al registro di destinazione, come nella (2).

In ogni termine della sovrapposizione le CNOT lasciano inalterate le cifre dei primi due registri, sui quali si può quindi invertire il calcolo. Applicando le inverse delle porte di $C$ dall’ultima alla prima si riportano a zero tutti gli ausiliari senza intervenire sul registro di destinazione. Il registro di lavoro si trova ora nello stesso stato per tutti gli ingressi.

```figura nome=pulizia
Le tre linee rappresentano i registri nell’ordine della (2). Poiché nella figura il terzo registro parte da zero, dopo il blocco XOR contiene il valore della funzione e lo conserva mentre il blocco C† riporta a zero gli ausiliari.
```

Per chiarire il rapporto fra il procedimento di Bennett e il teorema di non clonazione, si consideri la CNOT con il bersaglio inizialmente a zero. In ciascun termine della base di calcolo la porta copia sul bersaglio la cifra di controllo. Se il controllo è nello stato più, si ottiene così la coppia di Bell di 3.1.

Una misura di X su due copie dello stato più darebbe +1 su entrambi i qubit con certezza. Per la coppia appena preparata, invece, come si è visto in 2.5, con probabilità 1/2 entrambi gli esiti valgono −1.

## Calcolo di una congiunzione a partire dallo XOR di due bit {#pulire}

La funzione $f(x) = (x_2 \oplus x_1) \wedge x_0$ si può calcolare con un solo qubit ausiliario `w`, nel quale due CNOT scrivono lo XOR delle cifre di sinistra. La Toffoli controllata da `w` e dalla terza cifra scrive la congiunzione direttamente nel qubit `b`. Per riportare `w` allo stato iniziale basta quindi eseguire le due CNOT in ordine inverso.

```esempio vista=bonds
// Il circuito calcola (x2 XOR x1) AND x0 e riporta a zero il qubit di lavoro.

// Il registro a contiene le tre cifre dell’ingresso.
qubit[3] a;
// Il qubit w conserva lo XOR delle due cifre di sinistra.
qubit w;
// Il qubit b riceve il risultato.
qubit b;
// Le tre porte H preparano una sovrapposizione uniforme degli otto ingressi.
h a;
// La prima CNOT scrive in w la cifra x2.
cx a[2], w;
// La seconda CNOT somma x1 a w modulo due.
cx a[1], w;
// La porta di Toffoli scrive in b la congiunzione del valore di w con x0.
ccx w, a[0], b;
// Sommando di nuovo x1 a w, si ritrova il valore di x2.
cx a[1], w;
// L’ultima CNOT riporta w a zero per ciascuno degli otto ingressi.
cx a[2], w;
```
```uscita
00000 1/8
00100 1/8
01000 1/8
01101 1/8
10000 1/8
10101 1/8
11000 1/8
11100 1/8
```

Nella tabella, le tre cifre dell’ingresso sono seguite dal valore di `w` e da quello di `b`. Il risultato vale uno se le prime due cifre sono diverse e la terza vale uno, cioè per gli ingressi 011 e 101. Sommando le probabilità delle righe 01101 e 10101 si trova perciò che la probabilità di leggere uno su `b` è 1/4.

Nella scheda **Legami** si confronti lo stato di `w` subito dopo il calcolo dello XOR e dopo le ultime due CNOT. Nel primo caso l’entropia dell’ausiliario vale un bit, nel secondo si annulla. Quest’ultimo dato indica che l’ausiliario è separato dal resto del registro. Per stabilire in quale stato si trovi basta osservare la quarta cifra della tabella, che vale zero in tutte le righe.

## Costo del ripristino e spazio di lavoro {#costo}

Per contare le operazioni si indichi ora con $T$ il numero di porte del blocco reversibile C. Questo numero può superare quello delle porte booleane, poiché, per esempio, la costruzione descritta per la negazione impiega due porte. Se il risultato occupa $m$ bit, fra il blocco diretto e quello inverso si inserisce una CNOT per ciascun bit. Il numero complessivo di porte è dunque

$$2T + m,$$

a condizione che l’inversa di ogni porta sia disponibile come operazione elementare. La (3) dà la dimensione del circuito, mentre per calcolarne la profondità occorre sapere quali porte possano agire in parallelo.

Per ridurre lo spazio di lavoro si possono conservare soltanto le configurazioni raggiunte in alcuni punti del calcolo, a costo di ripetere parte delle operazioni quando occorre ricostruire un risultato intermedio. Nel 1989 Bennett dimostrò che, per una macchina di Turing a più nastri che impiega tempo $T$ e spazio $S$, è possibile una simulazione reversibile con spazio al più dell’ordine di $S \log T$ e tempo al più dell’ordine di $T^{1 + \varepsilon}$, per ogni $\varepsilon$ positivo fissato.

Per un calcolo deterministico di durata polinomiale, anche il tempo della simulazione reversibile è dunque polinomiale. Poiché le porte reversibili permutano i vettori della base di calcolo, un circuito quantistico può eseguire la stessa simulazione e restituire con certezza la risposta corretta. Ogni problema di decisione della classe P appartiene quindi alla classe BQP, la cui definizione nella lezione 4.1 ammette una probabilità di errore limitata.

## Sovrascrittura e ripristino della memoria {#classico}

In un programma classico si può riutilizzare una cella di memoria sovrascrivendone il contenuto quando il dato che vi si conserva non serve più. Se i due valori del bit da cancellare sono equiprobabili e non se ne conserva traccia nei dati disponibili, la cancellazione comporta il costo termodinamico discusso in 0.3.

Nel circuito della (2) l’ingresso determina tutti i risultati intermedi, che si possono quindi ricalcolare a partire dai dati conservati per riportare a zero il registro di lavoro con operazioni reversibili. Se si trasferissero questi risultati all’ambiente, a ingressi diversi potrebbero corrispondere stati ambientali ortogonali. Come nell’interferometro della lezione 1.4, finché l’ambiente conserva questa informazione l’azzeramento dei soli qubit di lavoro non ripristina l’interferenza.

## Esercizio: Disgiunzione di due bit con conservazione dell’ingresso {#or}

Si costruisca un circuito che sommi modulo due al contenuto di `b` la disgiunzione $x_1 \vee x_0$ delle due cifre di `a`. Per ciascuno dei quattro ingressi le cifre di `a` devono rimanere invariate sia quando il bersaglio parte da zero sia quando parte da uno.

```inizio
qubit[2] a;
qubit b;
// Si inseriscano le porte che sommano la disgiunzione al bersaglio.

```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// Le due CNOT sommano al bersaglio lo XOR delle cifre di ingresso.
cx a[1], b;
cx a[0], b;
// Se entrambe le cifre valgono 1, la Toffoli inverte il bersaglio perché in questo caso lo XOR vale 0 e la disgiunzione vale 1.
ccx a[1], a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```suggerimento
Dopo aver sommato lo XOR al bersaglio, si confrontino le tavole di verità dello XOR e della disgiunzione per individuare l’unico ingresso che richiede un’ulteriore inversione.
```
```suggerimento
In alternativa si esprima la disgiunzione mediante la legge di De Morgan. La Toffoli sui controlli negati calcola la congiunzione delle due negazioni. Per completare il circuito occorre invertire anche il bersaglio e ripristinare i controlli.
```
