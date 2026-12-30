---
titolo: L’algoritmo di Simon
obiettivo: Determinare il periodo di una funzione sulle stringhe binarie e stimare quante misure occorrano per ottenere un sistema di equazioni di rango sufficiente.
simbolo: coppie
slide: 60
fonti: D. R. Simon, On the Power of Quantum Computation, 1994 e 1997 | P. W. Shor, The Early Days of Quantum Computation, 2022 | M. Kaplan e altri, Breaking Symmetric Cryptosystems Using Quantum Period Finding, 2016 | Mermin, §2.5, app. G
---
Nell’algoritmo di Bernstein e Vazirani si leggono con una sola misura tutti i coefficienti della funzione lineare. Nel problema di Daniel Simon gli ingressi che danno lo stesso valore della funzione si presentano a coppie. Per determinare la stringa che permette di passare da un membro di ogni coppia all’altro si esegue più volte il circuito, ricavando da ciascun esito un’equazione nelle cifre della stringa cercata.

Nelle memorie del 2022 Peter Shor racconta di aver letto il manoscritto di Simon mentre faceva parte del comitato scientifico del convegno STOC del 1994. Benché Shor ne avesse sostenuto l’accettazione, il comitato lo respinse. Il lavoro di Simon e quello che ispirò a Shor apparvero insieme, nello stesso anno, negli atti del convegno FOCS. Simon pubblicò la versione estesa del proprio articolo nel 1997.

## Periodo di una funzione rispetto allo XOR {#problema}

Sia $f$ una funzione che a ogni stringa di $n$ bit associa una stringa binaria di lunghezza fissata. Si consideri la variante del problema in cui esiste una stringa non nulla $s$ tale che, per ogni coppia di ingressi,

$$f(x) = f(y) \quad \Leftrightarrow \quad y = x \;\text{oppure}\; y = x \oplus s.$$

Lo XOR con $s$ cambia almeno una cifra dell’ingresso. Per la (1), a ciascun valore assunto dalla funzione corrispondono esattamente due ingressi, l’uno ottenuto dall’altro mediante questa operazione. La stringa $s$ è dunque l’unico periodo non nullo rispetto allo XOR. Si chiede di determinarlo con il minor numero possibile di interrogazioni a $f$.

Per $n = 3$ e $s = 101$ si consideri la funzione $f(x) = (x_2 \oplus x_0,\; x_1)$. La seconda componente fissa la cifra centrale dell’ingresso, mentre la prima, pari allo XOR delle cifre esterne, indica se queste sono uguali o diverse. In ogni riga della tabella si passa perciò da un ingresso all’altro invertendo entrambe le cifre esterne.

| Valore di $f$ | Prima stringa $x$ | Seconda stringa $x \oplus s$ |
|---|---|---|
| 00 | 000 | 101 |
| 01 | 010 | 111 |
| 10 | 001 | 100 |
| 11 | 011 | 110 |

## Numero di interrogazioni classiche per ottenere una collisione {#limite}

Per determinare $s$ basta una *collisione*, ossia una coppia di ingressi distinti $x$ e $y$ con la stessa immagine. Dalla (1) segue infatti $s = x \oplus y$. Se le risposte sono tutte diverse, si possono escludere come valori di $s$ gli XOR fra gli ingressi esaminati. Il numero dei valori esclusi è al più $q(q-1)/2$ dopo $q$ interrogazioni, perché più coppie possono escludere lo stesso periodo.

Si scelga $s$ con probabilità uniforme fra le $2^n - 1$ stringhe non nulle. Per assegnare alle coppie i valori di $f$, si estraggano questi ultimi a caso senza ripetizioni, uno per ogni nuova coppia che si incontra.

Si fissino l’ordine di estrazione e le scelte casuali dell’algoritmo, evitando di interrogare due volte lo stesso ingresso. Finché le risposte sono diverse, esse si succedono nell’ordine fissato e determinano la sequenza degli ingressi successivi. La prima collisione può quindi verificarsi soltanto se il periodo coincide con lo XOR di due ingressi di questa sequenza. Dividendo il numero massimo di tali valori per il numero dei periodi possibili si ottiene

$$P_{\text{collisione}} \leq \frac{q(q-1)}{2\,(2^n - 1)}.$$

Affinché la probabilità di una collisione raggiunga 1/2, il prodotto $q(q-1)$ deve essere almeno $2^n - 1$. Il numero $q$ delle interrogazioni deve quindi crescere almeno come $2^{n/2}$. Se in assenza di collisioni l’algoritmo tenta di indovinare il periodo, per ciascuna sequenza di risposte può aggiungere un solo caso favorevole al conteggio. L’ordine di grandezza del limite inferiore rimane invariato.

