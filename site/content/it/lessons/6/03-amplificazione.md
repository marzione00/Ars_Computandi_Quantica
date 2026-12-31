---
titolo: L’amplificazione di ampiezza
obiettivo: Costruire la riflessione rispetto allo stato preparato da un circuito unitario e distinguere l’amplificazione della probabilità di successo dalla sua stima.
simbolo: crescita
fonti: G. Brassard, P. Høyer, An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem, 1997 | G. Brassard, P. Høyer, M. Mosca, A. Tapp, Quantum Amplitude Amplification and Estimation, 2002 | S. A. Cook, The Complexity of Theorem-Proving Procedures, 1971 | Mermin, §4.4
---
Nel circuito della lezione 0.4 le otto assegnazioni hanno la stessa probabilità e tre soddisfano la formula booleana. La misura del qubit di verifica dà quindi uno con probabilità 3/8, senza indicare quale delle tre soluzioni si otterrebbe leggendo il registro delle variabili. Rinviando la misura si può usare lo stesso circuito di verifica per modificare le ampiezze e accrescere la probabilità di leggere una soluzione.

Il procedimento, detto **amplificazione di ampiezza**, si estende alle preparazioni che già favoriscono alcune assegnazioni, come nel caso discusso alla fine della lezione 6.2. Nella costruzione geometrica di quella lezione, la seconda riflessione ha allora per asse la retta generata dallo stato preparato dal circuito.

## Decomposizione dello stato e circuito di riflessione {#generale}

Sia $W$ un circuito unitario che porta il registro da $\ket{0 \ldots 0}$ a $\ket{\psi}$ e sia $p$ la probabilità di ottenere una soluzione misurando $\ket{\psi}$ nella base di calcolo. Raggruppando i termini dello sviluppo secondo l’esito della verifica si ottengono due vettori ortogonali, il primo relativo agli insuccessi e il secondo ai successi. Il quadrato della norma di ciascuno è la probabilità complessiva degli esiti corrispondenti. Se entrambe le probabilità sono positive, si possono normalizzare separatamente i due vettori e ottenere così i versori A e B della decomposizione

$$\ket{\psi} = \sqrt{1 - p}\,\ket{A} + \sqrt{p}\,\ket{B},$$

in cui $\sin\theta = \sqrt{p}$, come nella (1) della lezione 6.2. L’oracolo cambia il segno delle ampiezze delle soluzioni e riflette quindi il vettore rispetto alla retta generata da $\ket{A}$.

Per la seconda riflessione occorre conservare la componente lungo $\ket{\psi}$ e invertire quella ortogonale. L’inverso di $W$ riconduce $\ket{\psi}$ a $\ket{0 \ldots 0}$, che nella (2) si indica per brevità con un solo zero. In questa base si cambia il segno di tutte le ampiezze tranne quella della stringa di soli zeri. Riapplicando $W$ si torna alla base di partenza e si ottiene l’operatore

$$2\ket{\psi}\bra{\psi} - I = W\left(2\ket{0}\bra{0} - I\right)W^{-1}.$$

Se $W$ applica una porta H a ciascun qubit, la (2) si riduce al diffusore di Grover, ossia alla riflessione rispetto allo stato uniforme. Per una preparazione arbitraria la relazione fra l’angolo iniziale e la probabilità di successo rimane quella della lezione 6.2. Dopo $k$ iterazioni la probabilità vale $\sin^2((2k+1)\theta)$ e, quando la probabilità iniziale è piccola, il primo massimo si raggiunge dopo circa $\pi/(4\sqrt{p})$ iterazioni.

## Verifica della formula e ripristino del qubit ausiliario {#formula}

La formula $(x_2 \vee x_1) \wedge \neg x_0$ della lezione 0.4 richiede che l’ultima cifra valga zero e che almeno una delle prime due valga uno. Le assegnazioni che la soddisfano sono 010, 100 e 110, per cui con la preparazione uniforme si ha $p = 3/8$. Una sola iterazione porta l’angolo da $\theta$ a $3\theta$. Applicando l’identità $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$, raccogliendo il seno dell’angolo iniziale ed elevando al quadrato si ottiene

$$P_1 = p\,(3 - 4p)^2 = \frac{3}{8} \cdot \left(\frac{3}{2}\right)^2 = \frac{27}{32} \approx 0{,}844.$$

L’oracolo calcola dapprima la disgiunzione delle prime due variabili e ne registra il valore nel qubit ausiliario w. Una porta X inverte l’ultima cifra, così che w e la cifra invertita valgano entrambi uno esattamente per le tre assegnazioni che soddisfano la formula. La CZ cambia quindi il segno delle sole ampiezze corrispondenti.

