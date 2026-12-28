---
titolo: Operatori unitari
obiettivo: Ricavare la condizione di unitarietà dalla conservazione della norma e calcolare l’azione di una successione di porte.
simbolo: matrice
slide: 354
fonti: A. Cayley, A Memoir on the Theory of Matrices, 1858 | M. H. Stone, Linear Transformations in Hilbert Space, 1930 | M. H. Stone, On One-Parameter Unitary Groups in Hilbert Space, 1932 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, §§1.3, 1.6
---
La porta H che precede la lettura nella lezione 2.1 trasforma le ampiezze del qubit lasciando invariata la somma dei quadrati dei loro moduli. La stessa condizione deve valere per ogni porta di un registro isolato, qualunque sia lo stato iniziale. Per stabilire quali matrici la soddisfino conviene esaminare anzitutto come si ricava la matrice di una porta dalla sua azione sui vettori di base.

## Linearità e matrice di una porta {#linearita}

Fra due misure, una porta ideale agisce sul vettore di stato mediante una trasformazione **lineare**. Ciò significa che, se $U$ manda $\ket{\psi_1}$ in $U\ket{\psi_1}$ e $\ket{\psi_2}$ in $U\ket{\psi_2}$, l’immagine di una combinazione lineare dei due vettori si ottiene combinando le rispettive immagini con gli stessi coefficienti.

Per un qubit basta dunque disporre nelle colonne di una matrice le coordinate di $U\ket{0}$ e di $U\ket{1}$. Moltiplicando la matrice per la colonna delle ampiezze dello stato iniziale si ottiene la combinazione lineare richiesta. Poiché la porta H manda $\ket{0}$ in $\ket{+}$ e $\ket{1}$ in $\ket{-}$, la sua matrice nella base di calcolo è

$$H = \frac{1}{\sqrt{2}} \pmatrix{1 & 1 \\ 1 & -1}.$$

```figura nome=prodotto
Per ciascuno dei quattro stati in ingresso, le ampiezze in uscita si ottengono sommando le colonne della matrice H moltiplicate per le rispettive ampiezze iniziali.
```

## Conservazione della norma e unitarietà {#unitarieta}

Poiché una porta conserva il numero di qubit, gli spazi di ingresso e di uscita hanno la stessa dimensione e la matrice della porta è quadrata. Si indichi con $U^\dagger$ la matrice **aggiunta** di $U$, ossia la sua trasposta coniugata. Al ket $U\ket{\psi}$ corrisponde il bra $\bra{\psi}U^\dagger$. Limitandosi a vettori iniziali di norma uno, si può quindi esprimere la conservazione della norma nella forma

$$\bra{\psi} U^\dagger U \ket{\psi} = 1 \quad \text{per ogni}\; \ket{\psi}.$$

Se $U^\dagger U = I$, il primo membro della (2) si riduce al quadrato della norma iniziale e vale pertanto uno. Per dimostrare l’implicazione inversa si ponga $M = U^\dagger U$ e si applichi la (2) prima a $\ket{0}$ e poi a $\ket{1}$. Le due uguaglianze così ottenute stabiliscono che entrambi gli elementi diagonali di $M$ valgono uno.

Per la sovrapposizione $(\ket{0} + \ket{1})/\sqrt{2}$, gli elementi diagonali contribuiscono ciascuno per metà al primo membro della (2). Deve quindi annullarsi la somma dei due elementi fuori diagonale, mentre per $(\ket{0} + i\ket{1})/\sqrt{2}$ gli stessi elementi compaiono con coefficienti immaginari opposti, per cui anche la loro differenza è nulla. Entrambi sono dunque nulli e $M$ coincide con l’identità. In dimensione superiore si ripete l’argomento per ogni coppia di vettori della base.

Una matrice quadrata che soddisfa $U^\dagger U = I$ si dice **unitaria**. Poiché gli elementi del prodotto a sinistra sono i prodotti scalari fra le colonne della matrice, l’uguaglianza equivale all’ortonormalità delle colonne. Inserendo lo stesso prodotto fra il bra e il ket di due stati qualsiasi, si vede che la porta ne conserva il prodotto scalare. Inoltre, l’aggiunta coincide con l’inversa e consente quindi di ripristinare lo stato iniziale.

In un sistema isolato, se l’hamiltoniana $W$, ossia l’operatore che rappresenta l’energia, è indipendente dal tempo, la soluzione dell’equazione di Schrödinger si scrive

$$\ket{\psi(t)} = e^{-i W t / \hbar}\ket{\psi(0)},$$

dove l’esponenziale è unitario per l’hermiticità dell’hamiltoniana. In questo caso due evoluzioni successive, ciascuna dipendente soltanto dalla durata dell’intervallo, si compongono per addizione dei tempi.

Il teorema di Stone, annunciato nel 1930 e pubblicato nel 1932, stabilisce che ogni gruppo a un parametro di operatori unitari con questa legge di composizione ammette la rappresentazione (3), purché l’evoluzione di ciascun vettore sia continua in norma. La lezione A.8 dimostra il risultato in dimensione finita sotto l’ipotesi di derivabilità. Per gli impulsi risonanti della lezione 1.3, quando nel sistema di riferimento rotante l’hamiltoniana resta costante durante l’impulso, la (3) permette di calcolare l’angolo di rotazione conoscendo la frequenza di Rabi e la durata dell’impulso.

