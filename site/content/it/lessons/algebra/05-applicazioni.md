---
titolo: Applicazioni lineari e commutatori
obiettivo: Descrivere una trasformazione lineare con una matrice, distinguere ciò che dipende dalla base da ciò che ne è indipendente e misurare quanto conti l’ordine di due operazioni.
simbolo: circuito
fonti: J. J. Sylvester, Additions to the Articles «On a New Class of Theorems», 1850 | A. Cayley, A Memoir on the Theory of Matrices, 1858 | M. Born, P. Jordan, Zur Quantenmechanik, 1925 | A. Wintner, The Unboundedness of Quantum-Mechanical Matrices, 1947 | H. Wielandt, Über die Unbeschränktheit der Operatoren der Quantenmechanik, 1949 | V. Strassen, Gaussian Elimination is Not Optimal, 1969 | N. J. Higham, Cayley, Sylvester, and Early Matrix Theory, 2008 | M. Shapiro, N. Preguiça, C. Baquero, M. Zawirski, Conflict-free Replicated Data Types, 2011 | Lay, §§1.8, 1.9, 2.1–2.4, 3.1–3.3, 5.4 | Zee, pp. 9–19, 25
---
Il termine matrice fu introdotto da James Joseph Sylvester nel 1850 per indicare una tabella dalla quale si ricavano determinanti. Otto anni più tardi Arthur Cayley, che con Sylvester condivideva la professione legale e gli interessi matematici, trattò le tabelle come quantità autonome, da sommare e da moltiplicare, e ne ricavò la regola del prodotto dalla composizione di due sostituzioni lineari. Fin dalle prime pagine della memoria egli avvertì che due matrici, in generale, non si possono scambiare, circostanza che per molti decenni apparve una particolarità del calcolo. Nel 1925 essa assunse un’importanza primaria in una teoria fisica, quando Max Born riconobbe nelle regole di Werner Heisenberg il prodotto di matrici, e nella dipendenza dall’ordine la condizione che sostituiva quelle di Bohr.

La lezione espone la corrispondenza fra trasformazioni e matrici, e giunge al commutatore, la grandezza che misura la differenza fra i due ordini. Se ne trarrà, alla fine, che la relazione fra posizione e quantità di moto non può essere realizzata con matrici finite, e che occorre passare agli spazi di funzioni della lezione successiva.

## Trasformazioni e matrici {#matrici}

Una funzione $A$, che associa a ogni vettore di uno spazio un vettore dello stesso spazio o di un altro, si dice **lineare** se conserva le combinazioni:

$$A(a\mathbf{u} + b\mathbf{w}) = a\,A\mathbf{u} + b\,A\mathbf{w}.$$

Le rotazioni del piano attorno all’origine, le proiezioni, la derivazione di un polinomio sono lineari; una traslazione non lo è, dal momento che sposta il vettore nullo. La condizione è assai restrittiva: se $\mathbf{e}_1, \ldots, \mathbf{e}_n$ è una base, i vettori $A\mathbf{e}_1, \ldots, A\mathbf{e}_n$ determinano l’intera trasformazione, perché l’immagine di ogni altro vettore ne è una combinazione con coefficienti noti. Scrivendo ciascuna immagine nella base si ottengono $n^2$ numeri,

$$A\mathbf{e}_k = \sum_{j=1}^{n} A_{jk}\,\mathbf{e}_j,$$

che si dispongono in una matrice, mettendo nella colonna $k$ le coordinate dell’immagine di $\mathbf{e}_k$. Se la base è ortonormale, moltiplicando per $\bra{e_j}$ si ricava $A_{jk} = \bra{e_j}A\ket{e_k}$, e per la relazione di completezza la trasformazione si ricompone nella forma $A = \sum_{jk} A_{jk}\ket{e_j}\bra{e_k}$.

Un esempio diverso dalle rotazioni è la derivazione. Nello spazio dei polinomi di grado non superiore a 2, con la base $1, x, x^2$, le derivate dei tre elementi sono $0$, $1$ e $2x$, e la matrice corrispondente è

$$D = \pmatrix{0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0}.$$

Un’operazione del calcolo infinitesimale si riduce così a un prodotto fra tabelle, a condizione che lo spazio abbia dimensione finita.

## La composizione {#composizione}

Se si applica prima $A$ e poi $B$, l’effetto complessivo $B(A\mathbf{u})$ è ancora lineare, e la sua matrice si trova sviluppando $B(A\mathbf{e}_k)$ con la (2):