Prima di applicare il diffusore al registro delle assegnazioni occorre riportare w nello stesso stato per tutte le stringhe, affinché le loro ampiezze possano interferire. A questo scopo si ripristina l’ultima cifra e si applica l’inversa della disgiunzione reversibile della lezione 3.2. Il qubit ausiliario torna così a zero e le tre ampiezze conservano il segno introdotto dalla CZ.

```esempio vista=results
// Il circuito amplifica le tre assegnazioni che soddisfano (x2 OR x1) AND NOT x0.

// I qubit di a rappresentano le variabili nell’ordine x2, x1, x0 da sinistra a destra.
qubit[3] a;
// Il qubit ausiliario w parte dallo stato zero.
qubit w;
// I tre bit di c conservano l’assegnazione misurata.
bit[3] c;
// La porta somma a r, modulo due, la disgiunzione di p e q.
gate disgiunzione p, q, r {
  // Le due X negano gli ingressi per applicare la legge di De Morgan.
  x p; x q;
  // La Toffoli somma a r il prodotto delle due negazioni.
  ccx p, q, r;
  // Le due X ripristinano i valori di p e q.
  x p; x q;
  // L’ultima X completa la disgiunzione negando il risultato intermedio.
  x r;
}
// Le tre H preparano le otto assegnazioni con la stessa ampiezza.
h a;
// Il qubit w riceve il valore di x2 OR x1.
disgiunzione a[2], a[1], w;
// Il qubit a[0] assume il valore di NOT x0.
x a[0];
// La CZ cambia il segno dell’ampiezza quando w e a[0] valgono entrambi uno.
cz w, a[0];
// La seconda X ripristina il valore di x0.
x a[0];
// L’inversa della disgiunzione riporta w a zero per tutte le assegnazioni.
inv @ disgiunzione a[2], a[1], w;
// Le tre H portano la componente uniforme nella direzione di 000.
h a;
// Le tre X scambiano ciascuna stringa con il suo complemento.
x a;
// La Z con due controlli cambia il segno della sola ampiezza di 111.
ctrl(2) @ z a[2], a[1], a[0];
// Le tre X riportano la componente di segno invertito in 000.
x a;
// Le tre H completano il diffusore a meno del segno globale di 6.1.
h a;
// La misura dà una delle tre assegnazioni cercate con probabilità complessiva 27/32.
c = measure a;
```
```uscita
000 1/32
001 1/32
010 9/32
011 1/32
100 9/32
101 1/32
110 9/32
111 1/32
```

Nella tabella ciascuna soluzione ha probabilità 9/32 e ciascuna delle altre cinque assegnazioni ha probabilità 1/32. La somma delle probabilità delle tre soluzioni dà 27/32, in accordo con la (3).

Per esaminare l’effetto del ripristino si ometta la sola istruzione `inv @ disgiunzione a[2], a[1], w;`. Prima della riflessione, w vale zero per 000 e 001 e uno per le altre sei assegnazioni. Poiché i due valori di w corrispondono a stati ortogonali, i contributi dei due gruppi alla stessa uscita si sommano in probabilità, senza interferire. Ciascuna delle tre soluzioni si ottiene ora con probabilità 5/32 e la probabilità complessiva scende a 15/32.

Anche con il ripristino di w, una seconda iterazione ridurrebbe la probabilità di successo. L’angolo iniziale $\theta$ è di circa 37,8°, per cui il vettore si trova a 113,3° dopo la prima iterazione e raggiunge 188,8° dopo la seconda. A quest’angolo, distante appena 8,8° dal semiasse orizzontale negativo, corrisponde una probabilità di successo di 3/128.

## Scelta dell’angolo iniziale per l’amplificazione esatta {#esatta}

Quando la probabilità iniziale $p$ è nota e positiva, si può ridurla in modo che un multiplo dispari dell’angolo iniziale sia esattamente 90°. Nell’esempio della formula booleana basta ridurre l’angolo da circa 37,8° a 30°.

A questo scopo si prepari un qubit indipendente che dia uno con probabilità 2/3 e si richieda che l’oracolo inverta il segno soltanto se l’assegnazione soddisfa la formula e il nuovo qubit vale uno. Per indipendenza, la probabilità dell’evento congiunto è il prodotto di 3/8 per 2/3, ossia 1/4. Se anche la riflessione si riferisce allo stato congiunto del registro e del nuovo qubit, una sola iterazione porta l’angolo da 30° a 90° e rende certo il successo.

Un’altra costruzione conserva la preparazione originaria e modifica le fasi delle due riflessioni nell’ultima iterazione.

