---
titolo: Autovalori e teorema spettrale
obiettivo: Dimostrare che ogni matrice hermitiana possiede una base ortonormale di autovettori, e servirsene per scomporre un moto in oscillazioni indipendenti.
simbolo: matrice
fonti: A.-L. Cauchy, Sur l’équation à l’aide de laquelle on détermine les inégalités séculaires des mouvements des planètes, 1829 | C. G. J. Jacobi, Über ein leichtes Verfahren die in der Theorie der Säcularstörungen vorkommenden Gleichungen numerisch aufzulösen, 1846 | C. Hermite, Remarque sur un théorème de M. Cauchy, 1855 | D. Hilbert, Grundzüge einer allgemeinen Theorie der linearen Integralgleichungen, 1904 | J. von Neumann, Allgemeine Eigenwerttheorie Hermitescher Funktionaloperatoren, 1930 | J. G. F. Francis, The QR Transformation, 1961 | T. Hawkins, Cauchy and the Spectral Theory of Matrices, 1975 | G. H. Golub, H. A. van der Vorst, Eigenvalue Computation in the 20th Century, 2000 | G. Golub, F. Uhlig, The QR Algorithm: 50 Years Later, 2009 | Lay, §§5.1–5.3, 5.8, 7.1 | Zee, pp. 20–27, §III.2
---
Un sistema composto di parti che si influenzano a vicenda è descritto da equazioni accoppiate, nelle quali la variazione di ciascuna grandezza dipende anche dalle altre. Nel Settecento la questione si presentò per i pianeti, le cui orbite si deformano lentamente per effetto dell’attrazione reciproca, e si trovò che un cambiamento di variabili riduce il sistema a equazioni indipendenti, purché si sappia risolvere una certa equazione algebrica, detta secolare dal nome di quelle variazioni lente. Nel 1829 Augustin-Louis Cauchy dimostrò che per una matrice reale e simmetrica le soluzioni sono tutte reali, in una memoria che porta nel titolo i moti dei pianeti e tratta la classificazione delle superfici di secondo grado; nel 1855 Charles Hermite estese il risultato alle matrici complesse che hanno preso il suo nome. Il termine *Eigenwert*, che l’italiano rende con autovalore, risale a David Hilbert, il quale lo adoperò nel 1904 per le equazioni integrali, e fra il 1927 e il 1930 John von Neumann portò il teorema alla generalità richiesta dalla meccanica quantistica.

Questa lezione dimostra il teorema per le matrici di ordine finito, che sono sufficienti al calcolo quantistico. Il problema da cui essa muove è un sistema meccanico elementare, scelto perché la stessa matrice ricomparirà, nella lezione 7 di Meccanica, per una particella chiusa fra due pareti.

## Tre perline su un filo {#perle}

Un filo leggero, teso fra due estremi fissi, porta tre perline uguali poste a distanze uguali. Si indichino con $u_1$, $u_2$ e $u_3$ i loro spostamenti trasversali, piccoli rispetto alle distanze. Ogni perlina è richiamata dai due tratti di filo che la toccano, ciascuno con una forza proporzionale alla differenza fra il suo spostamento e quello della vicina, e l’equazione del moto è

$$\frac{d^2 u_j}{dt^2} = \omega_0^2\,(u_{j-1} - 2u_j + u_{j+1}), \quad u_0 = u_4 = 0,$$

dove $\omega_0$ dipende dalla tensione, dalla massa e dalla distanza. Le tre equazioni si riuniscono in una sola scrivendo gli spostamenti come un vettore:

$$\frac{d^2 \mathbf{u}}{dt^2} = -\omega_0^2\, K \mathbf{u}, \quad K = \pmatrix{2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2}.$$

Gli elementi fuori dalla diagonale impediscono di trattare una perlina alla volta. Si può tuttavia cercare un moto particolare, nel quale tutte oscillino con la stessa frequenza e conservino il rapporto fra gli spostamenti, cioè $\mathbf{u}(t) = \mathbf{v}\,\cos\omega t$ con $\mathbf{v}$ costante. Sostituendo nella (2) si trova che ciò accade quando

$$K\mathbf{v} = \lambda \mathbf{v}, \quad \lambda = \frac{\omega^2}{\omega_0^2}.$$

Un vettore non nullo che soddisfi la prima uguaglianza si chiama **autovettore** di $K$, e il numero $\lambda$ è il suo **autovalore**. L’azione della matrice, che in generale cambia la direzione di un vettore, si riduce sugli autovettori alla moltiplicazione per un numero, e per ciascuno di essi il sistema si comporta come un solo oscillatore.