## Composizione e ordine delle porte {#comporre}

Applicando a uno stato prima $U$ e poi $V$ si ottiene $V(U\ket{\psi}) = (VU)\ket{\psi}$. La prima porta del circuito, disegnata a sinistra, corrisponde dunque al fattore più a destra del prodotto. È la regola di composizione delle matrici che Arthur Cayley studiò nel 1858 e che Max Born riconobbe nelle formule di Heisenberg del 1925.

Per la successione di porte H, Z, H si trova

$$H Z H = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & -1}\pmatrix{1 & 0 \\ 0 & -1}\pmatrix{1 & 1 \\ 1 & -1} = \pmatrix{0 & 1 \\ 1 & 0} = X.$$

L’uguaglianza fra le matrici dimostra che la successione scambia le due ampiezze di qualunque stato iniziale. Il programma illustra il caso in cui il qubit parte da $\ket{0}$. Nella scheda **Matrice** si può seguire l’azione di ciascuna porta sulle ampiezze calcolate al passo precedente.

```esempio vista=matrix
// Il circuito applica la successione H, Z, H a un qubit nello stato 0.

// Il qubit si trova nello stato 0.
qubit q;
// La prima porta H rende uguali le due ampiezze.
h q;
// La porta Z cambia il segno della seconda ampiezza.
z q;
// Dopo la seconda porta H i due contributi all’ampiezza di 0 si annullano.
h q;
```
```uscita
1 1
```

L’ordine dei fattori è essenziale perché, in generale, due matrici non commutano. A partire dallo stato zero, la successione H, Z prepara lo stato meno, mentre nella successione Z, H la prima porta lascia invariato il qubit e la seconda prepara lo stato più. Nella base di calcolo entrambi gli stati danno esiti equiprobabili. Per distinguerli il secondo programma misura i due qubit nella base formata da $\ket{+}$ e $\ket{-}$. Il primo esito occupa la cifra di sinistra del registro, per cui si legge 10 con certezza.

```esempio vista=spheres
// Il circuito confronta le successioni H, Z e Z, H a parità di stato iniziale.

// Il primo qubit riceve prima H e poi Z.
qubit a;
// Il secondo qubit riceve prima Z e poi H.
qubit b;
// Il registro conserva l’esito di a in c[1] e quello di b in c[0].
bit[2] c;
// La porta H prepara il primo qubit nello stato più.
h a;
// La porta Z trasforma lo stato più nello stato meno.
z a;
// La porta Z lascia il secondo qubit nello stato 0.
z b;
// La porta H prepara il secondo qubit nello stato più.
h b;
// Prima della lettura, H trasforma lo stato meno in 1.
h a;
// Sul secondo qubit H trasforma lo stato più in 0.
h b;
// La lettura di a determina la cifra di sinistra.
c[1] = measure a;
// La lettura di b determina la cifra di destra.
c[0] = measure b;
```
```uscita
10 1
```

## Radice quadrata dell’inversione di un bit {#classico}

In una matrice al tempo stesso stocastica e unitaria, gli elementi di ciascuna colonna sono compresi fra zero e uno. Il quadrato di ciascun elemento è quindi minore o uguale all’elemento stesso, con uguaglianza soltanto agli estremi. Poiché sia gli elementi sia i loro quadrati hanno somma uno, ogni colonna contiene un unico elemento diverso da zero, di valore uno. Per l’ortogonalità delle colonne, le posizioni degli elementi non nulli devono essere diverse. Si ottiene dunque una matrice di permutazione, come X nel caso dell’inversione di un bit.

Si cerchi ora un’operazione su un solo bit che, ripetuta due volte, ne inverta il valore. Il determinante di X vale −1, mentre il determinante del quadrato di una matrice reale è il quadrato di un numero reale e quindi è non negativo. Si esclude così l’esistenza di una radice quadrata stocastica di X. Fra le matrici unitarie complesse si trova invece la radice

$$\sqrt{X} = \frac{1}{2}\pmatrix{1 + i & 1 - i \\ 1 - i & 1 + i},$$

come si verifica calcolando il quadrato e il prodotto con l’aggiunta. Applicando una sola volta questa porta a $\ket{0}$ si ottengono due ampiezze di uguale modulo, per cui una misura darebbe esiti equiprobabili. Se si applica la porta una seconda volta senza misurare il qubit, la fase relativa delle ampiezze determina la cancellazione della prima componente e si ottiene con certezza $\ket{1}$.

## Esercizio: Composizione di H e X per ottenere Z {#z_senza_z}

Si realizzi la porta Z impiegando soltanto le istruzioni `h` e `x`. La verifica confronta l’azione del circuito con quella di Z su tutti gli ingressi.

```inizio
qubit q;
// Si inserisca una successione di porte equivalente a Z.

```
```soluzione confronta=trasformazione
qubit q;
// Moltiplicando la (4) a sinistra e a destra per H e usando il fatto che H è la propria inversa si ottiene HXH = Z.
h q;
x q;
h q;
```
```sbagliata
qubit q;
x q;
h q;
x q;
```
```sbagliata
qubit q;
sdg q;
sdg q;
```
```regola porte="h x"
Sono ammesse soltanto le porte h e x.
```
```suggerimento
Si moltiplichino entrambi i membri della (4) a sinistra e a destra per H, tenendo conto che il quadrato di H è l’identità.
```