$$(BA)_{jk} = \sum_{l=1}^{n} B_{jl}\,A_{lk}.$$

La regola del prodotto riga per colonna è dunque una conseguenza della composizione, e l’ordine di scrittura ne conserva la traccia, poiché la trasformazione eseguita per prima è quella scritta a destra, accanto al vettore. In un circuito quantistico, che si legge da sinistra a destra, le stesse operazioni compaiono nell’ordine opposto.

Il prodotto è associativo, mentre lo scambio dei fattori conduce di solito a un risultato diverso. Una rotazione di un quarto di giro seguita da un allungamento in direzione orizzontale produce una figura alta e larga in proporzioni differenti da quelle che si ottengono allungando prima e ruotando poi.

```figura nome=successione
Una rotazione di 90° e un allungamento orizzontale nel rapporto 1,8, applicati allo stesso triangolo nei due ordini.
```

## Il determinante {#determinante}

Una matrice reale del piano trasforma il quadrato costruito sui vettori della base in un parallelogramma, i cui lati sono le due colonne. L’area, con segno negativo quando la trasformazione scambia i due versi di rotazione, è il **determinante**:

$$\det\pmatrix{a & b \\ c & d} = ad - bc.$$

Poiché ogni figura si può suddividere in quadrati piccoli a piacere, tutte le aree vengono moltiplicate per lo stesso fattore. Ne segue che $\det(BA) = \det B\,\det A$, proprietà che si estende a matrici di ordine qualsiasi, dove il determinante esprime il rapporto fra i volumi; la definizione generale e la dimostrazione si trovano in Lay, §§3.1–3.3.

```figura nome=determinante
Il quadrato unitario e la sua immagine per tre matrici. L’area dell’immagine è il determinante.
```

Quando il determinante si annulla l’immagine si riduce a un segmento, vettori diversi hanno la stessa immagine, e la trasformazione non si può invertire; nel caso contrario l’inversa esiste, ed è essa stessa lineare. La condizione $\det(A - \lambda I) = 0$, sulla quale si fonda la lezione 7, esprime perciò il fatto che $A - \lambda I$ annulla qualche vettore diverso da zero.

## Ciò che dipende dalla base {#base}

Una stessa trasformazione è rappresentata da matrici diverse in basi diverse. Se $B$ è la matrice che ha per colonne i vettori della nuova base, le coordinate vecchie si ottengono dalle nuove moltiplicando per $B$, e la trasformazione diventa

$$A' = B^{-1}AB.$$

Il cambiamento di base lascia invariato il determinante, per la regola del prodotto, dato che $\det B^{-1}$ e $\det B$ sono inversi l’uno dell’altro, e lascia invariata la **traccia**, la somma degli elementi diagonali. Per due matrici qualsiasi si ha infatti

$$\text{Tr}(AB) = \sum_{j,k} A_{jk}B_{kj} = \sum_{k,j} B_{kj}A_{jk} = \text{Tr}(BA),$$

e quindi $\text{Tr}(B^{-1}AB) = \text{Tr}(ABB^{-1}) = \text{Tr}\,A$. Grandezze che non mutano con la descrizione possono avere un significato fisico, mentre un singolo elemento di matrice lo acquista soltanto quando la base è fissata da un apparecchio.

## L’aggiunta {#aggiunta}

In uno spazio con prodotto scalare a ogni matrice $A$ corrisponde una sola matrice $A^\dagger$, detta **aggiunta**, che soddisfa per ogni coppia di vettori

$$\bra{\phi}A\ket{\psi} = \bra{\psi}A^\dagger\ket{\phi}^*.$$

Scegliendo per i due vettori gli elementi di una base ortonormale si trova $(A^\dagger)_{kj} = A_{jk}^*$, vale a dire che l’aggiunta si ricava trasponendo la tabella e coniugandone gli elementi. L’aggiunta di un prodotto è il prodotto delle aggiunte nell’ordine inverso, $(AB)^\dagger = B^\dagger A^\dagger$. Due famiglie avranno una funzione particolare: le matrici **hermitiane**, per le quali $A^\dagger = A$, rappresenteranno le grandezze misurabili, e quelle **unitarie**, per le quali $A^\dagger = A^{-1}$, l’evoluzione degli stati.

## Il commutatore {#commutatore}

La differenza fra i due ordini di composizione si chiama **commutatore**:

$$[A, B] = AB - BA.$$

Quando è nullo le due trasformazioni si possono scambiare, e si dice che commutano. Dalla definizione discendono, sviluppando i prodotti, le regole

$$[A, B] = -[B, A], \quad [A, BC] = [A, B]\,C + B\,[A, C], \quad [A, [B, C]] + [B, [C, A]] + [C, [A, B]] = 0.$$

Le stesse regole valgono per le parentesi di Poisson, e questa coincidenza permise a Paul Dirac di trasportare i calcoli della meccanica classica in quella quantistica. Occorre soltanto conservare l’ordine dei fattori nella seconda regola, precauzione superflua per le funzioni.

Il caso più semplice è fornito dalle tre **matrici di Pauli**, che descrivono le grandezze misurabili di un qubit:

$$X = \pmatrix{0 & 1 \\ 1 & 0}, \quad Y = \pmatrix{0 & -i \\ i & 0}, \quad Z = \pmatrix{1 & 0 \\ 0 & -1}.$$

Si verifica con un prodotto diretto che

$$[X, Y] = 2iZ, \quad [Y, Z] = 2iX, \quad [Z, X] = 2iY.$$

Confrontando queste relazioni con quelle ricavate nella lezione 1 di Meccanica per le componenti del momento angolare si riconosce la medesima struttura, a meno del fattore $2i$. Un qubit possiede perciò l’algebra di un oggetto che ruota nello spazio a tre dimensioni, e la lezione 10 di Meccanica ne spiegherà la ragione.

Con le porte Z e H l’effetto dell’ordine si può riconoscere geometricamente, perché entrambe sono riflessioni: la prima lascia invariata la direzione di $\ket{0}$, la seconda quella inclinata di 22,5°. La composizione di due riflessioni è una rotazione di un angolo doppio di quello compreso fra i due assi, percorso dal primo asse verso il secondo, e scambiandole si ruota nel verso opposto. A partire da $\ket{0}$ si raggiunge in un caso $\ket{+}$, nell’altro $\ket{-}$.

```figura nome=specchi
Due riflessioni applicate allo stesso vettore nei due ordini. Gli assi sono a 0° e a 22,5°.
```

```esempio vista=spheres
// Applica le stesse due porte in ordine diverso a due qubit che partono dallo stesso stato.

// Il primo qubit riceve prima Z e poi H.
qubit a;
// Il secondo riceve prima H e poi Z.
qubit b;
// La porta Z lascia invariato lo stato 0.
z a;
// La porta H lo trasforma nello stato +.
h a;
// Qui la porta H agisce per prima, e produce ugualmente lo stato +.
h b;
// La porta Z lo trasforma nello stato −.
z b;
// Porta lo stato + in 0, in modo che la differenza diventi leggibile.
h a;
// Porta lo stato − in 1.
h b;
```
```uscita
01 1
```

## Un limite delle matrici finite {#limite}

Nello spazio di tutti i polinomi si considerino la derivazione $D$ e la moltiplicazione per la variabile, indicata con $M$. Per ogni polinomio $q$ la regola della derivata di un prodotto dà

$$[D, M]\,q = \frac{d}{dx}(xq) - x\,\frac{dq}{dx} = q,$$

e il commutatore è la trasformazione identica. Si cerchi ora di rappresentare la relazione con matrici di ordine $n$. La traccia del primo membro è nulla per la (7), mentre quella dell’identità è $n$: le due condizioni sono incompatibili. Lo spazio dei polinomi sfugge all’argomento perché ha dimensione infinita, e perché la moltiplicazione per $x$ ne aumenta il grado senza limite.

Se si tronca lo spazio ai polinomi di grado minore di $n$, ponendo uguale a zero il prodotto $x \cdot x^{n-1}$, il commutatore resta uguale a 1 su tutti gli elementi della base tranne l’ultimo, sul quale vale $-(n - 1)$. L’errore non viene eliminato aumentando $n$; esso si sposta verso i gradi più alti e cresce in modo da compensare esattamente tutti gli altri. La sesta lezione della parte storica ne ha mostrato il corrispettivo per la posizione e la quantità di moto di un oscillatore.