Nel 1997 Gilles Brassard e Peter Høyer utilizzarono una forma di amplificazione esatta per il problema di Simon. Il teorema 4 del lavoro pubblicato nel 2002 da Brassard, Høyer, Michele Mosca e Alain Tapp espone la costruzione generale per una probabilità iniziale nota.

## Stima della probabilità dalle fasi dell’operatore di iterazione {#stima}

Per stimare la probabilità iniziale di successo si può risalire all’angolo di rotazione dalle fasi dell’operatore che realizza una singola iterazione. Nel piano della (1) la rotazione ha angolo $2\theta$ e l’operatore ha autovalori $e^{\pm 2 i \theta}$. Dalle due fasi, uguali in valore assoluto e opposte in segno, si ricava lo stesso angolo $\theta$ compreso fra zero e un quarto di giro e quindi la stessa probabilità $p = \sin^2\theta$.

Per applicare la stima della fase della lezione 5.1 si esegue l’iterazione sotto il controllo di altri qubit. Se si usa il diffusore della lezione 6.1, il fattore −1 compare soltanto nella componente in cui il controllo attiva l’operazione. La fase globale del circuito senza controllo diventa così una fase relativa fra le due componenti e va inclusa nel calcolo delle fasi.

Per una probabilità iniziale fissata strettamente fra zero e uno e per un numero $T$ di applicazioni dell’iterazione sufficientemente grande, il termine principale della maggiorazione dell’errore assoluto nella stima di $p$ è proporzionale a

$$\frac{\sqrt{p\,(1-p)}}{T},$$

mentre su $T$ prove indipendenti la frequenza dei successi ha deviazione standard $\sqrt{p(1-p)/T}$. Il teorema 12 del lavoro del 2002 garantisce con probabilità almeno pari all’81% una maggiorazione che comprende anche un termine inversamente proporzionale al quadrato del numero di applicazioni. Quando la probabilità iniziale è prossima a zero o a uno, il numeratore della (4) è piccolo e il secondo termine può incidere sensibilmente sulla stima dell’errore.

Con una preparazione uniforme la probabilità di successo coincide con la frazione $M/N$ delle soluzioni nell’insieme. Nel **conteggio quantistico** si stima quindi il numero di soluzioni moltiplicando la probabilità stimata per la cardinalità dell’insieme.

## Prove indipendenti e profondità del circuito di amplificazione {#classico}

Un procedimento che riesce con probabilità $p$ e il cui esito sia verificabile richiede in media $1/p$ esecuzioni indipendenti per ottenere il primo successo. Se la probabilità è piccola e la preparazione è reversibile, con l’amplificazione il numero di applicazioni del circuito e del suo inverso è dell’ordine di $1/\sqrt{p}$. Il confronto dei tempi dipende anche dalla possibilità di eseguire le prove indipendenti in parallelo su più macchine. In un singolo circuito di amplificazione, infatti, ogni iterazione richiede lo stato prodotto dalla precedente.

Per una formula di n variabili che ammette una sola soluzione, la probabilità di trovarla con un’estrazione uniforme è $2^{-n}$. Un metodo Monte Carlo che sfrutti la struttura delle clausole può assegnare alla soluzione una probabilità maggiore già prima dell’amplificazione. Nel confronto dei costi occorre allora includere, per ciascuna iterazione, la preparazione reversibile dello stato, la trasformazione inversa e la verifica della formula.

## Esercizio: Oracolo di fase per una condizione sui due bit esterni {#altra_formula}

Si individuino le due assegnazioni che soddisfano $x_2 \wedge \neg x_0$ e si inserisca il relativo oracolo di fase fra la preparazione e il diffusore, lasciando invariate le altre istruzioni. Partendo da $p = 1/4$, si verifichi che dopo una sola iterazione ciascuna delle due assegnazioni abbia probabilità 1/2.

```inizio
qubit[3] a;
bit[3] c;
h a;
// Si inserisca qui l’oracolo per la formula assegnata.

// Il diffusore agisce sulle tre variabili.
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[3] a;
bit[3] c;
h a;
// Le due X su a[0] fanno agire la CZ quando x2 vale uno e x0 vale zero.
x a[0];
cz a[2], a[0];
x a[0];
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```sbagliata
qubit[3] a;
bit[3] c;
h a;
cz a[2], a[0];
h a;
x a;
ctrl(2) @ z a[2], a[1], a[0];
x a;
h a;
c = measure a;
```
```regola dopo=3
A parità di preparazione, diffusore e misura, l’oracolo deve invertire il segno delle ampiezze di 100 e 110 e conservare quello delle altre sei.
```
```suggerimento
Le due soluzioni differiscono soltanto nella cifra centrale, per cui la CZ può agire sui due qubit esterni. Si stabilisca quale dei due debba essere invertito prima della CZ e ripristinato subito dopo.
```
