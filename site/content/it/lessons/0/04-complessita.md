---
titolo: Tempo di calcolo e classi di complessità
obiettivo: Confrontare il costo della ricerca di una soluzione con quello della sua verifica e definire le classi P e NP.
simbolo: crescita
fonti: J. Hartmanis, R. E. Stearns, On the Computational Complexity of Algorithms, 1965 | J. Edmonds, Paths, Trees, and Flowers, 1965 | S. A. Cook, The Complexity of Theorem-Proving Procedures, 1971 | R. M. Karp, Reducibility Among Combinatorial Problems, 1972 | J. Gill, Computational Complexity of Probabilistic Turing Machines, 1977
---
Nel circuito per la parità della lezione 0.3 il numero di porte cresce linearmente con la lunghezza dell’ingresso, poiché a ogni cifra della parola corrisponde una porta XOR. Anche il tempo di esecuzione di un algoritmo su una macchina di Turing si esprime in funzione della lunghezza dell’ingresso, contando i passi che la macchina compie prima di arrestarsi.

In una lettera del 1956 a John von Neumann, Kurt Gödel considerò il tempo necessario per stabilire se una formula ammetta una dimostrazione di lunghezza non superiore a un limite assegnato. Per ogni limite fissato le sequenze di simboli da esaminare sono in numero finito. La possibilità pratica di affidare a una macchina questa parte del lavoro del matematico dipende però dalla rapidità con cui aumenta il tempo di ricerca al crescere del limite. La lettera rimase sconosciuta per decenni e la teoria della complessità computazionale si sviluppò per via indipendente negli anni Sessanta.

## Il tempo di esecuzione e la classe P {#tempo}

Nel 1965 Juris Hartmanis e Richard Stearns proposero di classificare i problemi in base al tempo necessario per risolverli su una macchina di Turing. Data una macchina che esegue un certo algoritmo, si indica con $T(n)$ il massimo numero di passi che essa compie sugli ingressi di lunghezza $n$. Hartmanis e Stearns dimostrarono che un aumento sufficiente del tempo a disposizione amplia la classe dei problemi risolubili.

Poiché il valore esatto di $T(n)$ dipende anche dal modello di macchina, nel confronto fra algoritmi interessa soprattutto l’ordine di crescita del tempo di esecuzione. Si scrive $T(n) = O(g(n))$ se esistono due costanti positive $c$ e $n_0$ tali che

$$T(n) \leq c\,g(n) \quad \text{per ogni}\; n \geq n_0.$$

La classe **P** comprende i problemi di decisione che una macchina di Turing deterministica risolve in tempo polinomiale, ossia in tempo $O(n^k)$ per qualche esponente $k$ fissato. Il criterio di trattabilità proposto da Alan Cobham e Jack Edmonds consente di confrontare modelli classici di calcolo diversi. Quando due modelli si simulano a vicenda con un aumento al più polinomiale del tempo, ogni algoritmo polinomiale per l’uno si traduce in un algoritmo polinomiale per l’altro. I due modelli individuano perciò la stessa classe P.

Anche la composizione di due algoritmi polinomiali richiede un tempo polinomiale, poiché il tempo impiegato dal primo limita la lunghezza dei dati che esso può fornire al secondo. Per valutare il costo effettivo dell’esecuzione occorre però tener conto anche del grado del polinomio e delle costanti trascurate nella stima asintotica.

```figura nome=crescita
Le tre file di colonne indicano, sulla stessa scala, il numero di operazioni richieste per ingressi di lunghezza crescente. Per una lunghezza pari a 8 si contano 8 operazioni nel caso lineare, 64 in quello quadratico e 256 in quello esponenziale.
```

## Verifica dei certificati e problemi NP-completi {#np}

Il problema della **soddisfacibilità** consiste nello stabilire se esista un’assegnazione di valori alle variabili di una formula booleana che la renda vera. Se le variabili sono *n*, una ricerca esaustiva può richiedere l’esame di tutte le $2^n$ assegnazioni. Per verificare un’assegnazione proposta basta invece sostituire i valori delle variabili e valutare la formula.

L’assegnazione che rende vera la formula è un esempio di certificato, ossia di un dato che permette di verificare la correttezza di una risposta affermativa. La classe **NP** comprende i linguaggi $L$ per i quali esistono un verificatore deterministico $V$ in tempo polinomiale e un esponente fisso tali che

$$x \in L \quad \Leftrightarrow \quad \text{esiste}\; w,\; |w| \leq |x|^k,\; \text{per cui}\; V(x, w) = 1,$$

dove la stringa $w$ è il certificato e la sua lunghezza è limitata da un polinomio nella lunghezza dell’ingresso. Poiché per un problema della classe P il verificatore può ignorare il certificato e decidere direttamente se accettare l’ingresso, P è contenuta in NP. Stabilire se valga anche l’inclusione inversa è il problema, tuttora aperto, dell’uguaglianza **P = NP**.

Nel 1971 Stephen Cook dimostrò che ogni problema di NP si può ridurre in tempo polinomiale alla soddisfacibilità. La riduzione associa a ciascun ingresso una formula che si può rendere vera se e soltanto se per quell’ingresso la risposta è affermativa. Componendo la riduzione con un eventuale algoritmo polinomiale per la soddisfacibilità si risolverebbe quindi in tempo polinomiale ogni problema di NP.

Si dicono **NP-completi** i problemi che appartengono a NP e ai quali si può ridurre in tempo polinomiale ogni problema della classe. Leonid Levin giunse in Unione Sovietica a un risultato analogo a quello di Cook. Nel 1972 Richard Karp dimostrò la completezza per ventuno problemi della combinatoria e dell’ottimizzazione, stabilendo così l’equivalenza, rispetto alle riduzioni polinomiali, di problemi fino ad allora studiati separatamente.

