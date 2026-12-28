---
titolo: Misure e valori medi
obiettivo: Calcolare il valore atteso e la varianza di un’osservabile e valutare l’incertezza della media campionaria.
simbolo: misura
fonti: M. Born, Zur Quantenmechanik der Stoßvorgänge, 1926 | W. Heisenberg, Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik, 1927 | H. P. Robertson, The Uncertainty Principle, 1929 | N. Metropolis, S. Ulam, The Monte Carlo Method, 1949 | Haroche, Raimond, §2.1
---
Per lo stato della lezione 2.1, la lettura nella base di calcolo dà zero con probabilità 9/25 e uno con probabilità 16/25. Se a ciascun bit si associa il corrispondente autovalore di Z, rispettivamente +1 e −1, la media prevista è −7/25. Per stimare questa quantità occorre ripetere la preparazione prima di ogni misura. Una seconda lettura immediata dello stesso qubit confermerebbe il risultato della prima, come si è visto nella lezione precedente.

## Valore atteso di un’osservabile e coordinate di Bloch {#atteso}

Il **valore atteso** di un’osservabile $A$ è la media dei suoi autovalori ponderata con le rispettive probabilità. Sviluppando lo stato in una base ortonormale di autovettori, a ciascun termine di autovalore $a_k$ si assegna il peso $|\braket{a_k}{\psi}|^2$. Se più termini corrispondono allo stesso esito, i loro pesi si sommano. Dalla scomposizione spettrale si ottiene così

$$\langle A \rangle = \sum_k a_k\, |\braket{a_k}{\psi}|^2 = \bra{\psi} A \ket{\psi},$$

dove l’ultima espressione permette di calcolare la media direttamente a partire dalla matrice dell’osservabile e dal vettore di stato, senza determinare gli autovettori.

Per lo stato $\ket{\psi} = (3\ket{0} + 4\ket{1})/5$, ad esempio, Z cambia il segno della seconda ampiezza e X scambia le due ampiezze. Nel prodotto scalare che dà il valore atteso di Y i due termini sono immaginari e opposti, per cui

$$\langle Z \rangle = \frac{9}{25} - \frac{16}{25} = -\frac{7}{25}, \quad \langle X \rangle = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}, \quad \langle Y \rangle = 0.$$

Ordinando i valori attesi secondo gli assi x, y e z si ottengono le coordinate del vettore di Bloch, in questo caso (24/25, 0, −7/25). Per ricostruire sperimentalmente il vettore si eseguono tre serie di misure su qubit preparati nello stesso stato, una per ciascuna osservabile di Pauli.

Per un’osservabile con esiti +1 e −1 il valore atteso è la differenza fra le probabilità dei due esiti. Poiché la loro somma vale uno, si può risalire dalla media alle singole probabilità. Nel programma, che misura Z e X su due qubit preparati indipendentemente, la probabilità di leggere il bit zero è $(1 + \langle Z \rangle)/2 = 9/25$ per il primo e $(1 + \langle X \rangle)/2 = 49/50$ per il secondo. Per l’indipendenza delle preparazioni, la probabilità della stringa 10 è il prodotto della probabilità di leggere uno sul primo qubit, pari a 16/25, per quella di leggere zero sul secondo. Si ottiene così 0,6272.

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

La **varianza** è il valore atteso del quadrato dello scarto di un singolo risultato dalla media teorica. Sviluppando il quadrato si ottiene $(\Delta A)^2 = \langle A^2 \rangle - \langle A \rangle^2$. Per un’osservabile i cui soli autovalori siano $\pm 1$ vale $A^2 = I$, per cui

$$(\Delta A)^2 = 1 - \langle A \rangle^2.$$

Per stimare il valore atteso si calcola la media aritmetica di $N$ risultati indipendenti ottenuti nelle stesse condizioni. Per l’indipendenza dei risultati, la somma ha varianza pari a $N$ volte la varianza di un singolo risultato. Nel passaggio dalla somma alla media la varianza si divide per il quadrato del numero di prove. La deviazione standard della media campionaria, detta *errore standard*, è pertanto

