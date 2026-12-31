---
titolo: Gli algoritmi di Deutsch e di Deutsch–Jozsa
obiettivo: Ricavare dalle ampiezze finali il criterio che distingue una funzione costante da una bilanciata e confrontare il numero di interrogazioni nei modelli classico e quantistico.
simbolo: oracolo
slide: 94
fonti: D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | D. Deutsch, R. Jozsa, Rapid Solution of Problems by Quantum Computation, 1992 | R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, Quantum Algorithms Revisited, 1998 | Mermin, §2.2
---
Se nel circuito di 3.2 si misurano i registri subito dopo il calcolo, si legge il valore della funzione per un solo ingresso. Per stabilire se una funzione di un bit sia costante occorre invece confrontare i valori che assume sui due ingressi. Nel 1985 David Deutsch mostrò che, con una sola interrogazione, si poteva ottenere una risposta conclusiva con probabilità 1/2.

Nella versione pubblicata nel 1998 da Richard Cleve, Artur Ekert, Chiara Macchiavello e Michele Mosca, una sola interrogazione basta a decidere con certezza. Ai due cammini dell’interferometro di 1.1 corrispondono nel circuito i due ingressi della funzione. Dai valori assunti dalla funzione dipende lo sfasamento fra i cammini, che determina a quale uscita si rivela la particella.

## Funzioni costanti e bilanciate di un bit {#problema}

Fra le quattro funzioni da un bit a un bit, $f(x) = 0$ e $f(x) = 1$ sono **costanti** perché ciascuna assume lo stesso valore sui due ingressi. Le altre due, $f(x) = x$ e $f(x) = 1 \oplus x$, si dicono **bilanciate** perché assumono una volta il valore zero e una volta il valore uno. Si può dunque esprimere la risposta con il bit $f(0) \oplus f(1)$, che vale zero per le funzioni costanti e uno per quelle bilanciate.

Si supponga di poter valutare la funzione soltanto mediante un **oracolo** del quale si conosce la modalità d’uso e si ignora la realizzazione interna. Il costo del calcolo si misura contando le chiamate all’oracolo, dette *interrogazioni*.

Se la prima interrogazione classica dà, ad esempio, $f(0) = 0$, la funzione può ancora essere la costante zero oppure l’identità. Poiché ogni risposta dell’oracolo al primo ingresso è compatibile con una funzione costante e una bilanciata, per decidere con certezza occorre una seconda interrogazione sull’altro ingresso.

## Ritorno di fase e interferenza nell’algoritmo di Deutsch {#deutsch}

Si usi l’oracolo reversibile definito dalla (1) di 3.2 con il bersaglio nello stato $\ket{-}$. La somma modulo due agisce come l’identità quando la funzione vale zero e come X quando vale uno. In quest’ultimo caso il vettore del bersaglio cambia segno e per il ritorno di fase studiato in 3.1 si ottiene

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-}.$$

Se il qubit d’ingresso è preparato nello stato $\ket{+}$, applicando la (1) a ciascun termine della sovrapposizione si trova che dopo una sola interrogazione il suo stato è $((-1)^{f(0)}\ket{0} + (-1)^{f(1)}\ket{1})/\sqrt{2}$. Il bersaglio rimane nello stato meno, mentre per confrontare i due segni si applica H al solo qubit d’ingresso, ottenendo

$$\frac{(-1)^{f(0)} + (-1)^{f(1)}}{2}\ket{0} + \frac{(-1)^{f(0)} - (-1)^{f(1)}}{2}\ket{1}.$$

Quando i valori della funzione coincidono si annulla la differenza nella (2) e si legge zero, mentre quando sono diversi si annulla la somma e si legge uno. In entrambi i casi la misura restituisce con certezza $f(0) \oplus f(1)$.

```figura nome=deutsch
A sinistra di H le colonne rappresentano le ampiezze dopo l’interrogazione e a destra quelle che precedono la misura. Una colonna rivolta verso il basso indica un’ampiezza negativa. Si confrontino le due funzioni di ciascuna classe e si osservi come cambi il segno dell’ampiezza finale non nulla.
```

