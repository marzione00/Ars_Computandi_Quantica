---
titolo: La correzione degli errori
obiettivo: Individuare e correggere un’inversione senza leggere il dato protetto.
simbolo: scudo
slide: 57
fonti: R. W. Hamming, Error Detecting and Error Correcting Codes, 1950 | A. Peres, Reversible Logic and Quantum Computers, 1985 | P. W. Shor, Scheme for Reducing Decoherence in Quantum Computer Memory, 1995 | Mermin, §5.2
---
Nei primi anni Novanta l’obiezione più seria al calcolo quantistico riguardava gli errori. Un calcolo lungo richiede che le ampiezze siano conservate con grande precisione, la decoerenza le altera continuamente, e i rimedi classici sembravano inapplicabili: la ripetizione dei dati è vietata dall’impossibilità di copiare, il loro controllo dal disturbo che ogni misura produce, e gli errori formano un insieme continuo. Nel 1995 Peter Shor, il cui algoritmo costituiva il motivo principale per costruire queste macchine, mostrò che le tre difficoltà si possono superare insieme. Il codice esposto in questa lezione, più semplice di quello di Shor e già considerato da Asher Peres dieci anni prima, ne contiene il principio.

## Il codice a tre qubit {#codice}

Un codice classico a ripetizione rappresenta 0 con 000 e 1 con 111. La sua versione quantistica applica la stessa regola ai termini di una sovrapposizione:

$$\alpha\ket{0} + \beta\ket{1} \mapsto \alpha\ket{000} + \beta\ket{111}.$$

Lo stato così ottenuto è diverso da tre copie dell’originale, che sarebbero un prodotto con otto termini. Le ampiezze vengono distribuite su uno stato entangled, e la trasformazione, realizzata da due porte CNOT, è compatibile con il teorema di impossibilità della copia.

## La sindrome {#sindrome}

Per individuare un errore è sufficiente confrontare i qubit fra loro. Le due **parità**

$$s_{21} = x_2 \oplus x_1, \quad s_{10} = x_1 \oplus x_0$$

valgono 0 sia in 000 sia in 111: misurandole si ottiene lo stesso esito nei due termini, e la sovrapposizione rimane intatta. Se un qubit viene invertito, le parità che lo contengono cambiano allo stesso modo in entrambi i termini, e la coppia dei loro valori, detta **sindrome**, lo identifica.

| Errore | Sindrome $s_{21}\,s_{10}$ | Correzione |
|---|---|---|
| nessuno | 00 | nessuna |
| X su `q[0]` | 01 | X su `q[0]` |
| X su `q[1]` | 11 | X su `q[1]` |
| X su `q[2]` | 10 | X su `q[2]` |

```figura nome=sindrome
Le due parità del codice per ciascun errore singolo e per un errore doppio.
```

La misura individua dunque l’errore senza fornire alcuna informazione sul dato. Nel programma seguente lo stato $(3\ket{0} + 4i\ket{1})/5$ viene codificato, il qubit centrale invertito, e le parità sono scritte su due qubit ausiliari prima di essere lette.

```esempio vista=amplitudes
// Protegge uno stato con il codice a tre qubit e corregge un’inversione del qubit centrale.

// Il registro contiene i tre qubit su cui viene distribuito il dato.
qubit[3] q;
// I due ausiliari ricevono le parità.
qubit[2] a;
// Due bit conservano la sindrome.
bit[2] c;
// Assegna al dato le ampiezze 3/5 e 4/5.
ry(2 * arccos(0.6)) q[2];
// Moltiplica per i la seconda ampiezza.
s q[2];
// Comincia la codifica, estendendo il valore al secondo qubit.
cx q[2], q[1];
// Completa la codifica, estendendo il valore al terzo qubit.
cx q[2], q[0];
// La codifica è conclusa.
barrier q;
// L’errore inverte il qubit centrale; si può modificare questa istruzione per provarne altri.
x q[1];
// Comincia la ricerca dell’errore.
barrier q;
// Somma il valore di q[2] alla prima parità.
cx q[2], a[1];
// Completa la prima parità con il valore di q[1].
cx q[1], a[1];
// Somma il valore di q[1] alla seconda parità.
cx q[1], a[0];
// Completa la seconda parità con il valore di q[0].
cx q[0], a[0];
// Legge la sindrome, e lascia intatte le ampiezze del dato.
c = measure a;
// La sindrome 01 indica un’inversione di q[0].
if (c == 1) x q[0];
// La sindrome 11 indica un’inversione di q[1].
if (c == 3) x q[1];
// La sindrome 10 indica un’inversione di q[2].
if (c == 2) x q[2];
```
```uscita
11 1
```

