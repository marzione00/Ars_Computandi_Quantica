---
titolo: Circuiti booleani, energia e reversibilità
obiettivo: Descrivere un calcolo mediante porte logiche e valutarne il costo fisico.
simbolo: reversibile
fonti: H. M. Sheffer, A Set of Five Independent Postulates for Boolean Algebras, 1913 | C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, 1938 | R. Landauer, Irreversibility and Heat Generation in the Computing Process, 1961 | C. H. Bennett, Logical Reversibility of Computation, 1973 | T. Toffoli, Reversible Computing, 1980
---
A ogni cifra letta, l’automa per la parità della lezione 0.2 aggiorna il suo unico bit di memoria calcolando lo XOR fra il valore precedente e la nuova cifra. Fissata la lunghezza della parola, si può assegnare una porta XOR a ciascun passo dell’automa. Per una parola di tre cifre si ottiene un circuito di tre porte in cui l’uscita di ciascuna delle prime due fornisce uno degli ingressi della successiva.

Nella tesi presentata nel 1937 e pubblicata l’anno successivo, Claude Shannon applicò alle reti di interruttori l’algebra della logica elaborata da George Boole a metà dell’Ottocento. La corrispondenza fra i due stati di un interruttore e i valori di verità di una proposizione gli consentì di esprimere con una formula le condizioni in cui la rete conduce corrente. Semplificando l’espressione si ottiene, in molti casi, una rete equivalente con un minor numero di componenti.

## Porte logiche e famiglie di circuiti {#porte}

Un **circuito booleano** è una rete priva di cicli in cui ogni porta calcola una funzione dei bit che riceve in ingresso. Le porte AND e OR calcolano rispettivamente la congiunzione e la disgiunzione di due bit, mentre la porta NOT nega il valore di un bit.

Per realizzare con questi tre tipi di porta una funzione $f$ da $n$ bit a un bit si scelgono nella tavola di verità le righe corrispondenti agli ingressi $x$ per i quali $f(x) = 1$. A ciascuna riga si associa la congiunzione di tutte le variabili, negando quelle che in quella riga valgono 0. Poiché ciascuna congiunzione vale 1 soltanto per l’ingresso $x$ che le corrisponde, la disgiunzione dei termini ottenuti riproduce la funzione assegnata.

Un insieme di porte con cui si può realizzare ogni funzione booleana si dice **universale**. Nel 1913 Henry Sheffer mostrò che si può costruire qualsiasi circuito booleano usando esclusivamente porte NAND, che negano il risultato dell’AND, oppure esclusivamente porte NOR, che negano quello dell’OR. Charles Sanders Peirce era giunto alla stessa conclusione nel 1880, in uno scritto pubblicato soltanto nel 1933.

```figura nome=sommatore
Nel semisommatore lo XOR dà la cifra delle unità della somma, mentre l’AND dà il riporto. Quando entrambi gli addendi valgono 1, la cifra delle unità è 0 e il riporto è 1.
```

Il numero di porte richieste dalla costruzione a partire dalla tavola di verità può crescere esponenzialmente con il numero $n$ delle variabili. Per stabilire in che misura tale crescita dipendesse dalla costruzione scelta, Shannon confrontò il numero delle funzioni booleane con quello dei circuiti di dimensione assegnata. Poiché per ciascuna riga della tavola si può scegliere indipendentemente uno dei due valori di uscita, il numero delle funzioni da $n$ bit a un bit è

$$2^{2^n},$$

mentre il numero dei circuiti con $g$ porte è al più dell’ordine di $(c\,g)^{2g}$, dove $c$ è una costante. Per ottenere questa stima si fissa un insieme finito di tipi di porta a uno o due ingressi e si suppone che il numero di porte sia almeno pari a quello delle variabili. Poiché ciascun ingresso di una porta si collega a una variabile o all’uscita di una porta precedente, il numero di scelte per ciascun collegamento cresce al più linearmente con il numero delle porte.

Dal confronto segue che, per rappresentare tutte le funzioni, occorrono circuiti in cui il numero $g$ delle porte sia almeno dell’ordine di $2^n / n$. Al crescere del numero di variabili, la frazione di funzioni che richiedono circuiti di dimensione esponenziale tende a uno. Poiché il conteggio non identifica le singole funzioni, dimostrare un limite inferiore di questa entità per una funzione assegnata richiede un altro argomento.

Nel caso della parità, la costruzione descritta all’inizio della lezione richiede una sola porta XOR per cifra. Mentre la stessa regola di transizione dell’automa si applica a parole di qualunque lunghezza, il circuito che ne riproduce il calcolo ha un numero fisso di ingressi. A un algoritmo corrisponde dunque una famiglia di circuiti, uno per ciascuna lunghezza $n$ dell’ingresso. Per i circuiti classici come per quelli quantistici si richiede che la famiglia sia **uniforme**, ossia che un unico procedimento efficiente permetta di costruire il circuito per la lunghezza assegnata.

## La cancellazione di un bit e il limite di Landauer {#landauer}

Una porta AND restituisce 0 per le tre coppie 00, 01 e 10. Conservando la sola uscita si perde l’informazione che permetteva di distinguere i tre ingressi, come accade per una porta OR quando l’uscita vale 1.

