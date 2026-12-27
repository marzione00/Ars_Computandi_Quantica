---
titolo: La ricerca senza struttura
obiettivo: Descrivere l’algoritmo di Grover e seguirlo su quattro possibilità.
simbolo: ago
slide: 61
fonti: L. K. Grover, A Fast Quantum Mechanical Algorithm for Database Search, 1996 | L. K. Grover, Quantum Mechanics Helps in Searching for a Needle in a Haystack, 1997 | Mermin, §§4.2, 4.5
---
Gli algoritmi di Simon e di Shor devono la propria efficacia a una regolarità della funzione esaminata. Nel 1996 Lov Grover, anch’egli ricercatore dei Bell Laboratories, pose la questione opposta: quale vantaggio si possa ottenere quando nulla è noto della funzione, se non che assume il valore 1 in uno o in pochi punti. La risposta fu un algoritmo che trova uno di questi punti con un numero di interrogazioni proporzionale alla radice quadrata di quello delle possibilità. Il vantaggio è più modesto di quello esponenziale, ma il campo di applicazione è molto più esteso, giacché quasi ogni problema di ricerca si può ricondurre a questa forma.

## Il problema e il suo costo classico {#problema}

Sia $f$ una funzione che associa un bit a ciascuno di $N$ elementi, e siano **soluzioni** gli elementi sui quali essa vale 1. Si supponga che la soluzione sia una sola e che la funzione sia accessibile unicamente attraverso un oracolo. Un procedimento classico esamina gli elementi uno dopo l’altro, e poiché ogni risposta negativa esclude soltanto l’elemento interrogato, dopo $k$ interrogazioni la probabilità di avere incontrato la soluzione è $k/N$; ne occorrono in media $(N+1)/2$, e nessuna strategia classica può ridurne il numero.

Il titolo dell’articolo originale fa riferimento alla ricerca in un archivio, ma il paragone va inteso con cautela. L’oracolo è un circuito capace di riconoscere una soluzione quando gli viene presentata, per esempio di verificare se una chiave decifra correttamente un messaggio o se un’assegnazione soddisfa una formula. Per un elenco di dati privo di regole il circuito dovrebbe contenere l’elenco stesso, e la sua costruzione avrebbe un costo proporzionale a $N$, sufficiente ad annullare il beneficio.

## Le due operazioni {#operazioni}

L’algoritmo parte dalla sovrapposizione uniforme, nella quale tutte le ampiezze valgono $1/\sqrt{N}$, e ripete due operazioni.

La prima è l’applicazione dell’oracolo con il bersaglio nello stato $\ket{-}$, che per il ritorno di fase cambia il segno delle ampiezze delle soluzioni:

$$\ket{x} \mapsto (-1)^{f(x)} \ket{x}.$$

La seconda, il **diffusore**, non dipende da $f$ e trasforma ogni ampiezza nella simmetrica rispetto alla media $\bar{a}$ di tutte:

$$a_x \mapsto 2\bar{a} - a_x.$$

L’oracolo rende negativa l’ampiezza della soluzione e lascia la media di poco inferiore alle ampiezze restanti. La riflessione che segue riporta queste ultime quasi al valore precedente e trasferisce alla soluzione circa il doppio della media, facendone aumentare il modulo.

```figura nome=media
Due iterazioni dell’algoritmo su otto elementi, con soluzione 101. Le colonne rivolte verso il basso rappresentano ampiezze negative, la linea rossa la media.
```

## Quattro elementi {#quattro}

Con $N = 4$ il calcolo si completa in una sola iterazione. Le ampiezze iniziali valgono 1/2; dopo l’oracolo quella della soluzione è $-1/2$, e la media

$$\bar{a} = \frac{1}{4}\left(3 \cdot \frac{1}{2} - \frac{1}{2}\right) = \frac{1}{4}.$$

Per la (2) le tre ampiezze ordinarie diventano $2 \cdot 1/4 - 1/2 = 0$, e quella della soluzione $2 \cdot 1/4 + 1/2 = 1$. La misura fornisce la soluzione con certezza dopo una sola interrogazione, mentre un procedimento classico ne richiede fino a tre.

