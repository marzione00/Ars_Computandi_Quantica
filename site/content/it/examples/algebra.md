---
titolo: Algebra
obiettivo: Verificare con tre programmi una composizione di riflessioni, una decomposizione di Schmidt e un sottospazio ortogonale.
---
## Composizione di due riflessioni {#riflessioni}

Nel piano degli stati con ampiezze reali, le porte Z e H rappresentano due riflessioni rispetto a rette inclinate di 0° e 22,5°. Come si è dimostrato nella lezione 5, la loro composizione produce una rotazione di 45°, pari al doppio dell’angolo fra le rette. Due applicazioni successive trasformano pertanto lo stato $\ket{0}$ nello stato $\ket{1}$ con una rotazione di 90°, mentre otto applicazioni riportano il vettore nella posizione iniziale.

```esempio vista=amplitudes
// Applica due volte la rotazione composta dalle riflessioni Z e H.

// Il vettore si trova inizialmente sul primo asse.
qubit q;
// Riflette rispetto al primo asse, sul quale il vettore giace.
z q;
// Riflette rispetto alla retta inclinata di 22,5 gradi: il vettore è ora a 45 gradi.
h q;
// Riflette di nuovo rispetto al primo asse.
z q;
// Completa la seconda rotazione, che porta il vettore a 90 gradi.
h q;
```
```uscita
1 1
```

## Una decomposizione di Schmidt {#schmidt}

Uno stato di due qubit si può sempre scrivere con due termini, scegliendo per ciascun qubit una base adatta. Il programma parte dallo stato $\frac{\sqrt{3}}{2}\ket{00} + \frac{1}{2}\ket{11}$, che ha già questa forma, la rende irriconoscibile ruotando i due qubit di angoli diversi, e la ripristina con le rotazioni inverse. I coefficienti non sono cambiati, poiché nessuna operazione unitaria eseguita separatamente sui due qubit li può modificare.

```esempio vista=bonds
// Nasconde una decomposizione di Schmidt con due rotazioni locali e la ritrova.

// Il primo qubit della coppia.
qubit a;
// Il secondo qubit.
qubit b;
// Assegna al primo qubit le ampiezze √3/2 e 1/2, che saranno i coefficienti di Schmidt.
ry(pi/3) a;
// Estende il valore al secondo qubit: lo stato ha due termini, 00 e 11.
cx a, b;
// Ruota il primo qubit: nella base ordinaria compaiono altri termini.
ry(0.7) a;
// Ruota il secondo qubit di un angolo diverso.
ry(-1.1) b;
// Torna alla base di Schmidt del primo qubit.
ry(-0.7) a;
// Torna a quella del secondo.
ry(1.1) b;
```
```uscita
00 3/4
11 1/4
```

## Il complemento ortogonale di un sottospazio {#ortogonale}

Le stringhe 000 e 110 formano un sottospazio dello spazio dei tre bit. Preparandone la sovrapposizione uniforme e applicando una porta H a ciascun qubit si ottiene quella delle stringhe ortogonali a entrambe, che hanno le prime due cifre uguali. Il prodotto dei numeri di elementi dei due sottospazi è $2 \cdot 4 = 2^3$, come afferma il teorema della lezione 12. L’algoritmo di Simon, nel modulo 4, si fonda su questa trasformazione.

```esempio vista=results
// Trasforma un sottospazio di stringhe in quello ortogonale.

// Tre qubit rappresentano le tre cifre, da sinistra a destra.
qubit[3] q;
// Porta la prima cifra in una sovrapposizione di 0 e 1.
h q[2];
// Rende la seconda cifra uguale alla prima: le stringhe presenti sono 000 e 110.
cx q[2], q[1];
// Applica una porta H a ogni cifra, e passa alle stringhe ortogonali.
h q;
```
```uscita
000 1/4
001 1/4
110 1/4
111 1/4
```
