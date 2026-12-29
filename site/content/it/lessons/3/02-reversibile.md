---
titolo: Il calcolo reversibile nei circuiti quantistici
obiettivo: Costruire un circuito reversibile per una funzione booleana e ripristinare lo stato iniziale dei qubit ausiliari senza alterare il risultato.
simbolo: reversibile
slide: 59
fonti: C. H. Bennett, Logical Reversibility of Computation, 1973 | E. Fredkin, T. Toffoli, Conservative Logic, 1982 | C. H. Bennett, Time/Space Trade-Offs for Reversible Computation, 1989 | Mermin, §§2.1, 2.3
---
La congiunzione di due bit vale zero per tre ingressi distinti. Se si conservasse soltanto il risultato, sarebbe impossibile stabilire quale fra 00, 01 e 10 lo abbia prodotto. In un circuito quantistico i tre ingressi corrispondono a vettori ortogonali, che una porta unitaria deve trasformare in altrettanti vettori ortogonali. Per calcolare la congiunzione occorre quindi stabilire quali altri dati conservare insieme al risultato.

Per incorporare una funzione booleana in un calcolo reversibile si può conservare l’ingresso e destinare al risultato un registro separato. Occorre allora stabilire quali altri dati si debbano conservare nel corso del calcolo e come liberare la memoria che li contiene prima di far interferire le ampiezze.

## Somma modulo due nel registro di destinazione {#forma}

Sia $f$ una funzione che a una stringa di $n$ bit associa una stringa di $m$ bit. Se due ingressi distinti hanno la stessa immagine, la corrispondenza $\ket{x} \mapsto \ket{f(x)}$ manda due vettori ortogonali nello stesso vettore. Per ottenere una trasformazione unitaria si introduce un secondo registro, della lunghezza dell’uscita, e si somma il valore della funzione al suo contenuto iniziale mediante lo XOR cifra per cifra. Sui vettori della base di calcolo si pone

$$U_f \ket{x}\ket{y} = \ket{x}\ket{y \oplus f(x)}.$$

La somma modulo due di una stringa con sé stessa dà la stringa nulla. Una seconda applicazione della (1) ripristina quindi il contenuto iniziale del registro di destinazione. La trasformazione è una permutazione che coincide con la propria inversa e che, estesa per linearità, agisce unitariamente su qualunque sovrapposizione. Per un ingresso della base di calcolo e un registro di destinazione inizialmente a zero, una sola applicazione vi scrive il valore della funzione.

Per la congiunzione di due bit la (1) coincide con la **porta di Toffoli**, indicata in OpenQASM con `ccx`. I due qubit del registro `a` fungono da controlli e il terzo da bersaglio. La porta lo inverte soltanto se entrambi i controlli valgono uno.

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

Le prime due cifre di ogni riga indicano l’ingresso e l’ultima il valore della congiunzione. Il laboratorio calcola le probabilità di tutte le righe a partire dalle ampiezze. Una singola misura del registro nella base di calcolo restituirebbe una delle quattro stringhe, ciascuna con probabilità 1/4.

## Valori intermedi e procedimento di Bennett {#ausiliari}

In un circuito booleano il risultato di una porta può servire da ingresso a più porte successive. Per conservarlo si può destinare a ogni porta un qubit ausiliario inizialmente nello stato zero. Una Toffoli vi scrive la congiunzione dei bit che si trovano sui due fili di controllo. Per scrivervi la negazione di un bit si copia il bit con una CNOT e si inverte la copia con X. Come si è visto nella lezione 0.3, congiunzione e negazione bastano per esprimere qualunque funzione booleana.

Nella costruzione appena descritta, per un circuito booleano di $T$ porte a una sola uscita ciascuna si riservano $T$ qubit ausiliari. Quando il valore della funzione è stato sommato al registro di destinazione, la trasformazione complessiva è

$$\ket{x}\ket{0}\ket{y} \mapsto \ket{x}\ket{g(x)}\ket{y \oplus f(x)},$$

dove $g(x)$ indica la stringa dei valori che il calcolo ha lasciato nel registro di lavoro per l’ingresso $x$. Se due ingressi producono stringhe ausiliarie diverse, i rispettivi stati del registro di lavoro sono ortogonali. Finché si opera soltanto sugli altri registri, i contributi di quei due ingressi non possono interferire, come accade nella lezione 1.4 quando l’ambiente conserva informazioni sul cammino percorso. Per gli ingressi che lasciano la stessa traccia negli ausiliari l’interferenza rimane possibile.

Nel procedimento proposto nel 1973 da Charles Bennett, il circuito $C$ calcola i valori intermedi e il risultato nel registro di lavoro. Si somma poi ciascuna cifra del risultato al corrispondente qubit di destinazione con una CNOT, ottenendo la (2). Poiché i primi due registri sono rimasti invariati durante la somma, applicando le porte inverse di $C$ dall’ultima alla prima si riportano a zero tutti gli ausiliari. Il registro di destinazione conserva il risultato perché nessuna delle porte di ripristino agisce su di esso.

