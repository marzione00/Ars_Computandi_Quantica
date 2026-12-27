---
titolo: Operatori unitari ed esponenziale
obiettivo: Dimostrare che ogni evoluzione reversibile e uniforme nel tempo è l’esponenziale di un operatore hermitiano, e calcolarla come rotazione o come successione di passi.
simbolo: rotazione
fonti: L. Euler, Formulae generales pro translatione quacunque corporum rigidorum, 1775 | O. Rodrigues, Des lois géométriques qui régissent les déplacements d’un système solide dans l’espace, 1840 | E. Laguerre, Sur le calcul des systèmes linéaires, 1867 | G. Peano, Intégration par séries des équations différentielles linéaires, 1888 | M. H. Stone, On One-Parameter Unitary Groups in Hilbert Space, 1932 | H. F. Trotter, On the Product of Semi-Groups of Operators, 1959 | C. Moler, C. Van Loan, Nineteen Dubious Ways to Compute the Exponential of a Matrix, 1978 e 2003 | S. Lloyd, Universal Quantum Simulators, 1996 | E. Luciano, At the Origins of Functional Analysis: G. Peano and M. Gramegna on Ordinary Differential Equations, 2006 | A. M. Childs, Y. Su, M. C. Tran, N. Wiebe, S. Zhu, Theory of Trotter Error with Commutator Scaling, 2021 | Lay, §§5.7, 6.2 | Zee, pp. 27, 70–88
---
L’equazione $u' = au$ ha per soluzione $e^{at}u(0)$, e un sistema di equazioni lineari $\mathbf{u}' = A\mathbf{u}$ si scrive allo stesso modo, con una matrice al posto del numero, il che induce a chiedersi se anche la soluzione conservi la propria forma. Edmond Laguerre definì nel 1867 l’esponenziale di una matrice mediante la serie delle potenze, e Giuseppe Peano dimostrò nel 1888 che i sistemi lineari si risolvono con una serie di integrazioni successive, la quale si riduce a quella dell’esponenziale quando i coefficienti sono costanti. Negli stessi anni Sophus Lie faceva di questa corrispondenza il fondamento della teoria dei gruppi continui: una trasformazione che dipende da un parametro è determinata da ciò che accade per valori infinitesimi del parametro.

Le due linee di ricerca si congiunsero nella meccanica quantistica, quando Marshall Stone dimostrò, in una nota del 1930 e in un articolo del 1932, che ogni evoluzione unitaria e uniforme nel tempo è l’esponenziale di un operatore hermitiano. La lezione ne dà la dimostrazione in dimensione finita, e ne ricava due strumenti: la descrizione delle porte su un qubit come rotazioni, e la scomposizione di un’evoluzione complicata in passi semplici.

## L’esponenziale di una matrice {#serie}

Per ogni matrice quadrata $A$ si ponga

$$e^{tA} = I + tA + \frac{t^2A^2}{2!} + \frac{t^3A^3}{3!} + \ldots$$

La serie converge per ogni matrice, poiché, se $c$ è il massimo allungamento che $A$ produce sui vettori di lunghezza 1, l’allungamento prodotto da $A^k$ è al più $c^k$, e i termini sono dominati da quelli della serie numerica di $e^{ct}$. Derivando termine a termine si ottiene la proprietà cercata, e dal confronto fra le potenze quella che riguarda la composizione:

$$\frac{d}{dt}\,e^{tA} = A\,e^{tA}, \quad e^{sA}\,e^{tA} = e^{(s + t)A}.$$

La funzione $\mathbf{u}(t) = e^{tA}\mathbf{u}(0)$ risolve dunque il sistema. Se $A$ è hermitiana, con autovettori $\ket{v_k}$ e autovalori $\lambda_k$, la (1) coincide con la definizione di funzione di una matrice data nella lezione 7:

$$e^{tA} = \sum_k e^{t\lambda_k}\,\ket{v_k}\bra{v_k}.$$

La serie ha il vantaggio di non richiedere autovettori, e vale anche per le matrici che ne hanno troppo pochi.

## Evoluzioni unitarie {#unitarie}

Si applichi il risultato all’equazione di Schrödinger, dove la matrice è $-iH/\hbar$ con $H$ hermitiana. L’evoluzione è

$$U(t) = e^{-iHt/\hbar} = \sum_k e^{-iE_kt/\hbar}\,\ket{k}\bra{k},$$

