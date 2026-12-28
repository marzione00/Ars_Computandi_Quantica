---
titolo: La complessità del calcolo
obiettivo: Confrontare il costo della ricerca di una soluzione con quello della sua verifica e definire le classi P e NP.
simbolo: crescita
fonti: J. Hartmanis, R. E. Stearns, On the Computational Complexity of Algorithms, 1965 | J. Edmonds, Paths, Trees, and Flowers, 1965 | S. A. Cook, The Complexity of Theorem-Proving Procedures, 1971 | R. M. Karp, Reducibility Among Combinatorial Problems, 1972 | J. Gill, Computational Complexity of Probabilistic Turing Machines, 1977
---
In una lettera del 1956 a John von Neumann, Kurt Gödel pose il problema del tempo necessario a stabilire se una formula ammetta una dimostrazione entro un limite assegnato di lunghezza. L’interesse della domanda risiedeva nella dipendenza del tempo di calcolo da quel limite, poiché una crescita sufficientemente lenta avrebbe permesso di affidare a una macchina una parte del lavoro del matematico. La lettera rimase sconosciuta per decenni e la teoria della complessità computazionale si sviluppò per via indipendente negli anni Sessanta.

## Il tempo di esecuzione e la dimensione dell’ingresso {#tempo}

Nel 1965 Juris Hartmanis e Richard Stearns proposero di classificare i problemi in base al numero $T(n)$ dei passi che una macchina di Turing compie, nel caso peggiore, su ingressi di lunghezza $n$, e dimostrarono che un tempo sufficientemente maggiore permette di risolvere un numero maggiore di problemi. Poiché il valore esatto di $T(n)$ dipende dal modello di macchina, interessa il suo andamento, che si esprime trascurando i fattori costanti: si scrive $T(n) = O(g(n))$ quando esistono due costanti $c$ e $n_0$ tali che

$$T(n) \leq c\,g(n) \quad \text{per ogni}\; n \geq n_0.$$

Alan Cobham e Jack Edmonds indicarono la soglia che si sarebbe imposta: un problema è considerato trattabile quando ammette un algoritmo di costo polinomiale, $O(n^k)$ per qualche $k$ fisso. Un polinomio di grado elevato è proibitivo quanto un esponenziale, e il criterio è perciò in parte convenzionale, ma lo giustificano due proprietà della classe **P** che ne risulta: l’indipendenza dal modello di macchina e la stabilità rispetto alla composizione degli algoritmi.

```figura nome=crescita
Le tre curve, tracciate nella stessa scala, mostrano come al crescere della dimensione dell’ingresso il costo esponenziale superi progressivamente gli altri due.
```

## Ricerca e verifica delle soluzioni {#np}

Per molti problemi di grande interesse si conoscono soltanto algoritmi di costo esponenziale, benché una soluzione, una volta proposta, si possa controllare rapidamente. La **soddisfacibilità** ne è il modello: data una formula booleana, stabilire se esista un’assegnazione delle variabili che la renda vera. Le assegnazioni sono $2^n$, ma il controllo di una sola richiede la semplice valutazione della formula. La classe **NP** raccoglie i problemi di decisione che possiedono questa proprietà: un linguaggio $L$ vi appartiene se esiste un algoritmo polinomiale $V$ tale che

$$x \in L \quad \Leftrightarrow \quad \text{esiste}\; w,\; |w| \leq |x|^k,\; \text{per cui}\; V(x, w) = 1,$$

dove la stringa $w$, detta certificato, ha lunghezza polinomiale. Ogni problema di P appartiene a NP, perché il verificatore può ignorare il certificato; se valga anche l’inclusione opposta è la questione **P = NP**, tuttora aperta.

Nel 1971 Stephen Cook dimostrò che la soddisfacibilità è rappresentativa dell’intera classe: ogni problema di NP si può trasformare in tempo polinomiale in un problema di soddisfacibilità, sicché un algoritmo efficiente per questo solo problema ne fornirebbe uno per tutti gli altri. Problemi con tale proprietà si dicono **NP-completi**. Leonid Levin giunse a un risultato analogo in Unione Sovietica, e nel 1972 Richard Karp mostrò che sono NP-completi ventuno problemi classici della combinatoria e dell’ottimizzazione, studiati fino ad allora separatamente e risultati equivalenti, a meno di una trasformazione polinomiale.

