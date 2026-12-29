---
titolo: L’algoritmo di Simon
obiettivo: Determinare il periodo di una funzione sulle stringhe binarie e stimare quante misure occorrano per ottenere un sistema di equazioni di rango sufficiente.
simbolo: coppie
slide: 60
fonti: D. R. Simon, On the Power of Quantum Computation, 1994 e 1997 | P. W. Shor, The Early Days of Quantum Computation, 2022 | M. Kaplan e altri, Breaking Symmetric Cryptosystems Using Quantum Period Finding, 2016 | Mermin, §2.5, app. G
---
Nell’algoritmo di Bernstein e Vazirani una misura restituisce tutti i coefficienti della funzione lineare. Nel problema di Daniel Simon gli ingressi che danno lo stesso valore si presentano a coppie. Per trovare la stringa che permette di passare da un membro di ogni coppia all’altro si esegue più volte il circuito, ricavando da ciascun esito un’equazione.

Peter Shor racconta nelle memorie del 2022 di aver letto il manoscritto di Simon come membro del comitato scientifico del convegno STOC del 1994. Benché Shor ne avesse sostenuto l’accettazione, il comitato lo respinse. Il lavoro di Simon e quello che ispirò a Shor apparvero insieme, nello stesso anno, negli atti di un altro convegno, FOCS. La versione estesa dell’articolo di Simon uscì nel 1997.

## Periodicità rispetto allo XOR e coppie di ingressi {#problema}

Si consideri una funzione $f$ che a ogni stringa di $n$ bit associa una stringa binaria di lunghezza fissata. Nella variante del problema qui esaminata si assume che esista una stringa non nulla $s$ tale che, per ogni coppia di ingressi,

$$f(x) = f(y) \quad \Leftrightarrow \quad y = x \;\text{oppure}\; y = x \oplus s.$$

Ogni valore assunto dalla funzione ha due controimmagini che si ottengono l’una dall’altra sommando $s$ mediante lo XOR. La stringa $s$ è l’unico periodo non nullo rispetto a questa somma. Si chiede di determinarlo con il minor numero possibile di interrogazioni a $f$.

Per $n = 3$ e $s = 101$ si consideri la funzione $f(x) = (x_2 \oplus x_0,\; x_1)$. Invertendo entrambe le cifre esterne si conserva il loro XOR e si lascia invariata la cifra centrale. La tabella riporta le quattro coppie di ingressi che si ottengono in questo modo.

| Valore di $f$ | Prima stringa $x$ | Seconda stringa $x \oplus s$ |
|---|---|---|
| 00 | 000 | 101 |
| 01 | 010 | 111 |
| 10 | 001 | 100 |
| 11 | 011 | 110 |

## Ricerca classica di una coppia con lo stesso valore {#limite}

Per determinare $s$ basta una *collisione*, ossia una coppia di ingressi distinti $x$ e $y$ con la stessa immagine. Dalla (1) segue infatti $s = x \oplus y$. Se invece le risposte sono tutte diverse, si possono escludere come valori di $s$ gli XOR fra gli ingressi esaminati, al più $q(q-1)/2$ dopo $q$ interrogazioni.

Si scelga $s$ uniformemente fra le $2^n - 1$ stringhe non nulle e si assegnino alle coppie i valori di $f$ estraendoli a caso senza ripetizioni. Si fissino l’ordine di estrazione dei valori per le nuove coppie e le scelte casuali dell’algoritmo, evitando di interrogare due volte lo stesso ingresso. Finché riceve risposte diverse, l’algoritmo segue una sequenza di ingressi determinata da queste sole scelte. La prima collisione richiede che il periodo coincida con uno degli XOR fra gli ingressi della sequenza. Contando i periodi possibili si ottiene

$$P_{\text{collisione}} \leq \frac{q(q-1)}{2\,(2^n - 1)}.$$

Per raggiungere la probabilità 1/2 occorre che $q(q-1)$ sia almeno $2^n - 1$, ossia che il numero $q$ delle interrogazioni cresca almeno come $2^{n/2}$. Se in assenza di collisioni si tenta di indovinare il periodo, si aggiunge un solo valore a quelli per cui si avrebbe successo e l’ordine di grandezza rimane invariato.

Per ottenere una collisione con altrettante interrogazioni, a meno di un fattore costante, si dividano le cifre in due parti di lunghezze quanto più possibile uguali. Si interroghino gli ingressi con la prima parte nulla e quelli con la seconda parte nulla. Ogni periodo non nullo è lo XOR di due ingressi distinti così ottenuti. Per $n = 100$ ciascun insieme comprende circa $10^{15}$ stringhe.

