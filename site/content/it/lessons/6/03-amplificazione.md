---
titolo: L’amplificazione di ampiezza
obiettivo: Costruire la riflessione rispetto allo stato preparato da un circuito unitario e distinguere l’amplificazione della probabilità di successo dalla sua stima.
simbolo: crescita
fonti: G. Brassard, P. Høyer, An Exact Quantum Polynomial-Time Algorithm for Simon’s Problem, 1997 | G. Brassard, P. Høyer, M. Mosca, A. Tapp, Quantum Amplitude Amplification and Estimation, 2002 | S. A. Cook, The Complexity of Theorem-Proving Procedures, 1971 | Mermin, §4.4
---
Nella lezione 0.4 un circuito verifica una formula booleana su otto assegnazioni equiprobabili. La misura del qubit che contiene il valore della formula dà uno con probabilità 3/8, senza indicare quale assegnazione abbia reso vera la formula. Se si conserva la sovrapposizione delle otto assegnazioni, si può usare l’esito della verifica per modificare le loro ampiezze prima di misurare il registro.

La stessa idea si applica quando la preparazione favorisce già alcune assegnazioni. In tal caso la costruzione geometrica di 6.2 si estende sostituendo alla riflessione rispetto allo stato uniforme quella rispetto allo stato effettivamente preparato. Il procedimento prende il nome di **amplificazione di ampiezza**.

## Riflessione rispetto allo stato preparato dal circuito {#generale}

Sia $W$ un circuito unitario che porta il registro dallo stato $\ket{0 \ldots 0}$ allo stato $\ket{\psi}$. Si indichi con $p$ la probabilità di ottenere una soluzione misurando $\ket{\psi}$ nella base di calcolo. Se tale probabilità è compresa strettamente fra zero e uno, si possono raccogliere i termini dello sviluppo in due somme ortogonali, una per gli esiti che non soddisfano la condizione e una per quelli che la soddisfano. Normalizzando separatamente le due somme si ottengono i vettori A e B della decomposizione

$$\ket{\psi} = \sqrt{1 - p}\,\ket{A} + \sqrt{p}\,\ket{B},$$

in cui $\sin\theta = \sqrt{p}$, come nella (1) di 6.2. L’oracolo cambia il segno delle ampiezze delle soluzioni e realizza quindi, nel piano dei due vettori, la riflessione rispetto alla retta generata da $\ket{A}$. Per riflettere rispetto a $\ket{\psi}$ si applica anzitutto l’inverso di $W$, che trasforma $\ket{\psi}$ in $\ket{0 \ldots 0}$. In questa base si lascia invariata la componente lungo lo stato di tutti zeri, indicato nella (2) con un solo zero, e si inverte il segno della componente ortogonale. Riapplicando $W$ si ottiene

$$2\ket{\psi}\bra{\psi} - I = W\left(2\ket{0}\bra{0} - I\right)W^{-1}.$$

Se $W$ applica una porta H a ciascun qubit, la (2) coincide con il diffusore di Grover, ossia con la riflessione rispetto allo stato uniforme. Con una preparazione diversa cambia l’angolo iniziale, mentre la dipendenza dal numero delle iterazioni conserva la forma ricavata in 6.2. Dopo $k$ iterazioni la probabilità di successo vale $\sin^2((2k+1)\theta)$ e, se quella iniziale è piccola, il primo massimo si raggiunge dopo circa $\pi/(4\sqrt{p})$ iterazioni.

## Verifica di una formula booleana e ripristino del qubit ausiliario {#formula}

Affinché la formula di 0.4, $(x_2 \vee x_1) \wedge \neg x_0$, sia vera, l’ultima cifra deve valere zero e almeno una delle prime due deve valere uno. Fra le otto assegnazioni equiprobabili soltanto 010, 100 e 110 soddisfano la condizione, per cui $p = 3/8$. Poiché una sola iterazione porta l’angolo da $\theta$ a $3\theta$, applicando l’identità $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ e raccogliendo il seno dell’angolo iniziale si ricava

$$P_1 = p\,(3 - 4p)^2 = \frac{3}{8} \cdot \left(\frac{3}{2}\right)^2 = \frac{27}{32} \approx 0{,}844.$$

Per costruire l’oracolo si registra temporaneamente nel qubit ausiliario w il valore della disgiunzione delle prime due variabili. Una volta invertita l’ultima cifra, la porta CZ cambia il segno dell’ampiezza quando sia w sia la cifra appena invertita valgono uno.

Perché tutte le assegnazioni possano interferire quando il diffusore agisce sul registro, il qubit ausiliario deve trovarsi nello stesso stato per tutte. Si ripristina quindi l’ultima cifra e si applica l’inversa della disgiunzione reversibile di 3.2. L’ausiliario torna a zero, mentre i segni introdotti dalla CZ rimangono associati alle tre assegnazioni cercate.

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

Nella tabella ciascuna delle tre soluzioni ha probabilità 9/32, mentre a ciascuna delle altre cinque assegnazioni corrisponde una probabilità di 1/32. Se si omette la sola istruzione che riporta w a zero, le assegnazioni con valori diversi della disgiunzione restano associate a stati ortogonali dell’ausiliario. Fra i due gruppi viene così a mancare l’interferenza e la probabilità complessiva di successo scende a 15/32.