```figura nome=perle
Tre perline su un filo teso. Gli spostamenti sono calcolati dalla (1) e ingranditi rispetto alle distanze.
```

## L’equazione caratteristica {#caratteristica}

La (3) equivale a $(K - \lambda I)\mathbf{v} = 0$, e un sistema lineare omogeneo ammette soluzioni diverse da zero soltanto se il determinante della sua matrice si annulla. Gli autovalori sono dunque le radici dell’**equazione caratteristica** $\det(K - \lambda I) = 0$, che nel caso delle tre perline è

$$(2 - \lambda)\left[(2 - \lambda)^2 - 2\right] = 0.$$

Le soluzioni sono $2 - \sqrt{2}$, $2$ e $2 + \sqrt{2}$, e sostituendole una alla volta nella (3) si ricavano i tre autovettori, che conviene dividere per la rispettiva lunghezza:

$$\mathbf{v}_1 = \frac{1}{2}\pmatrix{1 \\ \sqrt{2} \\ 1}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\pmatrix{1 \\ 0 \\ -1}, \quad \mathbf{v}_3 = \frac{1}{2}\pmatrix{1 \\ -\sqrt{2} \\ 1}.$$

Le frequenze corrispondenti valgono circa 0,765, 1,414 e 1,848 volte $\omega_0$, e la loro correttezza si può verificare in due modi. La somma degli autovalori è uguale alla **traccia**, cioè alla somma degli elementi diagonali, e il loro prodotto è uguale al determinante. Per la matrice $K$ si ottengono 6 e 4, come deve essere.

Il determinante di $A - \lambda I$ è un polinomio di grado $n$, se $n$ è l’ordine della matrice, e per il teorema fondamentale dell’algebra possiede almeno una radice complessa, sicché ogni matrice ha almeno un autovettore. Senza ulteriori ipotesi l’esistenza di altri non è garantita. La matrice che ruota i vettori del piano di un angolo $\theta$ non lascia ferma alcuna direzione reale, e i suoi autovalori sono i numeri complessi $e^{\pm i\theta}$. La matrice

$$S = \pmatrix{1 & 1 \\ 0 & 1}$$

ha il solo autovalore 1, e il solo autovettore, a meno di un fattore, è il primo vettore della base: con gli autovettori di $S$ il piano non si può generare.

Una prima condizione sufficiente riguarda gli autovalori. Autovettori relativi ad autovalori diversi sono sempre linearmente indipendenti: se una loro combinazione fosse nulla, si potrebbe scegliere quella con il minor numero di termini, applicarle la matrice e sottrarne la combinazione stessa moltiplicata per uno degli autovalori, ottenendo una combinazione nulla ancora più breve. Una matrice con $n$ autovalori distinti possiede quindi una base di autovettori, che può essere obliqua. Quando qualche autovalore si ripete la condizione non basta più, e resta da stabilire quale proprietà di una matrice assicuri che gli autovettori siano in numero sufficiente.

## Le matrici hermitiane {#hermitiane}

La proprietà cercata è l’uguaglianza fra la matrice e la propria aggiunta, $A^\dagger = A$, che definisce le matrici **hermitiane** e, quando gli elementi sono reali, le matrici simmetriche come $K$. Essa permette di spostare la matrice da un fattore all’altro di un prodotto scalare, poiché $\bra{\phi}A\ket{\psi}$ è allora il coniugato di $\bra{\psi}A\ket{\phi}$ per ogni coppia di vettori. Ne discendono due conseguenze.

Gli autovalori sono anzitutto reali: se $A\ket{v} = \lambda\ket{v}$ e il vettore ha lunghezza 1, si ha $\lambda = \bra{v}A\ket{v}$, e un numero che coincide con il proprio coniugato è reale. Autovettori relativi ad autovalori diversi sono inoltre ortogonali. Si supponga che $A\ket{v} = \lambda\ket{v}$ e $A\ket{w} = \mu\ket{w}$, e si calcoli $\bra{w}A\ket{v}$ facendo agire la matrice prima sul vettore di destra e poi su quello di sinistra:

$$\lambda\braket{w}{v} = \bra{w}A\ket{v} = \mu\braket{w}{v}.$$

Se $\lambda \neq \mu$ l’uguaglianza richiede che il prodotto scalare sia nullo.

