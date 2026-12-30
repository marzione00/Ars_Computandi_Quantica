---
titolo: Oracoli, interrogazioni e complessità
obiettivo: Distinguere il tempo e lo spazio richiesti da un calcolo dal numero di interrogazioni a un oracolo e interpretare le inclusioni fra P, BPP, BQP e PSPACE.
simbolo: oracolo
fonti: A. M. Turing, On Computable Numbers, 1936 | A. M. Turing, Systems of Logic Based on Ordinals, 1939 | T. Baker, J. Gill, R. Solovay, Relativizations of the P =? NP Question, 1975 | D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | R. P. Feynman, Simulating Physics with Computers, 1982 | Mermin, §2.1
---
Il circuito a tre bit d’ingresso di 3.3 richiede dieci porte prima della misura. Cinque preparano i registri, una CNOT e una Toffoli realizzano l’oracolo e le ultime tre porte H fanno interferire le ampiezze. Se si contano le chiamate all’oracolo, le due porte che calcolano il valore della funzione corrispondono insieme a una sola interrogazione.

Il costo di un algoritmo dipende dunque dalla risorsa che si misura. In 4.2 e 4.3 si confronteranno i procedimenti classici e quantistici in base al numero di interrogazioni necessarie per ricostruire i coefficienti di una funzione lineare o per determinare il periodo di una funzione.

## Classi di complessità per i problemi di decisione {#calcolabilita}

Nella lezione 0.1 si è visto che nessuna macchina del tipo descritto da Alan Turing nel 1936 risolve il problema dell’arresto per tutti gli ingressi. Secondo la **tesi di Church–Turing**, ogni funzione calcolabile mediante un procedimento effettivo è calcolabile anche da una macchina di Turing. Se si accetta la tesi, l’impossibilità dimostrata per le macchine di Turing si estende quindi a tutti i procedimenti effettivi.

Per i problemi decidibili si studia come varino il tempo di esecuzione e lo spazio di memoria in funzione della lunghezza $n$ dell’ingresso. Come in 0.4, si considera efficiente un algoritmo se il tempo di esecuzione nel caso peggiore è limitato da un polinomio in tale lunghezza. La tabella riassume i requisiti di appartenenza a quattro **classi di complessità**.

| Classe | Condizione sul procedimento che decide il problema |
|---|---|
| P | deterministico, con tempo di esecuzione polinomiale |
| BPP | probabilistico classico, in tempo polinomiale, con probabilità di errore al più 1/3 su ogni ingresso |
| BQP | quantistico, in tempo polinomiale, con probabilità di errore al più 1/3 su ogni ingresso |
| PSPACE | deterministico, con spazio di memoria polinomiale, senza richiedere un limite polinomiale sul tempo |

La soglia di errore di 1/3 fissata per BPP e BQP è convenzionale. Si ripeta infatti il calcolo sullo stesso ingresso in un numero dispari di prove indipendenti e si decida a maggioranza. Poiché in ogni prova la risposta corretta ha probabilità almeno pari a 2/3, la probabilità che la maggioranza sbagli decresce esponenzialmente con il numero delle prove. Per scendere sotto qualunque soglia positiva prefissata basta quindi un numero di ripetizioni indipendente dalla lunghezza dell’ingresso.

Fra le quattro classi valgono le inclusioni

$$\mathrm{P} \subseteq \mathrm{BPP} \subseteq \mathrm{BQP} \subseteq \mathrm{PSPACE}.$$

```figura nome=quantistiche
Ogni ripiano comprende tutti i problemi dei ripiani superiori. La larghezza crescente dei ripiani serve a distinguere nel disegno anche le classi che potrebbero coincidere.
```

Poiché un algoritmo probabilistico può eseguire un calcolo deterministico senza compiere alcuna scelta casuale, P è contenuta in BPP.

Un circuito quantistico può a sua volta generare un bit casuale uniforme misurando lo stato $H\ket{0}$. Ripetendo la preparazione e la misura su qubit distinti si ottengono i bit indipendenti necessari per simulare le scelte casuali di un algoritmo classico. Fissati questi bit, il resto del calcolo è deterministico e si può eseguire in forma reversibile come in 3.2. La simulazione di un algoritmo di BPP richiede quindi tempo polinomiale, da cui l’inclusione di BPP in BQP.

Per un problema in BQP la probabilità che il circuito accetti l’ingresso è almeno 2/3 se la risposta corretta è affermativa e al più 1/3 se è negativa. Basta quindi stimare questa probabilità con errore assoluto inferiore a 1/6 e confrontare la stima con 1/2.