```figura nome=collisioni
Il numero in cima a ciascuna colonna indica la risposta dell’oracolo. Alla quarta interrogazione, per l’ingresso 101, ricompare il valore 00 già ottenuto per 000. Lo XOR dei due ingressi dà il periodo 101.
```

## Interferenza fra gli ingressi di una stessa coppia {#circuito}

Si inizializzino a zero il registro d’ingresso `a` e il registro `b` destinato al valore della funzione. Applicando una porta H a ciascun qubit del primo registro e interrogando una volta l’oracolo della lezione 4.1 si ottiene

$$\frac{1}{\sqrt{2^n}} \sum_{x} \ket{x}\ket{f(x)}.$$

Se si misura il registro `b` e si ottiene $f(x_0)$, nella somma (3) rimangono soltanto i termini corrispondenti a $x_0$ e a $x_0 \oplus s$. Dopo la normalizzazione lo stato del registro `a` è

$$\frac{\ket{x_0} + \ket{x_0 \oplus s}}{\sqrt{2}},$$

da cui una lettura diretta estrarrebbe uno solo dei due ingressi. Per ricavare informazioni su $s$ si applichi invece la trasformazione (5) della lezione 4.2. Poiché $(x_0 \oplus s) \cdot y = (x_0 \cdot y) \oplus (s \cdot y)$, raccogliendo il segno del primo contributo si ottiene

$$\frac{1}{\sqrt{2^{n+1}}} \sum_{y} (-1)^{x_0 \cdot y} \left[ 1 + (-1)^{s \cdot y} \right] \ket{y}.$$

La parentesi quadra vale due se $s \cdot y = 0$ e zero se $s \cdot y = 1$. Si possono quindi osservare le $2^{n-1}$ stringhe ortogonali al periodo, ciascuna con probabilità $2^{-(n-1)}$. Poiché $x_0$ compare soltanto in un segno, l’equazione lineare omogenea nelle cifre di $s$ ha la stessa distribuzione dei coefficienti per qualunque esito della misura di `b`.

Nel programma si omette la misura di `b`. A valori diversi di $f$ corrispondono infatti stati ortogonali del secondo registro. Nel calcolo delle probabilità degli esiti di `a` interferiscono soltanto i termini di una stessa coppia, mentre fra coppie diverse si sommano le probabilità.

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

Per esempio, al valore 10 corrispondono gli ingressi 001 e 100. Nell’ampiezza di un esito del primo registro i due ingressi contribuiscono con segni rispettivamente pari a $(-1)^{y_0}$ e a $(-1)^{y_2}$. I segni concordano se $y_0 = y_2$, come accade per 000, 010, 101 e 111. Negli altri quattro casi i contributi si cancellano. La condizione di ortogonalità per il periodo dell’esempio è appunto $s \cdot y = y_2 \oplus y_0 = 0$.

## Rango del sistema e numero medio di misure {#equazioni}

Le stringhe $y$ che soddisfano $s \cdot y = 0$ formano uno spazio di dimensione $n - 1$, il complemento ortogonale del sottospazio generato dal periodo. Per determinare $s$ bastano quindi $n - 1$ righe linearmente indipendenti. Delle due soluzioni del sistema omogeneo, quella nulla è esclusa per ipotesi.

| Lettura $y$ | Equazione | Vincolo sulle cifre del periodo |
|---|---|---|
| 000 | $0 = 0$ | tutte le stringhe soddisfano l’equazione |
| 010 | $s_1 = 0$ | la cifra centrale è nulla |
| 101 | $s_2 \oplus s_0 = 0$ | le due cifre esterne sono uguali |
| 111 | $s_2 \oplus s_1 \oplus s_0 = 0$ | la cifra centrale è lo XOR delle due esterne |

```figura nome=candidati
La figura rappresenta soltanto le sette stringhe non nulle. Dopo la lettura 010 rimangono 001, 100 e 101. La lettura 111 esclude le prime due. Ogni equazione indipendente dimezza il numero delle soluzioni del sistema se nel conto si include anche la stringa nulla.
```

Poiché l’ultima equazione è la somma modulo due delle due precedenti, qualunque coppia di righe distinte e non nulle impone $s_1 = 0$ e $s_2 = s_0$. Esclusa la soluzione nulla, resta $s = 101$.

Come nel problema sul rango di una matrice binaria casuale in A.12, il sottospazio generato da $k$ righe indipendenti contiene $2^k$ delle $2^{n-1}$ stringhe equiprobabili. La probabilità di aumentare il rango alla misura successiva è dunque

$$p_k = 1 - \frac{2^k}{2^{n-1}}.$$

Finché il rango rimane invariato, la probabilità $p_k$ è costante e il tempo medio di attesa per un incremento è di $1/p_k$ esecuzioni. Sommando le medie si ottiene

