---
titolo: Simon
obiettivo: Ricavare un periodo nascosto da equazioni modulo 2.
simbolo: coppie
slide: 60
fonti: Mermin, §2.5, app. G
---
Nel problema di Simon la funzione assegna lo stesso valore a due ingressi esattamente quando differiscono per una stringa fissa $s$:

$$f(x) = f(y) \quad \Leftrightarrow \quad y = x \oplus s.$$

La stringa è un periodo rispetto allo XOR. Un procedimento classico deve sperare di imbattersi in due ingressi con lo stesso valore, e il numero di tentativi cresce come $2^{n/2}$. L’algoritmo quantistico ne richiede un numero proporzionale a $n$.

```esempio vista=interference
// Simon con s = 101: f(x) = (x2 ⊕ x0, x1).

// L’ingresso della funzione.
qubit[3] a;
// Il posto per i due bit di f(x).
qubit[2] b;
// Tre bit per leggere un’equazione su s.
bit[3] c;
// Gli otto ingressi insieme.
h a;
// L’oracolo: b[1] prende x2.
cx a[2], b[1];
// b[1] diventa x2 ⊕ x0.
cx a[0], b[1];
// b[0] prende x1.
cx a[1], b[0];
// Gli ingressi x e x ⊕ s hanno lo stesso b: le loro ampiezze interferiscono.
h a;
// Ogni esito y soddisfa y · s = 0.
c = measure a;
```
```uscita
000 1/4
010 1/4
101 1/4
111 1/4
```

Ogni valore di `b` è legato a una coppia di ingressi, $x$ e $x \oplus s$. Dopo le ultime H i due contributi all’esito $y$ hanno segni il cui prodotto è $(-1)^{s \cdot y}$. Quando $s \cdot y = 1$ si cancellano: restano soltanto gli esiti con $s \cdot y = 0$.

## Dalle letture alla stringa {#equazioni}

Ogni lettura fornisce un’equazione che $s$ deve soddisfare. Nell’esempio, con $s = s_2 s_1 s_0$:

| Lettura | Equazione |
|---|---|
| 010 | $s_1 = 0$ |
| 101 | $s_2 \oplus s_0 = 0$ |
| 111 | $s_2 \oplus s_1 \oplus s_0 = 0$ |

Le prime due bastano: $s_1 = 0$ e $s_2 = s_0$. Escludendo la soluzione nulla resta 101. La lettura 000 non insegna niente, e la terza equazione segue dalle altre due. Per questo il numero di esecuzioni varia: servono $n - 1$ equazioni indipendenti, e in media le ripetizioni inutili sono poche.

Il registro `b` viene misurato oppure ignorato, con lo stesso risultato: basta che le coppie restino legate ai suoi valori. La struttura del procedimento tornerà quasi identica nel modulo 5, dove lo XOR diventa una somma fra interi.

## Esercizio: Il periodo 11 {#periodo_11}

Scrivi un oracolo su due bit con periodo $s = 11$, che usi il qubit `b`. Gli esiti possibili devono essere 00 e 11.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
h a;
// L’oracolo: f(00) = f(11) e f(01) = f(10).

h a;
c = measure a;
```
```soluzione confronta=uscita
qubit[2] a;
qubit b;
bit[2] c;
h a;
// La parità non cambia invertendo entrambi i bit.
cx a[1], b;
cx a[0], b;
h a;
c = measure a;
```
```sbagliata
qubit[2] a;
qubit b;
bit[2] c;
h a;
cx a[1], b;
h a;
c = measure a;
```
```suggerimento
Quale funzione di due bit resta uguale quando si invertono entrambi?
```
