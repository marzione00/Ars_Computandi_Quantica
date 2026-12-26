---
titolo: Il calcolo reversibile nei circuiti quantistici
obiettivo: Trasformare un calcolo classico in un circuito unitario e liberare i qubit ausiliari.
simbolo: reversibile
slide: 59
fonti: C. H. Bennett, Logical Reversibility of Computation, 1973 | E. Fredkin, T. Toffoli, Conservative Logic, 1982 | C. H. Bennett, Time/Space Trade-Offs for Reversible Computation, 1989 | Mermin, §§2.1, 2.3
---
Gli algoritmi quantistici contengono quasi sempre un calcolo classico, eseguito su una sovrapposizione di ingressi: la valutazione di una funzione, un’operazione aritmetica, la verifica di una condizione. Poiché le porte quantistiche sono invertibili, quel calcolo deve essere riformulato in modo reversibile. Gli strumenti necessari erano già disponibili quando il calcolo quantistico nacque, grazie alle ricerche sul costo energetico dell’informazione esposte nel modulo 0; Feynman li conosceva, e ne fece il punto di partenza del proprio modello.

## La forma generale {#forma}

Una funzione $f$ da $n$ a $m$ bit è in generale non invertibile, e la trasformazione $\ket{x} \mapsto \ket{f(x)}$ non può essere unitaria: due ingressi con lo stesso valore, che sono stati ortogonali, verrebbero portati nello stesso stato. Il rimedio consiste nel conservare l’ingresso e nel sommare il valore a un secondo registro:

$$U_f \ket{x}\ket{y} = \ket{x}\ket{y \oplus f(x)}.$$

L’operatore permuta gli stati di base, ed è il proprio inverso. Per la congiunzione di due bit coincide con la porta di Toffoli, scritta `ccx`. Il programma ne calcola i valori su tutti gli ingressi, contenuti in sovrapposizione nel registro `a`.

```esempio vista=amplitudes
// Calcola la congiunzione di due bit su una sovrapposizione di tutti gli ingressi.

// Il registro contiene i due bit dell’ingresso.
qubit[2] a;
// Il qubit riceve il valore della funzione.
qubit b;
// Prepara la sovrapposizione dei quattro ingressi.
h a;
// Inverte il bersaglio nel solo termine in cui entrambi i bit valgono 1.
ccx a[1], a[0], b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

Lo stato risultante associa a ciascun ingresso il valore corrispondente. Una misura ne estrae una sola coppia, e il modulo 4 discuterà quali conclusioni se ne possano trarre.

## I qubit ausiliari {#ausiliari}

Con la porta di Toffoli e l’inversione si costruisce qualunque funzione booleana, a condizione di disporre di qubit che conservino i valori intermedi. Un calcolo composto di $T$ porte classiche richiede in prima istanza $T$ qubit ausiliari, inizialmente uguali a 0, e produce la trasformazione

$$\ket{x}\ket{0}\ket{y} \mapsto \ket{x}\ket{g(x)}\ket{y \oplus f(x)},$$

dove $g(x)$ rappresenta l’insieme dei valori intermedi. In un calcolo classico essi verrebbero trascurati. Su una sovrapposizione di ingressi il registro ausiliario si comporta invece come l’ambiente del modulo 1: conserva una traccia di $x$, è entangled con gli altri registri, e impedisce ai termini di interferire.

Il procedimento di Bennett risolve la difficoltà in tre fasi. Si esegue il calcolo $C$, si copia il risultato su un registro a parte mediante porte CNOT, si applicano le inverse delle porte di $C$ nell’ordine opposto. Al termine il registro ausiliario è tornato a zero, ed è separato dagli altri.

```figura nome=pulizia
Il procedimento di Bennett. Il blocco C calcola il risultato insieme ai valori intermedi, una CNOT lo copia, il blocco inverso riporta a zero gli ausiliari.
```

La copia mediante CNOT è compatibile con l’impossibilità di clonare gli stati, che riguarda stati ignoti qualsiasi: qui si duplica il valore di una funzione, cioè uno stato di base, termine per termine.

## Un esempio {#pulire}

Si calcoli la funzione $f(x) = (x_2 \oplus x_1) \wedge x_0$, che richiede un ausiliario per il valore dello XOR. Il risultato viene scritto direttamente nel qubit `b` dalla porta di Toffoli, e le ultime due porte annullano l’effetto delle prime due.

```esempio vista=bonds
// Calcola la funzione (x2 XOR x1) AND x0 e riporta a zero l’ausiliario.