```esempio vista=interference
// Il circuito riconosce che la funzione f(x) = 1 XOR x è bilanciata.

// Il qubit a rappresenta l’ingresso della funzione.
qubit a;
// Il qubit è il bersaglio dell’oracolo.
qubit b;
// Il bit c distingue il caso costante dal caso bilanciato.
bit c;
// La porta X prepara il bersaglio nello stato 1.
x b;
// La porta H trasforma lo stato 1 nello stato meno.
h b;
// La porta H prepara l’ingresso nello stato più.
h a;
// La CNOT somma x al bersaglio modulo due.
cx a, b;
// La porta X aggiunge 1 modulo due e completa l’unica interrogazione.
x b;
// Dopo la porta H i due contributi all’ampiezza di 0 si annullano.
h a;
// L’esito 1 indica che i due valori della funzione sono diversi.
c = measure a;
```
```uscita
1 1
```

Nel programma la CNOT somma al bersaglio il bit d’ingresso e la successiva X vi somma uno. Le due porte realizzano insieme una sola interrogazione. Se si omette quest’ultima porta, si ottiene l’oracolo della funzione $f(x) = x$ e si legge ancora uno.

Negare una funzione cambia infatti entrambi i segni nella (2) e quindi soltanto la fase globale dello stato. Dall’esito della misura si può stabilire che i valori della funzione sono diversi, ma non quale dei due ingressi dia uno.

## Funzioni ammesse e criterio di Deutsch–Jozsa {#jozsa}

Nel 1992 Deutsch e Richard Jozsa estesero il problema a funzioni da $n$ bit a un bit. Una funzione è bilanciata se vale uno per esattamente metà degli ingressi. Già con due bit le due classi non esauriscono le possibilità, perché la congiunzione vale uno soltanto per 11. L’ipotesi che la funzione sia costante oppure bilanciata prende il nome di *promessa*.

Il primo strato di porte H sugli $n$ qubit d’ingresso prepara una sovrapposizione uniforme di $2^n$ termini. Con il bersaglio nello stato meno, una sola interrogazione dell’oracolo introduce i segni $(-1)^{f(x)}$.

Per ricavare l’ampiezza della stringa nulla dopo il secondo strato di porte H si osservi che i due elementi della prima riga della matrice di Hadamard sono uguali. Ciascuna porta contribuisce quindi con lo stesso fattore qualunque sia la cifra d’ingresso. Per ogni vettore di base $\ket{x}$, il coefficiente di $\ket{0 \ldots 0}$ nella sua immagine vale dunque $1/\sqrt{2^n}$. Moltiplicando per questo fattore ciascuna ampiezza in uscita dall’oracolo e sommando su tutti gli ingressi si ottiene

$$A_{0 \ldots 0} = \frac{1}{2^n}\sum_x (-1)^{f(x)}.$$

Per una funzione costante i segni coincidono e la loro media vale $\pm 1$, mentre per una funzione bilanciata i termini positivi e negativi si compensano. La stringa $0 \ldots 0$ si osserva quindi con certezza nel primo caso e con probabilità nulla nel secondo.

Per la congiunzione di due bit, esclusa dalla promessa, i segni sono tre positivi e uno negativo. La loro media è 1/2, per cui la probabilità di leggere 00 è 1/4. In assenza della promessa, dunque, osservare la stringa nulla in una sola prova non basta a concludere che la funzione sia costante.

```esempio vista=amplitudes
// Il circuito verifica che la funzione f(x) = x2 XOR (x1 AND x0) è bilanciata.

// Il registro a contiene le tre cifre dell’ingresso.
qubit[3] a;
// Il qubit è il bersaglio dell’oracolo.
qubit b;
// I tre bit registrano gli esiti delle misure sui qubit di a.
bit[3] c;
// La porta X prepara il bersaglio nello stato 1.
x b;
// La porta H prepara il bersaglio nello stato meno.
h b;
// Il primo strato di porte H assegna la stessa ampiezza agli otto ingressi.
h a;
// La CNOT somma al bersaglio la cifra x2 modulo due.
cx a[2], b;
// La Toffoli somma la congiunzione di x1 e x0 e completa l’interrogazione.
ccx a[1], a[0], b;
// Il secondo strato di porte H annulla le ampiezze delle stringhe che iniziano per 0.
h a;
// La lettura dà sempre una stringa diversa da 000.
c = measure a;
```
```uscita
100 1/4
101 1/4
110 1/4
111 1/4
```

Nel programma a tre bit, la funzione si ottiene sommando modulo due la prima cifra alla congiunzione delle altre due. Fissate le cifre di destra, invertire la prima cambia sempre il valore della funzione. Gli otto ingressi si ripartiscono così in quattro coppie, in ciascuna delle quali la funzione vale una volta zero e una volta uno.