```figura nome=pulizia
Le tre linee rappresentano i registri nell’ordine della (2). Nella figura il registro di destinazione parte da zero, così che dopo il blocco XOR contiene il valore della funzione. Il blocco C† ripristina gli ausiliari.
```

La CNOT copia su un bersaglio inizialmente a zero il valore di un bit della base di calcolo. Se il controllo è nello stato più, la stessa operazione prepara la coppia di Bell della lezione 3.1. I due qubit hanno esiti concordi nella base di calcolo e ciascuno, considerato separatamente, è in uno stato completamente misto. Questo esempio chiarisce perché la copia delle cifre nei singoli termini della sovrapposizione sia compatibile con il teorema di non clonazione.

## Calcolo di una congiunzione con un solo ausiliario {#pulire}

Per calcolare $f(x) = (x_2 \oplus x_1) \wedge x_0$ basta conservare in un ausiliario lo XOR delle due cifre di sinistra. Si può usare direttamente il qubit `b` come bersaglio della Toffoli, evitando di riservare un secondo ausiliario alla congiunzione. Dopo la Toffoli restano da invertire soltanto le due CNOT che hanno calcolato lo XOR.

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

Nelle etichette le tre cifre dell’ingresso sono seguite dal valore dell’ausiliario e dal risultato. La quinta cifra vale uno soltanto se le prime due sono diverse e la terza vale uno. A questa condizione corrispondono le righe 01101 e 10101, la cui probabilità complessiva è 1/4.

Dopo il calcolo dello XOR la scheda **Legami** indica per l’ausiliario un’entropia di un bit. Dopo le ultime due CNOT l’entropia si annulla, perché l’ausiliario è ormai separato dagli altri qubit. La quarta cifra, uguale a zero in tutte le righe, conferma che il suo stato coincide con quello iniziale.

## Numero di porte e spazio di lavoro {#costo}

Per il conteggio delle operazioni si indichi ora con $T$ il numero di porte del blocco reversibile C, che può superare quello delle porte booleane di partenza. Se il risultato occupa $m$ bit, si impiega una CNOT per ciascuna cifra da trasferire. Poiché il blocco inverso richiede tante porte quante il blocco diretto, il numero complessivo di porte è

$$2T + m,$$

supponendo di disporre dell’inversa di ogni porta come operazione elementare. La (3) dà la dimensione del circuito. Per determinarne la profondità occorrerebbe conoscere anche le dipendenze fra le porte.

Lo spazio di lavoro dipende dal numero di risultati intermedi che si conservano simultaneamente. Per ridurlo si può suddividere il calcolo in tratti, conservare soltanto alcune delle configurazioni raggiunte e ricostruire all’occorrenza i passi intermedi. Nel 1989 Bennett dimostrò che una macchina di Turing a più nastri che impiega tempo $T$ e spazio $S$ ammette una simulazione reversibile con spazio al più dell’ordine di $S \log T$ e tempo al più dell’ordine di $T^{1 + \varepsilon}$, per ogni $\varepsilon$ positivo fissato.

In particolare, un calcolo deterministico di durata polinomiale ammette una simulazione reversibile di durata polinomiale. Poiché le porte reversibili agiscono anche come porte quantistiche, ogni problema di decisione della classe P appartiene alla classe BQP. Come si vedrà nella lezione 4.1, la definizione di BQP ammette una probabilità di errore limitata, mentre sui dati della base di calcolo questa simulazione restituisce la risposta corretta con certezza.

## Sovrascrittura e ripristino della memoria {#classico}

In un programma classico si può riutilizzare una cella di memoria sovrascrivendone il contenuto appena questo cessa di servire. Se il valore precedente è un bit equiprobabile e non ne rimane traccia nei dati disponibili, la cancellazione comporta il costo termodinamico discusso nella lezione 0.3.

Nel circuito della (2) si può riportare il registro di lavoro a zero mediante operazioni reversibili proprio perché l’ingresso, ancora disponibile, determina tutti i valori ausiliari. Se ci si limitasse a trasferire i dati intermedi all’ambiente, vi rimarrebbe una traccia degli ingressi capace di impedire l’interferenza anche dopo l’azzeramento dei qubit.

## Esercizio: Disgiunzione di due bit con conservazione dell’ingresso {#or}

Si sommi modulo due al valore iniziale del qubit `b` la disgiunzione $x_1 \vee x_0$ delle due cifre del registro `a`, lasciando inalterato l’ingresso in ciascun termine della base di calcolo. La trasformazione deve valere per entrambi i possibili valori iniziali del bersaglio.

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
Si confrontino le tavole di verità dello XOR e della disgiunzione per individuare l’unica riga in cui i risultati differiscono.
```
```suggerimento
In alternativa si applichi la legge di De Morgan. Oltre a negare i due controlli prima e dopo la Toffoli, occorre invertire il bersaglio per ottenere la negazione della congiunzione.
```