$$\sum_{k=0}^{n-2} \frac{1}{p_k} = \sum_{j=1}^{n-1} \frac{1}{1 - 2^{-j}} < n + 1.$$

Per $n = 3$ le probabilità dei due incrementi sono 3/4 e 1/2, per cui occorrono in media $4/3 + 2 = 10/3$ esecuzioni.

Se il rango è insufficiente, esiste sul complemento ortogonale una forma lineare non nulla che si annulla su tutte le righe raccolte. Una forma è determinata dai valori sui vettori di una base, perciò le forme sono tante quante le stringhe dello spazio. Per ogni forma non nulla, il nucleo contiene metà dello spazio. La probabilità che tutte le righe estratte appartengano a quel nucleo si dimezza quindi a ogni nuova estrazione indipendente. Dopo $r$ estrazioni, sommando queste probabilità sulle forme non nulle, si trova che la probabilità di rango insufficiente è minore di $2^{n-1-r}$. Bastano quindi dieci esecuzioni oltre le $n - 1$ indispensabili per ridurre tale rischio a meno di un millesimo.

L’eliminazione di Gauss sulle righe indipendenti richiede al più un numero di operazioni sui bit dell’ordine di $n^3$. Altre due interrogazioni permettono di verificare la soluzione confrontando $f(0)$ con $f(s)$.

## Complessità in interrogazioni e separazione relativizzata {#significato}

Fissata a 1/3 la soglia di errore, basta un numero di interrogazioni quantistiche lineare in $n$. Per un algoritmo classico, anche probabilistico, il numero di interrogazioni necessarie nel caso peggiore è dell’ordine di $2^{n/2}$. Il confronto riguarda l’intera famiglia di oracoli. Per la sola funzione della tabella, conoscendone l’espressione lineare, basterebbero i metodi di A.12.

Nel problema di decisione studiato da Simon si ammette anche che $f$ sia iniettiva e si chiede di distinguere questo caso da quello della (1) con periodo non nullo. Dal risultato di Simon segue l’esistenza di un oracolo rispetto al quale BPP è strettamente contenuta in BQP, nel senso precisato in 4.1.

Nel linguaggio di A.11 le stringhe $0$ e $s$ formano un sottogruppo rispetto allo XOR, le cui classi laterali sono le coppie di ingressi con lo stesso valore di $f$. Si parla di **problema del sottogruppo nascosto** quando si deve determinare un sottogruppo conoscendo una funzione costante su ogni classe laterale e diversa da una classe all’altra.

| Problema | Gruppo | Sottogruppo nascosto |
|---|---|---|
| Simon | stringhe di $n$ bit con lo XOR | $\{0, s\}$ |
| ricerca del periodo, modulo 5 | numeri interi con l’addizione | multipli del periodo $r$ |
| logaritmo discreto | coppie di interi modulo l’ordine | retta di pendenza incognita |

In tutti questi casi il gruppo è commutativo, e la trasformata di Fourier permette di estrarre vincoli sul sottogruppo. Per i gruppi non commutativi non si conosce un metodo generale altrettanto efficace, circostanza che ha conseguenze pratiche, poiché a uno di essi, il gruppo diedrale, è collegato il problema dei vettori corti nei reticoli su cui si fondano gli standard del modulo 8.

Un’applicazione alla crittografia, estranea alle intenzioni originarie, emerse molti anni più tardi. A partire dal 2010 si è osservato che alcune costruzioni della crittografia simmetrica, sicure contro ogni avversario classico, contengono un periodo del tipo (1), e possono essere violate con il procedimento di Simon qualora l’avversario sia in grado di interrogare il cifrario in sovrapposizione. L’ipotesi è molto forte, e i cifrari di uso corrente non ne risultano compromessi; se ne deduce tuttavia che la sicurezza di uno schema dipende dal modello di accesso concesso all’avversario oltre che dalla lunghezza della chiave.

## Esercizio: Funzioni di due bit con periodo 11 {#periodo_11}

Si inserisca fra i due strati di porte H l’oracolo della formula (2) di 4.1 per una funzione con periodo $s = 11$. Alle due coppie di ingressi si assegnino valori distinti, da sommare modulo due al contenuto del qubit `b` lasciando invariato l’ingresso. Sono ammesse entrambe le assegnazioni. Per la (5) le letture 00 e 11 devono avere ciascuna probabilità 1/2.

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
Si mantengano la preparazione e la lettura. L’oracolo deve conservare l’ingresso e sommare al bersaglio la parità o la sua negazione, senza introdurre sfasamenti relativi.
```
```suggerimento
Si assegni un valore alla coppia 00 e 11. Invertendo una sola cifra si deve ottenere l’altro valore, mentre invertendole entrambe si deve ritrovare quello iniziale.
```
