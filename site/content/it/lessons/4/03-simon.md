---
titolo: L’algoritmo di Simon
obiettivo: Ricavare un periodo nascosto da un sistema di equazioni modulo 2.
simbolo: coppie
slide: 60
fonti: D. R. Simon, On the Power of Quantum Computation, 1994 e 1997 | P. W. Shor, The Early Days of Quantum Computation, 2022 | M. Kaplan e altri, Breaking Symmetric Cryptosystems Using Quantum Period Finding, 2016 | Mermin, §2.5, app. G
---
Il problema studiato da Daniel Simon nacque dall’intento di rafforzare la separazione ottenuta da Bernstein e Vazirani, e occupa un posto particolare nella storia della disciplina perché condusse direttamente alla fattorizzazione degli interi. L’articolo fu respinto da un convegno del cui comitato scientifico faceva parte Peter Shor, che ne riconobbe l’importanza e ne riprese la struttura per calcolare i logaritmi discreti e poi per fattorizzare; i due lavori apparvero infine insieme, nel 1994, negli atti dello stesso convegno. Dell’algoritmo di Simon interessa quindi, oltre al risultato, lo schema generale: una sovrapposizione di ingressi legati da una relazione, una trasformata di Fourier che ne estrae un vincolo, un calcolo classico che combina i vincoli raccolti.

## Formulazione del problema di Simon {#problema}

Sia $f$ una funzione definita sulle stringhe di $n$ bit e si sappia che esiste una stringa non nulla $s$ per la quale

$$f(x) = f(y) \quad \Leftrightarrow \quad y = x \;\text{oppure}\; y = x \oplus s.$$

La funzione assume dunque ogni valore esattamente due volte, in corrispondenza di ingressi che differiscono per $s$, e si comporta come una funzione periodica nella quale l’addizione è sostituita dallo XOR. Si chiede di determinare $s$ consultando $f$ il minor numero possibile di volte.

Per $n = 3$ e $s = 101$ un esempio è dato dalla funzione $f(x) = (x_2 \oplus x_0,\; x_1)$, che ripartisce gli otto ingressi in quattro coppie.

| Valore di $f$ | Prima stringa $x$ | Seconda stringa $x \oplus s$ |
|---|---|---|
| 00 | 000 | 101 |
| 01 | 010 | 111 |
| 10 | 001 | 100 |
| 11 | 011 | 110 |

## Il limite dei procedimenti classici {#limite}

Un procedimento classico ricava $s$ quando trova una collisione, cioè due ingressi distinti $x$ e $y$ ai quali corrisponde lo stesso valore, poiché allora $s = x \oplus y$. Finché le risposte ottenute sono tutte diverse, l’unica informazione disponibile è che $s$ non coincide con alcuna delle differenze fra gli ingressi esaminati, le quali sono al più $q(q-1)/2$ dopo $q$ interrogazioni. Se $s$ è stata scelta con probabilità uniforme fra le $2^n - 1$ stringhe non nulle, e i valori di $f$ sono assegnati a caso alle coppie, la probabilità di avere trovato una collisione soddisfa

$$P_{\text{collisione}} \leq \frac{q(q-1)}{2\,(2^n - 1)}.$$

Affinché essa raggiunga 1/2 occorre che $q(q-1)$ sia almeno $2^n - 1$, e quindi che $q$ sia dell’ordine di $2^{n/2}$. Il limite è anche raggiungibile, perché un numero di ingressi casuali di quest’ordine contiene con buona probabilità una coppia cercata: è il fenomeno noto in statistica come problema del compleanno, dal quale dipende in crittografia la lunghezza delle funzioni hash. Con $n = 100$ sarebbero necessarie circa $10^{15}$ interrogazioni.

```figura nome=collisioni
Nella ricerca classica di una collisione, il colore identifica il valore assunto dalla funzione per ciascun ingresso della tabella.
```

## Il circuito quantistico {#circuito}

Il circuito impiega un registro `a` per l’ingresso e un registro `b` per il valore. Dopo le prime porte di Hadamard e una sola applicazione dell’oracolo lo stato complessivo è

$$\frac{1}{\sqrt{2^n}} \sum_{x} \ket{x}\ket{f(x)}.$$

