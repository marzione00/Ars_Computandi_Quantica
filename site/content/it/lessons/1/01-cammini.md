---
titolo: Due cammini, un esito
obiettivo: Seguire due possibilità che si sommano o si cancellano.
simbolo: fenditure
slide: 96
fonti: Mermin, §1.6 | Haroche, Raimond, §2.2
---
Una particella che può seguire due cammini arriva spesso in posti che nessuno dei due cammini, da solo, renderebbe tanto probabili o tanto improbabili. Per descrivere questo comportamento ogni possibilità riceve un numero con una direzione, l’**ampiezza**. Le ampiezze si sommano prima, e soltanto dopo si calcola la probabilità, che è il quadrato della lunghezza della somma.

Il programma più breve che mostra il fenomeno usa un solo qubit. Il valore 0 indica un cammino, il valore 1 l’altro. La porta H divide la particella fra i due e, usata una seconda volta, li ricongiunge.

```esempio vista=interference
// Un qubit che percorre due cammini: 0 è il primo, 1 è il secondo.

// La particella. Parte sul cammino 0.
qubit q;
// Il bit che conserverà l’esito della lettura.
bit c;
// Il primo divisore: le due possibilità hanno la stessa ampiezza.
h q;
// Un ritardo sul cammino 1: la sua ampiezza cambia verso.
p(pi) q;
// Il secondo divisore ricongiunge i due cammini.
h q;
// Il rivelatore: da quale uscita esce la particella.
c = measure q;
```
```uscita
1 1
```

Segui il programma al rallentatore nella scheda **Interferenza**. All’ultima H ogni uscita riceve due contributi. Per l’uscita 0 le due frecce sono opposte e si cancellano; per l’uscita 1 hanno lo stesso verso e si rinforzano. Il ritardo non ha modificato alcuna probabilità quando è stato applicato, eppure ha deciso il risultato.

## Il ritardo fa la differenza {#ritardo}

L’angolo di `p` è la **fase**: di quanto la freccia del cammino 1 è ruotata rispetto a quella del cammino 0. Con una fase $\varphi$ la probabilità di leggere 0 vale

$$P(0) = \frac{1 + \cos\varphi}{2}.$$

Con $\varphi = 0$ si legge sempre 0, con $\varphi = 180°$ sempre 1. A 90° le due frecce sono perpendicolari e gli esiti tornano equiprobabili.

```esempio vista=interference
// Lo stesso apparato, con un ritardo di un quarto di giro.

// La particella, sul cammino 0.
qubit q;
// Il bit per l’esito.
bit c;
// Divide i due cammini.
h q;
// Un ritardo di 90 gradi: i due contributi diventano perpendicolari.
p(pi/2) q;
// Ricongiunge i due cammini.
h q;
// Legge l’uscita: 0 e 1 sono ugualmente probabili.
c = measure q;
```
```uscita
0 1/2
1 1/2
```

L’esperimento delle due fenditure è la stessa somma ripetuta per ogni punto dello schermo: spostandosi, cambia la differenza di percorso e con essa la fase.

```esperimento nome=fenditure
```

## Esercizio: Tre volte su quattro {#tre_su_quattro}

Scegli il ritardo in modo che l’esito 0 abbia probabilità 3/4.

```inizio
qubit q;
bit c;
h q;
// Cambia questo angolo.
p(pi) q;
h q;
c = measure q;
```
```soluzione confronta=uscita
qubit q;
bit c;
h q;
// cos(60°) = 1/2, quindi (1 + 1/2)/2 = 3/4.
p(pi/3) q;
h q;
c = measure q;
```
```sbagliata
qubit q;
bit c;
h q;
p(pi/4) q;
h q;
c = measure q;
```
```suggerimento
La formula chiede che $1 + \cos\varphi$ valga $3/2$.
```
```suggerimento
Un coseno uguale a $1/2$ corrisponde a 60 gradi, che nel programma si scrivono `pi/3`.
```
