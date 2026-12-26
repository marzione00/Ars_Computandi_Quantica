---
titolo: Lo stato come vettore
obiettivo: Passare dalla notazione di Dirac alla lista delle ampiezze.
simbolo: vettori
slide: 319
fonti: Mermin, app. A
---
Lo stato di un qubit è una coppia di numeri complessi, cioè un vettore. La notazione di Dirac dà un nome ai vettori di base:

$$\ket{0} = \pmatrix{1 \\ 0}, \quad \ket{1} = \pmatrix{0 \\ 1}, \quad \alpha\ket{0} + \beta\ket{1} = \pmatrix{\alpha \\ \beta}.$$

Il simbolo $\bra{\psi}$ indica lo stesso vettore scritto in riga, con i coniugati delle ampiezze. Accostando una riga e una colonna si ottiene il **prodotto scalare** $\braket{\phi}{\psi}$, un numero. Vale 0 quando i due stati sono ortogonali, cioè distinguibili con certezza, e ha modulo 1 quando sono lo stesso stato a meno di una fase.

## Più qubit {#registri}

Con due qubit gli stati di base sono quattro: $\ket{00}, \ket{01}, \ket{10}, \ket{11}$. Le ampiezze di due qubit indipendenti si moltiplicano, come le probabilità di due monete. Il vettore che ne risulta è il **prodotto tensoriale**:

$$\pmatrix{a \\ b} \otimes \pmatrix{c \\ d} = \pmatrix{ac \\ ad \\ bc \\ bd}.$$

Il programma prepara $(3, 4)/5$ sul primo qubit e $(1, i)/\sqrt{2}$ sul secondo.

```esempio vista=amplitudes
// Due qubit indipendenti: le quattro ampiezze sono prodotti.

// Il primo qubit: la cifra di sinistra.
qubit a;
// Il secondo qubit: la cifra di destra.
qubit b;
// a = (3, 4)/5.
ry(2 * arccos(0.6)) a;
// b = (1, 1)/√2.
h b;
// b = (1, i)/√2: la seconda ampiezza gira di 90 gradi.
s b;
```
```uscita
00 9/50
01 9/50
10 16/50
11 16/50
```

Nella scheda **Ampiezze** le etichette seguono l’ordine del disegno: prima `a`, poi `b`. Le frecce di $\ket{01}$ e $\ket{11}$ sono ruotate di 90 gradi, perché contengono il fattore $i$ del secondo qubit.

Ogni qubit aggiunto raddoppia il numero delle ampiezze: con $n$ qubit sono $2^n$. Questo laboratorio le conserva tutte e si ferma a 12 qubit, cioè 4096 ampiezze. Con cinquanta sarebbero più di un milione di miliardi.

La lettura, però, restituisce soltanto $n$ bit. Le ampiezze servono al calcolo e restano inaccessibili: progettare un algoritmo quantistico significa fare in modo che quelle utili crescano prima della misura.

## Esercizio: Il vettore giusto {#vettore}

Prepara lo stato con ampiezze $(0, 1, 0, 1)/\sqrt{2}$ nell’ordine 00, 01, 10, 11.

```inizio
qubit a;
qubit b;
// Scrivi qui le porte.
```
```soluzione confronta=stato
qubit a;
qubit b;
// a è in entrambi gli stati, b vale sempre 1.
h a;
x b;
```
```sbagliata
qubit a;
qubit b;
x a;
h b;
```
```suggerimento
Gli stati presenti sono 01 e 11: che cosa hanno in comune?
```
