---
titolo: Autovalori e teorema spettrale
obiettivo: Dimostrare il teorema spettrale per le matrici hermitiane e ricavare i modi normali di un sistema di oscillatori accoppiati.
simbolo: matrice
fonti: A.-L. Cauchy, Sur l’équation à l’aide de laquelle on détermine les inégalités séculaires des mouvements des planètes, 1829 | C. G. J. Jacobi, Über ein leichtes Verfahren die in der Theorie der Säcularstörungen vorkommenden Gleichungen numerisch aufzulösen, 1846 | C. Hermite, Remarque sur un théorème de M. Cauchy, 1855 | D. Hilbert, Grundzüge einer allgemeinen Theorie der linearen Integralgleichungen, 1904 | J. von Neumann, Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren, 1930 | J. G. F. Francis, The QR Transformation, 1961 | T. Hawkins, Cauchy and the Spectral Theory of Matrices, 1975 | G. H. Golub, H. A. van der Vorst, Eigenvalue Computation in the 20th Century, 2000 | G. Golub, F. Uhlig, The QR Algorithm: 50 Years Later, 2009 | Lay, §§5.1–5.3, 5.8, 7.1 | Zee, pp. 20–27, §III.2
---
Nello studio delle perturbazioni che i pianeti esercitano sulle rispettive orbite, gli astronomi del Settecento cercavano coordinate nelle quali fosse possibile risolvere separatamente le equazioni linearizzate del moto. Il calcolo delle frequenze di oscillazione conduceva a un’equazione algebrica detta *secolare*, poiché le variazioni in esame diventavano apprezzabili nell’arco di secoli.

Nel 1829 Augustin-Louis Cauchy dimostrò che le radici dell’equazione secolare di una matrice reale simmetrica sono tutte reali. Charles Hermite estese nel 1855 il risultato alle matrici complesse che portano il suo nome. L’uso del termine tedesco *Eigenwert*, da cui l’italiano *autovalore*, risale ai lavori di David Hilbert sulle equazioni integrali del 1904. Fra il 1927 e il 1930 John von Neumann sviluppò la teoria spettrale degli operatori autoaggiunti, anche illimitati, che intervengono nella meccanica quantistica.

Il problema della scelta delle coordinate si può studiare su un filo teso al quale sono fissate tre masse. Le equazioni del moto si separano scegliendo come base tre particolari configurazioni delle masse. Il teorema spettrale che giustifica questa scelta nella meccanica classica vale anche per le matrici hermitiane che descrivono le osservabili di un registro finito di qubit. Nella lezione M.7 si ritroverà la stessa matrice approssimando con una griglia di tre punti interni l’intervallo in cui una particella è confinata fra due pareti.

## Modi normali di tre masse accoppiate {#perle}

Tre perline di uguale massa dividono in quattro tratti uguali un filo leggero teso fra due estremi fissi. Per spostamenti trasversali $u_1$, $u_2$ e $u_3$ piccoli rispetto alla lunghezza di un tratto, la componente trasversale della tensione in ciascun tratto è, in prima approssimazione, proporzionale alla differenza fra gli spostamenti dei suoi estremi. Sommando le due forze che agiscono su ciascuna perlina si ottiene

$$\frac{d^2 u_j}{dt^2} = \omega_0^2\,(u_{j-1} - 2u_j + u_{j+1}), \quad u_0 = u_4 = 0,$$

dove il quadrato di $\omega_0$ si ottiene dividendo la tensione del filo per la massa di una perlina e per la distanza fra due perline consecutive a riposo. Riunendo gli spostamenti in un vettore colonna si possono scrivere le tre equazioni nella forma

$$\frac{d^2 \mathbf{u}}{dt^2} = -\omega_0^2\, K \mathbf{u}, \quad K = \pmatrix{2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2}.$$