// Il registro contiene i tre bit dell’ingresso.
qubit[3] a;
// L’ausiliario conserva il valore intermedio.
qubit w;
// Il qubit riceve il risultato.
qubit b;
// Prepara la sovrapposizione degli otto ingressi.
h a;
// Copia nell’ausiliario la prima cifra.
cx a[2], w;
// Completa nell’ausiliario lo XOR delle prime due cifre.
cx a[1], w;
// Scrive il risultato, che è la congiunzione fra l’ausiliario e l’ultima cifra.
ccx w, a[0], b;
// Annulla la seconda operazione eseguita sull’ausiliario.
cx a[1], w;
// Annulla la prima, e l’ausiliario torna a 0 in tutti i termini.
cx a[2], w;
```
```uscita
00000 1/8
00100 1/8
01000 1/8
01101 1/8
10000 1/8
10101 1/8
11000 1/8
11100 1/8
```

Le etichette riportano nell’ordine le tre cifre dell’ingresso, l’ausiliario e il risultato. La quarta cifra vale 0 in ogni termine, e la scheda **Legami** conferma che l’ausiliario ha entropia nulla.

## Il costo della reversibilità {#costo}

Se il calcolo originale impiega $T$ porte e il risultato occupa $m$ bit, il circuito reversibile ne impiega

$$2T + m,$$

a cui si aggiungono i qubit ausiliari. Il tempo raddoppia, e la memoria cresce in proporzione al numero dei passi. Nel 1989 Bennett mostrò che la seconda conseguenza si può mitigare: suddividendo il calcolo in tratti, e cancellando i risultati parziali non appena sono serviti a produrre i successivi, un procedimento di tempo $T$ e memoria $S$ diventa reversibile con memoria dell’ordine di $S \log T$ e tempo $T^{1 + \varepsilon}$, con $\varepsilon$ piccolo a piacere.

Il risultato ha per il calcolo quantistico un significato teorico preciso. Ogni funzione calcolabile in modo efficiente da un circuito classico è calcolabile in modo efficiente da un circuito quantistico, e l’inclusione della classe P nella classe BQP ne è una conseguenza. Sul piano pratico, invece, l’aritmetica reversibile è la parte più onerosa di molti algoritmi: nel calcolo di Shor quasi tutte le porte appartengono all’elevamento a potenza modulare.

## Il corrispettivo classico {#classico}

La liberazione degli ausiliari non ha equivalente nella programmazione ordinaria, dove la memoria non più utile viene semplicemente sovrascritta. Sovrascrivere significa cancellare, un’operazione irreversibile che cede informazione all’ambiente. Per un calcolo classico la conseguenza è un consumo minimo di energia, trascurabile nei dispositivi odierni; per un calcolo quantistico è la perdita dell’interferenza, e con essa del vantaggio. Una stessa proprietà fisica, che nel primo caso limita il rendimento, nel secondo decide della correttezza del risultato.

## Esercizio: Una disgiunzione reversibile {#or}

Si scriva sul qubit `b` la disgiunzione $x_1 \vee x_0$ dei due bit del registro `a`, che deve rimanere invariato.

```inizio
qubit[2] a;
qubit b;
// Il calcolo della disgiunzione.

```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// La disgiunzione è lo XOR fra le due cifre e la loro congiunzione.
cx a[1], b;
cx a[0], b;
// Corregge il solo caso in cui entrambe valgono 1.
ccx a[1], a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```suggerimento
Lo XOR coincide con la disgiunzione in tre casi su quattro.
```
```suggerimento
Si può procedere anche con una delle leggi di De Morgan, negando gli ingressi prima e dopo la porta di Toffoli.
```