```figura nome=classi
Poiché EXP contiene problemi che non appartengono a P, almeno una delle tre inclusioni fra P, NP, PSPACE ed EXP è propria, anche se non si è ancora stabilito quale.
```

La posizione del calcolo quantistico rispetto a queste classi è conosciuta soltanto in parte. La fattorizzazione degli interi, che l’algoritmo di Shor esegue in tempo polinomiale, appartiene a NP, ma vi sono buone ragioni per ritenere che non sia NP-completa; per i problemi NP-completi non si conosce alcun algoritmo quantistico efficiente, e l’algoritmo di Grover offre un miglioramento soltanto quadratico rispetto all’esame di tutti i certificati.

## Algoritmi probabilistici {#caso}

Negli anni Settanta si scoprì che un algoritmo può trarre vantaggio da scelte casuali. Robert Solovay e Volker Strassen, e indipendentemente Michael Rabin, trovarono procedimenti che stabiliscono se un numero sia primo con una probabilità di errore piccola a piacere, in un’epoca in cui nessun algoritmo deterministico polinomiale era noto; uno fu trovato soltanto nel 2002. John Gill diede alla nozione una forma generale, definendo la classe BPP dei problemi risolubili in tempo polinomiale con probabilità di errore non superiore a 1/3.

La soglia può essere ridotta mediante **amplificazione**: si ripete il calcolo un numero dispari $m$ di volte e si adotta la risposta più frequente. Se ogni esecuzione sbaglia con probabilità al più 1/3, la probabilità che sbagli la maggioranza è limitata da

$$P_{\text{errore}} \leq \left(\frac{8}{9}\right)^{m/2},$$

e diminuisce esponenzialmente con $m$. Il programma seguente realizza un passo di un procedimento probabilistico: sceglie a caso i valori di tre variabili e verifica la formula $(x_2 \vee x_1) \wedge \neg x_0$. La porta H seguita da una misura fornisce il lancio di una moneta, e il resto del circuito è classico.

```esempio vista=results
// Estrae un’assegnazione casuale e verifica la formula (x2 OR x1) AND NOT x0.

// Il registro contiene le tre variabili della formula.
qubit[3] a;
// Il qubit riceve il valore della disgiunzione x2 OR x1.
qubit w;
// Il qubit riceve il valore della formula.
qubit v;
// Il bit conserva il risultato della verifica.
bit c;
// Estrae a sorte il valore di ciascuna variabile.
h a;
// Nega x2 e x1, secondo la legge di De Morgan.
x a[{2, 1}];
// Calcola l’AND delle negazioni.
ccx a[2], a[1], w;
// Ne nega il risultato e ottiene la disgiunzione.
x w;
// Ripristina x2 e x1.
x a[{2, 1}];
// Nega x0 per la verifica della seconda parte.
x a[0];
// Calcola il valore della formula.
ccx w, a[0], v;
// Ripristina x0.
x a[0];
// Legge 1 quando l’assegnazione soddisfa la formula.
c = measure v;
```
```uscita
0 5/8
1 3/8
```

Tre assegnazioni su otto soddisfano la formula, e un’estrazione casuale ne trova una con probabilità 3/8. Quando le assegnazioni favorevoli sono rare il metodo diventa inefficace, e la frazione $M/N$ delle soluzioni determina il numero di tentativi, in media $N/M$. L’algoritmo di Grover, nel modulo 6, partirà dallo stesso circuito di verifica e ridurrà tale numero a un multiplo di $\sqrt{N/M}$.

## Esercizio: Una formula con una sola soluzione {#formula}

Si modifichi la verifica in modo che `c` valga 1 soltanto per l’assegnazione $x_2 = 1$, $x_1 = 1$, $x_0 = 0$. La probabilità di trovarla per caso deve risultare 1/8.

```inizio
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
// Si calcoli in w la congiunzione di x2 e x1, e in v il valore della formula.

c = measure v;
```
```soluzione confronta=uscita
qubit[3] a;
qubit w;
qubit v;
bit c;
h a;
// La congiunzione delle prime due variabili.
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
La formula richiesta è $x_2 \wedge x_1 \wedge \neg x_0$, e si calcola con due porte di Toffoli.
```
