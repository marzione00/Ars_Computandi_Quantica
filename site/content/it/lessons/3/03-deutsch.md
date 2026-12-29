---
titolo: Gli algoritmi di Deutsch e di Deutsch–Jozsa
obiettivo: Ricavare dalle ampiezze finali il criterio che distingue una funzione costante da una bilanciata e confrontare il numero di interrogazioni nei modelli classico e quantistico.
simbolo: oracolo
slide: 94
fonti: D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | D. Deutsch, R. Jozsa, Rapid Solution of Problems by Quantum Computation, 1992 | R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, Quantum Algorithms Revisited, 1998 | Mermin, §2.2
---
Misurando i registri del circuito della lezione 3.2 dopo il calcolo di una funzione, si ottiene il valore della funzione per un solo ingresso. Per stabilire se una funzione di un bit sia costante occorre conoscere la relazione fra i valori che essa assume sui due ingressi. Nel 1985 David Deutsch mostrò come ricavare questa informazione con una sola interrogazione e una probabilità di risposta conclusiva pari a 1/2.

La versione pubblicata nel 1998 da Richard Cleve, Artur Ekert, Chiara Macchiavello e Michele Mosca dà una risposta certa. Il circuito riproduce il principio dell’interferometro della lezione 1.1. Ai due cammini corrispondono i due ingressi della funzione e lo sfasamento relativo determina quale delle due uscite si osserva.

## Funzioni costanti e bilanciate di un bit {#problema}

Delle quattro funzioni da un bit a un bit, $f(x) = 0$ e $f(x) = 1$ sono **costanti** perché ciascuna assume lo stesso valore sui due ingressi. Le altre due, $f(x) = x$ e $f(x) = 1 \oplus x$, si dicono **bilanciate** perché assumono una volta il valore zero e una volta il valore uno. Distinguere le due classi equivale a determinare il bit $f(0) \oplus f(1)$, che vale zero nel primo caso e uno nel secondo.

Si suppone di poter valutare la funzione soltanto mediante un **oracolo**, del quale si conosce la modalità d’uso e si ignora la realizzazione interna. Come unità di costo si assume una chiamata all’oracolo, detta *interrogazione*. Se, per esempio, la prima interrogazione classica dà $f(0) = 0$, restano possibili la funzione costante zero e l’identità. Poiché per ciascuna risposta al primo ingresso rimangono due funzioni di classi diverse, per decidere con certezza occorre interrogare l’oracolo anche sull’altro ingresso.

## Interferenza delle ampiezze nell’algoritmo di Deutsch {#deutsch}

Nella versione quantistica si usa l’oracolo reversibile definito dalla formula (1) nella lezione 3.2. Se si prepara il bersaglio nello stato $\ket{-}$, la somma modulo due agisce come l’identità quando la funzione vale zero e come la porta X quando vale uno. Per il ritorno di fase della lezione 3.1 si ha quindi

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-}.$$

Si prepari ora il qubit d’ingresso nello stato $\ket{+}$. Per linearità, dopo una sola applicazione dell’oracolo il suo stato è $((-1)^{f(0)}\ket{0} + (-1)^{f(1)}\ket{1})/\sqrt{2}$, mentre quello del bersaglio rimane invariato. Applicando H al qubit d’ingresso si ottiene

$$\frac{(-1)^{f(0)} + (-1)^{f(1)}}{2}\ket{0} + \frac{(-1)^{f(0)} - (-1)^{f(1)}}{2}\ket{1}.$$

Quando i valori della funzione coincidono, la differenza dei due segni si annulla e si legge zero. Quando i valori sono diversi, si annulla la somma dei segni e si legge uno. La misura restituisce dunque $f(0) \oplus f(1)$ con certezza.

