---
titolo: Calcolare senza cancellare
obiettivo: Costruire una funzione reversibile e ripulire gli ausiliari.
simbolo: reversibile
slide: 59
fonti: Mermin, §§2.1, 2.3
---
Una porta AND riceve due bit e ne restituisce uno: dall’uscita 0 non si risale agli ingressi. Le porte quantistiche sono unitarie, quindi reversibili, e un calcolo di questo tipo va riscritto conservando gli ingressi e **sommando** il risultato su un qubit a parte:

$$\ket{x}\ket{y} \mapsto \ket{x}\ket{y \oplus f(x)}.$$

Il segno $\oplus$ è lo XOR. Applicando la stessa operazione due volte si torna al punto di partenza, qualunque sia $f$. Per l’AND basta la porta di Toffoli, `ccx`. Nei programmi il registro `a` contiene $x$ e il qubit `b` riceve il risultato.

```esempio vista=amplitudes
// L’AND di due bit, su tutti gli ingressi insieme.

// I due bit in ingresso.
qubit[2] a;
// Il posto per il risultato.
qubit b;
// Tutti e quattro gli ingressi.
h a;
// b diventa 1 soltanto quando entrambi valgono 1.
ccx a[1], a[0], b;
```
```uscita
000 1/4
010 1/4
100 1/4
111 1/4
```

Il circuito ha calcolato quattro valori con una sola porta, ma una lettura ne restituisce uno scelto a caso. Il vantaggio arriva soltanto se le ampiezze vengono fatte interferire prima di leggere.

## Pulire dopo il calcolo {#pulire}

I calcoli più lunghi usano qubit ausiliari per i risultati intermedi. Se alla fine restano legati all’ingresso, si comportano come l’ambiente del modulo 1: spengono l’interferenza. Occorre riportarli a zero ripetendo a ritroso le porte che li hanno riempiti.

Qui si calcola $f(x) = (x_2 \oplus x_1) \wedge x_0$, con un ausiliario per lo XOR.

```esempio vista=bonds
// Calcola, conserva il risultato, disfa i passaggi intermedi.

// I tre bit in ingresso.
qubit[3] a;
// L’ausiliario, usato per un valore intermedio.
qubit w;
// Il posto per il risultato.
qubit b;
// Tutti gli otto ingressi.
h a;
// L’ausiliario prende il valore di a[2].
cx a[2], w;
// Ora contiene lo XOR fra a[2] e a[1].
cx a[1], w;
// Il risultato: AND fra l’ausiliario e a[0].
ccx w, a[0], b;
// A ritroso: toglie a[1] dall’ausiliario.
cx a[1], w;
// Toglie a[2]: l’ausiliario torna a 0.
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

Le cifre sono, nell’ordine, $x_2 x_1 x_0$, l’ausiliario e il risultato. La quarta cifra vale sempre 0: l’ausiliario è pulito e la scheda **Legami** lo mostra separato dagli altri.

## Esercizio: Un OR reversibile {#or}

Scrivi su `b` l’OR dei due ingressi, senza modificarli.

```inizio
qubit[2] a;
qubit b;
// Scrivi qui le porte.
```
```soluzione confronta=trasformazione
qubit[2] a;
qubit b;
// p OR q = p XOR q XOR (p AND q).
cx a[1], b;
cx a[0], b;
ccx a[1], a[0], b;
```
```sbagliata
qubit[2] a;
qubit b;
cx a[1], b;
cx a[0], b;
```
```suggerimento
Lo XOR è giusto in tre casi su quattro: in quale sbaglia?
```
```suggerimento
Va bene anche la strada di De Morgan, con le inversioni degli ingressi prima e dopo la `ccx`.
```
