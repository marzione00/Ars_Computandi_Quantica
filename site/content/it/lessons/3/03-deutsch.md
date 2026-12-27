---
titolo: Gli algoritmi di Deutsch e di Deutsch–Jozsa
obiettivo: Determinare una proprietà globale di una funzione con una sola interrogazione.
simbolo: oracolo
slide: 94
fonti: D. Deutsch, Quantum Theory, the Church–Turing Principle and the Universal Quantum Computer, 1985 | D. Deutsch, R. Jozsa, Rapid Solution of Problems by Quantum Computation, 1992 | R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, Quantum Algorithms Revisited, 1998 | Mermin, §2.2
---
Nell’articolo del 1985 che definiva il calcolatore quantistico universale, David Deutsch volle mostrare che la nuova macchina poteva svolgere almeno un compito in modo precluso a quelle classiche. L’esempio che scelse riguarda una funzione di un solo bit ed è privo di utilità pratica, ma contiene già il procedimento degli algoritmi successivi, che consiste nel porre la funzione in una fase e nel far interferire i suoi valori. Nella versione originaria il procedimento forniva una risposta soltanto in metà dei casi; la formulazione oggi in uso, che riesce sempre, fu pubblicata nel 1998 da Richard Cleve, Artur Ekert, Chiara Macchiavello e Michele Mosca, i quali riconobbero nei diversi algoritmi noti una struttura comune.

## Il problema di Deutsch {#problema}

Delle quattro funzioni da un bit a un bit due sono **costanti**, $f(x) = 0$ e $f(x) = 1$, e due **bilanciate**, $f(x) = x$ e $f(x) = 1 \oplus x$. La funzione è accessibile soltanto attraverso un oracolo, cioè un dispositivo che ne calcola i valori e del quale si ignora la costruzione, e si chiede se sia costante oppure bilanciata, ossia di determinare il bit $f(0) \oplus f(1)$.

Un procedimento classico deve interrogare l’oracolo due volte, poiché dopo una sola risposta, per esempio $f(0) = 0$, rimangono possibili sia una funzione costante sia una bilanciata, e nessuna elaborazione di quel valore permette di decidere.

## La soluzione quantistica {#deutsch}

Si prepari il bersaglio dell’oracolo nello stato $\ket{-}$. Per il ritorno di fase esposto nella prima lezione, l’oracolo moltiplica ciascun termine per un segno determinato dal valore della funzione:

$$U_f \ket{x}\ket{-} = (-1)^{f(x)}\ket{x}\ket{-}.$$

Se il registro d’ingresso si trova nello stato $\ket{+}$, dopo l’interrogazione esso contiene $((-1)^{f(0)}\ket{0} + (-1)^{f(1)}\ket{1})/\sqrt{2}$, e l’ultima porta H lo trasforma in

$$\frac{(-1)^{f(0)} + (-1)^{f(1)}}{2}\ket{0} + \frac{(-1)^{f(0)} - (-1)^{f(1)}}{2}\ket{1}.$$

Se i due valori coincidono la seconda ampiezza è nulla, e la misura dà 0; se sono diversi è nulla la prima, e la misura dà 1. L’esito è uguale a $f(0) \oplus f(1)$ con certezza, dopo una sola interrogazione.

```figura nome=deutsch
Le ampiezze del registro per le quattro funzioni, dopo l’oracolo e prima della misura. Le colonne rivolte verso il basso sono negative.
```

```esempio vista=interference
// Riconosce che la funzione f(x) = 1 XOR x è bilanciata.

// Il registro contiene l’ingresso della funzione.
qubit a;
// Il qubit è il bersaglio dell’oracolo.
qubit b;
// Il bit riceve la risposta.
bit c;
// Porta il bersaglio nello stato 1.
x b;
// Porta il bersaglio nello stato meno.
h b;
// Prepara la sovrapposizione dei due ingressi.
h a;
// L’oracolo somma al bersaglio il valore di x.
cx a, b;
// L’oracolo somma al bersaglio 1, e l’interrogazione è conclusa.
x b;
// Fa interferire i due segni.
h a;
// L’esito 1 indica che i due valori della funzione sono diversi.
c = measure a;
```
```uscita
1 1
```

