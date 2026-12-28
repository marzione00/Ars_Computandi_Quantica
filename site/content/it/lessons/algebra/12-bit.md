---
titolo: Algebra lineare sui bit
obiettivo: Risolvere sistemi lineari sul campo a due elementi e utilizzare i sottospazi ortogonali nello studio dei codici correttori e dei circuiti quantistici.
simbolo: codici
fonti: G. Boole, An Investigation of the Laws of Thought, 1854 | C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, 1938 | R. W. Hamming, Error Detecting and Error Correcting Codes, 1950 | E. R. Berlekamp, R. J. McEliece, H. C. A. van Tilborg, On the Inherent Intractability of Certain Coding Problems, 1978 | D. Gottesman, The Heisenberg Representation of Quantum Computers, 1998 | A. Blum, A. Kalai, H. Wasserman, Noise-Tolerant Learning, the Parity Problem, and the Statistical Query Model, 2003 | K. N. Patel, I. L. Markov, J. P. Hayes, Efficient Synthesis of Linear Reversible Circuits, 2003 | S. Aaronson, D. Gottesman, Improved Simulation of Stabilizer Circuits, 2004 | J. F. Grcar, How Ordinary Elimination Became Gaussian Elimination, 2011 | Lay, §§1.1, 1.2, 1.5, 4.2, 4.6 | Mermin, §§2.5, 5.6
---
Un testo cinese compilato circa duemila anni fa descrive già il metodo di eliminazione per sistemi lineari con tre, quattro e cinque incognite. In Europa lo espose Isaac Newton e più tardi Gauss ne perfezionò la notazione per i propri calcoli astronomici. Lo studio delle operazioni sui valori 0 e 1 si sviluppò invece nell’ambito della logica, a partire dall’opera di George Boole sulle leggi del pensiero del 1854. Le applicazioni ai circuiti a relè, presentate da Claude Shannon nella tesi del 1937, ne mostrarono l’interesse per la progettazione dei dispositivi di calcolo.

L’incontro fra le due tradizioni si deve in larga parte alla teoria dei codici, inaugurata da Richard Hamming nel 1950. Un codice lineare è lo spazio delle soluzioni di un sistema di equazioni sui bit, e gli errori si individuano con un prodotto di matrici. Con gli stessi strumenti si conclude l’algoritmo di Simon, si descrivono i circuiti di porte CNOT e si simula un’ampia classe di circuiti quantistici. La lezione li espone, e indica il punto in cui la facilità dell’algebra lineare si interrompe.

## Il campo con due elementi {#campo}

Con le operazioni modulo 2 l’insieme $\{0, 1\}$ ha una somma, lo XOR, e un prodotto, l’operazione AND. L’unico elemento diverso da zero è inverso di sé stesso, sicché valgono tutte le regole dell’aritmetica, compresa la divisione: si tratta di un **campo**, indicato con $\mathbb{F}_2$. La particolarità è che $1 + 1 = 0$, e sottrarre equivale a sommare.

Le definizioni della lezione 2 si applicano senza modifiche. Le stringhe di $n$ bit formano uno spazio vettoriale di dimensione $n$, con lo XOR come somma. Un insieme di stringhe è un sottospazio se contiene la somma di ogni coppia dei suoi elementi. Se una sua base ha $k$ vettori, ogni elemento si scrive in un solo modo come somma di alcuni di essi, e scegliere quali equivale a scegliere $k$ bit. Un sottospazio di dimensione $k$ contiene quindi esattamente $2^k$ elementi.

Dalla finitezza dello spazio derivano due vantaggi: le dimensioni si calcolano contando, e gli arrotondamenti, che nei calcoli con i numeri reali rendono incerta la distinzione fra vettori dipendenti e quasi dipendenti, sono assenti.

## L’eliminazione di Gauss {#eliminazione}

Un sistema di $m$ equazioni in $n$ incognite si scrive $Ax = b$, e sostituire un’equazione con la sua somma con un’altra ne conserva le soluzioni. Scelta una riga con un 1 nella prima colonna la si somma a tutte le altre che ne hanno uno, e si passa alla colonna seguente. Si consideri il sistema

$$\pmatrix{1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0}x = \pmatrix{1 \\ 0 \\ 0 \\ 1}.$$

```figura nome=eliminazione
A ciascuna equazione del sistema (1) corrisponde una riga della matrice. L’ultima colonna contiene i termini noti e il colore ambra distingue i coefficienti scelti per l’eliminazione.
```