$$\sigma_N = \frac{\Delta A}{\sqrt{N}}.$$

Nel caso di Z, sostituendo nella (3) il valore atteso −7/25 si ottiene una deviazione standard di 24/25, ossia 0,96, per la singola misura. L’errore standard della media vale quindi 0,096 dopo 100 prove e 0,0096 dopo 10 000. Per ridurlo di un fattore dieci occorre moltiplicare per cento il numero di preparazioni.

```figura nome=medie
La curva irregolare rappresenta la media delle misure simulate di Z al crescere del numero di prove, riportato in scala logaritmica. Le due curve ai lati del valore atteso indicano uno scarto di un errore standard. La media può uscire da questa fascia.
```

Quando si stima, ad esempio, l’energia di una molecola, ogni nuova preparazione dello stato richiede un’altra esecuzione del circuito. Per stabilire quante esecuzioni riservare alla misura di ciascun termine dell’hamiltoniana, occorre quindi tenere conto sia della precisione richiesta per l’energia sia della varianza dei risultati relativi a quel termine.

## Relazione di indeterminazione di Robertson {#indeterminazione}

Aumentando il numero di prove si riduce l’errore standard della media, mentre resta invariata la dispersione dei singoli risultati nello stato assegnato. A quest’ultima si riferisce la relazione di indeterminazione introdotta da Heisenberg nel 1927 per la posizione e la quantità di moto. Nella lezione M.5 si ricava la disuguaglianza dimostrata da Howard Robertson nel 1929, che in dimensione finita vale per qualunque coppia di osservabili e si scrive

$$\Delta A\, \Delta B \geq \frac{1}{2}\,|\langle AB - BA \rangle|.$$

Per Z e X, in quest’ordine, il commutatore vale $2iY$, per cui il secondo membro della (5) si riduce a $|\langle Y \rangle|$. Nello stato $(\ket{0} + i\ket{1})/\sqrt{2}$ si ha $\langle Y \rangle = 1$ e $\langle Z \rangle = \langle X \rangle = 0$. Dalla (3) segue allora $\Delta Z = \Delta X = 1$, sicché entrambi i membri della (5) valgono uno.

Per verificare la relazione si possono misurare Z e X su due campioni distinti di qubit preparati nello stesso stato. Si esclude così che la dispersione osservata dipenda dal disturbo prodotto da una prima misura sul qubit destinato alla seconda.

## Campionamento Monte Carlo e stima dell’ampiezza {#classico}

La legge (4) vale anche per il **metodo Monte Carlo**, descritto da Nicholas Metropolis e Stanislaw Ulam nel 1949 sulla base delle ricerche condotte a Los Alamos con John von Neumann. Quando si stima una media a partire da campioni indipendenti di varianza finita, l’errore standard decresce come $1/\sqrt{N}$, sia che i campioni provengano da una simulazione classica sia che si ottengano misurando un registro quantistico. Può tuttavia variare considerevolmente il costo di produzione di ciascun campione.

Per una grandezza limitata si può scegliere la scala in modo da ricondurre la media da stimare a una probabilità di successo. Se si dispone del circuito unitario di preparazione, della sua inversa e delle riflessioni richieste dall’amplificazione di ampiezza, si può applicare il procedimento di **stima dell’ampiezza** della lezione 6.3. A probabilità di riuscita fissata si ottiene un errore assoluto dell’ordine di $1/N$ con $N$ applicazioni dell’iterazione. Il confronto con la (4) riguarda il numero di impieghi del circuito e presuppone che si possano concatenare le operazioni in modo coerente prima della misura.

## Esercizio: Preparazione di un qubit con media di Z assegnata {#mezzo}

Si determini l’angolo di una rotazione attorno all’asse y che, applicata allo stato zero, prepari un qubit per il quale $\langle Z \rangle = 1/2$.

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