Aurel Wintner nel 1947 e Helmut Wielandt nel 1949 dimostrarono un risultato più forte. Anche in dimensione infinita la relazione $[A, B] = cI$, con $c$ diverso da zero, è impossibile se entrambe le trasformazioni sono limitate, cioè se nessuna delle due può allungare un vettore oltre un multiplo fissato della sua lunghezza. L’argomento di Wielandt occupa poche righe ed è riportato nell’ultimo esercizio. Se ne conclude che nella meccanica quantistica la posizione e la quantità di moto debbono poter assumere valori arbitrariamente grandi, e che un registro di qubit può soltanto approssimarle in un intervallo.

## Il corrispettivo classico {#classico}

Il prodotto di due matrici di ordine $n$ calcolato con la (4) richiede $n^3$ moltiplicazioni. Volker Strassen mostrò nel 1969 che due matrici di ordine 2 si possono moltiplicare con sette prodotti invece di otto, e che applicando il procedimento ai blocchi il costo diventa proporzionale a $n^{2{,}81}$; da allora l’esponente è stato ridotto più volte, e si ignora quale sia il minimo. L’associatività ha un’importanza pratica anche maggiore, perché per applicare a un vettore il prodotto di molte matrici conviene procedere da destra a sinistra, con $n^2$ operazioni per ogni fattore, invece di moltiplicare fra loro le matrici. Un simulatore di circuiti quantistici opera in questo modo, e poiché ogni porta agisce su pochi qubit il costo per porta si riduce a un multiplo di $2^q$, dove $q$ è il numero dei qubit.

La commutatività trova impiego anche nei sistemi distribuiti. Quando le copie di uno stesso documento ricevono modifiche da più persone, i messaggi possono arrivare in ordini diversi, e per ottenere lo stesso risultato occorre un accordo preventivo oppure la certezza che le operazioni si possano scambiare. Marc Shapiro e i suoi collaboratori definirono nel 2011 strutture di dati nelle quali tutte le modifiche simultanee commutano, e le copie convergono senza coordinamento. Nei circuiti quantistici si può scambiare l’ordine di due porte consecutive che commutano. I compilatori sfruttano questa libertà per ridurre la profondità del circuito. Nel modello a strati della lezione 3.1 si possono eseguire nello stesso passo soltanto porte che agiscono su qubit disgiunti. Per esempio, Z e S sullo stesso qubit commutano e si possono fondere in una sola porta, ma come operazioni distinte occupano due passi.

## Problema: Due riflessioni {#riflessioni}

La riflessione del piano rispetto a una retta inclinata di un angolo $\alpha$ ha matrice

$$F_\alpha = \pmatrix{\cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha}.$$

Si dimostri che la composizione di due riflessioni è una rotazione, si calcoli il commutatore e si stabilisca quando esse commutano. Si dica che cosa si ottiene applicando $n$ volte la coppia Z, H allo stato $\ket{0}$.

```svolgimento
Moltiplicando e usando le formule di addizione,

$$F_\beta F_\alpha = \pmatrix{\cos 2(\beta - \alpha) & -\sin 2(\beta - \alpha) \\ \sin 2(\beta - \alpha) & \cos 2(\beta - \alpha)},$$

che è la rotazione di $2(\beta - \alpha)$. Scambiando le riflessioni l’angolo cambia segno. La differenza fra i due prodotti è

$$[F_\beta, F_\alpha] = 2\sin 2(\beta - \alpha)\,\pmatrix{0 & -1 \\ 1 & 0}.$$

Il commutatore si annulla quando $2(\beta - \alpha)$ è un multiplo di $\pi$, cioè quando le due rette coincidono oppure sono perpendicolari. Nel secondo caso entrambi i prodotti sono la rotazione di mezzo giro.

La matrice Z è $F_0$, e H è $F_{\pi/8}$, come si vede sostituendo $\cos(\pi/4) = \sin(\pi/4) = 1/\sqrt{2}$. La composizione HZ ruota quindi di 45°. Dopo $n$ applicazioni lo stato ha ruotato di $45n$ gradi rispetto a $\ket{0}$, e la probabilità di leggere 1 è $\sin^2(45°\,n)$: vale $1/2$, $1$, $1/2$, $0$ per $n = 1, 2, 3, 4$.

Sullo stesso fatto si fonda, nel modulo 6, l’algoritmo di Grover, nel quale ogni iterazione è composta di due riflessioni, rispetto a due rette che formano un angolo piccolo, il cui prodotto ruota lo stato di un angolo costante verso la soluzione.
```

## Problema: La base di Pauli {#base_pauli}