Si supponga di misurare il registro `b` e di ottenere il valore $f(x_0)$. Poiché la funzione lo assume soltanto in $x_0$ e in $x_0 \oplus s$, il registro `a` si riduce alla sovrapposizione normalizzata dei due ingressi corrispondenti,

$$\frac{\ket{x_0} + \ket{x_0 \oplus s}}{\sqrt{2}},$$

dalla quale una lettura diretta estrarrebbe uno solo dei termini, scelto a caso e dunque privo di informazioni su $s$. Applicando a ciascun qubit la porta di Hadamard, e ricordando che $(x_0 \oplus s) \cdot y = (x_0 \cdot y) \oplus (s \cdot y)$, si ottiene

$$\frac{1}{\sqrt{2^{n+1}}} \sum_{y} (-1)^{x_0 \cdot y} \left[ 1 + (-1)^{s \cdot y} \right] \ket{y}.$$

Il fattore fra parentesi quadre vale 2 quando $s \cdot y = 0$ e si annulla quando $s \cdot y = 1$, sicché gli esiti possibili sono le $2^{n-1}$ stringhe che soddisfano la prima condizione, ciascuna con probabilità $2^{-(n-1)}$. Il valore $x_0$, che varia da un’esecuzione all’altra, compare soltanto in un segno e non influisce sulle probabilità; ogni esecuzione fornisce pertanto un’equazione lineare omogenea nelle cifre di $s$, qualunque sia stato l’esito della misura di `b`.

La misura di `b` può per la stessa ragione essere omessa, come avviene nel programma seguente. Termini ai quali corrispondono valori diversi di $f$ sono infatti ortogonali, non interferiscono fra loro, e le probabilità degli esiti di `a` si ottengono sommando quelle calcolate separatamente per ciascun valore.

```esempio vista=interference
// Estrae un’equazione sul periodo 101 della funzione f(x) = (x2 XOR x0, x1).

// Il registro contiene l’ingresso della funzione.
qubit[3] a;
// Il secondo registro riceve i due bit del valore.
qubit[2] b;
// Tre bit conservano la stringa y.
bit[3] c;
// Prepara la sovrapposizione uniforme degli otto ingressi.
h a;
// L’oracolo scrive in b[1] la cifra x2.
cx a[2], b[1];
// L’oracolo completa il primo bit del valore, x2 XOR x0.
cx a[0], b[1];
// L’oracolo scrive in b[0] il secondo bit del valore, x1.
cx a[1], b[0];
// Fa interferire i due ingressi di ogni coppia.
h a;
// Legge una stringa y che soddisfa s · y = 0.
c = measure a;
```
```uscita
000 1/4
010 1/4
101 1/4
111 1/4
```

Per seguire il calcolo in un caso particolare si consideri il valore 10, al quale corrispondono gli ingressi 001 e 100. Il segno di ciascun esito è dato da $(-1)^{y_0}$ per il primo ingresso e da $(-1)^{y_2}$ per il secondo: i due contributi si sommano quando $y_0 = y_2$, cioè per 000, 010, 101 e 111, e si elidono negli altri quattro casi, in accordo con la condizione $s \cdot y = y_2 \oplus y_0 = 0$.

## Il sistema di equazioni associato agli esiti di misura {#equazioni}

Le stringhe $y$ che soddisfano $s \cdot y = 0$ formano uno spazio vettoriale di dimensione $n - 1$ sul campo con due elementi, e la stringa $s$ è determinata quando se ne conoscono $n - 1$ linearmente indipendenti, poiché il sistema ammette allora due sole soluzioni, quella nulla, esclusa per ipotesi, e quella cercata. Nell’esempio le letture hanno il significato seguente.

| Lettura $y$ | Equazione | Contributo |
|---|---|---|
| 000 | $0 = 0$ | nessuno |
| 010 | $s_1 = 0$ | determina la cifra centrale |
| 101 | $s_2 \oplus s_0 = 0$ | impone l’uguaglianza delle cifre esterne |
| 111 | $s_2 \oplus s_1 \oplus s_0 = 0$ | somma delle due precedenti |

```figura nome=candidati
Ogni nuova equazione indipendente dimezza il numero delle stringhe compatibili con gli esiti delle misure.
```

Due letture non nulle e distinte danno $s_1 = 0$ e $s_2 = s_0$, e quindi $s = 101$. Il numero di esecuzioni necessarie è variabile, perché una lettura può risultare dipendente dalle precedenti. Quando si possiedono $k$ equazioni indipendenti, le stringhe che non aggiungono informazione sono $2^k$ su $2^{n-1}$, e la probabilità che la lettura successiva sia utile vale