e il suo effetto si descrive facilmente nella base dell’energia, dove ogni coordinata conserva il modulo e acquista una fase proporzionale al tempo e all’energia. Poiché i numeri $e^{-iE_kt/\hbar}$ hanno modulo 1, $U(t)$ è unitaria.

```figura nome=avvolgimento
Tre valori dell’energia e le fasi corrispondenti. Le energie sono 1, 2 e 3,5, in unità nelle quali ħ vale 1; il cerchio mostra i fattori di fase.
```

Vale anche il risultato inverso, perché una matrice unitaria $U$ possiede una base ortonormale di autovettori, come ha dimostrato l’ultimo esercizio della lezione 7. Vi si giunge anche ripetendo l’argomento del teorema spettrale: se $U\ket{v} = \lambda\ket{v}$ si ha $|\lambda| = 1$, perché le lunghezze sono conservate, e $U$ trasforma in sé l’insieme dei vettori ortogonali a $\ket{v}$, perché conserva gli angoli; si procede poi per induzione. Scrivendo gli autovalori nella forma $e^{-i\theta_k}$ si conclude che ogni matrice unitaria è l’esponenziale $e^{-iK}$ di una matrice hermitiana $K$. Le fasi $\theta_k$ sono definite a meno di giri interi, e $K$ non è quindi unica.

