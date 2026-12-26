---
titolo: La trasformata di Fourier
obiettivo: Costruire il circuito e leggere una frequenza.
simbolo: onda
slide: 192
fonti: Mermin, §3.5
---
La trasformata di Fourier riconosce le ripetizioni: trasforma una successione periodica in pochi picchi, la cui distanza rivela il periodo. La versione quantistica, **QFT**, agisce sulle ampiezze. Con $Q = 2^n$,

$$\ket{x} \mapsto \frac{1}{\sqrt{Q}} \sum_{y=0}^{Q-1} e^{2\pi i\, x y / Q} \ket{y}.$$

L’uscita ha sempre ampiezze di uguale modulo. L’ingresso $x$ decide di quanto ruota la fase passando da un’etichetta alla successiva: $x$ giri completi lungo tutto il registro.

```esempio vista=amplitudes
// QFT su due qubit, con ingresso 01.

// Due qubit, che contano da 0 a 3.
qubit[2] q;
// L’ingresso: il numero 1, cioè 01.
x q[0];
// Il qubit più significativo.
h q[1];
// Una fase di 90 gradi quando entrambi valgono 1.
cp(pi/2) q[0], q[1];
// Il qubit meno significativo.
h q[0];
// Rimette i bit nell’ordine giusto.
swap q[1], q[0];
```
```uscita
00 1/4
01 1/4
10 1/4
11 1/4
```

Le quattro frecce finali puntano a 0°, 90°, 180° e 270°: un giro completo, come richiede $x = 1$. Con l’ingresso 10 farebbero due giri, alternando 0° e 180°.

Il circuito per $n$ qubit usa $n$ porte H e $n(n-1)/2$ fasi controllate, mentre la trasformata veloce classica compie circa $n 2^n$ operazioni. Il confronto richiede prudenza: una misura dopo la QFT estrae un’etichetta a caso, con probabilità pari al quadrato del modulo del suo coefficiente, e la lista completa resta inaccessibile.

## Leggere una frequenza {#frequenza}

La trasformata inversa fa il percorso opposto. Se le fasi ruotano con passo regolare, le raccoglie tutte in una sola etichetta. È il modo di misurare una fase.

```esempio vista=interference
// Una fase che avanza di 3/8 di giro a ogni passo, riconosciuta dalla QFT inversa.

// Tre qubit: otto valori, da 0 a 7.
qubit[3] q;
// Tre bit per leggere la frequenza.
bit[3] c;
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
// Otto ampiezze uguali.
h q;
// k percorre i tre qubit.
for int k in [0:2] {
  // Il qubit k ruota di 3/8 di giro per 2^k: le fasi diventano regolari.
  p(2*pi * 3/8 * 2**k) q[k];
}
// inv @ percorre la porta a ritroso: le fasi diventano un numero.
inv @ qft3 q[2], q[1], q[0];
// Legge 011, cioè 3.
c = measure q;
```
```uscita
011 1
```

Con una frequenza che non è un multiplo esatto di 1/8 la lettura si concentra sui valori più vicini. Prova a sostituire 3/8 con 0.3 e guarda la scheda **Risultati**.

## Esercizio: La trasformata di zero {#qft_zero}

La QFT di $\ket{00}$ ha tutte le fasi uguali. Costruiscila sui due qubit con il minor numero di porte.

```inizio
qubit[2] q;
// Scrivi qui le porte.
```
```soluzione confronta=stato
qubit[2] q;
// Senza alcun 1 le fasi controllate non agiscono: restano le due H.
h q;
```
```sbagliata
qubit[2] q;
h q[1];
```
```suggerimento
Quali porte del circuito hanno effetto quando tutti i controlli valgono 0?
```