Per effetto dei termini fuori diagonale l’accelerazione di ciascuna perlina dipende dalla posizione delle vicine. Un moto in cui tutte oscillano con la stessa pulsazione si può cercare nella forma $\mathbf{u}(t) = \mathbf{v}\,\cos\omega t$ con $\mathbf{v}$ costante e diverso da zero. Sostituendo nella (2) si ottiene

$$K\mathbf{v} = \lambda \mathbf{v}, \quad \lambda = \frac{\omega^2}{\omega_0^2}.$$

Un vettore non nullo che soddisfa la prima uguaglianza è un **autovettore** di $K$ relativo all’**autovalore** $\lambda$. Se si assegnano alle perline gli spostamenti iniziali indicati dalle sue componenti e velocità iniziali nulle, si ottiene un *modo normale* di pulsazione data dalla seconda uguaglianza.

```figura nome=perle
La prima sequenza mostra il moto delle perline quando all’inizio si sposta soltanto la prima. Le tre sequenze successive mostrano separatamente i modi normali che, sovrapposti, riproducono quel moto. Nel primo modo le perline si muovono nello stesso verso, nel secondo quella centrale rimane ferma e nel terzo si muove in verso opposto alle altre due. Gli spostamenti trasversali calcolati dalla (1) sono rappresentati in scala amplificata.
```

## Equazione caratteristica e indipendenza degli autovettori {#caratteristica}

La (3) equivale al sistema omogeneo $(K - \lambda I)\mathbf{v} = 0$, che ammette soluzioni non nulle se e solo se la matrice dei coefficienti è singolare. Gli autovalori coincidono pertanto con le radici dell’**equazione caratteristica** $\det(K - \lambda I) = 0$, che per le tre perline si riduce a

$$(2 - \lambda)\left[(2 - \lambda)^2 - 2\right] = 0.$$

Per ciascuna delle tre radici $2 - \sqrt{2}$, $2$ e $2 + \sqrt{2}$ si risolve il sistema (3) e si divide una soluzione non nulla per la sua norma. Si ottengono così, nell’ordine, gli autovettori

$$\mathbf{v}_1 = \frac{1}{2}\pmatrix{1 \\ \sqrt{2} \\ 1}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\pmatrix{1 \\ 0 \\ -1}, \quad \mathbf{v}_3 = \frac{1}{2}\pmatrix{1 \\ -\sqrt{2} \\ 1}.$$

Le pulsazioni corrispondenti valgono circa 0,765, 1,414 e 1,848 volte $\omega_0$. Come verifica, la somma e il prodotto delle radici valgono rispettivamente 6 e 4, ossia la traccia e il determinante di $K$.

Il determinante di $A - \lambda I$ è un polinomio di grado $n$, dove $n$ è l’ordine della matrice. Per il teorema fondamentale dell’algebra il polinomio ammette almeno una radice complessa, quindi sul campo complesso esiste sempre un autovettore. Sul campo reale la conclusione può venir meno. Una rotazione del piano di angolo $\theta$ ha autovalori $e^{\pm i\theta}$ e conserva una retta per l’origine solo se l’angolo è un multiplo intero di mezzo giro.

Anche sul campo complesso gli autovettori possono generare un sottospazio proprio. Per esempio, la matrice

$$S = \pmatrix{1 & 1 \\ 0 & 1}$$

ha il solo autovalore 1, di molteplicità due. Poiché la prima equazione impone che la seconda coordinata sia nulla, tutti gli autovettori di $S$ appartengono alla stessa retta.

Autovettori relativi ad autovalori distinti sono linearmente indipendenti. Si supponga per assurdo che esista una loro combinazione lineare nulla con coefficienti non tutti nulli. Omettendo i termini con coefficiente nullo, si scelga una relazione con il minor numero possibile di termini. Occorrono almeno due termini, poiché ogni autovettore è diverso da zero.

Applicando la matrice alla relazione si moltiplica ciascun coefficiente per l’autovalore corrispondente. Si sottragga ora dal risultato la relazione iniziale moltiplicata per il primo autovalore. Il primo termine si elimina, mentre ciascuno degli altri coefficienti viene moltiplicato per una differenza di autovalori distinti e rimane quindi diverso da zero. Si è così costruita una relazione con un termine in meno, contro la scelta iniziale.

