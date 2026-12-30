---
titolo: Frazioni continue
obiettivo: Ricostruire il periodo da una lettura approssimata.
simbolo: quoziente
fonti: Euclide, Elementi, libro VII | G. H. Hardy, E. M. Wright, An Introduction to the Theory of Numbers, 1938 | P. W. Shor, Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, 1997 | Mermin, §3.7, app. K
---
Nella lezione precedente il periodo divideva esattamente il numero $Q$ degli esponenti, e la lettura era un multiplo intero di $Q/r$. Tale coincidenza è eccezionale, perché $Q$ è una potenza di due e $r$ è un intero ignoto, in generale privo di questa forma. Gli esiti si addensano allora attorno ai valori $kQ/r$, che non sono interi, e il periodo deve essere ricavato da un’approssimazione. Il problema di trovare una frazione semplice vicina a un numero assegnato fu risolto dalla matematica greca, con un procedimento che si legge negli *Elementi* di Euclide, e la sua teoria moderna risale a Eulero e a Lagrange.

## Una lettura approssimata {#approssimata}

Si consideri la funzione $f(x) = 2^x \bmod 7$, i cui valori 1, 2, 4 si ripetono con periodo 3. Con un registro di quattro qubit si ha $Q = 16$, e $Q/r = 16/3$ non è intero. La somma (3) della lezione precedente non si annulla più per tutti gli altri valori di $y$, e l’ampiezza rimane grande soltanto quando i suoi addendi hanno fasi vicine, il che avviene se $r y$ è prossimo a un multiplo di $Q$. Più precisamente, per ogni $k$ esiste un intero $y$ tale che

$$\left| \frac{y}{Q} - \frac{k}{r} \right| \leq \frac{1}{2Q},$$

e la probabilità complessiva di leggere uno di questi $r$ valori è almeno $4/\pi^2$, a meno di correzioni trascurabili quando $Q$ è molto più grande di $r$.

```esempio vista=results
// Cerca il periodo di 2^x modulo 7, che non divide 16.

// Il registro contiene l’esponente, da 0 a 15.
qubit[4] a;
// Il registro contiene il resto, da 1 a 6.
qubit[3] b;
// Quattro bit conservano la lettura.
bit[4] c;
// Definisce la moltiplicazione per 2 modulo 7, uno scorrimento ciclico delle tre cifre.
gate per2 a, b, d {
  // Porta la seconda cifra al primo posto.
  swap a, b;
  // Porta la terza cifra al secondo posto e la prima all’ultimo.
  swap b, d;
}
// Definisce la moltiplicazione per 4 modulo 7, lo scorrimento nel verso opposto.
gate per4 a, b, d {
  // Porta la seconda cifra all’ultimo posto.
  swap b, d;
  // Completa lo scorrimento.
  swap a, b;
}
// Definisce la trasformata su quattro qubit, con a come cifra più significativa.
gate qft4 a, b, d, e {
  // Elabora la prima cifra.
  h a;
  // Aggiunge il contributo della seconda cifra.
  cp(pi/2) b, a;
  // Aggiunge il contributo della terza cifra.
  cp(pi/4) d, a;
  // Aggiunge il contributo della quarta cifra.
  cp(pi/8) e, a;
  // Elabora la seconda cifra.
  h b;
  // Aggiunge il contributo della terza cifra.
  cp(pi/2) d, b;
  // Aggiunge il contributo della quarta cifra.
  cp(pi/4) e, b;
  // Elabora la terza cifra.
  h d;
  // Aggiunge il contributo della quarta cifra.
  cp(pi/2) e, d;
  // Elabora la quarta cifra.
  h e;
  // Scambia la prima e l’ultima cifra.
  swap a, e;
  // Scambia le due cifre centrali.
  swap b, d;
}
// Prepara la sovrapposizione dei sedici esponenti.
h a;
// Assegna al secondo registro il valore iniziale 1.
x b[0];
// Moltiplica per 2 se la cifra x0 vale 1.
ctrl @ per2 a[0], b[2], b[1], b[0];
// Moltiplica per 4 se la cifra x1 vale 1.
ctrl @ per4 a[1], b[2], b[1], b[0];
// Moltiplica per 2, il resto di 2^4 modulo 7, se la cifra x2 vale 1.
ctrl @ per2 a[2], b[2], b[1], b[0];
// Moltiplica per 4, il resto di 2^8 modulo 7, se la cifra x3 vale 1.
ctrl @ per4 a[3], b[2], b[1], b[0];
// Applica la trasformata inversa al registro degli esponenti.
inv @ qft4 a[3], a[2], a[1], a[0];
// Legge un numero vicino a un multiplo di 16/3.
c = measure a;
```
```uscita
0000 0.335938
0001 0.002817
0010 0.003629
0011 0.005973
0100 0.015625
0101 0.229513
0110 0.058871
0111 0.011698
1000 0.007813
1001 0.011698
1010 0.058871
1011 0.229513
1100 0.015625
1101 0.005973
1110 0.003629
1111 0.002817
```

