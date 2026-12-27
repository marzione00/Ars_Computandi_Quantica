---
titolo: L’algoritmo di Bernstein–Vazirani
obiettivo: Ricostruire i coefficienti di una funzione lineare con una sola interrogazione.
simbolo: nascosta
slide: 3
fonti: E. Bernstein, U. Vazirani, Quantum Complexity Theory, 1997 | O. Goldreich, L. Levin, A Hard-Core Predicate for All One-Way Functions, 1989 | J. L. Walsh, A Closed Set of Normal Orthogonal Functions, 1923 | Mermin, §2.4
---
Il lavoro che Ethan Bernstein e Umesh Vazirani presentarono nel 1993, e pubblicarono in forma estesa quattro anni dopo, conteneva il primo argomento formale a sostegno dell’idea che le macchine quantistiche violino la versione quantitativa della tesi di Church–Turing discussa nella lezione precedente, purché si ammetta l’uso di un oracolo. Il problema che porta il loro nome costituisce l’elemento di base di quella costruzione, ed è il più semplice nel quale una sola interrogazione quantistica fornisca un’informazione che richiede, con mezzi classici, un numero di interrogazioni crescente con la dimensione dell’ingresso.

## Il problema e il suo costo classico {#problema}

Si consideri una stringa $s = s_{n-1} \ldots s_0$ e la funzione che associa a ogni ingresso $x$ il prodotto scalare delle due stringhe, calcolato modulo 2:

$$f_s(x) = s \cdot x = s_{n-1}x_{n-1} \oplus \cdots \oplus s_0 x_0.$$

Il valore $f_s(x)$ è la parità delle cifre di $x$ che occupano le posizioni in cui $s$ vale 1. La funzione è lineare rispetto allo XOR, nel senso che $f_s(x \oplus y) = f_s(x) \oplus f_s(y)$, e ogni funzione lineare a valori binari ha questa forma; il problema consiste nel determinarne i coefficienti $s_j$ potendo soltanto consultarla.

Con mezzi classici bastano $n$ interrogazioni, perché l’ingresso $e_j$ che contiene un solo 1, nella posizione $j$, dà come risposta $f_s(e_j) = s_j$. Per verificare che un numero minore è insufficiente si osservi che un procedimento deterministico è completamente determinato, a ogni passo, dalle risposte ricevute fino a quel momento: dopo $q$ interrogazioni, ciascuna delle quali fornisce un bit, le successioni possibili di risposte sono $2^q$, e altrettante sono al più le stringhe che il procedimento può dichiarare. Se $s$ è stata scelta con probabilità uniforme fra le $2^n$ possibili, la probabilità di successo soddisfa dunque

$$P_{\text{successo}} \leq \frac{2^q}{2^n} = 2^{q-n}.$$

Il limite si estende ai procedimenti probabilistici, ciascuno dei quali equivale a scegliere a caso un procedimento deterministico, e mostra che anche una probabilità di successo di 2/3 richiede $n$ interrogazioni.

## Il circuito quantistico {#circuito}

Il circuito prepara il registro `a`, di $n$ qubit, nella sovrapposizione uniforme degli ingressi, e il bersaglio `b` nello stato $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$. Poiché lo XOR con 1 scambia i due termini di $\ket{-}$ e ne cambia quindi il segno, l’oracolo agisce su ciascun ingresso secondo la regola

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-},$$

già incontrata nel modulo 3 come ritorno di fase. Il bersaglio rimane invariato e può essere trascurato, mentre il registro `a` si trova nello stato

$$\ket{\psi_s} = \frac{1}{\sqrt{2^n}} \sum_{x} (-1)^{s \cdot x} \ket{x}.$$

Una misura eseguita a questo punto darebbe ogni stringa con probabilità $1/2^n$, giacché il quadrato del modulo elimina i segni. Questi possono essere tradotti in una differenza osservabile applicando a ogni qubit una seconda porta di Hadamard. Dalla relazione $H\ket{x_j} = (\ket{0} + (-1)^{x_j}\ket{1})/\sqrt{2}$, moltiplicata per gli $n$ qubit, si ricava

