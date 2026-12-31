---
titolo: Misure e valori medi
obiettivo: Calcolare il valore atteso e la varianza di un’osservabile e valutare l’incertezza della media campionaria.
simbolo: misura
fonti: M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik, 1927 | H. P. Robertson, The Uncertainty Principle, 1929 | N. Metropolis, S. Ulam, The Monte Carlo Method, 1949 | Haroche, Raimond, §2.1
---
Per lo stato della lezione 2.1, una misura nella base di calcolo dà zero con probabilità 9/25 e uno con probabilità 16/25. Ai due bit corrispondono rispettivamente gli autovalori +1 e −1 di Z, per cui il valore medio di Z si ottiene sottraendo la seconda probabilità dalla prima e vale −7/25.

Per stimare questa media in laboratorio occorre ripetere la preparazione prima di ogni misura. Come si è visto in 2.3, se si misurasse di nuovo Z sullo stesso qubit subito dopo la prima lettura, si otterrebbe con certezza il valore appena osservato.

## Valore atteso di un’osservabile e coordinate di Bloch {#atteso}

Il **valore atteso** di un’osservabile $A$ è la media dei suoi autovalori ponderata con le rispettive probabilità. Sviluppando lo stato in una base ortonormale di autovettori si associa a ciascun termine di autovalore $a_k$ il peso $|\braket{a_k}{\psi}|^2$. Per un esito degenere la somma dei pesi dà la probabilità complessiva di quell’esito. Dalla scomposizione spettrale di 2.3 si ricava quindi

$$\langle A \rangle = \sum_k a_k\, |\braket{a_k}{\psi}|^2 = \bra{\psi} A \ket{\psi},$$

dove l’ultimo membro esprime la media come prodotto scalare del vettore di stato con la sua immagine. Si può così calcolare la media direttamente dalla matrice dell’osservabile, senza diagonalizzarla.

Per lo stato $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$ l’azione di Z cambia il segno della seconda ampiezza, per cui il prodotto scalare è la differenza dei quadrati delle due ampiezze reali. Con X, che le scambia, si sommano due prodotti uguali, mentre con Y gli stessi prodotti hanno coefficienti immaginari opposti e si cancellano. I tre valori attesi sono quindi

$$\langle Z \rangle = \frac{9}{25} - \frac{16}{25} = -\frac{7}{25}, \quad \langle X \rangle = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}, \quad \langle Y \rangle = 0.$$

I valori attesi nella (2), disposti nell’ordine degli assi x, y e z, sono le coordinate del vettore di Bloch, in questo caso (24/25, 0, −7/25). Per ricostruirlo in laboratorio si procede come nell’esempio di tomografia di Fenomeni, misurando le tre osservabili di Pauli su tre campioni distinti di qubit preparati nello stesso stato.

Per un’osservabile con esiti +1 e −1, la somma delle probabilità vale uno e la loro differenza coincide con il valore atteso. Sommando membro a membro queste due uguaglianze si ottiene il doppio della probabilità dell’esito positivo.

Nel programma si misura Z sul primo qubit e X sul secondo, per cui la probabilità di leggere zero vale rispettivamente $(1 + \langle Z \rangle)/2 = 9/25$ e $(1 + \langle X \rangle)/2 = 49/50$. Poiché le preparazioni sono indipendenti, per calcolare la probabilità di 10 si moltiplica la probabilità di leggere uno sul primo qubit, pari a 16/25, per quella di leggere zero sul secondo, pari a 49/50. Si ritrova così il valore 0,6272 della tabella.

```esempio vista=results
// Il circuito misura Z e X su due qubit preparati nello stesso stato.

// Il qubit q[1] è destinato alla misura di Z e q[0] a quella di X.
qubit[2] q;
// Il registro conserva a sinistra il risultato di Z e a destra quello di X.
bit[2] c;
// La rotazione assegna a ciascun qubit le ampiezze 3/5 e 4/5.
ry(2 * arccos(0.6)) q;
// La porta H permette di misurare X sul secondo qubit.
h q[0];
// La lettura di q[1] dà 0 con probabilità 9/25.
c[1] = measure q[1];
// La lettura di q[0] dà 0 con probabilità 49/50.
c[0] = measure q[0];
```
```uscita
00 0.3528
01 0.0072
10 0.6272
11 0.0128
```

## Varianza dei risultati ed errore standard della media {#precisione}

La **varianza** è il valore atteso del quadrato dello scarto di un singolo risultato dalla media teorica. Sviluppando il quadrato e prendendo la media dei singoli termini si ottiene $(\Delta A)^2 = \langle A^2 \rangle - \langle A \rangle^2$. Se gli unici esiti possibili sono $\pm 1$, i loro quadrati valgono entrambi uno e dalla scomposizione spettrale segue $A^2 = I$, per cui

$$(\Delta A)^2 = 1 - \langle A \rangle^2.$$