L’algoritmo stabilisce la relazione fra i due valori e lascia ignoti i valori stessi: per la funzione $f(x) = x$ e per la sua negazione l’esito è identico, e gli stati finali differiscono per un segno complessivo, inosservabile. Si ricava un solo bit di informazione, quanto ne fornirebbe un’interrogazione classica, relativo però a entrambi i valori della funzione.

## La generalizzazione a molti ingressi {#jozsa}

Nel 1992 Deutsch e Richard Jozsa estesero il problema a funzioni di $n$ bit, delle quali si sa in anticipo che sono costanti oppure bilanciate, assumono cioè il valore 1 esattamente su metà degli ingressi. Il circuito è quello già descritto, con $n$ qubit nel registro. Dopo l’oracolo lo stato è una somma di $2^n$ termini con segni $(-1)^{f(x)}$; l’applicazione di H a ciascun qubit trasforma ogni $\ket{x}$ in una combinazione nella quale $\ket{0 \ldots 0}$ compare sempre con il coefficiente $1/\sqrt{2^n}$, e l’ampiezza di questo esito risulta

$$A_{0 \ldots 0} = \frac{1}{2^n}\sum_x (-1)^{f(x)}.$$

Essa è la media dei segni, e vale $\pm 1$ per una funzione costante, 0 per una bilanciata. Se la misura dà $0 \ldots 0$ la funzione è costante; qualunque altro esito prova che è bilanciata.

```esempio vista=amplitudes
// Riconosce che la funzione f(x) = x2 XOR (x1 AND x0) è bilanciata.

// Il registro contiene i tre bit dell’ingresso.
qubit[3] a;
// Il qubit è il bersaglio dell’oracolo.
qubit b;
// Tre bit conservano la lettura del registro.
bit[3] c;
// Porta il bersaglio nello stato 1.
x b;
// Porta il bersaglio nello stato meno.
h b;
// Prepara la sovrapposizione degli otto ingressi.
h a;
// L’oracolo somma al bersaglio la cifra x2.
cx a[2], b;
// L’oracolo somma al bersaglio la congiunzione delle altre due cifre.
ccx a[1], a[0], b;
// Fa interferire gli otto segni.
h a;
// Un esito diverso da 000 prova che la funzione è bilanciata.
c = measure a;
```
```uscita
100 1/4
101 1/4
110 1/4
111 1/4
```

La funzione dell’esempio vale 1 su quattro degli otto ingressi, e l’esito 000 ha probabilità nulla in accordo con la (3).

## Il confronto con i procedimenti classici {#confronto}

Un procedimento deterministico che debba rispondere con certezza può essere costretto a eseguire $2^{n-1} + 1$ interrogazioni: finché ha esaminato al più metà degli ingressi, ottenendo sempre lo stesso valore, entrambe le possibilità restano aperte. Rispetto a questo termine di paragone il vantaggio dell’algoritmo quantistico è esponenziale.

Il vantaggio si riduce a un numero costante di interrogazioni se si ammette una piccola probabilità di errore. Un procedimento probabilistico interroga la funzione su $k$ ingressi casuali e dichiara che è costante se le risposte sono tutte uguali, sicché sbaglia soltanto quando la funzione è bilanciata, con probabilità

$$P_{\text{errore}} = 2 \cdot \frac{1}{2^k} = \frac{1}{2^{k-1}},$$

indipendente da $n$, e undici interrogazioni sono sufficienti a ridurre l’errore a meno di uno su mille. Il problema appartiene dunque alla classe BPP, e la separazione dimostrata da Deutsch e Jozsa riguarda i soli procedimenti esatti.

Questa constatazione orientò le ricerche successive: la richiesta di un problema nel quale il vantaggio resistesse anche al confronto con gli algoritmi probabilistici condusse nel giro di due anni ai lavori di Bernstein e Vazirani, di Simon e di Shor, che sono l’argomento dei prossimi due moduli.

## Esercizio: Una funzione costante {#costante}

Si scriva l’oracolo della funzione che vale 1 su ogni ingresso. L’esito della misura deve essere 00.

```inizio
qubit[2] a;
qubit b;
bit[2] c;
x b;
h b;
h a;
// L’oracolo.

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
// Il valore 1 viene sommato al bersaglio qualunque sia l’ingresso.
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
L’oracolo è ancora vuoto, e realizza la funzione che vale sempre 0.
```
```suggerimento
Il valore da sommare non dipende dal registro `a`, e l’oracolo è privo di controlli.
```