$$H^{\otimes n} \ket{x} = \frac{1}{\sqrt{2^n}} \sum_{y} (-1)^{x \cdot y} \ket{y},$$

e sostituendo la (5) nella (4) si ottiene, per l’ampiezza dell’esito $y$,

$$A_y = \frac{1}{2^n} \sum_{x} (-1)^{(s \oplus y) \cdot x}.$$

Quando $y = s$ tutti gli addendi valgono 1 e l’ampiezza è uguale a 1. Quando $y \neq s$ la stringa $s \oplus y$ contiene almeno un 1, in una posizione $j$; gli ingressi si possono allora ripartire in coppie che differiscono soltanto per la cifra $j$, e i due addendi di ogni coppia hanno segni opposti, sicché la somma si annulla. La misura restituisce pertanto $s$ con certezza, dopo una sola applicazione dell’oracolo.

## Un caso calcolato per esteso {#caso}

Sia $s = 101$, per cui $f_s(x) = x_2 \oplus x_0$. La tabella riporta, per ciascun ingresso, il segno introdotto dall’oracolo e gli addendi della (6) relativi a due esiti.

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
Le ampiezze del registro nel circuito di Bernstein e Vazirani per s = 101. Le colonne rivolte verso il basso rappresentano ampiezze negative.
```

Gli addendi della quarta colonna hanno somma 8 e danno $A_{101} = 1$; quelli dell’ultima si elidono e danno $A_{100} = 0$. Il programma seguente realizza il circuito, nel quale l’oracolo si compone di una porta `cx` per ogni 1 della stringa.

```esempio vista=amplitudes
// Ricostruisce la stringa nascosta 101 con una sola interrogazione.

// Il registro contiene un qubit per ogni cifra della stringa.
qubit[3] a;
// Il bersaglio riceve il valore della funzione.
qubit b;
// Tre bit conservano la stringa letta.
bit[3] c;
// Porta il bersaglio nello stato 1.
x b;
// Trasforma il bersaglio nello stato meno, che cambia segno sotto l’azione di X.
h b;
// Prepara la sovrapposizione uniforme degli otto ingressi.
h a;
// L’oracolo aggiunge al bersaglio la cifra x2, poiché il primo coefficiente vale 1.
cx a[2], b;
// L’oracolo aggiunge la cifra x0; il coefficiente centrale è nullo e non richiede alcuna porta.
cx a[0], b;
// Applica la trasformazione (5), che converte i segni in una differenza fra gli esiti.
h a;
// Legge la stringa.
c = measure a;
```
```uscita
101 1
```

## Una lettura operatoria {#operatoria}

Il medesimo risultato si può ottenere senza sommare le ampiezze, esaminando l’effetto delle porte di Hadamard sulla porta `cx`. Negli stati $\ket{+}$ e $\ket{-}$ il bersaglio di una `cx` resta invariato e il controllo acquista un segno quando il bersaglio è $\ket{-}$; poiché le porte di Hadamard scambiano questi stati con $\ket{0}$ e $\ket{1}$, una `cx` preceduta e seguita da due porte di Hadamard equivale a una `cx` in cui controllo e bersaglio hanno scambiato i ruoli.

```esempio vista=spheres
// Verifica che le porte di Hadamard invertono i ruoli di controllo e bersaglio.