Una matrice di ordine $n$ con altrettanti autovalori distinti ammette dunque una base di autovettori, in generale obliqua. In presenza di radici multiple il polinomio caratteristico da solo non decide la questione. L’identità del piano, per esempio, ha lo stesso polinomio caratteristico della (6) e ogni vettore non nullo ne è un autovettore.

## Realtà degli autovalori e ortogonalità degli autospazi {#hermitiane}

Una matrice hermitiana coincide con la propria aggiunta, $A^\dagger = A$. Questa condizione, soddisfatta in particolare dalle matrici simmetriche reali come $K$, garantisce l’esistenza di una base ortonormale di autovettori anche in presenza di radici multiple. Per la definizione di aggiunta della lezione A.5, $\bra{\phi}A\ket{\psi}$ è allora il complesso coniugato di $\bra{\psi}A\ket{\phi}$ per qualunque coppia di vettori.

Se $A\ket{v} = \lambda\ket{v}$ e l’autovettore è normalizzato, si ha $\lambda = \bra{v}A\ket{v}$. Poiché questo elemento di matrice coincide con il proprio coniugato, l’autovalore è reale.

Dati due autovettori tali che $A\ket{v} = \lambda\ket{v}$ e $A\ket{w} = \mu\ket{w}$, si può calcolare $\bra{w}A\ket{v}$ sia mediante la prima relazione sia mediante l’aggiunta della seconda. Per la realtà dei due autovalori si ottiene

$$\lambda\braket{w}{v} = \bra{w}A\ket{v} = \mu\braket{w}{v}.$$

Per $\lambda \neq \mu$ il prodotto scalare deve quindi annullarsi. Gli autovettori relativi a uno stesso autovalore formano, insieme con il vettore nullo, un sottospazio detto *autospazio*. La (7) dimostra che gli autospazi relativi ad autovalori distinti sono ortogonali.

Per una matrice simmetrica reale del piano con due autovalori distinti, gli autospazi sono due rette perpendicolari. Lungo ciascuna retta la matrice moltiplica le coordinate per il rispettivo autovalore. Se entrambi gli autovalori sono diversi da zero, l’immagine della circonferenza unitaria è un’ellisse i cui semiassi hanno lunghezze pari ai loro valori assoluti. Se uno dei due si annulla, l’immagine si riduce a un segmento.

```figura nome=ellisse
La matrice simmetrica con elementi diagonali pari a 5/4 ed elementi fuori diagonale pari a 3/4 trasforma il vettore azzurro nel vettore color ambra. Nelle direzioni a 45° e a 135° i due vettori risultano paralleli e il rapporto fra la lunghezza dell’immagine e quella del vettore iniziale vale rispettivamente 2 e 1/2.
```

## Teorema spettrale in dimensione finita {#teorema}

**Teorema spettrale.** Ogni matrice hermitiana di ordine $n$ ammette una base ortonormale di autovettori.

La dimostrazione procede per induzione sull’ordine della matrice. Per $n = 1$ ogni vettore unitario costituisce da solo la base cercata. Si supponga che il teorema valga per le matrici di ordine $n - 1$ e si consideri una matrice hermitiana $A$ di ordine $n$. Come si è visto, esiste almeno un autovettore normalizzato $\ket{v_1}$ con autovalore reale $\lambda_1$.

Per applicare l’ipotesi induttiva si consideri il sottospazio $W$ ortogonale a $\ket{v_1}$, la cui dimensione è $n - 1$. Occorre verificare che la matrice lo trasformi in sé. Infatti, se $\ket{w}$ appartiene a $W$, anche $A\ket{w}$ vi appartiene, poiché

$$\bra{v_1}A\ket{w} = \lambda_1\braket{v_1}{w} = 0.$$

