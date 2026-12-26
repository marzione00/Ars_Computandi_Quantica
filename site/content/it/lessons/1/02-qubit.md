---
titolo: Che cosa contiene un qubit
obiettivo: Leggere le ampiezze di un qubit e collocarlo sulla sfera di Bloch.
simbolo: sfera
slide: 169
fonti: Mermin, §§1.5, 1.8 | Haroche, Raimond, §3.3
---
Un bit si trova in uno di due stati. Un **qubit** ha due stati distinguibili, scritti $\ket{0}$ e $\ket{1}$, e può trovarsi in qualunque loro combinazione

$$\ket{\psi} = \alpha\ket{0} + \beta\ket{1}.$$

I numeri complessi $\alpha$ e $\beta$ sono le ampiezze. La lettura restituisce 0 con probabilità $|\alpha|^2$ e 1 con probabilità $|\beta|^2$, perciò la somma dei due quadrati vale 1. Dopo la lettura il qubit si trova nello stato corrispondente all’esito: una seconda lettura ripete la prima.

```esempio vista=amplitudes
// Prepara un qubit con ampiezze 3/5 e 4/5.

// Il qubit, che parte da 0.
qubit q;
// Il bit per l’esito.
bit c;
// La rotazione di un angolo t produce le ampiezze cos(t/2) e sin(t/2).
ry(2 * arccos(0.6)) q;
// Legge: 0 con probabilità 9/25, 1 con probabilità 16/25.
c = measure q;
```
```uscita
0 9/25
1 16/25
```

## La sfera di Bloch {#sfera}

Le due ampiezze contengono quattro numeri reali. La somma dei quadrati ne fissa uno; una fase comune a entrambe non ha effetti osservabili e ne toglie un altro. Restano due angoli, cioè un punto su una sfera.

Il polo superiore è $\ket{0}$, quello inferiore $\ket{1}$. L’altezza del punto decide le probabilità della lettura; la posizione attorno all’asse verticale è la fase relativa fra le due ampiezze. Tutti i punti dell’equatore danno 0 e 1 con probabilità 1/2, eppure sono stati diversi.

```esempio vista=spheres
// Due stati con le stesse probabilità, resi distinguibili.

// Il qubit che conterrà la somma delle due alternative.
qubit a;
// Il qubit che conterrà la loro differenza.
qubit b;
// Due bit: c[1] per a, c[0] per b.
bit[2] c;
// a: somma delle due alternative.
h a;
// b parte dalla stessa somma.
h b;
// Il termine 1 di b prende il segno meno. Fino a qui la lettura darebbe 0 o 1 a caso per entrambi.
z b;
// Un’altra H porta a dall’equatore della sfera al polo 0.
h a;
// La stessa porta manda b al polo 1.
h b;
// Legge a: l’esito è sempre 0.
c[1] = measure a;
// Legge b: l’esito è sempre 1.
c[0] = measure b;
```
```uscita
01 1
```

Nella scheda **Sfere** le due frecce puntano in direzioni opposte sull’equatore. Una lettura diretta non le distinguerebbe; dopo una rotazione si leggono con certezza 0 e 1. Che cosa si può sapere di un qubit dipende quindi anche dalla domanda che gli si pone.

## Esercizio: Un punto dell’equatore {#equatore}

Prepara lo stato $(\ket{0} + i\ket{1})/\sqrt{2}$, il punto indicato con +i sulla sfera.

```inizio
qubit q;
// Scrivi qui le porte.
```
```soluzione confronta=stato
qubit q;
// Prima la somma, poi una fase di 90 gradi su 1.
h q;
s q;
```
```sbagliata
qubit q;
h q;
```
```suggerimento
La porta `h` porta $\ket{0}$ nel punto +, anch’esso sull’equatore.
```
```suggerimento
Da + a +i la distanza è un quarto di giro attorno all’asse verticale: la porta `s` ruota la fase di 90 gradi.
```
