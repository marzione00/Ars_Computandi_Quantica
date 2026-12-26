---
titolo: Uno fra quattro
obiettivo: Trovare con certezza una soluzione con una sola iterazione.
simbolo: ago
slide: 61
fonti: Mermin, §§4.2, 4.5
---
Quattro caselle, una sola contiene la soluzione. Un verificatore riconosce la casella giusta quando gliela si mostra e non dà altri indizi. Provando a caso ne servono in media più di due; l’algoritmo di Grover la trova con certezza consultando il verificatore **una** volta.

Le caselle sono i quattro stati di due qubit. L’algoritmo alterna due operazioni.

1. L’**oracolo** cambia il segno dell’ampiezza della soluzione. Le probabilità restano uguali.
2. Il **diffusore** ribalta ogni ampiezza rispetto alla media: $a \mapsto 2\bar{a} - a$.

Con quattro ampiezze uguali a 1/2 e una rovesciata, la media è 1/4. Le tre comuni diventano $2 \cdot 1/4 - 1/2 = 0$, quella della soluzione $1/2 + 1/2 = 1$.

```esempio vista=amplitudes
// Grover su quattro caselle: la soluzione è 11.

// Due qubit: quattro caselle.
qubit[2] q;
// Due bit per la casella trovata.
bit[2] c;
// Tutte le caselle con ampiezza 1/2.
h q;
// L’oracolo: cambia segno a 11.
cz q[1], q[0];
// Il diffusore: porta la media delle ampiezze sullo stato 00.
h q;
// Porta 00 in 11.
x q;
// Cambia segno a 11.
cz q[1], q[0];
// Riporta 11 in 00.
x q;
// Torna alle caselle: la soluzione è stata ribaltata rispetto alla media.
h q;
// Legge la casella: 11 con certezza.
c = measure q;
```
```uscita
11 1
```

## Il circuito del diffusore {#diffusore}

Le due H portano lo stato uniforme in $\ket{00}$ e viceversa. Fra le H basta quindi un’operazione che distingua $\ket{00}$ dagli altri stati: le X e la `cz` ne cambiano il segno. Il risultato è l’opposto del ribaltamento descritto sopra, e la differenza è una fase comune che nessuna misura può rivelare.

Il diffusore è lo stesso per qualunque soluzione. L’informazione sul problema entra soltanto dall’oracolo.

```esempio vista=interference
// La stessa ricerca con soluzione 01.

// Due qubit: quattro caselle.
qubit[2] q;
// Due bit per la casella trovata.
bit[2] c;
// Tutte le caselle con ampiezza 1/2.
h q;
// L’oracolo riconosce 01: inverte q[1], così 01 diventa 11.
x q[1];
// Cambia segno a 11.
cz q[1], q[0];
// Rimette q[1] com’era: il segno resta su 01.
x q[1];
// Il diffusore: porta la media delle ampiezze sullo stato 00.
h q;
// Porta 00 in 11.
x q;
// Cambia segno a 11.
cz q[1], q[0];
// Riporta 11 in 00.
x q;
// Torna alle caselle: la soluzione è stata ribaltata rispetto alla media.
h q;
// Legge la casella: 01 con certezza.
c = measure q;
```
```uscita
01 1
```

## Esercizio: La casella 10 {#casella_10}

Scrivi l’oracolo che marca 10.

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
// Lo 0 di q[0] diventa 1 per il tempo della cz.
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
La `cz` cambia segno soltanto quando entrambi i qubit valgono 1: porta 10 in 11, applicala, torna indietro.
```
