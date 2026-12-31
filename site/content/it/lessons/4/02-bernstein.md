---
titolo: L’algoritmo di Bernstein–Vazirani
obiettivo: Ricavare i coefficienti di una funzione lineare dai segni delle ampiezze e dimostrare quante interrogazioni classiche occorrano per ottenere la stessa informazione.
simbolo: nascosta
slide: 3
fonti: E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | O. Goldreich, L. Levin, A Hard-Core Predicate for All One-Way Functions, 1989 | J. L. Walsh, A Closed Set of Normal Orthogonal Functions, 1923 | Mermin, §2.4
---
Nel circuito a tre bit della lezione 3.3 ogni esito diverso da 000 permetteva di concludere che la funzione era bilanciata. Se la funzione è lineare, dalla stessa misura si ricava un’informazione più precisa, poiché le cifre della stringa letta sono i coefficienti della funzione. Ethan Bernstein e Umesh Vazirani studiarono questo problema nel lavoro presentato nel 1993 e pubblicato in forma estesa nel 1997.

## Ricostruzione classica dei coefficienti di una funzione lineare {#problema}

Sia $s = s_{n-1} \ldots s_0$ una stringa di coefficienti binari. A ogni stringa $x$ della stessa lunghezza si associ il bit che si ottiene calcolando il prodotto scalare modulo due definito in A.12,

$$f_s(x) = s \cdot x = s_{n-1}x_{n-1} \oplus \cdots \oplus s_0 x_0.$$

Il bit $f_s(x)$ è la parità delle cifre di $x$ nelle posizioni in cui $s$ vale uno. Dalla distributività del prodotto rispetto alla somma modulo due segue che $f_s(x \oplus y) = f_s(x) \oplus f_s(y)$.

Viceversa, ogni funzione lineare a valori binari è della forma (1). Ogni ingresso è infatti la somma dei vettori della base canonica corrispondenti alle sue cifre non nulle, perciò l’immagine dell’ingresso è la somma delle immagini di quei vettori. I valori assunti sui vettori della base sono dunque i coefficienti $s_j$ che si vogliono determinare interrogando l’oracolo.

Per ricavarli bastano $n$ interrogazioni classiche, una per ciascun vettore della base canonica. Poiché $e_j$ ha un’unica cifra non nulla in posizione $j$, dalla (1) si ottiene direttamente $f_s(e_j) = s_j$.

Per dimostrare che altrettante interrogazioni sono necessarie, si consideri un algoritmo deterministico che scelga ciascun ingresso in base alle risposte precedenti dell’oracolo. Dopo $q$ interrogazioni sono possibili al più $2^q$ successioni di risposte. Per ciascuna successione l’algoritmo restituisce una sola stringa, che può essere corretta per una sola funzione. Se si sceglie $s$ con probabilità uniforme fra le $2^n$ stringhe, si ottiene quindi

$$P_{\text{successo}} \leq \frac{2^q}{2^n} = 2^{q-n}.$$

Fissati gli esiti delle scelte casuali di un algoritmo probabilistico, si ottiene un procedimento deterministico a cui si applica la (2). Poiché il limite è lo stesso per ogni scelta, vale anche per la media sulle scelte casuali.

Se le interrogazioni sono meno delle cifre, la probabilità di successo, mediata sulle stringhe, è al più 1/2. Vi è quindi almeno una stringa per cui essa non supera 1/2. Per raggiungere la soglia di 2/3 su ogni stringa occorrono dunque $n$ interrogazioni anche nel caso probabilistico.

## Ritorno di fase e misura dei coefficienti {#circuito}

Si prepari il registro `a` di $n$ qubit nella sovrapposizione uniforme degli ingressi e si ponga il bersaglio `b` nello stato $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$. Quando la funzione vale uno, l’oracolo scambia le due componenti di $\ket{-}$. Poiché le loro ampiezze sono opposte, lo scambio equivale a cambiare segno al vettore. Per ogni ingresso della base di calcolo vale dunque la relazione

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-},$$

che descrive il ritorno di fase discusso in 3.3. Sostituendo nella (3) la funzione lineare (1) e raccogliendo a fattor comune lo stato del bersaglio, si ottiene per il registro `a` lo stato

