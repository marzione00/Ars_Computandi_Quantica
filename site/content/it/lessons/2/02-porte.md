---
titolo: Una porta è una matrice
obiettivo: Leggere una matrice unitaria per colonne e comporre due porte.
simbolo: matrice
slide: 354
fonti: Mermin, §§1.3, 1.6
---
Una porta trasforma lo stato in modo lineare, perciò basta sapere che cosa fa ai vettori di base. I risultati, affiancati, sono le **colonne** della sua matrice.

La porta H manda $\ket{0}$ in $(\ket{0} + \ket{1})/\sqrt{2}$ e $\ket{1}$ in $(\ket{0} - \ket{1})/\sqrt{2}$, dunque

$$H = \frac{1}{\sqrt{2}} \pmatrix{1 & 1 \\ 1 & -1}.$$

Le probabilità devono sempre sommare a 1. Le matrici che lo garantiscono per ogni stato sono quelle **unitarie**: la loro inversa si ottiene trasponendo e coniugando, $U^\dagger U = I$. Ne segue che ogni porta si può disfare.

## Comporre {#comporre}

In un circuito il tempo va da sinistra a destra; in un prodotto di matrici agisce per primo il fattore più a destra. Applicare H, poi Z, poi H corrisponde al prodotto $H Z H$, che risulta uguale a X.

```esempio vista=matrix
// H, Z, H: una fase diventa uno scambio.

// Il qubit, nello stato 0.
qubit q;
// Le due ampiezze diventano uguali.
h q;
// La seconda cambia segno.
z q;
// La differenza di segno porta tutto sul valore 1.
h q;
```
```uscita
1 1
```

Osserva la scheda **Matrice** a ogni passo, poi torna alle ampiezze. Z cambia soltanto un segno; le due H lo trasformano in uno scambio fra 0 e 1. Questa identità tornerà in tutti gli algoritmi: si scrive l’informazione nelle fasi e la si rende leggibile alla fine.

## L’ordine conta {#ordine}

I prodotti di matrici dipendono dall’ordine. Qui la stessa coppia di porte agisce sui due qubit in ordine opposto.

```esempio vista=spheres
// Le stesse due porte in ordine diverso.

// Il qubit che riceve prima H e poi Z.
qubit a;
// Il qubit che riceve prima Z e poi H.
qubit b;
// Due bit: c[1] per a, c[0] per b.
bit[2] c;
// a diventa 0 + 1.
h a;
// a diventa 0 − 1.
z a;
// Su 0 la porta Z non ha effetto.
z b;
// b diventa 0 + 1.
h b;
// Un’ultima H rende visibile la differenza: a finisce in 1.
h a;
// b finisce in 0.
h b;
// Legge a.
c[1] = measure a;
// Legge b.
c[0] = measure b;
```
```uscita
10 1
```

## Esercizio: Z senza Z {#z_senza_z}

Costruisci una porta equivalente a Z usando soltanto `h` e `x`. La verifica prova tutti gli ingressi.

```inizio
qubit q;
// Scrivi qui le porte.
```
```soluzione confronta=trasformazione
qubit q;
// La stessa identità, letta nell’altro verso.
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
```regola vieta="\b(z|s|t|p|rz|rx|ry|U|y|cz)\b"
Usa soltanto h e x.
```
```suggerimento
Se $H Z H = X$, moltiplicando a sinistra e a destra per H si trova…
```