Per ottenere una collisione con un numero di interrogazioni dello stesso ordine, si dividano le cifre in due blocchi di lunghezze quanto più possibile uguali. Si interroghi la funzione su tutte le stringhe con il primo blocco nullo e su tutte quelle con il secondo blocco nullo. Fra gli ingressi così scelti figurano le due stringhe ottenute dal periodo azzerando a turno uno dei due blocchi. Poiché il loro XOR è il periodo stesso, le due risposte coincidono. Per $n = 100$ ciascun insieme comprende circa $10^{15}$ stringhe.

```figura nome=collisioni
In cima a ogni colonna compare la risposta dell’oracolo. Le prime tre risposte, tutte diverse, escludono i periodi 001, 010 e 011. Alla quarta interrogazione, per l’ingresso 101, si ritrova il valore 00 già ottenuto per 000. Dallo XOR fra 000 e 101 si ricava il periodo 101.
```

## Interferenza fra le ampiezze associate a una coppia di ingressi {#circuito}

Si preparino nello stato zero il registro d’ingresso `a` e il registro `b` destinato al valore della funzione. Una porta H su ciascun qubit di `a` assegna la stessa ampiezza a tutti gli ingressi. Dopo una sola interrogazione dell’oracolo definito in 4.1, lo stato congiunto dei registri è

$$\frac{1}{\sqrt{2^n}} \sum_{x} \ket{x}\ket{f(x)}.$$

Si supponga dapprima di misurare `b`. Se si ottiene $f(x_0)$, nella somma (3) rimangono soltanto i termini di indice $x_0$ e $x_0 \oplus s$. Dopo la normalizzazione lo stato di `a` è

$$\frac{\ket{x_0} + \ket{x_0 \oplus s}}{\sqrt{2}},$$

da cui una misura nella base di calcolo estrarrebbe con uguale probabilità l’uno o l’altro ingresso. Per ricavare una condizione sul periodo $s$ si applichi prima della misura la trasformazione (5) di 4.2. Poiché $(x_0 \oplus s) \cdot y = (x_0 \cdot y) \oplus (s \cdot y)$, si può raccogliere il segno del primo contributo e scrivere lo stato nella forma

$$\frac{1}{\sqrt{2^{n+1}}} \sum_{y} (-1)^{x_0 \cdot y} \left[ 1 + (-1)^{s \cdot y} \right] \ket{y}.$$

Per $s \cdot y = 0$ i due contributi hanno lo stesso segno e la parentesi quadra vale due. Per $s \cdot y = 1$ i segni sono opposti e l’ampiezza si annulla. Le $2^{n-1}$ stringhe ortogonali al periodo sono quindi i soli esiti possibili, ciascuno con probabilità $2^{-(n-1)}$.

Poiché $x_0$ influisce soltanto sul segno delle ampiezze, la distribuzione degli esiti di `a` è la stessa qualunque sia il valore letto su `b`. Le cifre di ogni stringa osservata su `a` sono i coefficienti di un’equazione lineare omogenea nelle cifre di $s$.

Nel programma si omette la misura di `b`. A valori diversi di $f$ corrispondono infatti stati ortogonali del secondo registro. Nel calcolo della probabilità di un esito di `a` si sommano quindi le ampiezze all’interno di ciascuna coppia e le probabilità fra coppie diverse.

```esempio vista=interference
// Il circuito produce una riga del sistema di equazioni per il periodo della funzione.

// Le tre cifre di a rappresentano l’ingresso x.
qubit[3] a;
// I due qubit di b ricevono le cifre del valore della funzione.
qubit[2] b;
// Il registro c conserva i coefficienti dell’equazione.
bit[3] c;
// Le tre porte H preparano una sovrapposizione uniforme degli otto ingressi.
h a;
// La prima CNOT scrive la cifra x2 in b[1].
cx a[2], b[1];
// La seconda CNOT somma x0 a x2 modulo due sullo stesso qubit.
cx a[0], b[1];
// La terza CNOT scrive x1 in b[0] e completa l’unica interrogazione.
cx a[1], b[0];
// Le tre porte H fanno interferire le ampiezze dei due ingressi di ciascuna coppia.
h a;
// La misura di a restituisce una stringa y ortogonale al periodo.
c = measure a;
```
```uscita
000 1/4
010 1/4
101 1/4
111 1/4
```

