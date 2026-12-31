---
titolo: Applicazioni lineari e commutatori
obiettivo: Costruire la matrice di un operatore in basi diverse e stabilire mediante il commutatore se due trasformazioni si possano eseguire in ordine inverso.
simbolo: circuito
fonti: J. J. Sylvester, Additions to the Articles «On a New Class of Theorems», 1850 | A. Cayley, A Memoir on the Theory of Matrices, 1858 | M. Born, P. Jordan, Zur Quantenmechanik, 1925 | A. Wintner, The Unboundedness of Quantum-Mechanical Matrices, 1947 | H. Wielandt, Über die Unbeschränktheit der Operatoren der Quantenmechanik, 1949 | V. Strassen, Gaussian Elimination is Not Optimal, 1969 | N. J. Higham, Cayley, Sylvester, and Early Matrix Theory, 2008 | M. Shapiro, N. Preguiça, C. Baquero, M. Zawirski, Conflict-free Replicated Data Types, 2011 | Lay, §§1.8, 1.9, 2.1–2.4, 3.1–3.3, 5.4 | Zee, pp. 9–19, 25
---
La traslazione ciclica della lezione A.4 permuta le coordinate di una successione nella base canonica e moltiplica ciascuna coordinata per un fattore di fase nella base di Fourier. A una stessa applicazione lineare corrispondono così una matrice di permutazione e una matrice diagonale. La legge generale che consente di passare dall’una all’altra permette anche di dimostrare che la traccia e il determinante sono indipendenti dalla base scelta.

Nel 1850 James Joseph Sylvester introdusse il termine *matrice* per indicare una tabella dalla quale si potevano estrarre determinanti. Otto anni più tardi Arthur Cayley ricavò la regola del prodotto di due matrici componendo due sostituzioni lineari e osservò che il risultato dipende in generale dal loro ordine. Nel 1925 Max Born riconobbe il prodotto matriciale nella regola di moltiplicazione introdotta da Werner Heisenberg per le grandezze quantistiche. Nella memoria che Born pubblicò con Pascual Jordan la differenza fra i prodotti della posizione e della quantità di moto, presi nei due ordini, compare nella condizione di quantizzazione.

## La matrice di un’applicazione lineare {#matrici}

Un’applicazione $A$ fra due spazi vettoriali sullo stesso campo si dice **lineare** se per ogni coppia di vettori del primo spazio e per ogni coppia di scalari vale la relazione

$$A(a\mathbf{u} + b\mathbf{w}) = a\,A\mathbf{u} + b\,A\mathbf{w}.$$

Una rotazione del piano attorno all’origine, la proiezione ortogonale su un sottospazio e la derivazione di un polinomio soddisfano la (1). Fra le operazioni che prendono il nome di traslazione occorre distinguere due casi. Nel piano, aggiungere a ogni punto uno stesso vettore non nullo sposta l’origine, che per la (1) deve rimanere fissa. La traslazione ciclica di una successione si limita a permutarne le componenti e conserva perciò sia le somme sia i prodotti per uno scalare.

Per un operatore lineare di uno spazio in sé, fissata una base $\mathbf{e}_1, \ldots, \mathbf{e}_n$, basta conoscere le immagini $A\mathbf{e}_1, \ldots, A\mathbf{e}_n$ dei vettori della base. Per la (1), infatti, ogni combinazione lineare viene trasformata nella combinazione delle immagini con gli stessi coefficienti. Lo sviluppo di queste immagini nella base scelta determina i $n^2$ elementi della matrice dell’operatore secondo la formula

$$A\mathbf{e}_k = \sum_{j=1}^{n} A_{jk}\,\mathbf{e}_j,$$

dove la colonna di indice $k$ contiene le coordinate dell’immagine di $\mathbf{e}_k$. In una base ortonormale, moltiplicando la (2) a sinistra per $\bra{e_j}$, si ottiene $A_{jk} = \bra{e_j}A\ket{e_k}$. Dalla relazione di completezza della lezione A.3 segue quindi la rappresentazione $A = \sum_{jk} A_{jk}\ket{e_j}\bra{e_k}$.

Nello spazio dei polinomi di grado al più due, si scelga la base $1, x, x^2$. Poiché le derivate dei tre elementi sono rispettivamente $0$, $1$ e $2x$, disponendo le coordinate di queste derivate in colonna si ottiene la matrice

$$D = \pmatrix{0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0}.$$