L’ambiguità scompare quando si considera un’intera famiglia di trasformazioni. Un sistema isolato, le cui leggi siano le stesse in ogni istante, evolve in modo che trascorrere un tempo $s$ e poi un tempo $t$ equivalga a trascorrere $s + t$, cioè $U(s + t) = U(t)U(s)$. Derivando rispetto a $s$ e ponendo $s = 0$ si trova $U'(t) = U(t)\,U'(0)$, e la soluzione è $U(t) = e^{tU'(0)}$. Derivando invece $U^\dagger U = I$ si vede che $U'(0)$ è uguale all’opposto della propria aggiunta, e si può perciò scrivere $-iH/\hbar$ con $H$ hermitiano.

**Teorema di Stone (dimensione finita).** Se le trasformazioni $U(t)$ sono unitarie, dipendono dal tempo in modo derivabile e si compongono sommando i tempi, esiste un solo operatore hermitiano $H$ tale che $U(t) = e^{-iHt/\hbar}$.

L’equazione di Schrödinger nella forma generale discende dunque da tre ipotesi: che l’evoluzione sia lineare, che conservi la probabilità e che sia uniforme nel tempo. Resta da determinare quale operatore spetti a un dato sistema, e a questo provvedono l’analogia con la meccanica classica e l’esperimento. Nello spazio delle funzioni l’enunciato richiede la forma generale dovuta a Stone, nella quale $H$ può essere illimitato e la derivabilità si sostituisce con la continuità.

## Rotazioni {#rotazioni}

Per una matrice il cui quadrato sia l’identità la serie si somma facilmente. Le potenze pari di $A$ sono uguali a $I$, quelle dispari ad $A$, e riunendole

$$e^{-i\theta A/2} = \cos\frac{\theta}{2}\,I - i\,\sin\frac{\theta}{2}\,A.$$

Le tre matrici di Pauli hanno questa proprietà, e la possiede ogni loro combinazione $\mathbf{n} \cdot \boldsymbol{\sigma} = n_xX + n_yY + n_zZ$ con $\mathbf{n}$ vettore di lunghezza 1. Lo si ricava dalla formula del prodotto, che riunisce le nove relazioni fra le matrici,

$$(\mathbf{a} \cdot \boldsymbol{\sigma})(\mathbf{b} \cdot \boldsymbol{\sigma}) = (\mathbf{a} \cdot \mathbf{b})\,I + i\,(\mathbf{a} \times \mathbf{b}) \cdot \boldsymbol{\sigma}.$$

Il significato di $\theta$ si riconosce seguendo una matrice $\mathbf{r} \cdot \boldsymbol{\sigma}$, che $U = e^{-i\theta\,\mathbf{n} \cdot \boldsymbol{\sigma}/2}$ trasforma in $U(\mathbf{r} \cdot \boldsymbol{\sigma})U^\dagger$. Derivando rispetto a $\theta$ compare il commutatore di $\mathbf{n} \cdot \boldsymbol{\sigma}$ con $\mathbf{r} \cdot \boldsymbol{\sigma}$, e per la (6) la matrice corrisponde in ogni istante a un vettore che soddisfa

$$\frac{d\mathbf{r}}{d\theta} = \mathbf{n} \times \mathbf{r}.$$

È l’equazione di un corpo che ruota attorno all’asse $\mathbf{n}$, e $\theta$ è l’angolo percorso. Lo stato di un qubit è rappresentato da un vettore di questo tipo, le cui componenti sono i valori medi di $X$, $Y$ e $Z$, e ogni porta su un qubit è quindi una rotazione, a meno di una fase comune. La porta H, per esempio, è la rotazione di mezzo giro attorno all’asse a metà fra $x$ e $z$.

```figura nome=cono
La rotazione attorno all’asse a metà fra x e z, applicata allo stato 0. In verde l’asse.
```

Dopo un giro completo il vettore $\mathbf{r}$ è tornato al punto di partenza, mentre la (5) con $\theta = 2\pi$ dà $-I$. Il segno è una fase comune, inosservabile finché il qubit è isolato; la lezione 10 di Meccanica mostrerà come renderlo visibile.

## Somme e prodotti {#prodotti}

Se $A$ e $B$ commutano si ha $e^{A + B} = e^Ae^B$, come per i numeri. In caso contrario l’uguaglianza è falsa, e uno sviluppo al secondo ordine ne misura lo scarto: $e^{hA}e^{hB}$ differisce da $e^{h(A+B)}$ di $\frac{1}{2}h^2[A, B]$, a meno di termini in $h^3$. Dividendo il tempo in $n$ parti lo scarto di ciascun passo diminuisce come $1/n^2$, i passi sono $n$, e quello complessivo diminuisce come $1/n$. Si ottiene la formula che porta i nomi di Lie, che la incontrò nello studio dei gruppi, e di Hale Trotter, che nel 1959 la estese agli operatori illimitati:

$$e^{-i(A + B)t} = \lim_{n \to \infty}\left(e^{-iAt/n}\,e^{-iBt/n}\right)^n.$$

Per operatori hermitiani l’errore si può maggiorare con una costante esplicita. Indicando con $\Vert M\Vert$ il massimo allungamento prodotto da una matrice, il primo esercizio dimostra che

$$\Vert e^{-i(A + B)t} - \left(e^{-iAt/n}\,e^{-iBt/n}\right)^n\Vert \leq \frac{t^2}{2n}\,\Vert [A, B]\Vert.$$

Il commutatore, che nella lezione 5 misurava la dipendenza dall’ordine, stabilisce qui quanti passi siano necessari.

Si consideri per esempio la porta H, nella quale la rotazione attorno all’asse obliquo si può sostituire con piccole rotazioni alternate attorno a $z$ e a $x$, di angolo $\pi/\sqrt{2}n$ ciascuna. Il programma lo fa con due passi, e trova lo 0 con probabilità 0,420, mentre il valore esatto è 1/2.

```esempio vista=spheres
// Approssima in due passi la rotazione di mezzo giro attorno all’asse a metà fra x e z.

// Lo stato iniziale è 0, che la rotazione esatta porterebbe nello stato +.
qubit q;
// Primo passo: ruota attorno a z.
rz(pi / (2 * sqrt(2))) q;
// Primo passo: ruota attorno a x dello stesso angolo.
rx(pi / (2 * sqrt(2))) q;
// Secondo passo, di nuovo attorno a z.
rz(pi / (2 * sqrt(2))) q;
// Secondo passo, di nuovo attorno a x.
rx(pi / (2 * sqrt(2))) q;
```
```uscita
0 0.4203359893
1 0.5796640107
```

| Passi | Probabilità di 0 | Distanza dalla rotazione esatta | Limite della (9) |
|---|---|---|---|
| 1 | 0,197 | 0,935 | 1,234 |
| 2 | 0,420 | 0,413 | 0,617 |
| 4 | 0,481 | 0,199 | 0,308 |
| 8 | 0,495 | 0,098 | 0,154 |
| 16 | 0,499 | 0,049 | 0,077 |

```figura nome=passi
Il percorso dello stato sulla sfera con 1, 2, 4 e 8 passi, in ambra, e quello della rotazione esatta, in verde.
```

L’esperimento permette di scegliere l’angolo fra i due assi e il numero dei passi.

```esperimento nome=passi
```

## Il corrispettivo classico {#classico}

Il calcolo numerico dell’esponenziale di una matrice presenta difficoltà che la (1) non lascia prevedere: Cleve Moler e Charles Van Loan esaminarono nel 1978 diciannove metodi, e la somma diretta della serie risultò fra i peggiori, per la ragione che il terzo esercizio illustra. Il procedimento oggi più diffuso divide la matrice per una potenza di 2, così che pochi termini bastino, e poi eleva più volte al quadrato, servendosi della seconda delle (2).

Per un registro di $n$ qubit la difficoltà è un’altra, giacché la matrice ha ordine $2^n$, e la sola scrittura del risultato è proibitiva. La si può aggirare per mezzo della (8), poiché le energie dei sistemi fisici sono quasi sempre somme di termini che riguardano poche particelle alla volta, e l’esponenziale di ciascun termine è una porta su pochi qubit. Seth Lloyd ne dedusse nel 1996 che un calcolatore quantistico può riprodurre l’evoluzione di ogni sistema di questo genere con un numero di porte che cresce come un polinomio nel numero delle particelle e nel tempo. La stima dell’errore è stata precisata a lungo, e nel 2021 Andrew Childs e i suoi collaboratori hanno mostrato che per le formule di ogni ordine esso è governato da commutatori annidati, dello stesso tipo di quello che compare nella (9).

L’esponenziale descrive anche le macchine probabilistiche che operano nel tempo continuo: se $Q$ è una matrice con elementi non negativi fuori dalla diagonale e colonne a somma nulla, $e^{Qt}$ è una matrice stocastica per ogni $t \geq 0$. L’assenza dell’unità immaginaria distingue questa famiglia dalla precedente. Gli autovalori di $Q$ hanno parte reale negativa o nulla, le componenti corrispondenti si smorzano, e l’evoluzione non si può invertire conservando le probabilità; quelli di $-iH$ sono immaginari, e l’inversa di $U(t)$ è $U(-t)$, un’evoluzione dello stesso genere.

## Problema: L’errore di un passo {#passo_singolo}

Si dimostri che per un solo passo di durata $h$ l’errore è al più $\frac{1}{2}h^2\Vert [A, B]\Vert$, e che gli errori di $n$ passi al più si sommano. Se ne deduca la (9).

```svolgimento
Si ponga $S(h) = e^{-iAh}e^{-iBh}$ e $U(h) = e^{-i(A + B)h}$. Derivando,

$$S' = -iAS - i\,e^{-iAh}B\,e^{-iBh} = -i(A + B)S + i\,(B - B_h)\,S, \quad B_h = e^{-iAh}B\,e^{iAh}.$$

Il termine aggiuntivo si stima osservando che $B_0 = B$ e che la derivata di $B_h$ è $-i\,e^{-iAh}[A, B]\,e^{iAh}$. Le trasformazioni unitarie non cambiano l’allungamento massimo, e quindi $\Vert B - B_h\Vert \leq h\,\Vert [A, B]\Vert$.

La derivata di $U^\dagger S$ contiene soltanto questo termine, perché gli altri si cancellano:

$$\frac{d}{dh}\left(U^\dagger S\right) = i\,U^\dagger(B - B_h)\,S.$$

Per $h = 0$ si ha $U^\dagger S = I$. Integrando da 0 ad $h$ si ottiene

$$\Vert S - U\Vert = \Vert U^\dagger S - I\Vert \leq \int_0^h s\,\Vert [A, B]\Vert\,ds = \frac{h^2}{2}\,\Vert [A, B]\Vert.$$

Per più passi si usa l’identità

$$S^n - U^n = \sum_{k = 0}^{n-1} S^{n - 1 - k}\,(S - U)\,U^k,$$

nella quale tutti i termini tranne il primo e l’ultimo si elidono. Poiché $S$ e $U$ sono unitarie, ogni addendo ha allungamento massimo uguale a quello di $S - U$, e la somma non supera $n\Vert S - U\Vert$. Con $h = t/n$ risulta $n \cdot \frac{1}{2}(t/n)^2\Vert [A, B]\Vert$, che è il secondo membro della (9) della lezione.

La seconda parte vale per qualunque circuito. Se ciascuna di $n$ porte viene realizzata con un errore $\varepsilon$, l’errore complessivo non supera $n\varepsilon$: gli errori delle trasformazioni unitarie si accumulano al più in proporzione al loro numero, senza amplificarsi.
```

## Problema: Comporre due rotazioni {#due_rotazioni}

Si trovino l’asse e l’angolo della rotazione che si ottiene eseguendo prima un quarto di giro attorno a $x$ e poi un quarto di giro attorno a $z$. Si ripeta il calcolo nell’ordine inverso, e si scriva la formula generale.

```svolgimento
Con $\theta = \pi/2$ la (5) dà $(I - iX)/\sqrt{2}$ per la prima rotazione e $(I - iZ)/\sqrt{2}$ per la seconda. Il prodotto, scritto da destra a sinistra, è

$$\frac{(I - iZ)(I - iX)}{2} = \frac{I - iX - iZ - ZX}{2} = \frac{1}{2}\left(I - i(X + Y + Z)\right),$$

poiché $ZX = iY$. Si confronti con la (5): $\cos\frac{\theta}{2} = \frac{1}{2}$, e l’angolo è 120°; l’asse è la direzione $(1, 1, 1)$, la diagonale di un cubo, attorno alla quale un terzo di giro scambia fra loro i tre assi.

Nell’ordine inverso compare $XZ = -iY$, e il risultato è $\frac{1}{2}(I - i(X - Y + Z))$. L’angolo è lo stesso, e l’asse è $(1, -1, 1)$. La differenza fra i due risultati è il commutatore, che qui ha un aspetto geometrico: scambiando l’ordine l’asse si riflette rispetto al piano dei due assi di partenza.

Per rotazioni di angoli $\alpha$ attorno ad $\mathbf{a}$ e poi $\beta$ attorno a $\mathbf{b}$, la (6) della lezione dà un angolo $\gamma$ e un asse $\mathbf{c}$ tali che

$$\cos\frac{\gamma}{2} = \cos\frac{\alpha}{2}\cos\frac{\beta}{2} - \mathbf{a} \cdot \mathbf{b}\,\sin\frac{\alpha}{2}\sin\frac{\beta}{2},$$

$$\sin\frac{\gamma}{2}\,\mathbf{c} = \sin\frac{\alpha}{2}\cos\frac{\beta}{2}\,\mathbf{a} + \cos\frac{\alpha}{2}\sin\frac{\beta}{2}\,\mathbf{b} + \sin\frac{\alpha}{2}\sin\frac{\beta}{2}\;\mathbf{b} \times \mathbf{a}.$$

Che la composizione di due rotazioni sia una rotazione era stato stabilito da Leonhard Euler nel 1775. Le formule con gli angoli dimezzati sono di Olinde Rodrigues, che le pubblicò nel 1840, tre anni prima che William Rowan Hamilton scoprisse i quaternioni, dei quali esse contengono la regola di moltiplicazione. Le matrici $-iX$, $-iY$ e $-iZ$ soddisfano le stesse relazioni delle tre unità di Hamilton.
```

## Problema: Una serie che inganna {#serie_inganna}

Si calcoli $e^{-20}$ sommando la serie con numeri di sedici cifre significative, e si spieghi il risultato. Si proponga un procedimento migliore.

```svolgimento
I termini della serie sono $(-20)^k/k!$. In valore assoluto crescono finché $k$ è minore di 20, e il maggiore è $20^{20}/20!$, uguale a 43 milioni; poi diminuiscono. Il risultato esatto è $2{,}061 \cdot 10^{-9}$, sedici ordini di grandezza più piccolo.

Un calcolatore che conservi sedici cifre rappresenta il termine maggiore con un errore dell’ordine di $5 \cdot 10^{-9}$, superiore al numero cercato. I termini si cancellano fra loro quasi interamente, gli errori rimangono, e il programma che somma la serie fornisce $6{,}1 \cdot 10^{-9}$, tre volte il valore giusto. Aggiungere altri termini è inutile, perché quelli trascurati sono piccolissimi.

Si può calcolare $e^{20}$, i cui termini sono tutti positivi, e prenderne l’inverso. Per una matrice l’inversione può essere a sua volta imprecisa, e si preferisce la seconda delle (2): si calcola $e^{-20/64}$, per il quale basta una dozzina di termini che diminuiscono fin dal principio, e si eleva il risultato al quadrato sei volte. Si ottiene $2{,}061 \cdot 10^{-9}$ con quindici cifre esatte.

Per una matrice con autovalori molto diversi fra loro il fenomeno si presenta anche quando nessun elemento lo lascia prevedere, e il risultato errato può avere un aspetto plausibile. Nel caso di $-iHt$ i termini crescono allo stesso modo, fino a $e^{\Vert H\Vert t}$, benché il risultato abbia allungamento 1. I simulatori classici suddividono perciò il tempo in intervalli brevi, proprio come la (8).
```