Si considerino, per esempio, gli ingressi 001 e 100, a cui la funzione assegna il valore 10. I loro contributi all’ampiezza di un esito del primo registro hanno segni rispettivamente pari a $(-1)^{y_0}$ e $(-1)^{y_2}$. Per $y_0 = y_2$ i segni concordano, come accade per 000, 010, 101 e 111. Negli altri quattro casi i contributi si annullano a vicenda. La condizione di ortogonalità per il periodo dell’esempio si scrive infatti $s \cdot y = y_2 \oplus y_0 = 0$.

## Rango del sistema e numero di esecuzioni del circuito {#equazioni}

Le stringhe $y$ che soddisfano $s \cdot y = 0$ costituiscono il complemento ortogonale del sottospazio generato dal periodo. Poiché questo complemento ha dimensione $n - 1$, per determinare $s$ basta raccogliere $n - 1$ righe linearmente indipendenti. Lo spazio delle soluzioni del sistema omogeneo ha allora dimensione uno e contiene due soli vettori, la stringa nulla e il periodo cercato.

| Lettura $y$ | Equazione | Vincolo sulle cifre del periodo |
|---|---|---|
| 000 | $0 = 0$ | tutte le stringhe soddisfano l’equazione |
| 010 | $s_1 = 0$ | la cifra centrale è nulla |
| 101 | $s_2 \oplus s_0 = 0$ | le due cifre esterne sono uguali |
| 111 | $s_2 \oplus s_1 \oplus s_0 = 0$ | la cifra centrale è lo XOR delle due esterne |

```figura nome=candidati
Prima della misura sono ammissibili tutte le sette stringhe non nulle. La lettura 010 impone che la cifra centrale sia zero, per cui rimangono 001, 100 e 101. Fra queste tre stringhe soltanto 101 ha un numero pari di cifre uguali a uno, come richiede la lettura 111. Se si include nel conto anche la stringa nulla, ogni equazione indipendente dalle precedenti dimezza il numero delle soluzioni.
```

Nella tabella, sommando modulo due le equazioni delle righe 010 e 101 si ottiene l’equazione della riga 111. Da due qualunque delle tre righe si può dunque ricavare la terza. Le condizioni $s_1 = 0$ e $s_2 = s_0$, insieme all’esclusione della soluzione nulla, determinano il periodo $s = 101$.

Come nel calcolo del rango di una matrice binaria casuale in A.12, il sottospazio generato da $k$ righe indipendenti contiene $2^k$ delle $2^{n-1}$ stringhe equiprobabili. Il rango aumenta di un’unità se e solo se la misura successiva dà una stringa esterna al sottospazio, evento di probabilità

$$p_k = 1 - \frac{2^k}{2^{n-1}}.$$

Finché il rango rimane invariato, la probabilità $p_k$ è costante. Il tempo medio di attesa per passare al rango successivo è dunque di $1/p_k$ esecuzioni. Sommando i tempi medi di attesa si ottiene

$$\sum_{k=0}^{n-2} \frac{1}{p_k} = \sum_{j=1}^{n-1} \frac{1}{1 - 2^{-j}} < n + 1.$$

Nell’esempio con $n = 3$, tre dei quattro esiti possibili danno una riga non nulla, per cui la probabilità del primo incremento è 3/4. Per il secondo incremento occorre escludere, oltre alla riga nulla, anche la riga già ottenuta. La probabilità scende così a 1/2 e il numero medio di esecuzioni necessarie è $4/3 + 2 = 10/3$.

Se si fissa in anticipo il numero delle esecuzioni, occorre stimare la probabilità che le righe raccolte generino un sottospazio proprio del complemento ortogonale. In tal caso esiste sul complemento una forma lineare non nulla che si annulla su tutte le righe. Basta infatti estendere una base del sottospazio a una base del complemento e assegnare valore uno a un solo vettore aggiunto e zero a tutti gli altri.

Poiché i valori su una base determinano la forma, vi sono tante forme lineari quanti sono i vettori del complemento ortogonale. Il nucleo di ogni forma non nulla ne contiene la metà. A ogni esecuzione indipendente si dimezza quindi la probabilità che tutte le righe appartengano a quel nucleo. Dopo $r$ esecuzioni, sommando queste probabilità sulle forme non nulle, si trova che la probabilità di rango insufficiente è minore di $2^{n-1-r}$. Dieci esecuzioni oltre le $n - 1$ indispensabili riducono dunque tale probabilità a meno di un millesimo.

