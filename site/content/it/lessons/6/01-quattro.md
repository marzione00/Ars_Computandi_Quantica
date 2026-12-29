---
titolo: La ricerca senza struttura
obiettivo: Calcolare le ampiezze dopo l’oracolo e il diffusore e spiegare perché una sola interrogazione basta a individuare una soluzione fra quattro elementi.
simbolo: ago
slide: 61
fonti: L. K. Grover, A Fast Quantum Mechanical Algorithm for Database Search, 1996 | L. K. Grover, Quantum Mechanics Helps in Searching for a Needle in a Haystack, 1997 | Mermin, §§4.2, 4.5
---
Si considerino quattro elementi, dei quali uno solo soddisfa una condizione assegnata. Se la verifica dà esito negativo per i primi due, la soluzione può ancora essere l’uno o l’altro dei due elementi rimasti, sicché nel caso peggiore occorre una terza verifica. Con un circuito quantistico basta una sola interrogazione per individuare con certezza la soluzione, qualunque sia la sua posizione.

Il problema rientra nella **ricerca senza struttura**, in cui una risposta negativa non fornisce alcun criterio per stabilire quale degli altri elementi convenga esaminare per primo. Nel 1996 Lov Grover, allora ai Bell Laboratories, mostrò che, se la soluzione è unica, la si può trovare con alta probabilità impiegando un numero di interrogazioni proporzionale alla radice quadrata della cardinalità dell’insieme.

## Probabilità di successo nella ricerca classica {#problema}

Come nel modello della lezione 4.1, si accede a una funzione $f$ soltanto interrogando un oracolo. La funzione associa un bit a ciascuno degli $N$ elementi dell’insieme e si chiamano **soluzioni** gli elementi per i quali il bit vale uno. Si supponga per ora che la soluzione sia unica e che tutte le posizioni siano equiprobabili.

Poiché ogni risposta negativa lascia equiprobabili le posizioni ancora da esaminare, dopo $k$ interrogazioni su elementi distinti la probabilità di aver ricevuto una risposta positiva è $k/N$, qualunque sia l’ordine scelto. Se si prosegue fino a riceverla, il numero medio di interrogazioni è $(N+1)/2$, la media delle posizioni dalla prima all’ultima.

Quando basta indicare la soluzione, si può risparmiare l’ultima interrogazione nell’unico caso in cui tutte le precedenti abbiano dato esito negativo. Su quattro elementi i costi per le quattro possibili posizioni sono dunque 1, 2, 3 e 3, con una media di 9/4 interrogazioni.

Il titolo del lavoro di Grover fa riferimento alla ricerca in un archivio, il cui costo di consultazione dipende da come si realizza l’oracolo. Per riconoscere le assegnazioni che soddisfano una formula booleana si può costruire il circuito a partire dalla formula stessa, come nella lezione 6.3. Se invece l’unica rappresentazione disponibile è una tabella di $N$ valori, già la lettura dell’intera tabella per predisporre l’oracolo richiede un lavoro proporzionale alla sua lunghezza. Il conteggio delle interrogazioni esclude questo costo iniziale.

## L’oracolo di fase e la riflessione delle ampiezze rispetto alla media {#operazioni}

Nella sovrapposizione uniforme ogni elemento ha ampiezza $1/\sqrt{N}$ e, poiché la probabilità di misura dipende soltanto dal modulo, un cambiamento di segno lascia equiprobabili tutti gli esiti.

Per distinguere la soluzione si usa il segno introdotto dall’oracolo in una seconda operazione, prima di eseguire la misura. Con il bersaglio nello stato $\ket{-}$, per il ritorno di fase descritto in 3.1 l’oracolo agisce sul registro d’ingresso secondo la regola

$$\ket{x} \mapsto (-1)^{f(x)} \ket{x}.$$

Segue il **diffusore**, la cui azione è indipendente da $f$. Se $\bar{a}$ è la media aritmetica delle ampiezze dopo l’interrogazione, il diffusore riflette ciascuna ampiezza rispetto alla media e la trasforma secondo la legge

$$a_x \mapsto 2\bar{a} - a_x.$$