Per una matrice reale e simmetrica del piano le due proprietà hanno un significato geometrico. La matrice trasforma la circonferenza di raggio 1 in un’ellisse, i cui assi, perpendicolari fra loro, hanno la direzione degli autovettori e semilunghezze uguali ai valori assoluti degli autovalori.

```figura nome=ellisse
La matrice simmetrica con elementi 5/4, 3/4, 3/4, 5/4, i cui autovalori sono 2 e 1/2, applicata a un vettore che ruota.
```

## Il teorema {#teorema}

**Teorema spettrale.** Per ogni matrice hermitiana di ordine $n$ esiste una base ortonormale formata da suoi autovettori.

La dimostrazione procede per induzione sull’ordine, a partire dal caso $n = 1$, nel quale non vi è nulla da provare. Si supponga l’enunciato vero per l’ordine $n - 1$, e sia $A$ hermitiana di ordine $n$. Essa possiede almeno un autovettore $\ket{v_1}$, che si può prendere di lunghezza 1, con un autovalore $\lambda_1$ reale. Si consideri l’insieme $W$ dei vettori ortogonali a $\ket{v_1}$, che ha dimensione $n - 1$. Se $\ket{w}$ appartiene a $W$, anche $A\ket{w}$ vi appartiene, giacché

$$\bra{v_1}A\ket{w} = \lambda_1\braket{v_1}{w} = 0.$$

La matrice agisce quindi all’interno di $W$ senza uscirne. Scelta in $W$ una base ortonormale $\ket{w_1}, \ldots, \ket{w_{n-1}}$, questa azione è rappresentata dai numeri $\bra{w_i}A\ket{w_j}$, che si coniugano scambiando gli indici e formano perciò una matrice hermitiana di ordine $n - 1$. Per l’ipotesi induttiva $W$ ha una base ortonormale di autovettori, e aggiungendovi $\ket{v_1}$ si ottiene quella richiesta.

```figura nome=invariante
La dimostrazione in tre dimensioni. La matrice è quella delle tre perline.
```

L’ipotesi $A^\dagger = A$ interviene due volte, per garantire che $W$ venga trasformato in sé e che la matrice ristretta sia dello stesso tipo. L’esempio $S$ mostra che cosa accada senza di essa: i vettori ortogonali al suo unico autovettore sono i multipli del secondo vettore della base, e la matrice li porta fuori dalla loro retta. Quando l’equazione caratteristica ha radici multiple il teorema continua a valere, e gli autovettori relativi alla radice ripetuta si possono scegliere in infiniti modi, poiché ogni base ortonormale del sottospazio che essi generano è ammissibile.

## La decomposizione spettrale {#decomposizione}

Siano $\ket{v_1}, \ldots, \ket{v_n}$ la base di autovettori e $\lambda_1, \ldots, \lambda_n$ gli autovalori, ripetuti secondo la loro molteplicità. Il prodotto $\ket{v_k}\bra{v_k}$ è la matrice che proietta ogni vettore sulla direzione di $\ket{v_k}$, e valgono le uguaglianze

$$\sum_{k=1}^{n} \ket{v_k}\bra{v_k} = I, \quad A = \sum_{k=1}^{n} \lambda_k \ket{v_k}\bra{v_k}.$$

Per verificarle basta applicare i due membri a ciascun vettore della base, sul quale coincidono. La seconda si scrive anche

$$A = V D V^\dagger,$$

dove $D$ è la matrice diagonale degli autovalori e $V$ ha per colonne gli autovettori, ed è quindi unitaria. Letta da destra a sinistra la (10) descrive tre operazioni successive: $V^\dagger$ fornisce le componenti nella base degli autovettori, $D$ moltiplica ciascuna per il proprio autovalore, $V$ torna alla base di partenza. Una matrice con una base ortonormale di autovettori e autovalori reali coincide con la propria aggiunta, poiché $(VDV^\dagger)^\dagger = VDV^\dagger$, e il teorema si può dunque invertire. Il determinante di $A - \lambda I$ è inoltre uguale a quello di $D - \lambda I$, cioè al prodotto dei fattori $\lambda_k - \lambda$: ogni autovalore è radice dell’equazione caratteristica tante volte quanti sono gli autovettori indipendenti che gli corrispondono.

Su un qubit la decomposizione si può realizzare con un circuito. La matrice

$$A = \frac{1}{5}\pmatrix{3 & 4 \\ 4 & -3}$$

