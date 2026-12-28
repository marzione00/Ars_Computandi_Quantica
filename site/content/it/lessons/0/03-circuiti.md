---
titolo: Circuiti booleani, energia e reversibilità
obiettivo: Descrivere un calcolo mediante porte logiche e valutarne il costo fisico.
simbolo: reversibile
fonti: H. M. Sheffer, A Set of Five Independent Postulates for Boolean Algebras, 1913 | C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, 1938 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | C. H. Bennett, Logical Reversibility of Computation, 1973 | T. Toffoli, Reversible Computing, 1980
---
Nella tesi presentata nel 1937 e pubblicata l’anno successivo, Claude Shannon applicò alle reti di interruttori l’algebra della logica elaborata da George Boole a metà dell’Ottocento. La corrispondenza fra lo stato di un interruttore e il valore di verità di una proposizione consentiva di descrivere il funzionamento di una rete mediante una formula e, in molti casi, di ridurre il numero dei componenti semplificando l’espressione algebrica. Il modello di calcolo a circuiti che ne deriva è oggi il più usato anche per descrivere gli algoritmi quantistici.

## Porte e circuiti {#porte}

Un **circuito booleano** è una rete priva di cicli, composta da porte che ricevono uno o due bit e ne restituiscono uno. Con le porte AND, OR e NOT si realizza qualunque funzione $f$ da $n$ bit a un bit, poiché basta costruire, per ogni ingresso $x$ su cui $f(x) = 1$, un prodotto di negazioni e di variabili che valga 1 soltanto in $x$, e unire i risultati con porte OR. Si dice per questo che il loro insieme è **universale**; Henry Sheffer aveva mostrato già nel 1913 che una sola operazione è sufficiente, e questa può essere tanto la NOR, la negazione dell’OR, quanto la NAND, la negazione dell’AND. Charles Sanders Peirce era giunto alla stessa conclusione nel 1880, in uno scritto pubblicato soltanto nel 1933.

```figura nome=sommatore
Nel semisommatore la porta XOR calcola la cifra delle unità della somma di due bit e la porta AND ne determina il riporto.
```

La costruzione generale impiega un numero di porte che può crescere esponenzialmente con $n$, e un argomento di Shannon mostra che per la maggior parte delle funzioni non esiste alternativa. Le funzioni da $n$ bit a uno sono infatti

$$2^{2^n},$$

mentre i circuiti che si possono comporre con $g$ porte sono al più dell’ordine di $(c\,g)^{2g}$, dove $c$ è una costante; affinché bastino a rappresentare tutte le funzioni, $g$ deve essere almeno dell’ordine di $2^n / n$. Ne segue che le funzioni difficili sono la grande maggioranza, sebbene l’argomento non ne indichi alcuna, e la ricerca di una funzione esplicita che richieda circuiti molto estesi rimane uno dei problemi aperti più importanti della disciplina.

A differenza di una macchina di Turing, un circuito tratta ingressi di una sola lunghezza, sicché un algoritmo corrisponde a una famiglia di circuiti, uno per ogni $n$, e si richiede che la famiglia sia **uniforme**, cioè che esista un procedimento efficiente capace di costruirne ogni elemento; la medesima condizione verrà imposta ai circuiti quantistici.

## Il costo fisico dell’informazione {#landauer}

Le porte AND e OR non permettono di risalire dall’uscita agli ingressi: quando un AND restituisce 0, le coppie di ingressi possibili sono tre. Nel 1961 Rolf Landauer, ricercatore dell’IBM, collegò questa proprietà logica alla termodinamica. La cancellazione di un bit porta un sistema da due stati possibili a uno solo e ne riduce l’entropia di $k \ln 2$; poiché l’entropia complessiva non può diminuire, l’ambiente deve riceverne almeno altrettanta, sotto forma di una quantità di calore

$$Q \geq k T \ln 2,$$

dove $k$ è la costante di Boltzmann e $T$ la temperatura assoluta. A 300 kelvin il limite vale circa $2{,}9 \cdot 10^{-21}$ joule, una quantità di alcuni ordini di grandezza inferiore a quella dissipata dai dispositivi attuali, che un esperimento del 2012 ha potuto avvicinare con una singola particella.