L’ultima riga si annulla, e le equazioni indipendenti sono tre, numero $r$ che si chiama **rango** del sistema. Le incognite prive di un coefficiente scelto, qui la terza, si possono fissare ad arbitrio, e il sistema ha $2^{n-r}$ soluzioni: 1101 e 0011. Se una riga nulla avesse il termine noto uguale a 1 non ve ne sarebbe alcuna.

Con $n$ equazioni il procedimento richiede al più $n^3$ operazioni sui bit, e poiché un processore somma 64 bit alla volta un sistema con mille incognite si risolve con una quindicina di milioni di istruzioni.

L’algoritmo di Simon termina con un sistema i cui coefficienti sono casuali, e conviene sapere quante equazioni occorrano. Il rango di $m$ righe è inferiore a $n$ se esiste una stringa non nulla ortogonale a tutte. Le stringhe non nulle sono $2^n - 1$, ciascuna è ortogonale a $m$ righe casuali con probabilità $2^{-m}$, e quindi

$$P(\text{rango} < n) < 2^{n - m}.$$

Dieci equazioni oltre le $n$ indispensabili riducono il rischio a meno di uno su mille, qualunque sia $n$.

## Ortogonalità {#ortogonalita}

Il prodotto $x \cdot y = x_1y_1 + \ldots + x_ny_n$, calcolato modulo 2, vale 0 quando le posizioni in cui entrambe le stringhe hanno un 1 sono in numero pari. Esso ha le proprietà algebriche del prodotto scalare e ne perde il significato geometrico, perché una stringa non nulla con un numero pari di 1 è ortogonale a sé stessa. Le proiezioni della lezione 3 non hanno dunque un equivalente.

Per determinare la dimensione del complemento ortogonale si consideri un sottospazio $S$ di dimensione $k$. L’insieme $S^\perp$ delle stringhe ortogonali a tutti i suoi elementi è lo spazio delle soluzioni di $k$ equazioni indipendenti, e perciò

$$\dim S^\perp = n - k, \quad (S^\perp)^\perp = S.$$

La seconda uguaglianza segue dalla prima: $S$ è contenuto in $(S^\perp)^\perp$, che ha dimensione $n - (n - k) = k$.

```figura nome=cubo
Ai vertici del cubo corrispondono le otto stringhe di tre bit, fra le quali si distinguono in blu un sottospazio, in ambra il suo ortogonale e in verde la loro intersezione.
```

Le porte H scambiano i due sottospazi. Lo si deduce dalla (7) della lezione precedente, poiché $S$ è un sottogruppo e i suoi caratteri sono $(-1)^{x \cdot y}$:

$$H^{\otimes n}\,\frac{1}{\sqrt{|S|}}\sum_{x \in S} \ket{x} = \frac{1}{\sqrt{|S^\perp|}}\sum_{y \in S^\perp} \ket{y}.$$

```esempio vista=amplitudes
// Trasforma la sovrapposizione degli elementi di un sottospazio in quella del sottospazio ortogonale.

// La prima cifra.
qubit a;
// La seconda cifra.
qubit b;
// La terza cifra.
qubit c;
// Sovrappone i due valori della prima cifra.
h a;
// Copia la prima cifra nella seconda: lo stato contiene 000 e 110.
cx a, b;
// Le tre porte seguenti eseguono la trasformata di Fourier delle stringhe di bit.
h a;
// La seconda porta agisce sulla seconda cifra.
h b;
// La terza porta agisce sulla terza: restano le stringhe con le prime due cifre uguali.
h c;
```
```uscita
000 1/4
001 1/4
110 1/4
111 1/4
```

Le quattro stringhe ottenute sono ortogonali a 110, e fra esse compare 110.

## Codici lineari {#codici}

Un **codice lineare** è un sottospazio $C$ di $\mathbb{F}_2^n$, definito dalle equazioni $Hx = 0$ di una matrice di controllo con $n - k$ righe indipendenti. Le parole sono $2^k$, e trasportano $k$ bit di informazione. Se durante la trasmissione si altera la parola $x$ sommandole una stringa di errore $e$, il destinatario calcola

$$H(x + e) = He,$$

la **sindrome**, che dipende soltanto dall’errore ed è la stessa per ogni messaggio. Il codice di Hamming con $n = 7$ ha per colonne della matrice $H$ i numeri da 1 a 7 scritti in base due: un errore in posizione $j$ produce come sindrome la colonna $j$, cioè la posizione stessa.

La capacità di correggere dipende dalla **distanza**, il minimo numero di posizioni in cui due parole differiscono. Se la distanza è 3, le stringhe che si ottengono da parole diverse alterando un solo bit sono tutte distinte, e ogni errore singolo si corregge ritornando alla parola più vicina.

