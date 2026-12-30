---
titolo: Origini
obiettivo: Confrontare una miscela con una sovrapposizione e calcolare come la registrazione del cammino influisca sull’interferenza.
---
## Le statistiche di una miscela e di una sovrapposizione {#moneta}

Il programma prepara i qubit `m` e `q` nello stato $\ket{+}$ e misura soltanto `m` nella base computazionale. Per chi ignora l’esito di questa misura, `m` è descritto da una miscela in parti uguali degli stati 0 e 1, mentre `q` conserva la sovrapposizione iniziale. Una lettura diretta nella base computazionale darebbe per ciascun qubit i due esiti con uguale probabilità.

Per distinguere le due preparazioni si applica a ciascun qubit una porta H prima della lettura. Le prime due cifre di ogni stringa, da sinistra, indicano i risultati delle due misure successive di `m`. Sia nelle prove in cui la prima cifra vale 0 sia in quelle in cui vale 1, la seconda assume i due valori con uguale probabilità. La cifra di destra registra la misura di `q` e vale sempre 0, poiché le due ampiezze che contribuirebbero all’esito 1 si annullano.

```esempio vista=results
// Il circuito confronta due preparazioni mediante la stessa misura finale.

// Il qubit m viene misurato anche durante la preparazione.
qubit m;
// Il qubit q conserva la coerenza fino alla seconda porta H.
qubit q;
// Il registro conserva la prima lettura di m e i due esiti finali.
bit[3] c;
// La porta H prepara m nello stato più.
h m;
// Il qubit q viene preparato nello stesso stato.
h q;
// La misura di m prepara con uguale probabilità lo stato zero o lo stato uno.
c[2] = measure m;
// La porta H rende equiprobabili gli esiti finali per entrambi i valori registrati in c[2].
h m;
// La stessa porta riporta q nello stato zero.
h q;
// Il bit centrale registra la seconda lettura di m.
c[1] = measure m;
// Il bit a destra registra la lettura di q, che dà sempre 0.
c[0] = measure q;
```
```uscita
000 1/4
010 1/4
100 1/4
110 1/4
```

## L’interferenza nelle correlazioni fra marcatore e uscita {#cancellatore}

Nel secondo programma il qubit `m` funge da marcatore dei due cammini rappresentati dal qubit `q`. Dopo la porta CNOT, una misura di `m` nella base computazionale permetterebbe di distinguere i cammini. Il programma misura invece il marcatore nella base degli stati più e meno, in cui ciascun esito è ugualmente probabile per entrambi i cammini.

L’effetto di questa scelta, detta cancellazione quantistica, si riconosce confrontando le due cifre di ciascuna stringa. La cifra di destra, considerata da sola, indica che le due uscite sono equiprobabili. Se si raggruppano le prove secondo il valore della cifra di sinistra, che registra la misura del marcatore, le due distribuzioni risultano invece complementari.

Quando il marcatore dà il risultato più, le ampiezze interferiscono costruttivamente all’uscita 0 e si annullano all’uscita 1. Per il risultato meno le due uscite si scambiano. Al primo gruppo appartiene perciò la sola stringa 00 e al secondo la sola stringa 11.

```esempio vista=results
// Il circuito mette in relazione la lettura del marcatore con l’uscita dell’interferometro.

// I due stati della base di q rappresentano i cammini.
qubit q;
// Il qubit m registra il cammino.
qubit m;
// Da sinistra a destra si leggono il marcatore e l’uscita.
bit[2] c;
// La porta H prepara i due cammini con ampiezze uguali.
h q;
// La CNOT associa a ciascun cammino uno stato distinto del marcatore.
cx q, m;
// La seconda porta H su q ricombina le ampiezze dei cammini.
h q;
// La porta H su m permette di leggere il marcatore nella base degli stati più e meno.
h m;
// La lettura del marcatore dà 0 per lo stato più e 1 per lo stato meno.
c[1] = measure m;
// L’uscita coincide in ogni prova con il valore registrato in c[1].
c[0] = measure q;
```
```uscita
00 1/2
11 1/2
```

## Il contrasto delle frange dopo interazioni successive con l’ambiente {#ambiente}

Nel terzo programma il qubit `q` interagisce in successione con tre qubit che rappresentano l’ambiente. Per ciascuno di essi il cammino 0 lascia inalterato lo stato iniziale e il cammino 1 produce una rotazione di 60 gradi. Ogni volta che si lascia inosservato uno di questi qubit, il contrasto delle frange si riduce di un fattore pari al prodotto scalare fra i due stati che gli corrispondono sui due cammini, in questo caso $\cos 30° \approx 0{,}866$.

Poiché i tre qubit sono preparati indipendentemente, dopo la terza interazione il contrasto è $0{,}866^3 \approx 0{,}650$. Con le fasi scelte nel circuito, la probabilità di osservare 0 è la semisomma di uno e del contrasto, cioè $(1 + 0{,}650)/2 \approx 0{,}825$. Il simulatore, che conserva più cifre nei calcoli intermedi, indica per questa uscita l’82,48%. Con cento interazioni dello stesso tipo il contrasto scenderebbe sotto un milionesimo e le due uscite sarebbero quasi equiprobabili.

```esempio vista=results
// Il circuito calcola le probabilità di uscita dopo tre interazioni con l’ambiente.

// Il qubit q rappresenta i due cammini del sistema.
qubit q;
// I tre qubit dell’ambiente partono tutti dallo stato zero.
qubit[3] e;
// Il bit c registra l’uscita dell’interferometro.
bit c;
// La porta H prepara una sovrapposizione con ampiezze uguali.
h q;
// Per il cammino 1 lo stato di e[2] ruota di 60 gradi.
cry(pi/3) q, e[2];
// La stessa rotazione condizionata agisce su e[1].
cry(pi/3) q, e[1];
// Con la rotazione di e[0] si completa la terza interazione.
cry(pi/3) q, e[0];
// La porta H ricombina le ampiezze senza agire sull’ambiente.
h q;
// Si misura soltanto q, lasciando inosservati i tre qubit dell’ambiente.
c = measure q;
```
```uscita
0 0.824760
1 0.175240
```