I tre massimi corrispondono a 0, 5 e 11, gli interi più vicini a 0, 5,33 e 10,67.

## Sviluppo in frazione continua mediante l’algoritmo di Euclide {#euclide}

Il primo termine dello sviluppo di 11/16 in **frazione continua** è la parte intera del rapporto, ossia zero. Per trovare il termine successivo si prende il reciproco della parte frazionaria e se ne separa di nuovo la parte intera. Poiché 16/11 vale uno più 5/11 e il reciproco di 5/11 vale due più 1/5, si ottiene

$$\frac{11}{16} = \frac{1}{1 + \frac{5}{11}} = \frac{1}{1 + \frac{1}{2 + \frac{1}{5}}}.$$

I termini che seguono lo zero iniziale sono i quozienti dell’algoritmo di Euclide per il massimo comune divisore di 16 e 11. La divisione di 16 per 11 dà quoziente 1 e resto 5. Dividendo poi 11 per 5 si ottengono quoziente 2 e resto 1, per cui l’ultima divisione, di 5 per 1, è esatta e dà il quoziente 5.

Troncando lo sviluppo dopo ciascun termine, a partire dallo zero iniziale, si ottengono i **convergenti** 0/1, 1/1, 2/3 e 11/16. Per esempio, se ci si ferma al quoziente 2, il denominatore della frazione esterna vale uno più un mezzo e il suo reciproco è 2/3.

```figura nome=quoziente
Il quoziente di ogni divisione indica quanti quadrati si possono ritagliare lungo il lato maggiore del rettangolo usando come unità il lato minore. Dal rettangolo di lati 16 e 11 si ritaglia un quadrato di lato 11. Nel rettangolo che rimane, di lati 11 e 5, entrano due quadrati di lato 5 e la striscia residua contiene cinque quadrati di lato 1.
```

A partire da 0/1 e 1/1 si può ricavare ciascun convergente dai due precedenti. Indicando con $p_j/q_j$ il convergente di indice j e con $c_j$ il termine corrispondente dello sviluppo, si ottengono per il numeratore e il denominatore le relazioni di ricorrenza

$$p_j = c_j\, p_{j-1} + p_{j-2}, \quad q_j = c_j\, q_{j-1} + q_{j-2}.$$

## Il teorema di approssimazione razionale {#teorema}

Un teorema classico afferma che, se una frazione $k/r$ ai minimi termini dista da un numero $\phi$ meno di $1/(2r^2)$, essa è uno dei convergenti di $\phi$. Per applicarlo alla lettura $\phi = y/Q$ si confronti l’errore garantito dalla (1) con quello ammesso:

$$\frac{1}{2Q} \leq \frac{1}{2N^2} < \frac{1}{2r^2} \quad \text{se}\; Q \geq N^2.$$

La seconda disuguaglianza vale perché il periodo è minore di $N$. Il registro degli esponenti deve avere quindi un numero di qubit almeno doppio di quello delle cifre binarie di $N$, e con questa scelta il periodo compare fra i denominatori dei convergenti. Il calcolo è classico e molto rapido, poiché l’algoritmo di Euclide richiede un numero di divisioni proporzionale al numero delle cifre.