La prima colonna è nulla perché si è derivata una costante, mentre il 2 nell’ultima colonna occupa la seconda riga perché la derivata del termine quadratico è di primo grado.

## La composizione degli operatori e l’ordine dei fattori {#composizione}

Applicando a un vettore prima l’operatore $A$ e poi l’operatore $B$ si ottiene $B(A\mathbf{u})$. Sviluppando $B(A\mathbf{e}_k)$ mediante la (2) e raccogliendo i coefficienti di ciascun vettore della base, si trova

$$(BA)_{jk} = \sum_{l=1}^{n} B_{jl}\,A_{lk}.$$

La (4) esprime la regola del prodotto riga per colonna. In un circuito quantistico la prima porta si trova a sinistra nel disegno. La matrice che la rappresenta va invece scritta a destra nel prodotto, perché è da quel lato che comincia l’applicazione dei fattori al vettore di stato.

L’associatività del prodotto discende da quella della composizione, poiché raggruppare in due modi diversi tre applicazioni successive lascia invariato il loro ordine. Scambiare due fattori può invece modificare il risultato. Una dilatazione orizzontale seguita da una rotazione di 90° allunga i segmenti inizialmente orizzontali, mentre la stessa dilatazione eseguita dopo la rotazione allunga quelli inizialmente verticali.

```figura nome=successione
A sinistra si ruota il triangolo di 90° e si dilata la figura in orizzontale di un fattore 1,8. A destra si inverte l’ordine delle operazioni. Le due immagini finali hanno larghezze diverse, rispettivamente 1,26 e 0,7, e la stessa area.
```

## Il determinante e l’area orientata {#determinante}

Le colonne di una matrice reale di ordine due sono le immagini dei vettori della base canonica. Il quadrato unitario si trasforma quindi nel parallelogramma che ha per lati le due colonne. La sua area, presa con segno positivo se i lati conservano l’orientamento della base e negativo se lo invertono, è il **determinante** della matrice e si calcola con la formula

$$\det\pmatrix{a & b \\ c & d} = ad - bc.$$

Sostituendo nella (5) le componenti di due vettori si ottiene l’area orientata del parallelogramma che essi generano. Se si applica a entrambi una stessa trasformazione lineare, lo sviluppo dei prodotti mostra che l’area orientata viene moltiplicata per il determinante della trasformazione. Per due trasformazioni successive si ricava quindi $\det(BA) = \det B\,\det A$. La proprietà vale anche per matrici complesse di ordine qualsiasi, come si dimostra in Lay, §§3.1–3.3.

```figura nome=determinante
Le frecce indicano nell’ordine la prima e la seconda colonna della matrice. Nelle prime due immagini i determinanti valgono 1,5 e −1,36. Nella terza le colonne sono parallele e il parallelogramma si riduce a un segmento.
```

Se le colonne sono linearmente dipendenti, il parallelogramma ha area nulla. Esiste allora una combinazione lineare delle colonne che dà il vettore nullo con coefficienti non tutti nulli. Presi nell’ordine, questi coefficienti formano un vettore diverso da zero che la matrice manda nell’origine. La trasformazione assegna dunque la stessa immagine a quel vettore e al vettore nullo.

In dimensione finita una matrice quadrata è invertibile se e solo se il suo determinante è diverso da zero. La condizione $\det(A - \lambda I) = 0$, che si userà nella lezione A.7, equivale perciò a richiedere che $A - \lambda I$ annulli almeno un vettore non nullo.

## Traccia e determinante nel cambiamento di base {#base}

Sia $B$ la matrice le cui colonne esprimono i vettori della nuova base nelle coordinate originarie. Moltiplicando per $B$ la colonna delle nuove coordinate di un vettore si ottengono le sue coordinate nella base in cui è nota la matrice dell’operatore. Dopo aver applicato questa matrice occorre esprimere il risultato nella nuova base mediante la trasformazione inversa. Scrivendo i tre fattori nell’ordine prescritto dalla (4) si ottiene

$$A' = B^{-1}AB.$$

Per la regola del prodotto il determinante rimane invariato, poiché $\det B^{-1}$ e $\det B$ sono reciproci. Anche la **traccia**, definita come somma degli elementi della diagonale principale, ha lo stesso valore in ogni base. Per due matrici quadrate dello stesso ordine si ha infatti

$$\text{Tr}(AB) = \sum_{j,k} A_{jk}B_{kj} = \sum_{k,j} B_{kj}A_{jk} = \text{Tr}(BA),$$

