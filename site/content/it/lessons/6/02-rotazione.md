---
titolo: Geometria e limiti della ricerca quantistica
obiettivo: Ricavare la probabilità di successo dall’angolo di rotazione e dimostrare un limite inferiore al numero di interrogazioni per la ricerca senza struttura.
simbolo: rotazione
slide: 123
fonti: M. Boyer, G. Brassard, P. Høyer, A. Tapp, Tight Bounds on Quantum Searching, 1998 | C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, Strengths and Weaknesses of Quantum Computing, 1997 | C. Zalka, Grover’s Quantum Searching Algorithm Is Optimal, 1999 | Mermin, §§4.2, 4.4
---
Nella figura della lezione 6.1, dedicata alla ricerca su tre qubit, la seconda iterazione porta la probabilità di leggere 101 dal 78,1% al 94,5%, mentre una terza iterazione la ridurrebbe al 33,0%. Per stabilire quando convenga fermarsi basta seguire l’evoluzione di due sole componenti dello stato, anche nel caso di un registro con molti qubit.

Nel 1996 Michel Boyer, Gilles Brassard, Peter Høyer e Alain Tapp ricavarono la probabilità di successo in funzione del numero di iterazioni. Il loro lavoro, pubblicato nel 1998, tratta anche il caso in cui il numero delle soluzioni sia ignoto.

## Le due riflessioni nel piano della ricerca {#piano}

Sia $M$ il numero delle soluzioni fra gli $N$ elementi e si supponga che almeno un elemento soddisfi la condizione e almeno uno non la soddisfi. Si indichi con $\ket{B}$ la sovrapposizione uniforme delle soluzioni e con $\ket{A}$ quella degli elementi rimanenti. I due vettori, entrambi normalizzati, sono ortogonali perché nessuna stringa compare in entrambe le sovrapposizioni.

Si scelgano A e B come versori rispettivamente dell’asse orizzontale e di quello verticale. Poiché nello stato uniforme la probabilità di leggere una soluzione coincide con la frazione di elementi che soddisfano la condizione, la componente verticale è la radice quadrata di tale frazione. Misurando l’angolo iniziale a partire dal semiasse orizzontale positivo si ottiene

$$\ket{u} = \cos\theta \ket{A} + \sin\theta \ket{B}, \quad \sin\theta = \sqrt{\frac{M}{N}}.$$

L’oracolo inverte il segno della componente lungo $\ket{B}$ e agisce quindi nel piano come una riflessione rispetto alla retta generata da $\ket{A}$. Il diffusore riflette a sua volta il vettore rispetto alla retta generata da $\ket{u}$. Le due operazioni conservano il piano e la loro composizione equivale a una rotazione di $2\theta$ in senso antiorario.

Per verificarlo, si osservi che la prima riflessione cambia il segno dell’angolo orientato e la seconda sottrae l’angolo così ottenuto al doppio dell’inclinazione dello stato iniziale. Si aggiunge dunque a ogni passo lo stesso angolo, anche dopo che il vettore ha oltrepassato la direzione di $\ket{B}$. Dopo $k$ iterazioni l’angolo orientato a partire da $\ket{A}$ vale $(2k+1)\theta$. Il quadrato della componente verticale dà quindi la probabilità di successo

$$P_k = \sin^2\left((2k+1)\,\theta\right).$$

```figura nome=rotazione
L’asse orizzontale rappresenta A e quello verticale B. Per una soluzione fra otto elementi, l’oracolo porta la freccia da 20,7° a −20,7° e il diffusore da −20,7° a 62,1°. Alla fine della seconda iterazione la freccia si trova a 103,5°, oltre l’asse verticale ma più vicina a esso. Il segmento azzurro indica l’asse di riflessione del diffusore.
```

## Scelta del numero di iterazioni al primo massimo {#iterazioni}

Il primo massimo della curva descritta dalla (2) si ha quando $(2k+1)\theta$ vale 90°. Risolvendo questa equazione si ottiene il valore a sinistra nella (3), da arrotondare all’intero più vicino. Se le soluzioni sono rare, l’angolo iniziale espresso in radianti è piccolo e si può usare l’approssimazione $\theta \approx \sqrt{M/N}$, da cui segue la stima a destra

$$\frac{\pi}{4\theta} - \frac{1}{2} \approx \frac{\pi}{4}\sqrt{\frac{N}{M}}.$$

Poiché l’angolo aumenta del doppio del suo valore iniziale a ogni iterazione, l’arrotondamento lascia uno scarto da 90° al più pari a $\theta$. La probabilità di errore, uguale al quadrato del seno di questo scarto, non supera dunque $\sin^2\theta = M/N$. Se metà degli elementi sono soluzioni, per esempio, il limite è raggiunto sia prima sia dopo la prima iterazione.