$$p_k = 1 - \frac{2^k}{2^{n-1}}.$$

L’attesa di un evento di probabilità $p_k$ richiede in media $1/p_k$ prove, e il numero medio di esecuzioni è di conseguenza

$$\sum_{k=0}^{n-2} \frac{1}{p_k} = \sum_{j=1}^{n-1} \frac{1}{1 - 2^{-j}} < n + 1.$$

Per $n = 3$ si ottengono $4/3 + 2 = 10/3$ esecuzioni. La probabilità di essere ancora privi di un sistema completo dopo $r$ prove è inoltre inferiore a $2^{n-1-r}$, sicché dieci esecuzioni oltre le $n - 1$ indispensabili riducono il rischio a meno di uno su mille. La risoluzione del sistema è un calcolo classico, che con l’eliminazione di Gauss richiede un numero di operazioni proporzionale a $n^3$, e la soluzione trovata si controlla confrontando $f(0)$ con $f(s)$.

## La separazione fra i modelli di interrogazione {#significato}

Il numero medio di interrogazioni dell’algoritmo è proporzionale a $n$, mentre la (2) ne richiede a ogni procedimento classico, anche probabilistico, un numero dell’ordine di $2^{n/2}$. Rispetto all’oracolo che realizza $f$ la classe BQP contiene dunque problemi estranei a BPP, e la distanza fra i due modelli, che nella costruzione di Bernstein e Vazirani superava ogni polinomio, risulta esponenziale. Il limite inferiore è dimostrato senza ipotesi aggiuntive, ma vale per funzioni accessibili soltanto attraverso le loro risposte, con le cautele esposte nella prima lezione di questo modulo.

La struttura matematica che rende possibile il procedimento si riconosce osservando che le stringhe $0$ e $s$ formano un sottogruppo del gruppo delle stringhe con lo XOR, e che $f$ è costante sulle classi laterali di tale sottogruppo, assumendo valori diversi su classi diverse. Sotto il nome di **problema del sottogruppo nascosto** questa formulazione comprende, con gruppi differenti, la maggior parte degli algoritmi quantistici che offrono un vantaggio esponenziale.

| Problema | Gruppo | Sottogruppo nascosto |
|---|---|---|
| Simon | stringhe di $n$ bit con lo XOR | $\{0, s\}$ |
| ricerca del periodo, modulo 5 | numeri interi con l’addizione | multipli del periodo $r$ |
| logaritmo discreto | coppie di interi modulo l’ordine | retta di pendenza incognita |

In tutti questi casi il gruppo è commutativo, e la trasformata di Fourier permette di estrarre vincoli sul sottogruppo. Per i gruppi non commutativi non si conosce un metodo generale altrettanto efficace, circostanza che ha conseguenze pratiche, poiché a uno di essi, il gruppo diedrale, è collegato il problema dei vettori corti nei reticoli su cui si fondano gli standard del modulo 8.

Un’applicazione alla crittografia, estranea alle intenzioni originarie, emerse molti anni più tardi. A partire dal 2010 si è osservato che alcune costruzioni della crittografia simmetrica, sicure contro ogni avversario classico, contengono un periodo del tipo (1), e possono essere violate con il procedimento di Simon qualora l’avversario sia in grado di interrogare il cifrario in sovrapposizione. L’ipotesi è molto forte, e i cifrari di uso corrente non ne risultano compromessi; se ne deduce tuttavia che la sicurezza di uno schema dipende dal modello di accesso concesso all’avversario oltre che dalla lunghezza della chiave.

## Esercizio: Il periodo 11 {#periodo_11}

Si costruisca un oracolo su due bit il cui periodo sia $s = 11$, servendosi del solo qubit `b` per il valore della funzione. Per la (5) gli esiti possibili devono essere 00 e 11.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
h a;
// L’oracolo deve soddisfare f(00) = f(11) e f(01) = f(10).

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
h a;
// La parità dell’ingresso resta invariata quando si invertono entrambe le cifre.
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
```suggerimento
Occorre una funzione di due bit che conservi il proprio valore quando entrambi vengono invertiti, e che lo cambi quando se ne inverte uno solo.
```