da cui, raggruppando gli ultimi due fattori della (6), si ricava $\text{Tr}(B^{-1}AB) = \text{Tr}(ABB^{-1}) = \text{Tr}\,A$. Si può quindi calcolare la traccia nella base in cui la matrice è più semplice, per esempio nella base di Fourier per gli operatori che commutano con la traslazione ciclica.

## L’operatore aggiunto in una base ortonormale {#aggiunta}

In uno spazio di dimensione finita con prodotto scalare, a ogni operatore $A$ si associa un unico operatore $A^\dagger$, detto **aggiunto**, definito dalla condizione che per ogni coppia di vettori valga l’uguaglianza

$$\bra{\phi}A\ket{\psi} = \bra{\psi}A^\dagger\ket{\phi}^*.$$

Scegliendo come vettori due elementi di una base ortonormale si trova $(A^\dagger)_{kj} = A_{jk}^*$. L’uguaglianza determina tutti gli elementi della matrice aggiunta, che si ottiene trasponendo la matrice iniziale e coniugandone gli elementi. Per la linearità nel secondo argomento e l’antilinearità nel primo, la (8) vale allora per qualsiasi coppia di vettori.

Applicando due volte la (8) si vede che il passaggio all’aggiunto inverte l’ordine dei fattori, ossia $(AB)^\dagger = B^\dagger A^\dagger$. In meccanica quantistica le matrici **hermitiane**, caratterizzate da $A^\dagger = A$, rappresentano le grandezze osservabili in dimensione finita. Le matrici **unitarie**, per le quali $A^\dagger = A^{-1}$, conservano il prodotto scalare e descrivono l’evoluzione di un sistema isolato.

## Il commutatore e le matrici di Pauli {#commutatore}

La differenza fra i prodotti di due operatori presi nei due ordini definisce il loro **commutatore**

$$[A, B] = AB - BA.$$

I due operatori commutano se il commutatore è nullo, ossia se le due composizioni coincidono su ogni vettore dello spazio. Sviluppando i prodotti nella (9) e cancellando i termini uguali di segno opposto si ricavano le identità

$$[A, B] = -[B, A], \quad [A, BC] = [A, B]\,C + B\,[A, C], \quad [A, [B, C]] + [B, [C, A]] + [C, [A, B]] = 0.$$

L’antisimmetria, la regola di derivazione di un prodotto e l’identità di Jacobi espresse dalla (10) valgono anche per le parentesi di Poisson della meccanica classica. Paul Dirac si servì di questa corrispondenza per formulare le equazioni del moto quantistiche. Nel passaggio dalle funzioni classiche agli operatori occorre conservare l’ordine dei fattori nella seconda identità.

Per un qubit, tre esempi di osservabili sono dati dalle **matrici di Pauli**

$$X = \pmatrix{0 & 1 \\ 1 & 0}, \quad Y = \pmatrix{0 & -i \\ i & 0}, \quad Z = \pmatrix{1 & 0 \\ 0 & -1}.$$

Il prodotto della prima matrice per la seconda è la terza moltiplicata per l’unità immaginaria, mentre il prodotto nell’ordine inverso ha segno opposto. Ripetendo il calcolo per le altre due coppie si trova

$$[X, Y] = 2iZ, \quad [Y, Z] = 2iX, \quad [Z, X] = 2iY.$$

A meno del fattore $2i$, le relazioni (12) hanno la stessa forma delle parentesi di Poisson fra le componenti del momento angolare, calcolate nel problema conclusivo della lezione M.1. Nella lezione M.10 le stesse relazioni determinano le proprietà dello spin.

Nel piano delle ampiezze reali, le porte Z e H agiscono come riflessioni. L’asse della prima coincide con la direzione di $\ket{0}$, quello della seconda è inclinato di 22,5° rispetto al primo. Come si dimostra nel primo problema, la composizione ruota il vettore di un angolo doppio di quello fra gli assi, nel verso che va dal primo al secondo. A partire da $\ket{0}$, applicando prima Z e poi H si ottiene $\ket{+}$, mentre nell’ordine inverso si ottiene $\ket{-}$.

Nel programma si applicano Z e poi H al primo qubit e si inverte l’ordine delle due porte sul secondo. Poiché entrambi partono dallo stato zero si ottengono, rispettivamente, gli stati più e meno. Le porte H finali permettono di distinguerli con certezza nella base di calcolo. Nell’ordine dei registri `a` e `b` si legge quindi 01.