```figura nome=intorni
Nel codice di ripetizione a tre bit, ogni stringa diversa da 000 e 111 dista un solo bit da una sola delle due parole del codice.
```

La somma di due parole è una parola, e la distanza è perciò uguale al minimo numero di 1 in una parola non nulla, che è anche il minimo numero di colonne di $H$ a somma zero. Il modulo 7 userà questi strumenti due volte nello stesso codice, per le inversioni e per i cambi di segno, e la seconda applicazione richiederà proprio che $C^\perp$ sia contenuto in $C$.

## Circuiti di porte CNOT {#cnot}

Una porta CNOT somma un bit a un altro, ed è l’operazione elementare dell’eliminazione. Un circuito composto di sole porte CNOT trasforma $\ket{x}$ in $\ket{Ax}$, dove $A$ è una matrice invertibile sui bit. Viceversa, riducendo $A$ all’identità si legge una successione di somme di righe che, percorsa a ritroso, è un circuito. Ne bastano un numero dell’ordine di $n^2$.

Un conto delle possibilità mostra che il guadagno ottenibile è limitato. Le matrici invertibili di ordine $n$ sono almeno $0{,}28 \cdot 2^{n^2}$, e con $g$ porte, ciascuna scelta fra $n(n - 1)$, si costruiscono al più $n^{2g}$ circuiti. Per produrle tutte occorre quindi

$$g \geq \frac{n^2 - 2}{2\log_2 n}.$$

Ketan Patel, Igor Markov e John Hayes trovarono nel 2003 un metodo che raggiunge quest’ordine di grandezza, eliminando più colonne insieme.

## Simulazione dei circuiti di Clifford e sistemi lineari {#classico}

A questa algebra si riduce per intero una parte dei circuiti quantistici. Le porte H, S e CNOT trasformano ogni prodotto delle matrici $X$, $Y$ e $Z$ in un altro prodotto dello stesso tipo, e un prodotto su $n$ qubit si descrive con $2n$ bit e un segno. Lo stato si può seguire aggiornando $n$ righe di bit, e il teorema di Gottesman e Knill ne conclude che questi circuiti si simulano in modo efficiente, per quanto entangled siano gli stati. Scott Aaronson e Daniel Gottesman precisarono nel 2004 che simularli equivale a simulare circuiti classici di porte NOT e CNOT, una classe che si ritiene più debole del calcolo ordinario. Un vantaggio quantistico richiede almeno una porta estranea all’insieme, come T.

Una modifica in apparenza lieve del problema lo rende intrattabile: si chieda la soluzione che viola il minor numero di equazioni, oppure, dato un codice, l’errore con meno bit che produca una sindrome assegnata. Elwyn Berlekamp, Robert McEliece e Henk van Tilborg dimostrarono nel 1978 che la decisione corrispondente è un problema NP-completo. Se le equazioni sono casuali e ciascuna ha una piccola probabilità costante di essere errata, il miglior metodo noto per ritrovare le $n$ incognite, dovuto ad Avrim Blum, Adam Kalai e Hal Wasserman, richiede un tempo dell’ordine di $2^{cn/\log n}$.

```esperimento nome=disturbo
```

L’eliminazione somma le equazioni fra loro, e con esse gli errori: un solo termine noto sbagliato altera molte incognite. La ricerca esaustiva è insensibile al disturbo, ma ha un costo esponenziale. Nessun algoritmo quantistico efficiente è noto per questo problema, benché Bernstein e Vazirani, nel modulo 4, ne risolvano con una sola interrogazione una versione priva di errori, nella quale la funzione si può valutare su una sovrapposizione. Dai sistemi disturbati modulo un numero maggiore di 2 derivano i cifrari del modulo 8, e dai codici un secondo gruppo di candidati, fra cui quello scelto dal NIST nel 2025 come alternativa ai reticoli.

## Problema: Probabilità di indipendenza di righe binarie casuali {#quante}

Si calcoli la probabilità esatta che $n$ righe casuali di $n$ bit siano indipendenti, e se ne trovi il limite per $n$ grande. Si dica quante righe si debbano leggere in media per raggiungere il rango $n$.