```figura nome=cancellazione
Per cancellare il bit codificato nella posizione della particella, il pistone la porta nello stesso stato finale da entrambe le posizioni iniziali, dissipando energia nell’ambiente.
```

## Il principio del calcolo reversibile {#reversibile}

Il principio di Landauer pone un limite alla sola cancellazione, e ci si può chiedere se questa sia indispensabile. Charles Bennett dimostrò nel 1973 che non lo è: ogni macchina di Turing può essere trasformata in una macchina reversibile, che conserva traccia dei passi compiuti, copia il risultato e percorre poi il calcolo a ritroso, restituendo al nastro ausiliario il valore iniziale. Tommaso Toffoli individuò in seguito una porta reversibile universale, che nega il terzo bit quando i primi due valgono 1:

$$(a, b, c) \mapsto (a,\; b,\; c \oplus ab).$$

Ponendo $c = 0$ se ne ricava l’AND, con $c = 1$ il NAND, e quindi ogni funzione booleana. Il programma seguente usa due porte reversibili per costruire il semisommatore; il primo ingresso resta disponibile, e la seconda porta sostituisce la cifra $b$ con la somma.

```esempio vista=matrix
// Somma le cifre a = 1 e b = 1 con due porte reversibili.

// Il qubit contiene il primo addendo, che resta invariato.
qubit a;
// Il qubit contiene il secondo addendo, e riceverà la cifra della somma.
qubit b;
// Il qubit contiene il riporto, inizialmente uguale a 0.
qubit r;
// Tre bit conservano il primo addendo, la somma e il riporto.
bit[3] c;
// Assegna al primo addendo il valore 1.
x a;
// Assegna al secondo addendo il valore 1.
x b;
// La porta di Toffoli calcola il riporto, a AND b.
ccx a, b, r;
// La porta CNOT sostituisce b con a XOR b.
cx a, b;
// Legge il primo addendo.
c[2] = measure a;
// Legge la cifra della somma.
c[1] = measure b;
// Legge il riporto.
c[0] = measure r;
```
```uscita
101 1
```

La reversibilità, nata come questione di economia energetica, si rivelò la condizione che rende possibile il calcolo quantistico, perché l’evoluzione di un sistema quantistico isolato è descritta da operatori unitari, e quindi invertibili. Le porte di Toffoli e CNOT ammettono perciò una duplice lettura, in quanto agiscono come porte classiche sugli stati di base e si estendono per linearità alle loro sovrapposizioni; il modulo 3 ne farà il proprio punto di partenza.

## Esercizio: Il sommatore completo {#completo}

Un sommatore completo riceve due cifre e il riporto proveniente dalla posizione precedente. Si completi il circuito affinché `r` contenga il riporto in uscita, uguale alla maggioranza dei tre ingressi, e `q[0]` la cifra della somma, cioè il loro XOR; il valore finale di `q[2]` e di `q[1]` deve essere quello indicato dal programma di partenza.

```inizio
qubit[3] q;
qubit r;
// Il riporto prodotto dalle prime due cifre.
ccx q[2], q[1], r;
// q[1] diventa lo XOR delle prime due cifre.
cx q[2], q[1];
// Il contributo del riporto in ingresso, q[0].

```
```soluzione confronta=trasformazione
qubit[3] q;
qubit r;
ccx q[2], q[1], r;
cx q[2], q[1];
// Il riporto si produce anche quando lo XOR delle prime due cifre e il riporto in ingresso valgono 1.
ccx q[1], q[0], r;
// La cifra della somma è lo XOR dei tre ingressi.
cx q[1], q[0];
```
```sbagliata
qubit[3] q;
qubit r;
ccx q[2], q[1], r;
cx q[2], q[1];
cx q[1], q[0];
ccx q[1], q[0], r;
```
```suggerimento
Il riporto finale vale 1 se le prime due cifre sono entrambe 1, oppure se una sola di esse è 1 e il riporto in ingresso vale 1. I due casi si escludono a vicenda, e i loro contributi si possono sommare con lo XOR.
```
```suggerimento
La seconda porta di Toffoli deve precedere la CNOT che modifica `q[0]`.
```