```figura nome=specchi
Il vettore iniziale forma un angolo di 50° con l’orizzontale. A sinistra la prima riflessione avviene rispetto all’asse orizzontale e la rotazione complessiva porta il vettore a 95°. A destra si comincia dall’asse inclinato di 22,5° e si arriva a 5°.
```

```esempio vista=spheres
// Il circuito confronta le composizioni HZ e ZH mediante due qubit.

// Il qubit a è inizialmente nello stato zero.
qubit a;
// Anche il qubit b è nello stato zero.
qubit b;
// La porta Z lascia invariato lo stato iniziale di a.
z a;
// La porta H prepara lo stato più sul qubit a.
h a;
// Sul qubit b la porta H agisce per prima e prepara lo stato più.
h b;
// La porta Z cambia il segno della seconda ampiezza e produce lo stato meno.
z b;
// La porta H trasforma lo stato più di a nello stato zero.
h a;
// La stessa porta trasforma lo stato meno di b nello stato uno.
h b;
```
```uscita
01 1
```

## La traccia del commutatore e il troncamento della base {#limite}

Nello spazio di tutti i polinomi si considerino la derivazione $D$ e l’operatore $M$ che moltiplica un polinomio per la variabile. Per ogni polinomio $q$, applicando la regola di derivazione del prodotto si ottiene

$$[D, M]\,q = \frac{d}{dx}(xq) - x\,\frac{dq}{dx} = q,$$

per cui il commutatore coincide con l’identità. Se i due operatori fossero rappresentati da matrici di ordine $n$, la traccia del commutatore sarebbe nulla per la (7), mentre quella dell’identità sarebbe $n$. In effetti lo spazio dei polinomi ha dimensione infinita, poiché le successive moltiplicazioni della costante 1 per $x$ generano le potenze della variabile, che sono linearmente indipendenti.

Si restringa ora lo spazio ai polinomi di grado inferiore a $n$. Perché la moltiplicazione per la variabile dia ancora un elemento dello spazio, si pone convenzionalmente $x \cdot x^{n-1}$ uguale a zero. Sui monomi di grado inferiore al massimo il commutatore continua ad agire come l’identità.

Sull’ultimo monomio, invece, la moltiplicazione seguita dalla derivazione dà zero, mentre derivando prima di moltiplicare si ottiene il monomio stesso moltiplicato per il suo grado. L’ultimo elemento diagonale del commutatore vale quindi $-(n - 1)$ e compensa esattamente la somma dei precedenti. Al crescere di $n$ lo scarto si sposta verso i gradi più alti, come accade per i livelli dell’oscillatore nella lezione O.6.

Un operatore si dice **limitato** se la norma dell’immagine di ogni vettore è al più un multiplo fisso della norma del vettore. Aurel Wintner nel 1947 e Helmut Wielandt nel 1949 dimostrarono che neppure in dimensione infinita due operatori limitati definiti su tutto lo spazio possono soddisfare $[A, B] = cI$ con $c$ diverso da zero.

La dimostrazione di Wielandt, svolta nell’ultimo problema, richiede soltanto le proprietà della norma. Per la posizione e la quantità di moto sulla retta si può verificare direttamente che entrambi gli operatori sono illimitati. La lezione successiva chiarisce su quali funzioni sia definito ciascun operatore e su quali si possa calcolarne il commutatore.

## Costo del prodotto di matrici e riordinamento delle porte {#classico}

Per due matrici di ordine $n$ il calcolo diretto della (4) richiede $n^3$ moltiplicazioni. Nel 1969 Volker Strassen mostrò che per due matrici di ordine due bastano sette prodotti e che, applicando ricorsivamente la scomposizione a matrici divise in quattro blocchi, si ottiene un costo che cresce all’incirca come $n^{2{,}81}$. Altri algoritmi hanno poi ridotto l’esponente, del quale si ignora il valore ottimale.

Quando interessa soltanto l’azione del prodotto su un vettore, l’associatività permette di applicare le matrici una alla volta, a partire da destra, con $n^2$ moltiplicazioni per ogni matrice densa. In un simulatore che conserva tutte le ampiezze, una porta su un numero fisso di qubit agisce separatamente su gruppi di ampiezze di dimensione costante. Il costo per porta è quindi proporzionale a $2^q$, dove $q$ è il numero complessivo di qubit.