Per la stringa 101 fra otto elementi si ha $\sin\theta = 1/\sqrt{8}$, da cui $\theta \approx 20{,}7°$. Il numero da arrotondare è circa 1,67 e si scelgono perciò due iterazioni. Nella tabella che segue il programma si può confrontare la probabilità della (2) con quella calcolata dal simulatore, variando da 1 a 3 il limite superiore del ciclo.

```esempio vista=results
// Il circuito esegue due iterazioni per cercare 101 fra otto stringhe.

// I tre qubit di q rappresentano le cifre della stringa.
qubit[3] q;
// Il registro c conserva la stringa misurata.
bit[3] c;
// L’oracolo cambia il segno della sola ampiezza di 101.
gate oracolo a, b, d {
  // Invertendo la cifra centrale si porta 101 in 111.
  x b;
  // La Z con due controlli cambia il segno dell’ampiezza di 111.
  ctrl(2) @ z a, b, d;
  // La seconda X ripristina la cifra centrale.
  x b;
}
// Come in 6.1, il circuito realizza il diffusore a meno di un segno globale.
gate diffusore a, b, d {
  // Le tre H portano la direzione dello stato uniforme in quella di 000.
  h a; h b; h d;
  // Le tre X scambiano ciascuna stringa con il suo complemento.
  x a; x b; x d;
  // La Z con due controlli cambia il segno della componente che proveniva da 000.
  ctrl(2) @ z a, b, d;
  // Le tre X annullano lo scambio delle stringhe.
  x a; x b; x d;
  // Le tre H riportano il registro nella base di partenza.
  h a; h b; h d;
}
// Le tre H iniziali assegnano la stessa ampiezza alle otto stringhe.
h q;
// Il limite superiore del ciclo indica il numero di interrogazioni.
for int k in [1:2] {
  // L’oracolo riflette il vettore rispetto all’asse orizzontale della figura.
  oracolo q[2], q[1], q[0];
  // Il diffusore completa la rotazione a meno di una fase globale.
  diffusore q[2], q[1], q[0];
}
// Dopo due iterazioni si legge 101 con probabilità 121/128.
c = measure q;
```
```uscita
000 1/128
001 1/128
010 1/128
011 1/128
100 1/128
101 121/128
110 1/128
111 1/128
```

| Iterazioni | Angolo | Probabilità di successo |
|---|---|---|
| 0 | 20,7° | 12,5% |
| 1 | 62,1° | 78,1% |
| 2 | 103,5° | 94,5% |
| 3 | 144,9° | 33,0% |

Se il numero $M$ delle soluzioni è ignoto, manca il dato da cui dipende l’angolo iniziale. Boyer e i suoi collaboratori proposero di estrarre a sorte il numero delle iterazioni, verificare la stringa ottenuta e, in caso di insuccesso, ripartire dallo stato uniforme ampliando gradualmente l’intervallo di estrazione. Quando esiste almeno una soluzione, il numero atteso di interrogazioni è dell’ordine di $\sqrt{N/M}$.

Anche per il confronto con la ricerca classica occorre precisare in quale momento si sceglie la risposta. Con una sola soluzione fra 64 elementi, dopo tre interrogazioni distinte la probabilità di averla già trovata è 3/64. Se tutti e tre i tentativi falliscono, si può ancora indicare uno dei 61 elementi rimasti. Questo caso contribuisce alla probabilità complessiva per 61/64 moltiplicato per 1/61, portandola a 4/64.

```figura nome=tentativi
Le due file indicano la probabilità di successo dopo il numero di interrogazioni riportato alla base. Su 64 elementi le colonne azzurre, sul fondo, raggiungono il primo massimo dopo sei iterazioni di Grover. Quelle anteriori, color ambra, comprendono la scelta finale fra gli elementi ancora inesplorati e crescono di 1/64 a ogni passo.
```

## Limite inferiore per la ricerca con una sola soluzione {#limite}

Per dimostrare che nessun algoritmo quantistico nel modello di 4.1 può migliorare l’ordine di grandezza del numero di interrogazioni, si confrontino due esecuzioni dello stesso circuito. L’argomento, dovuto a Charles Bennett, Ethan Bernstein, Gilles Brassard e Umesh Vazirani, si basa sulla distanza fra i due stati finali.

Nella prima esecuzione l’oracolo risponde sempre zero e il circuito compie $T$ interrogazioni. Subito prima della $t$-esima, si consideri la componente dello stato per la quale il registro d’ingresso contiene $y$. Si indichi con $\alpha_{y,t}$ la norma di questa componente, che comprende tutti i possibili valori dei registri di lavoro.

Nella seconda esecuzione l’oracolo riconosce come unica soluzione $y$. A ogni interrogazione la distanza già accumulata si conserva se si applica ai due stati lo stesso operatore unitario. Per la disuguaglianza triangolare, alla distanza precedente si aggiunge al più la differenza prodotta dai due oracoli sullo stato della prima esecuzione. Sommando questi contributi si ottiene per la distanza finale il limite superiore