All’uscita dall’oracolo le ampiezze degli ingressi di ciascuna coppia hanno segni opposti. La porta H sul primo qubit ne calcola la somma e la differenza, entrambe divise per la radice quadrata di due. Poiché le somme si annullano, soltanto le stringhe che iniziano per uno hanno ampiezza non nulla.

Per le due cifre di destra, nell’ordine 00, 01, 10 e 11, i segni delle differenze sono +, +, + e −, poiché la congiunzione vale uno soltanto per 11. Le due H rimanenti combinano queste quattro ampiezze a coppie e danno per 100, 101, 110 e 111 rispettivamente 1/2, 1/2, 1/2 e −1/2, a meno di una fase globale.

Al passo 10, subito prima delle misure, la scheda **Ampiezze** riporta anche l’ultima cifra, relativa al bersaglio nello stato meno. Alla stringa 100 del registro d’ingresso corrispondono quindi le righe 1000 e 1001, ciascuna di probabilità 1/8. Poiché si misura soltanto il registro d’ingresso, le due probabilità si sommano e si ritrova il valore 1/4 della tabella. Lo stesso calcolo vale per le altre tre stringhe.

## Costo della decisione certa e del campionamento classico {#confronto}

Per decidere con certezza, un algoritmo classico deterministico richiede nel caso peggiore $2^{n-1} + 1$ interrogazioni. Se infatti su metà degli ingressi si è ottenuta sempre la stessa risposta, la funzione può ancora essere costante oppure assumere il valore opposto su tutti gli altri ingressi. Basta allora interrogare l’oracolo su un nuovo ingresso per distinguere i due casi. Se invece compaiono prima due risposte diverse, la promessa assicura che la funzione sia bilanciata.

Si ammetta ora una probabilità di errore prefissata e si estraggano $k$ ingressi in modo indipendente e uniforme, con reinserimento. Si dichiari costante la funzione se tutte le risposte coincidono e bilanciata altrimenti. La decisione è sempre corretta per una funzione costante. Per una funzione bilanciata si sbaglia soltanto quando le risposte sono tutte zero o tutte uno. Poiché ogni risposta vale zero o uno con uguale probabilità, sommando le probabilità di questi due eventi disgiunti si ottiene

$$P_{\text{errore}} = 2 \cdot \frac{1}{2^k} = \frac{1}{2^{k-1}},$$

indipendente da $n$. Per esempio, con undici interrogazioni la probabilità di errore su una funzione bilanciata vale 1/1024, meno di un millesimo.

La crescita esponenziale del numero di interrogazioni classiche nel caso peggiore dipende dunque dalla richiesta di una risposta certa. Se si ammette una probabilità di errore piccola ma costante, anche nel caso classico il numero di interrogazioni si può limitare indipendentemente dalla lunghezza dell’ingresso.

Nel circuito quantistico una sola interrogazione basta a dare una risposta certa. Per esprimere il costo del calcolo in porte elementari occorre contare sia le porte che realizzano l’oracolo sia quelle che precedono e seguono l’interrogazione. Il circuito a tre bit permette di confrontare le due misure del costo nella lezione 4.1.

## Esercizio: Oracolo della funzione costante uno {#costante}

Si completi il circuito inserendo fra i due strati di porte H sul registro d’ingresso l’oracolo che somma uno modulo due al solo bersaglio `b`. La misura deve dare 00. Poiché lo stesso esito si otterrebbe anche per la funzione costante zero, il correttore verifica inoltre l’azione dell’oracolo sul bersaglio.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// Si inseriscano qui le porte che realizzano l’oracolo sul qubit b.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// La porta X somma 1 al bersaglio modulo due per tutti e quattro gli ingressi.
x b;
h a;
c = measure a;
```
```sbagliata
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
cx a[0], b;
h a;
c = measure a;
```
```regola dopo=4 bersaglio=b
Si mantengano la preparazione e la lettura del circuito iniziale. Il blocco inserito deve scambiare le due ampiezze del qubit b senza controlli né sfasamenti relativi.
```
```suggerimento
Si considerino separatamente i due valori iniziali di `b`. La somma modulo due con uno scambia zero e uno qualunque sia il contenuto del registro `a`.
```
