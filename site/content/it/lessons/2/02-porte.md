---
titolo: Operatori unitari
obiettivo: Ricavare la condizione di unitarietà dalla conservazione della norma e calcolare l’azione di una successione di porte.
simbolo: matrice
slide: 354
fonti: A. Cayley, A Memoir on the Theory of Matrices, 1858 | M. H. Stone, Linear Transformations in Hilbert Space, 1930 | M. H. Stone, On One-Parameter Unitary Groups in Hilbert Space, 1932 | J. von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932 | Mermin, §§1.3, 1.6
---
Nell’esempio di 2.1, dopo l’applicazione della porta H alle ampiezze 3/5 e 4/5, le probabilità cambiano ma la loro somma rimane uguale a uno. Poiché la norma deve conservarsi per ogni stato in ingresso, si possono ricavare vincoli sulla matrice di una porta ideale studiandone l’azione sui vettori di base e sulle loro combinazioni lineari.

## Linearità e matrice di una porta {#linearita}

Una porta ideale agisce sul vettore di stato mediante una trasformazione **lineare**. Se la porta $U$ trasforma $\ket{\psi_1}$ in $U\ket{\psi_1}$ e $\ket{\psi_2}$ in $U\ket{\psi_2}$, una combinazione lineare dei due vettori si trasforma nella stessa combinazione lineare delle loro immagini.

L’azione della porta su un qubit è quindi determinata dalle immagini $U\ket{0}$ e $U\ket{1}$ dei due vettori di base. Disponendone le coordinate nelle colonne di una matrice e moltiplicando quest’ultima per la colonna delle ampiezze iniziali si ottiene la combinazione cercata. La porta H, per esempio, trasforma $\ket{0}$ in $\ket{+}$ e $\ket{1}$ in $\ket{-}$, per cui la sua matrice nella base di calcolo è

$$H = \frac{1}{\sqrt{2}} \pmatrix{1 & 1 \\ 1 & -1}.$$

```figura nome=prodotto
Per ciascuno dei quattro ingressi, la prima ampiezza moltiplica la prima colonna di H e la seconda ampiezza moltiplica la seconda colonna. La somma delle due colonne così ottenute dà le ampiezze in uscita.
```

## Conservazione della norma e unitarietà {#unitarieta}

Poiché il numero di qubit rimane invariato, gli spazi di ingresso e di uscita hanno la stessa dimensione e la matrice della porta è quadrata. Si indichi con $U^\dagger$ la matrice **aggiunta** di $U$, ossia la sua trasposta coniugata. Poiché trasponendo e coniugando un prodotto si inverte l’ordine dei fattori, al ket $U\ket{\psi}$ corrisponde il bra $\bra{\psi}U^\dagger$. Per vettori iniziali di norma uno la conservazione della norma si esprime dunque nella forma

$$\bra{\psi} U^\dagger U \ket{\psi} = 1 \quad \text{per ogni}\; \ket{\psi}.$$

La condizione $U^\dagger U = I$ è sufficiente, perché il primo membro della (2) si riduce in tal caso al quadrato della norma iniziale. Per mostrarne la necessità si ponga $M = U^\dagger U$ e si consideri dapprima un solo qubit. Se si scelgono come ingressi $\ket{0}$ e $\ket{1}$, dalla (2) si ricava che entrambi gli elementi diagonali di $M$ valgono uno.

Per determinare gli elementi fuori diagonale si applichi ora la (2) allo stato $(\ket{0} + \ket{1})/\sqrt{2}$. Poiché i due termini diagonali contribuiscono ciascuno per metà, la somma degli elementi fuori diagonale deve annullarsi.

Per $(\ket{0} + i\ket{1})/\sqrt{2}$ i contributi diagonali restano invariati, mentre gli altri due elementi compaiono con coefficienti immaginari opposti, per cui anche la loro differenza è nulla. Le due condizioni implicano che entrambi gli elementi siano nulli e che $M$ coincida con l’identità. In dimensione superiore si ripete l’argomento per ogni coppia di vettori della base.

Una matrice quadrata che soddisfa $U^\dagger U = I$ si dice **unitaria**. Sulla diagonale del prodotto a sinistra si leggono i quadrati delle norme delle colonne della matrice e fuori diagonale i prodotti scalari fra colonne distinte, sicché l’unitarietà equivale all’ortonormalità delle colonne.

Calcolando il prodotto scalare fra le immagini di due vettori, tra il bra del primo e il ket del secondo si ritrova la matrice identità. Il risultato coincide quindi con il prodotto scalare dei vettori iniziali. Inoltre, l’aggiunta coincide con l’inversa e permette quindi di ripristinare lo stato iniziale.

