---
titolo: Bernstein–Vazirani
obiettivo: Leggere una stringa segreta con una sola interrogazione.
simbolo: nascosta
slide: 3
fonti: Mermin, §2.4
---
Una scatola nasconde una stringa di bit $s$. A ogni interrogazione riceve $x$ e restituisce la parità dei bit di $x$ nelle posizioni in cui $s$ vale 1:

$$f(x) = s \cdot x = s_{n-1}x_{n-1} \oplus \cdots \oplus s_0 x_0.$$

Con metodi classici ogni risposta contiene un bit, e per conoscere $s$ servono $n$ interrogazioni. L’algoritmo di Bernstein–Vazirani ne usa una.

```esempio vista=amplitudes
// Bernstein–Vazirani con la stringa nascosta 101.

// Un qubit per ogni cifra della stringa.
qubit[3] a;
// Il bersaglio dell’oracolo.
qubit b;
// Tre bit per leggere la stringa.
bit[3] c;
// Porta il bersaglio a 1.
x b;
// Il bersaglio è nello stato meno.
h b;
// Il registro contiene tutti gli ingressi.
h a;
// L’oracolo: una CNOT per il primo 1 della stringa.
cx a[2], b;
// Una CNOT per il secondo 1. Lo 0 centrale non richiede porte.
cx a[0], b;
// Le otto ampiezze interferiscono.
h a;
// Legge la stringa in un colpo solo.
c = measure a;
```
```uscita
101 1
```

Dopo l’oracolo tutte le ampiezze hanno lo stesso modulo e segni diversi: il disegno dei segni è l’impronta della stringa. Le H finali riconoscono l’impronta e concentrano tutta l’ampiezza su $\ket{s}$.

## Perché funziona {#perche}

C’è un modo di leggere il circuito senza sommare otto termini. Una `cx` fra due coppie di H scambia controllo e bersaglio. Con le H all’inizio e alla fine, le CNOT dell’oracolo agiscono al contrario: è `b`, che vale 1, a invertire i qubit `a[2]` e `a[0]`.

```esempio vista=spheres
// Una CNOT racchiusa fra H ha il verso opposto.

// Il qubit che appare come controllo.
qubit a;
// Il qubit che appare come bersaglio.
qubit b;
// b parte da 1.
x b;
// Cambio di base su a.
h a;
// Cambio di base su b.
h b;
// Una CNOT scritta con controllo a e bersaglio b.
cx a, b;
// Disfa il cambio di base su a.
h a;
// Lo disfa su b. L’effetto totale: b vale 1 e ha invertito a.
h b;
```
```uscita
11 1
```

La stringa viene quindi scritta direttamente nel registro, una posizione per ogni CNOT.

## Esercizio: Un’altra stringa {#stringa}

Modifica l’oracolo perché il registro legga 0110.

```inizio
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
// L’oracolo.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
cx a[2], b;
cx a[1], b;
h a;
c = measure a;
```
```sbagliata
qubit[4] a;
qubit b;
bit[4] c;
x b;
h b;
h a;
cx a[3], b;
cx a[0], b;
h a;
c = measure a;
```
```regola vieta="\bx\s+a"
La stringa deve venire dall’oracolo: usa le cx.
```
```suggerimento
La prima cifra letta è `a[3]`, l’ultima `a[0]`.
```