Si stimi il valore atteso mediante la media aritmetica di $N$ risultati indipendenti ottenuti nelle stesse condizioni. Per l’indipendenza, le varianze si sommano e la varianza della somma è $N$ volte quella del singolo risultato. Per passare dalla somma alla media si divide per il numero di prove, perciò la varianza si divide per il quadrato di tale numero. Estraendo la radice quadrata si ottiene la deviazione standard della media campionaria, detta *errore standard*,

$$\sigma_N = \frac{\Delta A}{\sqrt{N}}.$$

Per la misura di Z, sostituendo nella (3) il valore atteso −7/25 si trova che la deviazione standard del singolo risultato è 24/25, ossia 0,96. L’errore standard della media scende da 0,096 a 0,0096 passando da 100 a 10 000 preparazioni. Occorre dunque centuplicare il numero di prove per ridurre di un fattore dieci l’errore standard.

```figura nome=medie
La curva irregolare rappresenta la media delle misure simulate di Z in funzione del numero di prove, riportato in scala logaritmica. Dopo 100 prove la media vale −0,52 e dista 0,24 dal valore atteso −0,28. In quel punto la curva si trova quindi al di fuori della fascia che si estende per un errore standard, pari a 0,096, da ciascun lato del valore atteso.
```

Nella stima dell’energia di una molecola si misurano spesso su campioni diversi i termini che compongono l’hamiltoniana. Poiché ogni preparazione richiede una nuova esecuzione del circuito, conviene ripartire le esecuzioni tenendo conto del contributo di ciascun termine all’incertezza sull’energia complessiva.

## Dispersione delle misure e disuguaglianza di Robertson {#indeterminazione}

Anche dopo 10 000 preparazioni, la deviazione standard della singola misura di Z rimane 0,96. Alla dispersione dei singoli risultati in uno stato assegnato si riferisce la relazione di indeterminazione introdotta da Heisenberg nel 1927 per la posizione e la quantità di moto.

Per due osservabili qualsiasi in dimensione finita vale la disuguaglianza dimostrata da Howard Robertson nel 1929 e ricavata in M.5,

$$\Delta A\, \Delta B \geq \frac{1}{2}\,|\langle AB - BA \rangle|.$$

Rispetto alla (4) di 2.3, il commutatore di Z con X ha segno opposto e vale $2iY$, sicché il secondo membro della (5) si riduce a $|\langle Y \rangle|$. Per lo stato $(\ket{0} + i\ket{1})/\sqrt{2}$ si ha $\langle Y \rangle = 1$ e $\langle Z \rangle = \langle X \rangle = 0$. Dalla (3) si ricava allora $\Delta Z = \Delta X = 1$, per cui il prodotto delle due deviazioni standard raggiunge il limite inferiore, pari a uno.

Per stimare le due dispersioni si misuri Z su un campione di qubit e X su un altro preparato nello stesso stato. Ciascun qubit subisce così una sola misura e si può escludere che la dispersione dipenda dal disturbo di una misura precedente.

## Campionamento Monte Carlo e stima dell’ampiezza {#classico}

La (4) descrive anche l’errore standard nel **metodo Monte Carlo**, illustrato da Nicholas Metropolis e Stanislaw Ulam nel 1949 sulla base delle ricerche condotte a Los Alamos con John von Neumann. Per campioni indipendenti estratti dalla stessa distribuzione di varianza finita, l’errore standard della media decresce come $1/\sqrt{N}$. La legge vale sia per gli esiti di una simulazione classica sia per quelli delle misure di un registro quantistico. Nel confrontare i due procedimenti occorre tener conto anche del costo di ciascun campione.

Mediante un cambiamento di scala si possono riportare i valori di una grandezza limitata all’intervallo fra zero e uno. Se, per ciascun valore, si realizza una prova che abbia quel valore come probabilità di successo, la probabilità complessiva di successo coincide con la media cercata nella nuova scala.

Il procedimento di **stima dell’ampiezza** di 6.3 richiede il circuito unitario di preparazione, la sua inversa e le riflessioni impiegate nell’amplificazione di ampiezza. A probabilità di riuscita fissata si ottiene un errore assoluto dell’ordine di $1/N$ con $N$ applicazioni dell’iterazione. Nella (4) si contano prove indipendenti, mentre qui si contano le iterazioni che il dispositivo deve poter eseguire mantenendo la coerenza prima della misura.

## Esercizio: Preparazione di un qubit con media di Z assegnata {#mezzo}

Si determini un angolo di rotazione attorno all’asse y per il quale, partendo dallo stato zero, si ottenga $\langle Z \rangle = 1/2$. Si controlli il risultato ricavando il valore atteso dalle probabilità dei due esiti.

```inizio
qubit q;
bit c;
// Si inserisca la rotazione prima della lettura.

c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
// Per ottenere una probabilità di 0 pari a 3/4, il coseno della metà dell’angolo deve avere modulo √3/2.
ry(pi/3) q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
ry(pi/6) q;
c = measure q;
```
```suggerimento
Sulla sfera di Bloch il valore $\langle Z \rangle$ coincide con la coordinata z, pari al coseno dell’angolo polare misurato dal polo nord.
```