ha traccia nulla e determinante $-1$, e i suoi autovalori sono $+1$ e $-1$, con autovettori proporzionali a $(2, 1)$ e a $(-1, 2)$. La matrice $D$ coincide con la porta Z, e $V$ è una rotazione, che il linguaggio del laboratorio indica con `ry`.

```esempio vista=matrix
// Costruisce la matrice della (11) dalla sua decomposizione spettrale.

// Il qubit parte dallo stato 0, e il risultato sarà la prima colonna della matrice.
qubit q;
// Esprime lo stato nella base degli autovettori.
ry(-2 * arccos(2 / sqrt(5))) q;
// Moltiplica le due componenti per gli autovalori, che sono 1 e −1.
z q;
// Torna alla base di partenza, dove le ampiezze sono 3/5 e 4/5.
ry(2 * arccos(2 / sqrt(5))) q;
```
```uscita
0 9/25
1 16/25
```

## Funzioni di una matrice {#funzioni}

Poiché le proiezioni su direzioni diverse si annullano a vicenda, elevando $A$ al quadrato i termini misti della (9) scompaiono, e ogni autovalore viene sostituito dal proprio quadrato. Lo stesso accade per ogni potenza e per ogni polinomio, e si è condotti a definire una funzione qualsiasi della matrice mediante

$$f(A) = \sum_{k=1}^{n} f(\lambda_k)\ket{v_k}\bra{v_k}.$$

Con questa definizione il moto delle perline si ottiene in forma esplicita: se il filo viene lasciato andare da fermo nella posizione $\mathbf{u}(0)$, la soluzione della (2) è $\mathbf{u}(t) = \cos(\omega_0 t\sqrt{K})\,\mathbf{u}(0)$, come si controlla derivando due volte ciascun termine della somma. Si supponga di spostare soltanto la prima perlina, di una lunghezza uguale a 1. Le componenti di $\mathbf{u}(0) = (1, 0, 0)$ sui tre autovettori sono $1/2$, $1/\sqrt{2}$ e $1/2$, e i tre spostamenti risultano

$$u_{1,3} = \frac{\cos\omega_1 t + \cos\omega_3 t}{4} \pm \frac{\cos\omega_2 t}{2}, \quad u_2 = \frac{\cos\omega_1 t - \cos\omega_3 t}{2\sqrt{2}},$$

dove il segno superiore si riferisce alla prima perlina e quello inferiore alla terza. Il moto appare irregolare, e il rapporto fra le frequenze ne dà la ragione: $\omega_2/\omega_1$ è uguale a $\sqrt{2 + \sqrt{2}}$, un numero irrazionale, e la configurazione iniziale non si ripresenta mai esattamente. Nella lezione 8 la stessa regola, applicata all’esponenziale, fornirà l’evoluzione di ogni sistema quantistico isolato.

## Il caso di molte perline {#molte}

Con $N$ perline la matrice $K$ ha ancora 2 sulla diagonale e $-1$ accanto, e gli autovettori si trovano senza passare dall’equazione caratteristica. L’identità

$$\sin((j-1)\theta) + \sin((j+1)\theta) = 2\cos\theta\,\sin(j\theta)$$

mostra che il vettore di componenti $v_j = \sin(j\theta)$ soddisfa $K\mathbf{v} = (2 - 2\cos\theta)\,\mathbf{v}$ in ogni posizione interna. Gli estremi fissi richiedono che la componente si annulli per $j = 0$, il che è sempre vero, e per $j = N + 1$, il che accade se $\theta$ è un multiplo di $\pi/(N+1)$. Si ottengono gli $N$ autovalori

$$\lambda_k = 4\sin^2\frac{k\pi}{2(N+1)}, \quad k = 1, \ldots, N,$$

tutti diversi, cosicché gli autovettori sono ortogonali, e per $N = 3$ si ritrovano i valori precedenti. Al crescere di $N$ le componenti si dispongono lungo una sinusoide sempre più fitta di punti, e la catena si avvicina alla corda continua.

L’esperimento permette di modificare una matrice simmetrica del piano e di cercarne gli autovettori ruotando un vettore.

```esperimento nome=autovettori
```

## Il corrispettivo classico {#classico}

L’evoluzione di una macchina probabilistica è governata da una matrice stocastica, le cui colonne hanno somma 1, e gli autovalori ne descrivono il comportamento a lungo termine. Si consideri un bit che a ogni passo diventa 1 con probabilità 1/10, se valeva 0, e diventa 0 con probabilità 2/10, se valeva 1. La matrice

