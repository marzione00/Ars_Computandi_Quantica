---
titolo: Oracoli, interrogazioni e complessità
obiettivo: Distinguere il tempo e lo spazio richiesti da un calcolo dal numero di interrogazioni a un oracolo e interpretare le inclusioni fra P, BPP, BQP e PSPACE.
simbolo: oracolo
fonti: A. M. Turing, On Computable Numbers, 1936 | A. M. Turing, Systems of Logic Based on Ordinals, 1939 | T. Baker, J. Gill, R. Solovay, Relativizations of the P =? NP Question, 1975 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | R. P. Feynman, Simulating Physics with Computers, 1982 | Mermin, §2.1
---
Per eseguire il circuito a tre bit d’ingresso della lezione 3.3 occorrono dieci porte prima della misura. Cinque preparano i registri, due realizzano l’oracolo e le ultime tre fanno interferire le ampiezze. Per calcolare il costo in interrogazioni si conta invece quante volte il circuito consulta la funzione. In questo esempio la CNOT e la porta di Toffoli che costituiscono l’oracolo valgono insieme una sola chiamata.

Scegliere quale risorsa misurare è il primo passo per confrontare due algoritmi. Nelle lezioni 4.2 e 4.3 si studierà quante interrogazioni occorrano per ricostruire i coefficienti di una funzione lineare o per trovare il periodo di una funzione assegnata.

## Tempo, spazio e probabilità di errore nelle classi di complessità {#calcolabilita}

Secondo la **tesi di Church–Turing**, ogni funzione calcolabile mediante un procedimento effettivo è calcolabile da una macchina di Turing. Nella lezione 0.1 si è visto che nessuna macchina del tipo definito da Alan Turing nel 1936 può decidere il problema dell’arresto in tutti i casi. La tesi permette di estendere questa conclusione a ogni procedimento effettivo.

Per i problemi decidibili, la teoria della complessità studia come varino il tempo di esecuzione e lo spazio di memoria al crescere della lunghezza $n$ dell’ingresso. Come nella lezione 0.4, si considera efficiente un algoritmo il cui tempo di esecuzione nel caso peggiore sia limitato da un polinomio in tale lunghezza. La tabella riassume le condizioni di appartenenza a quattro **classi di complessità** per i problemi di decisione.

| Classe | Condizione sul procedimento che decide il problema |
|---|---|
| P | deterministico, con tempo di esecuzione polinomiale |
| BPP | probabilistico classico, in tempo polinomiale, con probabilità di errore al più 1/3 su ogni ingresso |
| BQP | quantistico, in tempo polinomiale, con probabilità di errore al più 1/3 su ogni ingresso |
| PSPACE | deterministico, con spazio di memoria polinomiale, senza richiedere un limite polinomiale sul tempo |

La soglia di errore di 1/3 fissata per BPP e BQP è convenzionale. Se si ripete il calcolo sullo stesso ingresso in prove indipendenti e si decide a maggioranza, la probabilità di errore decresce esponenzialmente con il numero delle prove. Per scendere sotto qualunque altra soglia positiva prefissata basta quindi un numero di ripetizioni indipendente dalla lunghezza dell’ingresso. Fra le quattro classi valgono le inclusioni

$$\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP} \subseteq \mathrm{PSPACE}.$$

```figura nome=quantistiche
Ciascun livello contiene tutte le classi raffigurate sopra di esso. La diversa larghezza dei ripiani serve a rendere visibili le inclusioni anche quando si ignora se due classi consecutive coincidano.
```

Poiché un algoritmo probabilistico può anche rinunciare a ogni scelta casuale, P è contenuta in BPP. Un circuito quantistico, a sua volta, può generare un bit casuale uniforme misurando lo stato $H\ket{0}$. Ripetendo la preparazione su qubit distinti si ottengono i bit indipendenti necessari all’algoritmo probabilistico, le cui operazioni deterministiche si possono eseguire in forma reversibile come nella lezione 3.2. La simulazione richiede tempo polinomiale, da cui segue la seconda inclusione.

Per dimostrare l’inclusione di BQP in PSPACE si sfrutta il divario fra le due soglie di accettazione. Una stima della probabilità con errore inferiore a 1/6 permette di distinguere i valori fino a 1/3 da quelli a partire da 2/3. Per ciascun esito favorevole si sommano le ampiezze dei cammini che vi conducono e si calcola il quadrato del modulo della somma. Si sommano quindi le probabilità così ottenute, riutilizzando la stessa memoria per ciascun esito. Benché i cammini possano essere in numero esponenziale, per enumerarli ed eseguire il calcolo con la precisione richiesta basta uno spazio polinomiale, come dimostrano Bernstein e Vazirani nel teorema 8.4.