$$\ket{\psi_s} = \frac{1}{\sqrt{2^n}} \sum_{x} (-1)^{s \cdot x} \ket{x}.$$

Una misura nella base di calcolo darebbe ancora ciascuna stringa con probabilità $1/2^n$. Per osservare l’effetto dei segni si applica una seconda porta di Hadamard a ciascun qubit del registro. Estendendo per prodotto tensoriale la relazione $H\ket{x_j} = (\ket{0} + (-1)^{x_j}\ket{1})/\sqrt{2}$ a un registro di $n$ qubit, si ottiene

$$H^{\otimes n} \ket{x} = \frac{1}{\sqrt{2^n}} \sum_{y} (-1)^{x \cdot y} \ket{y},$$

dove il segno di ogni addendo è il prodotto dei segni introdotti dalle singole porte H. Applicando la (5) a ciascun termine della (4) e sommando modulo due gli esponenti dei due fattori di fase, si ottiene per l’esito $y$ l’ampiezza

$$A_y = \frac{1}{2^n} \sum_{x} (-1)^{(s \oplus y) \cdot x}.$$

Per $y = s$ lo XOR fra le due stringhe è nullo e tutti gli addendi valgono uno, perciò anche la loro media vale uno. Se $y \neq s$, nella stringa $s \oplus y$ si può scegliere una posizione $j$ in cui la cifra vale uno. Due ingressi che differiscono soltanto nella posizione $j$ danno allora contributi di segno opposto. Poiché tutti gli ingressi si possono raggruppare in coppie di questo tipo, la somma si annulla. Dopo una sola interrogazione si legge dunque $s$ con certezza.

## Calcolo delle ampiezze per la stringa di coefficienti 101 {#caso}

Per $s = 101$ la funzione $f_s(x) = x_2 \oplus x_0$ vale uno quando le cifre esterne dell’ingresso sono diverse. La terza colonna della tabella riporta il segno introdotto dall’oracolo. Moltiplicandolo per il segno della (5) si ottengono gli addendi della (6), riportati nelle ultime due colonne per gli esiti 101 e 100.

| $x$ | Valore $f_s(x)$ | Segno $(-1)^{f_s(x)}$ | Addendo per $y = 101$ | Addendo per $y = 100$ |
|---|---|---|---|---|
| 000 | 0 | +1 | +1 | +1 |
| 001 | 1 | −1 | +1 | −1 |
| 010 | 0 | +1 | +1 | +1 |
| 011 | 1 | −1 | +1 | −1 |
| 100 | 1 | −1 | +1 | +1 |
| 101 | 0 | +1 | +1 | −1 |
| 110 | 1 | −1 | +1 | +1 |
| 111 | 0 | +1 | +1 | −1 |

```figura nome=segni
Le colonne rivolte verso il basso rappresentano ampiezze negative. Nella figura le tre porte H finali agiscono da sinistra a destra, nel simulatore da destra a sinistra. Dopo le prime due porte, le sole stringhe con ampiezza non nulla nel registro d’ingresso sono 100 e 101 nella figura, 001 e 101 nel simulatore. Poiché le tre porte agiscono su qubit distinti, al termine si ottiene in entrambi i casi 101.
```

Per l’esito 101 la media degli otto addendi positivi dà $A_{101} = 1$. Per 100 le righe consecutive si raggruppano a due a due, a partire da 000 e 001. All’interno di ciascuna coppia cambia soltanto la cifra di destra e i due addendi si compensano, per cui $A_{100} = 0$.

Nel programma le due istruzioni `cx` hanno per controlli i qubit corrispondenti alle cifre esterne e realizzano insieme una sola interrogazione.

```esempio vista=amplitudes
// Il circuito determina i coefficienti della funzione x2 XOR x0.

// I tre qubit di a rappresentano nell’ordine le cifre x2, x1 e x0.
qubit[3] a;
// Il qubit b è il bersaglio delle due CNOT dell’oracolo.
qubit b;
// Il registro c conserva le tre cifre della stringa letta.
bit[3] c;
// La porta X prepara b nello stato 1.
x b;
// La porta H trasforma lo stato 1 nello stato meno.
h b;
// Le tre porte H assegnano la stessa ampiezza agli otto ingressi.
h a;
// La prima CNOT cambia segno ai termini in cui x2 vale 1.
cx a[2], b;
// La seconda CNOT cambia segno ai termini in cui x0 vale 1.
cx a[0], b;
// Le tre porte H annullano tutte le ampiezze del registro a tranne quella di 101.
h a;
// La misura registra in c i coefficienti 1, 0 e 1.
c = measure a;
```
```uscita
101 1
```

