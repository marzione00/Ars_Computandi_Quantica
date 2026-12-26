---
titolo: Trovare un periodo
obiettivo: Ottenere da una misura il periodo di una moltiplicazione modulare.
simbolo: periodo
slide: 152
fonti: Mermin, §§3.4, 3.7
---
Le potenze di un numero, ridotte modulo $N$, si ripetono. Per la base 2 e il modulo 15 i resti sono 1, 2, 4, 8, 1, 2, 4, 8…: il periodo è $r = 4$. Con numeri grandi trovare $r$ è difficile per ogni metodo classico noto, e da $r$ dipende la sicurezza di RSA.

Il circuito ha due registri. Nel primo, `a`, si preparano tutti gli esponenti $x$; nel secondo, `b`, si calcola $2^x \bmod 15$. Ogni resto è legato agli esponenti che lo producono, distanti fra loro 4. La QFT inversa trasforma quella distanza in una frequenza.

## Moltiplicare modulo 15 {#moltiplicare}

La base 2 permette un circuito minuscolo. Raddoppiare un numero di quattro bit modulo 15 equivale a far scorrere i bit di un posto, riportando in fondo quello che esce: bastano tre scambi. Per $2^x$ si applica «per 2» quando il bit 0 dell’esponente vale 1, «per 4» quando vale 1 il bit 1; «per 16» è l’identità, perché 16 dà resto 1.

```esempio vista=results
// Il periodo di 2^x modulo 15.

// L’esponente x, da 0 a 7.
qubit[3] a;
// Il resto della potenza, da 0 a 14.
qubit[4] b;
// Tre bit per leggere la frequenza.
bit[3] c;

// Moltiplica per 2 modulo 15: i quattro bit scorrono di un posto.
gate per2 a, b, d, e {
  // La seconda cifra passa al primo posto.
  swap a, b;
  // La terza passa al secondo.
  swap b, d;
  // La quarta passa al terzo, e la prima arriva in fondo.
  swap d, e;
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
// Se la cifra delle unità dell’esponente è 1, moltiplica per 2.
ctrl @ per2 a[0], b[3], b[2], b[1], b[0];
// Se la seconda cifra è 1, moltiplica per 4. Per la terza il fattore sarebbe 16, che dà resto 1.
ctrl @ per4 a[1], b[3], b[2], b[1], b[0];
// Dalla distanza fra gli esponenti alla frequenza.
inv @ qft3 a[2], a[1], a[0];
// Legge un multiplo di 8 diviso per il periodo.
c = measure a;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

## Leggere il periodo {#leggere}

Gli esiti sono 0, 2, 4, 6: multipli di $Q/r = 8/4 = 2$. Ogni lettura $m$ fornisce la frazione $m/Q = k/r$.

| Lettura | Frazione | Denominatore |
|---|---|---|
| 010 | 2/8 = 1/4 | 4 |
| 110 | 6/8 = 3/4 | 4 |
| 100 | 4/8 = 1/2 | 2, un divisore di 4 |
| 000 | 0 | nessuna indicazione |

Metà delle letture dà subito il periodo; le altre obbligano a ripetere. Il candidato si controlla con un calcolo classico immediato: $2^4 = 16$ dà resto 1.

In questo esempio il periodo divide esattamente 8 e i picchi cadono su numeri interi. In generale cadono vicino, e la frazione si ricostruisce con le **frazioni continue**. Per questo il registro degli esponenti ha di solito il doppio dei bit di $N$. La moltiplicazione, qui, si riduce a pochi scambi; per un modulo qualunque serve un circuito aritmetico completo, che è la parte più costosa dell’algoritmo di Shor.

## Esercizio: Un altro periodo {#base_4}

Modifica il circuito perché calcoli $4^x \bmod 15$. Il periodo diventa 2 e gli esiti sono due.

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
// Una sola moltiplicazione controllata: per quale bit dell’esponente?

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
// 4 elevato a 1 è 4; già il quadrato, 16, dà resto 1.
ctrl @ per4 a[0], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```sbagliata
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
ctrl @ per4 a[1], b[3], b[2], b[1], b[0];
inv @ qft3 a[2], a[1], a[0];
c = measure a;
```
```suggerimento
$4^x = 4^{x_0} \cdot 16^{x_1} \cdot 256^{x_2}$. Quali di questi fattori danno resto diverso da 1?
```