// Il qubit ha, nella scrittura del programma, il ruolo di controllo.
qubit a;
// Il qubit ha, nella scrittura del programma, il ruolo di bersaglio.
qubit b;
// Porta b nello stato 1.
x b;
// Cambia la base del primo qubit.
h a;
// Cambia la base del secondo qubit.
h b;
// Applica la porta con controllo a e bersaglio b.
cx a, b;
// Ripristina la base del primo qubit.
h a;
// Ripristina la base del secondo qubit: a risulta invertito, come se il controllo fosse stato b.
h b;
```
```uscita
11 1
```

Nel circuito di Bernstein e Vazirani le due serie di porte di Hadamard racchiudono l’oracolo, le cui porte `cx` agiscono quindi, nel verso opposto a quello scritto, dal bersaglio `b` verso i qubit del registro. Poiché `b` si trova in $\ket{1}$, ognuna di esse inverte il qubit corrispondente a un coefficiente uguale a 1, e la stringa risulta copiata nel registro.

Dalla stessa lettura si ricava un’altra proprietà del circuito, che si può controllare nella scheda **Legami**: in nessun momento i qubit sono entangled, perché lo stato (4) è il prodotto di $n$ stati singoli. Un calcolatore classico che conoscesse la composizione dell’oracolo potrebbe dunque simulare il procedimento senza difficoltà, e il vantaggio quantistico sussiste soltanto nel conteggio delle interrogazioni, in accordo con quanto si è osservato sul significato degli oracoli.

## Il corrispettivo classico {#classico}

Le funzioni $x \mapsto (-1)^{s \cdot x}$ hanno una storia più antica del calcolo quantistico. I loro valori sono le righe delle matrici che James Joseph Sylvester costruì nel 1867 e che portano oggi il nome di Jacques Hadamard, e corrispondono alle funzioni introdotte da Joseph Walsh nel 1923 come analogo a due valori delle funzioni trigonometriche. La (5) è pertanto una trasformata di Fourier, riferita al gruppo delle stringhe di bit con l’operazione di XOR, e gli stati $\ket{\psi_s}$ ne costituiscono la base ortonormale.

Il confronto con l’algoritmo classico che esegue la stessa trasformata chiarisce la natura del vantaggio. La trasformata rapida di Walsh–Hadamard calcola tutti i $2^n$ coefficienti mediante $n 2^n$ addizioni, e richiede in ingresso tutti i valori della funzione; il circuito quantistico impiega $n$ porte e una sola interrogazione, ma permette unicamente di estrarre un indice $y$ con probabilità uguale al quadrato del coefficiente corrispondente. Il vantaggio si manifesta quando questa estrazione è sufficiente a rispondere, come accade per le funzioni lineari, nelle quali un solo coefficiente è diverso da zero.

La ricostruzione di una funzione lineare è inoltre un problema centrale della crittografia e della teoria dell’apprendimento. Nel 1989 Oded Goldreich e Leonid Levin dimostrarono che la stringa $s$ si può ricavare con un numero polinomiale di interrogazioni classiche anche quando le risposte sono corrette in misura di poco superiore alla metà dei casi, e ne dedussero come ottenere, da una funzione unidirezionale, un bit imprevedibile. Il problema diventa molto più difficile quando gli ingressi sono estratti a caso anziché scelti: con risposte affette da errore non si conosce alcun procedimento efficiente, e la versione dello stesso problema con numeri modulo $q$ al posto dei bit è il fondamento della crittografia sui reticoli studiata nel modulo 8.

Il risultato originario era più ampio. Un rapporto fra $n$ interrogazioni e una sola costituisce infatti una separazione modesta, che Bernstein e Vazirani amplificarono componendo il problema con sé stesso, in modo che la stringa trovata a ciascun livello servisse a formulare la domanda del livello successivo. Con $\ell$ livelli il costo classico diventa dell’ordine di $n^{\ell}$, quello quantistico dell’ordine di $2^{\ell}$, e per $\ell = \log_2 n$ il primo supera ogni polinomio mentre il secondo è uguale a $n$. La separazione divenne esponenziale con il lavoro di Daniel Simon, al quale è dedicata la prossima lezione.

## Esercizio: Un’altra stringa {#stringa}

Si modifichi l’oracolo in modo che il registro restituisca la stringa 0110, senza intervenire sul registro `a` con altre porte.

```inizio
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
// L’oracolo.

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
// I coefficienti uguali a 1 occupano le posizioni 2 e 1.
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
```regola vieta="\bx\s+a"
La stringa deve provenire dall’oracolo, che si compone di sole porte cx.
```
```suggerimento
La prima cifra letta corrisponde ad `a[3]`, l’ultima ad `a[0]`.
```