Nel circuito completo la prima iterazione porta già il vettore oltre l’asse verticale. Poiché $\theta$ vale circa 37,8°, dopo due iterazioni l’angolo sarebbe di circa 188,8°, vicino alla direzione orizzontale, e la probabilità di successo scenderebbe a 3/128.

## Amplificazione esatta per una probabilità iniziale nota {#esatta}

Nell’esempio precedente l’angolo supera i 90° già al termine della prima iterazione. Se la probabilità iniziale $p$ è nota e positiva, si può scegliere un angolo iniziale minore, tale che un suo multiplo dispari valga 90°.

Nel caso della (3), per esempio, si prepari un qubit indipendente che dia uno con probabilità 2/3. Se l’oracolo richiede sia che l’assegnazione soddisfi la formula sia che il nuovo qubit valga uno, la probabilità iniziale si riduce da 3/8 a 1/4. Con il nuovo angolo di 30° basta una sola iterazione, purché anche la riflessione si riferisca allo stato congiunto. In alternativa, si può mantenere la preparazione iniziale e modificare le fasi delle due operazioni nell’ultima iterazione.

Nel 1997 Gilles Brassard e Peter Høyer impiegarono una forma di amplificazione esatta per il problema di Simon. La costruzione generale per una probabilità nota è esposta nel teorema 4 del lavoro di Brassard, Høyer, Michele Mosca e Alain Tapp pubblicato nel 2002.

## Stima della probabilità di successo e conteggio delle soluzioni {#stima}

Se interessa la frequenza delle soluzioni fra le assegnazioni, si può ricavare l’angolo iniziale dalle fasi dell’operatore di iterazione. Nel piano della (1) questo operatore è una rotazione di $2\theta$ e ha autovalori $e^{\pm 2 i \theta}$. Le due fasi hanno segno opposto, ma a entrambe corrisponde lo stesso valore di $\theta$ nell’intervallo fra zero e un quarto di giro e quindi la stessa probabilità $p = \sin^2\theta$.

La stima della fase di 5.1 richiede qui di applicare l’iterazione sotto il controllo di altri qubit. In questa circostanza il segno globale del diffusore di 6.1 diventa una fase relativa fra i due valori del controllo e occorre tenerne conto.

Per una probabilità fissata fra zero e uno, con un numero $T$ di applicazioni dell’iterazione sufficientemente grande, il termine principale del limite sull’errore assoluto nella stima di $p$ è proporzionale a

$$\frac{\sqrt{p\,(1-p)}}{T},$$

mentre la deviazione standard della frequenza su $T$ prove indipendenti è $\sqrt{p(1-p)/T}$. Il limite completo del teorema 12 del lavoro del 2002 comprende anche un termine inversamente proporzionale al quadrato del numero di applicazioni e vale con probabilità almeno pari all’81%. Quest’ultimo termine può incidere sensibilmente quando la probabilità è molto vicina a zero o a uno.

Se la preparazione è uniforme, la probabilità di successo vale $M/N$. Il **conteggio quantistico** consiste nel moltiplicare la stima di questa probabilità per il numero degli elementi, così da stimare quante soluzioni vi siano nell’insieme.

## Costo delle prove indipendenti e profondità del circuito {#classico}

Quando si può verificare il risultato di ogni prova, un procedimento che riesce con probabilità $p$ richiede in media $1/p$ esecuzioni indipendenti per ottenere il primo successo. Se la probabilità è piccola e la preparazione è reversibile, l’amplificazione richiede un numero di applicazioni del circuito e del suo inverso dell’ordine di $1/\sqrt{p}$. Le prove indipendenti si possono distribuire fra più macchine, mentre in un singolo circuito di amplificazione ogni iterazione agisce sullo stato prodotto dalla precedente.

Nel caso di una formula di n variabili con un’unica assegnazione che la soddisfa, un’estrazione uniforme ha probabilità di successo $2^{-n}$. Un metodo Monte Carlo che tenga conto delle clausole può assegnare alla soluzione una probabilità maggiore. Per confrontare i tempi di esecuzione occorre allora stabilire quanto costi preparare in modo reversibile questa distribuzione, eseguire il circuito inverso e verificare la formula a ogni iterazione.

## Esercizio: Oracolo per una formula indipendente dalla cifra centrale {#altra_formula}

Si completi il circuito con l’oracolo di fase per $x_2 \wedge \neg x_0$, lasciando invariate la preparazione, il diffusore e la misura. Si individuino le due assegnazioni che soddisfano la formula e si verifichi che, partendo da $p = 1/4$, dopo una sola iterazione ciascuna delle due si ottenga con probabilità 1/2.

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
Si conservino la preparazione, il diffusore e la misura. L’oracolo deve cambiare il segno delle sole ampiezze di 100 e 110.
```
```suggerimento
Poiché la variabile centrale è libera, si può applicare la CZ ai soli qubit esterni. Si consideri quale dei due debba essere invertito prima della porta e ripristinato dopo.
```