$$P = \pmatrix{0{,}9 & 0{,}2 \\ 0{,}1 & 0{,}8}$$

ha autovalori 1 e 0,7, il primo dei quali ha per autovettore la distribuzione stazionaria $(2/3, 1/3)$; partendo dal valore 0 la distribuzione dopo $n$ passi ne differisce per il vettore $(1/3, -1/3)$ moltiplicato per $0{,}7^n$, e la memoria dello stato iniziale si perde con una rapidità fissata dal secondo autovalore. Una matrice stocastica è di solito priva di simmetria, e il teorema spettrale non le si applica: l’autovalore 1 esiste sempre, mentre una base di autovettori può mancare, e quando esiste non è in generale ortogonale.

```figura nome=equilibrio
La probabilità dei due valori del bit dopo un numero crescente di passi, a partire dal valore 0.
```

Per il calcolo numerico degli autovalori l’informatica classica dispone di metodi propri. Dal quinto grado in poi le equazioni algebriche non hanno una formula risolutiva per radicali, sicché ogni procedimento generale è necessariamente iterativo. Carl Gustav Jacob Jacobi ne propose uno nel 1846, ancora per le perturbazioni dei pianeti, che annulla uno alla volta gli elementi fuori dalla diagonale mediante rotazioni; l’algoritmo QR, pubblicato nel 1961 da John Francis e, indipendentemente, da Vera Kublanovskaya, è alla base dei programmi attuali e richiede un numero di operazioni proporzionale a $n^3$. Lo stato di $q$ qubit ha $2^q$ componenti, e il costo cresce allora come $8^q$. La stima della fase, esposta nel modulo 5, ricava un singolo autovalore di una matrice unitaria senza scriverne gli elementi, a condizione che la trasformazione si possa eseguire come circuito e che si disponga di uno stato prossimo all’autovettore; la seconda condizione è spesso la più difficile da soddisfare.

## Problema: La radice quadrata di una matrice {#radice}

Si diagonalizzi la matrice

$$A = \pmatrix{2 & 1 + i \\ 1 - i & 3}$$

e si determini la matrice hermitiana con autovalori positivi il cui quadrato è $A$.

```svolgimento
La matrice è hermitiana, perché gli elementi diagonali sono reali e i due restanti sono coniugati. Il determinante è $6 - (1+i)(1-i) = 6 - 2 = 4$ e la traccia è 5. L’equazione caratteristica è quindi $\lambda^2 - 5\lambda + 4 = 0$, con radici $\lambda_1 = 1$ e $\lambda_2 = 4$.

Per $\lambda_1 = 1$ la prima riga di $(A - I)\mathbf{v} = 0$ è $x + (1+i)y = 0$. Posto $y = -1$ si ha $x = 1 + i$; il quadrato della lunghezza è $|1+i|^2 + 1 = 3$. Per $\lambda_2 = 4$ la prima riga è $-2x + (1+i)y = 0$. Posto $y = 2$ si ha $x = 1 + i$, e il quadrato della lunghezza è $2 + 4 = 6$. Gli autovettori normalizzati sono

$$\mathbf{v}_1 = \frac{1}{\sqrt{3}}\pmatrix{1 + i \\ -1}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{6}}\pmatrix{1 + i \\ 2}.$$

Il loro prodotto scalare è proporzionale a $(1-i)(1+i) + (-1) \cdot 2 = 2 - 2 = 0$, come prevede il teorema.

Le due proiezioni si ottengono moltiplicando ogni colonna per la propria riga coniugata:

$$\ket{v_1}\bra{v_1} = \frac{1}{3}\pmatrix{2 & -(1+i) \\ -(1-i) & 1}, \quad \ket{v_2}\bra{v_2} = \frac{1}{3}\pmatrix{1 & 1+i \\ 1-i & 2}.$$

La loro somma è la matrice identica. Applicando la definizione di funzione di una matrice, con $\sqrt{1} = 1$ e $\sqrt{4} = 2$, si trova

$$\sqrt{A} = \ket{v_1}\bra{v_1} + 2\ket{v_2}\bra{v_2} = \frac{1}{3}\pmatrix{4 & 1+i \\ 1-i & 5}.$$

Resta da calcolarne il quadrato. Il primo elemento diagonale è $(16 + 2)/9 = 2$, il secondo $(2 + 25)/9 = 3$, e quello in alto a destra $(4 + 5)(1+i)/9 = 1 + i$. Si riottiene $A$.
```

## Problema: Quanto dura la memoria di un bit {#memoria}

