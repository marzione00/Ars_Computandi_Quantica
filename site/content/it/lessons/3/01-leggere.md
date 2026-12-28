---
titolo: Il modello a circuiti
obiettivo: Leggere e scrivere un circuito quantistico e stabilire quali porte siano sufficienti a ogni calcolo.
simbolo: circuito
slide: 3
fonti: R. P. Feynman, Quantum Mechanical Computers, 1985 | D. Deutsch, Quantum Computational Networks, 1989 | A. C.-C. Yao, Quantum Circuit Complexity, 1993 | A. Barenco e altri, Elementary Gates for Quantum Computation, 1995 | Mermin, §§1.7, 6.1
---
La prima definizione completa di un calcolatore quantistico, quella data da David Deutsch nel 1985, aveva la forma di una macchina di Turing. Nello stesso anno Richard Feynman rappresentò il calcolo mediante una successione di porte reversibili, con un disegno a linee orizzontali prossimo a quello attuale, e nel 1989 Deutsch definì in modo sistematico le reti quantistiche. Nel 1993 Andrew Yao dimostrò che i due modelli si simulano a vicenda con un aumento polinomiale delle risorse, a condizione che le reti siano costruite da un procedimento efficiente, e da allora il **modello a circuiti** è la descrizione ordinaria del calcolo quantistico, come le reti logiche di Shannon lo sono per l’elettronica digitale.

## La lettura di un circuito {#lettura}

In un circuito ogni linea orizzontale rappresenta un qubit e ogni simbolo un’operazione; il tempo scorre da sinistra a destra. Le linee di un circuito classico sono conduttori nei quali viaggia un segnale, e possono diramarsi. Quelle di un circuito quantistico indicano lo stesso qubit in istanti successivi, e nessuna diramazione è possibile, poiché richiederebbe la copia di uno stato.

| Simbolo | Istruzione | Effetto |
|---|---|---|
| riquadro con lettera | `h q;` | applica una porta a un qubit |
| punto pieno e cerchio con croce | `cx a, b;` | inverte `b` nei termini in cui `a` vale 1 |
| due punti pieni | `cz a, b;` | cambia il segno del termine in cui entrambi valgono 1 |
| due croci | `swap a, b;` | scambia gli stati dei due qubit |
| quadrante | `c = measure q;` | misura un qubit e scrive l’esito in un bit |

I programmi di questo sito sono scritti in **OpenQASM 3**, il linguaggio più diffuso per descrivere circuiti. Un programma dichiara i qubit, che partono dallo stato $\ket{0}$, e i bit classici, quindi elenca le operazioni.

## Un esempio seguito per esteso {#coppia}

Il circuito che prepara e misura una coppia di Bell contiene tutti gli elementi del modello. Partendo da $\ket{00}$ si ha

$$\ket{00} \mapsto \frac{\ket{00} + \ket{10}}{\sqrt{2}} \mapsto \frac{\ket{00} + \ket{11}}{\sqrt{2}},$$

dove la prima trasformazione è dovuta alla porta H sul primo qubit, la seconda alla CNOT.

```figura nome=coppia
La preparazione di una coppia di Bell, rappresentata mediante le ampiezze dei quattro stati di base, e la misura del primo qubit.
```

```esempio vista=amplitudes
// Prepara una coppia di Bell e ne misura i due qubit.

// Il primo qubit occupa nel disegno la linea superiore.
qubit a;
// Il secondo qubit occupa la linea inferiore.
qubit b;
// I due bit classici conservano gli esiti.
bit[2] c;
// Ripartisce l’ampiezza fra gli stati 00 e 10.
h a;
// Trasforma il termine 10 in 11.
cx a, b;
// Misura il primo qubit, con esito casuale.
c[1] = measure a;
// Misura il secondo qubit, il cui valore è già determinato.
c[0] = measure b;
```
```uscita
00 1/2
11 1/2
```

Premendo **Passo** si eseguono le operazioni una alla volta. Alla prima misura il laboratorio estrae un esito e consente di seguire l’altro: in entrambi i casi la seconda misura concorda con certezza.

## Porte universali {#universalita}

Un insieme di porte si dice **universale** quando le sue combinazioni possono realizzare, o approssimare con precisione arbitraria, qualunque trasformazione unitaria. Nel caso classico è sufficiente la sola porta NAND; in quello quantistico Adriano Barenco e altri otto autori dimostrarono nel 1995 che ogni trasformazione unitaria su $n$ qubit si scompone esattamente in porte su un solo qubit e porte CNOT, sicché a un dispositivo si richiede una sola interazione fra coppie, unita alle rotazioni dei singoli qubit.