Poiché la (2) inverte il segno dello scarto di ciascuna ampiezza dalla media, la somma degli scarti rimane nulla e la media si conserva. Nell’esempio della figura le otto ampiezze iniziali valgono circa 0,354. Quando l’oracolo cambia il segno di quella associata a 101, la media scende a circa 0,265. La riflessione porta quindi l’ampiezza di 101 da −0,354 a circa 0,884, con una probabilità di successo che, calcolata prima degli arrotondamenti, vale 25/32.

```figura nome=media
Ogni colonna rappresenta l’ampiezza della stringa indicata alla base. La linea rossa, che segna la media, si sposta a ogni applicazione dell’oracolo e rimane ferma durante l’azione del diffusore. Dopo la seconda iterazione le sette colonne dirette verso il basso corrispondono ad ampiezze negative.
```

## Una sola interrogazione per quattro elementi {#quattro}

Con $N = 4$ le tre ampiezze degli elementi che non soddisfano la condizione si annullano già alla prima applicazione del diffusore. Infatti, delle quattro ampiezze iniziali, tutte pari a 1/2, soltanto quella della soluzione diventa $-1/2$ dopo l’interrogazione. La media vale quindi

$$\bar{a} = \frac{1}{4}\left(3 \cdot \frac{1}{2} - \frac{1}{2}\right) = \frac{1}{4}.$$

Sostituendo la (3) nella (2) si ottiene $2 \cdot 1/4 - 1/2 = 0$ per ciascuno dei tre elementi esclusi e $2 \cdot 1/4 + 1/2 = 1$ per la soluzione. Nel programma la soluzione è 11, perciò l’oracolo si riduce alla porta CZ, che cambia il segno dell’ampiezza soltanto quando entrambi i qubit valgono uno.

Nella scheda **Ampiezze**, subito prima della misura, la freccia di 11 ha lunghezza unitaria e punta verso sinistra, quindi l’ampiezza vale −1. Per spiegare la differenza di segno rispetto al calcolo occorre esaminare il circuito del diffusore.

```esempio vista=amplitudes
// L’oracolo riconosce 11 fra le quattro stringhe di due bit.

// I due qubit di q rappresentano le cifre della stringa.
qubit[2] q;
// I bit di c conservano il risultato della misura.
bit[2] c;
// Le due H assegnano ampiezza 1/2 a ciascuna stringa.
h q;
// La prima CZ cambia il segno della sola ampiezza di 11.
cz q[1], q[0];
// Le due H portano la componente lungo lo stato uniforme nella direzione di 00.
h q;
// Le due X scambiano 00 con 11 e 01 con 10.
x q;
// La seconda CZ cambia il segno della componente che prima delle X corrispondeva a 00.
cz q[1], q[0];
// Le due X ripristinano l’ordine delle componenti.
x q;
// Tornando alla base di calcolo si ottiene ampiezza −1 per 11.
h q;
// La misura delle due cifre dà 11 con certezza.
c = measure q;
```
```uscita
11 1
```

## Il segno del diffusore nel circuito a due qubit {#diffusore}

Per calcolare la proiezione dello stato sulla retta generata dal vettore uniforme $\ket{u}$ si moltiplica quest’ultimo per il prodotto scalare $\braket{u}{\psi} = \sqrt{N}\,\bar{a}$. Il fattore di normalizzazione del vettore uniforme compensa la radice che compare nel prodotto scalare, per cui ogni componente della proiezione è uguale alla media delle ampiezze dello stato di partenza. Raddoppiando la proiezione e sottraendo lo stato di partenza si ritrova la (2), alla quale corrisponde l’operatore

$$D = 2\ket{u}\bra{u} - I,$$

che lascia invariato $\ket{u}$ e cambia il segno della componente ortogonale. Per realizzare la riflessione si può cambiare base con una porta H su ciascun qubit, poiché queste porte trasformano $\ket{u}$ in $\ket{0 \ldots 0}$ e viceversa. Nella nuova base il diffusore deve dunque conservare il segno dell’ampiezza di $\ket{0 \ldots 0}$ e invertire quello di tutte le altre.