```esempio vista=amplitudes
// Trova la soluzione 11 fra quattro elementi con una sola interrogazione.

// Il registro distingue quattro elementi.
qubit[2] q;
// Due bit conservano l’elemento trovato.
bit[2] c;
// Prepara quattro ampiezze uguali a 1/2.
h q;
// L’oracolo cambia il segno dell’ampiezza di 11.
cz q[1], q[0];
// Il diffusore comincia riportando lo stato uniforme in 00.
h q;
// Trasforma 00 in 11.
x q;
// Cambia il segno dell’ampiezza di 11.
cz q[1], q[0];
// Riporta 11 in 00.
x q;
// Conclude il diffusore, e concentra l’ampiezza sulla soluzione.
h q;
// Legge la soluzione, che si presenta con certezza.
c = measure q;
```
```uscita
11 1
```

## Il circuito del diffusore {#diffusore}

La media delle ampiezze è legata al prodotto scalare con lo stato uniforme $\ket{u}$, poiché $\braket{u}{\psi} = \sqrt{N}\,\bar{a}$. La (2) equivale perciò all’operatore

$$D = 2\ket{u}\bra{u} - I,$$

una riflessione che lascia invariato $\ket{u}$ e cambia segno a ogni stato ortogonale a esso. Le porte H trasformano $\ket{u}$ in $\ket{0 \ldots 0}$ e viceversa, sicché fra due serie di porte H è sufficiente un’operazione che distingua $\ket{0 \ldots 0}$ dagli altri stati di base. Il programma la realizza con le porte X e una fase controllata, che cambiano segno al solo $\ket{00}$; il risultato è l’operatore $-D$, e la differenza consiste in una fase comune, priva di effetti osservabili.

Nel programma seguente la soluzione è 01, e cambia il solo oracolo.

```esempio vista=interference
// Trova la soluzione 01 fra quattro elementi con lo stesso diffusore.

// Il registro distingue quattro elementi.
qubit[2] q;
// Due bit conservano l’elemento trovato.
bit[2] c;
// Prepara quattro ampiezze uguali a 1/2.
h q;
// L’oracolo inverte la prima cifra, e trasforma così 01 in 11.
x q[1];
// Cambia il segno dell’ampiezza di 11.
cz q[1], q[0];
// Ripristina la prima cifra: il segno resta associato a 01.
x q[1];
// Il diffusore comincia riportando lo stato uniforme in 00.
h q;
// Trasforma 00 in 11.
x q;
// Cambia il segno dell’ampiezza di 11.
cz q[1], q[0];
// Riporta 11 in 00.
x q;
// Conclude il diffusore, e concentra l’ampiezza sulla soluzione.
h q;
// Legge la soluzione, che si presenta con certezza.
c = measure q;
```
```uscita
01 1
```

## Il corrispettivo classico {#classico}

La ricerca esaustiva è il procedimento più generale dell’informatica, e il termine di confronto di tutti gli altri. Un algoritmo probabilistico che estragga elementi a caso ha a ogni passo una probabilità di successo $1/N$, e dopo $k$ passi una probabilità prossima a $k/N$, che cresce linearmente con il numero dei tentativi. L’algoritmo di Grover accresce a ogni passo, di una quantità quasi costante, l’**ampiezza** della soluzione, che dopo $k$ passi è dell’ordine di $2k/\sqrt{N}$; la probabilità, che ne è il quadrato, cresce come $4k^2/N$. Il vantaggio quadratico deriva dunque dalla regola di Born, perché a crescere in proporzione al numero dei passi è l’ampiezza, della quale la probabilità è il quadrato.

## Esercizio: L’oracolo per 10 {#casella_10}

Si scriva l’oracolo che cambia il segno dell’ampiezza di 10.

```inizio
qubit[2] q;
bit[2] c;
h q;
// L’oracolo.

// Il diffusore.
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
// La seconda cifra viene invertita prima della fase controllata e ripristinata dopo.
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
```suggerimento
La porta `cz` agisce sul solo stato 11: occorre trasformare 10 in 11, applicarla e tornare indietro.
```