## Controllo e bersaglio della CNOT nella base di Hadamard {#operatoria}

Si considerino i quattro ingressi della porta `cx` nella base di Hadamard. Se il bersaglio è nello stato $\ket{+}$, la porta agisce come l’identità perché scambia due componenti di uguale ampiezza. Se il bersaglio è nello stato $\ket{-}$, per il ritorno di fase cambia segno la componente in cui il controllo vale uno. Il controllo passa quindi dallo stato più allo stato meno o viceversa, mentre il bersaglio conserva lo stato $\ket{-}$.

Poiché H trasforma $\ket{0}$ nello stato più e $\ket{1}$ nello stato meno, per esprimere questa azione nella base di calcolo basta applicare H a entrambi i qubit prima e dopo la `cx`. Si ottiene così una CNOT in cui il secondo qubit controlla il primo. Nel programma l’ingresso 01 diventa infatti 11.

```esempio vista=spheres
// Il circuito trasforma 01 in 11 mediante una CNOT fra due cambi di base.

// Il qubit a funge da controllo nell’istruzione cx.
qubit a;
// Il qubit b funge da bersaglio nella stessa istruzione.
qubit b;
// La porta X completa la preparazione di 01.
x b;
// Il primo qubit passa dallo stato zero allo stato più.
h a;
// Il secondo qubit passa dallo stato uno allo stato meno.
h b;
// Per il ritorno di fase anche il primo qubit si trova ora nello stato meno.
cx a, b;
// La porta H trasforma lo stato meno del primo qubit nello stato uno.
h a;
// Anche il secondo qubit torna nello stato uno.
h b;
```
```uscita
11 1
```

Nel primo programma si aggiunga una H finale su `b`, che lascia invariate le probabilità di misura del registro `a`. Fra le due `cx` si inseriscano due strati consecutivi di porte H su tutti i qubit. I due strati si compensano perché il quadrato di H è l’identità.

Ogni CNOT si trova ora fra due cambi di base. Per la proprietà appena dimostrata, ciascun blocco equivale a una CNOT in cui `b` controlla uno dei due qubit esterni di `a`. Poiché la X iniziale prepara `b` nello stato $\ket{1}$, le due porte invertono proprio le cifre corrispondenti ai coefficienti non nulli.

Nel circuito originario, invece, il bersaglio rimane nello stato meno durante l’interrogazione e ogni CNOT agisce sul proprio controllo come una Z. Lo stato (4) si può dunque scrivere come prodotto di $n$ fattori. A ciascun coefficiente nullo corrisponde lo stato più, a ciascun coefficiente non nullo lo stato meno. Nella scheda **Legami** si può verificare che l’entropia di ogni qubit rimane nulla dopo ciascuna porta.

Se si dispone dell’elenco delle porte si può pertanto simulare il circuito un qubit alla volta. Per conoscere i coefficienti basterebbe anche leggere gli indici dei controlli delle CNOT. Il limite (2) presuppone che a ogni interrogazione classica si abbia accesso soltanto al bit di risposta.

## Funzioni di Walsh e campionamento dei coefficienti di Fourier {#classico}

Disponendo i valori delle funzioni $x \mapsto (-1)^{s \cdot x}$ per righe, una per ciascuna stringa di coefficienti, si ottiene la matrice dei segni della (5). Nella costruzione proposta da James Joseph Sylvester nel 1867 si passa da una lunghezza alla successiva sostituendo a ciascun segno la matrice a un bit moltiplicata per quel segno. Le matrici così costruite portano oggi il nome di Jacques Hadamard.

Se si suddivide l’intervallo unitario in tante parti uguali quante sono le colonne, si possono leggere gli elementi di una riga come i valori di una funzione costante su ciascuna parte. A meno dell’ordine delle righe, si ritrovano così le funzioni del sistema ortogonale introdotto da Joseph Walsh nel 1923.