Si può dunque restringere l’operatore a $W$. Scelta in $W$ una base ortonormale $\ket{w_1}, \ldots, \ket{w_{n-1}}$, gli elementi di matrice della restrizione sono $\bra{w_i}A\ket{w_j}$. Poiché scambiando gli indici si ottengono i rispettivi coniugati, anche questa matrice è hermitiana e il suo ordine è $n - 1$. Per l’ipotesi induttiva esiste in $W$ una base ortonormale di autovettori che, con l’aggiunta di $\ket{v_1}$, costituisce la base cercata.

```figura nome=invariante
Per la matrice delle tre perline il primo autovettore, in azzurro, determina il piano a esso ortogonale. Il vettore verde e la sua immagine color ambra giacciono entrambi nel piano, dove si possono scegliere gli altri due autovettori della base.
```

L’ipotesi $A^\dagger = A$ assicura sia l’invarianza di $W$ sia il carattere hermitiano della restrizione. Per la matrice $S$ della (6) il secondo vettore della base canonica è ortogonale al primo, mentre la sua immagine ha entrambe le componenti uguali a uno. In questo caso il complemento ortogonale della direzione propria non è invariante.

In nessun passaggio della dimostrazione si è supposto che gli autovalori fossero distinti. Se un autospazio ha dimensione maggiore di uno, vi si può scegliere liberamente una base ortonormale, perché su tutto l’autospazio la matrice agisce per moltiplicazione per uno stesso scalare.

## Decomposizione spettrale e cambiamento di base {#decomposizione}

Sia $\ket{v_1}, \ldots, \ket{v_n}$ una base ortonormale di autovettori con autovalori $\lambda_1, \ldots, \lambda_n$. Poiché il prodotto esterno $\ket{v_k}\bra{v_k}$ proietta ortogonalmente sulla retta generata da $\ket{v_k}$, lo sviluppo di un vettore nella base e quello della sua immagine si esprimono mediante le identità

$$\sum_{k=1}^{n} \ket{v_k}\bra{v_k} = I, \quad A = \sum_{k=1}^{n} \lambda_k \ket{v_k}\bra{v_k}.$$

Applicate a un vettore della base, le due somme restituiscono rispettivamente il vettore stesso e il suo prodotto per l’autovalore corrispondente, poiché tutte le altre proiezioni sono nulle. Per linearità le due identità valgono su tutto lo spazio. La seconda, detta **decomposizione spettrale**, si scrive anche

$$A = V D V^\dagger,$$

dove $D$ è la matrice diagonale degli autovalori e la matrice unitaria $V$ ha per colonne gli autovettori della base. Nella (10) la matrice $V^\dagger$ fornisce le coordinate nella base degli autovettori, $D$ moltiplica ciascuna per il rispettivo autovalore e $V$ esprime il risultato nella base iniziale.

Se una matrice ammette una base ortonormale di autovettori con autovalori reali, allora è hermitiana, poiché $(VDV^\dagger)^\dagger = VDV^\dagger$. Vale dunque anche il reciproco del teorema. Inoltre il determinante di $A - \lambda I$ coincide con quello di $D - \lambda I$, ossia con il prodotto dei fattori $\lambda_k - \lambda$. La molteplicità di ciascuna radice coincide pertanto con la dimensione del relativo autospazio.

Quando una matrice hermitiana è anche unitaria, la (10) ne fornisce una realizzazione mediante porte quantistiche. Per esempio, la matrice a un qubit

$$A = \frac{1}{5}\pmatrix{3 & 4 \\ 4 & -3}$$

ha traccia nulla e determinante $-1$, quindi ha autovalori $+1$ e $-1$. Normalizzando gli autovettori $(2, 1)$ e $(-1, 2)$ si ottengono le colonne della matrice di cambiamento di base. Poiché gli autovalori hanno modulo uno, la matrice della (11) è unitaria. In questo caso $D$ coincide con la porta Z e $V$ è la rotazione indicata nel laboratorio con `ry`.