Per ciascun esito di accettazione si sommano le ampiezze dei cammini che vi conducono e si calcola il quadrato del modulo della somma. Alla probabilità così ottenuta si aggiungono via via quelle degli altri esiti di accettazione, riutilizzando ogni volta la stessa memoria. Benché il numero dei cammini possa crescere esponenzialmente, per enumerarli e raggiungere la precisione richiesta basta uno spazio polinomiale. Si ottiene così l’inclusione di BQP in PSPACE, dimostrata da Bernstein e Vazirani nel teorema 8.4.

Per ciascuna delle tre inclusioni della (1) resta da stabilire se le due classi coincidano. Se P fosse uguale a PSPACE, anche le due classi intermedie coinciderebbero con P. Dimostrare che BPP è diversa da BQP risolverebbe dunque anche il problema, tuttora aperto, della separazione fra P e PSPACE.

## Costo della simulazione e tesi di Church–Turing estesa {#fisica}

La tesi di Church–Turing riguarda la possibilità di eseguire un calcolo, indipendentemente dal tempo che esso richiede. Secondo la *tesi di Church–Turing estesa*, una macchina di Turing probabilistica può simulare ogni calcolo fisicamente realizzabile impiegando un tempo al più polinomiale nella durata del calcolo originario. La validità di questa versione quantitativa dipende anche dalle leggi fisiche che governano l’evoluzione del dispositivo da simulare.

Ogni volta che si aggiunge un qubit, raddoppia il numero delle ampiezze necessarie per descrivere uno stato puro nella base di calcolo. In una simulazione che conservi in memoria l’intero vettore di stato, lo spazio richiesto cresce dunque esponenzialmente con il numero dei qubit. La stima riguarda questa particolare rappresentazione e lascia aperta la possibilità di metodi classici più economici.

In una relazione del 1981, pubblicata l’anno successivo, Richard Feynman propose di studiare l’evoluzione di un sistema quantistico servendosi di un altro sistema quantistico.

Nel 1985 David Deutsch propose di interpretare la tesi di Church–Turing come un principio fisico di simulazione universale e descrisse una macchina di Turing quantistica. Ethan Bernstein e Umesh Vazirani affrontarono il problema del costo della simulazione nel lavoro presentato nel 1993 e pubblicato in forma estesa nel 1997. In quel lavoro definirono BQP e ne studiarono le relazioni con le altre classi della (1).

## Complessità in interrogazioni e costo del circuito {#interrogazioni}

Nella tesi di dottorato, pubblicata nel 1939, Turing introdusse la nozione di **oracolo** per studiare quali problemi una macchina potesse risolvere disponendo delle risposte a domande di un tipo assegnato. Nel modello a interrogazioni ogni chiamata all’oracolo ha costo unitario. Dal conteggio sono escluse le operazioni con cui l’oracolo calcola la risposta e quelle che l’algoritmo esegue fra due chiamate.

Sia $f$ una funzione che a ogni stringa di $n$ bit associa una stringa di $m$ bit. Si suppone di conoscere inizialmente soltanto la famiglia a cui la funzione appartiene. Un algoritmo classico sceglie un primo ingresso $x_1$ e, ricevuta la risposta $f(x_1)$, può servirsene per scegliere il secondo. In generale la scelta di ciascun ingresso può dipendere da tutte le risposte precedenti.

Fissati il modello di calcolo e la soglia di errore, si considerino gli algoritmi che rispettano tale soglia per ogni funzione della famiglia. Per ciascuno si contano le chiamate necessarie nel caso peggiore. Il minimo fra i valori così ottenuti è la **complessità in interrogazioni** del problema.

Nel modello quantistico si può interrogare l’oracolo su una sovrapposizione di ingressi mediante la trasformazione unitaria introdotta in 3.2,

$$U_f \ket{x}\ket{t} = \ket{x}\ket{t \oplus f(x)},$$

dove il primo registro conserva l’ingresso e nel secondo, detto bersaglio, si somma il valore della funzione al contenuto iniziale, cifra per cifra, modulo due. Per qualunque $f$ una seconda applicazione della stessa trasformazione ripristina il bersaglio, poiché $t \oplus f(x) \oplus f(x) = t$. Se si prepara il primo registro in uno stato della base di calcolo e il bersaglio nello stato $\ket{0}$, misurando il bersaglio dopo una sola applicazione si ottiene la stessa risposta che darebbe l’oracolo classico.

