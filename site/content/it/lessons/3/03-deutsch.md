---
titolo: Deutsch e Deutsch–Jozsa
obiettivo: Trasformare il valore di una funzione in un segno.
simbolo: oracolo
slide: 94
fonti: Mermin, §2.2
---
Una funzione $f$ trasforma un bit in un bit. È data come **oracolo**, una scatola che si può interrogare senza vedere com’è fatta. La domanda è: $f(0)$ e $f(1)$ sono uguali o diversi?

Un procedimento classico deve interrogare la scatola due volte. L’algoritmo di Deutsch usa il ritorno di fase e la interroga una volta sola. Preparando il bersaglio nello stato $\ket{-}$, l’oracolo scrive il valore della funzione in un segno:

$$\ket{x}\ket{-} \mapsto (-1)^{f(x)}\ket{x}\ket{-}.$$

```esempio vista=interference
// Deutsch: f(x) = 1 ⊕ x, un caso in cui i due valori sono diversi.

// L’ingresso della funzione.
qubit a;
// Il bersaglio, sul quale l’oracolo aggiunge f(x).
qubit b;
// Il bit per la risposta.
bit c;
// Il bersaglio passa a 1…
x b;
// …e poi allo stato meno.
h b;
// Entrambi gli ingressi insieme.
h a;
// L’oracolo comincia qui: aggiunge x.
cx a, b;
// Aggiunge 1. L’oracolo finisce: l’interrogazione è una sola.
x b;
// Le due alternative interferiscono.
h a;
// 0: valori uguali. 1: valori diversi.
c = measure a;
```
```uscita
1 1
```

Se $f$ è costante i due segni sono uguali e l’ultima H riporta `a` a 0. Se i valori sono diversi, i segni sono opposti e il risultato è 1. Il valore di $f(0)$ resta sconosciuto: l’algoritmo risponde alla sola domanda posta, che riguarda una relazione fra i due valori.

## Molti ingressi {#jozsa}

Nel problema di Deutsch–Jozsa la funzione ha $n$ bit in ingresso e si sa in anticipo che è **costante** oppure **bilanciata**, cioè vale 1 su metà degli ingressi. Il circuito è lo stesso con $n$ linee. L’ampiezza dello stato $0 \ldots 0$ alla fine è la media dei segni:

$$\frac{1}{2^n}\sum_x (-1)^{f(x)}.$$

Per una funzione costante la media vale $\pm 1$, per una bilanciata 0. Basta quindi guardare se il registro è tutto zero.

```esempio vista=amplitudes
// Deutsch–Jozsa con tre bit: f(x) = x2 ⊕ (x1 ∧ x0), bilanciata.

// I tre bit dell’ingresso.
qubit[3] a;
// Il bersaglio dell’oracolo.
qubit b;
// Tre bit per la lettura del registro.
bit[3] c;
// Porta il bersaglio a 1.
x b;
// Il bersaglio è nello stato meno.
h b;
// Gli otto ingressi insieme.
h a;
// L’oracolo, prima parte: aggiunge x2.
cx a[2], b;
// Seconda parte: aggiunge x1 ∧ x0.
ccx a[1], a[0], b;
// Gli otto segni interferiscono.
h a;
// Un esito diverso da 000 dice che la funzione è bilanciata.
c = measure a;
```
```uscita
100 1/4
101 1/4
110 1/4
111 1/4
```

Un procedimento classico che non ammette errori può aver bisogno di $2^{n-1} + 1$ interrogazioni. Se si accetta una piccola probabilità di sbagliare, poche prove a caso bastano anche a lui: il vantaggio dipende da ciò che si chiede.

## Esercizio: Una funzione costante {#costante}

Scrivi l’oracolo della funzione che vale sempre 1. L’esito deve essere 00.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// L’oracolo: aggiunge f(x) = 1 a b.

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// Aggiungere 1 vuol dire invertire b, qualunque sia l’ingresso.
x b;
h a;
c = measure a;
```
```sbagliata
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
cx a[0], b;
h a;
c = measure a;
```
```regola richiede="x\s+b\s*;[\s\S]*\bx\s+b\s*;"
L’oracolo è ancora vuoto: così calcola la funzione che vale sempre 0.
```
```suggerimento
Il valore aggiunto non dipende da `a`, quindi l’oracolo non contiene controlli.
```