```esempio vista=matrix
// Il circuito realizza la decomposizione spettrale della matrice (11).

// Lo stato iniziale 0 seleziona la prima colonna della matrice.
qubit q;
// La rotazione inversa esprime lo stato nella base degli autovettori.
ry(-2 * arccos(2 / sqrt(5))) q;
// La porta Z cambia il segno della componente relativa all’autovalore −1.
z q;
// La rotazione diretta riporta le ampiezze 3/5 e 4/5 nella base iniziale.
ry(2 * arccos(2 / sqrt(5))) q;
```
```uscita
0 9/25
1 16/25
```

## Funzioni di una matrice e sovrapposizione dei modi normali {#funzioni}

Nello sviluppo del quadrato di $A$ mediante la (9) si annullano i prodotti di proiettori su direzioni ortogonali, mentre ogni proiettore coincide con il proprio quadrato. Per calcolare una potenza intera positiva della matrice basta quindi elevare alla stessa potenza ciascun autovalore. La regola si estende per linearità ai polinomi e suggerisce di associare a ogni funzione definita sullo spettro la matrice

$$f(A) = \sum_{k=1}^{n} f(\lambda_k)\ket{v_k}\bra{v_k}.$$

Poiché gli autovalori della matrice delle tre perline sono positivi, la (12) consente di calcolarne la radice quadrata e poi il coseno di un suo multiplo. Per velocità iniziali nulle e configurazione iniziale $\mathbf{u}(0)$, la soluzione della (2) è $\mathbf{u}(t) = \cos(\omega_0 t\sqrt{K})\,\mathbf{u}(0)$, come si verifica derivando due volte ciascun termine della somma.

Se si sposta soltanto la prima perlina e si sceglie tale spostamento come unità di lunghezza, il vettore $\mathbf{u}(0) = (1, 0, 0)$ ha per coordinate nella base (5) i numeri $1/2$, $1/\sqrt{2}$ e $1/2$. Tornando alla base iniziale si ricavano gli spostamenti

$$u_{1,3} = \frac{\cos\omega_1 t + \cos\omega_3 t}{4} \pm \frac{\cos\omega_2 t}{2}, \quad u_2 = \frac{\cos\omega_1 t - \cos\omega_3 t}{2\sqrt{2}},$$

dove il segno superiore si riferisce alla prima perlina e quello inferiore alla terza. Poiché tutti e tre i modi hanno ampiezza non nulla, il ritorno alla configurazione iniziale richiederebbe che ciascuno avesse compiuto un numero intero di oscillazioni. Il rapporto $\omega_2/\omega_1$ sarebbe allora razionale, mentre vale $\sqrt{2 + \sqrt{2}}$. Nella lezione A.8 la (12), applicata all’esponenziale, darà l’evoluzione di un sistema quantistico con hamiltoniana indipendente dal tempo.

## Modi normali di una catena con estremi fissi {#molte}

Per una catena di $N$ perline la matrice $K$ conserva il valore 2 sulla diagonale principale e $-1$ sulle due diagonali adiacenti. La somma delle componenti vicine, che interviene in ogni equazione del moto, si può calcolare per un profilo sinusoidale mediante l’identità

$$\sin((j-1)\theta) + \sin((j+1)\theta) = 2\cos\theta\,\sin(j\theta)$$

da cui segue che il vettore di componenti $v_j = \sin(j\theta)$ soddisfa $K\mathbf{v} = (2 - 2\cos\theta)\,\mathbf{v}$ nei punti interni. Il profilo si annulla automaticamente all’estremo $j = 0$, mentre la condizione all’altro estremo, $j = N + 1$, impone che $\theta$ sia un multiplo intero di $\pi/(N+1)$. Escludendo i due valori estremi dell’intervallo fra zero e mezzo giro, che darebbero il vettore nullo, si ricavano gli $N$ autovalori

$$\lambda_k = 4\sin^2\frac{k\pi}{2(N+1)}, \quad k = 1, \ldots, N,$$