Per nessuna delle tre inclusioni della (1) si sa se le due classi coincidano. Se P coincidesse con PSPACE, anche le due classi intermedie sarebbero uguali. Dimostrare che BPP è diversa da BQP risolverebbe dunque anche il problema, tuttora aperto, della separazione fra P e PSPACE.

## La tesi di Church–Turing estesa e la simulazione dei sistemi fisici {#fisica}

La tesi formulata nella lezione 0.1 non pone limiti al tempo necessario per simulare un calcolo. Una sua versione quantitativa, detta *tesi di Church–Turing estesa*, afferma che una macchina di Turing probabilistica può simulare ogni calcolo fisicamente realizzabile con un aumento al più polinomiale del tempo di esecuzione. La validità di questa seconda affermazione dipende anche dalle leggi fisiche che regolano l’evoluzione del dispositivo.

Per descrivere lo stato puro di un sistema di qubit nella base di calcolo occorre, in generale, raddoppiare il numero delle ampiezze ogni volta che si aggiunge un qubit. Nella relazione del 1981 pubblicata l’anno successivo, Richard Feynman propose di studiare l’evoluzione di un sistema quantistico mediante un altro sistema quantistico. La crescita del numero delle ampiezze spiega la difficoltà della simulazione diretta, senza escludere l’esistenza di metodi classici più economici.

Nel 1985 David Deutsch propose di interpretare la tesi di Church–Turing come un principio fisico di simulazione universale e descrisse un modello quantistico della macchina di Turing. Il costo della simulazione fu oggetto del lavoro che Ethan Bernstein e Umesh Vazirani presentarono nel 1993 e pubblicarono in forma estesa nel 1997. A loro si devono la definizione di BQP e lo studio delle sue relazioni con le classi della (1).

## Interrogazioni classiche e quantistiche a una funzione {#interrogazioni}

Nella tesi di dottorato, pubblicata nel 1939, Turing introdusse la nozione di **oracolo** per studiare quali problemi diventino risolubili quando una macchina può ottenere dall’esterno la risposta a domande di un tipo assegnato. Nel modello a interrogazioni si assume come unità di costo una chiamata all’oracolo e si escludono dal conteggio sia le operazioni interne all’oracolo sia quelle eseguite fra una chiamata e la successiva.

Sia $f$ una funzione che a ogni stringa di $n$ bit associa una stringa di $m$ bit. Della funzione si conosce soltanto la famiglia a cui appartiene. Un algoritmo classico sceglie un ingresso $x_1$ e, ricevuta la risposta $f(x_1)$, può tenerne conto nella scelta dell’ingresso successivo.

Fissati il modello di calcolo e la soglia di errore, per ciascun algoritmo che rispetti tale soglia su ogni funzione della famiglia si conta il numero di chiamate nel caso peggiore. La **complessità in interrogazioni** del problema è il minimo di questo numero al variare dell’algoritmo.

Per interrogare la funzione su una sovrapposizione di ingressi si impiega la trasformazione unitaria della lezione 3.2,

$$U_f \ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)},$$

dove il primo registro conserva l’ingresso e il secondo, detto bersaglio, riceve la somma modulo due, cifra per cifra, del proprio contenuto e del valore della funzione. Qualunque sia $f$, due applicazioni successive ripristinano il bersaglio, poiché $t \oplus f(x) \oplus f(x) = t$. Quando il primo registro è in uno stato della base di calcolo e il bersaglio è nello stato $\ket{0}$, la misura del secondo registro fornisce la stessa risposta di un’interrogazione classica.

Se si dispone di un circuito booleano per $f$, il procedimento di Bennett permette di costruire un circuito per $U_f$. Il numero di porte necessario alla costruzione concorre al costo complessivo del calcolo, mentre nel modello a interrogazioni l’intero circuito conta come una chiamata.

Nel programma seguente l’oracolo della congiunzione $f(x) = x_1 \wedge x_0$ è una sola porta di Toffoli. Rispetto al primo programma della lezione 3.2 si sono aggiunte le misure di entrambi i registri.

