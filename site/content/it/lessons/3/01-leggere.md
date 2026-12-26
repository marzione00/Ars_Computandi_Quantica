---
titolo: Leggere un circuito
obiettivo: Seguire un programma porta per porta fino a una coppia di Bell.
simbolo: circuito
slide: 3
fonti: Mermin, §§1.7, 6.1
---
Un circuito è un programma. Ogni linea orizzontale è un qubit, ogni simbolo un’operazione, e il tempo scorre da sinistra a destra: lungo una linea si incontra lo stesso qubit in istanti successivi.

| Simbolo | Istruzione | Significato |
|---|---|---|
| riquadro con lettera | `h q;` | una porta su un qubit |
| punto pieno e cerchio con croce | `cx a, b;` | inverte `b` se `a` vale 1 |
| due punti pieni | `cz a, b;` | cambia segno se valgono entrambi 1 |
| due croci | `swap a, b;` | scambia i due qubit |
| quadrante | `c = measure q;` | legge e scrive un bit classico |

Il programma seguente prepara una coppia di Bell e la legge. Premi **Passo** e controlla, a ogni porta, che cosa cambia nelle ampiezze.

```esempio vista=amplitudes
// Una coppia di Bell, dalla preparazione alla lettura.

// Il filo in alto.
qubit a;
// Il filo sotto.
qubit b;
// Due bit classici per gli esiti.
bit[2] c;
// 00 diventa 00 + 10.
h a;
// Il termine 10 diventa 11.
cx a, b;
// Legge a: l’esito è casuale.
c[1] = measure a;
// Legge b: l’esito è già deciso.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

Alla prima misura il laboratorio sorteggia un esito e offre di seguire l’altro. In entrambi i casi la seconda misura ripete la prima con certezza.

## La CNOT nei due versi {#versi}

Sugli stati di base la `cx` lascia fermo il controllo. Sulle sovrapposizioni il controllo può cambiare: quando il bersaglio si trova in $\ket{-} = (\ket{0} - \ket{1})/\sqrt{2}$, l’inversione lo moltiplica per $-1$, e quel segno appartiene al termine in cui il controllo vale 1.

```esempio vista=spheres
// Il segno torna indietro dal bersaglio al controllo.

// Il controllo.
qubit a;
// Il bersaglio.
qubit b;
// Il bit per la lettura del controllo.
bit c;
// Il controllo vale 0 e 1 insieme.
h a;
// Il bersaglio passa a 1…
x b;
// …e poi allo stato meno, 0 − 1.
h b;
// b resta com’è; il termine 1 di a cambia segno.
cx a, b;
// La fase di a diventa un valore leggibile.
h a;
// Legge il controllo: l’esito è sempre 1.
c = measure a;
```
```uscita
1 1
```

Si chiama **ritorno di fase**, e sarà il motore degli algoritmi dei prossimi moduli.

## Esercizio: Scambiare con tre CNOT {#scambio}

Scambia i due qubit usando soltanto la porta `cx`.

```inizio
qubit a;
qubit b;
// Scrivi qui le porte.
```
```soluzione confronta=trasformazione
qubit a;
qubit b;
// a, b  →  a, a⊕b
cx a, b;
// →  b, a⊕b
cx b, a;
// →  b, a
cx a, b;
```
```sbagliata
qubit a;
qubit b;
cx a, b;
cx b, a;
```
```regola vieta="swap"
Lo scambio va costruito: usa soltanto cx.
```
```suggerimento
Con i bit si scambiano due variabili senza una terza usando tre XOR.
```
```suggerimento
Alterna il ruolo di controllo e bersaglio.
```
