---
titolo: L’algoritmo di Bernstein–Vazirani
obiettivo: Ricavare i coefficienti di una funzione lineare dai segni delle ampiezze e dimostrare quante interrogazioni classiche occorrano per ottenere la stessa informazione.
simbolo: nascosta
slide: 3
fonti: E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | O. Goldreich, L. Levin, A Hard-Core Predicate for All One-Way Functions, 1989 | J. L. Walsh, A Closed Set of Normal Orthogonal Functions, 1923 | Mermin, §2.4
---
Nella lezione 3.3, per riconoscere una funzione bilanciata bastava escludere l’esito 000. Per una funzione lineare lo stesso circuito restituisce con certezza la stringa dei coefficienti. Ethan Bernstein e Umesh Vazirani studiarono questo problema nel lavoro presentato nel 1993 e pubblicato in forma estesa nel 1997.

## Ricostruzione classica dei coefficienti di una funzione lineare {#problema}

Data una stringa $s = s_{n-1} \ldots s_0$, si associ a ogni stringa $x$ della stessa lunghezza il prodotto scalare modulo due definito in A.12,

$$f_s(x) = s \cdot x = s_{n-1}x_{n-1} \oplus \cdots \oplus s_0 x_0.$$

Il bit $f_s(x)$ è la parità delle cifre di $x$ che occupano le posizioni in cui $s$ vale uno. La distributività del prodotto rispetto alla somma modulo due dà $f_s(x \oplus y) = f_s(x) \oplus f_s(y)$. Viceversa, ogni funzione lineare a valori binari si scrive nella forma (1), perché ogni ingresso è la somma dei vettori della base canonica corrispondenti alle sue cifre non nulle. Il problema consiste nel determinare i coefficienti $s_j$ disponendo soltanto dell’oracolo.

Bastano $n$ interrogazioni classiche, poiché il vettore $e_j$ della base canonica ha una sola cifra non nulla, in posizione $j$, e quindi $f_s(e_j) = s_j$.

Per dimostrare la necessità di altrettante interrogazioni si consideri un algoritmo deterministico che scelga ogni ingresso in base alle risposte precedenti. Dopo $q$ interrogazioni vi sono al più $2^q$ successioni di risposte. A ciascuna successione corrisponde una sola stringa in uscita, corretta per una sola funzione. Se $s$ è scelta uniformemente fra le $2^n$ stringhe possibili, ne segue che

$$P_{\text{successo}} \leq \frac{2^q}{2^n} = 2^{q-n}.$$

Fissati gli esiti delle scelte casuali di un algoritmo probabilistico, si ottiene un procedimento deterministico a cui si applica la (2). Il limite vale perciò anche in media sulle scelte casuali. Con un numero di interrogazioni inferiore a quello delle cifre la probabilità media di successo è al più 1/2, sicché per garantire il successo con probabilità almeno pari a 2/3 su ogni stringa occorrono $n$ interrogazioni.

## Dal ritorno di fase alla misura dei coefficienti {#circuito}

Si preparino il registro `a` di $n$ qubit nella sovrapposizione uniforme degli ingressi e il bersaglio `b` nello stato $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$. Quando la funzione vale uno, l’oracolo scambia i due termini di $\ket{-}$ e ne inverte così il segno complessivo. Per ogni ingresso della base di calcolo si ha dunque

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-},$$

come si è visto nella lezione 3.3 a proposito del ritorno di fase. Sostituendo alla funzione generica della (3) la funzione lineare della (1), si può raccogliere a fattor comune lo stato del bersaglio. Rimane per il registro `a` lo stato

$$\ket{\psi_s} = \frac{1}{\sqrt{2^n}} \sum_{x} (-1)^{s \cdot x} \ket{x}.$$

Una misura nella base di calcolo darebbe a questo punto ogni stringa con probabilità $1/2^n$, indipendentemente dai segni delle ampiezze. Per osservare l’effetto dei segni si applica di nuovo una porta di Hadamard a ciascun qubit del registro. Dalla relazione $H\ket{x_j} = (\ket{0} + (-1)^{x_j}\ket{1})/\sqrt{2}$, prendendo il prodotto tensoriale dei risultati sui singoli qubit, si ricava per una stringa di $n$ bit