Per la macchina probabilistica dell’ultimo paragrafo si ricavi la distribuzione dopo $n$ passi, a partire dal valore 0, e si dica dopo quanti passi essa differisce da quella stazionaria per meno di un millesimo.

```svolgimento
La traccia di $P$ è 1,7 e il determinante è $0{,}72 - 0{,}02 = 0{,}70$. Le radici di $\lambda^2 - 1{,}7\lambda + 0{,}7 = 0$ sono 1 e 0,7.

Per $\lambda = 1$ la prima riga di $(P - I)\mathbf{v} = 0$ è $-0{,}1x + 0{,}2y = 0$, cioè $x = 2y$. La condizione $x + y = 1$, necessaria a una distribuzione di probabilità, dà $(2/3, 1/3)$. Per $\lambda = 0{,}7$ la prima riga è $0{,}2x + 0{,}2y = 0$, cioè $y = -x$.

La distribuzione iniziale è $(1, 0)$, e si scompone nei due autovettori come

$$\pmatrix{1 \\ 0} = \pmatrix{2/3 \\ 1/3} + \frac{1}{3}\pmatrix{1 \\ -1}.$$

A ogni passo il primo termine resta invariato e il secondo è moltiplicato per 0,7. Dopo $n$ passi si ha dunque

$$P^n\pmatrix{1 \\ 0} = \pmatrix{2/3 \\ 1/3} + \frac{0{,}7^n}{3}\pmatrix{1 \\ -1}.$$

La differenza richiesta è $0{,}7^n/3 < 1/1000$, cioè $0{,}7^n < 3/1000$. Passando ai logaritmi, e ricordando che $\ln 0{,}7$ è negativo,

$$n > \frac{\ln(1000/3)}{\ln(1/0{,}7)} = \frac{5{,}809}{0{,}3567} \approx 16{,}3.$$

Occorrono dunque 17 passi, un numero che dipende soltanto dal logaritmo della precisione: per un milionesimo ne bastano altri diciannove.
```

## Problema: Matrici che commutano {#commutano}

Si dimostri che due matrici hermitiane $A$ e $B$ tali che $AB = BA$ possiedono una base ortonormale di autovettori comuni. Se ne deduca che anche ogni matrice unitaria ha una base ortonormale di autovettori, e che i suoi autovalori hanno modulo 1.

```svolgimento
Per ogni autovalore $\lambda$ di $A$ sia $E_\lambda$ l’insieme dei vettori che soddisfano $A\ket{v} = \lambda\ket{v}$. Se $\ket{v}$ vi appartiene, allora

$$A(B\ket{v}) = B(A\ket{v}) = \lambda(B\ket{v}),$$

e anche $B\ket{v}$ vi appartiene. La matrice $B$ agisce quindi all’interno di $E_\lambda$, dove è rappresentata, rispetto a una base ortonormale, da una matrice hermitiana. Per il teorema spettrale $E_\lambda$ ha una base ortonormale di autovettori di $B$, che sono anche autovettori di $A$ perché ogni vettore di $E_\lambda$ lo è.

Si riuniscano le basi così trovate per tutti gli autovalori di $A$. Vettori appartenenti a sottospazi diversi sono ortogonali, essendo relativi ad autovalori diversi, e il loro numero complessivo è $n$, perché per il teorema gli autovettori di $A$ generano l’intero spazio. L’insieme è la base cercata.

Sia ora $U$ unitaria. Si ponga

$$A = \frac{U + U^\dagger}{2}, \quad B = \frac{U - U^\dagger}{2i},$$

cosicché $U = A + iB$. Entrambe sono hermitiane: per la prima è evidente, e per la seconda l’aggiunta cambia segno sia al numeratore sia al denominatore. Svolgendo i prodotti si trova

$$AB - BA = \frac{U^\dagger U - U U^\dagger}{2i} = 0,$$

poiché i due prodotti sono uguali alla matrice identica. Le due matrici hanno allora una base ortonormale comune di autovettori, e su ciascuno di essi $U$ agisce moltiplicandolo per $a + ib$, dove $a$ e $b$ sono i rispettivi autovalori. Una matrice unitaria conserva infine la lunghezza dei vettori, e l’autovalore, che la moltiplica per il proprio modulo, deve avere modulo 1.

Nella dimostrazione è stata usata soltanto l’uguaglianza $U^\dagger U = U U^\dagger$. Il risultato si estende perciò a tutte le matrici che la soddisfano, chiamate **normali**.
```