Nel programma, invece, le porte X che precedono e seguono la seconda CZ fanno sì che cambi segno soltanto l’ampiezza di $\ket{00}$. Tornando alla base di partenza si ottiene così $-D$. Tutte le ampiezze differiscono da quelle calcolate con la (2) per uno stesso fattore −1, ossia per una fase globale che lascia invariate le probabilità di misura.

Per cercare 01 si modifica soltanto l’oracolo. Poiché nella stringa cercata la cifra di sinistra vale zero, la prima porta X su q[1] trasforma 01 in 11. La seconda X, applicata dopo la CZ, ripristina la cifra e lascia il segno negativo alla sola ampiezza di 01.

```esempio vista=interference
// Il secondo circuito conserva il diffusore del primo e cerca la stringa 01.

// Il qubit q[1] rappresenta la cifra di sinistra e q[0] quella di destra.
qubit[2] q;
// Il registro c conserva le due cifre misurate.
bit[2] c;
// Le due H preparano la sovrapposizione uniforme.
h q;
// La prima X porta la stringa 01 in 11.
x q[1];
// La CZ cambia il segno della sola ampiezza di 11.
cz q[1], q[0];
// La seconda X riporta in 01 la componente che ha cambiato segno.
x q[1];
// Le due H trasformano lo stato uniforme in 00.
h q;
// Le due X portano in 11 la componente di 00.
x q;
// La CZ cambia il segno di questa componente.
cz q[1], q[0];
// Le due X annullano la permutazione delle stringhe.
x q;
// Le due H finali danno ampiezza −1 per 01 e zero per le altre stringhe.
h q;
// La misura dà 01 con certezza.
c = measure q;
```
```uscita
01 1
```

## Crescita della probabilità nelle prime iterazioni {#classico}

Nella ricerca classica senza ripetizioni, ogni nuova interrogazione aggiunge $1/N$ alla probabilità complessiva di aver individuato la soluzione mediante una risposta positiva. Dopo $k$ interrogazioni questa probabilità vale $k/N$. Se al termine si può indicare un elemento ancora inesplorato, si guadagna un’ulteriore possibilità di successo, come mostra il confronto su 64 elementi della lezione 6.2.

Nel circuito di Grover, finché la media delle ampiezze dopo l’interrogazione rimane prossima al valore iniziale, la (2) aggiunge all’**ampiezza** della soluzione circa il doppio di quel valore a ogni iterazione. Dopo $k$ iterazioni, quando l’incremento accumulato prevale sul contributo iniziale, l’ampiezza è circa $2k/\sqrt{N}$ e la probabilità di successo, per la regola di Born, è circa $4k^2/N$. Questa approssimazione richiede che il numero di iterazioni sia ancora piccolo rispetto alla radice quadrata della cardinalità dell’insieme. La descrizione geometrica di 6.2 permette di seguire l’evoluzione anche oltre il primo massimo.

## Esercizio: Oracolo di fase per la stringa 10 {#casella_10}

Si completi il circuito inserendo fra la preparazione e il diffusore un oracolo che cambi il segno della sola ampiezza di 10. Si conservino le istruzioni già presenti e si verifichi che la misura dia 10 con certezza.

```inizio
qubit[2] q;
bit[2] c;
h q;
// Si inserisca qui l’oracolo per 10.

// Le cinque istruzioni successive realizzano il diffusore a meno di una fase globale.
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit[2] q;
bit[2] c;
h q;
// Le due X sulla cifra di destra fanno agire la CZ sulla componente di 10.
x q[0];
cz q[1], q[0];
x q[0];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```sbagliata
qubit[2] q;
bit[2] c;
h q;
z q[1];
h q;
x q;
cz q[1], q[0];
x q;
h q;
c = measure q;
```
```regola dopo=2
Si conservino la preparazione, il diffusore e la misura. L’oracolo deve cambiare il segno della sola ampiezza di 10.
```
```suggerimento
La stringa 10 differisce da 11 nella cifra di destra, rappresentata dal qubit q[0]. Si consideri l’effetto di invertire questa cifra prima e dopo la CZ.
```