Nei sistemi distribuiti le copie di uno stesso documento possono ricevere in ordine diverso le modifiche apportate da più persone. Nel 2011 Marc Shapiro e i suoi collaboratori descrissero strutture di dati replicate in cui le operazioni concorrenti commutano. Le copie convergono allo stesso risultato purché ricevano le stesse operazioni e rispettino le dipendenze causali.

In un circuito, il compilatore può scambiare due porte consecutive che commutano per avvicinare operazioni che si possono fondere o cancellare. Per eseguire due porte nello stesso strato, il modello della lezione 3.1 richiede che agiscano su qubit disgiunti. Le porte Z e S sullo stesso qubit, per esempio, commutano e si possono fondere in una sola porta, ma finché restano distinte occupano due strati.

## Problema: Rotazione e commutatore di due riflessioni {#riflessioni}

La riflessione rispetto a una retta passante per l’origine e inclinata di un angolo $\alpha$ rispetto al semiasse orizzontale positivo è rappresentata dalla matrice

$$F_\alpha = \pmatrix{\cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha}.$$

Si dimostri che la composizione di due riflessioni è una rotazione e si stabilisca, calcolando il commutatore, per quali inclinazioni degli assi l’ordine sia irrilevante. Si determini quindi lo stato ottenuto ripetendo $n$ volte, a partire da $\ket{0}$, la sequenza di porte Z e H.

```svolgimento
Sviluppando il prodotto riga per colonna ed esprimendo gli elementi mediante le formule di sottrazione del seno e del coseno si ottiene

$$F_\beta F_\alpha = \pmatrix{\cos 2(\beta - \alpha) & -\sin 2(\beta - \alpha) \\ \sin 2(\beta - \alpha) & \cos 2(\beta - \alpha)},$$

che rappresenta la rotazione di angolo $2(\beta - \alpha)$. Poiché scambiando i due assi l’angolo cambia segno, nella differenza dei prodotti si annullano gli elementi diagonali e si raddoppiano quelli fuori della diagonale. Si ha dunque

$$[F_\beta, F_\alpha] = 2\sin 2(\beta - \alpha)\,\pmatrix{0 & -1 \\ 1 & 0}.$$

Le due riflessioni commutano se e solo se $2(\beta - \alpha)$ è un multiplo di $\pi$, ossia se le rette coincidono oppure sono perpendicolari. Nel primo caso entrambe le composizioni danno l’identità, nel secondo una rotazione di mezzo giro.

La porta Z è la riflessione $F_0$ e la porta H è $F_{\pi/8}$, come si verifica sostituendo $\cos(\pi/4) = \sin(\pi/4) = 1/\sqrt{2}$ nella matrice della riflessione. Il prodotto HZ rappresenta quindi una rotazione di 45°. Dopo $n$ applicazioni il vettore forma un angolo di $45n$ gradi con $\ket{0}$. Il quadrato della seconda componente, che dà la probabilità di leggere 1, è $\sin^2(45°\,n)$ e assume i valori $1/2$, $1$, $1/2$ e $0$ rispettivamente per $n = 1, 2, 3, 4$.

La stessa composizione interviene nell’algoritmo di Grover del modulo 6. Nel piano generato dalla componente dello stato sulle soluzioni e da quella sulle configurazioni rimanenti, ogni iterazione consiste in due riflessioni. L’angolo fra i loro assi determina di quanto ruota lo stato a ogni iterazione.
```

## Problema: Coordinate nella base di Pauli e commutazione con X e Z {#base_pauli}

Si dimostri che $I$, $X$, $Y$ e $Z$ formano una base dello spazio delle matrici complesse di ordine due e si ricavino le coordinate di una matrice arbitraria in questa base. Si determinino le matrici che commutano sia con $X$ sia con $Z$.