```svolgimento
Si aggiungano le righe una alla volta. Quando $k$ righe indipendenti sono già presenti, il sottospazio che generano contiene $2^k$ stringhe, e la riga successiva è indipendente se ne è fuori, con probabilità $1 - 2^{k-n}$. Moltiplicando per $k = 0, \ldots, n - 1$ e ponendo $j = n - k$,

$$P_n = \prod_{j=1}^{n}\left(1 - 2^{-j}\right).$$

I primi valori sono 0,5, 0,375, 0,328, e il limite è 0,289. Una matrice quadrata di bit scelta a caso è dunque invertibile in poco più di un caso su quattro. Per una matrice di numeri reali scelta a caso la probabilità sarebbe 1, perché i sottospazi hanno volume nullo.

Il numero medio di righe necessarie per passare da $k$ a $k + 1$ è l’inverso della probabilità, e in totale

$$\sum_{j=1}^{n} \frac{1}{1 - 2^{-j}} = n + \sum_{j=1}^{n} \frac{1}{2^j - 1} < n + 1{,}607.$$

In media si leggono meno di due righe superflue, per ogni $n$. L’ultimo passo è il più lento: metà delle stringhe cade già nel sottospazio, e servono in media due tentativi. Nell’algoritmo di Simon le righe sono tutte ortogonali a $s$, lo spazio che le contiene ha dimensione $n - 1$, e le formule valgono con $n - 1$ al posto di $n$.
```

## Problema: La proprietà di perfezione del codice di Hamming {#hamming}

Per il codice di Hamming con $n = 7$ si trovino il numero delle parole e la distanza. Si dimostri che ogni stringa di sette bit è una parola oppure ne dista uno, e si verifichi che $C^\perp$ è contenuto in $C$.

```svolgimento
La matrice di controllo è

$$H = \pmatrix{0 & 0 & 0 & 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 0 & 1 & 0 & 1}.$$

Le tre righe sono indipendenti, perché le colonne 1, 2 e 4 formano una matrice con un solo 1 per riga. La dimensione di $C$ è quindi $7 - 3 = 4$, e le parole sono 16.

Una parola con un solo 1 richiederebbe una colonna nulla, una parola con due 1 due colonne uguali, e in $H$ mancano le une e le altre. Le colonne 1, 2 e 3 hanno somma zero, e danno la parola 1110000. La distanza è 3.

Attorno a ogni parola si considerino la parola stessa e le sette stringhe che se ne ottengono alterando un bit. Per la distanza 3 questi insiemi di otto elementi sono disgiunti, e ne contengono in tutto $16 \cdot 8 = 128 = 2^7$, cioè tutte le stringhe. Un codice con questa proprietà si dice perfetto.

Lo spazio $C^\perp$ è generato dalle righe di $H$. Ciascuna ha quattro 1, ed è ortogonale a sé stessa; due righe diverse hanno due 1 in comune, e sono ortogonali fra loro. Ogni riga soddisfa perciò le equazioni $Hx = 0$, e appartiene a $C$. Per i vettori reali un sottospazio e il suo ortogonale hanno in comune soltanto lo zero, mentre in questo caso il secondo è contenuto nel primo.
```

## Problema: Sintesi di un circuito di porte CNOT {#circuito}

Si costruisca un circuito di porte CNOT che porti $x_1, x_2, x_3$ in $x_1 + x_2$, $x_2 + x_3$, $x_1 + x_2 + x_3$. Si dimostri poi che per scambiare due bit servono almeno tre porte CNOT.

```svolgimento
La matrice ha per righe 110, 011 e 111. Sommando la prima riga alla terza si ottiene 001; sommando la nuova terza alla seconda si ottiene 010; sommando la nuova seconda alla prima si ottiene 100. Tre somme conducono all’identità:

$$E_3E_2E_1A = I, \quad A = E_1E_2E_3,$$

dove si è usato il fatto che ogni somma di righe, eseguita due volte, si annulla. Il fattore a destra agisce per primo, e le operazioni vanno quindi eseguite nell’ordine inverso: il secondo bit si somma al primo, il terzo al secondo, il primo al terzo. Partendo da $x_1, x_2, x_3$ si hanno in successione

$$x_1 + x_2,\ x_2,\ x_3 \quad \to \quad x_1 + x_2,\ x_2 + x_3,\ x_3,$$

e la terza porta somma al terzo bit il valore $x_1 + x_2$ contenuto nel primo.

Per due bit le porte possibili sono due, una per ciascun verso. Eseguendo due volte la stessa si torna all’identità, e quindi le successioni utili alternano i versi, ma una porta sola lascia invariato uno dei due bit. Due porte portano $x_1, x_2$ in $x_1 + x_2, x_1$ oppure in $x_2, x_1 + x_2$, e in entrambi i casi uno dei due bit è una somma. Lo scambio richiede dunque almeno tre porte, e tre sono sufficienti:

$$x_1 + x_2,\ x_2 \quad \to \quad x_1 + x_2,\ x_1 \quad \to \quad x_2,\ x_1.$$

È la scomposizione della porta di scambio impiegata nei programmi del laboratorio quando un dispositivo offre soltanto porte CNOT.
```