```figura nome=classi
PSPACE comprende i problemi decidibili con memoria polinomiale ed EXP quelli decidibili in tempo esponenziale. Poiché P è strettamente contenuta in EXP, almeno una delle tre inclusioni rappresentate è propria, anche se non si sa quale.
```

La posizione del calcolo quantistico rispetto a queste classi è nota solo in parte. Per la fattorizzazione degli interi si dispone dell’algoritmo quantistico di Shor, che opera in tempo polinomiale. La versione decisionale del problema appartiene a NP e si ritiene che non sia NP-completa. Per i problemi NP-completi in generale non si conosce un algoritmo quantistico polinomiale e la ricerca con l’algoritmo di Grover offre un vantaggio quadratico rispetto all’esame di tutti i certificati.

## La classe BPP e la decisione a maggioranza {#caso}

Fra i primi esempi di algoritmi probabilistici di tempo polinomiale figurano i test di primalità proposti negli anni Settanta da Robert Solovay e Volker Strassen e, indipendentemente, da Michael Rabin. Con questi procedimenti era possibile rendere la probabilità di errore piccola a piacere, mentre il primo algoritmo deterministico polinomiale per la primalità sarebbe stato presentato soltanto nel 2002.

Nella classificazione introdotta da John Gill, la classe BPP comprende i problemi di decisione per i quali esiste un algoritmo probabilistico che opera in tempo polinomiale e, per ogni ingresso, dà una risposta errata con probabilità al più 1/3.

Il procedimento di **amplificazione** consiste nell’eseguire l’algoritmo sullo stesso ingresso un numero dispari $m$ di volte, con scelte casuali indipendenti, per poi adottare la risposta più frequente. Se la probabilità di errore di ciascuna esecuzione è al più 1/3, la probabilità che la maggioranza delle risposte sia errata soddisfa la disuguaglianza

$$P_{\text{errore}} \leq \left(\frac{8}{9}\right)^{m/2},$$

il cui secondo membro decresce esponenzialmente con $m$.

Si consideri ora la formula $(x_2 \vee x_1) \wedge \neg x_0$. Se si assegna un valore a ciascuna delle tre variabili con un lancio indipendente di una moneta equa, le otto assegnazioni sono equiprobabili. Nel circuito seguente le porte H preparano una sovrapposizione uniforme delle otto assegnazioni e le porte successive calcolano il valore della formula. Misurando soltanto il qubit che contiene questo valore si ottiene la stessa distribuzione di esiti che nel procedimento classico.

```esempio vista=results
// Il circuito valuta la formula (x2 OR x1) AND NOT x0 sulle otto assegnazioni possibili.

// Il registro contiene le tre variabili della formula.
qubit[3] a;
// In w si calcola la disgiunzione x2 OR x1.
qubit w;
// Il qubit v è destinato al valore della formula.
qubit v;
// Il bit conserva il risultato della verifica.
bit c;
// Le tre porte H preparano una sovrapposizione uniforme delle assegnazioni.
h a;
// Per applicare la legge di De Morgan si negano x2 e x1.
x a[{2, 1}];
// La porta di Toffoli scrive in w la congiunzione delle due negazioni.
ccx a[2], a[1], w;
// Negando la congiunzione si ottiene x2 OR x1.
x w;
// Le variabili x2 e x1 riprendono i valori iniziali.
x a[{2, 1}];
// La negazione di x0 è il secondo termine della congiunzione finale.
x a[0];
// La porta di Toffoli scrive in v la congiunzione di x2 OR x1 con NOT x0.
ccx w, a[0], v;
// La variabile x0 riprende il valore iniziale.
x a[0];
// La misura dà 1 se la formula è vera e 0 se è falsa.
c = measure v;
```
```uscita
0 5/8
1 3/8
```

La formula è vera quando l’ultima variabile vale 0 e almeno una delle prime due vale 1. Tre delle otto assegnazioni soddisfano entrambe le condizioni, da cui la probabilità 3/8 di leggere 1.

Nel procedimento classico, se la verifica ha esito favorevole, l’assegnazione estratta è già una soluzione. Nel circuito, dopo aver letto 1 sul qubit di verifica, per conoscere una delle tre soluzioni occorrerebbe misurare anche il registro delle variabili.

Se la frazione di assegnazioni favorevoli è $M/N$ e vi è almeno una soluzione, il numero medio di estrazioni indipendenti necessarie per trovarne una è $N/M$. Nel modulo 6 si vedrà come, utilizzando lo stesso circuito di verifica, l’algoritmo di Grover riduca il numero di applicazioni del circuito a un multiplo di $\sqrt{N/M}$.

## Esercizio: Una formula con una sola soluzione {#formula}

Si modifichi il circuito affinché il bit `c` valga 1 se e soltanto se $x_2 = 1$, $x_1 = 1$ e $x_0 = 0$. Si verifichi che, con le otto assegnazioni equiprobabili, la probabilità di ottenere 1 sia 1/8.

```inizio
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
// Si scriva in w la congiunzione di x2 e x1 e in v il valore della formula.

c = measure v;
```
```soluzione confronta=uscita
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
// La porta di Toffoli calcola in w la congiunzione di x2 e x1.
ccx a[2], a[1], w;
// La seconda congiunzione richiede la negazione di x0.
x a[0];
ccx w, a[0], v;
x a[0];
c = measure v;
```
```sbagliata
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
cx a[2], w;
x a[0];
ccx w, a[0], v;
c = measure v;
```
```suggerimento
Per calcolare $x_2 \wedge x_1 \wedge \neg x_0$ si possono usare due porte di Toffoli, una per ciascuna congiunzione.
```