```esempio vista=amplitudes
// Il circuito calcola la congiunzione e misura i due ingressi e il risultato.

// Le due cifre di a rappresentano l’ingresso della funzione.
qubit[2] a;
// Il bersaglio b parte dallo stato zero.
qubit b;
// In c le prime due cifre indicano l’ingresso e la terza il valore della funzione.
bit[3] c;
// Le due porte H assegnano la stessa ampiezza a ciascuno dei quattro ingressi.
h a;
// La Toffoli inverte b soltanto nel termine in cui a vale 11.
ccx a[1], a[0], b;
// La prima misura registra la cifra di sinistra dell’ingresso.
c[2] = measure a[1];
// La seconda misura completa la lettura dell’ingresso.
c[1] = measure a[0];
// L’ultima misura dà 1 se e solo se le prime due hanno dato entrambe 1.
c[0] = measure b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

```figura nome=oracolo
Le interrogazioni classiche sugli ingressi 01 e 11 danno rispettivamente 0 e 1. Nell’ultima scena, dopo l’interrogazione in sovrapposizione, la misura ha selezionato la coppia formata dall’ingresso 10 e dal valore 0, ossia la riga 100 della tabella.
```

Dopo l’interrogazione, a ciascuno dei quattro ingressi è associato il corrispondente valore di $f$. Poiché i quattro termini hanno la stessa ampiezza, la misura restituisce ciascuna coppia con probabilità 1/4. Un algoritmo classico che estraesse $x$ uniformemente prima di interrogare la funzione produrrebbe esattamente la stessa distribuzione.

Nella lezione 3.3, invece, fra l’interrogazione e la misura si applicava una porta H a ciascun qubit d’ingresso. Per effetto dell’interferenza, la probabilità della stringa nulla dipendeva dal numero di ingressi sui quali la funzione valeva uno. Il confronto con la misura diretta chiarisce il ruolo delle operazioni che il modello esclude dal conteggio.

## Relativizzazione delle classi di complessità {#relativizzazione}

Quando si concede a tutte le macchine che definiscono una classe l’accesso allo stesso oracolo, si dice che la classe è *relativizzata* a quell’oracolo. La relazione fra due classi può allora dipendere dall’oracolo scelto. Nel 1975 Theodore Baker, John Gill e Robert Solovay costruirono due oracoli $A$ e $B$ tali che

$$\mathrm{P}^A = \mathrm{NP}^A, \quad \mathrm{P}^B \neq \mathrm{NP}^B,$$

dove l’esponente indica l’oracolo a disposizione delle macchine. Come si è visto nella lezione 0.4, un problema di decisione appartiene a NP se per ogni ingresso con risposta affermativa esiste un certificato di lunghezza polinomiale verificabile in tempo polinomiale, mentre per gli ingressi con risposta negativa nessun certificato supera la verifica.

Se una dimostrazione dell’uguaglianza fra P e NP restasse valida in presenza di qualunque oracolo, contraddirebbe la seconda relazione della (3). Una dimostrazione della disuguaglianza con la stessa proprietà contraddirebbe la prima.

Anche per BPP e BQP occorre specificare quali informazioni sulla funzione siano accessibili all’algoritmo. Nella lezione 4.2, per esempio, dai fili di controllo delle CNOT si ricostruisce direttamente la stringa cercata. Se si dispone soltanto delle risposte classiche dell’oracolo occorrono tante interrogazioni quante sono le cifre della stringa.

Il risultato di Daniel Simon, discusso nella lezione 4.3, implica l’esistenza di un oracolo rispetto al quale BPP è strettamente contenuta in BQP. Si esclude così una simulazione classica efficiente che debba funzionare per qualunque oracolo e possa soltanto interrogarlo. Resta aperto il problema generale della simulazione efficiente quando si dispone della descrizione completa del circuito.

## Esercizio: Disgiunzione mediante la legge di De Morgan {#disgiunzione}

Si realizzi l’operatore $U_f$ della (2) per la disgiunzione $f(x) = x_1 \vee x_0$. Come nell’esercizio della lezione 3.2, il registro `a` deve conservare l’ingresso e al bersaglio si deve applicare X se e solo se almeno una cifra dell’ingresso vale uno. Per applicare la legge di De Morgan si consideri l’unico ingresso per cui la disgiunzione vale zero. La verifica confronta anche le fasi relative dei termini di una sovrapposizione.

```inizio
qubit[2] a;
qubit b;
// Si inseriscano le porte che sommano al bersaglio la disgiunzione dei due bit.

```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// Le due porte X negano le cifre dell’ingresso.
x a;
// La Toffoli inverte il bersaglio soltanto se l’ingresso originario era 00.
ccx a[1], a[0], b;
// Le due porte X ripristinano l’ingresso.
x a;
// L’ultima X annulla l’inversione per 00 e inverte il bersaglio negli altri tre casi.
x b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
x a;
ccx a[1], a[0], b;
x b;
```
```suggerimento
Per la legge di De Morgan, $x_1 \vee x_0$ si ottiene negando la congiunzione delle negazioni di $x_1$ e di $x_0$.
```
```suggerimento
Dopo la `ccx` occorre ripristinare entrambe le cifre del registro `a`. Si controlli infine in quali casi il bersaglio deve ancora essere invertito.
```