```figura nome=deutsch
A sinistra della porta H sono rappresentate le ampiezze dopo l’interrogazione, a destra quelle che precedono la misura. Le colonne rivolte verso il basso indicano ampiezze negative. Scorrendo le quattro funzioni si osserva quale colonna si annulla in uscita.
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

Nel programma la CNOT e la successiva X costituiscono insieme una sola chiamata all’oracolo. Per la funzione $f(x) = x$ basterebbe la sola CNOT. In entrambi i casi si legge uno, perché negare la funzione cambia simultaneamente i segni delle due ampiezze della (2). Il segno complessivo è una fase globale, per cui dall’esito si risale alla relazione fra i valori della funzione senza poter stabilire quale dei due ingressi dia uno.

## Ampiezza della stringa nulla nell’algoritmo di Deutsch–Jozsa {#jozsa}

Nel 1992 Deutsch e Richard Jozsa estesero il problema a funzioni da $n$ bit a un bit. Una funzione si dice bilanciata se vale uno per esattamente metà degli ingressi. Già con due bit la congiunzione, che vale uno soltanto per 11, non è né costante né bilanciata. Si restringe perciò il problema alle funzioni che appartengono a una delle due classi. Questa ipotesi prende il nome di *promessa*.

Nella versione a una sola interrogazione, una porta H su ciascuno degli $n$ qubit d’ingresso prepara una sovrapposizione uniforme di $2^n$ termini. L’oracolo ne modifica le ampiezze introducendo i segni $(-1)^{f(x)}$. Il secondo strato di porte H trasforma ciascun vettore $\ket{x}$ in una sovrapposizione in cui il coefficiente di $\ket{0 \ldots 0}$ è sempre $1/\sqrt{2^n}$. Moltiplicando questo coefficiente per l’ampiezza di ciascun termine in ingresso e sommando i contributi si ottiene

$$A_{0 \ldots 0} = \frac{1}{2^n}\sum_x (-1)^{f(x)}.$$

Per una funzione costante tutti i segni coincidono e la loro media vale $\pm 1$. Per una funzione bilanciata, a ogni termine positivo ne corrisponde uno negativo e la media è nulla. Sotto la promessa data, la misura restituisce dunque $0 \ldots 0$ con certezza nel primo caso e con probabilità zero nel secondo.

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

Fissate le due cifre di destra, invertire la prima cifra cambia sempre il valore della funzione. Gli otto ingressi si dividono quindi in quattro coppie, ciascuna con un valore zero e un valore uno. Poiché i due termini di ciascuna coppia hanno segni opposti, la porta H sul primo qubit annulla le ampiezze delle stringhe che iniziano per zero.

Alle coppie di cifre 00, 01, 10 e 11 la congiunzione associa rispettivamente i segni +, +, + e −. Formando le somme e le differenze di questi quattro termini, le due porte H rimanenti danno per le stringhe 100, 101, 110 e 111 del registro d’ingresso le ampiezze 1/2, 1/2, 1/2 e −1/2, a meno di una fase globale.

Al passo 10, subito prima delle misure, la scheda **Ampiezze** riporta anche la cifra del bersaglio, che si trova ancora nello stato meno. Alla stringa 100 del registro d’ingresso corrispondono perciò le due righe 1000 e 1001, ciascuna con probabilità 1/8. Sommandole si ritrova la probabilità 1/4 indicata nella tabella per 100. Lo stesso vale per le altre tre stringhe.

## Numero di interrogazioni e probabilità di errore {#confronto}

Nel caso peggiore un algoritmo classico deterministico richiede $2^{n-1} + 1$ interrogazioni. Infatti, se ha esaminato soltanto metà degli ingressi e ha ricevuto sempre la stessa risposta, la funzione può ancora essere costante oppure assumere il valore opposto su tutti gli ingressi restanti. Basta interrogare un nuovo ingresso per distinguere i due casi. Se invece compaiono prima due risposte diverse, la promessa assicura che la funzione sia bilanciata.

Ammettendo una probabilità di errore prefissata, si possono estrarre $k$ ingressi in modo indipendente e uniforme, con reinserimento. Si dichiara che la funzione è costante se tutte le risposte coincidono. La decisione è sempre corretta per una funzione costante. Per una funzione bilanciata si commette un errore se le risposte sono tutte zero oppure tutte uno, due eventi disgiunti ed equiprobabili. La probabilità di errore in questo caso è

$$P_{\text{errore}} = 2 \cdot \frac{1}{2^k} = \frac{1}{2^{k-1}},$$

indipendente da $n$. Con undici interrogazioni l’errore è pari a 1/1024, inferiore a un millesimo.

Nel problema di Deutsch–Jozsa, dunque, se si richiede una risposta certa, il numero di interrogazioni classiche nel caso peggiore cresce esponenzialmente, mentre al circuito quantistico ne basta una. Se si ammette una probabilità di errore piccola ma costante, anche il campionamento classico richiede un numero di interrogazioni indipendente dalla lunghezza dell’ingresso. La lezione 4.1 distingue il costo delle interrogazioni da quello delle altre operazioni del circuito.

## Esercizio: Oracolo della funzione costante uno {#costante}

Si completi il circuito inserendo sul solo bersaglio b, fra i due strati di porte H sul registro di ingresso, l’oracolo che somma uno modulo due per ogni ingresso. La misura deve dare 00. Poiché anche la funzione costante zero darebbe 00, la verifica controlla inoltre l’azione dell’oracolo sul bersaglio.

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
Per la funzione costante uno il bersaglio deve passare da 0 a 1 e da 1 a 0 qualunque sia il contenuto del registro `a`.
```