Nel linguaggio di A.11 ogni riga rappresenta un carattere del gruppo delle stringhe binarie con lo XOR. Il calcolo della somma (6) dimostra che due righe distinte sono ortogonali. Dividendo ciascuna riga per la sua norma si ottengono dunque gli stati $\ket{\psi_s}$ di una base ortonormale. Il passaggio a questa base è la trasformata di Fourier sul gruppo, detta *trasformata di Walsh–Hadamard*.

Se si dispone della tabella dei $2^n$ valori di una funzione booleana, la trasformata rapida di Walsh–Hadamard permette di calcolare tutti i coefficienti di Fourier della funzione dei segni con $n 2^n$ addizioni e sottrazioni, a parte la normalizzazione. Nel circuito, dopo l’interrogazione sulla sovrapposizione uniforme, le $n$ porte H della (5) associano a ciascun indice un’ampiezza pari al corrispondente coefficiente. Si osserva quindi l’indice $y$ con probabilità pari al quadrato del modulo di quel coefficiente.

Se la funzione booleana è lineare, un solo coefficiente di Fourier della funzione dei segni è diverso da zero e una misura basta a individuarne l’indice. Anche nel calcolo classico si può evitare di determinare l’intera trasformata, poiché bastano le risposte ottenute interrogando la funzione sui vettori della base canonica.

La ricostruzione di una funzione lineare è inoltre un problema centrale della crittografia e della teoria dell’apprendimento. Nel 1989 Oded Goldreich e Leonid Levin dimostrarono che la stringa $s$ si può ricavare con un numero polinomiale di interrogazioni classiche anche quando le risposte sono corrette in misura di poco superiore alla metà dei casi, e ne dedussero come ottenere, da una funzione unidirezionale, un bit imprevedibile. Il problema diventa molto più difficile quando gli ingressi sono estratti a caso anziché scelti: con risposte affette da errore non si conosce alcun procedimento efficiente, e la versione dello stesso problema con numeri modulo $q$ al posto dei bit è il fondamento della crittografia sui reticoli studiata nel modulo 8.

Bernstein e Vazirani estesero il confronto fra $n$ interrogazioni classiche e una quantistica a un problema ricorsivo in cui, per ottenere ciascuna risposta, occorre risolvere un problema dello stesso tipo al livello successivo. Su $\ell$ livelli, il procedimento classico che ricostruisce ogni volta tutti i coefficienti richiede $n^{\ell}$ interrogazioni. Il procedimento quantistico ne richiede $2^{\ell}$, perché a ogni livello esegue il calcolo e ne cancella i risultati intermedi.

Per $\ell = \log_2 n$ il primo conteggio supera ogni polinomio, mentre il secondo è pari a $n$. Il costo di un singolo procedimento classico lascia aperta la possibilità di un algoritmo più efficiente. Per la particolare funzione scelta per collegare i livelli, Bernstein e Vazirani dimostrarono inoltre che nessun algoritmo classico, anche probabilistico con errore limitato, può risolvere il problema con un numero polinomiale di interrogazioni.

## Esercizio: Oracolo lineare per la stringa 0110 {#stringa}

Si completi l’oracolo fra i due strati di porte H in modo che la misura dia 0110 con certezza. Si usino soltanto CNOT con il controllo in `a` e il bersaglio in `b`, conservando la preparazione e la lettura del programma iniziale.

```inizio
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
// Si inseriscano qui le CNOT dell’oracolo.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
// Le due cifre non nulle di 0110 corrispondono ai controlli di indice 2 e 1.
cx a[2], b;
cx a[1], b;
h a;
c = measure a;
```
```sbagliata
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
cx a[3], b;
cx a[0], b;
h a;
c = measure a;
```
```regola dopo=6 bersaglio=b controlli="a[3] a[2] a[1] a[0]" porte="cx"
Si mantengano la preparazione e la lettura. Ciascuna CNOT deve sommare al bersaglio b, modulo due, una cifra dell’ingresso. Si confrontino gli indici dei controlli con le posizioni delle cifre non nulle di 0110.
```
```suggerimento
Si numerino le cifre di 0110 da destra verso sinistra, da `a[0]` ad `a[3]`, e si individuino gli indici delle due cifre centrali.
```