Nel 1961 Rolf Landauer mise in relazione questa perdita di informazione con il costo termodinamico della cancellazione. Se i due valori iniziali di un bit sono equiprobabili, riportare la memoria a un valore prestabilito ne riduce l’entropia di $k \ln 2$. Poiché l’entropia complessiva non può diminuire, quella dell’ambiente deve aumentare almeno della stessa quantità. A temperatura costante il calore ceduto all’ambiente soddisfa quindi la disuguaglianza

$$Q \geq k T \ln 2,$$

dove $k$ è la costante di Boltzmann e $T$ la temperatura assoluta dell’ambiente. A 300 kelvin il limite è di circa $2{,}9 \cdot 10^{-21}$ joule per bit, diversi ordini di grandezza al di sotto dell’energia dissipata nei dispositivi di uso corrente. Nel 2012 un esperimento condotto su una singola particella permise di avvicinarsi a questo limite.

```figura nome=cancellazione
Il bit indica in quale metà della scatola si trova la particella. Rimosso il setto, il pistone confina la particella nella metà sinistra, così che il valore finale del bit è 0 qualunque fosse il valore iniziale.
```

## Il calcolo reversibile e la porta di Toffoli {#reversibile}

Un calcolo è reversibile se da ciascuna configurazione si può risalire alla precedente. Nel 1973 Charles Bennett dimostrò che una macchina reversibile può simulare qualunque macchina di Turing registrando su un nastro ausiliario le informazioni necessarie per ricostruire i passi compiuti. Dopo aver copiato il risultato su un nastro separato, la macchina esegue in ordine inverso le operazioni che l’hanno prodotto, ripristinando a ogni passo la porzione di nastro ausiliario utilizzata nell’operazione corrispondente.

Anche in un circuito si possono conservare gli ingressi destinando un bit ausiliario al risultato di un’operazione logica. La porta reversibile introdotta da Tommaso Toffoli lascia invariati i primi due bit e inverte il terzo quando entrambi valgono 1, secondo la trasformazione

$$(a, b, c) \mapsto (a,\; b,\; c \oplus ab).$$

Ponendo $c = 0$ si ottiene sul terzo bit il risultato dell’AND, mentre per $c = 1$ si ottiene quello della NAND. L’universalità della NAND garantisce quindi che con porte di Toffoli e bit ausiliari opportunamente inizializzati si possa calcolare qualsiasi funzione booleana.

Nel semisommatore reversibile si calcola per primo il riporto. La porta di Toffoli può così agire sui valori iniziali dei due addendi prima che la porta CNOT sostituisca il secondo addendo $b$ con la cifra delle unità della somma.

```esempio vista=matrix
// Il circuito calcola la somma binaria di 1 e 1.

// Il primo addendo rimane invariato.
qubit a;
// La cifra delle unità della somma prenderà il posto del secondo addendo.
qubit b;
// Il qubit del riporto parte dal valore 0.
qubit r;
// Il registro c conserva i tre valori misurati.
bit[3] c;
// Il primo addendo assume il valore 1.
x a;
// Anche il secondo addendo assume il valore 1.
x b;
// La porta di Toffoli scrive in r il prodotto dei due bit.
ccx a, b, r;
// La porta CNOT sostituisce b con a XOR b.
cx a, b;
// La prima misura registra il valore iniziale di a.
c[2] = measure a;
// Il bit centrale contiene la cifra delle unità.
c[1] = measure b;
// Il bit di destra contiene il riporto.
c[0] = measure r;
```
```uscita
101 1
```

Nella sequenza 101 la prima cifra riproduce il primo addendo, mentre le altre due danno, nell’ordine, le unità e il riporto. Per leggere la somma nella consueta notazione binaria si antepone il riporto alle unità e si ottiene 10, ossia 2 in base dieci.

Anche nel calcolo quantistico le porte sono reversibili, poiché l’evoluzione di un sistema isolato è descritta da operatori unitari e dunque invertibili. Sugli stati di base le porte di Toffoli e CNOT eseguono le operazioni classiche appena descritte, dalle quali si ricava per linearità la loro azione sulle sovrapposizioni. Il modulo 3 svilupperà questa costruzione per una funzione booleana qualunque.

## Esercizio: Il sommatore completo {#completo}

Un sommatore completo riceve le due cifre da sommare e il riporto proveniente dalla posizione precedente. Si completi il circuito in modo che `r` contenga il riporto in uscita, pari a 1 quando almeno due dei tre ingressi valgono 1, e `q[0]` contenga la cifra della somma, pari allo XOR dei tre ingressi. I valori che `q[2]` e `q[1]` assumono dopo le prime due porte devono rimanere invariati.

```inizio
qubit[3] q;
qubit r;
// La porta di Toffoli calcola il riporto delle prime due cifre.
ccx q[2], q[1], r;
// q[1] diventa lo XOR delle prime due cifre.
cx q[2], q[1];
// Si tenga conto del riporto in ingresso, contenuto in q[0].

```
```soluzione confronta=trasformazione
qubit[3] q;
qubit r;
ccx q[2], q[1], r;
cx q[2], q[1];
// Se le due cifre sono diverse, il riporto in uscita coincide con quello in ingresso.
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
Si ha un riporto quando le prime due cifre valgono entrambe 1 oppure quando una sola di esse vale 1 e anche il riporto in ingresso vale 1. Poiché i due casi si escludono a vicenda, lo XOR dei rispettivi contributi coincide con il loro OR.
```
```suggerimento
La seconda porta di Toffoli usa il riporto in ingresso e deve quindi precedere la CNOT che modifica `q[0]`.
```