$$H^{\otimes n} \ket{x} = \frac{1}{\sqrt{2^n}} \sum_{y} (-1)^{x \cdot y} \ket{y},$$

dove il segno di ciascun termine è il prodotto dei segni introdotti dalle singole porte H. Sostituendo la (5) nella (4) e sommando modulo due gli esponenti dei due fattori di fase, si ottiene per l’esito $y$ l’ampiezza

$$A_y = \frac{1}{2^n} \sum_{x} (-1)^{(s \oplus y) \cdot x}.$$

Se $y = s$, lo XOR fra le due stringhe è nullo e tutti gli addendi valgono uno, come la loro media. Se $y \neq s$, la stringa $s \oplus y$ ha almeno una cifra uguale a uno, in posizione $j$. Accoppiando gli ingressi che differiscono soltanto nella posizione $j$, a ogni termine della somma se ne associa uno di segno opposto. L’unico esito di ampiezza non nulla è dunque $s$, che si legge con certezza dopo una sola interrogazione.

## Interferenza delle ampiezze per la stringa 101 {#caso}

Per $s = 101$ si ha $f_s(x) = x_2 \oplus x_0$. La terza colonna riporta il segno introdotto dall’oracolo, le ultime due il prodotto di questo segno per quello della (5) relativo all’esito indicato.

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
Le colonne rivolte verso il basso indicano le ampiezze negative del registro d’ingresso. Nella figura le ultime tre porte H agiscono a partire dalla cifra di sinistra, nel simulatore da quella di destra. L’ordine cambia gli stati intermedi e lascia invariato il risultato perché le tre porte agiscono su qubit distinti.
```

Per la stringa 101 si sommano otto termini positivi e, dividendo per otto, si ottiene $A_{101} = 1$. Per 100 le righe consecutive formano quattro coppie che differiscono nell’ultima cifra. I segni opposti all’interno di ogni coppia danno $A_{100} = 0$. Nel programma le due istruzioni `cx` che hanno per controllo le cifre esterne costituiscono insieme una sola interrogazione.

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

## Inversione del controllo e del bersaglio di una CNOT {#operatoria}

Nella base di Hadamard l’effetto della porta `cx` si ricava dal ritorno di fase. Se il bersaglio è nello stato $\ket{+}$, lo scambio dei due termini di uguale ampiezza lascia invariato lo stato. Se è nello stato $\ket{-}$, la `cx` cambia il segno della componente in cui il controllo vale uno. Il controllo passa quindi dallo stato più allo stato meno o viceversa, mentre il bersaglio rimane nello stato $\ket{-}$.

Poiché H trasforma $\ket{0}$ nello stato più e $\ket{1}$ nello stato meno, applicando H su entrambi i qubit prima e dopo la `cx` si ottiene una `cx` a controllo e bersaglio scambiati. Nel programma l’ingresso 01 diventa così 11.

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

Nel primo programma si può aggiungere una H finale sul bersaglio senza modificare le probabilità di lettura dell’altro registro. Fra due `cx` consecutive si inseriscano inoltre due strati di porte H su tutti i qubit. I due strati si compensano e ciascuna CNOT risulta compresa fra due cambi di base. Nel circuito equivalente tutte le CNOT hanno come controllo `b`. Poiché la X iniziale prepara `b` nello stato $\ket{1}$, ogni CNOT inverte il qubit corrispondente a un coefficiente non nullo.

Nel circuito originale il bersaglio rimane nello stato meno e ogni CNOT agisce sul controllo come una Z. Lo stato (4) è dunque il prodotto di $n$ fattori, ciascuno dei quali è lo stato più se il coefficiente vale zero e lo stato meno se vale uno. Nella scheda **Legami** l’entropia di ciascun qubit rimane nulla dopo ogni porta.

Conoscendo la successione delle porte si potrebbe simulare il circuito qubit per qubit o leggere i coefficienti direttamente dai controlli delle CNOT. Il limite (2) vale quando l’unica informazione accessibile è il bit restituito a ogni interrogazione.

## Funzioni di Walsh e campionamento dei coefficienti di Fourier {#classico}

Le funzioni $x \mapsto (-1)^{s \cdot x}$, disposte per righe al variare della stringa dei coefficienti, formano la matrice dei segni della (5). Secondo la costruzione di James Joseph Sylvester del 1867, a ogni cifra aggiunta si sostituisce a ciascun segno la matrice a un bit moltiplicata per quel segno. Si ottengono così le matrici che oggi portano il nome di Jacques Hadamard. Le righe, a meno dell’ordine, riportano i valori delle funzioni di Walsh sui sottointervalli di una partizione uniforme dell’intervallo unitario. Joseph Walsh introdusse questo sistema ortogonale nel 1923.

Nel linguaggio di A.11 ciascuna riga rappresenta un carattere del gruppo delle stringhe binarie con lo XOR. Per l’ortogonalità dimostrata nella (6), gli stati $\ket{\psi_s}$ formano una base ortonormale. Il passaggio a questa base è la trasformata di Fourier sul gruppo, detta *trasformata di Walsh–Hadamard*.

Data la tabella dei $2^n$ valori di una funzione booleana, la trasformata rapida di Walsh–Hadamard calcola tutti i coefficienti della funzione dei segni con $n 2^n$ addizioni e sottrazioni, a parte la normalizzazione. Nel circuito, dopo l’interrogazione sulla sovrapposizione uniforme, $n$ porte H eseguono la trasformazione (5). La misura restituisce un indice $y$ con probabilità pari al quadrato del modulo del coefficiente corrispondente.

Per una funzione lineare un solo coefficiente di Fourier è diverso da zero. Una misura basta quindi a individuarne l’indice, mentre il procedimento classico può evitare di calcolare l’intera trasformata interrogando la funzione sui vettori della base canonica.

La ricostruzione di una funzione lineare è inoltre un problema centrale della crittografia e della teoria dell’apprendimento. Nel 1989 Oded Goldreich e Leonid Levin dimostrarono che la stringa $s$ si può ricavare con un numero polinomiale di interrogazioni classiche anche quando le risposte sono corrette in misura di poco superiore alla metà dei casi, e ne dedussero come ottenere, da una funzione unidirezionale, un bit imprevedibile. Il problema diventa molto più difficile quando gli ingressi sono estratti a caso anziché scelti: con risposte affette da errore non si conosce alcun procedimento efficiente, e la versione dello stesso problema con numeri modulo $q$ al posto dei bit è il fondamento della crittografia sui reticoli studiata nel modulo 8.

Bernstein e Vazirani estesero il confronto fra $n$ interrogazioni classiche e una quantistica a un problema ricorsivo, nel quale ogni risposta richiede di risolvere un problema dello stesso tipo al livello successivo. Con $\ell$ livelli, ricostruendo ogni volta tutti i coefficienti si impiegano $n^{\ell}$ interrogazioni classiche. Il procedimento quantistico, che a ogni livello esegue il calcolo e ne cancella i risultati intermedi, ne impiega $2^{\ell}$.

Per $\ell = \log_2 n$ il primo conteggio supera ogni polinomio, mentre il secondo è pari a $n$. Per la loro scelta della funzione che collega i livelli, Bernstein e Vazirani dimostrarono inoltre che nessun algoritmo classico, anche probabilistico con errore limitato, può risolvere il problema con un numero polinomiale di interrogazioni.

## Esercizio: Oracolo lineare per la stringa 0110 {#stringa}

Si completi l’oracolo fra i due strati di porte H in modo da ottenere con certezza la stringa 0110. Si usino soltanto CNOT con i controlli nel registro `a` e il bersaglio in b, lasciando invariate la preparazione e la lettura.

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
Si mantengano la preparazione e la lettura del programma iniziale. Ciascuna CNOT deve sommare a b, modulo due, una cifra dell’ingresso. Si verifichino le posizioni delle cifre non nulle in 0110.
```
```suggerimento
La cifra di sinistra corrisponde ad `a[3]` e quella di destra ad `a[0]`. Si numerino da destra anche le due cifre centrali.
```