```svolgimento
Poiché i quattro elementi di una matrice complessa di ordine due si possono assegnare indipendentemente, lo spazio ha dimensione quattro. Per verificare l’indipendenza delle matrici proposte si scriva la combinazione lineare $aI + bX + cY + dZ$ nella forma

$$\pmatrix{a + d & b - ic \\ b + ic & a - d}.$$

Affinché la matrice sia nulla occorre che si annullino entrambi gli elementi diagonali, da cui $a = d = 0$, e i due elementi fuori della diagonale, da cui $b = c = 0$. Le quattro matrici sono dunque indipendenti e formano una base.

Il quadrato di ciascuna matrice della base è $I$ e ha traccia 2. Il prodotto di due matrici distinte della base è proporzionale a una delle tre matrici $X$, $Y$ e $Z$, tutte di traccia nulla. Se si moltiplica lo sviluppo $A = aI + bX + cY + dZ$ per una delle matrici della base e si calcola la traccia del prodotto, si ottiene quindi il doppio del coefficiente corrispondente. Ne segue

$$a = \frac{\text{Tr}\,A}{2}, \quad b = \frac{\text{Tr}(XA)}{2}, \quad c = \frac{\text{Tr}(YA)}{2}, \quad d = \frac{\text{Tr}(ZA)}{2}.$$

Le formule ottenute esprimono le coordinate mediante proiezioni sulla base ortogonale relativa al prodotto scalare $\text{Tr}(A^\dagger B)$. Per la porta H si trovano, nell’ordine, $0$, $1/\sqrt{2}$, $0$ e $1/\sqrt{2}$, ossia $H = (X + Z)/\sqrt{2}$.

Per stabilire se $A$ commuti con $Z$ si osservi che i termini dello sviluppo proporzionali a $I$ e a $Z$ danno entrambi un contributo nullo al commutatore. La condizione di commutazione si riduce quindi, per la (12), a

$$[Z, A] = b\,[Z, X] + c\,[Z, Y] = 2ib\,Y - 2ic\,X = 0,$$

da cui, per l’indipendenza delle matrici di Pauli, $b = c = 0$. Imponendo che $A = aI + dZ$ commuti anche con $X$, si ottiene $[X, A] = d\,[X, Z] = -2id\,Y = 0$ e dunque $d = 0$. I multipli dell’identità sono quindi le sole matrici che commutano con entrambe.

Se la trasformazione di un qubit è unitaria, il multiplo dell’identità appena trovato è un fattore di fase globale. Nello studio dei codici correttori della lezione 7.5 si userà anche l’altro risultato del problema, ossia la possibilità di sviluppare un operatore arbitrario su un qubit nella base di Pauli.
```

## Problema: Il teorema di Wintner e Wielandt sugli operatori limitati {#wielandt}

La **norma** $\Vert A\Vert$ di un operatore lineare limitato è l’estremo superiore delle norme delle immagini dei vettori di norma 1. Usando le disuguaglianze $\Vert AB\Vert \leq \Vert A\Vert\,\Vert B\Vert$ e $\Vert A + B\Vert \leq \Vert A\Vert + \Vert B\Vert$, si dimostri che, su uno spazio vettoriale complesso normato di dimensione positiva, è impossibile che due operatori limitati definiti ovunque soddisfino $[A, B] = cI$ con $c$ diverso da zero.

```svolgimento
Supponendo che la relazione valga, si dimostra per induzione che per ogni intero positivo $n$ si ha

$$[A^n, B] = nc\,A^{n-1}.$$

Per $n = 1$ la formula coincide con l’ipotesi. Supponendo che valga per $n$ e applicando la regola del commutatore di un prodotto si ottiene

$$[A^{n+1}, B] = A\,[A^n, B] + [A, B]\,A^n = nc\,A^n + c\,A^n = (n + 1)c\,A^n.$$

Poiché il commutatore della potenza con il secondo operatore è $A^nB - BA^n$, la disuguaglianza triangolare e la stima della norma di un prodotto danno

$$n|c|\,\Vert A^{n-1}\Vert \leq 2\,\Vert A^n\Vert\,\Vert B\Vert \leq 2\,\Vert A^{n-1}\Vert\,\Vert A\Vert\,\Vert B\Vert.$$

Se $\Vert A^{n-1}\Vert$ è diversa da zero per ogni esponente, dividendo entrambi i membri per questa quantità si ottiene $n|c| \leq 2\,\Vert A\Vert\,\Vert B\Vert$. La disuguaglianza dovrebbe valere per ogni intero positivo, ma al crescere di $n$ il primo membro supera qualunque limite, mentre il secondo è una costante finita.

Resta da escludere che $A^{n-1}$ sia l’operatore nullo per qualche $n$. Sia $k$ il più piccolo intero positivo per cui $A^k = 0$. L’identità dimostrata per induzione dà $kc\,A^{k-1} = [A^k, B] = 0$, da cui $A^{k-1} = 0$, contro la minimalità di $k$. Anche il caso $k = 1$ è escluso, poiché $A = 0$ avrebbe commutatore nullo con ogni operatore.

Poiché la dimostrazione vale in ogni dimensione, anche passando dalle matrici finite agli operatori su funzioni occorre precisare su quali vettori sia definito il commutatore della posizione e della quantità di moto.
```