A partire da un circuito booleano per $f$, il procedimento di Bennett permette di costruire un circuito reversibile per $U_f$. Tutte le porte impiegate nella costruzione concorrono alla dimensione del circuito, mentre nel modello a interrogazioni l’intero blocco conta per una chiamata.

Nel caso della congiunzione $f(x) = x_1 \wedge x_0$ basta una porta di Toffoli per realizzare l’oracolo. Al primo programma di 3.2 si sono aggiunte le misure dei due registri, così da leggere in ciascuna prova sia l’ingresso sia il valore della funzione.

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
Le interrogazioni classiche sugli ingressi 01 e 11 danno rispettivamente 0 e 1. Nell’ultima scena, dopo l’interrogazione in sovrapposizione, si legge 100. Le prime due cifre identificano l’ingresso 10 e l’ultima indica che la congiunzione vale zero.
```

I quattro termini che associano ciascun ingresso al corrispondente valore di $f$ hanno la stessa ampiezza. Misurando subito i due registri si osserva quindi ciascuna delle quattro coppie con probabilità 1/4. Si otterrebbe la stessa distribuzione estraendo a caso, con probabilità uniforme, un ingresso $x$ e interrogando su di esso l’oracolo classico.

Nel circuito di 3.3, fra l’interrogazione e la misura si applica invece una porta H a ciascun qubit d’ingresso. Per effetto dell’interferenza la probabilità di leggere la stringa nulla dipende dal numero di ingressi sui quali la funzione vale uno. Proprio le porte H escluse dal conteggio delle interrogazioni permettono in quel circuito di distinguere con certezza le funzioni costanti da quelle bilanciate.

## Relativizzazione delle classi di complessità {#relativizzazione}

Una classe si dice *relativizzata* a un oracolo quando tutte le macchine che la definiscono possono interrogarlo. Per confrontare due classi si mette a disposizione di entrambe lo stesso oracolo, dalla cui scelta può dipendere l’esito del confronto. Nel 1975 Theodore Baker, John Gill e Robert Solovay costruirono due oracoli $A$ e $B$ tali che

$$\mathrm{P}^A = \mathrm{NP}^A, \quad \mathrm{P}^B \neq \mathrm{NP}^B,$$

dove l’esponente indica l’oracolo a disposizione delle macchine. Come si è visto in 0.4, per un problema in NP ogni ingresso con risposta affermativa ammette un certificato di lunghezza polinomiale verificabile in tempo polinomiale. Per gli ingressi con risposta negativa nessun certificato supera la verifica.

Se una dimostrazione dell’uguaglianza fra P e NP rimanesse valida in presenza di qualunque oracolo, contraddirebbe la seconda relazione della (3). Per la stessa ragione, una dimostrazione della disuguaglianza che avesse questa proprietà contraddirebbe la prima.

Anche nel confronto fra BPP e BQP occorre precisare a quali dati abbia accesso l’algoritmo. In 4.2, per esempio, chi conosce la disposizione delle porte può leggere la stringa cercata direttamente dagli indici dei controlli delle CNOT. Se l’unico dato disponibile a ogni interrogazione classica è il bit restituito dall’oracolo, per ricostruire la stringa occorrono tante interrogazioni quante sono le sue cifre.

Dal risultato di Daniel Simon discusso in 4.3 segue che esiste un oracolo rispetto al quale BPP è strettamente contenuta in BQP. Si esclude così una simulazione classica efficiente che debba funzionare per qualunque oracolo e possa soltanto interrogarlo. Se si dispone della descrizione completa del circuito, il problema generale della simulazione efficiente resta aperto.

## Esercizio: Disgiunzione mediante la legge di De Morgan {#disgiunzione}

Si realizzi l’operatore $U_f$ della (2) per la disgiunzione $f(x) = x_1 \vee x_0$. Come nell’esercizio di 3.2, il circuito deve conservare l’ingresso nel registro `a` e invertire il bersaglio se e solo se almeno una cifra dell’ingresso vale uno. Si applichi la legge di De Morgan individuando l’unico ingresso per cui la disgiunzione vale zero. La verifica tiene conto anche delle fasi relative fra i termini di una sovrapposizione.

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
Dopo la `ccx` si ripristinino le due cifre di `a`. Per ciascuno dei quattro ingressi si confronti l’azione compiuta fin qui sul bersaglio con quella richiesta dalla disgiunzione.
```