$$2 \sum_{t=1}^{T} \alpha_{y,t},$$

poiché i due oracoli coincidono fuori dalla componente di ingresso $y$ e su di essa la distanza fra i due vettori trasformati non può superare il doppio della norma di quella componente prima dell’interrogazione.

Se il circuito distingue l’assenza di soluzioni dalla presenza di una soluzione con probabilità di successo almeno 2/3 in entrambi i casi, le probabilità di rispondere «sì» differiscono di almeno 1/3. Poiché la differenza fra le probabilità di uno stesso evento non supera la distanza in norma fra i due vettori di stato, anche questa distanza è limitata inferiormente da una costante positiva indipendente da $y$. Per ricondurre la ricerca a questa decisione basta verificare con un’ulteriore interrogazione il candidato proposto dal circuito.

Si elevi al quadrato il limite nella (4) e si applichi la disuguaglianza di Cauchy–Schwarz alla somma sulle interrogazioni. Sommando poi su tutti gli ingressi e tenendo conto che a ogni passo la normalizzazione implica $\sum_y \alpha_{y,t}^2 = 1$, si ottiene

$$N \cdot \text{costante} \leq \sum_y 4\, T \sum_{t=1}^{T} \alpha_{y,t}^2 = 4\, T^2,$$

da cui segue che $T$ è almeno dell’ordine di $\sqrt{N}$. La verifica aggiuntiva del candidato lascia invariato quest’ordine di grandezza.

Nel lavoro pubblicato nel 1999 Christof Zalka determinò anche la costante ottimale per la ricerca con un’unica soluzione. Mostrò inoltre che, disponendo di $K$ interrogazioni simultanee, la suddivisione in parti uguali dell’insieme riduce il numero di turni di un fattore dell’ordine di $\sqrt{K}$ e che nessuna organizzazione del lavoro parallelo migliora tale ordine. Nella ricerca classica lo stesso frazionamento riduce il numero di turni di un fattore dell’ordine di $K$.

## Ricerca fra certificati e problemi NP-completi {#classico}

Secondo la definizione di NP della lezione 0.4, una risposta affermativa si può verificare in tempo polinomiale se si dispone di un certificato. Quando i certificati hanno lunghezza n in bit, la ricerca esaustiva esamina nel caso peggiore $2^n$ stringhe. Se l’unica operazione disponibile è la verifica e si ammette una probabilità di errore limitata, il numero di interrogazioni richieste nel caso peggiore è dell’ordine di $2^{n/2}$, ancora esponenziale nella lunghezza del certificato.

Bennett e i suoi collaboratori dimostrarono inoltre che esiste un oracolo rispetto al quale NP non è contenuta in BQP. Come per i risultati di 4.1, la conclusione dipende dall’accesso consentito all’algoritmo. Un procedimento che riceva una formula booleana può usare le informazioni sulla disposizione delle variabili e dei connettivi, che il solo esito della verifica di un’assegnazione non fornisce.

Se un algoritmo classico sfrutta la struttura di una formula per escludere in anticipo intere famiglie di assegnazioni, il costo di quell’algoritmo è il termine di confronto pertinente. La lezione 6.3 esamina il caso in cui sia possibile incorporare nel circuito quantistico un procedimento che già favorisca le soluzioni.

## Esercizio: Diffusore a tre qubit per due soluzioni fra otto {#due_su_otto}

L’oracolo del programma riconosce 001 e 101. Poiché $\sin\theta = 1/2$, il vettore parte da 30° e dopo una sola iterazione raggiunge l’asse delle soluzioni. Si inserisca il diffusore a tre qubit prima della misura, lasciando invariate le altre istruzioni. Le due stringhe devono risultare equiprobabili.

```inizio
qubit[3] q;
bit[3] c;
h q;
// La cifra di sinistra può valere 0 o 1, le altre due devono formare 01.
x q[1];
cz q[1], q[0];
x q[1];
// Si inserisca qui la riflessione rispetto allo stato uniforme dei tre qubit.

c = measure q;
```
```soluzione confronta=uscita
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
// Fra le due serie di porte H cambia segno la sola componente di 000.
h q;
x q;
ctrl(2) @ z q[2], q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[3] q;
bit[3] c;
h q;
x q[1];
cz q[1], q[0];
x q[1];
h q;
ctrl(2) @ z q[2], q[1], q[0];
h q;
c = measure q;
```
```regola dopo=6
Si conservino la preparazione, l’oracolo e la misura. Si controlli che il diffusore rifletta rispetto allo stato uniforme per ogni ingresso, a meno di una fase globale.
```
```suggerimento
Per distinguere 000 dalle altre stringhe si possono invertire i tre qubit prima e dopo una porta Z con due controlli. Si consideri in quale base questa operazione realizza il diffusore a meno di una fase globale.
```