Le rotazioni formano però un insieme continuo, mentre un calcolatore protetto dagli errori dispone di un numero finito di porte. Il risultato noto come teorema di Solovay–Kitaev assicura che un insieme finito come H, T e CNOT permette di approssimare ogni porta su un qubit entro un errore $\varepsilon$ con un numero di operazioni dell’ordine di

$$\log^c \frac{1}{\varepsilon},$$

dove $c$ è una costante. La scelta delle porte elementari modifica quindi il costo di un algoritmo in misura modesta, e le classi di complessità ne sono indipendenti.

Il costo di un circuito si misura con il numero delle porte, detto **dimensione**, e con il numero dei passi necessari quando le porte che agiscono su qubit diversi vengono eseguite insieme, detto **profondità**. La seconda grandezza è quella da confrontare con il tempo di coerenza del dispositivo. L’universalità non implica l’efficienza: un argomento di conteggio analogo a quello di Shannon mostra che quasi tutte le trasformazioni su $n$ qubit richiedono un numero di porte esponenziale in $n$.

## La CNOT e il ritorno di fase {#versi}

Sugli stati di base la porta CNOT lascia invariato il controllo e modifica il bersaglio. Sulle sovrapposizioni la distinzione dei ruoli viene meno, come si riconosce ponendo il bersaglio nello stato $\ket{-}$: l’inversione lo moltiplica per $-1$, e poiché essa avviene soltanto nel termine in cui il controllo vale 1 si ottiene

$$(\alpha\ket{0} + \beta\ket{1})\ket{-} \mapsto (\alpha\ket{0} - \beta\ket{1})\ket{-}.$$

Il bersaglio è rimasto immutato, mentre il controllo ha subito l’effetto di una porta Z. Il fenomeno, detto **ritorno di fase**, è il meccanismo comune degli algoritmi esposti nei moduli seguenti.

```esempio vista=spheres
// Mostra che una CNOT può modificare il controllo e lasciare invariato il bersaglio.

// Il qubit svolge la funzione di controllo.
qubit a;
// Il qubit svolge la funzione di bersaglio.
qubit b;
// Il bit conserva l’esito della misura del controllo.
bit c;
// Porta il controllo nello stato più.
h a;
// Porta il bersaglio nello stato 1.
x b;
// Porta il bersaglio nello stato meno.
h b;
// Cambia il segno del termine in cui il controllo vale 1, e porta il controllo nello stato meno.
cx a, b;
// Traduce la fase acquisita dal controllo in un valore leggibile.
h a;
// Misura il controllo, che vale con certezza 1.
c = measure a;
```
```uscita
1 1
```

## Il corrispettivo classico {#classico}

Un circuito quantistico contiene quelli classici come caso particolare, quando le porte trasformano stati di base in stati di base. In questa circostanza ogni passo è una permutazione delle $2^n$ configurazioni, e il calcolo si segue conservando $n$ bit. Esiste una famiglia intermedia, formata dai circuiti composti di sole porte H, S e CNOT, che produce stati fortemente entangled e può tuttavia essere simulata in tempo polinomiale da un calcolatore classico, come Daniel Gottesman ed Emanuel Knill dimostrarono alla fine degli anni Novanta. L’entanglement è quindi insufficiente ad assicurare un vantaggio, benché per gli stati puri sia necessario a ottenerne uno esponenziale; occorre inoltre almeno una porta estranea a quella famiglia, per esempio la T, la cui realizzazione protetta dagli errori è l’operazione più costosa dei progetti attuali.

## Esercizio: Lo scambio con tre CNOT {#scambio}

Si realizzi lo scambio di due qubit impiegando tre porte `cx`.

```inizio
qubit a;
qubit b;
// Le porte che realizzano lo scambio.

```
```soluzione confronta=trasformazione
qubit a;
qubit b;
// Il secondo qubit diventa lo XOR dei due valori iniziali.
cx a, b;
// Il primo qubit diventa il valore iniziale del secondo.
cx b, a;
// Il secondo qubit diventa il valore iniziale del primo.
cx a, b;
```
```sbagliata
qubit a;
qubit b;
cx a, b;
cx b, a;
```
```sbagliata
qubit a;
qubit b;
h b;
cz a, b;
h b;
cx b, a;
cx a, b;
```
```regola porte="cx" numero=3
Usa esattamente tre porte cx.
```
```suggerimento
Due variabili si possono scambiare senza ricorrere a una terza mediante tre operazioni XOR.
```
```suggerimento
I ruoli di controllo e bersaglio si alternano.
```