tutti distinti perché il seno è strettamente crescente nel primo quadrante. I rispettivi autovettori sono quindi ortogonali e per $N = 3$ si ritrovano i tre modi della (5). Se si mantengono fissi la lunghezza del filo e l’indice del modo, al crescere di $N$ le componenti dell’autovettore campionano in punti sempre più fitti il profilo sinusoidale di un modo della corda continua.

Nell’esperimento, con i valori iniziali della matrice, si ruoti il vettore fino a renderlo parallelo alla propria immagine e si confrontino le due direzioni trovate con quelle indicate dai pulsanti «Primo autovettore» e «Secondo autovettore». Mantenendo uguali gli elementi diagonali e annullando quelli fuori diagonale, si ottiene un multiplo dell’identità. In tal caso ogni direzione è una direzione propria.

```esperimento nome=autovettori
```

## Convergenza all’equilibrio e calcolo numerico dello spettro {#classico}

Una macchina probabilistica con un numero finito di stati si può descrivere mediante una catena di Markov a tempo discreto. A ogni passo il vettore colonna delle probabilità viene moltiplicato per una matrice stocastica, con elementi non negativi e colonne di somma uno. Per un bit che passa da 0 a 1 con probabilità 1/10 e da 1 a 0 con probabilità 2/10, la matrice di transizione

$$P = \pmatrix{0{,}9 & 0{,}2 \\ 0{,}1 & 0{,}8}$$

ha autovalori 1 e 0,7. All’autovalore 1 corrisponde la distribuzione stazionaria $(2/3, 1/3)$. Se il bit vale inizialmente 0, dopo $n$ passi lo scarto dalla distribuzione stazionaria è il vettore $(1/3, -1/3)$ moltiplicato per $0{,}7^n$. Lo scarto iniziale è infatti un autovettore relativo al secondo autovalore e a ogni passo viene moltiplicato per 0,7.

La trasposta di ogni matrice stocastica lascia invariato il vettore con tutte le componenti uguali a uno. Poiché la trasposizione conserva il polinomio caratteristico, anche la matrice di partenza ha autovalore 1. La condizione sulle somme delle colonne non garantisce né la simmetria né l’esistenza di una base di autovettori.

```figura nome=equilibrio
Con il bit inizialmente nello stato 0, lo scarto di ciascuna probabilità dal valore stazionario si riduce del 30% a ogni passo. Dopo trenta passi le due probabilità sono già indistinguibili dai valori di equilibrio alla scala della figura.
```

Dal quinto grado in poi non esiste una formula generale che risolva per radicali un’equazione algebrica. Nel calcolo numerico dello spettro si opera di solito direttamente sulla matrice, evitando di formare il polinomio caratteristico. Nel 1846, studiando le perturbazioni planetarie, Carl Gustav Jacob Jacobi propose un metodo iterativo per matrici simmetriche nel quale ogni rotazione annulla una coppia di elementi fuori diagonale. L’algoritmo QR, pubblicato nel 1961 da John Francis e indipendentemente da Vera Kublanovskaya, è alla base di molti metodi numerici moderni.

Per una matrice densa di ordine n, il calcolo dell’intero spettro a precisione fissata richiede tipicamente un numero di operazioni proporzionale a $n^3$. Per un registro di $q$ qubit la dimensione è $2^q$ e il costo cresce quindi come $8^q$. L’algoritmo di stima della fase, trattato nel modulo 5, permette di ricavare una fase propria di una matrice unitaria senza costruirla esplicitamente. La sua efficienza dipende dalla precisione richiesta e dalla disponibilità di circuiti per le potenze controllate della trasformazione. La probabilità di osservare una data fase dipende dalla proiezione dello stato iniziale sull’autospazio corrispondente.

## Problema: Radice quadrata positiva di una matrice hermitiana {#radice}

Si determini una base ortonormale di autovettori della matrice

$$A = \pmatrix{2 & 1 + i \\ 1 - i & 3}$$

e la si utilizzi per costruire l’unica matrice hermitiana con autovalori positivi il cui quadrato sia $A$.