Raccolte le righe indipendenti, si risolve il sistema mediante l’eliminazione di Gauss con un numero di operazioni sui bit al più dell’ordine di $n^3$. Per controllare la soluzione bastano altre due interrogazioni, dato che per la (1) i valori $f(0)$ e $f(s)$ devono coincidere.

## Complessità in interrogazioni e confronto fra BPP e BQP {#significato}

Con probabilità di errore al più 1/3, per trovare il periodo basta un numero di interrogazioni quantistiche lineare in $n$. Per un algoritmo classico, anche probabilistico, il numero di interrogazioni richieste nel caso peggiore è dell’ordine di $2^{n/2}$. Il confronto riguarda l’intera famiglia di oracoli che soddisfano la (1). Se si conoscesse l’espressione lineare della particolare funzione della tabella, se ne potrebbe determinare il periodo con i metodi di A.12.

Simon studiò anche il problema di decisione in cui si ammette che $f$ possa essere iniettiva e si chiede di distinguere questa eventualità dal caso della (1) con periodo non nullo. Come si è visto in 4.1, dal suo risultato segue l’esistenza di un oracolo rispetto al quale BPP è strettamente contenuta in BQP.

Nel linguaggio di A.11 le stringhe $0$ e $s$ formano un sottogruppo rispetto allo XOR, le cui classi laterali sono le coppie di ingressi con lo stesso valore di $f$. Si parla di **problema del sottogruppo nascosto** quando si deve determinare un sottogruppo conoscendo una funzione costante su ogni classe laterale e diversa da una classe all’altra.

| Problema | Gruppo | Sottogruppo nascosto |
|---|---|---|
| Simon | stringhe di $n$ bit con lo XOR | $\{0, s\}$ |
| ricerca del periodo, modulo 5 | numeri interi con l’addizione | multipli del periodo $r$ |
| logaritmo discreto | coppie di interi modulo l’ordine | retta di pendenza incognita |

In tutti questi casi il gruppo è commutativo, e la trasformata di Fourier permette di estrarre vincoli sul sottogruppo. Per i gruppi non commutativi non si conosce un metodo generale altrettanto efficace, circostanza che ha conseguenze pratiche, poiché a uno di essi, il gruppo diedrale, è collegato il problema dei vettori corti nei reticoli su cui si fondano gli standard del modulo 8.

Un’applicazione alla crittografia, estranea alle intenzioni originarie, emerse molti anni più tardi. A partire dal 2010 si è osservato che alcune costruzioni della crittografia simmetrica, sicure contro ogni avversario classico, contengono un periodo del tipo (1), e possono essere violate con il procedimento di Simon qualora l’avversario sia in grado di interrogare il cifrario in sovrapposizione. L’ipotesi è molto forte, e i cifrari di uso corrente non ne risultano compromessi; se ne deduce tuttavia che la sicurezza di uno schema dipende dal modello di accesso concesso all’avversario oltre che dalla lunghezza della chiave.

## Esercizio: Funzioni di due bit con periodo 11 {#periodo_11}

Fra i due strati di porte H si inserisca l’oracolo della formula (2) di 4.1 per una funzione con periodo $s = 11$. Si assegni il valore zero a una coppia di ingressi e il valore uno all’altra. Sono ammesse entrambe le assegnazioni, purché il circuito conservi l’ingresso e sommi modulo due il valore della funzione al contenuto di `b`. Per la (5) le letture 00 e 11 devono avere ciascuna probabilità 1/2.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
h a;
// L’oracolo deve distinguere la coppia 00 e 11 dalla coppia 01 e 10.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
h a;
// Le due CNOT sommano al bersaglio la parità dell’ingresso, che vale 1 per 01 e 10.
cx a[1], b;
cx a[0], b;
h a;
c = measure a;
```
```sbagliata
qubit[2] a;
qubit b;
bit[2] c;
h a;
cx a[1], b;
h a;
c = measure a;
```
```regola dopo=2 complemento=b
Si mantengano la preparazione e la lettura del programma iniziale. Si verifichi che l’oracolo conservi l’ingresso e sommi al bersaglio la parità o la sua negazione, lasciando invariate le fasi relative.
```
```suggerimento
Si scelga il valore da assegnare a 00 e a 11. Se si inverte una sola cifra di 00 si ottiene uno dei due ingressi a cui spetta il valore opposto. Invertendo anche l’altra cifra si deve ritrovare il valore iniziale.
```