Nella scheda **Ampiezze** i due dischi si spostano da una coppia di etichette all’altra e conservano la propria dimensione, 3/5 e 4/5, per tutta la durata della correzione.

## La discretizzazione degli errori {#continuo}

Un errore reale è raramente un’inversione completa: più spesso il qubit subisce una piccola rotazione, $\cos(\epsilon/2)\,I - i \sin(\epsilon/2)\,X$. Lo stato è allora una sovrapposizione di quello corretto e di quello con un’inversione, che hanno sindromi diverse, e la misura della sindrome seleziona uno dei due. Con probabilità $\cos^2(\epsilon/2)$ l’errore scompare, con probabilità $\sin^2(\epsilon/2)$ diventa un’inversione completa, che il codice corregge. Il disturbo prodotto dalla misura, dal quale sembrava dipendere l’impossibilità della correzione, è lo strumento che riduce un insieme continuo di errori a un insieme finito.

```esempio vista=amplitudes
// Mostra che la misura della sindrome trasforma una piccola rotazione in un errore completo oppure la elimina.

// Il registro contiene i tre qubit su cui viene distribuito il dato.
qubit[3] q;
// I due ausiliari ricevono le parità.
qubit[2] a;
// Due bit conservano la sindrome.
bit[2] c;
// Prepara il dato nello stato più.
h q[2];
// Comincia la codifica.
cx q[2], q[1];
// Completa la codifica.
cx q[2], q[0];
// L’errore ruota il qubit centrale di 36 gradi.
rx(pi/5) q[1];
// Somma il valore di q[2] alla prima parità.
cx q[2], a[1];
// Completa la prima parità con il valore di q[1].
cx q[1], a[1];
// Somma il valore di q[1] alla seconda parità.
cx q[1], a[0];
// Completa la seconda parità con il valore di q[0].
cx q[0], a[0];
// Legge la sindrome: l’errore scompare con probabilità 0,905, altrimenti diventa un’inversione.
c = measure a;
// Corregge l’inversione, se si è verificata.
if (c == 3) x q[1];
```
```uscita
00 0.904508
11 0.095492
```

## I limiti del codice {#limiti}

Se ciascun qubit si inverte con probabilità $p$, il dato risulta alterato quando gli errori sono almeno due. La probabilità è

$$3p^2(1-p) + p^3,$$

la stessa del codice classico a ripetizione, inferiore a $p$ quando $p < 1/2$. Il codice è però inefficace contro i cambi di segno: un errore Z su un qubit qualsiasi trasforma $\alpha\ket{000} + \beta\ket{111}$ in $\alpha\ket{000} - \beta\ket{111}$, senza modificare le parità. Applicando a ogni qubit una porta H si ottiene un codice con proprietà opposte, che corregge i cambi di segno e ignora le inversioni; la combinazione dei due è il codice di Shor, descritto nella prossima lezione. L’esperimento permette di provare i diversi casi.

```esperimento nome=codici
```

## Il corrispettivo classico {#classico}

L’idea di localizzare un errore mediante controlli di parità è di Richard Hamming, che la introdusse nel 1950, spinto dagli arresti del calcolatore a relè dei Bell Laboratories. Nei suoi codici la sindrome è il numero d’ordine del bit errato, scritto in base due. La lettura della sindrome in luogo del dato, che nel caso classico è una questione di economia, diventa nel caso quantistico una necessità, perché la lettura del dato lo distruggerebbe.

Anche la nozione di **soglia** è comune alle due teorie: von Neumann aveva mostrato che componenti sufficientemente affidabili permettono calcoli affidabili di lunghezza arbitraria, e fra il 1996 e il 1998 più autori dimostrarono il risultato corrispondente per il calcolo quantistico, tenendo conto degli errori che si verificano durante la correzione stessa. Se la probabilità di errore di ogni operazione è inferiore a un valore critico, ampliando il codice si può ridurre quanto si vuole quella del calcolo complessivo.

## Esercizio: La codifica {#codifica}

Si scrivano le porte che trasformano $\alpha\ket{000} + \beta\ket{100}$ in $\alpha\ket{000} + \beta\ket{111}$.

```inizio
qubit[3] q;
ry(1.1) q[2];
// La codifica.

```
```soluzione confronta=stato
qubit[3] q;
ry(1.1) q[2];
// Il valore di q[2] comanda l’inversione degli altri due qubit.
cx q[2], q[1];
cx q[2], q[0];
```
```sbagliata
qubit[3] q;
ry(1.1) q[2];
ry(1.1) q[1];
ry(1.1) q[0];
```
```suggerimento
Tre qubit preparati indipendentemente avrebbero otto termini; lo stato richiesto ne ha due.
```