Si dimostri che le matrici $I$, $X$, $Y$ e $Z$ sono una base dello spazio delle matrici complesse di ordine 2, e si trovi una formula per le coordinate. Si determinino poi tutte le matrici che commutano sia con $X$ sia con $Z$.

```svolgimento
Lo spazio ha dimensione 4, quanti sono gli elementi di una tabella, e basta mostrare che le quattro matrici sono indipendenti. Una combinazione $aI + bX + cY + dZ$ è la matrice

$$\pmatrix{a + d & b - ic \\ b + ic & a - d}.$$

Se è nulla, dagli elementi diagonali si ricava $a = d = 0$ e dagli altri $b = c = 0$.

Per le coordinate si osservi che il quadrato di ogni matrice di Pauli è $I$, con traccia 2, che il prodotto di due matrici di Pauli diverse è proporzionale alla terza, e che $X$, $Y$ e $Z$ hanno traccia nulla. Se $A = aI + bX + cY + dZ$, moltiplicando per una delle quattro matrici e prendendo la traccia resta un solo termine:

$$a = \frac{\text{Tr}\,A}{2}, \quad b = \frac{\text{Tr}(XA)}{2}, \quad c = \frac{\text{Tr}(YA)}{2}, \quad d = \frac{\text{Tr}(ZA)}{2}.$$

Le quattro matrici sono dunque ortogonali rispetto al prodotto scalare $\text{Tr}(A^\dagger B)$. Per la porta H le coordinate sono $0$, $1/\sqrt{2}$, $0$ e $1/\sqrt{2}$, cioè $H = (X + Z)/\sqrt{2}$.

Si imponga ora che $A$ commuti con $Z$. Il termine in $I$ e quello in $Z$ non danno contributo, e resta

$$[Z, A] = b\,[Z, X] + c\,[Z, Y] = 2ib\,Y - 2ic\,X = 0,$$

da cui $b = c = 0$. Se $A = aI + dZ$ commuta anche con $X$, si ha $[X, A] = d\,[X, Z] = -2id\,Y = 0$, e quindi $d = 0$. Le sole matrici che commutano con entrambe sono i multipli dell’identità.

Un errore su un qubit che commuti con entrambe è quindi privo di effetti, e per questa ragione i codici correttori possono limitarsi a controllare le due basi di Z e di X.
```

## Problema: L’argomento di Wielandt {#wielandt}

La **norma** $\Vert A\Vert$ di una trasformazione è il massimo allungamento che essa produce su vettori di lunghezza 1, e soddisfa $\Vert AB\Vert \leq \Vert A\Vert\,\Vert B\Vert$ e $\Vert A + B\Vert \leq \Vert A\Vert + \Vert B\Vert$. Si dimostri che due trasformazioni con norma finita non possono soddisfare $[A, B] = cI$ con $c$ diverso da zero.

```svolgimento
Si supponga che la relazione valga. La seconda regola del commutatore dà, per ogni intero positivo $n$,

$$[A^n, B] = nc\,A^{n-1}.$$

Per $n = 1$ è l’ipotesi. Se vale per $n$, allora

$$[A^{n+1}, B] = A\,[A^n, B] + [A, B]\,A^n = nc\,A^n + c\,A^n = (n + 1)c\,A^n.$$

Si prendano le norme. Il primo membro è $A^nB - BA^n$, e

$$n|c|\,\Vert A^{n-1}\Vert \leq 2\,\Vert A^n\Vert\,\Vert B\Vert \leq 2\,\Vert A^{n-1}\Vert\,\Vert A\Vert\,\Vert B\Vert.$$

Se $\Vert A^{n-1}\Vert$ è diverso da zero si può dividere, e si ottiene $n|c| \leq 2\,\Vert A\Vert\,\Vert B\Vert$. Il primo membro cresce senza limite con $n$ e il secondo è fisso, il che è una contraddizione.

Resta il caso in cui $A^{n-1}$ sia nulla per qualche $n$. Si prenda il più piccolo intero $k$ per il quale $A^k = 0$. La relazione dimostrata dà $kc\,A^{k-1} = [A^k, B] = 0$, e quindi $A^{k-1} = 0$, contro la scelta di $k$; per $k = 1$ si avrebbe $A = 0$, che è incompatibile con l’ipotesi.

L’argomento non fa uso della dimensione, e applicato alla posizione e alla quantità di moto porta a concludere che almeno una delle due deve essere illimitata; in effetti lo sono entrambe.
```