In un sistema isolato, se l’hamiltoniana $W$, ossia l’operatore che rappresenta l’energia, è indipendente dal tempo, la soluzione dell’equazione di Schrödinger si scrive

$$\ket{\psi(t)} = e^{-i W t / \hbar}\ket{\psi(0)},$$

dove l’esponenziale è unitario per l’hermiticità dell’hamiltoniana e dipende dal solo tempo trascorso. Poiché negli esponenziali relativi a due intervalli successivi compare la stessa hamiltoniana, moltiplicarli equivale a sommare le durate.

Per il teorema di Stone, annunciato nel 1930 e pubblicato nel 1932, ogni gruppo a un parametro di operatori unitari che si compongono per addizione dei tempi ammette la rappresentazione (3), purché l’evoluzione di ciascun vettore sia continua in norma. In A.8 si è dimostrato il risultato in dimensione finita sotto l’ipotesi di derivabilità.

Per l’impulso risonante di 1.3, se nel riferimento rotante l’hamiltoniana resta costante, dalla (3) si ricava l’angolo di rotazione del vettore di Bloch moltiplicando la frequenza angolare di Rabi per la durata dell’impulso.

## Composizione e ordine delle porte {#comporre}

Se si applica prima $U$ e poi $V$, lo stato finale è $V(U\ket{\psi}) = (VU)\ket{\psi}$. Il fattore più a destra del prodotto agisce per primo sul vettore di stato e corrisponde perciò alla porta più a sinistra nel disegno del circuito. Questa legge di composizione delle matrici, studiata da Arthur Cayley nel 1858, fu riconosciuta da Max Born nelle formule di Heisenberg del 1925.

Per la successione di porte H, Z, H si trova

$$H Z H = \frac{1}{2}\pmatrix{1 & 1 \\ 1 & -1}\pmatrix{1 & 0 \\ 0 & -1}\pmatrix{1 & 1 \\ 1 & -1} = \pmatrix{0 & 1 \\ 1 & 0} = X.$$

La (4) dimostra che la successione scambia le due ampiezze di qualunque stato iniziale. Per il qubit preparato in $\ket{0}$, la scheda **Matrice** mostra come la prima H produca due ampiezze uguali e Z cambi il segno della seconda. Nell’ultima moltiplicazione la prima riga di H dà quindi zero e la seconda dà uno.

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

Per verificare che H e Z non commutano basta confrontare gli stati ottenuti applicandole in ordine inverso a due qubit inizialmente nello stato zero. Sul primo, H seguita da Z prepara lo stato meno. Sul secondo, Z lascia invariato lo stato iniziale e la successiva H prepara lo stato più.

Poiché nella base di calcolo le probabilità sono le stesse, il programma distingue i due stati mediante una misura nella base formata da $\ket{+}$ e $\ket{-}$. Come in 2.1, la porta H prima della lettura associa allo stato meno la cifra 1 e allo stato più la cifra 0. Si legge quindi 10 con certezza, con il risultato del primo qubit a sinistra.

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

## Matrici di permutazione e radice quadrata della porta X {#classico}

Se una matrice è al tempo stesso stocastica e unitaria, gli elementi di ciascuna colonna sono compresi fra zero e uno e hanno somma uno, come i loro quadrati. Poiché il quadrato di un numero di questo intervallo è minore del numero stesso salvo che agli estremi, l’uguaglianza delle somme impone che ogni elemento valga zero oppure uno. Ogni colonna contiene quindi un unico elemento non nullo e, per l’ortogonalità delle colonne, questi elementi occupano righe diverse. Si ottiene così una matrice di permutazione.

Si consideri in particolare la matrice X, che scambia i due valori di un bit, e si cerchi una trasformazione che, applicata due volte, abbia lo stesso effetto. Il determinante di X vale −1, mentre quello del quadrato di una matrice reale è il quadrato di un numero reale, dunque non negativo. Si esclude così che X abbia una radice quadrata reale, e quindi anche una radice quadrata stocastica. Fra le matrici unitarie complesse si trova invece la radice

$$\sqrt{X} = \frac{1}{2}\pmatrix{1 + i & 1 - i \\ 1 - i & 1 + i},$$

il cui quadrato è X e il cui prodotto con l’aggiunta è l’identità. Una sola applicazione della porta a $\ket{0}$ produce ampiezze di uguale modulo, per cui una lettura darebbe esiti equiprobabili. Se si applica di nuovo la porta senza eseguire la misura intermedia, i contributi alla prima ampiezza si cancellano e si ottiene con certezza $\ket{1}$.

## Esercizio: Composizione di H e X per ottenere Z {#z_senza_z}

Si realizzi la porta Z impiegando soltanto le istruzioni `h` e `x`. Perché il circuito sia equivalente a Z, le due trasformazioni devono coincidere per ogni stato in ingresso.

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