```svolgimento
Gli elementi diagonali sono reali e quelli fuori diagonale sono l’uno il coniugato dell’altro, per cui la matrice è hermitiana. Dal determinante $6 - (1+i)(1-i) = 6 - 2 = 4$ e dalla traccia, pari a 5, si ricava l’equazione caratteristica $\lambda^2 - 5\lambda + 4 = 0$, le cui radici sono $\lambda_1 = 1$ e $\lambda_2 = 4$.

Per $\lambda_1 = 1$ la prima equazione del sistema $(A - I)\mathbf{v} = 0$ si riduce a $x + (1+i)y = 0$. Scegliendo $y = -1$ si ottiene $x = 1 + i$ e la norma al quadrato del vettore così costruito vale $|1+i|^2 + 1 = 3$. Per $\lambda_2 = 4$ la prima equazione diventa $-2x + (1+i)y = 0$. La scelta $y = 2$ dà ancora $x = 1 + i$, questa volta con norma al quadrato $2 + 4 = 6$. Dividendo ciascun vettore per la propria norma si ottiene

$$\mathbf{v}_1 = \frac{1}{\sqrt{3}}\pmatrix{1 + i \\ -1}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{6}}\pmatrix{1 + i \\ 2}.$$

Nel prodotto scalare tra i due vettori il numeratore vale $(1-i)(1+i) + (-1) \cdot 2 = 2 - 2 = 0$, in accordo con l’ortogonalità prevista dal teorema spettrale.

Moltiplicando ciascuna colonna per la propria trasposta coniugata si ricavano i due proiettori spettrali

$$\ket{v_1}\bra{v_1} = \frac{1}{3}\pmatrix{2 & -(1+i) \\ -(1-i) & 1}, \quad \ket{v_2}\bra{v_2} = \frac{1}{3}\pmatrix{1 & 1+i \\ 1-i & 2}.$$

I due proiettori hanno per somma l’identità. Per la (12), sostituendo agli autovalori le radici positive $\sqrt{1} = 1$ e $\sqrt{4} = 2$ si ha

$$\sqrt{A} = \ket{v_1}\bra{v_1} + 2\ket{v_2}\bra{v_2} = \frac{1}{3}\pmatrix{4 & 1+i \\ 1-i & 5}.$$

Nel quadrato della matrice ottenuta i due elementi diagonali valgono $(16 + 2)/9 = 2$ e $(2 + 25)/9 = 3$, mentre l’elemento in alto a destra vale $(4 + 5)(1+i)/9 = 1 + i$ e quello in basso a sinistra ne è il coniugato. Si ritrova dunque $A$. La radice positiva è unica perché ogni matrice commuta con il proprio quadrato e quindi ne lascia invariati gli autospazi. In questo caso ciascuno dei due autospazi è una retta sulla quale la condizione di positività determina univocamente il segno della radice.
```

## Problema: Tempo di convergenza di un bit all’equilibrio {#memoria}

Per la matrice di transizione (16) si ricavi la distribuzione del bit dopo $n$ passi a partire dal valore 0. Si determini il primo passo al quale ciascuna probabilità differisce in valore assoluto da quella stazionaria per meno di un millesimo.