Nell’esempio la lettura 11 dà i convergenti 1/1, 2/3 e 11/16. L’ultimo ha un denominatore maggiore di 7, e va scartato; il denominatore 3 supera la verifica, perché $2^3 = 8$ dà resto 1 nella divisione per 7. La lettura 5 conduce allo stesso risultato, con i convergenti 1/3 e 5/16. Anche 6 e 10, meno probabili, rispettano la condizione del teorema, essendo $|6/16 - 1/3| \approx 0{,}042 < 1/18$, e la probabilità che una sola esecuzione riveli il periodo è complessivamente 0,577. Il registro dell’esempio ha soltanto 16 valori, meno dei 49 richiesti dalla (4): la condizione è sufficiente, e in casi particolari il metodo riesce anche con un registro più corto.

## La ricostruzione razionale nel calcolo classico {#classico}

La ricostruzione di un numero razionale a partire da un’approssimazione è uno strumento ordinario dell’informatica teorica, e si incontra ogni volta che un risultato esatto deve essere ricavato da un calcolo in virgola mobile. La crittografia ne offre un’applicazione significativa: nel 1990 Michael Wiener dimostrò che, se l’esponente segreto di RSA è troppo piccolo, esso si legge fra i convergenti della frazione $e/N$, formata da soli dati pubblici. Il medesimo strumento che completa l’attacco quantistico era dunque servito a un attacco classico, contro chiavi scelte in modo improprio.

La generalizzazione a più dimensioni, che consiste nell’approssimare contemporaneamente più numeri con frazioni di uguale denominatore, conduce alla ricerca di vettori corti in un reticolo. Essa è facile quando la dimensione è fissata, diventa difficile quando cresce, e sarà l’argomento del modulo 8.

## Esercizio: Un’altra base modulo 7 {#base_4_mod_7}

Le potenze di 4 modulo 7 sono 4, 2, 1. Si completi il circuito affinché calcoli $4^x \bmod 7$, indicando per ciascuna cifra dell’esponente la moltiplicazione corretta.

```inizio
qubit[4] a;
qubit[3] b;
bit[7] c;
gate per2 a, b, d {
  swap a, b;
  swap b, d;
}
gate per4 a, b, d {
  swap b, d;
  swap a, b;
}
h a;
x b[0];
// Le quattro moltiplicazioni controllate.

c[3:6] = measure a;
c[0:2] = measure b;
```
```soluzione confronta=uscita
qubit[4] a;
qubit[3] b;
bit[7] c;
gate per2 a, b, d {
  swap a, b;
  swap b, d;
}
gate per4 a, b, d {
  swap b, d;
  swap a, b;
}
h a;
x b[0];
// I quadrati successivi di 4 danno i resti 4, 2, 4, 2.
ctrl @ per4 a[0], b[2], b[1], b[0];
ctrl @ per2 a[1], b[2], b[1], b[0];
ctrl @ per4 a[2], b[2], b[1], b[0];
ctrl @ per2 a[3], b[2], b[1], b[0];
c[3:6] = measure a;
c[0:2] = measure b;
```
```sbagliata
qubit[4] a;
qubit[3] b;
bit[7] c;
gate per2 a, b, d {
  swap a, b;
  swap b, d;
}
gate per4 a, b, d {
  swap b, d;
  swap a, b;
}
h a;
x b[0];
ctrl @ per2 a[0], b[2], b[1], b[0];
ctrl @ per4 a[1], b[2], b[1], b[0];
ctrl @ per2 a[2], b[2], b[1], b[0];
ctrl @ per4 a[3], b[2], b[1], b[0];
c[3:6] = measure a;
c[0:2] = measure b;
```
```suggerimento
La cifra $x_k$ comporta un fattore $4^{2^k}$, il cui resto si ottiene elevando al quadrato quello precedente.
```
