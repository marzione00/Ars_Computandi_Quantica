---
titolo: Dal periodo al messaggio
obiettivo: Decifrare un messaggio RSA usando soltanto dati pubblici.
simbolo: chiave
slide: 115
fonti: Mermin, §§3.1, 3.3, 3.10
---
RSA rende pubblici un modulo $N$, prodotto di due primi, e un esponente $e$. Chi vuole mandare il messaggio $m$ calcola $c = m^e \bmod N$. Il destinatario conosce i primi e ne ricava l’esponente che riporta a $m$.

Qui $N = 15$ ed $e = 3$. Il messaggio 7 diventa

$$c = 7^3 \bmod 15 = 343 \bmod 15 = 13.$$

Chi intercetta 13 vede soltanto numeri pubblici: 15, 3 e 13. Con un modo di trovare periodi può risalire al 7 senza scomporre $N$.

## Il periodo del cifrato {#cifrato}

Le potenze di 13 modulo 15 sono 13, 4, 7, 1: il periodo è 4. Il circuito lo trova come nella lezione precedente. Moltiplicare per 13 equivale a moltiplicare per $-2$: si fanno scorrere i bit di un posto e si invertono tutti, perché il complemento di un numero di quattro bit è 15 meno quel numero.

```esempio vista=results
// Il periodo di 13^x modulo 15, con soli dati pubblici.

// L’esponente x, da 0 a 7.
qubit[3] a;
// Il resto della potenza.
qubit[4] b;
// Tre bit per leggere la frequenza.
bit[3] c;

// Moltiplica per 13, cioè per -2: scorrimento e inversione.
gate per13 a, b, d, e {
  // Lo scorrimento: la seconda cifra al primo posto.
  swap a, b;
  // La terza al secondo.
  swap b, d;
  // La quarta al terzo, la prima in fondo.
  swap d, e;
  // L’inversione: da n a 15 − n, una cifra alla volta.
  x a;
  // Seconda cifra.
  x b;
  // Terza cifra.
  x d;
  // Quarta cifra.
  x e;
}
// Moltiplica per 4 modulo 15: scorrimento di due posti.
gate per4 a, b, d, e {
  // La prima cifra e la terza si scambiano.
  swap a, d;
  // La seconda e la quarta si scambiano.
  swap b, e;
}
// La QFT su tre qubit; a è il più significativo.
gate qft3 a, b, d {
  // La cifra più significativa.
  h a;
  // La seconda cifra le aggiunge un quarto di giro…
  cp(pi/2) b, a;
  // …la terza un ottavo.
  cp(pi/4) d, a;
  // La seconda cifra.
  h b;
  // La terza le aggiunge un quarto di giro.
  cp(pi/2) d, b;
  // L’ultima cifra.
  h d;
  // Rimette le cifre nell’ordine giusto.
  swap a, d;
}

// Gli otto esponenti insieme.
h a;
// Il secondo registro parte da 1.
x b[0];
// Un fattore 13 se la cifra delle unità dell’esponente è 1.
ctrl @ per13 a[0], b[3], b[2], b[1], b[0];
// Un fattore 4 se la seconda cifra è 1: 13 al quadrato dà resto 4.
ctrl @ per4 a[1], b[3], b[2], b[1], b[0];
// Dalla distanza fra gli esponenti alla frequenza.
inv @ qft3 a[2], a[1], a[0];
// Legge un multiplo di 2, da cui si ricava il periodo 4.
c = measure a;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

La lettura 010 vale 2/8, cioè 1/4: il periodo candidato è 4, e $13^4 \bmod 15 = 1$ lo conferma.

## Dal periodo al messaggio {#messaggio}

Il messaggio e il cifrato hanno lo stesso periodo, perché ciascuno è una potenza dell’altro. Serve un esponente $d'$ che annulli l’effetto di $e$ modulo $r$:

$$3 \cdot d' \equiv 1 \pmod{4}, \quad d' = 3.$$

Allora $c^{d'} = 13^3 = 2197$, che diviso per 15 dà resto 7. Il messaggio è stato ritrovato.

Il ragionamento vale quando il messaggio non ha divisori in comune con $N$; negli altri casi un massimo comune divisore rivela subito un fattore. Con un modulo di 2048 bit la parte classica resta immediata, mentre la ricerca del periodo richiede un calcolatore quantistico con correzione degli errori molto più grande di quelli esistenti.

## Esercizio: Un altro cifrato {#cifrato_4}

Il cifrato intercettato è 4. Completa il circuito, trova il periodo e controlla che il messaggio sia 4.

```inizio
qubit[3] a;
qubit[4] b;
bit[3] c;
gate per4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// Le potenze di 4 modulo 15.

inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```soluzione confronta=uscita
qubit[3] a;
qubit[4] b;
bit[3] c;
gate per4 a, b, d, e {
  swap a, d;
  swap b, e;
}
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
// Periodo 2: gli esiti sono 0 e 4, cioè 0 e 1/2.
// d' = 1, perché 3 dà resto 1 diviso per 2: il messaggio è 4.
ctrl @ per4 a[0], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```sbagliata
qubit[3] a;
qubit[4] b;
bit[3] c;
gate qft3 a, b, d {
  h a;
  cp(pi/2) b, a;
  cp(pi/4) d, a;
  h b;
  cp(pi/2) d, b;
  h d;
  swap a, d;
}
h a;
x b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```suggerimento
Il quadrato di 4 è 16, che dà resto 1: quanti fattori restano da calcolare?
```