```svolgimento
Poiché la traccia di $P$ vale 1,7 e il determinante vale $0{,}72 - 0{,}02 = 0{,}70$, gli autovalori sono le radici dell’equazione $\lambda^2 - 1{,}7\lambda + 0{,}7 = 0$, ossia 1 e 0,7.

Per $\lambda = 1$ la prima riga del sistema $(P - I)\mathbf{v} = 0$ impone $-0{,}1x + 0{,}2y = 0$, da cui $x = 2y$. Normalizzando le componenti in modo che $x + y = 1$, si ottiene la distribuzione stazionaria $(2/3, 1/3)$. Per $\lambda = 0{,}7$ la prima equazione diventa $0{,}2x + 0{,}2y = 0$ e quindi $y = -x$.

Lo scarto fra la distribuzione iniziale $(1, 0)$ e quella stazionaria ha appunto componenti opposte, per cui la decomposizione cercata è

$$\pmatrix{1 \\ 0} = \pmatrix{2/3 \\ 1/3} + \frac{1}{3}\pmatrix{1 \\ -1}.$$

A ogni applicazione della matrice la distribuzione stazionaria rimane invariata e lo scarto si moltiplica per 0,7. Dopo $n$ passi risulta pertanto

$$P^n\pmatrix{1 \\ 0} = \pmatrix{2/3 \\ 1/3} + \frac{0{,}7^n}{3}\pmatrix{1 \\ -1}.$$

Le due componenti dello scarto hanno lo stesso valore assoluto, sicché basta imporre $0{,}7^n/3 < 1/1000$, ossia $0{,}7^n < 3/1000$. Passando ai logaritmi si deve invertire il verso della disuguaglianza quando si divide per $\ln 0{,}7$, che è negativo. Ne segue

$$n > \frac{\ln(1000/3)}{\ln(1/0{,}7)} = \frac{5{,}809}{0{,}3567} \approx 16{,}3.$$

Il primo intero che soddisfa la disuguaglianza è 17. Poiché il numero di passi cresce con il logaritmo dell’inverso della tolleranza, per ridurre lo scarto al di sotto di un milionesimo bastano 36 passi in tutto.
```

## Problema: Diagonalizzazione simultanea e matrici unitarie {#commutano}

Si dimostri che due matrici hermitiane $A$ e $B$ che commutano, ossia tali che $AB = BA$, ammettono una base ortonormale di autovettori comuni. Se ne deduca l’esistenza di una base ortonormale di autovettori per ogni matrice unitaria e si dimostri che i suoi autovalori hanno modulo uno.

```svolgimento
Per ciascun autovalore $\lambda$ di $A$ sia $E_\lambda$ l’autospazio definito dall’equazione $A\ket{v} = \lambda\ket{v}$. La commutatività implica che per ogni $\ket{v}$ di tale autospazio si abbia

$$A(B\ket{v}) = B(A\ket{v}) = \lambda(B\ket{v}),$$

quindi anche $B\ket{v}$ appartiene allo stesso autospazio. La restrizione di $B$ a $E_\lambda$ è hermitiana, per cui il teorema spettrale fornisce in $E_\lambda$ una base ortonormale di autovettori di $B$. Questi sono anche autovettori di $A$ in quanto vettori non nulli di $E_\lambda$.

Al variare dell’autovalore di $A$ si ottengono basi che si possono riunire in un unico sistema ortonormale, perché autospazi distinti sono ortogonali. Per verificare che i vettori siano in tutto $n$ basta applicare il teorema spettrale ad $A$, i cui autospazi hanno per somma diretta l’intero spazio.

Per applicare il risultato a una matrice unitaria $U$ si introducono le due matrici

$$A = \frac{U + U^\dagger}{2}, \quad B = \frac{U - U^\dagger}{2i},$$

per le quali $U = A + iB$. Entrambe sono hermitiane, poiché il passaggio all’aggiunta lascia invariata la somma al numeratore della prima frazione e cambia segno tanto al numeratore quanto al denominatore della seconda. Sviluppando i prodotti si ottiene

$$AB - BA = \frac{U^\dagger U - U U^\dagger}{2i} = 0,$$

dove l’ultima uguaglianza segue dal fatto che entrambi i prodotti al numeratore coincidono con l’identità. Su ciascun autovettore comune alle due matrici hermitiane, $U$ agisce come il prodotto per lo scalare $a + ib$, dove $a$ e $b$ sono i rispettivi autovalori. Poiché una trasformazione unitaria conserva la norma di ogni vettore, questo scalare deve avere modulo uno.

Per ottenere la base ortonormale comune è bastata l’uguaglianza $U^\dagger U = U U^\dagger$, che definisce le matrici **normali**. La conclusione sul modulo degli autovalori richiede anche la conservazione della norma. Per esempio, il doppio dell’identità è una matrice normale il cui unico autovalore è 2.
```
